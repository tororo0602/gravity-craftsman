(()=>{var Wm=0,yd=1,qm=2;var Df=1,Kh=2,wi=3,ji=0,rn=1,Ye=2,li=0,fr=1,Ze=2,vd=3,_d=4,Xm=5,Ms=100,Ym=101,Zm=102,$m=103,jm=104,Jm=200,Km=201,Qm=202,t0=203,wc=204,Ec=205,e0=206,n0=207,i0=208,s0=209,r0=210,o0=211,a0=212,l0=213,c0=214,Sc=0,Tc=1,Ac=2,xr=3,Rc=4,Cc=5,Ic=6,Pc=7,Ff=0,h0=1,u0=2,$i=0,Qh=1,tu=2,eu=3,_o=4,d0=5,nu=6,iu=7;var Uf=300,yr=301,vr=302,Nc=303,Lc=304,Qa=306,Qe=1e3,ws=1001,Bc=1002,Bn=1003,f0=1004;var Ho=1005;var kn=1006,kl=1007;var Si=1008;var Ci=1009,zf=1010,Of=1011,oo=1012,su=1013,Es=1014,ai=1015,Dn=1016,ru=1017,ou=1018,_r=1020,kf=35902,Hf=1021,Vf=1022,Qn=1023,Gf=1024,Wf=1025,pr=1026,Mr=1027,au=1028,lu=1029,qf=1030,cu=1031;var hu=1033,_a=33776,Ma=33777,ba=33778,wa=33779,Dc=35840,Fc=35841,Uc=35842,zc=35843,Oc=36196,kc=37492,Hc=37496,Vc=37808,Gc=37809,Wc=37810,qc=37811,Xc=37812,Yc=37813,Zc=37814,$c=37815,jc=37816,Jc=37817,Kc=37818,Qc=37819,th=37820,eh=37821,Ea=36492,nh=36494,ih=36495,Xf=36283,sh=36284,rh=36285,oh=36286;var Sa=2300,ah=2301,Hl=2302,Md=2400,bd=2401,wd=2402;var p0=3200,m0=3201;var Yf=0,g0=1,Yi="",ke="srgb",Tr="srgb-linear",tl="linear",ye="srgb";var Xs=7680;var Ed=519,x0=512,y0=513,v0=514,Zf=515,_0=516,M0=517,b0=518,w0=519,lh=35044;var Sd="300 es",Ti=2e3,Ta=2001,Ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vl=Math.PI/180,ch=180/Math.PI;function Ai(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[r&255]+pn[r>>8&255]+pn[r>>16&255]+pn[r>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function cn(r,t,e){return Math.max(t,Math.min(e,r))}function E0(r,t){return(r%t+t)%t}function Gl(r,t,e){return(1-e)*r+e*t}function oi(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ee(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var lt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(cn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},re=class r{constructor(t,e,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=i[0],m=i[3],g=i[6],v=i[1],b=i[4],_=i[7],N=i[2],C=i[5],D=i[8];return s[0]=o*x+a*v+l*N,s[3]=o*m+a*b+l*C,s[6]=o*g+a*_+l*D,s[1]=c*x+h*v+d*N,s[4]=c*m+h*b+d*C,s[7]=c*g+h*_+d*D,s[2]=u*x+f*v+p*N,s[5]=u*m+f*b+p*C,s[8]=u*g+f*_+p*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*s,f=c*s-o*l,p=e*d+n*u+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=u*x,t[4]=(h*e-i*l)*x,t[5]=(i*s-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Wl.makeScale(t,e)),this}rotate(t){return this.premultiply(Wl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wl=new re;function $f(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Aa(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function S0(){let r=Aa("canvas");return r.style.display="block",r}var Td={};function to(r){r in Td||(Td[r]=!0,console.warn(r))}function T0(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function A0(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function R0(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var he={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ye&&(r.r=Ri(r.r),r.g=Ri(r.g),r.b=Ri(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ye&&(r.r=mr(r.r),r.g=mr(r.g),r.b=mr(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Yi?tl:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Ri(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function mr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Ad=[.64,.33,.3,.6,.15,.06],Rd=[.2126,.7152,.0722],Cd=[.3127,.329],Id=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pd=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);he.define({[Tr]:{primaries:Ad,whitePoint:Cd,transfer:tl,toXYZ:Id,fromXYZ:Pd,luminanceCoefficients:Rd,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:Ad,whitePoint:Cd,transfer:ye,toXYZ:Id,fromXYZ:Pd,luminanceCoefficients:Rd,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}});var Ys,hh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ys===void 0&&(Ys=Aa("canvas")),Ys.width=t.width,Ys.height=t.height;let n=Ys.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ys}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Aa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Ri(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ri(e[n]/255)*255):e[n]=Ri(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},C0=0,Ra=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Ai(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(ql(i[o].image)):s.push(ql(i[o]))}else s=ql(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function ql(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?hh.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var I0=0,An=class r extends Ji{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=ws,i=ws,s=kn,o=Si,a=Qn,l=Ci,c=r.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Ai(),this.name="",this.source=new Ra(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qe:t.x=t.x-Math.floor(t.x);break;case ws:t.x=t.x<0?0:1;break;case Bc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qe:t.y=t.y-Math.floor(t.y);break;case ws:t.y=t.y<0?0:1;break;case Bc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Uf;An.DEFAULT_ANISOTROPY=1;var Se=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,_=(f+1)/2,N=(g+1)/2,C=(h+u)/4,D=(d+x)/4,F=(p+m)/4;return b>_&&b>N?b<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(b),i=C/n,s=D/n):_>N?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=C/i,s=F/i):N<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(N),n=D/s,i=F/s),this.set(n,i,s,e),this}let v=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uh=class extends Ji{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new An(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ra(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends uh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ca=class extends An{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var dh=class extends An{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $e=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=s[o+0],f=s[o+1],p=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(d!==x||l!==u||c!==f||h!==p){let m=1-a,g=l*u+c*f+h*p+d*x,v=g>=0?1:-1,b=1-g*g;if(b>Number.EPSILON){let N=Math.sqrt(b),C=Math.atan2(N,g*v);m=Math.sin(m*C)/N,a=Math.sin(a*C)/N}let _=a*v;if(l=l*m+u*_,c=c*m+f*_,h=h*m+p*_,d=d*m+x*_,m===1-a){let N=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=N,c*=N,h*=N,d*=N}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[o],u=s[o+1],f=s[o+2],p=s[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(s/2),u=l(n/2),f=l(i/2),p=l(s/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(cn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),d=2*(s*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-s*d,this.z=i+l*d+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xl.copy(this).projectOnVector(t),this.sub(Xl)}reflect(t){return this.sub(Xl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(cn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xl=new k,Nd=new $e,ti=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,jn):jn.fromBufferAttribute(s,o),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vo.copy(n.boundingBox)),Vo.applyMatrix4(t.matrixWorld),this.union(Vo)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gr),Go.subVectors(this.max,Gr),Zs.subVectors(t.a,Gr),$s.subVectors(t.b,Gr),js.subVectors(t.c,Gr),Hi.subVectors($s,Zs),Vi.subVectors(js,$s),ps.subVectors(Zs,js);let e=[0,-Hi.z,Hi.y,0,-Vi.z,Vi.y,0,-ps.z,ps.y,Hi.z,0,-Hi.x,Vi.z,0,-Vi.x,ps.z,0,-ps.x,-Hi.y,Hi.x,0,-Vi.y,Vi.x,0,-ps.y,ps.x,0];return!Yl(e,Zs,$s,js,Go)||(e=[1,0,0,0,1,0,0,0,1],!Yl(e,Zs,$s,js,Go))?!1:(Wo.crossVectors(Hi,Vi),e=[Wo.x,Wo.y,Wo.z],Yl(e,Zs,$s,js,Go))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},yi=[new k,new k,new k,new k,new k,new k,new k,new k],jn=new k,Vo=new ti,Zs=new k,$s=new k,js=new k,Hi=new k,Vi=new k,ps=new k,Gr=new k,Go=new k,Wo=new k,ms=new k;function Yl(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ms.fromArray(r,s);let a=i.x*Math.abs(ms.x)+i.y*Math.abs(ms.y)+i.z*Math.abs(ms.z),l=t.dot(ms),c=e.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var P0=new ti,Wr=new k,Zl=new k,Ii=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):P0.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wr.subVectors(t,this.center);let e=Wr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Wr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wr.copy(t.center).add(Zl)),this.expandByPoint(Wr.copy(t.center).sub(Zl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},vi=new k,$l=new k,qo=new k,Gi=new k,jl=new k,Xo=new k,Jl=new k,ao=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vi.copy(this.origin).addScaledVector(this.direction,e),vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){$l.copy(t).add(e).multiplyScalar(.5),qo.copy(e).sub(t).normalize(),Gi.copy(this.origin).sub($l);let s=t.distanceTo(e)*.5,o=-this.direction.dot(qo),a=Gi.dot(this.direction),l=-Gi.dot(qo),c=Gi.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=s*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy($l).addScaledVector(qo,u),f}intersectSphere(t,e){vi.subVectors(t.center,this.origin);let n=vi.dot(this.direction),i=vi.dot(vi)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,vi)!==null}intersectTriangle(t,e,n,i,s){jl.subVectors(e,t),Xo.subVectors(n,t),Jl.crossVectors(jl,Xo);let o=this.direction.dot(Jl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gi.subVectors(this.origin,t);let l=a*this.direction.dot(Xo.crossVectors(Gi,Xo));if(l<0)return null;let c=a*this.direction.dot(jl.cross(Gi));if(c<0||l+c>o)return null;let h=-a*Gi.dot(Jl);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class r{constructor(t,e,n,i,s,o,a,l,c,h,d,u,f,p,x,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,d,u,f,p,x,m)}set(t,e,n,i,s,o,a,l,c,h,d,u,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Js.setFromMatrixColumn(t,0).length(),s=1/Js.setFromMatrixColumn(t,1).length(),o=1/Js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(N0,t,L0)}lookAt(t,e,n){let i=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Wi.crossVectors(n,Nn),Wi.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Wi.crossVectors(n,Nn)),Wi.normalize(),Yo.crossVectors(Nn,Wi),i[0]=Wi.x,i[4]=Yo.x,i[8]=Nn.x,i[1]=Wi.y,i[5]=Yo.y,i[9]=Nn.y,i[2]=Wi.z,i[6]=Yo.z,i[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],b=n[7],_=n[11],N=n[15],C=i[0],D=i[4],F=i[8],A=i[12],w=i[1],y=i[5],R=i[9],S=i[13],T=i[2],P=i[6],M=i[10],I=i[14],E=i[3],z=i[7],H=i[11],V=i[15];return s[0]=o*C+a*w+l*T+c*E,s[4]=o*D+a*y+l*P+c*z,s[8]=o*F+a*R+l*M+c*H,s[12]=o*A+a*S+l*I+c*V,s[1]=h*C+d*w+u*T+f*E,s[5]=h*D+d*y+u*P+f*z,s[9]=h*F+d*R+u*M+f*H,s[13]=h*A+d*S+u*I+f*V,s[2]=p*C+x*w+m*T+g*E,s[6]=p*D+x*y+m*P+g*z,s[10]=p*F+x*R+m*M+g*H,s[14]=p*A+x*S+m*I+g*V,s[3]=v*C+b*w+_*T+N*E,s[7]=v*D+b*y+_*P+N*z,s[11]=v*F+b*R+_*M+N*H,s[15]=v*A+b*S+_*I+N*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15];return p*(+s*l*d-i*c*d-s*a*u+n*c*u+i*a*f-n*l*f)+x*(+e*l*f-e*c*u+s*o*u-i*o*f+i*c*h-s*l*h)+m*(+e*c*d-e*a*f-s*o*d+n*o*f+s*a*h-n*c*h)+g*(-i*a*h-e*l*d+e*a*u+i*o*d-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=d*m*c-x*u*c+x*l*f-a*m*f-d*l*g+a*u*g,b=p*u*c-h*m*c-p*l*f+o*m*f+h*l*g-o*u*g,_=h*x*c-p*d*c+p*a*f-o*x*f-h*a*g+o*d*g,N=p*d*l-h*x*l-p*a*u+o*x*u+h*a*m-o*d*m,C=e*v+n*b+i*_+s*N;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/C;return t[0]=v*D,t[1]=(x*u*s-d*m*s-x*i*f+n*m*f+d*i*g-n*u*g)*D,t[2]=(a*m*s-x*l*s+x*i*c-n*m*c-a*i*g+n*l*g)*D,t[3]=(d*l*s-a*u*s-d*i*c+n*u*c+a*i*f-n*l*f)*D,t[4]=b*D,t[5]=(h*m*s-p*u*s+p*i*f-e*m*f-h*i*g+e*u*g)*D,t[6]=(p*l*s-o*m*s-p*i*c+e*m*c+o*i*g-e*l*g)*D,t[7]=(o*u*s-h*l*s+h*i*c-e*u*c-o*i*f+e*l*f)*D,t[8]=_*D,t[9]=(p*d*s-h*x*s-p*n*f+e*x*f+h*n*g-e*d*g)*D,t[10]=(o*x*s-p*a*s+p*n*c-e*x*c-o*n*g+e*a*g)*D,t[11]=(h*a*s-o*d*s-h*n*c+e*d*c+o*n*f-e*a*f)*D,t[12]=N*D,t[13]=(h*x*i-p*d*i+p*n*u-e*x*u-h*n*m+e*d*m)*D,t[14]=(p*a*i-o*x*i-p*n*l+e*x*l+o*n*m-e*a*m)*D,t[15]=(o*d*i-h*a*i+h*n*l-e*d*l-o*n*u+e*a*u)*D,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,d=a+a,u=s*c,f=s*h,p=s*d,x=o*h,m=o*d,g=a*d,v=l*c,b=l*h,_=l*d,N=n.x,C=n.y,D=n.z;return i[0]=(1-(x+g))*N,i[1]=(f+_)*N,i[2]=(p-b)*N,i[3]=0,i[4]=(f-_)*C,i[5]=(1-(u+g))*C,i[6]=(m+v)*C,i[7]=0,i[8]=(p+b)*D,i[9]=(m-v)*D,i[10]=(1-(u+x))*D,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Js.set(i[0],i[1],i[2]).length(),o=Js.set(i[4],i[5],i[6]).length(),a=Js.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Jn.copy(this);let c=1/s,h=1/o,d=1/a;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=d,Jn.elements[9]*=d,Jn.elements[10]*=d,e.setFromRotationMatrix(Jn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=Ti){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),f,p;if(a===Ti)f=-(o+s)/(o-s),p=-2*o*s/(o-s);else if(a===Ta)f=-o/(o-s),p=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Ti){let l=this.elements,c=1/(e-t),h=1/(n-i),d=1/(o-s),u=(e+t)*c,f=(n+i)*h,p,x;if(a===Ti)p=(o+s)*d,x=-2*d;else if(a===Ta)p=s*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Js=new k,Jn=new le,N0=new k(0,0,0),L0=new k(1,1,1),Wi=new k,Yo=new k,Nn=new k,Ld=new le,Bd=new $e,bn=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-cn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(cn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-cn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(cn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ld.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ld,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bd.setFromEuler(this),this.setFromQuaternion(Bd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var Ia=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},B0=0,Dd=new k,Ks=new $e,_i=new le,Zo=new k,qr=new k,D0=new k,F0=new $e,Fd=new k(1,0,0),Ud=new k(0,1,0),zd=new k(0,0,1),Od={type:"added"},U0={type:"removed"},Qs={type:"childadded",child:null},Kl={type:"childremoved",child:null},on=class r extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new k,e=new bn,n=new $e,i=new k(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new le},normalMatrix:{value:new re}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.premultiply(Ks),this}rotateX(t){return this.rotateOnAxis(Fd,t)}rotateY(t){return this.rotateOnAxis(Ud,t)}rotateZ(t){return this.rotateOnAxis(zd,t)}translateOnAxis(t,e){return Dd.copy(t).applyQuaternion(this.quaternion),this.position.add(Dd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fd,t)}translateY(t){return this.translateOnAxis(Ud,t)}translateZ(t){return this.translateOnAxis(zd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Zo.copy(t):Zo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(qr,Zo,this.up):_i.lookAt(Zo,qr,this.up),this.quaternion.setFromRotationMatrix(_i),i&&(_i.extractRotation(i.matrixWorld),Ks.setFromRotationMatrix(_i),this.quaternion.premultiply(Ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Od),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(U0),Kl.child=t,this.dispatchEvent(Kl),Kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Od),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,t,D0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,F0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};on.DEFAULT_UP=new k(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new k,Mi=new k,Ql=new k,bi=new k,tr=new k,er=new k,kd=new k,tc=new k,ec=new k,nc=new k,ic=new Se,sc=new Se,rc=new Se,Zi=class r{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Kn.subVectors(t,e),i.cross(Kn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Kn.subVectors(i,e),Mi.subVectors(n,e),Ql.subVectors(t,e);let o=Kn.dot(Kn),a=Kn.dot(Mi),l=Kn.dot(Ql),c=Mi.dot(Mi),h=Mi.dot(Ql),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return s.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,bi.x),l.addScaledVector(o,bi.y),l.addScaledVector(a,bi.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return ic.setScalar(0),sc.setScalar(0),rc.setScalar(0),ic.fromBufferAttribute(t,e),sc.fromBufferAttribute(t,n),rc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ic,s.x),o.addScaledVector(sc,s.y),o.addScaledVector(rc,s.z),o}static isFrontFacing(t,e,n,i){return Kn.subVectors(n,e),Mi.subVectors(t,e),Kn.cross(Mi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Kn.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;tr.subVectors(i,n),er.subVectors(s,n),tc.subVectors(t,n);let l=tr.dot(tc),c=er.dot(tc);if(l<=0&&c<=0)return e.copy(n);ec.subVectors(t,i);let h=tr.dot(ec),d=er.dot(ec);if(h>=0&&d<=h)return e.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(tr,o);nc.subVectors(t,s);let f=tr.dot(nc),p=er.dot(nc);if(p>=0&&f<=p)return e.copy(s);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(er,a);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return kd.subVectors(s,i),a=(d-h)/(d-h+(f-p)),e.copy(i).addScaledVector(kd,a);let g=1/(m+x+u);return o=x*g,a=u*g,e.copy(n).addScaledVector(tr,o).addScaledVector(er,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},$o={h:0,s:0,l:0};function oc(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=he.workingColorSpace){if(t=E0(t,1),e=cn(e,0,1),n=cn(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=oc(o,s,t+1/3),this.g=oc(o,s,t),this.b=oc(o,s,t-1/3)}return he.toWorkingColorSpace(this,i),this}setStyle(t,e=ke){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let n=jf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}copyLinearToSRGB(t){return this.r=mr(t.r),this.g=mr(t.g),this.b=mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return he.fromWorkingColorSpace(mn.copy(this),t),Math.round(cn(mn.r*255,0,255))*65536+Math.round(cn(mn.g*255,0,255))*256+Math.round(cn(mn.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.fromWorkingColorSpace(mn.copy(this),e);let n=mn.r,i=mn.g,s=mn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.fromWorkingColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=ke){he.fromWorkingColorSpace(mn.copy(this),t);let e=mn.r,n=mn.g,i=mn.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL($o);let n=Gl(qi.h,$o.h,e),i=Gl(qi.s,$o.s,e),s=Gl(qi.l,$o.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new ht;ht.NAMES=jf;var z0=0,ci=class extends Ji{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Ai(),this.name="",this.blending=fr,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wc,this.blendDst=Ec,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xs,this.stencilZFail=Xs,this.stencilZPass=Xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fr&&(n.blending=this.blending),this.side!==ji&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ec&&(n.blendDst=this.blendDst),this.blendEquation!==Ms&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ed&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},fe=class extends ci{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Ff,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Xe=new k,jo=new lt,Ne=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=lh,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)jo.fromBufferAttribute(this,e),jo.applyMatrix3(t),this.setXY(e,jo.x,jo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=oi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=oi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=oi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=oi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=oi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),i=Ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),i=Ee(i,this.array),s=Ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==lh&&(t.usage=this.usage),t}};var Pa=class extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Na=class extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},O0=0,On=new le,ac=new on,nr=new k,Ln=new ti,Xr=new ti,sn=new k,be=class r extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($f(t)?Na:Pa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new re().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return ac.lookAt(t),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(n,3))}else{for(let n=0,i=e.count;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Ln.setFromBufferAttribute(s),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Ln.min,Xr.min),Ln.expandByPoint(sn),sn.addVectors(Ln.max,Xr.max),Ln.expandByPoint(sn)):(Ln.expandByPoint(Xr.min),Ln.expandByPoint(Xr.max))}Ln.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)sn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(sn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)sn.fromBufferAttribute(a,c),l&&(nr.fromBufferAttribute(t,c),sn.add(nr)),i=Math.max(i,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ne(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let F=0;F<n.count;F++)a[F]=new k,l[F]=new k;let c=new k,h=new k,d=new k,u=new lt,f=new lt,p=new lt,x=new k,m=new k;function g(F,A,w){c.fromBufferAttribute(n,F),h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,w),u.fromBufferAttribute(s,F),f.fromBufferAttribute(s,A),p.fromBufferAttribute(s,w),h.sub(c),d.sub(c),f.sub(u),p.sub(u);let y=1/(f.x*p.y-p.x*f.y);isFinite(y)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(y),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(y),a[F].add(x),a[A].add(x),a[w].add(x),l[F].add(m),l[A].add(m),l[w].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let F=0,A=v.length;F<A;++F){let w=v[F],y=w.start,R=w.count;for(let S=y,T=y+R;S<T;S+=3)g(t.getX(S+0),t.getX(S+1),t.getX(S+2))}let b=new k,_=new k,N=new k,C=new k;function D(F){N.fromBufferAttribute(i,F),C.copy(N);let A=a[F];b.copy(A),b.sub(N.multiplyScalar(N.dot(A))).normalize(),_.crossVectors(C,A);let y=_.dot(l[F])<0?-1:1;o.setXYZW(F,b.x,b.y,b.z,y)}for(let F=0,A=v.length;F<A;++F){let w=v[F],y=w.start,R=w.count;for(let S=y,T=y+R;S<T;S+=3)D(t.getX(S+0)),D(t.getX(S+1)),D(t.getX(S+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new k,s=new k,o=new k,a=new k,l=new k,c=new k,h=new k,d=new k;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new Ne(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hd=new le,gs=new ao,Jo=new Ii,Vd=new k,Ko=new k,Qo=new k,ta=new k,lc=new k,ea=new k,Gd=new k,na=new k,At=class extends on{constructor(t=new be,e=new fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){ea.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],d=s[l];h!==0&&(lc.fromBufferAttribute(d,t),o?ea.addScaledVector(lc,h):ea.addScaledVector(lc.sub(e),h))}e.add(ea)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(s),gs.copy(t.ray).recast(t.near),!(Jo.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Jo,Vd)===null||gs.origin.distanceToSquared(Vd)>(t.far-t.near)**2))&&(Hd.copy(s).invert(),gs.copy(t.ray).applyMatrix4(Hd),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,N=b;_<N;_+=3){let C=a.getX(_),D=a.getX(_+1),F=a.getX(_+2);i=ia(this,g,t,n,c,h,d,C,D,F),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=a.getX(m),b=a.getX(m+1),_=a.getX(m+2);i=ia(this,o,t,n,c,h,d,v,b,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,N=b;_<N;_+=3){let C=_,D=_+1,F=_+2;i=ia(this,g,t,n,c,h,d,C,D,F),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=m,b=m+1,_=m+2;i=ia(this,o,t,n,c,h,d,v,b,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function k0(r,t,e,n,i,s,o,a){let l;if(t.side===rn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===ji,a),l===null)return null;na.copy(a),na.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(na);return c<e.near||c>e.far?null:{distance:c,point:na.clone(),object:r}}function ia(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,Ko),r.getVertexPosition(l,Qo),r.getVertexPosition(c,ta);let h=k0(r,t,e,n,Ko,Qo,ta,Gd);if(h){let d=new k;Zi.getBarycoord(Gd,Ko,Qo,ta,d),i&&(h.uv=Zi.getInterpolatedAttribute(i,a,l,c,d,new lt)),s&&(h.uv1=Zi.getInterpolatedAttribute(s,a,l,c,d,new lt)),o&&(h.normal=Zi.getInterpolatedAttribute(o,a,l,c,d,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new k,materialIndex:0};Zi.getNormal(Ko,Qo,ta,u.normal),h.face=u,h.barycoord=d}return h}var Wt=class r extends be{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,s,0),p("z","y","x",1,-1,n,e,-t,o,s,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(d,2));function p(x,m,g,v,b,_,N,C,D,F,A){let w=_/D,y=N/F,R=_/2,S=N/2,T=C/2,P=D+1,M=F+1,I=0,E=0,z=new k;for(let H=0;H<M;H++){let V=H*y-S;for(let W=0;W<P;W++){let $=W*w-R;z[x]=$*v,z[m]=V*b,z[g]=T,c.push(z.x,z.y,z.z),z[x]=0,z[m]=0,z[g]=C>0?1:-1,h.push(z.x,z.y,z.z),d.push(W/D),d.push(1-H/F),I+=1}}for(let H=0;H<F;H++)for(let V=0;V<D;V++){let W=u+V+P*H,$=u+V+P*(H+1),q=u+(V+1)+P*(H+1),j=u+(V+1)+P*H;l.push(W,$,j),l.push($,q,j),E+=6}a.addGroup(f,E,A),f+=E,u+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function br(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Mn(r){let t={};for(let e=0;e<r.length;e++){let n=br(r[e]);for(let i in n)t[i]=n[i]}return t}function H0(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Jf(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var ui={clone:br,merge:Mn},V0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,G0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Te=class extends ci{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=V0,this.fragmentShader=G0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=br(t.uniforms),this.uniformsGroups=H0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},La=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Ti}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xi=new k,Wd=new lt,qd=new lt,gn=class extends La{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ch*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ch*2*Math.atan(Math.tan(Vl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z)}getViewSize(t,e){return this.getViewBounds(t,Wd,qd),e.subVectors(qd,Wd)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vl*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ir=-90,sr=1,fh=class extends on{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new gn(ir,sr,t,e);i.layers=this.layers,this.add(i);let s=new gn(ir,sr,t,e);s.layers=this.layers,this.add(s);let o=new gn(ir,sr,t,e);o.layers=this.layers,this.add(o);let a=new gn(ir,sr,t,e);a.layers=this.layers,this.add(a);let l=new gn(ir,sr,t,e);l.layers=this.layers,this.add(l);let c=new gn(ir,sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ba=class extends An{constructor(t,e,n,i,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:yr,super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ph=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ba(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:kn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Wt(5,5,5),s=new Te({name:"CubemapFromEquirect",uniforms:br(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:li});s.uniforms.tEquirect.value=e;let o=new At(i,s),a=e.minFilter;return e.minFilter===Si&&(e.minFilter=kn),new fh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},cc=new k,W0=new k,q0=new re,Ei=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=cc.subVectors(n,e).cross(W0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(cc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||q0.getNormalMatrix(t),i=this.coplanarPoint(cc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},xs=new Ii,sa=new k,lo=class{constructor(t=new Ei,e=new Ei,n=new Ei,i=new Ei,s=new Ei,o=new Ei){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ti){let n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],f=i[8],p=i[9],x=i[10],m=i[11],g=i[12],v=i[13],b=i[14],_=i[15];if(n[0].setComponents(l-s,u-c,m-f,_-g).normalize(),n[1].setComponents(l+s,u+c,m+f,_+g).normalize(),n[2].setComponents(l+o,u+h,m+p,_+v).normalize(),n[3].setComponents(l-o,u-h,m-p,_-v).normalize(),n[4].setComponents(l-a,u-d,m-x,_-b).normalize(),e===Ti)n[5].setComponents(l+a,u+d,m+x,_+b).normalize();else if(e===Ta)n[5].setComponents(a,d,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){return xs.center.set(0,0,0),xs.radius=.7071067811865476,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(sa.x=i.normal.x>0?t.max.x:t.min.x,sa.y=i.normal.y>0?t.max.y:t.min.y,sa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(sa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Kf(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function X0(r){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=r.createBuffer();r.bindBuffer(l,u),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(r.bindBuffer(c,a),d.length===0)r.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var Ae=class r extends be{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*u-o;for(let b=0;b<c;b++){let _=b*d-s;p.push(_,-v,0),x.push(0,0,1),m.push(b/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let b=v+c*g,_=v+c*(g+1),N=v+1+c*(g+1),C=v+1+c*g;f.push(b,_,C),f.push(_,N,C)}this.setIndex(f),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},Y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Z0=`#ifdef USE_ALPHAHASH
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
#endif`,$0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,j0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,K0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Q0=`#ifdef USE_AOMAP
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
#endif`,tg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eg=`#ifdef USE_BATCHING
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
#endif`,ng=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ig=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,og=`#ifdef USE_IRIDESCENCE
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
#endif`,ag=`#ifdef USE_BUMPMAP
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
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gg=`#define PI 3.141592653589793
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
} // validated`,xg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yg=`vec3 transformedNormal = objectNormal;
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
#endif`,vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Eg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ng=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bg=`#ifdef USE_GRADIENTMAP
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
}`,Dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zg=`uniform bool receiveShadow;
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
#endif`,Og=`#ifdef USE_ENVMAP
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
#endif`,kg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wg=`PhysicalMaterial material;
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
#endif`,qg=`struct PhysicalMaterial {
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
}`,Xg=`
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
#endif`,Yg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$g=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ex=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nx=`#if defined( USE_POINTS_UV )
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
#endif`,ix=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ox=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ax=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lx=`#ifdef USE_MORPHTARGETS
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
#endif`,cx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ux=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,px=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mx=`#ifdef USE_NORMALMAP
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
#endif`,gx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ex=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ix=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Px=`float getShadowMask() {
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
}`,Nx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lx=`#ifdef USE_SKINNING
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
#endif`,Bx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dx=`#ifdef USE_SKINNING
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
#endif`,Fx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ux=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ox=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kx=`#ifdef USE_TRANSMISSION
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
#endif`,Hx=`#ifdef USE_TRANSMISSION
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yx=`uniform sampler2D t2D;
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$x=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`#include <common>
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
}`,Qx=`#if DEPTH_PACKING == 3200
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
}`,ty=`#define DISTANCE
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
}`,ey=`#define DISTANCE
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
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`uniform float scale;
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
}`,ry=`uniform vec3 diffuse;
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
}`,oy=`#include <common>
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
}`,ay=`uniform vec3 diffuse;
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
}`,ly=`#define LAMBERT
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
}`,cy=`#define LAMBERT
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
}`,hy=`#define MATCAP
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
}`,uy=`#define MATCAP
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
}`,dy=`#define NORMAL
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
}`,fy=`#define NORMAL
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
}`,py=`#define PHONG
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
}`,my=`#define PHONG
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
}`,gy=`#define STANDARD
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
}`,xy=`#define STANDARD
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
}`,yy=`#define TOON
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
}`,vy=`#define TOON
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
}`,_y=`uniform float size;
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
}`,My=`uniform vec3 diffuse;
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
}`,by=`#include <common>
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
}`,wy=`uniform vec3 color;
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
}`,Ey=`uniform float rotation;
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
}`,Sy=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Y0,alphahash_pars_fragment:Z0,alphamap_fragment:$0,alphamap_pars_fragment:j0,alphatest_fragment:J0,alphatest_pars_fragment:K0,aomap_fragment:Q0,aomap_pars_fragment:tg,batching_pars_vertex:eg,batching_vertex:ng,begin_vertex:ig,beginnormal_vertex:sg,bsdfs:rg,iridescence_fragment:og,bumpmap_pars_fragment:ag,clipping_planes_fragment:lg,clipping_planes_pars_fragment:cg,clipping_planes_pars_vertex:hg,clipping_planes_vertex:ug,color_fragment:dg,color_pars_fragment:fg,color_pars_vertex:pg,color_vertex:mg,common:gg,cube_uv_reflection_fragment:xg,defaultnormal_vertex:yg,displacementmap_pars_vertex:vg,displacementmap_vertex:_g,emissivemap_fragment:Mg,emissivemap_pars_fragment:bg,colorspace_fragment:wg,colorspace_pars_fragment:Eg,envmap_fragment:Sg,envmap_common_pars_fragment:Tg,envmap_pars_fragment:Ag,envmap_pars_vertex:Rg,envmap_physical_pars_fragment:Og,envmap_vertex:Cg,fog_vertex:Ig,fog_pars_vertex:Pg,fog_fragment:Ng,fog_pars_fragment:Lg,gradientmap_pars_fragment:Bg,lightmap_pars_fragment:Dg,lights_lambert_fragment:Fg,lights_lambert_pars_fragment:Ug,lights_pars_begin:zg,lights_toon_fragment:kg,lights_toon_pars_fragment:Hg,lights_phong_fragment:Vg,lights_phong_pars_fragment:Gg,lights_physical_fragment:Wg,lights_physical_pars_fragment:qg,lights_fragment_begin:Xg,lights_fragment_maps:Yg,lights_fragment_end:Zg,logdepthbuf_fragment:$g,logdepthbuf_pars_fragment:jg,logdepthbuf_pars_vertex:Jg,logdepthbuf_vertex:Kg,map_fragment:Qg,map_pars_fragment:tx,map_particle_fragment:ex,map_particle_pars_fragment:nx,metalnessmap_fragment:ix,metalnessmap_pars_fragment:sx,morphinstance_vertex:rx,morphcolor_vertex:ox,morphnormal_vertex:ax,morphtarget_pars_vertex:lx,morphtarget_vertex:cx,normal_fragment_begin:hx,normal_fragment_maps:ux,normal_pars_fragment:dx,normal_pars_vertex:fx,normal_vertex:px,normalmap_pars_fragment:mx,clearcoat_normal_fragment_begin:gx,clearcoat_normal_fragment_maps:xx,clearcoat_pars_fragment:yx,iridescence_pars_fragment:vx,opaque_fragment:_x,packing:Mx,premultiplied_alpha_fragment:bx,project_vertex:wx,dithering_fragment:Ex,dithering_pars_fragment:Sx,roughnessmap_fragment:Tx,roughnessmap_pars_fragment:Ax,shadowmap_pars_fragment:Rx,shadowmap_pars_vertex:Cx,shadowmap_vertex:Ix,shadowmask_pars_fragment:Px,skinbase_vertex:Nx,skinning_pars_vertex:Lx,skinning_vertex:Bx,skinnormal_vertex:Dx,specularmap_fragment:Fx,specularmap_pars_fragment:Ux,tonemapping_fragment:zx,tonemapping_pars_fragment:Ox,transmission_fragment:kx,transmission_pars_fragment:Hx,uv_pars_fragment:Vx,uv_pars_vertex:Gx,uv_vertex:Wx,worldpos_vertex:qx,background_vert:Xx,background_frag:Yx,backgroundCube_vert:Zx,backgroundCube_frag:$x,cube_vert:jx,cube_frag:Jx,depth_vert:Kx,depth_frag:Qx,distanceRGBA_vert:ty,distanceRGBA_frag:ey,equirect_vert:ny,equirect_frag:iy,linedashed_vert:sy,linedashed_frag:ry,meshbasic_vert:oy,meshbasic_frag:ay,meshlambert_vert:ly,meshlambert_frag:cy,meshmatcap_vert:hy,meshmatcap_frag:uy,meshnormal_vert:dy,meshnormal_frag:fy,meshphong_vert:py,meshphong_frag:my,meshphysical_vert:gy,meshphysical_frag:xy,meshtoon_vert:yy,meshtoon_frag:vy,points_vert:_y,points_frag:My,shadow_vert:by,shadow_frag:wy,sprite_vert:Ey,sprite_frag:Sy},_t={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},ri={basic:{uniforms:Mn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Mn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new ht(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Mn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Mn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Mn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new ht(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Mn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Mn([_t.points,_t.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Mn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Mn([_t.common,_t.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Mn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Mn([_t.sprite,_t.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:Mn([_t.common,_t.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:Mn([_t.lights,_t.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};ri.physical={uniforms:Mn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var ra={r:0,b:0,g:0},ys=new bn,Ty=new le;function Ay(r,t,e,n,i,s,o){let a=new ht(0),l=s===!0?0:1,c,h,d=null,u=0,f=null;function p(v){let b=v.isScene===!0?v.background:null;return b&&b.isTexture&&(b=(v.backgroundBlurriness>0?e:t).get(b)),b}function x(v){let b=!1,_=p(v);_===null?g(a,l):_&&_.isColor&&(g(_,1),b=!0);let N=r.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(v,b){let _=p(b);_&&(_.isCubeTexture||_.mapping===Qa)?(h===void 0&&(h=new At(new Wt(1,1,1),new Te({name:"BackgroundCubeMaterial",uniforms:br(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ys.copy(b.backgroundRotation),ys.x*=-1,ys.y*=-1,ys.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ty.makeRotationFromEuler(ys)),h.material.toneMapped=he.getTransfer(_.colorSpace)!==ye,(d!==_||u!==_.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,d=_,u=_.version,f=r.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new At(new Ae(2,2),new Te({name:"BackgroundMaterial",uniforms:br(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=he.getTransfer(_.colorSpace)!==ye,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,d=_,u=_.version,f=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,b){v.getRGB(ra,Jf(r)),n.buffers.color.setClear(ra.r,ra.g,ra.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),l=b,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,g(a,l)},render:x,addToRenderList:m}}function Ry(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null),s=i,o=!1;function a(w,y,R,S,T){let P=!1,M=d(S,R,y);s!==M&&(s=M,c(s.object)),P=f(w,S,R,T),P&&p(w,S,R,T),T!==null&&t.update(T,r.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,_(w,y,R,S),T!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(T).buffer))}function l(){return r.createVertexArray()}function c(w){return r.bindVertexArray(w)}function h(w){return r.deleteVertexArray(w)}function d(w,y,R){let S=R.wireframe===!0,T=n[w.id];T===void 0&&(T={},n[w.id]=T);let P=T[y.id];P===void 0&&(P={},T[y.id]=P);let M=P[S];return M===void 0&&(M=u(l()),P[S]=M),M}function u(w){let y=[],R=[],S=[];for(let T=0;T<e;T++)y[T]=0,R[T]=0,S[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:R,attributeDivisors:S,object:w,attributes:{},index:null}}function f(w,y,R,S){let T=s.attributes,P=y.attributes,M=0,I=R.getAttributes();for(let E in I)if(I[E].location>=0){let H=T[E],V=P[E];if(V===void 0&&(E==="instanceMatrix"&&w.instanceMatrix&&(V=w.instanceMatrix),E==="instanceColor"&&w.instanceColor&&(V=w.instanceColor)),H===void 0||H.attribute!==V||V&&H.data!==V.data)return!0;M++}return s.attributesNum!==M||s.index!==S}function p(w,y,R,S){let T={},P=y.attributes,M=0,I=R.getAttributes();for(let E in I)if(I[E].location>=0){let H=P[E];H===void 0&&(E==="instanceMatrix"&&w.instanceMatrix&&(H=w.instanceMatrix),E==="instanceColor"&&w.instanceColor&&(H=w.instanceColor));let V={};V.attribute=H,H&&H.data&&(V.data=H.data),T[E]=V,M++}s.attributes=T,s.attributesNum=M,s.index=S}function x(){let w=s.newAttributes;for(let y=0,R=w.length;y<R;y++)w[y]=0}function m(w){g(w,0)}function g(w,y){let R=s.newAttributes,S=s.enabledAttributes,T=s.attributeDivisors;R[w]=1,S[w]===0&&(r.enableVertexAttribArray(w),S[w]=1),T[w]!==y&&(r.vertexAttribDivisor(w,y),T[w]=y)}function v(){let w=s.newAttributes,y=s.enabledAttributes;for(let R=0,S=y.length;R<S;R++)y[R]!==w[R]&&(r.disableVertexAttribArray(R),y[R]=0)}function b(w,y,R,S,T,P,M){M===!0?r.vertexAttribIPointer(w,y,R,T,P):r.vertexAttribPointer(w,y,R,S,T,P)}function _(w,y,R,S){x();let T=S.attributes,P=R.getAttributes(),M=y.defaultAttributeValues;for(let I in P){let E=P[I];if(E.location>=0){let z=T[I];if(z===void 0&&(I==="instanceMatrix"&&w.instanceMatrix&&(z=w.instanceMatrix),I==="instanceColor"&&w.instanceColor&&(z=w.instanceColor)),z!==void 0){let H=z.normalized,V=z.itemSize,W=t.get(z);if(W===void 0)continue;let $=W.buffer,q=W.type,j=W.bytesPerElement,et=q===r.INT||q===r.UNSIGNED_INT||z.gpuType===su;if(z.isInterleavedBufferAttribute){let nt=z.data,xt=nt.stride,Bt=z.offset;if(nt.isInstancedInterleavedBuffer){for(let Vt=0;Vt<E.locationSize;Vt++)g(E.location+Vt,nt.meshPerAttribute);w.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Vt=0;Vt<E.locationSize;Vt++)m(E.location+Vt);r.bindBuffer(r.ARRAY_BUFFER,$);for(let Vt=0;Vt<E.locationSize;Vt++)b(E.location+Vt,V/E.locationSize,q,H,xt*j,(Bt+V/E.locationSize*Vt)*j,et)}else{if(z.isInstancedBufferAttribute){for(let nt=0;nt<E.locationSize;nt++)g(E.location+nt,z.meshPerAttribute);w.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let nt=0;nt<E.locationSize;nt++)m(E.location+nt);r.bindBuffer(r.ARRAY_BUFFER,$);for(let nt=0;nt<E.locationSize;nt++)b(E.location+nt,V/E.locationSize,q,H,V*j,V/E.locationSize*nt*j,et)}}else if(M!==void 0){let H=M[I];if(H!==void 0)switch(H.length){case 2:r.vertexAttrib2fv(E.location,H);break;case 3:r.vertexAttrib3fv(E.location,H);break;case 4:r.vertexAttrib4fv(E.location,H);break;default:r.vertexAttrib1fv(E.location,H)}}}}v()}function N(){F();for(let w in n){let y=n[w];for(let R in y){let S=y[R];for(let T in S)h(S[T].object),delete S[T];delete y[R]}delete n[w]}}function C(w){if(n[w.id]===void 0)return;let y=n[w.id];for(let R in y){let S=y[R];for(let T in S)h(S[T].object),delete S[T];delete y[R]}delete n[w.id]}function D(w){for(let y in n){let R=n[y];if(R[w.id]===void 0)continue;let S=R[w.id];for(let T in S)h(S[T].object),delete S[T];delete R[w.id]}}function F(){A(),o=!0,s!==i&&(s=i,c(s.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:F,resetDefaultState:A,dispose:N,releaseStatesOfGeometry:C,releaseStatesOfProgram:D,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Cy(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(r.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let p=0;p<d;p++)f+=h[p];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],h[p],u[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let p=0;for(let x=0;x<d;x++)p+=h[x]*u[x];e.update(p,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Iy(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(D){return!(D!==Qn&&n.convert(D)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let F=D===Dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==Ci&&n.convert(D)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==ai&&!F)}function l(D){if(D==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),b=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),N=p>0,C=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:N,maxSamples:C}}function Py(r){let t=this,e=null,n=0,i=!1,s=!1,o=new Ei,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=r.get(d);if(!i||p===null||p.length===0||s&&!m)s?h(null):c();else{let v=s?0:n,b=v*4,_=g.clippingState||null;l.value=_,_=h(p,u,b,f);for(let N=0;N!==b;++N)_[N]=e[N];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,_=f;b!==x;++b,_+=4)o.copy(d[b]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Ny(r){let t=new WeakMap;function e(o,a){return a===Nc?o.mapping=yr:a===Lc&&(o.mapping=vr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Nc||a===Lc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ph(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var wr=class extends La{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ur=4,Xd=[.125,.215,.35,.446,.526,.582],bs=20,hc=new wr,Yd=new ht,uc=null,dc=0,fc=0,pc=!1,_s=(1+Math.sqrt(5))/2,rr=1/_s,Zd=[new k(-_s,rr,0),new k(_s,rr,0),new k(-rr,0,_s),new k(rr,0,_s),new k(0,_s,-rr),new k(0,_s,rr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Ss=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){uc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),fc=this._renderer.getActiveMipmapLevel(),pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(uc,dc,fc),this._renderer.xr.enabled=pc,t.scissorTest=!1,oa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===yr||t.mapping===vr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),uc=this._renderer.getRenderTarget(),dc=this._renderer.getActiveCubeFace(),fc=this._renderer.getActiveMipmapLevel(),pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:Dn,format:Qn,colorSpace:Tr,depthBuffer:!1},i=$d(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$d(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ly(s)),this._blurMaterial=By(s,t,e)}return i}_compileMaterial(t){let e=new At(this._lodPlanes[0],t);this._renderer.compile(e,hc)}_sceneToCubeUV(t,e,n,i){let a=new gn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Yd),h.toneMapping=$i,h.autoClear=!1;let f=new fe({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),p=new At(new Wt,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(Yd),x=!0);for(let g=0;g<6;g++){let v=g%3;v===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):v===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));let b=this._cubeSize;oa(i,v*b,g>2?b:0,b,b),h.setRenderTarget(i),x&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===yr||t.mapping===vr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jd());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new At(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;oa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,hc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Zd[(i-s-1)%Zd.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new At(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*bs-1),x=s/p,m=isFinite(s)?1+Math.floor(h*x):bs;m>bs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bs}`);let g=[],v=0;for(let D=0;D<bs;++D){let F=D/x,A=Math.exp(-F*F/2);g.push(A),D===0?v+=A:D<m&&(v+=2*A)}for(let D=0;D<g.length;D++)g[D]=g[D]/v;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=g,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:b}=this;u.dTheta.value=p,u.mipInt.value=b-n;let _=this._sizeLods[i],N=3*_*(i>b-ur?i-b+ur:0),C=4*(this._cubeSize-_);oa(e,N,C,3*_,2*_),l.setRenderTarget(e),l.render(d,hc)}};function Ly(r){let t=[],e=[],n=[],i=r,s=r-ur+1+Xd.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>r-ur?l=Xd[o-r+ur-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,p=6,x=3,m=2,g=1,v=new Float32Array(x*p*f),b=new Float32Array(m*p*f),_=new Float32Array(g*p*f);for(let C=0;C<f;C++){let D=C%3*2/3-1,F=C>2?0:-1,A=[D,F,0,D+2/3,F,0,D+2/3,F+1,0,D,F,0,D+2/3,F+1,0,D,F+1,0];v.set(A,x*p*C),b.set(u,m*p*C);let w=[C,C,C,C,C,C];_.set(w,g*p*C)}let N=new be;N.setAttribute("position",new Ne(v,x)),N.setAttribute("uv",new Ne(b,m)),N.setAttribute("faceIndex",new Ne(_,g)),t.push(N),i>ur&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $d(r,t,e){let n=new hn(r,t,e);return n.texture.mapping=Qa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function oa(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function By(r,t,e){let n=new Float32Array(bs),i=new k(0,1,0);return new Te({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:uu(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function jd(){return new Te({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uu(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Jd(){return new Te({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function uu(){return`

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
	`}function Dy(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Nc||l===Lc,h=l===yr||l===vr;if(c||h){let d=t.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Ss(r)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Ss(r)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Fy(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&to("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Uy(r,t,e,n){let i={},s=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);for(let p in u.morphAttributes){let x=u.morphAttributes[p];for(let m=0,g=x.length;m<g;m++)t.remove(x[m])}u.removeEventListener("dispose",o),delete i[u.id];let f=s.get(u);f&&(t.remove(f),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let p in u)t.update(u[p],r.ARRAY_BUFFER);let f=d.morphAttributes;for(let p in f){let x=f[p];for(let m=0,g=x.length;m<g;m++)t.update(x[m],r.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,p=d.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let b=0,_=v.length;b<_;b+=3){let N=v[b+0],C=v[b+1],D=v[b+2];u.push(N,C,C,D,D,N)}}else if(p!==void 0){let v=p.array;x=p.version;for(let b=0,_=v.length/3-1;b<_;b+=3){let N=b+0,C=b+1,D=b+2;u.push(N,C,C,D,D,N)}}else return;let m=new($f(u)?Na:Pa)(u,1);m.version=x;let g=s.get(d);g&&t.remove(g),s.set(d,m)}function h(d){let u=s.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function zy(r,t,e){let n;function i(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,f){r.drawElements(n,f,s,u*o),e.update(f,n,1)}function c(u,f,p){p!==0&&(r.drawElementsInstanced(n,f,s,u*o,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,p);let m=0;for(let g=0;g<p;g++)m+=f[g];e.update(m,n,1)}function d(u,f,p,x){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<u.length;g++)c(u[g]/o,f[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,u,0,x,0,p);let g=0;for(let v=0;v<p;v++)g+=f[v]*x[v];e.update(g,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Oy(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function ky(r,t,e){let n=new WeakMap,i=new Se;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let A=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let _=a.attributes.position.count*b,N=1;_>t.maxTextureSize&&(N=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let C=new Float32Array(_*N*4*d),D=new Ca(C,_,N,d);D.type=ai,D.needsUpdate=!0;let F=b*4;for(let w=0;w<d;w++){let y=m[w],R=g[w],S=v[w],T=_*N*4*w;for(let P=0;P<y.count;P++){let M=P*F;f===!0&&(i.fromBufferAttribute(y,P),C[T+M+0]=i.x,C[T+M+1]=i.y,C[T+M+2]=i.z,C[T+M+3]=0),p===!0&&(i.fromBufferAttribute(R,P),C[T+M+4]=i.x,C[T+M+5]=i.y,C[T+M+6]=i.z,C[T+M+7]=0),x===!0&&(i.fromBufferAttribute(S,P),C[T+M+8]=i.x,C[T+M+9]=i.y,C[T+M+10]=i.z,C[T+M+11]=S.itemSize===4?i.w:1)}}u={count:d,texture:D,size:new lt(_,N)},n.set(a,u),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Hy(r,t,e,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var Da=class extends An{constructor(t,e,n,i,s,o,a,l,c,h=pr){if(h!==pr&&h!==Mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===pr&&(n=Es),n===void 0&&h===Mr&&(n=_r),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Bn,this.minFilter=l!==void 0?l:Bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Qf=new An,Kd=new Da(1,1),tp=new Ca,ep=new dh,np=new Ba,Qd=[],tf=[],ef=new Float32Array(16),nf=new Float32Array(9),sf=new Float32Array(4);function Ar(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Qd[i];if(s===void 0&&(s=new Float32Array(i),Qd[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function tn(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function en(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function el(r,t){let e=tf[t];e===void 0&&(e=new Int32Array(t),tf[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Vy(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Gy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;r.uniform2fv(this.addr,t),en(e,t)}}function Wy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;r.uniform3fv(this.addr,t),en(e,t)}}function qy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;r.uniform4fv(this.addr,t),en(e,t)}}function Xy(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;sf.set(n),r.uniformMatrix2fv(this.addr,!1,sf),en(e,n)}}function Yy(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;nf.set(n),r.uniformMatrix3fv(this.addr,!1,nf),en(e,n)}}function Zy(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;ef.set(n),r.uniformMatrix4fv(this.addr,!1,ef),en(e,n)}}function $y(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function jy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;r.uniform2iv(this.addr,t),en(e,t)}}function Jy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;r.uniform3iv(this.addr,t),en(e,t)}}function Ky(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;r.uniform4iv(this.addr,t),en(e,t)}}function Qy(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function tv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;r.uniform2uiv(this.addr,t),en(e,t)}}function ev(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;r.uniform3uiv(this.addr,t),en(e,t)}}function nv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;r.uniform4uiv(this.addr,t),en(e,t)}}function iv(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Kd.compareFunction=Zf,s=Kd):s=Qf,e.setTexture2D(t||s,i)}function sv(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ep,i)}function rv(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||np,i)}function ov(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||tp,i)}function av(r){switch(r){case 5126:return Vy;case 35664:return Gy;case 35665:return Wy;case 35666:return qy;case 35674:return Xy;case 35675:return Yy;case 35676:return Zy;case 5124:case 35670:return $y;case 35667:case 35671:return jy;case 35668:case 35672:return Jy;case 35669:case 35673:return Ky;case 5125:return Qy;case 36294:return tv;case 36295:return ev;case 36296:return nv;case 35678:case 36198:case 36298:case 36306:case 35682:return iv;case 35679:case 36299:case 36307:return sv;case 35680:case 36300:case 36308:case 36293:return rv;case 36289:case 36303:case 36311:case 36292:return ov}}function lv(r,t){r.uniform1fv(this.addr,t)}function cv(r,t){let e=Ar(t,this.size,2);r.uniform2fv(this.addr,e)}function hv(r,t){let e=Ar(t,this.size,3);r.uniform3fv(this.addr,e)}function uv(r,t){let e=Ar(t,this.size,4);r.uniform4fv(this.addr,e)}function dv(r,t){let e=Ar(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function fv(r,t){let e=Ar(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function pv(r,t){let e=Ar(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function mv(r,t){r.uniform1iv(this.addr,t)}function gv(r,t){r.uniform2iv(this.addr,t)}function xv(r,t){r.uniform3iv(this.addr,t)}function yv(r,t){r.uniform4iv(this.addr,t)}function vv(r,t){r.uniform1uiv(this.addr,t)}function _v(r,t){r.uniform2uiv(this.addr,t)}function Mv(r,t){r.uniform3uiv(this.addr,t)}function bv(r,t){r.uniform4uiv(this.addr,t)}function wv(r,t,e){let n=this.cache,i=t.length,s=el(e,i);tn(n,s)||(r.uniform1iv(this.addr,s),en(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Qf,s[o])}function Ev(r,t,e){let n=this.cache,i=t.length,s=el(e,i);tn(n,s)||(r.uniform1iv(this.addr,s),en(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||ep,s[o])}function Sv(r,t,e){let n=this.cache,i=t.length,s=el(e,i);tn(n,s)||(r.uniform1iv(this.addr,s),en(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||np,s[o])}function Tv(r,t,e){let n=this.cache,i=t.length,s=el(e,i);tn(n,s)||(r.uniform1iv(this.addr,s),en(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||tp,s[o])}function Av(r){switch(r){case 5126:return lv;case 35664:return cv;case 35665:return hv;case 35666:return uv;case 35674:return dv;case 35675:return fv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return xv;case 35669:case 35673:return yv;case 5125:return vv;case 36294:return _v;case 36295:return Mv;case 36296:return bv;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Ev;case 35680:case 36300:case 36308:case 36293:return Sv;case 36289:case 36303:case 36311:case 36292:return Tv}}var mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=av(e.type)}},gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Av(e.type)}},xh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},mc=/(\w+)(\])?(\[|\.)?/g;function rf(r,t){r.seq.push(t),r.map[t.id]=t}function Rv(r,t,e){let n=r.name,i=n.length;for(mc.lastIndex=0;;){let s=mc.exec(n),o=mc.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){rf(e,c===void 0?new mh(a,r,t):new gh(a,r,t));break}else{let d=e.map[a];d===void 0&&(d=new xh(a),rf(e,d)),e=d}}}var gr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);Rv(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function of(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var Cv=37297,Iv=0;function Pv(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var af=new re;function Nv(r){he._getMatrix(af,he.workingColorSpace,r);let t=`mat3( ${af.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(r)){case tl:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function lf(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+Pv(r.getShaderSource(t),o)}else return i}function Lv(r,t){let e=Nv(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Bv(r,t){let e;switch(t){case Qh:e="Linear";break;case tu:e="Reinhard";break;case eu:e="Cineon";break;case _o:e="ACESFilmic";break;case nu:e="AgX";break;case iu:e="Neutral";break;case d0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var aa=new k;function Dv(){he.getLuminanceCoefficients(aa);let r=aa.x.toFixed(4),t=aa.y.toFixed(4),e=aa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fv(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eo).join(`
`)}function Uv(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function zv(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function eo(r){return r!==""}function cf(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hf(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function yh(r){return r.replace(Ov,Hv)}var kv=new Map;function Hv(r,t){let e=te[t];if(e===void 0){let n=kv.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return yh(e)}var Vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uf(r){return r.replace(Vv,Gv)}function Gv(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function df(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Wv(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Df?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Kh?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===wi&&(t="SHADOWMAP_TYPE_VSM"),t}function qv(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case yr:case vr:t="ENVMAP_TYPE_CUBE";break;case Qa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Xv(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===vr&&(t="ENVMAP_MODE_REFRACTION"),t}function Yv(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Ff:t="ENVMAP_BLENDING_MULTIPLY";break;case h0:t="ENVMAP_BLENDING_MIX";break;case u0:t="ENVMAP_BLENDING_ADD";break}return t}function Zv(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function $v(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Wv(e),c=qv(e),h=Xv(e),d=Yv(e),u=Zv(e),f=Fv(e),p=Uv(s),x=i.createProgram(),m,g,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(eo).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(eo).join(`
`),g.length>0&&(g+=`
`)):(m=[df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(eo).join(`
`),g=[df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$i?"#define TONE_MAPPING":"",e.toneMapping!==$i?te.tonemapping_pars_fragment:"",e.toneMapping!==$i?Bv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Lv("linearToOutputTexel",e.outputColorSpace),Dv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(eo).join(`
`)),o=yh(o),o=cf(o,e),o=hf(o,e),a=yh(a),a=cf(a,e),a=hf(a,e),o=uf(o),a=uf(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Sd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=v+m+o,_=v+g+a,N=of(i,i.VERTEX_SHADER,b),C=of(i,i.FRAGMENT_SHADER,_);i.attachShader(x,N),i.attachShader(x,C),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function D(y){if(r.debug.checkShaderErrors){let R=i.getProgramInfoLog(x).trim(),S=i.getShaderInfoLog(N).trim(),T=i.getShaderInfoLog(C).trim(),P=!0,M=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(P=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,N,C);else{let I=lf(i,N,"vertex"),E=lf(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+R+`
`+I+`
`+E)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(S===""||T==="")&&(M=!1);M&&(y.diagnostics={runnable:P,programLog:R,vertexShader:{log:S,prefix:m},fragmentShader:{log:T,prefix:g}})}i.deleteShader(N),i.deleteShader(C),F=new gr(i,x),A=zv(i,x)}let F;this.getUniforms=function(){return F===void 0&&D(this),F};let A;this.getAttributes=function(){return A===void 0&&D(this),A};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(x,Cv)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Iv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=N,this.fragmentShader=C,this}var jv=0,vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _h(t),e.set(t,n)),n}},_h=class{constructor(t){this.id=jv++,this.code=t,this.usedTimes=0}};function Jv(r,t,e,n,i,s,o){let a=new Ia,l=new vh,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures,f=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(A){return c.add(A),A===0?"uv":`uv${A}`}function m(A,w,y,R,S){let T=R.fog,P=S.geometry,M=A.isMeshStandardMaterial?R.environment:null,I=(A.isMeshStandardMaterial?e:t).get(A.envMap||M),E=I&&I.mapping===Qa?I.image.height:null,z=p[A.type];A.precision!==null&&(f=i.getMaxPrecision(A.precision),f!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",f,"instead."));let H=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,V=H!==void 0?H.length:0,W=0;P.morphAttributes.position!==void 0&&(W=1),P.morphAttributes.normal!==void 0&&(W=2),P.morphAttributes.color!==void 0&&(W=3);let $,q,j,et;if(z){let _e=ri[z];$=_e.vertexShader,q=_e.fragmentShader}else $=A.vertexShader,q=A.fragmentShader,l.update(A),j=l.getVertexShaderID(A),et=l.getFragmentShaderID(A);let nt=r.getRenderTarget(),xt=r.state.buffers.depth.getReversed(),Bt=S.isInstancedMesh===!0,Vt=S.isBatchedMesh===!0,Gt=!!A.map,it=!!A.matcap,ut=!!I,G=!!A.aoMap,Ft=!!A.lightMap,ft=!!A.bumpMap,It=!!A.normalMap,vt=!!A.displacementMap,qt=!!A.emissiveMap,Rt=!!A.metalnessMap,O=!!A.roughnessMap,B=A.anisotropy>0,J=A.clearcoat>0,st=A.dispersion>0,ct=A.iridescence>0,rt=A.sheen>0,Ut=A.transmission>0,Mt=B&&!!A.anisotropyMap,Ct=J&&!!A.clearcoatMap,ce=J&&!!A.clearcoatNormalMap,pt=J&&!!A.clearcoatRoughnessMap,Nt=ct&&!!A.iridescenceMap,Xt=ct&&!!A.iridescenceThicknessMap,jt=rt&&!!A.sheenColorMap,Lt=rt&&!!A.sheenRoughnessMap,de=!!A.specularMap,ae=!!A.specularColorMap,Ie=!!A.specularIntensityMap,X=Ut&&!!A.transmissionMap,bt=Ut&&!!A.thicknessMap,tt=!!A.gradientMap,at=!!A.alphaMap,Tt=A.alphaTest>0,Et=!!A.alphaHash,ie=!!A.extensions,We=$i;A.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(We=r.toneMapping);let fn={shaderID:z,shaderType:A.type,shaderName:A.name,vertexShader:$,fragmentShader:q,defines:A.defines,customVertexShaderID:j,customFragmentShaderID:et,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:f,batching:Vt,batchingColor:Vt&&S._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&S.instanceColor!==null,instancingMorph:Bt&&S.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:nt===null?r.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Tr,alphaToCoverage:!!A.alphaToCoverage,map:Gt,matcap:it,envMap:ut,envMapMode:ut&&I.mapping,envMapCubeUVHeight:E,aoMap:G,lightMap:Ft,bumpMap:ft,normalMap:It,displacementMap:u&&vt,emissiveMap:qt,normalMapObjectSpace:It&&A.normalMapType===g0,normalMapTangentSpace:It&&A.normalMapType===Yf,metalnessMap:Rt,roughnessMap:O,anisotropy:B,anisotropyMap:Mt,clearcoat:J,clearcoatMap:Ct,clearcoatNormalMap:ce,clearcoatRoughnessMap:pt,dispersion:st,iridescence:ct,iridescenceMap:Nt,iridescenceThicknessMap:Xt,sheen:rt,sheenColorMap:jt,sheenRoughnessMap:Lt,specularMap:de,specularColorMap:ae,specularIntensityMap:Ie,transmission:Ut,transmissionMap:X,thicknessMap:bt,gradientMap:tt,opaque:A.transparent===!1&&A.blending===fr&&A.alphaToCoverage===!1,alphaMap:at,alphaTest:Tt,alphaHash:Et,combine:A.combine,mapUv:Gt&&x(A.map.channel),aoMapUv:G&&x(A.aoMap.channel),lightMapUv:Ft&&x(A.lightMap.channel),bumpMapUv:ft&&x(A.bumpMap.channel),normalMapUv:It&&x(A.normalMap.channel),displacementMapUv:vt&&x(A.displacementMap.channel),emissiveMapUv:qt&&x(A.emissiveMap.channel),metalnessMapUv:Rt&&x(A.metalnessMap.channel),roughnessMapUv:O&&x(A.roughnessMap.channel),anisotropyMapUv:Mt&&x(A.anisotropyMap.channel),clearcoatMapUv:Ct&&x(A.clearcoatMap.channel),clearcoatNormalMapUv:ce&&x(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&x(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&x(A.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&x(A.iridescenceThicknessMap.channel),sheenColorMapUv:jt&&x(A.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&x(A.sheenRoughnessMap.channel),specularMapUv:de&&x(A.specularMap.channel),specularColorMapUv:ae&&x(A.specularColorMap.channel),specularIntensityMapUv:Ie&&x(A.specularIntensityMap.channel),transmissionMapUv:X&&x(A.transmissionMap.channel),thicknessMapUv:bt&&x(A.thicknessMap.channel),alphaMapUv:at&&x(A.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(It||B),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!P.attributes.uv&&(Gt||at),fog:!!T,useFog:A.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:xt,skinning:S.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:W,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:r.shadowMap.enabled&&y.length>0,shadowMapType:r.shadowMap.type,toneMapping:We,decodeVideoTexture:Gt&&A.map.isVideoTexture===!0&&he.getTransfer(A.map.colorSpace)===ye,decodeVideoTextureEmissive:qt&&A.emissiveMap.isVideoTexture===!0&&he.getTransfer(A.emissiveMap.colorSpace)===ye,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Ye,flipSided:A.side===rn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:ie&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&A.extensions.multiDraw===!0||Vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return fn.vertexUv1s=c.has(1),fn.vertexUv2s=c.has(2),fn.vertexUv3s=c.has(3),c.clear(),fn}function g(A){let w=[];if(A.shaderID?w.push(A.shaderID):(w.push(A.customVertexShaderID),w.push(A.customFragmentShaderID)),A.defines!==void 0)for(let y in A.defines)w.push(y),w.push(A.defines[y]);return A.isRawShaderMaterial===!1&&(v(w,A),b(w,A),w.push(r.outputColorSpace)),w.push(A.customProgramCacheKey),w.join()}function v(A,w){A.push(w.precision),A.push(w.outputColorSpace),A.push(w.envMapMode),A.push(w.envMapCubeUVHeight),A.push(w.mapUv),A.push(w.alphaMapUv),A.push(w.lightMapUv),A.push(w.aoMapUv),A.push(w.bumpMapUv),A.push(w.normalMapUv),A.push(w.displacementMapUv),A.push(w.emissiveMapUv),A.push(w.metalnessMapUv),A.push(w.roughnessMapUv),A.push(w.anisotropyMapUv),A.push(w.clearcoatMapUv),A.push(w.clearcoatNormalMapUv),A.push(w.clearcoatRoughnessMapUv),A.push(w.iridescenceMapUv),A.push(w.iridescenceThicknessMapUv),A.push(w.sheenColorMapUv),A.push(w.sheenRoughnessMapUv),A.push(w.specularMapUv),A.push(w.specularColorMapUv),A.push(w.specularIntensityMapUv),A.push(w.transmissionMapUv),A.push(w.thicknessMapUv),A.push(w.combine),A.push(w.fogExp2),A.push(w.sizeAttenuation),A.push(w.morphTargetsCount),A.push(w.morphAttributeCount),A.push(w.numDirLights),A.push(w.numPointLights),A.push(w.numSpotLights),A.push(w.numSpotLightMaps),A.push(w.numHemiLights),A.push(w.numRectAreaLights),A.push(w.numDirLightShadows),A.push(w.numPointLightShadows),A.push(w.numSpotLightShadows),A.push(w.numSpotLightShadowsWithMaps),A.push(w.numLightProbes),A.push(w.shadowMapType),A.push(w.toneMapping),A.push(w.numClippingPlanes),A.push(w.numClipIntersection),A.push(w.depthPacking)}function b(A,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),A.push(a.mask)}function _(A){let w=p[A.type],y;if(w){let R=ri[w];y=ui.clone(R.uniforms)}else y=A.uniforms;return y}function N(A,w){let y;for(let R=0,S=h.length;R<S;R++){let T=h[R];if(T.cacheKey===w){y=T,++y.usedTimes;break}}return y===void 0&&(y=new $v(r,w,A,s),h.push(y)),y}function C(A){if(--A.usedTimes===0){let w=h.indexOf(A);h[w]=h[h.length-1],h.pop(),A.destroy()}}function D(A){l.remove(A)}function F(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:_,acquireProgram:N,releaseProgram:C,releaseShaderCache:D,programs:h,dispose:F}}function Kv(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Qv(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function ff(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function pf(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(d,u,f,p,x,m){let g=r[t];return g===void 0?(g={id:d.id,object:d,geometry:u,material:f,groupOrder:p,renderOrder:d.renderOrder,z:x,group:m},r[t]=g):(g.id=d.id,g.object=d,g.geometry=u,g.material=f,g.groupOrder=p,g.renderOrder=d.renderOrder,g.z=x,g.group=m),t++,g}function a(d,u,f,p,x,m){let g=o(d,u,f,p,x,m);f.transmission>0?n.push(g):f.transparent===!0?i.push(g):e.push(g)}function l(d,u,f,p,x,m){let g=o(d,u,f,p,x,m);f.transmission>0?n.unshift(g):f.transparent===!0?i.unshift(g):e.unshift(g)}function c(d,u){e.length>1&&e.sort(d||Qv),n.length>1&&n.sort(u||ff),i.length>1&&i.sort(u||ff)}function h(){for(let d=t,u=r.length;d<u;d++){let f=r[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function t_(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new pf,r.set(n,[o])):i>=s.length?(o=new pf,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function e_(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new ht};break;case"SpotLight":e={position:new k,direction:new k,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":e={color:new ht,position:new k,halfWidth:new k,halfHeight:new k};break}return r[t.id]=e,e}}}function n_(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var i_=0;function s_(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function r_(r){let t=new e_,e=n_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let i=new k,s=new le,o=new le;function a(c){let h=0,d=0,u=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,v=0,b=0,_=0,N=0,C=0,D=0;c.sort(s_);for(let A=0,w=c.length;A<w;A++){let y=c[A],R=y.color,S=y.intensity,T=y.distance,P=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)h+=R.r*S,d+=R.g*S,u+=R.b*S;else if(y.isLightProbe){for(let M=0;M<9;M++)n.probe[M].addScaledVector(y.sh.coefficients[M],S);D++}else if(y.isDirectionalLight){let M=t.get(y);if(M.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let I=y.shadow,E=e.get(y);E.shadowIntensity=I.intensity,E.shadowBias=I.bias,E.shadowNormalBias=I.normalBias,E.shadowRadius=I.radius,E.shadowMapSize=I.mapSize,n.directionalShadow[f]=E,n.directionalShadowMap[f]=P,n.directionalShadowMatrix[f]=y.shadow.matrix,v++}n.directional[f]=M,f++}else if(y.isSpotLight){let M=t.get(y);M.position.setFromMatrixPosition(y.matrixWorld),M.color.copy(R).multiplyScalar(S),M.distance=T,M.coneCos=Math.cos(y.angle),M.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),M.decay=y.decay,n.spot[x]=M;let I=y.shadow;if(y.map&&(n.spotLightMap[N]=y.map,N++,I.updateMatrices(y),y.castShadow&&C++),n.spotLightMatrix[x]=I.matrix,y.castShadow){let E=e.get(y);E.shadowIntensity=I.intensity,E.shadowBias=I.bias,E.shadowNormalBias=I.normalBias,E.shadowRadius=I.radius,E.shadowMapSize=I.mapSize,n.spotShadow[x]=E,n.spotShadowMap[x]=P,_++}x++}else if(y.isRectAreaLight){let M=t.get(y);M.color.copy(R).multiplyScalar(S),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),n.rectArea[m]=M,m++}else if(y.isPointLight){let M=t.get(y);if(M.color.copy(y.color).multiplyScalar(y.intensity),M.distance=y.distance,M.decay=y.decay,y.castShadow){let I=y.shadow,E=e.get(y);E.shadowIntensity=I.intensity,E.shadowBias=I.bias,E.shadowNormalBias=I.normalBias,E.shadowRadius=I.radius,E.shadowMapSize=I.mapSize,E.shadowCameraNear=I.camera.near,E.shadowCameraFar=I.camera.far,n.pointShadow[p]=E,n.pointShadowMap[p]=P,n.pointShadowMatrix[p]=y.shadow.matrix,b++}n.point[p]=M,p++}else if(y.isHemisphereLight){let M=t.get(y);M.skyColor.copy(y.color).multiplyScalar(S),M.groundColor.copy(y.groundColor).multiplyScalar(S),n.hemi[g]=M,g++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let F=n.hash;(F.directionalLength!==f||F.pointLength!==p||F.spotLength!==x||F.rectAreaLength!==m||F.hemiLength!==g||F.numDirectionalShadows!==v||F.numPointShadows!==b||F.numSpotShadows!==_||F.numSpotMaps!==N||F.numLightProbes!==D)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+N-C,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=D,F.directionalLength=f,F.pointLength=p,F.spotLength=x,F.rectAreaLength=m,F.hemiLength=g,F.numDirectionalShadows=v,F.numPointShadows=b,F.numSpotShadows=_,F.numSpotMaps=N,F.numLightProbes=D,n.version=i_++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,m=h.matrixWorldInverse;for(let g=0,v=c.length;g<v;g++){let b=c[g];if(b.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),d++}else if(b.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(b.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function mf(r){let t=new r_(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function o_(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new mf(r),t.set(i,[a])):s>=o.length?(a=new mf(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Mh=class extends ci{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=p0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bh=class extends ci{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},a_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l_=`uniform sampler2D shadow_pass;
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
}`;function c_(r,t,e){let n=new lo,i=new lt,s=new lt,o=new Se,a=new Mh({depthPacking:m0}),l=new bh,c={},h=e.maxTextureSize,d={[ji]:rn,[rn]:ji,[Ye]:Ye},u=new Te({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:a_,fragmentShader:l_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new be;p.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new At(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Df;let g=this.type;this.render=function(C,D,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let A=r.getRenderTarget(),w=r.getActiveCubeFace(),y=r.getActiveMipmapLevel(),R=r.state;R.setBlending(li),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let S=g!==wi&&this.type===wi,T=g===wi&&this.type!==wi;for(let P=0,M=C.length;P<M;P++){let I=C[P],E=I.shadow;if(E===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;i.copy(E.mapSize);let z=E.getFrameExtents();if(i.multiply(z),s.copy(E.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/z.x),i.x=s.x*z.x,E.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/z.y),i.y=s.y*z.y,E.mapSize.y=s.y)),E.map===null||S===!0||T===!0){let V=this.type!==wi?{minFilter:Bn,magFilter:Bn}:{};E.map!==null&&E.map.dispose(),E.map=new hn(i.x,i.y,V),E.map.texture.name=I.name+".shadowMap",E.camera.updateProjectionMatrix()}r.setRenderTarget(E.map),r.clear();let H=E.getViewportCount();for(let V=0;V<H;V++){let W=E.getViewport(V);o.set(s.x*W.x,s.y*W.y,s.x*W.z,s.y*W.w),R.viewport(o),E.updateMatrices(I,V),n=E.getFrustum(),_(D,F,E.camera,I,this.type)}E.isPointLightShadow!==!0&&this.type===wi&&v(E,F),E.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(A,w,y)};function v(C,D){let F=t.update(x);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new hn(i.x,i.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,r.setRenderTarget(C.mapPass),r.clear(),r.renderBufferDirect(D,null,F,u,x,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,r.setRenderTarget(C.map),r.clear(),r.renderBufferDirect(D,null,F,f,x,null)}function b(C,D,F,A){let w=null,y=F.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(y!==void 0)w=y;else if(w=F.isPointLight===!0?l:a,r.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let R=w.uuid,S=D.uuid,T=c[R];T===void 0&&(T={},c[R]=T);let P=T[S];P===void 0&&(P=w.clone(),T[S]=P,D.addEventListener("dispose",N)),w=P}if(w.visible=D.visible,w.wireframe=D.wireframe,A===wi?w.side=D.shadowSide!==null?D.shadowSide:D.side:w.side=D.shadowSide!==null?D.shadowSide:d[D.side],w.alphaMap=D.alphaMap,w.alphaTest=D.alphaTest,w.map=D.map,w.clipShadows=D.clipShadows,w.clippingPlanes=D.clippingPlanes,w.clipIntersection=D.clipIntersection,w.displacementMap=D.displacementMap,w.displacementScale=D.displacementScale,w.displacementBias=D.displacementBias,w.wireframeLinewidth=D.wireframeLinewidth,w.linewidth=D.linewidth,F.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let R=r.properties.get(w);R.light=F}return w}function _(C,D,F,A,w){if(C.visible===!1)return;if(C.layers.test(D.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&w===wi)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,C.matrixWorld);let S=t.update(C),T=C.material;if(Array.isArray(T)){let P=S.groups;for(let M=0,I=P.length;M<I;M++){let E=P[M],z=T[E.materialIndex];if(z&&z.visible){let H=b(C,z,A,w);C.onBeforeShadow(r,C,D,F,S,H,E),r.renderBufferDirect(F,null,S,H,C,E),C.onAfterShadow(r,C,D,F,S,H,E)}}}else if(T.visible){let P=b(C,T,A,w);C.onBeforeShadow(r,C,D,F,S,P,null),r.renderBufferDirect(F,null,S,P,C,null),C.onAfterShadow(r,C,D,F,S,P,null)}}let R=C.children;for(let S=0,T=R.length;S<T;S++)_(R[S],D,F,A,w)}function N(C){C.target.removeEventListener("dispose",N);for(let F in c){let A=c[F],w=C.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}var h_={[Sc]:Tc,[Ac]:Ic,[Rc]:Pc,[xr]:Cc,[Tc]:Sc,[Ic]:Ac,[Pc]:Rc,[Cc]:xr};function u_(r,t){function e(){let X=!1,bt=new Se,tt=null,at=new Se(0,0,0,0);return{setMask:function(Tt){tt!==Tt&&!X&&(r.colorMask(Tt,Tt,Tt,Tt),tt=Tt)},setLocked:function(Tt){X=Tt},setClear:function(Tt,Et,ie,We,fn){fn===!0&&(Tt*=We,Et*=We,ie*=We),bt.set(Tt,Et,ie,We),at.equals(bt)===!1&&(r.clearColor(Tt,Et,ie,We),at.copy(bt))},reset:function(){X=!1,tt=null,at.set(-1,0,0,0)}}}function n(){let X=!1,bt=!1,tt=null,at=null,Tt=null;return{setReversed:function(Et){if(bt!==Et){let ie=t.get("EXT_clip_control");bt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT);let We=Tt;Tt=null,this.setClear(We)}bt=Et},getReversed:function(){return bt},setTest:function(Et){Et?nt(r.DEPTH_TEST):xt(r.DEPTH_TEST)},setMask:function(Et){tt!==Et&&!X&&(r.depthMask(Et),tt=Et)},setFunc:function(Et){if(bt&&(Et=h_[Et]),at!==Et){switch(Et){case Sc:r.depthFunc(r.NEVER);break;case Tc:r.depthFunc(r.ALWAYS);break;case Ac:r.depthFunc(r.LESS);break;case xr:r.depthFunc(r.LEQUAL);break;case Rc:r.depthFunc(r.EQUAL);break;case Cc:r.depthFunc(r.GEQUAL);break;case Ic:r.depthFunc(r.GREATER);break;case Pc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}at=Et}},setLocked:function(Et){X=Et},setClear:function(Et){Tt!==Et&&(bt&&(Et=1-Et),r.clearDepth(Et),Tt=Et)},reset:function(){X=!1,tt=null,at=null,Tt=null,bt=!1}}}function i(){let X=!1,bt=null,tt=null,at=null,Tt=null,Et=null,ie=null,We=null,fn=null;return{setTest:function(_e){X||(_e?nt(r.STENCIL_TEST):xt(r.STENCIL_TEST))},setMask:function(_e){bt!==_e&&!X&&(r.stencilMask(_e),bt=_e)},setFunc:function(_e,Zn,gi){(tt!==_e||at!==Zn||Tt!==gi)&&(r.stencilFunc(_e,Zn,gi),tt=_e,at=Zn,Tt=gi)},setOp:function(_e,Zn,gi){(Et!==_e||ie!==Zn||We!==gi)&&(r.stencilOp(_e,Zn,gi),Et=_e,ie=Zn,We=gi)},setLocked:function(_e){X=_e},setClear:function(_e){fn!==_e&&(r.clearStencil(_e),fn=_e)},reset:function(){X=!1,bt=null,tt=null,at=null,Tt=null,Et=null,ie=null,We=null,fn=null}}}let s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],p=null,x=!1,m=null,g=null,v=null,b=null,_=null,N=null,C=null,D=new ht(0,0,0),F=0,A=!1,w=null,y=null,R=null,S=null,T=null,P=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,I=0,E=r.getParameter(r.VERSION);E.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(E)[1]),M=I>=1):E.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(E)[1]),M=I>=2);let z=null,H={},V=r.getParameter(r.SCISSOR_BOX),W=r.getParameter(r.VIEWPORT),$=new Se().fromArray(V),q=new Se().fromArray(W);function j(X,bt,tt,at){let Tt=new Uint8Array(4),Et=r.createTexture();r.bindTexture(X,Et),r.texParameteri(X,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(X,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ie=0;ie<tt;ie++)X===r.TEXTURE_3D||X===r.TEXTURE_2D_ARRAY?r.texImage3D(bt,0,r.RGBA,1,1,at,0,r.RGBA,r.UNSIGNED_BYTE,Tt):r.texImage2D(bt+ie,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Tt);return Et}let et={};et[r.TEXTURE_2D]=j(r.TEXTURE_2D,r.TEXTURE_2D,1),et[r.TEXTURE_CUBE_MAP]=j(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[r.TEXTURE_2D_ARRAY]=j(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),et[r.TEXTURE_3D]=j(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(r.DEPTH_TEST),o.setFunc(xr),ft(!1),It(yd),nt(r.CULL_FACE),G(li);function nt(X){h[X]!==!0&&(r.enable(X),h[X]=!0)}function xt(X){h[X]!==!1&&(r.disable(X),h[X]=!1)}function Bt(X,bt){return d[X]!==bt?(r.bindFramebuffer(X,bt),d[X]=bt,X===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=bt),X===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=bt),!0):!1}function Vt(X,bt){let tt=f,at=!1;if(X){tt=u.get(bt),tt===void 0&&(tt=[],u.set(bt,tt));let Tt=X.textures;if(tt.length!==Tt.length||tt[0]!==r.COLOR_ATTACHMENT0){for(let Et=0,ie=Tt.length;Et<ie;Et++)tt[Et]=r.COLOR_ATTACHMENT0+Et;tt.length=Tt.length,at=!0}}else tt[0]!==r.BACK&&(tt[0]=r.BACK,at=!0);at&&r.drawBuffers(tt)}function Gt(X){return p!==X?(r.useProgram(X),p=X,!0):!1}let it={[Ms]:r.FUNC_ADD,[Ym]:r.FUNC_SUBTRACT,[Zm]:r.FUNC_REVERSE_SUBTRACT};it[$m]=r.MIN,it[jm]=r.MAX;let ut={[Jm]:r.ZERO,[Km]:r.ONE,[Qm]:r.SRC_COLOR,[wc]:r.SRC_ALPHA,[r0]:r.SRC_ALPHA_SATURATE,[i0]:r.DST_COLOR,[e0]:r.DST_ALPHA,[t0]:r.ONE_MINUS_SRC_COLOR,[Ec]:r.ONE_MINUS_SRC_ALPHA,[s0]:r.ONE_MINUS_DST_COLOR,[n0]:r.ONE_MINUS_DST_ALPHA,[o0]:r.CONSTANT_COLOR,[a0]:r.ONE_MINUS_CONSTANT_COLOR,[l0]:r.CONSTANT_ALPHA,[c0]:r.ONE_MINUS_CONSTANT_ALPHA};function G(X,bt,tt,at,Tt,Et,ie,We,fn,_e){if(X===li){x===!0&&(xt(r.BLEND),x=!1);return}if(x===!1&&(nt(r.BLEND),x=!0),X!==Xm){if(X!==m||_e!==A){if((g!==Ms||_!==Ms)&&(r.blendEquation(r.FUNC_ADD),g=Ms,_=Ms),_e)switch(X){case fr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ze:r.blendFunc(r.ONE,r.ONE);break;case vd:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case _d:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case fr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ze:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case vd:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case _d:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}v=null,b=null,N=null,C=null,D.set(0,0,0),F=0,m=X,A=_e}return}Tt=Tt||bt,Et=Et||tt,ie=ie||at,(bt!==g||Tt!==_)&&(r.blendEquationSeparate(it[bt],it[Tt]),g=bt,_=Tt),(tt!==v||at!==b||Et!==N||ie!==C)&&(r.blendFuncSeparate(ut[tt],ut[at],ut[Et],ut[ie]),v=tt,b=at,N=Et,C=ie),(We.equals(D)===!1||fn!==F)&&(r.blendColor(We.r,We.g,We.b,fn),D.copy(We),F=fn),m=X,A=!1}function Ft(X,bt){X.side===Ye?xt(r.CULL_FACE):nt(r.CULL_FACE);let tt=X.side===rn;bt&&(tt=!tt),ft(tt),X.blending===fr&&X.transparent===!1?G(li):G(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),s.setMask(X.colorWrite);let at=X.stencilWrite;a.setTest(at),at&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),qt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?nt(r.SAMPLE_ALPHA_TO_COVERAGE):xt(r.SAMPLE_ALPHA_TO_COVERAGE)}function ft(X){w!==X&&(X?r.frontFace(r.CW):r.frontFace(r.CCW),w=X)}function It(X){X!==Wm?(nt(r.CULL_FACE),X!==y&&(X===yd?r.cullFace(r.BACK):X===qm?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):xt(r.CULL_FACE),y=X}function vt(X){X!==R&&(M&&r.lineWidth(X),R=X)}function qt(X,bt,tt){X?(nt(r.POLYGON_OFFSET_FILL),(S!==bt||T!==tt)&&(r.polygonOffset(bt,tt),S=bt,T=tt)):xt(r.POLYGON_OFFSET_FILL)}function Rt(X){X?nt(r.SCISSOR_TEST):xt(r.SCISSOR_TEST)}function O(X){X===void 0&&(X=r.TEXTURE0+P-1),z!==X&&(r.activeTexture(X),z=X)}function B(X,bt,tt){tt===void 0&&(z===null?tt=r.TEXTURE0+P-1:tt=z);let at=H[tt];at===void 0&&(at={type:void 0,texture:void 0},H[tt]=at),(at.type!==X||at.texture!==bt)&&(z!==tt&&(r.activeTexture(tt),z=tt),r.bindTexture(X,bt||et[X]),at.type=X,at.texture=bt)}function J(){let X=H[z];X!==void 0&&X.type!==void 0&&(r.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function st(){try{r.compressedTexImage2D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ct(){try{r.compressedTexImage3D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function rt(){try{r.texSubImage2D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ut(){try{r.texSubImage3D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Mt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ct(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ce(){try{r.texStorage2D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function pt(){try{r.texStorage3D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Nt(){try{r.texImage2D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Xt(){try{r.texImage3D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function jt(X){$.equals(X)===!1&&(r.scissor(X.x,X.y,X.z,X.w),$.copy(X))}function Lt(X){q.equals(X)===!1&&(r.viewport(X.x,X.y,X.z,X.w),q.copy(X))}function de(X,bt){let tt=c.get(bt);tt===void 0&&(tt=new WeakMap,c.set(bt,tt));let at=tt.get(X);at===void 0&&(at=r.getUniformBlockIndex(bt,X.name),tt.set(X,at))}function ae(X,bt){let at=c.get(bt).get(X);l.get(bt)!==at&&(r.uniformBlockBinding(bt,at,X.__bindingPointIndex),l.set(bt,at))}function Ie(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},z=null,H={},d={},u=new WeakMap,f=[],p=null,x=!1,m=null,g=null,v=null,b=null,_=null,N=null,C=null,D=new ht(0,0,0),F=0,A=!1,w=null,y=null,R=null,S=null,T=null,$.set(0,0,r.canvas.width,r.canvas.height),q.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:nt,disable:xt,bindFramebuffer:Bt,drawBuffers:Vt,useProgram:Gt,setBlending:G,setMaterial:Ft,setFlipSided:ft,setCullFace:It,setLineWidth:vt,setPolygonOffset:qt,setScissorTest:Rt,activeTexture:O,bindTexture:B,unbindTexture:J,compressedTexImage2D:st,compressedTexImage3D:ct,texImage2D:Nt,texImage3D:Xt,updateUBOMapping:de,uniformBlockBinding:ae,texStorage2D:ce,texStorage3D:pt,texSubImage2D:rt,texSubImage3D:Ut,compressedTexSubImage2D:Mt,compressedTexSubImage3D:Ct,scissor:jt,viewport:Lt,reset:Ie}}function gf(r,t,e,n){let i=d_(n);switch(e){case Hf:return r*t;case Gf:return r*t;case Wf:return r*t*2;case au:return r*t/i.components*i.byteLength;case lu:return r*t/i.components*i.byteLength;case qf:return r*t*2/i.components*i.byteLength;case cu:return r*t*2/i.components*i.byteLength;case Vf:return r*t*3/i.components*i.byteLength;case Qn:return r*t*4/i.components*i.byteLength;case hu:return r*t*4/i.components*i.byteLength;case _a:case Ma:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ba:case wa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Fc:case zc:return Math.max(r,16)*Math.max(t,8)/4;case Dc:case Uc:return Math.max(r,8)*Math.max(t,8)/2;case Oc:case kc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Hc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Gc:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case qc:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Yc:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case $c:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case jc:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Qc:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case th:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case eh:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Ea:case nh:case ih:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Xf:case sh:return Math.ceil(r/4)*Math.ceil(t/4)*8;case rh:case oh:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function d_(r){switch(r){case Ci:case zf:return{byteLength:1,components:1};case oo:case Of:case Dn:return{byteLength:2,components:1};case ru:case ou:return{byteLength:2,components:4};case Es:case su:case ai:return{byteLength:4,components:1};case kf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function f_(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(O,B){return f?new OffscreenCanvas(O,B):Aa("canvas")}function x(O,B,J){let st=1,ct=Rt(O);if((ct.width>J||ct.height>J)&&(st=J/Math.max(ct.width,ct.height)),st<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let rt=Math.floor(st*ct.width),Ut=Math.floor(st*ct.height);d===void 0&&(d=p(rt,Ut));let Mt=B?p(rt,Ut):d;return Mt.width=rt,Mt.height=Ut,Mt.getContext("2d").drawImage(O,0,0,rt,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+rt+"x"+Ut+")."),Mt}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),O;return O}function m(O){return O.generateMipmaps}function g(O){r.generateMipmap(O)}function v(O){return O.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?r.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(O,B,J,st,ct=!1){if(O!==null){if(r[O]!==void 0)return r[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let rt=B;if(B===r.RED&&(J===r.FLOAT&&(rt=r.R32F),J===r.HALF_FLOAT&&(rt=r.R16F),J===r.UNSIGNED_BYTE&&(rt=r.R8)),B===r.RED_INTEGER&&(J===r.UNSIGNED_BYTE&&(rt=r.R8UI),J===r.UNSIGNED_SHORT&&(rt=r.R16UI),J===r.UNSIGNED_INT&&(rt=r.R32UI),J===r.BYTE&&(rt=r.R8I),J===r.SHORT&&(rt=r.R16I),J===r.INT&&(rt=r.R32I)),B===r.RG&&(J===r.FLOAT&&(rt=r.RG32F),J===r.HALF_FLOAT&&(rt=r.RG16F),J===r.UNSIGNED_BYTE&&(rt=r.RG8)),B===r.RG_INTEGER&&(J===r.UNSIGNED_BYTE&&(rt=r.RG8UI),J===r.UNSIGNED_SHORT&&(rt=r.RG16UI),J===r.UNSIGNED_INT&&(rt=r.RG32UI),J===r.BYTE&&(rt=r.RG8I),J===r.SHORT&&(rt=r.RG16I),J===r.INT&&(rt=r.RG32I)),B===r.RGB_INTEGER&&(J===r.UNSIGNED_BYTE&&(rt=r.RGB8UI),J===r.UNSIGNED_SHORT&&(rt=r.RGB16UI),J===r.UNSIGNED_INT&&(rt=r.RGB32UI),J===r.BYTE&&(rt=r.RGB8I),J===r.SHORT&&(rt=r.RGB16I),J===r.INT&&(rt=r.RGB32I)),B===r.RGBA_INTEGER&&(J===r.UNSIGNED_BYTE&&(rt=r.RGBA8UI),J===r.UNSIGNED_SHORT&&(rt=r.RGBA16UI),J===r.UNSIGNED_INT&&(rt=r.RGBA32UI),J===r.BYTE&&(rt=r.RGBA8I),J===r.SHORT&&(rt=r.RGBA16I),J===r.INT&&(rt=r.RGBA32I)),B===r.RGB&&J===r.UNSIGNED_INT_5_9_9_9_REV&&(rt=r.RGB9_E5),B===r.RGBA){let Ut=ct?tl:he.getTransfer(st);J===r.FLOAT&&(rt=r.RGBA32F),J===r.HALF_FLOAT&&(rt=r.RGBA16F),J===r.UNSIGNED_BYTE&&(rt=Ut===ye?r.SRGB8_ALPHA8:r.RGBA8),J===r.UNSIGNED_SHORT_4_4_4_4&&(rt=r.RGBA4),J===r.UNSIGNED_SHORT_5_5_5_1&&(rt=r.RGB5_A1)}return(rt===r.R16F||rt===r.R32F||rt===r.RG16F||rt===r.RG32F||rt===r.RGBA16F||rt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function _(O,B){let J;return O?B===null||B===Es||B===_r?J=r.DEPTH24_STENCIL8:B===ai?J=r.DEPTH32F_STENCIL8:B===oo&&(J=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):B===null||B===Es||B===_r?J=r.DEPTH_COMPONENT24:B===ai?J=r.DEPTH_COMPONENT32F:B===oo&&(J=r.DEPTH_COMPONENT16),J}function N(O,B){return m(O)===!0||O.isFramebufferTexture&&O.minFilter!==Bn&&O.minFilter!==kn?Math.log2(Math.max(B.width,B.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?B.mipmaps.length:1}function C(O){let B=O.target;B.removeEventListener("dispose",C),F(B),B.isVideoTexture&&h.delete(B)}function D(O){let B=O.target;B.removeEventListener("dispose",D),w(B)}function F(O){let B=n.get(O);if(B.__webglInit===void 0)return;let J=O.source,st=u.get(J);if(st){let ct=st[B.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&A(O),Object.keys(st).length===0&&u.delete(J)}n.remove(O)}function A(O){let B=n.get(O);r.deleteTexture(B.__webglTexture);let J=O.source,st=u.get(J);delete st[B.__cacheKey],o.memory.textures--}function w(O){let B=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(B.__webglFramebuffer[st]))for(let ct=0;ct<B.__webglFramebuffer[st].length;ct++)r.deleteFramebuffer(B.__webglFramebuffer[st][ct]);else r.deleteFramebuffer(B.__webglFramebuffer[st]);B.__webglDepthbuffer&&r.deleteRenderbuffer(B.__webglDepthbuffer[st])}else{if(Array.isArray(B.__webglFramebuffer))for(let st=0;st<B.__webglFramebuffer.length;st++)r.deleteFramebuffer(B.__webglFramebuffer[st]);else r.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&r.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&r.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let st=0;st<B.__webglColorRenderbuffer.length;st++)B.__webglColorRenderbuffer[st]&&r.deleteRenderbuffer(B.__webglColorRenderbuffer[st]);B.__webglDepthRenderbuffer&&r.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let J=O.textures;for(let st=0,ct=J.length;st<ct;st++){let rt=n.get(J[st]);rt.__webglTexture&&(r.deleteTexture(rt.__webglTexture),o.memory.textures--),n.remove(J[st])}n.remove(O)}let y=0;function R(){y=0}function S(){let O=y;return O>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+i.maxTextures),y+=1,O}function T(O){let B=[];return B.push(O.wrapS),B.push(O.wrapT),B.push(O.wrapR||0),B.push(O.magFilter),B.push(O.minFilter),B.push(O.anisotropy),B.push(O.internalFormat),B.push(O.format),B.push(O.type),B.push(O.generateMipmaps),B.push(O.premultiplyAlpha),B.push(O.flipY),B.push(O.unpackAlignment),B.push(O.colorSpace),B.join()}function P(O,B){let J=n.get(O);if(O.isVideoTexture&&vt(O),O.isRenderTargetTexture===!1&&O.version>0&&J.__version!==O.version){let st=O.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(J,O,B);return}}e.bindTexture(r.TEXTURE_2D,J.__webglTexture,r.TEXTURE0+B)}function M(O,B){let J=n.get(O);if(O.version>0&&J.__version!==O.version){q(J,O,B);return}e.bindTexture(r.TEXTURE_2D_ARRAY,J.__webglTexture,r.TEXTURE0+B)}function I(O,B){let J=n.get(O);if(O.version>0&&J.__version!==O.version){q(J,O,B);return}e.bindTexture(r.TEXTURE_3D,J.__webglTexture,r.TEXTURE0+B)}function E(O,B){let J=n.get(O);if(O.version>0&&J.__version!==O.version){j(J,O,B);return}e.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture,r.TEXTURE0+B)}let z={[Qe]:r.REPEAT,[ws]:r.CLAMP_TO_EDGE,[Bc]:r.MIRRORED_REPEAT},H={[Bn]:r.NEAREST,[f0]:r.NEAREST_MIPMAP_NEAREST,[Ho]:r.NEAREST_MIPMAP_LINEAR,[kn]:r.LINEAR,[kl]:r.LINEAR_MIPMAP_NEAREST,[Si]:r.LINEAR_MIPMAP_LINEAR},V={[x0]:r.NEVER,[w0]:r.ALWAYS,[y0]:r.LESS,[Zf]:r.LEQUAL,[v0]:r.EQUAL,[b0]:r.GEQUAL,[_0]:r.GREATER,[M0]:r.NOTEQUAL};function W(O,B){if(B.type===ai&&t.has("OES_texture_float_linear")===!1&&(B.magFilter===kn||B.magFilter===kl||B.magFilter===Ho||B.magFilter===Si||B.minFilter===kn||B.minFilter===kl||B.minFilter===Ho||B.minFilter===Si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(O,r.TEXTURE_WRAP_S,z[B.wrapS]),r.texParameteri(O,r.TEXTURE_WRAP_T,z[B.wrapT]),(O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY)&&r.texParameteri(O,r.TEXTURE_WRAP_R,z[B.wrapR]),r.texParameteri(O,r.TEXTURE_MAG_FILTER,H[B.magFilter]),r.texParameteri(O,r.TEXTURE_MIN_FILTER,H[B.minFilter]),B.compareFunction&&(r.texParameteri(O,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(O,r.TEXTURE_COMPARE_FUNC,V[B.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(B.magFilter===Bn||B.minFilter!==Ho&&B.minFilter!==Si||B.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(B.anisotropy>1||n.get(B).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");r.texParameterf(O,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,i.getMaxAnisotropy())),n.get(B).__currentAnisotropy=B.anisotropy}}}function $(O,B){let J=!1;O.__webglInit===void 0&&(O.__webglInit=!0,B.addEventListener("dispose",C));let st=B.source,ct=u.get(st);ct===void 0&&(ct={},u.set(st,ct));let rt=T(B);if(rt!==O.__cacheKey){ct[rt]===void 0&&(ct[rt]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ct[rt].usedTimes++;let Ut=ct[O.__cacheKey];Ut!==void 0&&(ct[O.__cacheKey].usedTimes--,Ut.usedTimes===0&&A(B)),O.__cacheKey=rt,O.__webglTexture=ct[rt].texture}return J}function q(O,B,J){let st=r.TEXTURE_2D;(B.isDataArrayTexture||B.isCompressedArrayTexture)&&(st=r.TEXTURE_2D_ARRAY),B.isData3DTexture&&(st=r.TEXTURE_3D);let ct=$(O,B),rt=B.source;e.bindTexture(st,O.__webglTexture,r.TEXTURE0+J);let Ut=n.get(rt);if(rt.version!==Ut.__version||ct===!0){e.activeTexture(r.TEXTURE0+J);let Mt=he.getPrimaries(he.workingColorSpace),Ct=B.colorSpace===Yi?null:he.getPrimaries(B.colorSpace),ce=B.colorSpace===Yi||Mt===Ct?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,B.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,B.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let pt=x(B.image,!1,i.maxTextureSize);pt=qt(B,pt);let Nt=s.convert(B.format,B.colorSpace),Xt=s.convert(B.type),jt=b(B.internalFormat,Nt,Xt,B.colorSpace,B.isVideoTexture);W(st,B);let Lt,de=B.mipmaps,ae=B.isVideoTexture!==!0,Ie=Ut.__version===void 0||ct===!0,X=rt.dataReady,bt=N(B,pt);if(B.isDepthTexture)jt=_(B.format===Mr,B.type),Ie&&(ae?e.texStorage2D(r.TEXTURE_2D,1,jt,pt.width,pt.height):e.texImage2D(r.TEXTURE_2D,0,jt,pt.width,pt.height,0,Nt,Xt,null));else if(B.isDataTexture)if(de.length>0){ae&&Ie&&e.texStorage2D(r.TEXTURE_2D,bt,jt,de[0].width,de[0].height);for(let tt=0,at=de.length;tt<at;tt++)Lt=de[tt],ae?X&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,Lt.width,Lt.height,Nt,Xt,Lt.data):e.texImage2D(r.TEXTURE_2D,tt,jt,Lt.width,Lt.height,0,Nt,Xt,Lt.data);B.generateMipmaps=!1}else ae?(Ie&&e.texStorage2D(r.TEXTURE_2D,bt,jt,pt.width,pt.height),X&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,pt.width,pt.height,Nt,Xt,pt.data)):e.texImage2D(r.TEXTURE_2D,0,jt,pt.width,pt.height,0,Nt,Xt,pt.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){ae&&Ie&&e.texStorage3D(r.TEXTURE_2D_ARRAY,bt,jt,de[0].width,de[0].height,pt.depth);for(let tt=0,at=de.length;tt<at;tt++)if(Lt=de[tt],B.format!==Qn)if(Nt!==null)if(ae){if(X)if(B.layerUpdates.size>0){let Tt=gf(Lt.width,Lt.height,B.format,B.type);for(let Et of B.layerUpdates){let ie=Lt.data.subarray(Et*Tt/Lt.data.BYTES_PER_ELEMENT,(Et+1)*Tt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,Et,Lt.width,Lt.height,1,Nt,ie)}B.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,0,Lt.width,Lt.height,pt.depth,Nt,Lt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,tt,jt,Lt.width,Lt.height,pt.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?X&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,0,Lt.width,Lt.height,pt.depth,Nt,Xt,Lt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,tt,jt,Lt.width,Lt.height,pt.depth,0,Nt,Xt,Lt.data)}else{ae&&Ie&&e.texStorage2D(r.TEXTURE_2D,bt,jt,de[0].width,de[0].height);for(let tt=0,at=de.length;tt<at;tt++)Lt=de[tt],B.format!==Qn?Nt!==null?ae?X&&e.compressedTexSubImage2D(r.TEXTURE_2D,tt,0,0,Lt.width,Lt.height,Nt,Lt.data):e.compressedTexImage2D(r.TEXTURE_2D,tt,jt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?X&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,Lt.width,Lt.height,Nt,Xt,Lt.data):e.texImage2D(r.TEXTURE_2D,tt,jt,Lt.width,Lt.height,0,Nt,Xt,Lt.data)}else if(B.isDataArrayTexture)if(ae){if(Ie&&e.texStorage3D(r.TEXTURE_2D_ARRAY,bt,jt,pt.width,pt.height,pt.depth),X)if(B.layerUpdates.size>0){let tt=gf(pt.width,pt.height,B.format,B.type);for(let at of B.layerUpdates){let Tt=pt.data.subarray(at*tt/pt.data.BYTES_PER_ELEMENT,(at+1)*tt/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,at,pt.width,pt.height,1,Nt,Xt,Tt)}B.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Nt,Xt,pt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,jt,pt.width,pt.height,pt.depth,0,Nt,Xt,pt.data);else if(B.isData3DTexture)ae?(Ie&&e.texStorage3D(r.TEXTURE_3D,bt,jt,pt.width,pt.height,pt.depth),X&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Nt,Xt,pt.data)):e.texImage3D(r.TEXTURE_3D,0,jt,pt.width,pt.height,pt.depth,0,Nt,Xt,pt.data);else if(B.isFramebufferTexture){if(Ie)if(ae)e.texStorage2D(r.TEXTURE_2D,bt,jt,pt.width,pt.height);else{let tt=pt.width,at=pt.height;for(let Tt=0;Tt<bt;Tt++)e.texImage2D(r.TEXTURE_2D,Tt,jt,tt,at,0,Nt,Xt,null),tt>>=1,at>>=1}}else if(de.length>0){if(ae&&Ie){let tt=Rt(de[0]);e.texStorage2D(r.TEXTURE_2D,bt,jt,tt.width,tt.height)}for(let tt=0,at=de.length;tt<at;tt++)Lt=de[tt],ae?X&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,Nt,Xt,Lt):e.texImage2D(r.TEXTURE_2D,tt,jt,Nt,Xt,Lt);B.generateMipmaps=!1}else if(ae){if(Ie){let tt=Rt(pt);e.texStorage2D(r.TEXTURE_2D,bt,jt,tt.width,tt.height)}X&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Nt,Xt,pt)}else e.texImage2D(r.TEXTURE_2D,0,jt,Nt,Xt,pt);m(B)&&g(st),Ut.__version=rt.version,B.onUpdate&&B.onUpdate(B)}O.__version=B.version}function j(O,B,J){if(B.image.length!==6)return;let st=$(O,B),ct=B.source;e.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+J);let rt=n.get(ct);if(ct.version!==rt.__version||st===!0){e.activeTexture(r.TEXTURE0+J);let Ut=he.getPrimaries(he.workingColorSpace),Mt=B.colorSpace===Yi?null:he.getPrimaries(B.colorSpace),Ct=B.colorSpace===Yi||Ut===Mt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,B.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,B.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let ce=B.isCompressedTexture||B.image[0].isCompressedTexture,pt=B.image[0]&&B.image[0].isDataTexture,Nt=[];for(let at=0;at<6;at++)!ce&&!pt?Nt[at]=x(B.image[at],!0,i.maxCubemapSize):Nt[at]=pt?B.image[at].image:B.image[at],Nt[at]=qt(B,Nt[at]);let Xt=Nt[0],jt=s.convert(B.format,B.colorSpace),Lt=s.convert(B.type),de=b(B.internalFormat,jt,Lt,B.colorSpace),ae=B.isVideoTexture!==!0,Ie=rt.__version===void 0||st===!0,X=ct.dataReady,bt=N(B,Xt);W(r.TEXTURE_CUBE_MAP,B);let tt;if(ce){ae&&Ie&&e.texStorage2D(r.TEXTURE_CUBE_MAP,bt,de,Xt.width,Xt.height);for(let at=0;at<6;at++){tt=Nt[at].mipmaps;for(let Tt=0;Tt<tt.length;Tt++){let Et=tt[Tt];B.format!==Qn?jt!==null?ae?X&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt,0,0,Et.width,Et.height,jt,Et.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt,de,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?X&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt,0,0,Et.width,Et.height,jt,Lt,Et.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt,de,Et.width,Et.height,0,jt,Lt,Et.data)}}}else{if(tt=B.mipmaps,ae&&Ie){tt.length>0&&bt++;let at=Rt(Nt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,bt,de,at.width,at.height)}for(let at=0;at<6;at++)if(pt){ae?X&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Nt[at].width,Nt[at].height,jt,Lt,Nt[at].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,de,Nt[at].width,Nt[at].height,0,jt,Lt,Nt[at].data);for(let Tt=0;Tt<tt.length;Tt++){let ie=tt[Tt].image[at].image;ae?X&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt+1,0,0,ie.width,ie.height,jt,Lt,ie.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt+1,de,ie.width,ie.height,0,jt,Lt,ie.data)}}else{ae?X&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,jt,Lt,Nt[at]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,de,jt,Lt,Nt[at]);for(let Tt=0;Tt<tt.length;Tt++){let Et=tt[Tt];ae?X&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt+1,0,0,jt,Lt,Et.image[at]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt+1,de,jt,Lt,Et.image[at])}}}m(B)&&g(r.TEXTURE_CUBE_MAP),rt.__version=ct.version,B.onUpdate&&B.onUpdate(B)}O.__version=B.version}function et(O,B,J,st,ct,rt){let Ut=s.convert(J.format,J.colorSpace),Mt=s.convert(J.type),Ct=b(J.internalFormat,Ut,Mt,J.colorSpace),ce=n.get(B),pt=n.get(J);if(pt.__renderTarget=B,!ce.__hasExternalTextures){let Nt=Math.max(1,B.width>>rt),Xt=Math.max(1,B.height>>rt);ct===r.TEXTURE_3D||ct===r.TEXTURE_2D_ARRAY?e.texImage3D(ct,rt,Ct,Nt,Xt,B.depth,0,Ut,Mt,null):e.texImage2D(ct,rt,Ct,Nt,Xt,0,Ut,Mt,null)}e.bindFramebuffer(r.FRAMEBUFFER,O),It(B)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,st,ct,pt.__webglTexture,0,ft(B)):(ct===r.TEXTURE_2D||ct>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,st,ct,pt.__webglTexture,rt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function nt(O,B,J){if(r.bindRenderbuffer(r.RENDERBUFFER,O),B.depthBuffer){let st=B.depthTexture,ct=st&&st.isDepthTexture?st.type:null,rt=_(B.stencilBuffer,ct),Ut=B.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Mt=ft(B);It(B)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Mt,rt,B.width,B.height):J?r.renderbufferStorageMultisample(r.RENDERBUFFER,Mt,rt,B.width,B.height):r.renderbufferStorage(r.RENDERBUFFER,rt,B.width,B.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ut,r.RENDERBUFFER,O)}else{let st=B.textures;for(let ct=0;ct<st.length;ct++){let rt=st[ct],Ut=s.convert(rt.format,rt.colorSpace),Mt=s.convert(rt.type),Ct=b(rt.internalFormat,Ut,Mt,rt.colorSpace),ce=ft(B);J&&It(B)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ce,Ct,B.width,B.height):It(B)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ce,Ct,B.width,B.height):r.renderbufferStorage(r.RENDERBUFFER,Ct,B.width,B.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function xt(O,B){if(B&&B.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,O),!(B.depthTexture&&B.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=n.get(B.depthTexture);st.__renderTarget=B,(!st.__webglTexture||B.depthTexture.image.width!==B.width||B.depthTexture.image.height!==B.height)&&(B.depthTexture.image.width=B.width,B.depthTexture.image.height=B.height,B.depthTexture.needsUpdate=!0),P(B.depthTexture,0);let ct=st.__webglTexture,rt=ft(B);if(B.depthTexture.format===pr)It(B)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ct,0,rt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ct,0);else if(B.depthTexture.format===Mr)It(B)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ct,0,rt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function Bt(O){let B=n.get(O),J=O.isWebGLCubeRenderTarget===!0;if(B.__boundDepthTexture!==O.depthTexture){let st=O.depthTexture;if(B.__depthDisposeCallback&&B.__depthDisposeCallback(),st){let ct=()=>{delete B.__boundDepthTexture,delete B.__depthDisposeCallback,st.removeEventListener("dispose",ct)};st.addEventListener("dispose",ct),B.__depthDisposeCallback=ct}B.__boundDepthTexture=st}if(O.depthTexture&&!B.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");xt(B.__webglFramebuffer,O)}else if(J){B.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(r.FRAMEBUFFER,B.__webglFramebuffer[st]),B.__webglDepthbuffer[st]===void 0)B.__webglDepthbuffer[st]=r.createRenderbuffer(),nt(B.__webglDepthbuffer[st],O,!1);else{let ct=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,rt=B.__webglDepthbuffer[st];r.bindRenderbuffer(r.RENDERBUFFER,rt),r.framebufferRenderbuffer(r.FRAMEBUFFER,ct,r.RENDERBUFFER,rt)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,B.__webglFramebuffer),B.__webglDepthbuffer===void 0)B.__webglDepthbuffer=r.createRenderbuffer(),nt(B.__webglDepthbuffer,O,!1);else{let st=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ct=B.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ct),r.framebufferRenderbuffer(r.FRAMEBUFFER,st,r.RENDERBUFFER,ct)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Vt(O,B,J){let st=n.get(O);B!==void 0&&et(st.__webglFramebuffer,O,O.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),J!==void 0&&Bt(O)}function Gt(O){let B=O.texture,J=n.get(O),st=n.get(B);O.addEventListener("dispose",D);let ct=O.textures,rt=O.isWebGLCubeRenderTarget===!0,Ut=ct.length>1;if(Ut||(st.__webglTexture===void 0&&(st.__webglTexture=r.createTexture()),st.__version=B.version,o.memory.textures++),rt){J.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(B.mipmaps&&B.mipmaps.length>0){J.__webglFramebuffer[Mt]=[];for(let Ct=0;Ct<B.mipmaps.length;Ct++)J.__webglFramebuffer[Mt][Ct]=r.createFramebuffer()}else J.__webglFramebuffer[Mt]=r.createFramebuffer()}else{if(B.mipmaps&&B.mipmaps.length>0){J.__webglFramebuffer=[];for(let Mt=0;Mt<B.mipmaps.length;Mt++)J.__webglFramebuffer[Mt]=r.createFramebuffer()}else J.__webglFramebuffer=r.createFramebuffer();if(Ut)for(let Mt=0,Ct=ct.length;Mt<Ct;Mt++){let ce=n.get(ct[Mt]);ce.__webglTexture===void 0&&(ce.__webglTexture=r.createTexture(),o.memory.textures++)}if(O.samples>0&&It(O)===!1){J.__webglMultisampledFramebuffer=r.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Mt=0;Mt<ct.length;Mt++){let Ct=ct[Mt];J.__webglColorRenderbuffer[Mt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,J.__webglColorRenderbuffer[Mt]);let ce=s.convert(Ct.format,Ct.colorSpace),pt=s.convert(Ct.type),Nt=b(Ct.internalFormat,ce,pt,Ct.colorSpace,O.isXRRenderTarget===!0),Xt=ft(O);r.renderbufferStorageMultisample(r.RENDERBUFFER,Xt,Nt,O.width,O.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.RENDERBUFFER,J.__webglColorRenderbuffer[Mt])}r.bindRenderbuffer(r.RENDERBUFFER,null),O.depthBuffer&&(J.__webglDepthRenderbuffer=r.createRenderbuffer(),nt(J.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(rt){e.bindTexture(r.TEXTURE_CUBE_MAP,st.__webglTexture),W(r.TEXTURE_CUBE_MAP,B);for(let Mt=0;Mt<6;Mt++)if(B.mipmaps&&B.mipmaps.length>0)for(let Ct=0;Ct<B.mipmaps.length;Ct++)et(J.__webglFramebuffer[Mt][Ct],O,B,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Ct);else et(J.__webglFramebuffer[Mt],O,B,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);m(B)&&g(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let Mt=0,Ct=ct.length;Mt<Ct;Mt++){let ce=ct[Mt],pt=n.get(ce);e.bindTexture(r.TEXTURE_2D,pt.__webglTexture),W(r.TEXTURE_2D,ce),et(J.__webglFramebuffer,O,ce,r.COLOR_ATTACHMENT0+Mt,r.TEXTURE_2D,0),m(ce)&&g(r.TEXTURE_2D)}e.unbindTexture()}else{let Mt=r.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Mt=O.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Mt,st.__webglTexture),W(Mt,B),B.mipmaps&&B.mipmaps.length>0)for(let Ct=0;Ct<B.mipmaps.length;Ct++)et(J.__webglFramebuffer[Ct],O,B,r.COLOR_ATTACHMENT0,Mt,Ct);else et(J.__webglFramebuffer,O,B,r.COLOR_ATTACHMENT0,Mt,0);m(B)&&g(Mt),e.unbindTexture()}O.depthBuffer&&Bt(O)}function it(O){let B=O.textures;for(let J=0,st=B.length;J<st;J++){let ct=B[J];if(m(ct)){let rt=v(O),Ut=n.get(ct).__webglTexture;e.bindTexture(rt,Ut),g(rt),e.unbindTexture()}}}let ut=[],G=[];function Ft(O){if(O.samples>0){if(It(O)===!1){let B=O.textures,J=O.width,st=O.height,ct=r.COLOR_BUFFER_BIT,rt=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ut=n.get(O),Mt=B.length>1;if(Mt)for(let Ct=0;Ct<B.length;Ct++)e.bindFramebuffer(r.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ct,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Ut.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ct,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Ct=0;Ct<B.length;Ct++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ct|=r.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ct|=r.STENCIL_BUFFER_BIT)),Mt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ct]);let ce=n.get(B[Ct]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ce,0)}r.blitFramebuffer(0,0,J,st,0,0,J,st,ct,r.NEAREST),l===!0&&(ut.length=0,G.length=0,ut.push(r.COLOR_ATTACHMENT0+Ct),O.depthBuffer&&O.resolveDepthBuffer===!1&&(ut.push(rt),G.push(rt),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,G)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ut))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Mt)for(let Ct=0;Ct<B.length;Ct++){e.bindFramebuffer(r.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ct,r.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ct]);let ce=n.get(B[Ct]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Ut.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ct,r.TEXTURE_2D,ce,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){let B=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[B])}}}function ft(O){return Math.min(i.maxSamples,O.samples)}function It(O){let B=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function vt(O){let B=o.render.frame;h.get(O)!==B&&(h.set(O,B),O.update())}function qt(O,B){let J=O.colorSpace,st=O.format,ct=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||J!==Tr&&J!==Yi&&(he.getTransfer(J)===ye?(st!==Qn||ct!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),B}function Rt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=S,this.resetTextureUnits=R,this.setTexture2D=P,this.setTexture2DArray=M,this.setTexture3D=I,this.setTextureCube=E,this.rebindTextures=Vt,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=It}function p_(r,t){function e(n,i=Yi){let s,o=he.getTransfer(i);if(n===Ci)return r.UNSIGNED_BYTE;if(n===ru)return r.UNSIGNED_SHORT_4_4_4_4;if(n===ou)return r.UNSIGNED_SHORT_5_5_5_1;if(n===kf)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===zf)return r.BYTE;if(n===Of)return r.SHORT;if(n===oo)return r.UNSIGNED_SHORT;if(n===su)return r.INT;if(n===Es)return r.UNSIGNED_INT;if(n===ai)return r.FLOAT;if(n===Dn)return r.HALF_FLOAT;if(n===Hf)return r.ALPHA;if(n===Vf)return r.RGB;if(n===Qn)return r.RGBA;if(n===Gf)return r.LUMINANCE;if(n===Wf)return r.LUMINANCE_ALPHA;if(n===pr)return r.DEPTH_COMPONENT;if(n===Mr)return r.DEPTH_STENCIL;if(n===au)return r.RED;if(n===lu)return r.RED_INTEGER;if(n===qf)return r.RG;if(n===cu)return r.RG_INTEGER;if(n===hu)return r.RGBA_INTEGER;if(n===_a||n===Ma||n===ba||n===wa)if(o===ye)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===_a)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===_a)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ba)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dc||n===Fc||n===Uc||n===zc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Dc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oc||n===kc||n===Hc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Oc||n===kc)return o===ye?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Hc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Vc||n===Gc||n===Wc||n===qc||n===Xc||n===Yc||n===Zc||n===$c||n===jc||n===Jc||n===Kc||n===Qc||n===th||n===eh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Vc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$c)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===th)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eh)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ea||n===nh||n===ih)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ea)return o===ye?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ih)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xf||n===sh||n===rh||n===oh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ea)return s.COMPRESSED_RED_RGTC1_EXT;if(n===sh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_r?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var wh=class extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Me=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},m_={type:"move"},no=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(m_)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},g_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x_=`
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

}`,Eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new An,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Te({vertexShader:g_,fragmentShader:x_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new At(new Ae(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sh=class extends Ji{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=new Eh,m=e.getContextAttributes(),g=null,v=null,b=[],_=[],N=new lt,C=null,D=new gn;D.viewport=new Se;let F=new gn;F.viewport=new Se;let A=[D,F],w=new wh,y=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let j=b[q];return j===void 0&&(j=new no,b[q]=j),j.getTargetRaySpace()},this.getControllerGrip=function(q){let j=b[q];return j===void 0&&(j=new no,b[q]=j),j.getGripSpace()},this.getHand=function(q){let j=b[q];return j===void 0&&(j=new no,b[q]=j),j.getHandSpace()};function S(q){let j=_.indexOf(q.inputSource);if(j===-1)return;let et=b[j];et!==void 0&&(et.update(q.inputSource,q.frame,c||o),et.dispatchEvent({type:q.type,data:q.inputSource}))}function T(){i.removeEventListener("select",S),i.removeEventListener("selectstart",S),i.removeEventListener("selectend",S),i.removeEventListener("squeeze",S),i.removeEventListener("squeezestart",S),i.removeEventListener("squeezeend",S),i.removeEventListener("end",T),i.removeEventListener("inputsourceschange",P);for(let q=0;q<b.length;q++){let j=_[q];j!==null&&(_[q]=null,b[q].disconnect(j))}y=null,R=null,x.reset(),t.setRenderTarget(g),f=null,u=null,d=null,i=null,v=null,$.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",S),i.addEventListener("selectstart",S),i.addEventListener("selectend",S),i.addEventListener("squeeze",S),i.addEventListener("squeezestart",S),i.addEventListener("squeezeend",S),i.addEventListener("end",T),i.addEventListener("inputsourceschange",P),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(N),i.renderState.layers===void 0){let j={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,j),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new hn(f.framebufferWidth,f.framebufferHeight,{format:Qn,type:Ci,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,et=null,nt=null;m.depth&&(nt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=m.stencil?Mr:pr,et=m.stencil?_r:Es);let xt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:s};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(xt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new hn(u.textureWidth,u.textureHeight,{format:Qn,type:Ci,depthTexture:new Da(u.textureWidth,u.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),$.setContext(i),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function P(q){for(let j=0;j<q.removed.length;j++){let et=q.removed[j],nt=_.indexOf(et);nt>=0&&(_[nt]=null,b[nt].disconnect(et))}for(let j=0;j<q.added.length;j++){let et=q.added[j],nt=_.indexOf(et);if(nt===-1){for(let Bt=0;Bt<b.length;Bt++)if(Bt>=_.length){_.push(et),nt=Bt;break}else if(_[Bt]===null){_[Bt]=et,nt=Bt;break}if(nt===-1)break}let xt=b[nt];xt&&xt.connect(et)}}let M=new k,I=new k;function E(q,j,et){M.setFromMatrixPosition(j.matrixWorld),I.setFromMatrixPosition(et.matrixWorld);let nt=M.distanceTo(I),xt=j.projectionMatrix.elements,Bt=et.projectionMatrix.elements,Vt=xt[14]/(xt[10]-1),Gt=xt[14]/(xt[10]+1),it=(xt[9]+1)/xt[5],ut=(xt[9]-1)/xt[5],G=(xt[8]-1)/xt[0],Ft=(Bt[8]+1)/Bt[0],ft=Vt*G,It=Vt*Ft,vt=nt/(-G+Ft),qt=vt*-G;if(j.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(qt),q.translateZ(vt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),xt[10]===-1)q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Rt=Vt+vt,O=Gt+vt,B=ft-qt,J=It+(nt-qt),st=it*Gt/O*Rt,ct=ut*Gt/O*Rt;q.projectionMatrix.makePerspective(B,J,st,ct,Rt,O),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function z(q,j){j===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(j.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let j=q.near,et=q.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(et=x.depthFar)),w.near=F.near=D.near=j,w.far=F.far=D.far=et,(y!==w.near||R!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),y=w.near,R=w.far),D.layers.mask=q.layers.mask|2,F.layers.mask=q.layers.mask|4,w.layers.mask=D.layers.mask|F.layers.mask;let nt=q.parent,xt=w.cameras;z(w,nt);for(let Bt=0;Bt<xt.length;Bt++)z(xt[Bt],nt);xt.length===2?E(w,D,F):w.projectionMatrix.copy(D.projectionMatrix),H(q,w,nt)};function H(q,j,et){et===null?q.matrix.copy(j.matrixWorld):(q.matrix.copy(et.matrixWorld),q.matrix.invert(),q.matrix.multiply(j.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ch*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)};let V=null;function W(q,j){if(h=j.getViewerPose(c||o),p=j,h!==null){let et=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let nt=!1;et.length!==w.cameras.length&&(w.cameras.length=0,nt=!0);for(let Bt=0;Bt<et.length;Bt++){let Vt=et[Bt],Gt=null;if(f!==null)Gt=f.getViewport(Vt);else{let ut=d.getViewSubImage(u,Vt);Gt=ut.viewport,Bt===0&&(t.setRenderTargetTextures(v,ut.colorTexture,u.ignoreDepthValues?void 0:ut.depthStencilTexture),t.setRenderTarget(v))}let it=A[Bt];it===void 0&&(it=new gn,it.layers.enable(Bt),it.viewport=new Se,A[Bt]=it),it.matrix.fromArray(Vt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Vt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),Bt===0&&(w.matrix.copy(it.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),nt===!0&&w.cameras.push(it)}let xt=i.enabledFeatures;if(xt&&xt.includes("depth-sensing")){let Bt=d.getDepthInformation(et[0]);Bt&&Bt.isValid&&Bt.texture&&x.init(t,Bt,i.renderState)}}for(let et=0;et<b.length;et++){let nt=_[et],xt=b[et];nt!==null&&xt!==void 0&&xt.update(nt,j,c||o)}V&&V(q,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),p=null}let $=new Kf;$.setAnimationLoop(W),this.setAnimationLoop=function(q){V=q},this.dispose=function(){}}},vs=new bn,y_=new le;function v_(r,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Jf(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,b,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(m,g):g.isMeshToonMaterial?(s(m,g),d(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g)):g.isMeshStandardMaterial?(s(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===rn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===rn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),b=v.envMap,_=v.envMapRotation;b&&(m.envMap.value=b,vs.copy(_),vs.x*=-1,vs.y*=-1,vs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),m.envMapRotation.value.setFromMatrix4(y_.makeRotationFromEuler(vs)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===rn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function __(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,b){let _=b.program;n.uniformBlockBinding(v,_)}function c(v,b){let _=i[v.id];_===void 0&&(p(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",m));let N=b.program;n.updateUBOMapping(v,N);let C=t.render.frame;s[v.id]!==C&&(u(v),s[v.id]=C)}function h(v){let b=d();v.__bindingPointIndex=b;let _=r.createBuffer(),N=v.__size,C=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,N,C),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,b,_),_}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let b=i[v.id],_=v.uniforms,N=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,b);for(let C=0,D=_.length;C<D;C++){let F=Array.isArray(_[C])?_[C]:[_[C]];for(let A=0,w=F.length;A<w;A++){let y=F[A];if(f(y,C,A,N)===!0){let R=y.__offset,S=Array.isArray(y.value)?y.value:[y.value],T=0;for(let P=0;P<S.length;P++){let M=S[P],I=x(M);typeof M=="number"||typeof M=="boolean"?(y.__data[0]=M,r.bufferSubData(r.UNIFORM_BUFFER,R+T,y.__data)):M.isMatrix3?(y.__data[0]=M.elements[0],y.__data[1]=M.elements[1],y.__data[2]=M.elements[2],y.__data[3]=0,y.__data[4]=M.elements[3],y.__data[5]=M.elements[4],y.__data[6]=M.elements[5],y.__data[7]=0,y.__data[8]=M.elements[6],y.__data[9]=M.elements[7],y.__data[10]=M.elements[8],y.__data[11]=0):(M.toArray(y.__data,T),T+=I.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,R,y.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(v,b,_,N){let C=v.value,D=b+"_"+_;if(N[D]===void 0)return typeof C=="number"||typeof C=="boolean"?N[D]=C:N[D]=C.clone(),!0;{let F=N[D];if(typeof C=="number"||typeof C=="boolean"){if(F!==C)return N[D]=C,!0}else if(F.equals(C)===!1)return F.copy(C),!0}return!1}function p(v){let b=v.uniforms,_=0,N=16;for(let D=0,F=b.length;D<F;D++){let A=Array.isArray(b[D])?b[D]:[b[D]];for(let w=0,y=A.length;w<y;w++){let R=A[w],S=Array.isArray(R.value)?R.value:[R.value];for(let T=0,P=S.length;T<P;T++){let M=S[T],I=x(M),E=_%N,z=E%I.boundary,H=E+z;_+=z,H!==0&&N-H<I.storage&&(_+=N-H),R.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=_,_+=I.storage}}}let C=_%N;return C>0&&(_+=N-C),v.__size=_,v.__cache={},this}function x(v){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),b}function m(v){let b=v.target;b.removeEventListener("dispose",m);let _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),r.deleteBuffer(i[b.id]),delete i[b.id],delete s[b.id]}function g(){for(let v in i)r.deleteBuffer(i[v]);o=[],i={},s={}}return{bind:l,update:c,dispose:g}}var Fa=class{constructor(t={}){let{canvas:e=S0(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),x=new Int32Array(4),m=null,g=null,v=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ke,this.toneMapping=$i,this.toneMappingExposure=1;let _=this,N=!1,C=0,D=0,F=null,A=-1,w=null,y=new Se,R=new Se,S=null,T=new ht(0),P=0,M=e.width,I=e.height,E=1,z=null,H=null,V=new Se(0,0,M,I),W=new Se(0,0,M,I),$=!1,q=new lo,j=!1,et=!1,nt=new le,xt=new le,Bt=new k,Vt=new Se,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function ut(){return F===null?E:1}let G=n;function Ft(U,Y){return e.getContext(U,Y)}try{let U={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),G===null){let Y="webgl2";if(G=Ft(Y,U),G===null)throw Ft(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let ft,It,vt,qt,Rt,O,B,J,st,ct,rt,Ut,Mt,Ct,ce,pt,Nt,Xt,jt,Lt,de,ae,Ie,X;function bt(){ft=new Fy(G),ft.init(),ae=new p_(G,ft),It=new Iy(G,ft,t,ae),vt=new u_(G,ft),It.reverseDepthBuffer&&u&&vt.buffers.depth.setReversed(!0),qt=new Oy(G),Rt=new Kv,O=new f_(G,ft,vt,Rt,It,ae,qt),B=new Ny(_),J=new Dy(_),st=new X0(G),Ie=new Ry(G,st),ct=new Uy(G,st,qt,Ie),rt=new Hy(G,ct,st,qt),jt=new ky(G,It,O),pt=new Py(Rt),Ut=new Jv(_,B,J,ft,It,Ie,pt),Mt=new v_(_,Rt),Ct=new t_,ce=new o_(ft),Xt=new Ay(_,B,J,vt,rt,f,l),Nt=new c_(_,rt,It),X=new __(G,qt,It,vt),Lt=new Cy(G,ft,qt),de=new zy(G,ft,qt),qt.programs=Ut.programs,_.capabilities=It,_.extensions=ft,_.properties=Rt,_.renderLists=Ct,_.shadowMap=Nt,_.state=vt,_.info=qt}bt();let tt=new Sh(_,G);this.xr=tt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let U=ft.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=ft.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return E},this.setPixelRatio=function(U){U!==void 0&&(E=U,this.setSize(M,I,!1))},this.getSize=function(U){return U.set(M,I)},this.setSize=function(U,Y,K=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}M=U,I=Y,e.width=Math.floor(U*E),e.height=Math.floor(Y*E),K===!0&&(e.style.width=U+"px",e.style.height=Y+"px"),this.setViewport(0,0,U,Y)},this.getDrawingBufferSize=function(U){return U.set(M*E,I*E).floor()},this.setDrawingBufferSize=function(U,Y,K){M=U,I=Y,E=K,e.width=Math.floor(U*K),e.height=Math.floor(Y*K),this.setViewport(0,0,U,Y)},this.getCurrentViewport=function(U){return U.copy(y)},this.getViewport=function(U){return U.copy(V)},this.setViewport=function(U,Y,K,Q){U.isVector4?V.set(U.x,U.y,U.z,U.w):V.set(U,Y,K,Q),vt.viewport(y.copy(V).multiplyScalar(E).round())},this.getScissor=function(U){return U.copy(W)},this.setScissor=function(U,Y,K,Q){U.isVector4?W.set(U.x,U.y,U.z,U.w):W.set(U,Y,K,Q),vt.scissor(R.copy(W).multiplyScalar(E).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(U){vt.setScissorTest($=U)},this.setOpaqueSort=function(U){z=U},this.setTransparentSort=function(U){H=U},this.getClearColor=function(U){return U.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor.apply(Xt,arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha.apply(Xt,arguments)},this.clear=function(U=!0,Y=!0,K=!0){let Q=0;if(U){let Z=!1;if(F!==null){let gt=F.texture.format;Z=gt===hu||gt===cu||gt===lu}if(Z){let gt=F.texture.type,St=gt===Ci||gt===Es||gt===oo||gt===_r||gt===ru||gt===ou,zt=Xt.getClearColor(),Ot=Xt.getClearAlpha(),Kt=zt.r,se=zt.g,kt=zt.b;St?(p[0]=Kt,p[1]=se,p[2]=kt,p[3]=Ot,G.clearBufferuiv(G.COLOR,0,p)):(x[0]=Kt,x[1]=se,x[2]=kt,x[3]=Ot,G.clearBufferiv(G.COLOR,0,x))}else Q|=G.COLOR_BUFFER_BIT}Y&&(Q|=G.DEPTH_BUFFER_BIT),K&&(Q|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Ct.dispose(),ce.dispose(),Rt.dispose(),B.dispose(),J.dispose(),rt.dispose(),Ie.dispose(),X.dispose(),Ut.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",hd),tt.removeEventListener("sessionend",ud),fs.stop()};function at(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let U=qt.autoReset,Y=Nt.enabled,K=Nt.autoUpdate,Q=Nt.needsUpdate,Z=Nt.type;bt(),qt.autoReset=U,Nt.enabled=Y,Nt.autoUpdate=K,Nt.needsUpdate=Q,Nt.type=Z}function Et(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function ie(U){let Y=U.target;Y.removeEventListener("dispose",ie),We(Y)}function We(U){fn(U),Rt.remove(U)}function fn(U){let Y=Rt.get(U).programs;Y!==void 0&&(Y.forEach(function(K){Ut.releaseProgram(K)}),U.isShaderMaterial&&Ut.releaseShaderCache(U))}this.renderBufferDirect=function(U,Y,K,Q,Z,gt){Y===null&&(Y=Gt);let St=Z.isMesh&&Z.matrixWorld.determinant()<0,zt=Hm(U,Y,K,Q,Z);vt.setMaterial(Q,St);let Ot=K.index,Kt=1;if(Q.wireframe===!0){if(Ot=ct.getWireframeAttribute(K),Ot===void 0)return;Kt=2}let se=K.drawRange,kt=K.attributes.position,pe=se.start*Kt,Pe=(se.start+se.count)*Kt;gt!==null&&(pe=Math.max(pe,gt.start*Kt),Pe=Math.min(Pe,(gt.start+gt.count)*Kt)),Ot!==null?(pe=Math.max(pe,0),Pe=Math.min(Pe,Ot.count)):kt!=null&&(pe=Math.max(pe,0),Pe=Math.min(Pe,kt.count));let Fe=Pe-pe;if(Fe<0||Fe===1/0)return;Ie.setup(Z,Q,zt,K,Ot);let Tn,ge=Lt;if(Ot!==null&&(Tn=st.get(Ot),ge=de,ge.setIndex(Tn)),Z.isMesh)Q.wireframe===!0?(vt.setLineWidth(Q.wireframeLinewidth*ut()),ge.setMode(G.LINES)):ge.setMode(G.TRIANGLES);else if(Z.isLine){let Ht=Q.linewidth;Ht===void 0&&(Ht=1),vt.setLineWidth(Ht*ut()),Z.isLineSegments?ge.setMode(G.LINES):Z.isLineLoop?ge.setMode(G.LINE_LOOP):ge.setMode(G.LINE_STRIP)}else Z.isPoints?ge.setMode(G.POINTS):Z.isSprite&&ge.setMode(G.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)ge.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))ge.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Ht=Z._multiDrawStarts,xi=Z._multiDrawCounts,xe=Z._multiDrawCount,$n=Ot?st.get(Ot).bytesPerElement:1,qs=Rt.get(Q).currentProgram.getUniforms();for(let Pn=0;Pn<xe;Pn++)qs.setValue(G,"_gl_DrawID",Pn),ge.render(Ht[Pn]/$n,xi[Pn])}else if(Z.isInstancedMesh)ge.renderInstances(pe,Fe,Z.count);else if(K.isInstancedBufferGeometry){let Ht=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,xi=Math.min(K.instanceCount,Ht);ge.renderInstances(pe,Fe,xi)}else ge.render(pe,Fe)};function _e(U,Y,K){U.transparent===!0&&U.side===Ye&&U.forceSinglePass===!1?(U.side=rn,U.needsUpdate=!0,ko(U,Y,K),U.side=ji,U.needsUpdate=!0,ko(U,Y,K),U.side=Ye):ko(U,Y,K)}this.compile=function(U,Y,K=null){K===null&&(K=U),g=ce.get(K),g.init(Y),b.push(g),K.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(g.pushLight(Z),Z.castShadow&&g.pushShadow(Z))}),U!==K&&U.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(g.pushLight(Z),Z.castShadow&&g.pushShadow(Z))}),g.setupLights();let Q=new Set;return U.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let gt=Z.material;if(gt)if(Array.isArray(gt))for(let St=0;St<gt.length;St++){let zt=gt[St];_e(zt,K,Z),Q.add(zt)}else _e(gt,K,Z),Q.add(gt)}),b.pop(),g=null,Q},this.compileAsync=function(U,Y,K=null){let Q=this.compile(U,Y,K);return new Promise(Z=>{function gt(){if(Q.forEach(function(St){Rt.get(St).currentProgram.isReady()&&Q.delete(St)}),Q.size===0){Z(U);return}setTimeout(gt,10)}ft.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Zn=null;function gi(U){Zn&&Zn(U)}function hd(){fs.stop()}function ud(){fs.start()}let fs=new Kf;fs.setAnimationLoop(gi),typeof self<"u"&&fs.setContext(self),this.setAnimationLoop=function(U){Zn=U,tt.setAnimationLoop(U),U===null?fs.stop():fs.start()},tt.addEventListener("sessionstart",hd),tt.addEventListener("sessionend",ud),this.render=function(U,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(Y),Y=tt.getCamera()),U.isScene===!0&&U.onBeforeRender(_,U,Y,F),g=ce.get(U,b.length),g.init(Y),b.push(g),xt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),q.setFromProjectionMatrix(xt),et=this.localClippingEnabled,j=pt.init(this.clippingPlanes,et),m=Ct.get(U,v.length),m.init(),v.push(m),tt.enabled===!0&&tt.isPresenting===!0){let gt=_.xr.getDepthSensingMesh();gt!==null&&Ol(gt,Y,-1/0,_.sortObjects)}Ol(U,Y,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(z,H),it=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,it&&Xt.addToRenderList(m,U),this.info.render.frame++,j===!0&&pt.beginShadows();let K=g.state.shadowsArray;Nt.render(K,U,Y),j===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,Z=m.transmissive;if(g.setupLights(),Y.isArrayCamera){let gt=Y.cameras;if(Z.length>0)for(let St=0,zt=gt.length;St<zt;St++){let Ot=gt[St];fd(Q,Z,U,Ot)}it&&Xt.render(U);for(let St=0,zt=gt.length;St<zt;St++){let Ot=gt[St];dd(m,U,Ot,Ot.viewport)}}else Z.length>0&&fd(Q,Z,U,Y),it&&Xt.render(U),dd(m,U,Y);F!==null&&(O.updateMultisampleRenderTarget(F),O.updateRenderTargetMipmap(F)),U.isScene===!0&&U.onAfterRender(_,U,Y),Ie.resetDefaultState(),A=-1,w=null,b.pop(),b.length>0?(g=b[b.length-1],j===!0&&pt.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Ol(U,Y,K,Q){if(U.visible===!1)return;if(U.layers.test(Y.layers)){if(U.isGroup)K=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(Y);else if(U.isLight)g.pushLight(U),U.castShadow&&g.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||q.intersectsSprite(U)){Q&&Vt.setFromMatrixPosition(U.matrixWorld).applyMatrix4(xt);let St=rt.update(U),zt=U.material;zt.visible&&m.push(U,St,zt,K,Vt.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||q.intersectsObject(U))){let St=rt.update(U),zt=U.material;if(Q&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),Vt.copy(U.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Vt.copy(St.boundingSphere.center)),Vt.applyMatrix4(U.matrixWorld).applyMatrix4(xt)),Array.isArray(zt)){let Ot=St.groups;for(let Kt=0,se=Ot.length;Kt<se;Kt++){let kt=Ot[Kt],pe=zt[kt.materialIndex];pe&&pe.visible&&m.push(U,St,pe,K,Vt.z,kt)}}else zt.visible&&m.push(U,St,zt,K,Vt.z,null)}}let gt=U.children;for(let St=0,zt=gt.length;St<zt;St++)Ol(gt[St],Y,K,Q)}function dd(U,Y,K,Q){let Z=U.opaque,gt=U.transmissive,St=U.transparent;g.setupLightsView(K),j===!0&&pt.setGlobalState(_.clippingPlanes,K),Q&&vt.viewport(y.copy(Q)),Z.length>0&&Oo(Z,Y,K),gt.length>0&&Oo(gt,Y,K),St.length>0&&Oo(St,Y,K),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function fd(U,Y,K,Q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Q.id]===void 0&&(g.state.transmissionRenderTarget[Q.id]=new hn(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?Dn:Ci,minFilter:Si,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let gt=g.state.transmissionRenderTarget[Q.id],St=Q.viewport||y;gt.setSize(St.z,St.w);let zt=_.getRenderTarget();_.setRenderTarget(gt),_.getClearColor(T),P=_.getClearAlpha(),P<1&&_.setClearColor(16777215,.5),_.clear(),it&&Xt.render(K);let Ot=_.toneMapping;_.toneMapping=$i;let Kt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),g.setupLightsView(Q),j===!0&&pt.setGlobalState(_.clippingPlanes,Q),Oo(U,K,Q),O.updateMultisampleRenderTarget(gt),O.updateRenderTargetMipmap(gt),ft.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let kt=0,pe=Y.length;kt<pe;kt++){let Pe=Y[kt],Fe=Pe.object,Tn=Pe.geometry,ge=Pe.material,Ht=Pe.group;if(ge.side===Ye&&Fe.layers.test(Q.layers)){let xi=ge.side;ge.side=rn,ge.needsUpdate=!0,pd(Fe,K,Q,Tn,ge,Ht),ge.side=xi,ge.needsUpdate=!0,se=!0}}se===!0&&(O.updateMultisampleRenderTarget(gt),O.updateRenderTargetMipmap(gt))}_.setRenderTarget(zt),_.setClearColor(T,P),Kt!==void 0&&(Q.viewport=Kt),_.toneMapping=Ot}function Oo(U,Y,K){let Q=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,gt=U.length;Z<gt;Z++){let St=U[Z],zt=St.object,Ot=St.geometry,Kt=Q===null?St.material:Q,se=St.group;zt.layers.test(K.layers)&&pd(zt,Y,K,Ot,Kt,se)}}function pd(U,Y,K,Q,Z,gt){U.onBeforeRender(_,Y,K,Q,Z,gt),U.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),Z.onBeforeRender(_,Y,K,Q,U,gt),Z.transparent===!0&&Z.side===Ye&&Z.forceSinglePass===!1?(Z.side=rn,Z.needsUpdate=!0,_.renderBufferDirect(K,Y,Q,Z,U,gt),Z.side=ji,Z.needsUpdate=!0,_.renderBufferDirect(K,Y,Q,Z,U,gt),Z.side=Ye):_.renderBufferDirect(K,Y,Q,Z,U,gt),U.onAfterRender(_,Y,K,Q,Z,gt)}function ko(U,Y,K){Y.isScene!==!0&&(Y=Gt);let Q=Rt.get(U),Z=g.state.lights,gt=g.state.shadowsArray,St=Z.state.version,zt=Ut.getParameters(U,Z.state,gt,Y,K),Ot=Ut.getProgramCacheKey(zt),Kt=Q.programs;Q.environment=U.isMeshStandardMaterial?Y.environment:null,Q.fog=Y.fog,Q.envMap=(U.isMeshStandardMaterial?J:B).get(U.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&U.envMap===null?Y.environmentRotation:U.envMapRotation,Kt===void 0&&(U.addEventListener("dispose",ie),Kt=new Map,Q.programs=Kt);let se=Kt.get(Ot);if(se!==void 0){if(Q.currentProgram===se&&Q.lightsStateVersion===St)return gd(U,zt),se}else zt.uniforms=Ut.getUniforms(U),U.onBeforeCompile(zt,_),se=Ut.acquireProgram(zt,Ot),Kt.set(Ot,se),Q.uniforms=zt.uniforms;let kt=Q.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(kt.clippingPlanes=pt.uniform),gd(U,zt),Q.needsLights=Gm(U),Q.lightsStateVersion=St,Q.needsLights&&(kt.ambientLightColor.value=Z.state.ambient,kt.lightProbe.value=Z.state.probe,kt.directionalLights.value=Z.state.directional,kt.directionalLightShadows.value=Z.state.directionalShadow,kt.spotLights.value=Z.state.spot,kt.spotLightShadows.value=Z.state.spotShadow,kt.rectAreaLights.value=Z.state.rectArea,kt.ltc_1.value=Z.state.rectAreaLTC1,kt.ltc_2.value=Z.state.rectAreaLTC2,kt.pointLights.value=Z.state.point,kt.pointLightShadows.value=Z.state.pointShadow,kt.hemisphereLights.value=Z.state.hemi,kt.directionalShadowMap.value=Z.state.directionalShadowMap,kt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,kt.spotShadowMap.value=Z.state.spotShadowMap,kt.spotLightMatrix.value=Z.state.spotLightMatrix,kt.spotLightMap.value=Z.state.spotLightMap,kt.pointShadowMap.value=Z.state.pointShadowMap,kt.pointShadowMatrix.value=Z.state.pointShadowMatrix),Q.currentProgram=se,Q.uniformsList=null,se}function md(U){if(U.uniformsList===null){let Y=U.currentProgram.getUniforms();U.uniformsList=gr.seqWithValue(Y.seq,U.uniforms)}return U.uniformsList}function gd(U,Y){let K=Rt.get(U);K.outputColorSpace=Y.outputColorSpace,K.batching=Y.batching,K.batchingColor=Y.batchingColor,K.instancing=Y.instancing,K.instancingColor=Y.instancingColor,K.instancingMorph=Y.instancingMorph,K.skinning=Y.skinning,K.morphTargets=Y.morphTargets,K.morphNormals=Y.morphNormals,K.morphColors=Y.morphColors,K.morphTargetsCount=Y.morphTargetsCount,K.numClippingPlanes=Y.numClippingPlanes,K.numIntersection=Y.numClipIntersection,K.vertexAlphas=Y.vertexAlphas,K.vertexTangents=Y.vertexTangents,K.toneMapping=Y.toneMapping}function Hm(U,Y,K,Q,Z){Y.isScene!==!0&&(Y=Gt),O.resetTextureUnits();let gt=Y.fog,St=Q.isMeshStandardMaterial?Y.environment:null,zt=F===null?_.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Tr,Ot=(Q.isMeshStandardMaterial?J:B).get(Q.envMap||St),Kt=Q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,se=!!K.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),kt=!!K.morphAttributes.position,pe=!!K.morphAttributes.normal,Pe=!!K.morphAttributes.color,Fe=$i;Q.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Fe=_.toneMapping);let Tn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ge=Tn!==void 0?Tn.length:0,Ht=Rt.get(Q),xi=g.state.lights;if(j===!0&&(et===!0||U!==w)){let zn=U===w&&Q.id===A;pt.setState(Q,U,zn)}let xe=!1;Q.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==xi.state.version||Ht.outputColorSpace!==zt||Z.isBatchedMesh&&Ht.batching===!1||!Z.isBatchedMesh&&Ht.batching===!0||Z.isBatchedMesh&&Ht.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Ht.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Ht.instancing===!1||!Z.isInstancedMesh&&Ht.instancing===!0||Z.isSkinnedMesh&&Ht.skinning===!1||!Z.isSkinnedMesh&&Ht.skinning===!0||Z.isInstancedMesh&&Ht.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ht.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ht.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ht.instancingMorph===!1&&Z.morphTexture!==null||Ht.envMap!==Ot||Q.fog===!0&&Ht.fog!==gt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==pt.numPlanes||Ht.numIntersection!==pt.numIntersection)||Ht.vertexAlphas!==Kt||Ht.vertexTangents!==se||Ht.morphTargets!==kt||Ht.morphNormals!==pe||Ht.morphColors!==Pe||Ht.toneMapping!==Fe||Ht.morphTargetsCount!==ge)&&(xe=!0):(xe=!0,Ht.__version=Q.version);let $n=Ht.currentProgram;xe===!0&&($n=ko(Q,Y,Z));let qs=!1,Pn=!1,Hr=!1,Ue=$n.getUniforms(),si=Ht.uniforms;if(vt.useProgram($n.program)&&(qs=!0,Pn=!0,Hr=!0),Q.id!==A&&(A=Q.id,Pn=!0),qs||w!==U){vt.buffers.depth.getReversed()?(nt.copy(U.projectionMatrix),A0(nt),R0(nt),Ue.setValue(G,"projectionMatrix",nt)):Ue.setValue(G,"projectionMatrix",U.projectionMatrix),Ue.setValue(G,"viewMatrix",U.matrixWorldInverse);let Oi=Ue.map.cameraPosition;Oi!==void 0&&Oi.setValue(G,Bt.setFromMatrixPosition(U.matrixWorld)),It.logarithmicDepthBuffer&&Ue.setValue(G,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ue.setValue(G,"isOrthographic",U.isOrthographicCamera===!0),w!==U&&(w=U,Pn=!0,Hr=!0)}if(Z.isSkinnedMesh){Ue.setOptional(G,Z,"bindMatrix"),Ue.setOptional(G,Z,"bindMatrixInverse");let zn=Z.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),Ue.setValue(G,"boneTexture",zn.boneTexture,O))}Z.isBatchedMesh&&(Ue.setOptional(G,Z,"batchingTexture"),Ue.setValue(G,"batchingTexture",Z._matricesTexture,O),Ue.setOptional(G,Z,"batchingIdTexture"),Ue.setValue(G,"batchingIdTexture",Z._indirectTexture,O),Ue.setOptional(G,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ue.setValue(G,"batchingColorTexture",Z._colorsTexture,O));let Vr=K.morphAttributes;if((Vr.position!==void 0||Vr.normal!==void 0||Vr.color!==void 0)&&jt.update(Z,K,$n),(Pn||Ht.receiveShadow!==Z.receiveShadow)&&(Ht.receiveShadow=Z.receiveShadow,Ue.setValue(G,"receiveShadow",Z.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(si.envMap.value=Ot,si.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&Y.environment!==null&&(si.envMapIntensity.value=Y.environmentIntensity),Pn&&(Ue.setValue(G,"toneMappingExposure",_.toneMappingExposure),Ht.needsLights&&Vm(si,Hr),gt&&Q.fog===!0&&Mt.refreshFogUniforms(si,gt),Mt.refreshMaterialUniforms(si,Q,E,I,g.state.transmissionRenderTarget[U.id]),gr.upload(G,md(Ht),si,O)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(gr.upload(G,md(Ht),si,O),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ue.setValue(G,"center",Z.center),Ue.setValue(G,"modelViewMatrix",Z.modelViewMatrix),Ue.setValue(G,"normalMatrix",Z.normalMatrix),Ue.setValue(G,"modelMatrix",Z.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let zn=Q.uniformsGroups;for(let Oi=0,ki=zn.length;Oi<ki;Oi++){let xd=zn[Oi];X.update(xd,$n),X.bind(xd,$n)}}return $n}function Vm(U,Y){U.ambientLightColor.needsUpdate=Y,U.lightProbe.needsUpdate=Y,U.directionalLights.needsUpdate=Y,U.directionalLightShadows.needsUpdate=Y,U.pointLights.needsUpdate=Y,U.pointLightShadows.needsUpdate=Y,U.spotLights.needsUpdate=Y,U.spotLightShadows.needsUpdate=Y,U.rectAreaLights.needsUpdate=Y,U.hemisphereLights.needsUpdate=Y}function Gm(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(U,Y,K){Rt.get(U.texture).__webglTexture=Y,Rt.get(U.depthTexture).__webglTexture=K;let Q=Rt.get(U);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=K===void 0,Q.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(U,Y){let K=Rt.get(U);K.__webglFramebuffer=Y,K.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(U,Y=0,K=0){F=U,C=Y,D=K;let Q=!0,Z=null,gt=!1,St=!1;if(U){let Ot=Rt.get(U);if(Ot.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(G.FRAMEBUFFER,null),Q=!1;else if(Ot.__webglFramebuffer===void 0)O.setupRenderTarget(U);else if(Ot.__hasExternalTextures)O.rebindTextures(U,Rt.get(U.texture).__webglTexture,Rt.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let kt=U.depthTexture;if(Ot.__boundDepthTexture!==kt){if(kt!==null&&Rt.has(kt)&&(U.width!==kt.image.width||U.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(U)}}let Kt=U.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(St=!0);let se=Rt.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(se[Y])?Z=se[Y][K]:Z=se[Y],gt=!0):U.samples>0&&O.useMultisampledRTT(U)===!1?Z=Rt.get(U).__webglMultisampledFramebuffer:Array.isArray(se)?Z=se[K]:Z=se,y.copy(U.viewport),R.copy(U.scissor),S=U.scissorTest}else y.copy(V).multiplyScalar(E).floor(),R.copy(W).multiplyScalar(E).floor(),S=$;if(vt.bindFramebuffer(G.FRAMEBUFFER,Z)&&Q&&vt.drawBuffers(U,Z),vt.viewport(y),vt.scissor(R),vt.setScissorTest(S),gt){let Ot=Rt.get(U.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ot.__webglTexture,K)}else if(St){let Ot=Rt.get(U.texture),Kt=Y||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ot.__webglTexture,K||0,Kt)}A=-1},this.readRenderTargetPixels=function(U,Y,K,Q,Z,gt,St){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Rt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&St!==void 0&&(zt=zt[St]),zt){vt.bindFramebuffer(G.FRAMEBUFFER,zt);try{let Ot=U.texture,Kt=Ot.format,se=Ot.type;if(!It.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=U.width-Q&&K>=0&&K<=U.height-Z&&G.readPixels(Y,K,Q,Z,ae.convert(Kt),ae.convert(se),gt)}finally{let Ot=F!==null?Rt.get(F).__webglFramebuffer:null;vt.bindFramebuffer(G.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(U,Y,K,Q,Z,gt,St){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Rt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&St!==void 0&&(zt=zt[St]),zt){let Ot=U.texture,Kt=Ot.format,se=Ot.type;if(!It.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=U.width-Q&&K>=0&&K<=U.height-Z){vt.bindFramebuffer(G.FRAMEBUFFER,zt);let kt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,kt),G.bufferData(G.PIXEL_PACK_BUFFER,gt.byteLength,G.STREAM_READ),G.readPixels(Y,K,Q,Z,ae.convert(Kt),ae.convert(se),0);let pe=F!==null?Rt.get(F).__webglFramebuffer:null;vt.bindFramebuffer(G.FRAMEBUFFER,pe);let Pe=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await T0(G,Pe,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,kt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,gt),G.deleteBuffer(kt),G.deleteSync(Pe),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(U,Y=null,K=0){U.isTexture!==!0&&(to("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,U=arguments[1]);let Q=Math.pow(2,-K),Z=Math.floor(U.image.width*Q),gt=Math.floor(U.image.height*Q),St=Y!==null?Y.x:0,zt=Y!==null?Y.y:0;O.setTexture2D(U,0),G.copyTexSubImage2D(G.TEXTURE_2D,K,0,0,St,zt,Z,gt),vt.unbindTexture()},this.copyTextureToTexture=function(U,Y,K=null,Q=null,Z=0){U.isTexture!==!0&&(to("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,U=arguments[1],Y=arguments[2],Z=arguments[3]||0,K=null);let gt,St,zt,Ot,Kt,se,kt,pe,Pe,Fe=U.isCompressedTexture?U.mipmaps[Z]:U.image;K!==null?(gt=K.max.x-K.min.x,St=K.max.y-K.min.y,zt=K.isBox3?K.max.z-K.min.z:1,Ot=K.min.x,Kt=K.min.y,se=K.isBox3?K.min.z:0):(gt=Fe.width,St=Fe.height,zt=Fe.depth||1,Ot=0,Kt=0,se=0),Q!==null?(kt=Q.x,pe=Q.y,Pe=Q.z):(kt=0,pe=0,Pe=0);let Tn=ae.convert(Y.format),ge=ae.convert(Y.type),Ht;Y.isData3DTexture?(O.setTexture3D(Y,0),Ht=G.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(O.setTexture2DArray(Y,0),Ht=G.TEXTURE_2D_ARRAY):(O.setTexture2D(Y,0),Ht=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Y.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,Y.unpackAlignment);let xi=G.getParameter(G.UNPACK_ROW_LENGTH),xe=G.getParameter(G.UNPACK_IMAGE_HEIGHT),$n=G.getParameter(G.UNPACK_SKIP_PIXELS),qs=G.getParameter(G.UNPACK_SKIP_ROWS),Pn=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Fe.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Fe.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ot),G.pixelStorei(G.UNPACK_SKIP_ROWS,Kt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,se);let Hr=U.isDataArrayTexture||U.isData3DTexture,Ue=Y.isDataArrayTexture||Y.isData3DTexture;if(U.isRenderTargetTexture||U.isDepthTexture){let si=Rt.get(U),Vr=Rt.get(Y),zn=Rt.get(si.__renderTarget),Oi=Rt.get(Vr.__renderTarget);vt.bindFramebuffer(G.READ_FRAMEBUFFER,zn.__webglFramebuffer),vt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Oi.__webglFramebuffer);for(let ki=0;ki<zt;ki++)Hr&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Rt.get(U).__webglTexture,Z,se+ki),U.isDepthTexture?(Ue&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Rt.get(Y).__webglTexture,Z,Pe+ki),G.blitFramebuffer(Ot,Kt,gt,St,kt,pe,gt,St,G.DEPTH_BUFFER_BIT,G.NEAREST)):Ue?G.copyTexSubImage3D(Ht,Z,kt,pe,Pe+ki,Ot,Kt,gt,St):G.copyTexSubImage2D(Ht,Z,kt,pe,Pe+ki,Ot,Kt,gt,St);vt.bindFramebuffer(G.READ_FRAMEBUFFER,null),vt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Ue?U.isDataTexture||U.isData3DTexture?G.texSubImage3D(Ht,Z,kt,pe,Pe,gt,St,zt,Tn,ge,Fe.data):Y.isCompressedArrayTexture?G.compressedTexSubImage3D(Ht,Z,kt,pe,Pe,gt,St,zt,Tn,Fe.data):G.texSubImage3D(Ht,Z,kt,pe,Pe,gt,St,zt,Tn,ge,Fe):U.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Z,kt,pe,gt,St,Tn,ge,Fe.data):U.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Z,kt,pe,Fe.width,Fe.height,Tn,Fe.data):G.texSubImage2D(G.TEXTURE_2D,Z,kt,pe,gt,St,Tn,ge,Fe);G.pixelStorei(G.UNPACK_ROW_LENGTH,xi),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,xe),G.pixelStorei(G.UNPACK_SKIP_PIXELS,$n),G.pixelStorei(G.UNPACK_SKIP_ROWS,qs),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Pn),Z===0&&Y.generateMipmaps&&G.generateMipmap(Ht),vt.unbindTexture()},this.copyTextureToTexture3D=function(U,Y,K=null,Q=null,Z=0){return U.isTexture!==!0&&(to("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,Q=arguments[1]||null,U=arguments[2],Y=arguments[3],Z=arguments[4]||0),to('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(U,Y,K,Q,Z)},this.initRenderTarget=function(U){Rt.get(U).__webglFramebuffer===void 0&&O.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?O.setTextureCube(U,0):U.isData3DTexture?O.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?O.setTexture2DArray(U,0):O.setTexture2D(U,0),vt.unbindTexture()},this.resetState=function(){C=0,D=0,F=null,vt.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}},Ua=class r{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ht(t),this.density=e}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ts=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},za=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=lh,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},_n=new k,co=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=oi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=oi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=oi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=oi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=oi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),i=Ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),i=Ee(i,this.array),s=Ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Ne(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Pi=class extends ci{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},or,Yr=new k,ar=new k,lr=new k,cr=new lt,Zr=new lt,ip=new le,la=new k,$r=new k,ca=new k,xf=new lt,gc=new lt,yf=new lt,Ki=class extends on{constructor(t=new Pi){if(super(),this.isSprite=!0,this.type="Sprite",or===void 0){or=new be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new za(e,5);or.setIndex([0,1,2,0,2,3]),or.setAttribute("position",new co(n,3,0,!1)),or.setAttribute("uv",new co(n,2,3,!1))}this.geometry=or,this.material=t,this.center=new lt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ar.setFromMatrixScale(this.matrixWorld),ip.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),lr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ar.multiplyScalar(-lr.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;ha(la.set(-.5,-.5,0),lr,o,ar,i,s),ha($r.set(.5,-.5,0),lr,o,ar,i,s),ha(ca.set(.5,.5,0),lr,o,ar,i,s),xf.set(0,0),gc.set(1,0),yf.set(1,1);let a=t.ray.intersectTriangle(la,$r,ca,!1,Yr);if(a===null&&(ha($r.set(-.5,.5,0),lr,o,ar,i,s),gc.set(0,1),a=t.ray.intersectTriangle(la,ca,$r,!1,Yr),a===null))return;let l=t.ray.origin.distanceTo(Yr);l<t.near||l>t.far||e.push({distance:l,point:Yr.clone(),uv:Zi.getInterpolation(Yr,la,$r,ca,xf,gc,yf,new lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ha(r,t,e,n,i,s){cr.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(Zr.x=s*cr.x-i*cr.y,Zr.y=i*cr.x+s*cr.y):Zr.copy(cr),r.copy(t),r.x+=Zr.x,r.y+=Zr.y,r.applyMatrix4(ip)}var As=class extends An{constructor(t=null,e=1,n=1,i,s,o,a,l,c=Bn,h=Bn,d,u){super(null,o,a,l,c,h,i,s,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ho=class extends Ne{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},hr=new le,vf=new le,ua=[],_f=new ti,M_=new le,jr=new At,Jr=new Ii,hi=class extends At{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ho(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,M_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hr),_f.copy(t.boundingBox).applyMatrix4(hr),this.boundingBox.union(_f)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hr),Jr.copy(t.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(Jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),t.ray.intersectsSphere(Jr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,hr),vf.multiplyMatrices(n,hr),jr.matrixWorld=vf,jr.raycast(t,ua);for(let o=0,a=ua.length;o<a;o++){let l=ua[o];l.instanceId=s,l.object=this,e.push(l)}ua.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ho(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new As(new Float32Array(i*this.count),i,this.count,au,ai));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Th=class extends ci{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Oa=new k,ka=new k,Mf=new le,Kr=new ao,da=new Ii,xc=new k,bf=new k,Ah=class extends on{constructor(t=new be,e=new Th){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Oa.fromBufferAttribute(e,i-1),ka.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Oa.distanceTo(ka);t.setAttribute("lineDistance",new oe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(i),da.radius+=s,t.ray.intersectsSphere(da)===!1)return;Mf.copy(i).invert(),Kr.copy(t.ray).applyMatrix4(Mf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=h.getX(x),v=h.getX(x+1),b=fa(this,t,Kr,l,g,v);b&&e.push(b)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=fa(this,t,Kr,l,x,m);g&&e.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=fa(this,t,Kr,l,x,x+1);g&&e.push(g)}if(this.isLineLoop){let x=fa(this,t,Kr,l,p-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function fa(r,t,e,n,i,s){let o=r.geometry.attributes.position;if(Oa.fromBufferAttribute(o,i),ka.fromBufferAttribute(o,s),e.distanceSqToSegment(Oa,ka,xc,bf)>n)return;xc.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(xc);if(!(l<t.near||l>t.far))return{distance:l,point:bf.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}var wf=new k,Ef=new k,Ha=class extends Ah{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)wf.fromBufferAttribute(e,i),Ef.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+wf.distanceTo(Ef);t.setAttribute("lineDistance",new oe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Rh=class extends ci{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Sf=new le,Ch=new ao,pa=new Ii,ma=new k,uo=class extends on{constructor(t=new be,e=new Rh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(i),pa.radius+=s,t.ray.intersectsSphere(pa)===!1)return;Sf.copy(i).invert(),Ch.copy(t.ray).applyMatrix4(Sf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=u,x=f;p<x;p++){let m=c.getX(p);ma.fromBufferAttribute(d,m),Tf(ma,m,l,i,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=u,x=f;p<x;p++)ma.fromBufferAttribute(d,p),Tf(ma,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Tf(r,t,e,n,i,s,o){let a=Ch.distanceSqToPoint(r);if(a<e){let l=new k;Ch.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var wn=class extends An{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let h=n[i],u=n[i+1]-h,f=(o-h)/u;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new lt:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new k,i=[],s=[],o=[],a=new k,l=new le;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new k)}s[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(cn(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(cn(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},fo=class extends Hn{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new lt){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ih=class extends fo{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function du(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,d){let u=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,i(o,a,u,f)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var ga=new k,yc=new du,vc=new du,_c=new du,Ph=class extends Hn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new k){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(ga.subVectors(i[0],i[1]).add(i[0]),c=ga);let d=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(ga.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=ga),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),yc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,m),vc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,m),_c.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(yc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),vc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),_c.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(yc.calc(l),vc.calc(l),_c.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new k().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Af(r,t,e,n,i){let s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function b_(r,t){let e=1-r;return e*e*t}function w_(r,t){return 2*(1-r)*r*t}function E_(r,t){return r*r*t}function io(r,t,e,n){return b_(r,t)+w_(r,e)+E_(r,n)}function S_(r,t){let e=1-r;return e*e*e*t}function T_(r,t){let e=1-r;return 3*e*e*r*t}function A_(r,t){return 3*(1-r)*r*r*t}function R_(r,t){return r*r*r*t}function so(r,t,e,n,i){return S_(r,t)+T_(r,e)+A_(r,n)+R_(r,i)}var Va=class extends Hn{constructor(t=new lt,e=new lt,n=new lt,i=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new lt){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(so(t,i.x,s.x,o.x,a.x),so(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Nh=class extends Hn{constructor(t=new k,e=new k,n=new k,i=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new k){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(so(t,i.x,s.x,o.x,a.x),so(t,i.y,s.y,o.y,a.y),so(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ga=class extends Hn{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lh=class extends Hn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wa=class extends Hn{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(io(t,i.x,s.x,o.x),io(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bh=class extends Hn{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(io(t,i.x,s.x,o.x),io(t,i.y,s.y,o.y),io(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){let n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Af(a,l.x,c.x,h.x,d.x),Af(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new lt().fromArray(i))}return this}},Dh=Object.freeze({__proto__:null,ArcCurve:Ih,CatmullRomCurve3:Ph,CubicBezierCurve:Va,CubicBezierCurve3:Nh,EllipseCurve:fo,LineCurve:Ga,LineCurve3:Lh,QuadraticBezierCurve:Wa,QuadraticBezierCurve3:Bh,SplineCurve:qa}),Fh=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Dh[i.type]().fromJSON(i))}return this}},Rs=class extends Fh{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ga(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Wa(this.currentPoint.clone(),new lt(t,e),new lt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){let a=new Va(this.currentPoint.clone(),new lt(t,e),new lt(n,i),new lt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new qa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){let c=new fo(t,e,n,i,s,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Qi=class r extends be{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new k,h=new lt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Dt=class r extends be{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],u=[],f=[],p=0,x=[],m=n/2,g=0;v(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new oe(d,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(f,2));function v(){let _=new k,N=new k,C=0,D=(e-t)/n;for(let F=0;F<=s;F++){let A=[],w=F/s,y=w*(e-t)+t;for(let R=0;R<=i;R++){let S=R/i,T=S*l+a,P=Math.sin(T),M=Math.cos(T);N.x=y*P,N.y=-w*n+m,N.z=y*M,d.push(N.x,N.y,N.z),_.set(P,D,M).normalize(),u.push(_.x,_.y,_.z),f.push(S,1-w),A.push(p++)}x.push(A)}for(let F=0;F<i;F++)for(let A=0;A<s;A++){let w=x[A][F],y=x[A+1][F],R=x[A+1][F+1],S=x[A][F+1];(t>0||A!==0)&&(h.push(w,y,S),C+=3),(e>0||A!==s-1)&&(h.push(y,R,S),C+=3)}c.addGroup(g,C,0),g+=C}function b(_){let N=p,C=new lt,D=new k,F=0,A=_===!0?t:e,w=_===!0?1:-1;for(let R=1;R<=i;R++)d.push(0,m*w,0),u.push(0,w,0),f.push(.5,.5),p++;let y=p;for(let R=0;R<=i;R++){let T=R/i*l+a,P=Math.cos(T),M=Math.sin(T);D.x=A*M,D.y=m*w,D.z=A*P,d.push(D.x,D.y,D.z),u.push(0,w,0),C.x=P*.5+.5,C.y=M*.5*w+.5,f.push(C.x,C.y),p++}for(let R=0;R<i;R++){let S=N+R,T=y+R;_===!0?h.push(T,T+1,S):h.push(T+1,T,S),F+=3}c.addGroup(g,F,_===!0?1:2),g+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cs=class r extends Dt{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Uh=class r extends be{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new oe(s,3)),this.setAttribute("normal",new oe(s.slice(),3)),this.setAttribute("uv",new oe(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let b=new k,_=new k,N=new k;for(let C=0;C<e.length;C+=3)f(e[C+0],b),f(e[C+1],_),f(e[C+2],N),l(b,_,N,v)}function l(v,b,_,N){let C=N+1,D=[];for(let F=0;F<=C;F++){D[F]=[];let A=v.clone().lerp(_,F/C),w=b.clone().lerp(_,F/C),y=C-F;for(let R=0;R<=y;R++)R===0&&F===C?D[F][R]=A:D[F][R]=A.clone().lerp(w,R/y)}for(let F=0;F<C;F++)for(let A=0;A<2*(C-F)-1;A++){let w=Math.floor(A/2);A%2===0?(u(D[F][w+1]),u(D[F+1][w]),u(D[F][w])):(u(D[F][w+1]),u(D[F+1][w+1]),u(D[F+1][w]))}}function c(v){let b=new k;for(let _=0;_<s.length;_+=3)b.x=s[_+0],b.y=s[_+1],b.z=s[_+2],b.normalize().multiplyScalar(v),s[_+0]=b.x,s[_+1]=b.y,s[_+2]=b.z}function h(){let v=new k;for(let b=0;b<s.length;b+=3){v.x=s[b+0],v.y=s[b+1],v.z=s[b+2];let _=m(v)/2/Math.PI+.5,N=g(v)/Math.PI+.5;o.push(_,1-N)}p(),d()}function d(){for(let v=0;v<o.length;v+=6){let b=o[v+0],_=o[v+2],N=o[v+4],C=Math.max(b,_,N),D=Math.min(b,_,N);C>.9&&D<.1&&(b<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),N<.2&&(o[v+4]+=1))}}function u(v){s.push(v.x,v.y,v.z)}function f(v,b){let _=v*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function p(){let v=new k,b=new k,_=new k,N=new k,C=new lt,D=new lt,F=new lt;for(let A=0,w=0;A<s.length;A+=9,w+=6){v.set(s[A+0],s[A+1],s[A+2]),b.set(s[A+3],s[A+4],s[A+5]),_.set(s[A+6],s[A+7],s[A+8]),C.set(o[w+0],o[w+1]),D.set(o[w+2],o[w+3]),F.set(o[w+4],o[w+5]),N.copy(v).add(b).add(_).divideScalar(3);let y=m(N);x(C,w+0,v,y),x(D,w+2,b,y),x(F,w+4,_,y)}}function x(v,b,_,N){N<0&&v.x===1&&(o[b]=v.x-1),_.x===0&&_.z===0&&(o[b]=N/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}};var Is=class extends Rs{constructor(t){super(t),this.uuid=Ai(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Rs().fromJSON(i))}return this}},C_={triangulate:function(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=sp(r,0,i,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,d,u,f;if(n&&(s=B_(r,t,s,e)),r.length>80*e){a=c=r[0],l=h=r[1];for(let p=e;p<i;p+=e)d=r[p],u=r[p+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return po(s,o,e,a,l,f,0),o}};function sp(r,t,e,n,i){let s,o;if(i===q_(r,t,e,n)>0)for(s=t;s<e;s+=n)o=Rf(s,r[s],r[s+1],o);else for(s=e-n;s>=t;s-=n)o=Rf(s,r[s],r[s+1],o);return o&&nl(o,o.next)&&(go(o),o=o.next),o}function Ps(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(nl(e,e.next)||Ve(e.prev,e,e.next)===0)){if(go(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function po(r,t,e,n,i,s,o){if(!r)return;!o&&s&&O_(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?P_(r,n,i,s):I_(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),go(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=N_(Ps(r),t,e),po(r,t,e,n,i,s,2)):o===2&&L_(r,t,e,n,i,s):po(Ps(r),t,e,n,i,s,1);break}}}function I_(r){let t=r.prev,e=r,n=r.next;if(Ve(t,e,n)>=0)return!1;let i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<s?i<o?i:o:s<o?s:o,d=a<l?a<c?a:c:l<c?l:c,u=i>s?i>o?i:o:s>o?s:o,f=a>l?a>c?a:c:l>c?l:c,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&dr(i,a,s,l,o,c,p.x,p.y)&&Ve(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function P_(r,t,e,n){let i=r.prev,s=r,o=r.next;if(Ve(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,h=i.y,d=s.y,u=o.y,f=a<l?a<c?a:c:l<c?l:c,p=h<d?h<u?h:u:d<u?d:u,x=a>l?a>c?a:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,g=zh(f,p,t,e,n),v=zh(x,m,t,e,n),b=r.prevZ,_=r.nextZ;for(;b&&b.z>=g&&_&&_.z<=v;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==i&&b!==o&&dr(a,h,l,d,c,u,b.x,b.y)&&Ve(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&dr(a,h,l,d,c,u,_.x,_.y)&&Ve(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=g;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==i&&b!==o&&dr(a,h,l,d,c,u,b.x,b.y)&&Ve(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==o&&dr(a,h,l,d,c,u,_.x,_.y)&&Ve(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function N_(r,t,e){let n=r;do{let i=n.prev,s=n.next.next;!nl(i,s)&&rp(i,n,n.next,s)&&mo(i,s)&&mo(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),go(n),go(n.next),n=r=s),n=n.next}while(n!==r);return Ps(n)}function L_(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&V_(o,a)){let l=op(o,a);o=Ps(o,o.next),l=Ps(l,l.next),po(o,t,e,n,i,s,0),po(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function B_(r,t,e,n){let i=[],s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=sp(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(H_(c));for(i.sort(D_),s=0;s<i.length;s++)e=F_(i[s],e);return e}function D_(r,t){return r.x-t.x}function F_(r,t){let e=U_(r,t);if(!e)return t;let n=op(e,r);return Ps(n,n.next),Ps(e,e.next)}function U_(r,t){let e=t,n=-1/0,i,s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=s&&u>n&&(n=u,i=e.x<e.next.x?e:e.next,u===s))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,l=i.x,c=i.y,h=1/0,d;e=i;do s>=e.x&&e.x>=l&&s!==e.x&&dr(o<c?s:n,o,l,c,o<c?n:s,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(s-e.x),mo(e,r)&&(d<h||d===h&&(e.x>i.x||e.x===i.x&&z_(i,e)))&&(i=e,h=d)),e=e.next;while(e!==a);return i}function z_(r,t){return Ve(r.prev,r,t.prev)<0&&Ve(t.next,r,r.next)<0}function O_(r,t,e,n){let i=r;do i.z===0&&(i.z=zh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,k_(i)}function k_(r){let t,e,n,i,s,o,a,l,c=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,c*=2}while(o>1);return r}function zh(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function H_(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function dr(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function V_(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!G_(r,t)&&(mo(r,t)&&mo(t,r)&&W_(r,t)&&(Ve(r.prev,r,t.prev)||Ve(r,t.prev,t))||nl(r,t)&&Ve(r.prev,r,r.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function nl(r,t){return r.x===t.x&&r.y===t.y}function rp(r,t,e,n){let i=ya(Ve(r,t,e)),s=ya(Ve(r,t,n)),o=ya(Ve(e,n,r)),a=ya(Ve(e,n,t));return!!(i!==s&&o!==a||i===0&&xa(r,e,t)||s===0&&xa(r,n,t)||o===0&&xa(e,r,n)||a===0&&xa(e,t,n))}function xa(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function ya(r){return r>0?1:r<0?-1:0}function G_(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&rp(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function mo(r,t){return Ve(r.prev,r,r.next)<0?Ve(r,t,r.next)>=0&&Ve(r,r.prev,t)>=0:Ve(r,t,r.prev)<0||Ve(r,r.next,t)<0}function W_(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function op(r,t){let e=new Oh(r.i,r.x,r.y),n=new Oh(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Rf(r,t,e,n){let i=new Oh(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function go(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Oh(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function q_(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var ro=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];Cf(t),If(n,t);let o=t.length;e.forEach(Cf);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,If(n,e[l]);let a=C_.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Cf(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function If(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var Er=class r extends be{constructor(t=new Is([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new oe(i,3)),this.setAttribute("uv",new oe(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:X_,b,_=!1,N,C,D,F;g&&(b=g.getSpacedPoints(h),_=!0,u=!1,N=g.computeFrenetFrames(h,!1),C=new k,D=new k,F=new k),u||(m=0,f=0,p=0,x=0);let A=a.extractPoints(c),w=A.shape,y=A.holes;if(!ro.isClockWise(w)){w=w.reverse();for(let it=0,ut=y.length;it<ut;it++){let G=y[it];ro.isClockWise(G)&&(y[it]=G.reverse())}}let S=ro.triangulateShape(w,y),T=w;for(let it=0,ut=y.length;it<ut;it++){let G=y[it];w=w.concat(G)}function P(it,ut,G){return ut||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(ut,G)}let M=w.length,I=S.length;function E(it,ut,G){let Ft,ft,It,vt=it.x-ut.x,qt=it.y-ut.y,Rt=G.x-it.x,O=G.y-it.y,B=vt*vt+qt*qt,J=vt*O-qt*Rt;if(Math.abs(J)>Number.EPSILON){let st=Math.sqrt(B),ct=Math.sqrt(Rt*Rt+O*O),rt=ut.x-qt/st,Ut=ut.y+vt/st,Mt=G.x-O/ct,Ct=G.y+Rt/ct,ce=((Mt-rt)*O-(Ct-Ut)*Rt)/(vt*O-qt*Rt);Ft=rt+vt*ce-it.x,ft=Ut+qt*ce-it.y;let pt=Ft*Ft+ft*ft;if(pt<=2)return new lt(Ft,ft);It=Math.sqrt(pt/2)}else{let st=!1;vt>Number.EPSILON?Rt>Number.EPSILON&&(st=!0):vt<-Number.EPSILON?Rt<-Number.EPSILON&&(st=!0):Math.sign(qt)===Math.sign(O)&&(st=!0),st?(Ft=-qt,ft=vt,It=Math.sqrt(B)):(Ft=vt,ft=qt,It=Math.sqrt(B/2))}return new lt(Ft/It,ft/It)}let z=[];for(let it=0,ut=T.length,G=ut-1,Ft=it+1;it<ut;it++,G++,Ft++)G===ut&&(G=0),Ft===ut&&(Ft=0),z[it]=E(T[it],T[G],T[Ft]);let H=[],V,W=z.concat();for(let it=0,ut=y.length;it<ut;it++){let G=y[it];V=[];for(let Ft=0,ft=G.length,It=ft-1,vt=Ft+1;Ft<ft;Ft++,It++,vt++)It===ft&&(It=0),vt===ft&&(vt=0),V[Ft]=E(G[Ft],G[It],G[vt]);H.push(V),W=W.concat(V)}for(let it=0;it<m;it++){let ut=it/m,G=f*Math.cos(ut*Math.PI/2),Ft=p*Math.sin(ut*Math.PI/2)+x;for(let ft=0,It=T.length;ft<It;ft++){let vt=P(T[ft],z[ft],Ft);nt(vt.x,vt.y,-G)}for(let ft=0,It=y.length;ft<It;ft++){let vt=y[ft];V=H[ft];for(let qt=0,Rt=vt.length;qt<Rt;qt++){let O=P(vt[qt],V[qt],Ft);nt(O.x,O.y,-G)}}}let $=p+x;for(let it=0;it<M;it++){let ut=u?P(w[it],W[it],$):w[it];_?(D.copy(N.normals[0]).multiplyScalar(ut.x),C.copy(N.binormals[0]).multiplyScalar(ut.y),F.copy(b[0]).add(D).add(C),nt(F.x,F.y,F.z)):nt(ut.x,ut.y,0)}for(let it=1;it<=h;it++)for(let ut=0;ut<M;ut++){let G=u?P(w[ut],W[ut],$):w[ut];_?(D.copy(N.normals[it]).multiplyScalar(G.x),C.copy(N.binormals[it]).multiplyScalar(G.y),F.copy(b[it]).add(D).add(C),nt(F.x,F.y,F.z)):nt(G.x,G.y,d/h*it)}for(let it=m-1;it>=0;it--){let ut=it/m,G=f*Math.cos(ut*Math.PI/2),Ft=p*Math.sin(ut*Math.PI/2)+x;for(let ft=0,It=T.length;ft<It;ft++){let vt=P(T[ft],z[ft],Ft);nt(vt.x,vt.y,d+G)}for(let ft=0,It=y.length;ft<It;ft++){let vt=y[ft];V=H[ft];for(let qt=0,Rt=vt.length;qt<Rt;qt++){let O=P(vt[qt],V[qt],Ft);_?nt(O.x,O.y+b[h-1].y,b[h-1].x+G):nt(O.x,O.y,d+G)}}}q(),j();function q(){let it=i.length/3;if(u){let ut=0,G=M*ut;for(let Ft=0;Ft<I;Ft++){let ft=S[Ft];xt(ft[2]+G,ft[1]+G,ft[0]+G)}ut=h+m*2,G=M*ut;for(let Ft=0;Ft<I;Ft++){let ft=S[Ft];xt(ft[0]+G,ft[1]+G,ft[2]+G)}}else{for(let ut=0;ut<I;ut++){let G=S[ut];xt(G[2],G[1],G[0])}for(let ut=0;ut<I;ut++){let G=S[ut];xt(G[0]+M*h,G[1]+M*h,G[2]+M*h)}}n.addGroup(it,i.length/3-it,0)}function j(){let it=i.length/3,ut=0;et(T,ut),ut+=T.length;for(let G=0,Ft=y.length;G<Ft;G++){let ft=y[G];et(ft,ut),ut+=ft.length}n.addGroup(it,i.length/3-it,1)}function et(it,ut){let G=it.length;for(;--G>=0;){let Ft=G,ft=G-1;ft<0&&(ft=it.length-1);for(let It=0,vt=h+m*2;It<vt;It++){let qt=M*It,Rt=M*(It+1),O=ut+Ft+qt,B=ut+ft+qt,J=ut+ft+Rt,st=ut+Ft+Rt;Bt(O,B,J,st)}}}function nt(it,ut,G){l.push(it),l.push(ut),l.push(G)}function xt(it,ut,G){Vt(it),Vt(ut),Vt(G);let Ft=i.length/3,ft=v.generateTopUV(n,i,Ft-3,Ft-2,Ft-1);Gt(ft[0]),Gt(ft[1]),Gt(ft[2])}function Bt(it,ut,G,Ft){Vt(it),Vt(ut),Vt(Ft),Vt(ut),Vt(G),Vt(Ft);let ft=i.length/3,It=v.generateSideWallUV(n,i,ft-6,ft-3,ft-2,ft-1);Gt(It[0]),Gt(It[1]),Gt(It[3]),Gt(It[1]),Gt(It[2]),Gt(It[3])}function Vt(it){i.push(l[it*3+0]),i.push(l[it*3+1]),i.push(l[it*3+2])}function Gt(it){s.push(it.x),s.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Y_(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Dh[i.type]().fromJSON(i)),new r(n,t.options)}},X_={generateTopUV:function(r,t,e,n,i){let s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new lt(s,o),new lt(a,l),new lt(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],f=t[i*3+1],p=t[i*3+2],x=t[s*3],m=t[s*3+1],g=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new lt(o,1-l),new lt(c,1-d),new lt(u,1-p),new lt(x,1-g)]:[new lt(a,1-l),new lt(h,1-d),new lt(f,1-p),new lt(m,1-g)]}};function Y_(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Xa=class r extends Uh{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var Ya=class r extends be{constructor(t=.5,e=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/i,f=new k,p=new lt;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=s+m/n*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let v=g+m,b=v,_=v+n+1,N=v+n+2,C=v+1;a.push(b,_,C),a.push(_,N,C)}}this.setIndex(a),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var je=class r extends be{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new k,u=new k,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],b=g/n,_=0;g===0&&o===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let N=0;N<=e;N++){let C=N/e;d.x=-t*Math.cos(i+C*s)*Math.sin(o+b*a),d.y=t*Math.cos(o+b*a),d.z=t*Math.sin(i+C*s)*Math.sin(o+b*a),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(C+_,1-b),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let b=h[g][v+1],_=h[g][v],N=h[g+1][v],C=h[g+1][v+1];(g!==0||o>0)&&f.push(b,_,C),(g!==n-1||l<Math.PI)&&f.push(_,N,C)}this.setIndex(f),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Rn=class r extends be{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new k,d=new k,u=new k;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){let x=p/i*s,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){let x=(i+1)*f+p-1,m=(i+1)*(f-1)+p-1,g=(i+1)*(f-1)+p,v=(i+1)*f+p;o.push(x,m,v),o.push(m,g,v)}this.setIndex(o),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Za=class extends Te{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},ee=class extends ci{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yf,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Je=class extends ee{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new lt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return cn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function va(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Z_(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Sr=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},kh=class extends Sr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Md,endingEnd:Md}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case bd:s=t,a=2*e-n;break;case wd:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case bd:o=t,l=2*n-e;break;case wd:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,b=(-1-f)*m+(1.5+f)*x+.5*p,_=f*m-f*x;for(let N=0;N!==a;++N)s[N]=g*o[h+N]+v*o[c+N]+b*o[l+N]+_*o[d+N];return s}},Hh=class extends Sr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*d+o[l+u]*h;return s}},Vh=class extends Sr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ei=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=va(e,this.TimeBufferType),this.values=va(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:va(t.times,Array),values:va(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new kh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Sa:e=this.InterpolantFactoryMethodDiscrete;break;case ah:e=this.InterpolantFactoryMethodLinear;break;case Hl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sa;case this.InterpolantFactoryMethodLinear:return ah;case this.InterpolantFactoryMethodSmooth:return Hl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Z_(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Hl,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=ah;var Ns=class extends ei{constructor(t,e,n){super(t,e,n)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Sa;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Gh=class extends ei{};Gh.prototype.ValueTypeName="color";var Wh=class extends ei{};Wh.prototype.ValueTypeName="number";var qh=class extends Sr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)$e.slerpFlat(s,0,o,c-a,o,c,l);return s}},$a=class extends ei{InterpolantFactoryMethodLinear(t){return new qh(this.times,this.values,this.getValueSize(),t)}};$a.prototype.ValueTypeName="quaternion";$a.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends ei{constructor(t,e,n){super(t,e,n)}};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Sa;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Xh=class extends ei{};Xh.prototype.ValueTypeName="vector";var Yh=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},$_=new Yh,Zh=class{constructor(t){this.manager=t!==void 0?t:$_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Zh.DEFAULT_MATERIAL_NAME="__DEFAULT";var xo=class extends on{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ja=class extends xo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Mc=new le,Pf=new k,Nf=new k,Ja=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lo,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Pf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pf),Nf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nf),e.updateMatrixWorld(),Mc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Mc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Lf=new le,Qr=new k,bc=new k,$h=class extends Ja{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new Se(2,1,1,1),new Se(0,1,1,1),new Se(3,1,1,1),new Se(1,1,1,1),new Se(3,0,1,1),new Se(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Qr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Qr),bc.copy(n.position),bc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(bc),n.updateMatrixWorld(),i.makeTranslation(-Qr.x,-Qr.y,-Qr.z),Lf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lf)}},yo=class extends xo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new $h}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},jh=class extends Ja{constructor(){super(new wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vo=class extends xo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new jh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ka=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Bf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Bf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Bf(){return performance.now()}var fu="\\[\\]\\.:\\/",j_=new RegExp("["+fu+"]","g"),pu="[^"+fu+"]",J_="[^"+fu.replace("\\.","")+"]",K_=/((?:WC+[\/:])*)/.source.replace("WC",pu),Q_=/(WCOD+)?/.source.replace("WCOD",J_),t1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pu),e1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pu),n1=new RegExp("^"+K_+Q_+t1+e1+"$"),i1=["material","materials","bones","map"],Jh=class{constructor(t,e,n){let i=n||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Oe=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(j_,"")}static parseTrackName(t){let e=n1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);i1.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=Jh;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uw=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var es=class r{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new L);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new L);let n=this.elements,i=t.x,s=t.y,o=t.z;return e.x=n[0]*i+n[1]*s+n[2]*o,e.y=n[3]*i+n[4]*s+n[5]*o,e.z=n[6]*i+n[7]*s+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new r);let n=this.elements,i=t.elements,s=e.elements,o=n[0],a=n[1],l=n[2],c=n[3],h=n[4],d=n[5],u=n[6],f=n[7],p=n[8],x=i[0],m=i[1],g=i[2],v=i[3],b=i[4],_=i[5],N=i[6],C=i[7],D=i[8];return s[0]=o*x+a*v+l*N,s[1]=o*m+a*b+l*C,s[2]=o*g+a*_+l*D,s[3]=c*x+h*v+d*N,s[4]=c*m+h*b+d*C,s[5]=c*g+h*_+d*D,s[6]=u*x+f*v+p*N,s[7]=u*m+f*b+p*C,s[8]=u*g+f*_+p*D,e}scale(t,e){e===void 0&&(e=new r);let n=this.elements,i=e.elements;for(let s=0;s!==3;s++)i[3*s+0]=t.x*n[3*s+0],i[3*s+1]=t.y*n[3*s+1],i[3*s+2]=t.z*n[3*s+2];return e}solve(t,e){e===void 0&&(e=new L);let n=3,i=4,s=[],o,a;for(o=0;o<n*i;o++)s.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)s[o+i*a]=this.elements[o+3*a];s[3]=t.x,s[7]=t.y,s[11]=t.z;let l=3,c=l,h,d=4,u;do{if(o=c-l,s[o+i*o]===0){for(a=o+1;a<c;a++)if(s[o+i*a]!==0){h=d;do u=d-h,s[u+i*o]+=s[u+i*a];while(--h);break}}if(s[o+i*o]!==0)for(a=o+1;a<c;a++){let f=s[o+i*a]/s[o+i*o];h=d;do u=d-h,s[u+i*a]=u<=o?0:s[u+i*a]-s[u+i*o]*f;while(--h)}}while(--l);if(e.z=s[2*i+3]/s[2*i+2],e.y=(s[1*i+3]-s[1*i+2]*e.z)/s[1*i+1],e.x=(s[0*i+3]-s[0*i+2]*e.z-s[0*i+1]*e.y)/s[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new r);let e=3,n=6,i=s1,s,o;for(s=0;s<3;s++)for(o=0;o<3;o++)i[s+n*o]=this.elements[s+3*o];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let a=3,l=a,c,h=n,d;do{if(s=l-a,i[s+n*s]===0){for(o=s+1;o<l;o++)if(i[s+n*o]!==0){c=h;do d=h-c,i[d+n*s]+=i[d+n*o];while(--c);break}}if(i[s+n*s]!==0)for(o=s+1;o<l;o++){let u=i[s+n*o]/i[s+n*s];c=h;do d=h-c,i[d+n*o]=d<=s?0:i[d+n*o]-i[d+n*s]*u;while(--c)}}while(--a);s=2;do{o=s-1;do{let u=i[s+n*o]/i[s+n*s];c=n;do d=n-c,i[d+n*o]=i[d+n*o]-i[d+n*s]*u;while(--c)}while(o--)}while(--s);s=2;do{let u=1/i[s+n*s];c=n;do d=n-c,i[d+n*s]=i[d+n*s]*u;while(--c)}while(s--);s=2;do{o=2;do{if(d=i[e+o+n*s],isNaN(d)||d===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(s,o,d)}while(o--)}while(s--);return t}setRotationFromQuaternion(t){let e=t.x,n=t.y,i=t.z,s=t.w,o=e+e,a=n+n,l=i+i,c=e*o,h=e*a,d=e*l,u=n*a,f=n*l,p=i*l,x=s*o,m=s*a,g=s*l,v=this.elements;return v[0]=1-(u+p),v[1]=h-g,v[2]=d+m,v[3]=h+g,v[4]=1-(c+p),v[5]=f-x,v[6]=d-m,v[7]=f+x,v[8]=1-(c+u),this}transpose(t){t===void 0&&(t=new r);let e=this.elements,n=t.elements,i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}},s1=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],L=class r{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new r);let n=t.x,i=t.y,s=t.z,o=this.x,a=this.y,l=this.z;return e.x=a*s-l*i,e.y=l*n-o*s,e.z=o*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new r(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new r(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new es([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){let s=1/i;this.x*=s,this.y*=s,this.z*=s}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new r);let e=this.x,n=this.y,i=this.z,s=Math.sqrt(e*e+n*n+i*i);return s>0?(s=1/s,t.x=e*s,t.y=n*s,t.z=i*s):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z;return Math.sqrt((s-e)*(s-e)+(o-n)*(o-n)+(a-i)*(a-i))}distanceSquared(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z;return(s-e)*(s-e)+(o-n)*(o-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new r);let n=this.x,i=this.y,s=this.z;return e.x=t*n,e.y=t*i,e.z=t*s,e}vmul(t,e){return e===void 0&&(e=new r),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new r),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new r),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let n=this.length();if(n>0){let i=r1,s=1/n;i.set(this.x*s,this.y*s,this.z*s);let o=o1;Math.abs(i.x)<.9?(o.set(1,0,0),i.cross(o,t)):(o.set(0,1,0),i.cross(o,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){let i=this.x,s=this.y,o=this.z;n.x=i+(t.x-i)*e,n.y=s+(t.y-s)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(ap),ap.almostEquals(t,e)}clone(){return new r(this.x,this.y,this.z)}};L.ZERO=new L(0,0,0);L.UNIT_X=new L(1,0,0);L.UNIT_Y=new L(0,1,0);L.UNIT_Z=new L(0,0,1);var r1=new L,o1=new L,ap=new L,Fn=class r{constructor(t){t===void 0&&(t={}),this.lowerBound=new L,this.upperBound=new L,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){let s=this.lowerBound,o=this.upperBound,a=n;s.copy(t[0]),a&&a.vmult(s,s),o.copy(s);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,lp),c=lp),c.x>o.x&&(o.x=c.x),c.x<s.x&&(s.x=c.x),c.y>o.y&&(o.y=c.y),c.y<s.y&&(s.y=c.y),c.z>o.z&&(o.z=c.z),c.z<s.z&&(s.z=c.z)}return e&&(e.vadd(s,s),e.vadd(o,o)),i&&(s.x-=i,s.y-=i,s.z-=i,o.x+=i,o.y+=i,o.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new r().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound,o=i.x<=n.x&&n.x<=s.x||e.x<=s.x&&s.x<=n.x,a=i.y<=n.y&&n.y<=s.y||e.y<=s.y&&s.y<=n.y,l=i.z<=n.z&&n.z<=s.z||e.z<=s.z&&s.z<=n.z;return o&&a&&l}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound;return e.x<=i.x&&n.x>=s.x&&e.y<=i.y&&n.y>=s.y&&e.z<=i.z&&n.z>=s.z}getCorners(t,e,n,i,s,o,a,l){let c=this.lowerBound,h=this.upperBound;t.copy(c),e.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),i.set(c.x,h.y,h.z),s.set(h.x,c.y,h.z),o.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(t,e){let n=cp,i=n[0],s=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],d=n[7];this.getCorners(i,s,o,a,l,c,h,d);for(let u=0;u!==8;u++){let f=n[u];t.pointToLocal(f,f)}return e.setFromPoints(n)}toWorldFrame(t,e){let n=cp,i=n[0],s=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],d=n[7];this.getCorners(i,s,o,a,l,c,h,d);for(let u=0;u!==8;u++){let f=n[u];t.pointToWorld(f,f)}return e.setFromPoints(n)}overlapsRay(t){let{direction:e,from:n}=t,i=1/e.x,s=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*i,l=(this.upperBound.x-n.x)*i,c=(this.lowerBound.y-n.y)*s,h=(this.upperBound.y-n.y)*s,d=(this.lowerBound.z-n.z)*o,u=(this.upperBound.z-n.z)*o,f=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(d,u)),p=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(d,u));return!(p<0||f>p)}},lp=new L,cp=[new L,new L,new L,new L,new L,new L,new L,new L],ll=class{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){let s=i;i=n,n=s}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:s}=e;if(s>i){let o=s;s=i,i=o}this.matrix[(i*(i+1)>>1)+s-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},cl=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let n=this._listeners;if(n[t]===void 0)return this;let i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,s=n.length;i<s;i++)n[i].call(this,t)}return this}},Re=class r{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new L),this.normalize();let e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let n=a1,i=l1;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{let n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new r);let n=this.x,i=this.y,s=this.z,o=this.w,a=t.x,l=t.y,c=t.z,h=t.w;return e.x=n*h+o*a+i*c-s*l,e.y=i*h+o*l+s*a-n*c,e.z=s*h+o*c+n*l-i*a,e.w=o*h-n*a-i*l-s*c,e}inverse(t){t===void 0&&(t=new r);let e=this.x,n=this.y,i=this.z,s=this.w;this.conjugate(t);let o=1/(e*e+n*n+i*i+s*s);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new r),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new L);let n=t.x,i=t.y,s=t.z,o=this.x,a=this.y,l=this.z,c=this.w,h=c*n+a*s-l*i,d=c*i+l*n-o*s,u=c*s+o*i-a*n,f=-o*n-a*i-l*s;return e.x=h*c+f*-o+d*-l-u*-a,e.y=d*c+f*-a+u*-o-h*-l,e.z=u*c+f*-l+h*-a-d*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,s,o=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":let h=o*a+l*c;if(h>.499&&(n=2*Math.atan2(o,c),i=Math.PI/2,s=0),h<-.499&&(n=-2*Math.atan2(o,c),i=-Math.PI/2,s=0),n===void 0){let d=o*o,u=a*a,f=l*l;n=Math.atan2(2*a*c-2*o*l,1-2*u-2*f),i=Math.asin(2*h),s=Math.atan2(2*o*c-2*a*l,1-2*d-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=s}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");let s=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),l=Math.sin(t/2),c=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=l*o*a+s*c*h,this.y=s*c*a-l*o*h,this.z=s*o*h+l*c*a,this.w=s*o*a-l*c*h):i==="YXZ"?(this.x=l*o*a+s*c*h,this.y=s*c*a-l*o*h,this.z=s*o*h-l*c*a,this.w=s*o*a+l*c*h):i==="ZXY"?(this.x=l*o*a-s*c*h,this.y=s*c*a+l*o*h,this.z=s*o*h+l*c*a,this.w=s*o*a-l*c*h):i==="ZYX"?(this.x=l*o*a-s*c*h,this.y=s*c*a+l*o*h,this.z=s*o*h-l*c*a,this.w=s*o*a+l*c*h):i==="YZX"?(this.x=l*o*a+s*c*h,this.y=s*c*a+l*o*h,this.z=s*o*h-l*c*a,this.w=s*o*a-l*c*h):i==="XZY"&&(this.x=l*o*a-s*c*h,this.y=s*c*a-l*o*h,this.z=s*o*h+l*c*a,this.w=s*o*a+l*c*h),this}clone(){return new r(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new r);let i=this.x,s=this.y,o=this.z,a=this.w,l=t.x,c=t.y,h=t.z,d=t.w,u,f,p,x,m;return f=i*l+s*c+o*h+a*d,f<0&&(f=-f,l=-l,c=-c,h=-h,d=-d),1-f>1e-6?(u=Math.acos(f),p=Math.sin(u),x=Math.sin((1-e)*u)/p,m=Math.sin(e*u)/p):(x=1-e,m=e),n.x=x*i+m*l,n.y=x*s+m*c,n.z=x*o+m*h,n.w=x*a+m*d,n}integrate(t,e,n,i){i===void 0&&(i=new r);let s=t.x*n.x,o=t.y*n.y,a=t.z*n.z,l=this.x,c=this.y,h=this.z,d=this.w,u=e*.5;return i.x+=u*(s*d+o*h-a*c),i.y+=u*(o*d+a*l-s*h),i.z+=u*(a*d+s*c-o*l),i.w+=u*(-s*l-o*c-a*h),i}},a1=new L,l1=new L,c1={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Pt=class r{constructor(t){t===void 0&&(t={}),this.id=r.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Pt.idCounter=0;Pt.types=c1;var ve=class r{constructor(t){t===void 0&&(t={}),this.position=new L,this.quaternion=new Re,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return r.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return r.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new L),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new L),n.vsub(t,i),e.conjugate(hp),hp.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new L),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new L),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new L),e.w*=-1,e.vmult(n,i),e.w*=-1,i}},hp=new Re,hl=class r extends Pt{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:n=[],normals:i=[],axes:s,boundingSphereRadius:o}=t;super({type:Pt.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=s?s.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;let i=new L;for(let s=0;s!==t.length;s++){let o=t[s],a=o.length;for(let l=0;l!==a;l++){let c=(l+1)%a;e[o[l]].vsub(e[o[c]],i),i.normalize();let h=!1;for(let d=0;d!==n.length;d++)if(n[d].almostEquals(i)||n[d].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);let e=this.faceNormals[t]||new L;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){let n=this.faces[t],i=this.vertices[n[0]],s=this.vertices[n[1]],o=this.vertices[n[2]];r.computeNormal(i,s,o,e)}static computeNormal(t,e,n,i){let s=new L,o=new L;e.vsub(t,o),n.vsub(e,s),s.cross(o,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,s,o,a,l,c){let h=new L,d=-1,u=-Number.MAX_VALUE;for(let p=0;p<n.faces.length;p++){h.copy(n.faceNormals[p]),s.vmult(h,h);let x=h.dot(o);x>u&&(u=x,d=p)}let f=[];for(let p=0;p<n.faces[d].length;p++){let x=n.vertices[n.faces[d][p]],m=new L;m.copy(x),s.vmult(m,m),i.vadd(m,m),f.push(m)}d>=0&&this.clipFaceAgainstHull(o,t,e,f,a,l,c)}findSeparatingAxis(t,e,n,i,s,o,a,l){let c=new L,h=new L,d=new L,u=new L,f=new L,p=new L,x=Number.MAX_VALUE,m=this;if(m.uniqueAxes)for(let g=0;g!==m.uniqueAxes.length;g++){n.vmult(m.uniqueAxes[g],c);let v=m.testSepAxis(c,t,e,n,i,s);if(v===!1)return!1;v<x&&(x=v,o.copy(c))}else{let g=a?a.length:m.faces.length;for(let v=0;v<g;v++){let b=a?a[v]:v;c.copy(m.faceNormals[b]),n.vmult(c,c);let _=m.testSepAxis(c,t,e,n,i,s);if(_===!1)return!1;_<x&&(x=_,o.copy(c))}}if(t.uniqueAxes)for(let g=0;g!==t.uniqueAxes.length;g++){s.vmult(t.uniqueAxes[g],h);let v=m.testSepAxis(h,t,e,n,i,s);if(v===!1)return!1;v<x&&(x=v,o.copy(h))}else{let g=l?l.length:t.faces.length;for(let v=0;v<g;v++){let b=l?l[v]:v;h.copy(t.faceNormals[b]),s.vmult(h,h);let _=m.testSepAxis(h,t,e,n,i,s);if(_===!1)return!1;_<x&&(x=_,o.copy(h))}}for(let g=0;g!==m.uniqueEdges.length;g++){n.vmult(m.uniqueEdges[g],u);for(let v=0;v!==t.uniqueEdges.length;v++)if(s.vmult(t.uniqueEdges[v],f),u.cross(f,p),!p.almostZero()){p.normalize();let b=m.testSepAxis(p,t,e,n,i,s);if(b===!1)return!1;b<x&&(x=b,o.copy(p))}}return i.vsub(e,d),d.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,i,s,o){let a=this;r.project(a,t,n,i,mu),r.project(e,t,s,o,gu);let l=mu[0],c=mu[1],h=gu[0],d=gu[1];if(l<d||h<c)return!1;let u=l-d,f=h-c;return u<f?u:f}calculateLocalInertia(t,e){let n=new L,i=new L;this.computeLocalAABB(i,n);let s=n.x-i.x,o=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*s*2*s+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*s*2*s)}getPlaneConstantOfFace(t){let e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,s,o,a){let l=new L,c=new L,h=new L,d=new L,u=new L,f=new L,p=new L,x=new L,m=this,g=[],v=i,b=g,_=-1,N=Number.MAX_VALUE;for(let w=0;w<m.faces.length;w++){l.copy(m.faceNormals[w]),n.vmult(l,l);let y=l.dot(t);y<N&&(N=y,_=w)}if(_<0)return;let C=m.faces[_];C.connectedFaces=[];for(let w=0;w<m.faces.length;w++)for(let y=0;y<m.faces[w].length;y++)C.indexOf(m.faces[w][y])!==-1&&w!==_&&C.connectedFaces.indexOf(w)===-1&&C.connectedFaces.push(w);let D=C.length;for(let w=0;w<D;w++){let y=m.vertices[C[w]],R=m.vertices[C[(w+1)%D]];y.vsub(R,c),h.copy(c),n.vmult(h,h),e.vadd(h,h),d.copy(this.faceNormals[_]),n.vmult(d,d),e.vadd(d,d),h.cross(d,u),u.negate(u),f.copy(y),n.vmult(f,f),e.vadd(f,f);let S=C.connectedFaces[w];p.copy(this.faceNormals[S]);let T=this.getPlaneConstantOfFace(S);x.copy(p),n.vmult(x,x);let P=T-x.dot(e);for(this.clipFaceAgainstPlane(v,b,x,P);v.length;)v.shift();for(;b.length;)v.push(b.shift())}p.copy(this.faceNormals[_]);let F=this.getPlaneConstantOfFace(_);x.copy(p),n.vmult(x,x);let A=F-x.dot(e);for(let w=0;w<v.length;w++){let y=x.dot(v[w])+A;if(y<=s&&(console.log(`clamped: depth=${y} to minDist=${s}`),y=s),y<=o){let R=v[w];if(y<=1e-6){let S={point:R,normal:x,depth:y};a.push(S)}}}}clipFaceAgainstPlane(t,e,n,i){let s,o,a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];s=n.dot(l)+i;for(let h=0;h<a;h++){if(c=t[h],o=n.dot(c)+i,s<0)if(o<0){let d=new L;d.copy(c),e.push(d)}else{let d=new L;l.lerp(c,s/(s-o),d),e.push(d)}else if(o<0){let d=new L;l.lerp(c,s/(s-o),d),e.push(d),e.push(c)}l=c,s=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new L);let n=this.vertices,i=this.worldVertices;for(let s=0;s!==this.vertices.length;s++)e.vmult(n[s],i[s]),t.vadd(i[s],i[s]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){let s=n[i];s.x<t.x?t.x=s.x:s.x>e.x&&(e.x=s.x),s.y<t.y?t.y=s.y:s.y>e.y&&(e.y=s.y),s.z<t.z?t.z=s.z:s.z>e.z&&(e.z=s.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new L);let n=this.faceNormals,i=this.worldFaceNormals;for(let s=0;s!==e;s++)t.vmult(n[s],i[s]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let n=0;n!==e.length;n++){let i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){let s=this.vertices,o,a,l,c,h,d,u=new L;for(let f=0;f<s.length;f++){u.copy(s[f]),e.vmult(u,u),t.vadd(u,u);let p=u;(o===void 0||p.x<o)&&(o=p.x),(c===void 0||p.x>c)&&(c=p.x),(a===void 0||p.y<a)&&(a=p.y),(h===void 0||p.y>h)&&(h=p.y),(l===void 0||p.z<l)&&(l=p.z),(d===void 0||p.z>d)&&(d=p.z)}n.set(o,a,l),i.set(c,h,d)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new L);let e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let n=this.vertices.length,i=this.vertices;if(e){for(let s=0;s<n;s++){let o=i[s];e.vmult(o,o)}for(let s=0;s<this.faceNormals.length;s++){let o=this.faceNormals[s];e.vmult(o,o)}}if(t)for(let s=0;s<n;s++){let o=i[s];o.vadd(t,o)}}pointIsInside(t){let e=this.vertices,n=this.faces,i=this.faceNormals,s=null,o=new L;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let l=i[a],c=e[n[a][0]],h=new L;t.vsub(c,h);let d=l.dot(h),u=new L;o.vsub(c,u);let f=l.dot(u);if(d<0&&f>0||d>0&&f<0)return!1}return s?1:-1}static project(t,e,n,i,s){let o=t.vertices.length,a=u1,l=0,c=0,h=d1,d=t.vertices;h.setZero(),ve.vectorToLocalFrame(n,i,e,a),ve.pointToLocalFrame(n,i,h,h);let u=h.dot(a);c=l=d[0].dot(a);for(let f=1;f<o;f++){let p=d[f].dot(a);p>l&&(l=p),p<c&&(c=p)}if(c-=u,l-=u,c>l){let f=c;c=l,l=f}s[0]=l,s[1]=c}},mu=[],gu=[],h1=new L,u1=new L,d1=new L,an=class r extends Pt{constructor(t){super({type:Pt.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=L,s=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],l=new hl({vertices:s,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new L),r.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){let i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){let n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let s=0;s!==n.length;s++)e.vmult(n[s],n[s]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){let i=this.halfExtents,s=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let o=0;o<s.length;o++)ts.set(s[o][0],s[o][1],s[o][2]),e.vmult(ts,ts),t.vadd(ts,ts),n(ts.x,ts.y,ts.z)}calculateWorldAABB(t,e,n,i){let s=this.halfExtents;di[0].set(s.x,s.y,s.z),di[1].set(-s.x,s.y,s.z),di[2].set(-s.x,-s.y,s.z),di[3].set(-s.x,-s.y,-s.z),di[4].set(s.x,-s.y,-s.z),di[5].set(s.x,s.y,-s.z),di[6].set(-s.x,s.y,-s.z),di[7].set(s.x,-s.y,s.z);let o=di[0];e.vmult(o,o),t.vadd(o,o),i.copy(o),n.copy(o);for(let a=1;a<8;a++){let l=di[a];e.vmult(l,l),t.vadd(l,l);let c=l.x,h=l.y,d=l.z;c>i.x&&(i.x=c),h>i.y&&(i.y=h),d>i.z&&(i.z=d),c<n.x&&(n.x=c),h<n.y&&(n.y=h),d<n.z&&(n.z=d)}}},ts=new L,di=[new L,new L,new L,new L,new L,new L,new L,new L],Cu={DYNAMIC:1,STATIC:2,KINEMATIC:4},Iu={AWAKE:0,SLEEPY:1,SLEEPING:2},wt=class r extends cl{constructor(t){t===void 0&&(t={}),super(),this.id=r.idCounter++,this.index=-1,this.world=null,this.vlambda=new L,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new L,this.previousPosition=new L,this.interpolatedPosition=new L,this.initPosition=new L,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new L,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new L,this.force=new L;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?r.STATIC:r.DYNAMIC,typeof t.type==typeof r.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=r.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new L,this.quaternion=new Re,this.initQuaternion=new Re,this.previousQuaternion=new Re,this.interpolatedQuaternion=new Re,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new L,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new L,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new L,this.invInertia=new L,this.invInertiaWorld=new es,this.invMassSolve=0,this.invInertiaSolve=new L,this.invInertiaWorldSolve=new es,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new L(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new L(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new Fn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new L,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=r.AWAKE,this.wakeUpAfterNarrowphase=!1,t===r.SLEEPING&&this.dispatchEvent(r.wakeupEvent)}sleep(){this.sleepState=r.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===r.AWAKE&&n<i?(this.sleepState=r.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(r.sleepyEvent)):e===r.SLEEPY&&n>i?this.wakeUp():e===r.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(r.sleepEvent))}}updateSolveMassProperties(){this.sleepState===r.SLEEPING||this.type===r.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new L),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new L),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new L),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new L),this.quaternion.vmult(t,e),e}addShape(t,e,n){let i=new L,s=new Re;return e&&i.copy(e),n&&s.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(s),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,n=t.length,i=0;for(let s=0;s!==n;s++){let o=t[s];o.updateBoundingSphereRadius();let a=e[s].length(),l=o.boundingSphereRadius;a+l>i&&(i=a+l)}this.boundingRadius=i}updateAABB(){let t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,s=f1,o=p1,a=this.quaternion,l=this.aabb,c=m1;for(let h=0;h!==i;h++){let d=t[h];a.vmult(e[h],s),s.vadd(this.position,s),a.mult(n[h],o),d.calculateWorldAABB(s,o,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let n=g1,i=x1;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new L),this.type!==r.DYNAMIC)return;this.sleepState===r.SLEEPING&&this.wakeUp();let n=v1;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new L),this.type!==r.DYNAMIC)return;let n=_1,i=M1;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===r.DYNAMIC&&(this.sleepState===r.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new L),this.type!==r.DYNAMIC)return;this.sleepState===r.SLEEPING&&this.wakeUp();let n=e,i=b1;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let s=w1;n.cross(t,s),this.invInertiaWorld.vmult(s,s),this.angularVelocity.vadd(s,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new L),this.type!==r.DYNAMIC)return;let n=E1,i=S1;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){let t=T1;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),an.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let n=new L;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===r.DYNAMIC||this.type===r.KINEMATIC)||this.sleepState===r.SLEEPING)return;let i=this.velocity,s=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,d=this.invInertiaWorld,u=this.linearFactor,f=h*t;i.x+=a.x*f*u.x,i.y+=a.y*f*u.y,i.z+=a.z*f*u.z;let p=d.elements,x=this.angularFactor,m=l.x*x.x,g=l.y*x.y,v=l.z*x.z;s.x+=t*(p[0]*m+p[1]*g+p[2]*v),s.y+=t*(p[3]*m+p[4]*g+p[5]*v),s.z+=t*(p[6]*m+p[7]*g+p[8]*v),o.x+=i.x*t,o.y+=i.y*t,o.z+=i.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};wt.idCounter=0;wt.COLLIDE_EVENT_NAME="collide";wt.DYNAMIC=Cu.DYNAMIC;wt.STATIC=Cu.STATIC;wt.KINEMATIC=Cu.KINEMATIC;wt.AWAKE=Iu.AWAKE;wt.SLEEPY=Iu.SLEEPY;wt.SLEEPING=Iu.SLEEPING;wt.wakeupEvent={type:"wakeup"};wt.sleepyEvent={type:"sleepy"};wt.sleepEvent={type:"sleep"};var f1=new L,p1=new Re,m1=new Fn,g1=new es,x1=new es,y1=new es,v1=new L,_1=new L,M1=new L,b1=new L,w1=new L,E1=new L,S1=new L,T1=new L,ul=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&wt.STATIC)!==0||t.sleepState===wt.SLEEPING)&&((e.type&wt.STATIC)!==0||e.sleepState===wt.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){let s=A1;e.position.vsub(t.position,s);let o=(t.boundingRadius+e.boundingRadius)**2;s.lengthSquared()<o&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){let n=R1,i=C1,s=I1,o=t.length;for(let a=0;a!==o;a++)i[a]=t[a],s[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){let l=i[a].id,c=s[a].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let l=n.keys.pop(),c=n[l];t.push(i[c]),e.push(s[c]),delete n[l]}}setWorld(t){}static boundingSphereCheck(t,e){let n=new L;t.position.vsub(e.position,n);let i=t.shapes[0],s=e.shapes[0];return Math.pow(i.boundingSphereRadius+s.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},A1=new L;new L;new Re;new L;var R1={keys:[]},C1=[],I1=[];new L;var dw=new L;new L;var Mu=class extends ul{constructor(){super()}collisionPairs(t,e,n){let i=t.bodies,s=i.length,o,a;for(let l=0;l!==s;l++)for(let c=0;c!==l;c++)o=i[l],a=i[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){let s=t.bodies[i];s.aabbNeedsUpdate&&s.updateAABB(),s.aabb.overlaps(e)&&n.push(s)}return n}},Pr=class{constructor(){this.rayFromWorld=new L,this.rayToWorld=new L,this.hitNormalWorld=new L,this.hitPointWorld=new L,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,s,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=s,this.body=o,this.distance=a}},bp,wp,Ep,Sp,Tp,Ap,Rp,Pu={CLOSEST:1,ANY:2,ALL:4};bp=Pt.types.SPHERE;wp=Pt.types.PLANE;Ep=Pt.types.BOX;Sp=Pt.types.CYLINDER;Tp=Pt.types.CONVEXPOLYHEDRON;Ap=Pt.types.HEIGHTFIELD;Rp=Pt.types.TRIMESH;var Vn=class r{get[bp](){return this._intersectSphere}get[wp](){return this._intersectPlane}get[Ep](){return this._intersectBox}get[Sp](){return this._intersectConvex}get[Tp](){return this._intersectConvex}get[Ap](){return this._intersectHeightfield}get[Rp](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new L),e===void 0&&(e=new L),this.from=t.clone(),this.to=e.clone(),this.direction=new L,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=r.ANY,this.result=new Pr,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||r.ANY,this.result=e.result||new Pr,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(up),xu.length=0,t.broadphase.aabbQuery(t,up,xu),this.intersectBodies(xu),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;let i=P1,s=N1;for(let o=0,a=t.shapes.length;o<a;o++){let l=t.shapes[o];if(!(n&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],s),t.quaternion.vmult(t.shapeOffsets[o],i),i.vadd(t.position,i),this.intersectShape(l,s,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){let s=this.from;if(Z1(s,this.direction,n)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,s){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,s)}_intersectPlane(t,e,n,i,s){let o=this.from,a=this.to,l=this.direction,c=new L(0,0,1);e.vmult(c,c);let h=new L;o.vsub(n,h);let d=h.dot(c);a.vsub(n,h);let u=h.dot(c);if(d*u>0||o.distanceTo(a)<d)return;let f=c.dot(l);if(Math.abs(f)<this.precision)return;let p=new L,x=new L,m=new L;o.vsub(n,p);let g=-c.dot(p)/f;l.scale(g,x),o.vadd(x,m),this.reportIntersection(c,m,s,i,-1)}getAABB(t){let{lowerBound:e,upperBound:n}=t,i=this.to,s=this.from;e.x=Math.min(i.x,s.x),e.y=Math.min(i.y,s.y),e.z=Math.min(i.z,s.z),n.x=Math.max(i.x,s.x),n.y=Math.max(i.y,s.y),n.z=Math.max(i.z,s.z)}_intersectHeightfield(t,e,n,i,s){t.data,t.elementSize;let o=L1;o.from.copy(this.from),o.to.copy(this.to),ve.pointToLocalFrame(n,e,o.from,o.from),ve.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();let a=B1,l,c,h,d;l=c=0,h=d=t.data.length-1;let u=new Fn;o.getAABB(u),t.getIndexOfPosition(u.lowerBound.x,u.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(u.upperBound.x,u.upperBound.y,a,!0),h=Math.min(h,a[0]+1),d=Math.min(d,a[1]+1);for(let f=l;f<h;f++)for(let p=c;p<d;p++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,p,u),!!u.overlapsRay(o)){if(t.getConvexTrianglePillar(f,p,!1),ve.pointToWorldFrame(n,e,t.pillarOffset,il),this._intersectConvex(t.pillarConvex,e,il,i,s,dp),this.result.shouldStop)return;t.getConvexTrianglePillar(f,p,!0),ve.pointToWorldFrame(n,e,t.pillarOffset,il),this._intersectConvex(t.pillarConvex,e,il,i,s,dp)}}}_intersectSphere(t,e,n,i,s){let o=this.from,a=this.to,l=t.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),d=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-l**2,u=h**2-4*c*d,f=D1,p=F1;if(!(u<0))if(u===0)o.lerp(a,u,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,s,i,-1);else{let x=(-h-Math.sqrt(u))/(2*c),m=(-h+Math.sqrt(u))/(2*c);if(x>=0&&x<=1&&(o.lerp(a,x,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,s,i,-1)),this.result.shouldStop)return;m>=0&&m<=1&&(o.lerp(a,m,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,s,i,-1))}}_intersectConvex(t,e,n,i,s,o){let a=U1,l=fp,c=o&&o.faceList||null,h=t.faces,d=t.vertices,u=t.faceNormals,f=this.direction,p=this.from,x=this.to,m=p.distanceTo(x),g=c?c.length:h.length,v=this.result;for(let b=0;!v.shouldStop&&b<g;b++){let _=c?c[b]:b,N=h[_],C=u[_],D=e,F=n;l.copy(d[N[0]]),D.vmult(l,l),l.vadd(F,l),l.vsub(p,l),D.vmult(C,a);let A=f.dot(a);if(Math.abs(A)<this.precision)continue;let w=a.dot(l)/A;if(!(w<0)){f.scale(w,Cn),Cn.vadd(p,Cn),ni.copy(d[N[0]]),D.vmult(ni,ni),F.vadd(ni,ni);for(let y=1;!v.shouldStop&&y<N.length-1;y++){fi.copy(d[N[y]]),pi.copy(d[N[y+1]]),D.vmult(fi,fi),D.vmult(pi,pi),F.vadd(fi,fi),F.vadd(pi,pi);let R=Cn.distanceTo(p);!(r.pointInTriangle(Cn,ni,fi,pi)||r.pointInTriangle(Cn,fi,ni,pi))||R>m||this.reportIntersection(a,Cn,s,i,_)}}}}_intersectTrimesh(t,e,n,i,s,o){let a=k1,l=X1,c=Y1,h=fp,d=H1,u=V1,f=G1,p=q1,x=W1,m=t.indices;t.vertices;let g=this.from,v=this.to,b=this.direction;c.position.copy(n),c.quaternion.copy(e),ve.vectorToLocalFrame(n,e,b,d),ve.pointToLocalFrame(n,e,g,u),ve.pointToLocalFrame(n,e,v,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,u.x*=t.scale.x,u.y*=t.scale.y,u.z*=t.scale.z,f.vsub(u,d),d.normalize();let _=u.distanceSquared(f);t.tree.rayQuery(this,c,l);for(let N=0,C=l.length;!this.result.shouldStop&&N!==C;N++){let D=l[N];t.getNormal(D,a),t.getVertex(m[D*3],ni),ni.vsub(u,h);let F=d.dot(a),A=a.dot(h)/F;if(A<0)continue;d.scale(A,Cn),Cn.vadd(u,Cn),t.getVertex(m[D*3+1],fi),t.getVertex(m[D*3+2],pi);let w=Cn.distanceSquared(u);!(r.pointInTriangle(Cn,fi,ni,pi)||r.pointInTriangle(Cn,ni,fi,pi))||w>_||(ve.vectorToWorldFrame(e,a,x),ve.pointToWorldFrame(n,e,Cn,p),this.reportIntersection(x,p,s,i,D))}l.length=0}reportIntersection(t,e,n,i,s){let o=this.from,a=this.to,l=o.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof s<"u"?s:-1,this.mode){case r.ALL:this.hasHit=!0,c.set(o,a,t,e,n,i,l),c.hasHit=!0,this.callback(c);break;case r.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l));break;case r.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,Ds),n.vsub(e,bo),t.vsub(e,yu);let s=Ds.dot(Ds),o=Ds.dot(bo),a=Ds.dot(yu),l=bo.dot(bo),c=bo.dot(yu),h,d;return(h=l*a-o*c)>=0&&(d=s*c-o*a)>=0&&h+d<s*l-o*o}};Vn.CLOSEST=Pu.CLOSEST;Vn.ANY=Pu.ANY;Vn.ALL=Pu.ALL;var up=new Fn,xu=[],bo=new L,yu=new L,P1=new L,N1=new Re,Cn=new L,ni=new L,fi=new L,pi=new L;new L;new Pr;var dp={faceList:[0]},il=new L,L1=new Vn,B1=[],D1=new L,F1=new L,U1=new L,z1=new L,O1=new L,fp=new L,k1=new L,H1=new L,V1=new L,G1=new L,W1=new L,q1=new L;new Fn;var X1=[],Y1=new ve,Ds=new L,sl=new L;function Z1(r,t,e){e.vsub(r,Ds);let n=Ds.dot(t);return t.scale(n,sl),sl.vadd(r,sl),e.distanceTo(sl)}var dl=class r extends ul{static checkBounds(t,e,n){let i,s;n===0?(i=t.position.x,s=e.position.x):n===1?(i=t.position.y,s=e.position.y):n===2&&(i=t.position.z,s=e.position.z);let o=t.boundingRadius,a=e.boundingRadius,l=i+o;return s-a<l}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.x<=i.aabb.lowerBound.x);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.y<=i.aabb.lowerBound.y);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.z<=i.aabb.lowerBound.z);s--)t[s+1]=t[s];t[s+1]=i}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;let e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{let i=e.indexOf(n.body);i!==-1&&e.splice(i,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){let i=this.axisList,s=i.length,o=this.axisIndex,a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==s;a++){let c=i[a];for(l=a+1;l<s;l++){let h=i[l];if(this.needBroadphaseCollision(c,h)){if(!r.checkBounds(c,h,o))break;this.intersectionTest(c,h,e,n)}}}}sortList(){let t=this.axisList,e=this.axisIndex,n=t.length;for(let i=0;i!==n;i++){let s=t[i];s.aabbNeedsUpdate&&s.updateAABB()}e===0?r.insertionSortX(t):e===1?r.insertionSortY(t):e===2&&r.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,i=0,s=0,o=0,a=this.axisList,l=a.length,c=1/l;for(let f=0;f!==l;f++){let p=a[f],x=p.position.x;t+=x,e+=x*x;let m=p.position.y;n+=m,i+=m*m;let g=p.position.z;s+=g,o+=g*g}let h=e-t*t*c,d=i-n*n*c,u=o-s*s*c;h>d?h>u?this.axisIndex=0:this.axisIndex=2:d>u?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let i=this.axisIndex,s="x";i===1&&(s="y"),i===2&&(s="z");let o=this.axisList;e.lowerBound[s],e.upperBound[s];for(let a=0;a<o.length;a++){let l=o[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(e)&&n.push(l)}return n}},fl=class{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}},pl=class r{constructor(t,e,n){n===void 0&&(n={}),n=fl.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=r.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};pl.idCounter=0;var ml=class{constructor(){this.spatial=new L,this.rotational=new L}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},Fs=class r{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=r.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new ml,this.jacobianElementB=new ml,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){let i=e,s=t,o=n;this.a=4/(o*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(o*o*s*(1+4*i))}computeB(t,e,n){let i=this.computeGW(),s=this.computeGq(),o=this.computeGiMf();return-s*t-i*e-o*n}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.position,o=i.position;return t.spatial.dot(s)+e.spatial.dot(o)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.velocity,o=i.velocity,a=n.angularVelocity,l=i.angularVelocity;return t.multiplyVectors(s,a)+e.multiplyVectors(o,l)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.vlambda,o=i.vlambda,a=n.wlambda,l=i.wlambda;return t.multiplyVectors(s,a)+e.multiplyVectors(o,l)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.force,o=n.torque,a=i.force,l=i.torque,c=n.invMassSolve,h=i.invMassSolve;return s.scale(c,pp),a.scale(h,mp),n.invInertiaWorldSolve.vmult(o,gp),i.invInertiaWorldSolve.vmult(l,xp),t.multiplyVectors(pp,gp)+e.multiplyVectors(mp,xp)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.invMassSolve,o=i.invMassSolve,a=n.invInertiaWorldSolve,l=i.invInertiaWorldSolve,c=s+o;return a.vmult(t.rotational,rl),c+=rl.dot(t.rotational),l.vmult(e.rotational,rl),c+=rl.dot(e.rotational),c}addToWlambda(t){let e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,s=this.bj,o=$1;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),s.vlambda.addScaledVector(s.invMassSolve*t,n.spatial,s.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,o),i.wlambda.addScaledVector(t,o,i.wlambda),s.invInertiaWorldSolve.vmult(n.rotational,o),s.wlambda.addScaledVector(t,o,s.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};Fs.idCounter=0;var pp=new L,mp=new L,gp=new L,xp=new L,rl=new L,$1=new L,Ir=class extends Fs{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new L,this.rj=new L,this.ni=new L}computeB(t){let e=this.a,n=this.b,i=this.bi,s=this.bj,o=this.ri,a=this.rj,l=j1,c=J1,h=i.velocity,d=i.angularVelocity;i.force,i.torque;let u=s.velocity,f=s.angularVelocity;s.force,s.torque;let p=K1,x=this.jacobianElementA,m=this.jacobianElementB,g=this.ni;o.cross(g,l),a.cross(g,c),g.negate(x.spatial),l.negate(x.rotational),m.spatial.copy(g),m.rotational.copy(c),p.copy(s.position),p.vadd(a,p),p.vsub(i.position,p),p.vsub(o,p);let v=g.dot(p),b=this.restitution+1,_=b*u.dot(g)-b*h.dot(g)+f.dot(c)-d.dot(l),N=this.computeGiMf();return-v*e-_*n-t*N}getImpactVelocityAlongNormal(){let t=Q1,e=tM,n=eM,i=nM,s=iM;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,s),this.ni.dot(s)}},j1=new L,J1=new L,K1=new L,Q1=new L,tM=new L,eM=new L,nM=new L,iM=new L,Us=class extends pl{constructor(t,e,n,i,s){e===void 0&&(e=new L),i===void 0&&(i=new L),s===void 0&&(s=1e6),super(t,n),this.pivotA=e.clone(),this.pivotB=i.clone();let o=this.equationX=new Ir(t,n),a=this.equationY=new Ir(t,n),l=this.equationZ=new Ir(t,n);this.equations.push(o,a,l),o.minForce=a.minForce=l.minForce=-s,o.maxForce=a.maxForce=l.maxForce=s,o.ni.set(1,0,0),a.ni.set(0,1,0),l.ni.set(0,0,1)}update(){let t=this.bodyA,e=this.bodyB,n=this.equationX,i=this.equationY,s=this.equationZ;t.quaternion.vmult(this.pivotA,n.ri),e.quaternion.vmult(this.pivotB,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),s.ri.copy(n.ri),s.rj.copy(n.rj)}};var fw=new L,pw=new L,gl=class extends Fs{constructor(t,e,n){n===void 0&&(n={});let i=typeof n.maxForce<"u"?n.maxForce:1e6;super(t,e,-i,i),this.axisA=n.axisA?n.axisA.clone():new L(1,0,0),this.axisB=n.axisB?n.axisB.clone():new L(0,1,0),this.maxAngle=Math.PI/2}computeB(t){let e=this.a,n=this.b,i=this.axisA,s=this.axisB,o=sM,a=rM,l=this.jacobianElementA,c=this.jacobianElementB;i.cross(s,o),s.cross(i,a),l.rotational.copy(a),c.rotational.copy(o);let h=Math.cos(this.maxAngle)-i.dot(s),d=this.computeGW(),u=this.computeGiMf();return-h*e-d*n-t*u}},sM=new L,rM=new L;new L;new L;var mw=new L,gw=new L,bu=class extends Fs{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,-n,n),this.axisA=new L,this.axisB=new L,this.targetVelocity=0}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.axisA,i=this.axisB,s=this.jacobianElementA,o=this.jacobianElementB;s.rotational.copy(n),i.negate(o.rotational);let a=this.computeGW()-this.targetVelocity,l=this.computeGiMf();return-a*e-t*l}},zs=class extends Us{constructor(t,e,n){n===void 0&&(n={});let i=typeof n.maxForce<"u"?n.maxForce:1e6,s=n.pivotA?n.pivotA.clone():new L,o=n.pivotB?n.pivotB.clone():new L;super(t,s,e,o,i),(this.axisA=n.axisA?n.axisA.clone():new L(1,0,0)).normalize(),(this.axisB=n.axisB?n.axisB.clone():new L(1,0,0)).normalize(),this.collideConnected=!!n.collideConnected;let c=this.rotationalEquation1=new gl(t,e,n),h=this.rotationalEquation2=new gl(t,e,n),d=this.motorEquation=new bu(t,e,i);d.enabled=!1,this.equations.push(c,h,d)}enableMotor(){this.motorEquation.enabled=!0}disableMotor(){this.motorEquation.enabled=!1}setMotorSpeed(t){this.motorEquation.targetVelocity=t}setMotorMaxForce(t){this.motorEquation.maxForce=t,this.motorEquation.minForce=-t}update(){let t=this.bodyA,e=this.bodyB,n=this.motorEquation,i=this.rotationalEquation1,s=this.rotationalEquation2,o=oM,a=aM,l=this.axisA,c=this.axisB;super.update(),t.quaternion.vmult(l,o),e.quaternion.vmult(c,a),o.tangents(i.axisA,s.axisA),i.axisB.copy(a),s.axisB.copy(a),this.motorEquation.enabled&&(t.quaternion.vmult(this.axisA,n.axisA),e.quaternion.vmult(this.axisB,n.axisB))}},oM=new L,aM=new L,xl=class extends Fs{constructor(t,e,n){super(t,e,-n,n),this.ri=new L,this.rj=new L,this.t=new L}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.ri,i=this.rj,s=lM,o=cM,a=this.t;n.cross(a,s),i.cross(a,o);let l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),s.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);let h=this.computeGW(),d=this.computeGiMf();return-h*e-t*d}},lM=new L,cM=new L,Nr=class r{constructor(t,e,n){n=fl.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=r.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};Nr.idCounter=0;var ii=class r{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=r.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}};ii.idCounter=0;var xw=new L,yw=new L,vw=new L,_w=new L,Mw=new L,bw=new L,ww=new L,Ew=new L,Sw=new L,Tw=new L,Aw=new L;var Rw=new L,Cw=new L;new L;new L;new L;var Iw=new L,Pw=new L,Nw=new L;new Vn;new L;var Lw=new L,Bw=new L,Dw=[new L(1,0,0),new L(0,1,0),new L(0,0,1)],Fw=new L;var Uw=new L,zw=new L,Ow=new L;var kw=new L,Hw=new L,Vw=new L,Gw=new L;var Ww=new L,qw=new L,Xw=new L;var Lr=class extends Pt{constructor(t){if(super({type:Pt.types.SPHERE}),this.radius=t!==void 0?t:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(t,e){e===void 0&&(e=new L);let n=2*t*this.radius*this.radius/5;return e.x=n,e.y=n,e.z=n,e}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(t,e,n,i){let s=this.radius,o=["x","y","z"];for(let a=0;a<o.length;a++){let l=o[a];n[l]=t[l]-s,i[l]=t[l]+s}}};var Yw=new L,Zw=new L;var $w=new L,jw=new L,Jw=new L,Kw=new L,Qw=new L,tE=new L,eE=new L,Os=class extends hl{constructor(t,e,n,i){if(t===void 0&&(t=1),e===void 0&&(e=1),n===void 0&&(n=1),i===void 0&&(i=8),t<0)throw new Error("The cylinder radiusTop cannot be negative.");if(e<0)throw new Error("The cylinder radiusBottom cannot be negative.");let s=i,o=[],a=[],l=[],c=[],h=[],d=Math.cos,u=Math.sin;o.push(new L(-e*u(0),-n*.5,e*d(0))),c.push(0),o.push(new L(-t*u(0),n*.5,t*d(0))),h.push(1);for(let p=0;p<s;p++){let x=2*Math.PI/s*(p+1),m=2*Math.PI/s*(p+.5);p<s-1?(o.push(new L(-e*u(x),-n*.5,e*d(x))),c.push(2*p+2),o.push(new L(-t*u(x),n*.5,t*d(x))),h.push(2*p+3),l.push([2*p,2*p+1,2*p+3,2*p+2])):l.push([2*p,2*p+1,1,0]),(s%2===1||p<s/2)&&a.push(new L(-u(m),0,d(m)))}l.push(c),a.push(new L(0,1,0));let f=[];for(let p=0;p<h.length;p++)f.push(h[h.length-p-1]);l.push(f),super({vertices:o,faces:l,axes:a}),this.type=Pt.types.CYLINDER,this.radiusTop=t,this.radiusBottom=e,this.height=n,this.numSegments=i}};var nE=new L;var iE=new L,sE=new L,rE=new L,oE=new L,aE=new L,lE=new L,cE=new L,hE=new L,uE=new L;var dE=new L,fE=new Fn;var pE=new L,mE=new Fn,gE=new L,xE=new L,yE=new L,vE=new L,_E=new L,ME=new L,bE=new L,wE=new Fn,EE=new L,SE=new ve,TE=new Fn,wu=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}},Eu=class extends wu{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0,i=this.iterations,s=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=e.bodies,c=l.length,h=t,d,u,f,p,x,m;if(a!==0)for(let _=0;_!==c;_++)l[_].updateSolveMassProperties();let g=uM,v=dM,b=hM;g.length=a,v.length=a,b.length=a;for(let _=0;_!==a;_++){let N=o[_];b[_]=0,v[_]=N.computeB(h),g[_]=1/N.computeC()}if(a!==0){for(let C=0;C!==c;C++){let D=l[C],F=D.vlambda,A=D.wlambda;F.set(0,0,0),A.set(0,0,0)}for(n=0;n!==i;n++){p=0;for(let C=0;C!==a;C++){let D=o[C];d=v[C],u=g[C],m=b[C],x=D.computeGWlambda(),f=u*(d-x-D.eps*m),m+f<D.minForce?f=D.minForce-m:m+f>D.maxForce&&(f=D.maxForce-m),b[C]+=f,p+=f>0?f:-f,D.addToWlambda(f)}if(p*p<s)break}for(let C=0;C!==c;C++){let D=l[C],F=D.velocity,A=D.angularVelocity;D.vlambda.vmul(D.linearFactor,D.vlambda),F.vadd(D.vlambda,F),D.wlambda.vmul(D.angularFactor,D.wlambda),A.vadd(D.wlambda,A)}let _=o.length,N=1/h;for(;_--;)o[_].multiplier=b[_]*N}return n}},hM=[],uM=[],dM=[];var AE=wt.STATIC;var Su=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},Tu=class extends Su{constructor(){super(...arguments),this.type=L}constructObject(){return new L}},ze={sphereSphere:Pt.types.SPHERE,spherePlane:Pt.types.SPHERE|Pt.types.PLANE,boxBox:Pt.types.BOX|Pt.types.BOX,sphereBox:Pt.types.SPHERE|Pt.types.BOX,planeBox:Pt.types.PLANE|Pt.types.BOX,convexConvex:Pt.types.CONVEXPOLYHEDRON,sphereConvex:Pt.types.SPHERE|Pt.types.CONVEXPOLYHEDRON,planeConvex:Pt.types.PLANE|Pt.types.CONVEXPOLYHEDRON,boxConvex:Pt.types.BOX|Pt.types.CONVEXPOLYHEDRON,sphereHeightfield:Pt.types.SPHERE|Pt.types.HEIGHTFIELD,boxHeightfield:Pt.types.BOX|Pt.types.HEIGHTFIELD,convexHeightfield:Pt.types.CONVEXPOLYHEDRON|Pt.types.HEIGHTFIELD,sphereParticle:Pt.types.PARTICLE|Pt.types.SPHERE,planeParticle:Pt.types.PLANE|Pt.types.PARTICLE,boxParticle:Pt.types.BOX|Pt.types.PARTICLE,convexParticle:Pt.types.PARTICLE|Pt.types.CONVEXPOLYHEDRON,cylinderCylinder:Pt.types.CYLINDER,sphereCylinder:Pt.types.SPHERE|Pt.types.CYLINDER,planeCylinder:Pt.types.PLANE|Pt.types.CYLINDER,boxCylinder:Pt.types.BOX|Pt.types.CYLINDER,convexCylinder:Pt.types.CONVEXPOLYHEDRON|Pt.types.CYLINDER,heightfieldCylinder:Pt.types.HEIGHTFIELD|Pt.types.CYLINDER,particleCylinder:Pt.types.PARTICLE|Pt.types.CYLINDER,sphereTrimesh:Pt.types.SPHERE|Pt.types.TRIMESH,planeTrimesh:Pt.types.PLANE|Pt.types.TRIMESH},Au=class{get[ze.sphereSphere](){return this.sphereSphere}get[ze.spherePlane](){return this.spherePlane}get[ze.boxBox](){return this.boxBox}get[ze.sphereBox](){return this.sphereBox}get[ze.planeBox](){return this.planeBox}get[ze.convexConvex](){return this.convexConvex}get[ze.sphereConvex](){return this.sphereConvex}get[ze.planeConvex](){return this.planeConvex}get[ze.boxConvex](){return this.boxConvex}get[ze.sphereHeightfield](){return this.sphereHeightfield}get[ze.boxHeightfield](){return this.boxHeightfield}get[ze.convexHeightfield](){return this.convexHeightfield}get[ze.sphereParticle](){return this.sphereParticle}get[ze.planeParticle](){return this.planeParticle}get[ze.boxParticle](){return this.boxParticle}get[ze.convexParticle](){return this.convexParticle}get[ze.cylinderCylinder](){return this.convexConvex}get[ze.sphereCylinder](){return this.sphereConvex}get[ze.planeCylinder](){return this.planeConvex}get[ze.boxCylinder](){return this.boxConvex}get[ze.convexCylinder](){return this.convexConvex}get[ze.heightfieldCylinder](){return this.heightfieldCylinder}get[ze.particleCylinder](){return this.particleCylinder}get[ze.sphereTrimesh](){return this.sphereTrimesh}get[ze.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new Tu,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,s,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new Ir(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;let l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);let c=n.material||t.material,h=i.material||e.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=s||n,a.sj=o||i,a}createFrictionEquationsFromContact(t,e){let n=t.bi,i=t.bj,s=t.si,o=t.sj,a=this.world,l=this.currentContactMaterial,c=l.friction,h=s.material||n.material,d=o.material||i.material;if(h&&d&&h.friction>=0&&d.friction>=0&&(c=h.friction*d.friction),c>0){let u=c*(a.frictionGravity||a.gravity).length(),f=n.invMass+i.invMass;f>0&&(f=1/f);let p=this.frictionEquationPool,x=p.length?p.pop():new xl(n,i,u*f),m=p.length?p.pop():new xl(n,i,u*f);return x.bi=m.bi=n,x.bj=m.bj=i,x.minForce=m.minForce=-u*f,x.maxForce=m.maxForce=u*f,x.ri.copy(t.ri),x.rj.copy(t.rj),m.ri.copy(t.ri),m.rj.copy(t.rj),t.ni.tangents(x.t,m.t),x.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),m.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),x.enabled=m.enabled=t.enabled,e.push(x,m),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];Bs.setZero(),Rr.setZero(),Cr.setZero();let s=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==s?(Bs.vadd(e.ni,Bs),Rr.vadd(e.ri,Rr),Cr.vadd(e.rj,Cr)):(Bs.vsub(e.ni,Bs),Rr.vadd(e.rj,Rr),Cr.vadd(e.ri,Cr));let o=1/t;Rr.scale(o,n.ri),Cr.scale(o,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),Bs.normalize(),Bs.tangents(n.t,i.t)}getContacts(t,e,n,i,s,o,a){this.contactPointPool=s,this.frictionEquationPool=a,this.result=i,this.frictionResult=o;let l=mM,c=gM,h=fM,d=pM;for(let u=0,f=t.length;u!==f;u++){let p=t[u],x=e[u],m=null;p.material&&x.material&&(m=n.getContactMaterial(p.material,x.material)||null);let g=p.type&wt.KINEMATIC&&x.type&wt.STATIC||p.type&wt.STATIC&&x.type&wt.KINEMATIC||p.type&wt.KINEMATIC&&x.type&wt.KINEMATIC;for(let v=0;v<p.shapes.length;v++){p.quaternion.mult(p.shapeOrientations[v],l),p.quaternion.vmult(p.shapeOffsets[v],h),h.vadd(p.position,h);let b=p.shapes[v];for(let _=0;_<x.shapes.length;_++){x.quaternion.mult(x.shapeOrientations[_],c),x.quaternion.vmult(x.shapeOffsets[_],d),d.vadd(x.position,d);let N=x.shapes[_];if(!(b.collisionFilterMask&N.collisionFilterGroup&&N.collisionFilterMask&b.collisionFilterGroup)||h.distanceTo(d)>b.boundingSphereRadius+N.boundingSphereRadius)continue;let C=null;b.material&&N.material&&(C=n.getContactMaterial(b.material,N.material)||null),this.currentContactMaterial=C||m||n.defaultContactMaterial;let D=b.type|N.type,F=this[D];if(F){let A=!1;b.type<N.type?A=F.call(this,b,N,h,d,l,c,p,x,b,N,g):A=F.call(this,N,b,d,h,c,l,x,p,b,N,g),A&&g&&(n.shapeOverlapKeeper.set(b.id,N.id),n.bodyOverlapKeeper.set(p.id,x.id))}}}}}sphereSphere(t,e,n,i,s,o,a,l,c,h,d){if(d)return n.distanceSquared(i)<(t.radius+e.radius)**2;let u=this.createContactEquation(a,l,t,e,c,h);i.vsub(n,u.ni),u.ni.normalize(),u.ri.copy(u.ni),u.rj.copy(u.ni),u.ri.scale(t.radius,u.ri),u.rj.scale(-e.radius,u.rj),u.ri.vadd(n,u.ri),u.ri.vsub(a.position,u.ri),u.rj.vadd(i,u.rj),u.rj.vsub(l.position,u.rj),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}spherePlane(t,e,n,i,s,o,a,l,c,h,d){let u=this.createContactEquation(a,l,t,e,c,h);if(u.ni.set(0,0,1),o.vmult(u.ni,u.ni),u.ni.negate(u.ni),u.ni.normalize(),u.ni.scale(t.radius,u.ri),n.vsub(i,ol),u.ni.scale(u.ni.dot(ol),yp),ol.vsub(yp,u.rj),-ol.dot(u.ni)<=t.radius){if(d)return!0;let f=u.ri,p=u.rj;f.vadd(n,f),f.vsub(a.position,f),p.vadd(i,p),p.vsub(l.position,p),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}}boxBox(t,e,n,i,s,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,s,o,a,l,t,e,d)}sphereBox(t,e,n,i,s,o,a,l,c,h,d){let u=this.v3pool,f=VM;n.vsub(i,al),e.getSideNormals(f,o);let p=t.radius,x=!1,m=WM,g=qM,v=XM,b=null,_=0,N=0,C=0,D=null;for(let M=0,I=f.length;M!==I&&x===!1;M++){let E=OM;E.copy(f[M]);let z=E.length();E.normalize();let H=al.dot(E);if(H<z+p&&H>0){let V=kM,W=HM;V.copy(f[(M+1)%3]),W.copy(f[(M+2)%3]);let $=V.length(),q=W.length();V.normalize(),W.normalize();let j=al.dot(V),et=al.dot(W);if(j<$&&j>-$&&et<q&&et>-q){let nt=Math.abs(H-z-p);if((D===null||nt<D)&&(D=nt,N=j,C=et,b=z,m.copy(E),g.copy(V),v.copy(W),_++,d))return!0}}}if(_){x=!0;let M=this.createContactEquation(a,l,t,e,c,h);m.scale(-p,M.ri),M.ni.copy(m),M.ni.negate(M.ni),m.scale(b,m),g.scale(N,g),m.vadd(g,m),v.scale(C,v),m.vadd(v,M.rj),M.ri.vadd(n,M.ri),M.ri.vsub(a.position,M.ri),M.rj.vadd(i,M.rj),M.rj.vsub(l.position,M.rj),this.result.push(M),this.createFrictionEquationsFromContact(M,this.frictionResult)}let F=u.get(),A=GM;for(let M=0;M!==2&&!x;M++)for(let I=0;I!==2&&!x;I++)for(let E=0;E!==2&&!x;E++)if(F.set(0,0,0),M?F.vadd(f[0],F):F.vsub(f[0],F),I?F.vadd(f[1],F):F.vsub(f[1],F),E?F.vadd(f[2],F):F.vsub(f[2],F),i.vadd(F,A),A.vsub(n,A),A.lengthSquared()<p*p){if(d)return!0;x=!0;let z=this.createContactEquation(a,l,t,e,c,h);z.ri.copy(A),z.ri.normalize(),z.ni.copy(z.ri),z.ri.scale(p,z.ri),z.rj.copy(F),z.ri.vadd(n,z.ri),z.ri.vsub(a.position,z.ri),z.rj.vadd(i,z.rj),z.rj.vsub(l.position,z.rj),this.result.push(z),this.createFrictionEquationsFromContact(z,this.frictionResult)}u.release(F),F=null;let w=u.get(),y=u.get(),R=u.get(),S=u.get(),T=u.get(),P=f.length;for(let M=0;M!==P&&!x;M++)for(let I=0;I!==P&&!x;I++)if(M%3!==I%3){f[I].cross(f[M],w),w.normalize(),f[M].vadd(f[I],y),R.copy(n),R.vsub(y,R),R.vsub(i,R);let E=R.dot(w);w.scale(E,S);let z=0;for(;z===M%3||z===I%3;)z++;T.copy(n),T.vsub(S,T),T.vsub(y,T),T.vsub(i,T);let H=Math.abs(E),V=T.length();if(H<f[z].length()&&V<p){if(d)return!0;x=!0;let W=this.createContactEquation(a,l,t,e,c,h);y.vadd(S,W.rj),W.rj.copy(W.rj),T.negate(W.ni),W.ni.normalize(),W.ri.copy(W.rj),W.ri.vadd(i,W.ri),W.ri.vsub(n,W.ri),W.ri.normalize(),W.ri.scale(p,W.ri),W.ri.vadd(n,W.ri),W.ri.vsub(a.position,W.ri),W.rj.vadd(i,W.rj),W.rj.vsub(l.position,W.rj),this.result.push(W),this.createFrictionEquationsFromContact(W,this.frictionResult)}}u.release(w,y,R,S,T)}planeBox(t,e,n,i,s,o,a,l,c,h,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,s,o,a,l,t,e,d)}convexConvex(t,e,n,i,s,o,a,l,c,h,d,u,f){let p=ab;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,s,i,o,p,u,f)){let x=[],m=lb;t.clipAgainstHull(n,s,e,i,o,p,-100,100,x);let g=0;for(let v=0;v!==x.length;v++){if(d)return!0;let b=this.createContactEquation(a,l,t,e,c,h),_=b.ri,N=b.rj;p.negate(b.ni),x[v].normal.negate(m),m.scale(x[v].depth,m),x[v].point.vadd(m,_),N.copy(x[v].point),_.vsub(n,_),N.vsub(i,N),_.vadd(n,_),_.vsub(a.position,_),N.vadd(i,N),N.vsub(l.position,N),this.result.push(b),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(b,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}}sphereConvex(t,e,n,i,s,o,a,l,c,h,d){let u=this.v3pool;n.vsub(i,YM);let f=e.faceNormals,p=e.faces,x=e.vertices,m=t.radius,g=!1;for(let v=0;v!==x.length;v++){let b=x[v],_=JM;o.vmult(b,_),i.vadd(_,_);let N=jM;if(_.vsub(n,N),N.lengthSquared()<m*m){if(d)return!0;g=!0;let C=this.createContactEquation(a,l,t,e,c,h);C.ri.copy(N),C.ri.normalize(),C.ni.copy(C.ri),C.ri.scale(m,C.ri),_.vsub(i,C.rj),C.ri.vadd(n,C.ri),C.ri.vsub(a.position,C.ri),C.rj.vadd(i,C.rj),C.rj.vsub(l.position,C.rj),this.result.push(C),this.createFrictionEquationsFromContact(C,this.frictionResult);return}}for(let v=0,b=p.length;v!==b&&g===!1;v++){let _=f[v],N=p[v],C=KM;o.vmult(_,C);let D=QM;o.vmult(x[N[0]],D),D.vadd(i,D);let F=tb;C.scale(-m,F),n.vadd(F,F);let A=eb;F.vsub(D,A);let w=A.dot(C),y=nb;if(n.vsub(D,y),w<0&&y.dot(C)>0){let R=[];for(let S=0,T=N.length;S!==T;S++){let P=u.get();o.vmult(x[N[S]],P),i.vadd(P,P),R.push(P)}if(zM(R,C,n)){if(d)return!0;g=!0;let S=this.createContactEquation(a,l,t,e,c,h);C.scale(-m,S.ri),C.negate(S.ni);let T=u.get();C.scale(-w,T);let P=u.get();C.scale(-m,P),n.vsub(i,S.rj),S.rj.vadd(P,S.rj),S.rj.vadd(T,S.rj),S.rj.vadd(i,S.rj),S.rj.vsub(l.position,S.rj),S.ri.vadd(n,S.ri),S.ri.vsub(a.position,S.ri),u.release(T),u.release(P),this.result.push(S),this.createFrictionEquationsFromContact(S,this.frictionResult);for(let M=0,I=R.length;M!==I;M++)u.release(R[M]);return}else for(let S=0;S!==N.length;S++){let T=u.get(),P=u.get();o.vmult(x[N[(S+1)%N.length]],T),o.vmult(x[N[(S+2)%N.length]],P),i.vadd(T,T),i.vadd(P,P);let M=ZM;P.vsub(T,M);let I=$M;M.unit(I);let E=u.get(),z=u.get();n.vsub(T,z);let H=z.dot(I);I.scale(H,E),E.vadd(T,E);let V=u.get();if(E.vsub(n,V),H>0&&H*H<M.lengthSquared()&&V.lengthSquared()<m*m){if(d)return!0;let W=this.createContactEquation(a,l,t,e,c,h);E.vsub(i,W.rj),E.vsub(n,W.ni),W.ni.normalize(),W.ni.scale(m,W.ri),W.rj.vadd(i,W.rj),W.rj.vsub(l.position,W.rj),W.ri.vadd(n,W.ri),W.ri.vsub(a.position,W.ri),this.result.push(W),this.createFrictionEquationsFromContact(W,this.frictionResult);for(let $=0,q=R.length;$!==q;$++)u.release(R[$]);u.release(T),u.release(P),u.release(E),u.release(V),u.release(z);return}u.release(T),u.release(P),u.release(E),u.release(V),u.release(z)}for(let S=0,T=R.length;S!==T;S++)u.release(R[S])}}}planeConvex(t,e,n,i,s,o,a,l,c,h,d){let u=ib,f=sb;f.set(0,0,1),s.vmult(f,f);let p=0,x=rb;for(let m=0;m!==e.vertices.length;m++)if(u.copy(e.vertices[m]),o.vmult(u,u),i.vadd(u,u),u.vsub(n,x),f.dot(x)<=0){if(d)return!0;let v=this.createContactEquation(a,l,t,e,c,h),b=ob;f.scale(f.dot(x),b),u.vsub(b,b),b.vsub(n,v.ri),v.ni.copy(f),u.vsub(i,v.rj),v.ri.vadd(n,v.ri),v.ri.vsub(a.position,v.ri),v.rj.vadd(i,v.rj),v.rj.vsub(l.position,v.rj),this.result.push(v),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(v,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}boxConvex(t,e,n,i,s,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,d)}sphereHeightfield(t,e,n,i,s,o,a,l,c,h,d){let u=e.data,f=t.radius,p=e.elementSize,x=_b,m=vb;ve.pointToLocalFrame(i,o,n,m);let g=Math.floor((m.x-f)/p)-1,v=Math.ceil((m.x+f)/p)+1,b=Math.floor((m.y-f)/p)-1,_=Math.ceil((m.y+f)/p)+1;if(v<0||_<0||g>u.length||b>u[0].length)return;g<0&&(g=0),v<0&&(v=0),b<0&&(b=0),_<0&&(_=0),g>=u.length&&(g=u.length-1),v>=u.length&&(v=u.length-1),_>=u[0].length&&(_=u[0].length-1),b>=u[0].length&&(b=u[0].length-1);let N=[];e.getRectMinMax(g,b,v,_,N);let C=N[0],D=N[1];if(m.z-f>D||m.z+f<C)return;let F=this.result;for(let A=g;A<v;A++)for(let w=b;w<_;w++){let y=F.length,R=!1;if(e.getConvexTrianglePillar(A,w,!1),ve.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(R=this.sphereConvex(t,e.pillarConvex,n,x,s,o,a,l,t,e,d)),d&&R||(e.getConvexTrianglePillar(A,w,!0),ve.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(R=this.sphereConvex(t,e.pillarConvex,n,x,s,o,a,l,t,e,d)),d&&R))return!0;if(F.length-y>2)return}}boxHeightfield(t,e,n,i,s,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,d)}convexHeightfield(t,e,n,i,s,o,a,l,c,h,d){let u=e.data,f=e.elementSize,p=t.boundingSphereRadius,x=xb,m=yb,g=gb;ve.pointToLocalFrame(i,o,n,g);let v=Math.floor((g.x-p)/f)-1,b=Math.ceil((g.x+p)/f)+1,_=Math.floor((g.y-p)/f)-1,N=Math.ceil((g.y+p)/f)+1;if(b<0||N<0||v>u.length||_>u[0].length)return;v<0&&(v=0),b<0&&(b=0),_<0&&(_=0),N<0&&(N=0),v>=u.length&&(v=u.length-1),b>=u.length&&(b=u.length-1),N>=u[0].length&&(N=u[0].length-1),_>=u[0].length&&(_=u[0].length-1);let C=[];e.getRectMinMax(v,_,b,N,C);let D=C[0],F=C[1];if(!(g.z-p>F||g.z+p<D))for(let A=v;A<b;A++)for(let w=_;w<N;w++){let y=!1;if(e.getConvexTrianglePillar(A,w,!1),ve.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(y=this.convexConvex(t,e.pillarConvex,n,x,s,o,a,l,null,null,d,m,null)),d&&y||(e.getConvexTrianglePillar(A,w,!0),ve.pointToWorldFrame(i,o,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(y=this.convexConvex(t,e.pillarConvex,n,x,s,o,a,l,null,null,d,m,null)),d&&y))return!0}}sphereParticle(t,e,n,i,s,o,a,l,c,h,d){let u=db;if(u.set(0,0,1),i.vsub(n,u),u.lengthSquared()<=t.radius*t.radius){if(d)return!0;let p=this.createContactEquation(l,a,e,t,c,h);u.normalize(),p.rj.copy(u),p.rj.scale(t.radius,p.rj),p.ni.copy(u),p.ni.negate(p.ni),p.ri.set(0,0,0),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}}planeParticle(t,e,n,i,s,o,a,l,c,h,d){let u=cb;u.set(0,0,1),a.quaternion.vmult(u,u);let f=hb;if(i.vsub(a.position,f),u.dot(f)<=0){if(d)return!0;let x=this.createContactEquation(l,a,e,t,c,h);x.ni.copy(u),x.ni.negate(x.ni),x.ri.set(0,0,0);let m=ub;u.scale(u.dot(i),m),i.vsub(m,m),x.rj.copy(m),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}}boxParticle(t,e,n,i,s,o,a,l,c,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,d)}convexParticle(t,e,n,i,s,o,a,l,c,h,d){let u=-1,f=pb,p=mb,x=null,m=fb;if(m.copy(i),m.vsub(n,m),s.conjugate(vp),vp.vmult(m,m),t.pointIsInside(m)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,s),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(s);for(let g=0,v=t.faces.length;g!==v;g++){let b=[t.worldVertices[t.faces[g][0]]],_=t.worldFaceNormals[g];i.vsub(b[0],_p);let N=-_.dot(_p);if(x===null||Math.abs(N)<Math.abs(x)){if(d)return!0;x=N,u=g,f.copy(_)}}if(u!==-1){let g=this.createContactEquation(l,a,e,t,c,h);f.scale(x,p),p.vadd(i,p),p.vsub(n,p),g.rj.copy(p),f.negate(g.ni),g.ri.set(0,0,0);let v=g.ri,b=g.rj;v.vadd(i,v),v.vsub(l.position,v),b.vadd(n,b),b.vsub(a.position,b),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,s,o,a,l,c,h,d){return this.convexHeightfield(e,t,i,n,o,s,l,a,c,h,d)}particleCylinder(t,e,n,i,s,o,a,l,c,h,d){return this.convexParticle(e,t,i,n,o,s,l,a,c,h,d)}sphereTrimesh(t,e,n,i,s,o,a,l,c,h,d){let u=EM,f=SM,p=TM,x=AM,m=RM,g=CM,v=LM,b=wM,_=MM,N=BM;ve.pointToLocalFrame(i,o,n,m);let C=t.radius;v.lowerBound.set(m.x-C,m.y-C,m.z-C),v.upperBound.set(m.x+C,m.y+C,m.z+C),e.getTrianglesInAABB(v,N);let D=bM,F=t.radius*t.radius;for(let S=0;S<N.length;S++)for(let T=0;T<3;T++)if(e.getVertex(e.indices[N[S]*3+T],D),D.vsub(m,_),_.lengthSquared()<=F){if(b.copy(D),ve.pointToWorldFrame(i,o,b,D),D.vsub(n,_),d)return!0;let P=this.createContactEquation(a,l,t,e,c,h);P.ni.copy(_),P.ni.normalize(),P.ri.copy(P.ni),P.ri.scale(t.radius,P.ri),P.ri.vadd(n,P.ri),P.ri.vsub(a.position,P.ri),P.rj.copy(D),P.rj.vsub(l.position,P.rj),this.result.push(P),this.createFrictionEquationsFromContact(P,this.frictionResult)}for(let S=0;S<N.length;S++)for(let T=0;T<3;T++){e.getVertex(e.indices[N[S]*3+T],u),e.getVertex(e.indices[N[S]*3+(T+1)%3],f),f.vsub(u,p),m.vsub(f,g);let P=g.dot(p);m.vsub(u,g);let M=g.dot(p);if(M>0&&P<0&&(m.vsub(u,g),x.copy(p),x.normalize(),M=g.dot(x),x.scale(M,g),g.vadd(u,g),g.distanceTo(m)<t.radius)){if(d)return!0;let E=this.createContactEquation(a,l,t,e,c,h);g.vsub(m,E.ni),E.ni.normalize(),E.ni.scale(t.radius,E.ri),E.ri.vadd(n,E.ri),E.ri.vsub(a.position,E.ri),ve.pointToWorldFrame(i,o,g,g),g.vsub(l.position,E.rj),ve.vectorToWorldFrame(o,E.ni,E.ni),ve.vectorToWorldFrame(o,E.ri,E.ri),this.result.push(E),this.createFrictionEquationsFromContact(E,this.frictionResult)}}let A=IM,w=PM,y=NM,R=_M;for(let S=0,T=N.length;S!==T;S++){e.getTriangleVertices(N[S],A,w,y),e.getNormal(N[S],R),m.vsub(A,g);let P=g.dot(R);if(R.scale(P,g),m.vsub(g,g),P=g.distanceTo(m),Vn.pointInTriangle(g,A,w,y)&&P<t.radius){if(d)return!0;let M=this.createContactEquation(a,l,t,e,c,h);g.vsub(m,M.ni),M.ni.normalize(),M.ni.scale(t.radius,M.ri),M.ri.vadd(n,M.ri),M.ri.vsub(a.position,M.ri),ve.pointToWorldFrame(i,o,g,g),g.vsub(l.position,M.rj),ve.vectorToWorldFrame(o,M.ni,M.ni),ve.vectorToWorldFrame(o,M.ri,M.ri),this.result.push(M),this.createFrictionEquationsFromContact(M,this.frictionResult)}}N.length=0}planeTrimesh(t,e,n,i,s,o,a,l,c,h,d){let u=new L,f=xM;f.set(0,0,1),s.vmult(f,f);for(let p=0;p<e.vertices.length/3;p++){e.getVertex(p,u);let x=new L;x.copy(u),ve.pointToWorldFrame(i,o,x,u);let m=yM;if(u.vsub(n,m),f.dot(m)<=0){if(d)return!0;let v=this.createContactEquation(a,l,t,e,c,h);v.ni.copy(f);let b=vM;f.scale(m.dot(f),b),u.vsub(b,b),v.ri.copy(b),v.ri.vsub(a.position,v.ri),v.rj.copy(u),v.rj.vsub(l.position,v.rj),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}}},Bs=new L,Rr=new L,Cr=new L,fM=new L,pM=new L,mM=new Re,gM=new Re,xM=new L,yM=new L,vM=new L,_M=new L,MM=new L;new L;var bM=new L,wM=new L,EM=new L,SM=new L,TM=new L,AM=new L,RM=new L,CM=new L,IM=new L,PM=new L,NM=new L,LM=new Fn,BM=[],ol=new L,yp=new L,DM=new L,FM=new L,UM=new L;function zM(r,t,e){let n=null,i=r.length;for(let s=0;s!==i;s++){let o=r[s],a=DM;r[(s+1)%i].vsub(o,a);let l=FM;a.cross(t,l);let c=UM;e.vsub(o,c);let h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var al=new L,OM=new L,kM=new L,HM=new L,VM=[new L,new L,new L,new L,new L,new L],GM=new L,WM=new L,qM=new L,XM=new L,YM=new L,ZM=new L,$M=new L,jM=new L,JM=new L,KM=new L,QM=new L,tb=new L,eb=new L,nb=new L;new L;new L;var ib=new L,sb=new L,rb=new L,ob=new L,ab=new L,lb=new L,cb=new L,hb=new L,ub=new L,db=new L,vp=new Re,fb=new L;new L;var pb=new L,_p=new L,mb=new L,gb=new L,xb=new L,yb=[0],vb=new L,_b=new L,yl=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let n=e;e=t,t=n}return t<<16|e}set(t,e){let n=this.getKey(t,e),i=this.current,s=0;for(;n>i[s];)s++;if(n!==i[s]){for(let o=i.length-1;o>=s;o--)i[o+1]=i[o];i[s]=n}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let n=this.current,i=this.previous,s=n.length,o=i.length,a=0;for(let l=0;l<s;l++){let c=!1,h=n[l];for(;h>i[a];)a++;c=h===i[a],c||Mp(t,h)}a=0;for(let l=0;l<o;l++){let c=!1,h=i[l];for(;h>n[a];)a++;c=n[a]===h,c||Mp(e,h)}}};function Mp(r,t){r.push((t&4294901760)>>16,t&65535)}var vu=(r,t)=>r<t?`${r}-${t}`:`${t}-${r}`,Ru=class{constructor(){this.data={keys:[]}}get(t,e){let n=vu(t,e);return this.data[n]}set(t,e,n){let i=vu(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){let n=vu(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let n=e.pop();delete t[n]}}},vl=class extends cl{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new L,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new L,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new Mu,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new Eu,this.constraints=[],this.narrowphase=new Au(this),this.collisionMatrix=new ll,this.collisionMatrixPrevious=new ll,this.bodyOverlapKeeper=new yl,this.shapeOverlapKeeper=new yl,this.contactmaterials=[],this.contactMaterialTable=new Ru,this.defaultMaterial=new ii("default"),this.defaultContactMaterial=new Nr(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof Pr?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=Vn.ALL,n.from=t,n.to=e,n.callback=i,_u.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=Vn.ANY,n.from=t,n.to=e,n.result=i,_u.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=Vn.CLOSEST,n.from=t,n.to=e,n.result=i,_u.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof wt&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let s=0;s!==n.length;s++)n[s].index=s;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let n=0;n<e.length;n++){let i=e[n].shapes;for(let s=0;s<i.length;s++){let o=i[s];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let n=nn.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let i=nn.now(),s=0;for(;this.accumulator>=t&&s<n&&(this.internalStep(t),this.accumulator-=t,s++,!(nn.now()-i>t*1e3)););this.accumulator=this.accumulator%t;let o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,n=Sb,i=Tb,s=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,d=wt.DYNAMIC,u=-1/0,f=this.constraints,p=Eb;l.length();let x=l.x,m=l.y,g=l.z,v=0;for(c&&(u=nn.now()),v=0;v!==s;v++){let S=o[v];if(S.type===d){let T=S.force,P=S.mass;T.x+=P*x,T.y+=P*m,T.z+=P*g}}for(let S=0,T=this.subsystems.length;S!==T;S++)this.subsystems[S].update();c&&(u=nn.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),c&&(h.broadphase=nn.now()-u);let b=f.length;for(v=0;v!==b;v++){let S=f[v];if(!S.collideConnected)for(let T=n.length-1;T>=0;T-=1)(S.bodyA===n[T]&&S.bodyB===i[T]||S.bodyB===n[T]&&S.bodyA===i[T])&&(n.splice(T,1),i.splice(T,1))}this.collisionMatrixTick(),c&&(u=nn.now());let _=wb,N=e.length;for(v=0;v!==N;v++)_.push(e[v]);e.length=0;let C=this.frictionEquations.length;for(v=0;v!==C;v++)p.push(this.frictionEquations[v]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,_,this.frictionEquations,p),c&&(h.narrowphase=nn.now()-u),c&&(u=nn.now()),v=0;v<this.frictionEquations.length;v++)a.addEquation(this.frictionEquations[v]);let D=e.length;for(let S=0;S!==D;S++){let T=e[S],P=T.bi,M=T.bj,I=T.si,E=T.sj,z;if(P.material&&M.material?z=this.getContactMaterial(P.material,M.material)||this.defaultContactMaterial:z=this.defaultContactMaterial,z.friction,P.material&&M.material&&(P.material.friction>=0&&M.material.friction>=0&&P.material.friction*M.material.friction,P.material.restitution>=0&&M.material.restitution>=0&&(T.restitution=P.material.restitution*M.material.restitution)),a.addEquation(T),P.allowSleep&&P.type===wt.DYNAMIC&&P.sleepState===wt.SLEEPING&&M.sleepState===wt.AWAKE&&M.type!==wt.STATIC){let H=M.velocity.lengthSquared()+M.angularVelocity.lengthSquared(),V=M.sleepSpeedLimit**2;H>=V*2&&(P.wakeUpAfterNarrowphase=!0)}if(M.allowSleep&&M.type===wt.DYNAMIC&&M.sleepState===wt.SLEEPING&&P.sleepState===wt.AWAKE&&P.type!==wt.STATIC){let H=P.velocity.lengthSquared()+P.angularVelocity.lengthSquared(),V=P.sleepSpeedLimit**2;H>=V*2&&(M.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(P,M,!0),this.collisionMatrixPrevious.get(P,M)||(wo.body=M,wo.contact=T,P.dispatchEvent(wo),wo.body=P,M.dispatchEvent(wo)),this.bodyOverlapKeeper.set(P.id,M.id),this.shapeOverlapKeeper.set(I.id,E.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=nn.now()-u,u=nn.now()),v=0;v!==s;v++){let S=o[v];S.wakeUpAfterNarrowphase&&(S.wakeUp(),S.wakeUpAfterNarrowphase=!1)}for(b=f.length,v=0;v!==b;v++){let S=f[v];S.update();for(let T=0,P=S.equations.length;T!==P;T++){let M=S.equations[T];a.addEquation(M)}}a.solve(t,this),c&&(h.solve=nn.now()-u),a.removeAllEquations();let F=Math.pow;for(v=0;v!==s;v++){let S=o[v];if(S.type&d){let T=F(1-S.linearDamping,t),P=S.velocity;P.scale(T,P);let M=S.angularVelocity;if(M){let I=F(1-S.angularDamping,t);M.scale(I,M)}}}this.dispatchEvent(bb),c&&(u=nn.now());let w=this.stepnumber%(this.quatNormalizeSkip+1)===0,y=this.quatNormalizeFast;for(v=0;v!==s;v++)o[v].integrate(t,w,y);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=nn.now()-u),this.stepnumber+=1,this.dispatchEvent(Mb);let R=!0;if(this.allowSleep)for(R=!1,v=0;v!==s;v++){let S=o[v];S.sleepTick(this.time),S.sleepState!==wt.SLEEPING&&(R=!0)}this.hasActiveBodies=R}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(Ni,Li),t){for(let s=0,o=Ni.length;s<o;s+=2)Eo.bodyA=this.getBodyById(Ni[s]),Eo.bodyB=this.getBodyById(Ni[s+1]),this.dispatchEvent(Eo);Eo.bodyA=Eo.bodyB=null}if(e){for(let s=0,o=Li.length;s<o;s+=2)So.bodyA=this.getBodyById(Li[s]),So.bodyB=this.getBodyById(Li[s+1]),this.dispatchEvent(So);So.bodyA=So.bodyB=null}Ni.length=Li.length=0;let n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(Ni,Li),n){for(let s=0,o=Ni.length;s<o;s+=2){let a=this.getShapeById(Ni[s]),l=this.getShapeById(Ni[s+1]);Bi.shapeA=a,Bi.shapeB=l,a&&(Bi.bodyA=a.body),l&&(Bi.bodyB=l.body),this.dispatchEvent(Bi)}Bi.bodyA=Bi.bodyB=Bi.shapeA=Bi.shapeB=null}if(i){for(let s=0,o=Li.length;s<o;s+=2){let a=this.getShapeById(Li[s]),l=this.getShapeById(Li[s+1]);Di.shapeA=a,Di.shapeB=l,a&&(Di.bodyA=a.body),l&&(Di.bodyB=l.body),this.dispatchEvent(Di)}Di.bodyA=Di.bodyB=Di.shapeA=Di.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let n=0;n!==e;n++){let i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}};new Fn;var _u=new Vn,nn=globalThis.performance||{};if(!nn.now){let r=Date.now();nn.timing&&nn.timing.navigationStart&&(r=nn.timing.navigationStart),nn.now=()=>Date.now()-r}new L;var Mb={type:"postStep"},bb={type:"preStep"},wo={type:wt.COLLIDE_EVENT_NAME,body:null,contact:null},wb=[],Eb=[],Sb=[],Tb=[],Ni=[],Li=[],Eo={type:"beginContact",bodyA:null,bodyB:null},So={type:"endContact",bodyA:null,bodyB:null},Bi={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Di={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var To=new k;function Gn(r,t,e,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;To.copy(t),To[n]=0,To.normalize();let c=.5*o/(o+a),h=1-To.angleTo(r)/l;return Math.sign(To[e])===1?h*c:a/(o+a)+c+c*(1-h)}var ks=class extends Wt{constructor(t=1,e=1,n=1,i=2,s=.1){if(i=i*2+1,s=Math.min(t/2,e/2,n/2,s),super(1,1,1,i,i,i),i===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new k,l=new k,c=new k(t,e,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,f=h.length/6,p=new k,x=.5/i;for(let m=0,g=0;m<h.length;m+=3,g+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*s,h[m+1]=c.y*Math.sign(a.y)+l.y*s,h[m+2]=c.z*Math.sign(a.z)+l.z*s,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/f)){case 0:p.set(1,0,0),u[g+0]=Gn(p,l,"z","y",s,n),u[g+1]=1-Gn(p,l,"y","z",s,e);break;case 1:p.set(-1,0,0),u[g+0]=1-Gn(p,l,"z","y",s,n),u[g+1]=1-Gn(p,l,"y","z",s,e);break;case 2:p.set(0,1,0),u[g+0]=1-Gn(p,l,"x","z",s,t),u[g+1]=Gn(p,l,"z","x",s,n);break;case 3:p.set(0,-1,0),u[g+0]=1-Gn(p,l,"x","z",s,t),u[g+1]=1-Gn(p,l,"z","x",s,n);break;case 4:p.set(0,0,1),u[g+0]=1-Gn(p,l,"x","y",s,t),u[g+1]=1-Gn(p,l,"y","x",s,e);break;case 5:p.set(0,0,-1),u[g+0]=Gn(p,l,"x","y",s,t),u[g+1]=1-Gn(p,l,"y","x",s,e);break}}};function Wn(r,t=!1){let e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new be,c=0;for(let h=0;h<r.length;++h){let d=r[h],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,d=[];for(let u=0;u<r.length;++u){let f=r[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=r[u].attributes.position.count}l.setIndex(d)}for(let h in s){let d=Ip(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][u]);let p=Ip(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Ip(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new Ne(o,e,n),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let x=h.getComponent(u,p);a.setComponent(u+d,p,x)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}var _l={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Un=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ab=new wr(-1,1,1,-1,0,1),Nu=class extends be{constructor(){super(),this.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new oe([0,2,0,0,2,0],2))}},Rb=new Nu,ns=class{constructor(t){this._mesh=new At(Rb,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Ab)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Hs=class extends Un{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Te?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ui.clone(t.uniforms),this.material=new Te({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ns(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ao=class extends Un{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}},Ml=class extends Un{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var bl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new lt);this._width=n.width,this._height=n.height,e=new hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Dn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Hs(_l),this.copyPass.material.blending=li,this.clock=new Ka}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ao!==void 0&&(o instanceof Ao?n=!0:o instanceof Ml&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new lt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var wl=class extends Un{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ht}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}};var Pp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ht(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Br=class r extends Un{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new lt(t.x,t.y):new lt(256,256),this.clearColor=new ht(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new hn(s,o,{type:Dn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let u=new hn(s,o,{type:Dn});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new hn(s,o,{type:Dn});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}let a=Pp;this.highPassUniforms=ui.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Te({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new lt(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=_l;this.copyUniforms=ui.clone(h.uniforms),this.blendMaterial=new Te({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ze,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ht,this.oldClearAlpha=1,this.basic=new fe,this.fsQuad=new ns(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new lt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Te({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new lt(.5,.5)},direction:{value:new lt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Te({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Br.BlurDirectionX=new lt(1,0);Br.BlurDirectionY=new lt(0,1);var Np={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var El=class extends Un{constructor(){super();let t=Np;this.uniforms=ui.clone(t.uniforms),this.material=new Za({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ns(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},he.getTransfer(this._outputColorSpace)===ye&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Qh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===tu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===eu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===_o?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===nu?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===iu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var mt=(r,t,e,n,i,s="wood",o=1)=>({t:"box",p:[(r+e)/2,i-o/2,(t+n)/2],s:[Math.abs(e-r),o,Math.abs(n-t)],m:s,floor:!0}),ot=(r,t,e,n,i)=>({t:"box",p:[(r+e)/2,i+.3,(t+n)/2],s:[Math.abs(e-r)||.26,.6,Math.abs(n-t)||.26],m:"brass",rail:!0}),Sl=(r,t,e,n,i,s,o,a="wood")=>({t:"ramp",a:[r,e,t],b:[n,s,i],w:o,m:a}),Lu=(r,t,e,n,i="wood")=>({t:"disc",p:[r,n,t],r:e,m:i}),Yt=(r,t,e)=>({t:"screw",p:[r,t,e]}),dt=(r,t,e)=>({t:"lamp",p:[r,t,e]}),Le=(r,t,e,n,i,s=1,o="stone")=>({t:"box",p:[(r+e)/2,i+s/2,(t+n)/2],s:[Math.abs(e-r)||.4,s,Math.abs(n-t)||.4],m:o,wall:!0}),qe=(r,t,e,n,i,s=[])=>{let o=[],a=(h,d,u)=>{let f=s.filter(x=>x[0]===h).map(x=>[Math.min(x[1],x[2]),Math.max(x[1],x[2])]).sort((x,m)=>x[0]-m[0]),p=d;for(let[x,m]of f)x>p&&o.push([p,x]),p=Math.max(p,m);return p<u&&o.push([p,u]),o.splice(0).map(([x,m])=>h==="s"?ot(x,t,m,t,i):h==="n"?ot(x,n,m,n,i):h==="w"?ot(r,x,r,m,i):ot(e,x,e,m,i))},[l,c]=[Math.min(t,n),Math.max(t,n)];return[...a("s",r,e),...a("n",r,e),...a("w",l,c),...a("e",l,c)]},Lp=(r,t,e,n,i,s=1.3)=>{let o=(r+e)/2,a=(t+n)/2,l=s/2,c=i-1;return[mt(r,t,e,a+l,c),mt(r,a-l,e,n,c),mt(r,a+l,o-l,a-l,c),mt(o+l,a+l,e,a-l,c)]},is=[{no:"\u4E00",name:"\u306F\u3058\u307E\u308A\u306E\u76E4",theme:"workshop",par:20,hint:"\u50BE\u3051\u3066\u7389\u3092\u8EE2\u304C\u305D\u3046\u3002\u30CD\u30B83\u672C\u3092\u62FE\u3063\u3066\u3001\u5149\u308B\u53F0\u3078",els:[{t:"start",p:[0,0,0]},mt(-3,2,3,-10,0),mt(3,-10,9,-5,0),ot(-3,2,-3,-10,0),ot(-3,2,3,2,0),ot(3,2,3,-5,0),ot(-3,-10,9,-10,0),ot(3,-5,9,-5,0),Sl(9,-7.5,0,17,-7.5,-2.5,5),mt(17,-10.5,25,-2.5,-2.5),ot(25,-10.5,25,-2.5,-2.5),Yt(0,0,-5),Yt(7,0,-7.5),Yt(19,-2.5,-4),{t:"goal",p:[22,-2.5,-6.5]},dt(-3,0,2),dt(9,0,-10),dt(25,-2.5,-10.5),dt(3,0,2)]},{no:"\u4E8C",name:"\u7D30\u9053\u3068\u30B8\u30E3\u30F3\u30D7\u53F0",theme:"workshop",par:30,hint:"\u7D30\u3044\u9053\u306F\u614E\u91CD\u306B\u3002\u30B8\u30E3\u30F3\u30D7\u53F0\u3067\u8C37\u3092\u98DB\u3073\u8D8A\u3048\u308D",els:[{t:"start",p:[0,0,0]},mt(-2.5,2,2.5,-4,0),ot(-2.5,2,2.5,2,0),ot(-2.5,2,-2.5,-4,0),ot(2.5,2,2.5,-4,0),mt(-.7,-4,.7,-16,0),mt(-3,-16,3,-22,0),ot(-3,-16,-3,-22,0),ot(3,-16,3,-22,0),{t:"check",p:[-2,0,-17.5]},{t:"jump",p:[0,0,-20.5],dir:[0,-1],vh:13,vy:8},mt(-3,-27.5,3,-36,-1),ot(-3,-36,3,-36,-1),ot(3,-27.5,3,-36,-1),{t:"check",p:[2,-1,-31]},mt(-12,-34,-3,-36,-1),mt(-12.3,-36,-9.7,-44,-1),mt(-15,-44,-7,-50,-1),ot(-15,-50,-7,-50,-1),ot(-15,-44,-15,-50,-1),Yt(0,0,-10),Yt(0,1.7,-24),Yt(-11,-1,-40),{t:"goal",p:[-11,-1,-47.5]},dt(-2.5,0,2),dt(2.5,0,2),dt(-3,0,-22),dt(3,0,-22),dt(-15,-1,-50),dt(-7,-1,-50)]},{no:"\u4E09",name:"\u30B7\u30FC\u30BD\u30FC",theme:"workshop",par:35,hint:"\u30B7\u30FC\u30BD\u30FC\u306F\u771F\u3093\u4E2D\u3092\u8D8A\u3048\u305F\u3089\u50BE\u304F\u3002\u7126\u3089\u3093\u3068\u4E57\u308A\u3053\u306A\u305B",els:[{t:"start",p:[0,0,-2]},mt(-3,1,3,-7.5,0),ot(-3,1,3,1,0),ot(-3,1,-3,-7.5,0),ot(3,1,3,-7.5,0),{t:"seesaw",p:[0,0,-13],len:11,w:2.4,axis:"x"},mt(-3,-18.5,2.5,-24,0),ot(-3,-18.5,-3,-24,0),ot(-3,-24,2.5,-24,0),{t:"check",p:[-1.5,0,-21]},{t:"seesaw",p:[8.5,0,-21],len:12,w:2.4,axis:"z"},mt(14.5,-24,22,-17,0),ot(22,-24,22,-17,0),ot(14.5,-24,22,-24,0),ot(14.5,-17,22,-17,0),Yt(0,1.05,-13),Yt(2,0,-23),Yt(12,1,-21),{t:"goal",p:[19,0,-20.5]},dt(-3,0,1),dt(3,0,1),dt(-3,0,-24),dt(22,0,-24),dt(22,0,-17)]},{no:"\u56DB",name:"\u632F\u308A\u5B50\u56DE\u5ECA",theme:"clock",par:35,hint:"\u632F\u308A\u5B50\u306E\u62CD\u5B50\u3092\u8AAD\u3093\u3067\u3001\u3059\u304D\u9593\u3092\u629C\u3051\u308D",els:[{t:"start",p:[0,0,-1]},mt(-3,2,3,-6,0),ot(-3,2,3,2,0),ot(-3,2,-3,-6,0),ot(3,2,3,-6,0),mt(-1.1,-6,1.1,-14,0),{t:"pendulum",p:[0,6.9,-10],len:6,r:.75,axis:"z",amp:.9,phase:0},mt(-2.5,-14,2.5,-19,0),{t:"check",p:[-1.5,0,-16.5]},mt(-1,-19,1,-32,0),{t:"pendulum",p:[0,6.9,-23],len:6,r:.75,axis:"z",amp:.9,phase:1.6},{t:"pendulum",p:[0,6.9,-28],len:6,r:.75,axis:"z",amp:.9,phase:3.1},mt(-3,-32,3,-38,0),ot(-3,-38,3,-38,0),ot(-3,-32,-3,-38,0),ot(3,-32,3,-38,0),Yt(0,0,-7.5),Yt(2,0,-18),Yt(0,0,-25.5),{t:"goal",p:[0,0,-35.5]},dt(-3,0,2),dt(3,0,2),dt(-2.5,0,-14),dt(2.5,0,-19),dt(-3,0,-38),dt(3,0,-38)]},{no:"\u4E94",name:"\u30C9\u30DF\u30CE\u3068\u5927\u6249",theme:"furnace",par:30,hint:"\u30C9\u30DF\u30CE\u3092\u5012\u3057\u3066\u3001\u5927\u6249\u3092\u6A4B\u306B\u5909\u3048\u308D",els:[{t:"start",p:[0,0,0]},mt(-2.5,2,2.5,-15.7,0),ot(-2.5,2,2.5,2,0),ot(-2.5,2,-2.5,-15.7,0),ot(2.5,2,2.5,-15.7,0),{t:"dominoes",p:[1.45,0,-7.5],n:7,step:1.15,dir:[0,-1],size:[1.6,2,.3]},ot(.45,-6.2,.45,-15.2,0),{t:"bridge",p:[-.4,0,-16],len:8,w:3.6,dir:"-z"},{t:"box",p:[-.4,-.6,-23.5],s:[4,.6,1],m:"brass"},mt(-3,-24,3,-31,0),ot(-3,-24,-3,-31,0),mt(3,-26,13,-31,0),ot(-3,-31,13,-31,0),ot(13,-26,13,-31,0),ot(3,-26,13,-26,0),{t:"check",p:[-1.5,0,-27]},{t:"bumper",p:[6,0,-27.3],r:.6},{t:"bumper",p:[8.4,0,-29.7],r:.6},Yt(-1.8,0,-4),Yt(-.4,.6,-19.5),Yt(7.2,0,-28.5),{t:"goal",p:[11,0,-28.5]},dt(-2.5,0,2),dt(2.5,0,2),dt(-2.5,0,-16),dt(2.5,0,-16),dt(13,0,-31)]},{no:"\u516D",name:"\u98A8\u8ECA\u306E\u5E83\u5834",theme:"neon",par:45,hint:"\u56DE\u308B\u8155\u306B\u5F3E\u304B\u308C\u305F\u3089\u771F\u3063\u9006\u3055\u307E\u3002\u3059\u304D\u9593\u3092\u898B\u6975\u3081\u308D",els:[{t:"start",p:[0,0,1]},mt(-2.5,3,2.5,-6,0),ot(-2.5,3,2.5,3,0),ot(-2.5,3,-2.5,-5.5,0),ot(2.5,3,2.5,-5.5,0),Lu(0,-14.5,9.2,0),{t:"spinner",p:[0,0,-14.5],arms:2,len:15,w:.6,h:.8,omega:.9},{t:"bumper",p:[6,0,-8.5],r:.5},{t:"bumper",p:[-6,0,-8.5],r:.5},{t:"bumper",p:[6,0,-20.5],r:.5},{t:"bumper",p:[-6,0,-20.5],r:.5},mt(-1,-23.4,1,-29.2,0),{t:"check",p:[0,0,-25.5]},Lu(0,-35,6.2,0),{t:"spinner",p:[0,0,-35],arms:1,len:11.4,w:.6,h:.8,omega:-1.7},mt(-3,-41,3,-47,0),ot(-3,-47,3,-47,0),ot(-3,-41,-3,-47,0),ot(3,-41,3,-47,0),Yt(7.9,0,-14.5),Yt(0,0,-27.5),Yt(-4.5,0,-35),{t:"goal",p:[0,0,-44.5]},dt(-2.5,0,3),dt(2.5,0,3),dt(-3,0,-47),dt(3,0,-47)]},{no:"\u4E03",name:"\u6607\u964D\u6A5F\u3068\u30B9\u30A4\u30C3\u30C1",theme:"clock",par:50,hint:"\u30B9\u30A4\u30C3\u30C1\u3067\u9580\u304C\u958B\u304F\u3002\u52D5\u304F\u5E8A\u3068\u6607\u964D\u6A5F\u3092\u4E57\u308A\u7D99\u3052",els:[{t:"start",p:[0,0,-2]},mt(-3,1,3,-8,0),ot(-3,1,3,1,0),ot(-3,1,-3,-8,0),ot(3,1,3,-2,0),mt(3,-2,9,-8,0),ot(3,-2,9,-2,0),ot(9,-2,9,-8,0),ot(3,-8,9,-8,0),ot(-3,-8,-2,-8,0),ot(2,-8,3,-8,0),{t:"button",p:[6.5,0,-5],id:"g1"},{t:"gate",p:[0,0,-8.2],s:[4,1.6,.3],id:"g1"},mt(-2,-8,2,-12,0),ot(-2,-8,-2,-12,0),ot(2,-8,2,-12,0),{t:"mover",s:[3.6,.6,3.6],a:[0,-.3,-14],b:[0,-.3,-22],travel:3.5,wait:1.4},mt(-3,-24,3,-26,0),ot(-3,-24,-3,-26,0),ot(3,-24,3,-26,0),{t:"check",p:[-1.8,0,-25]},{t:"mover",s:[4,.6,4],a:[0,-.3,-28],b:[0,3.7,-28],travel:2.4,wait:1.8,lift:!0},{t:"box",p:[0,1.5,-34],s:[6,5,8],m:"wood",floor:!0},ot(-3,-30,-3,-38,4),ot(3,-30,3,-38,4),ot(-3,-38,3,-38,4),Yt(7.5,0,-3),Yt(0,.45,-18),Yt(2.2,4,-37),{t:"goal",p:[0,4,-35]},dt(-3,0,1),dt(9,0,-2),dt(-2,0,-12),dt(-3,4,-38),dt(3,4,-38)]},{no:"\u516B",name:"\u6642\u8A08\u5854\u306E\u3066\u3063\u307A\u3093",theme:"clock",par:75,hint:"\u6642\u8A08\u5854\u306E\u7DCF\u4ED5\u4E0A\u3052\u3002\u56DE\u308B\u8155\u3001\u632F\u308A\u5B50\u3001\u30B8\u30E3\u30F3\u30D7\u3001\u30B7\u30FC\u30BD\u30FC\u3084",els:[{t:"start",p:[0,6,1]},mt(-3,3,3,-6,6),ot(-3,3,3,3,6),ot(-3,3,-3,-6,6),ot(3,3,3,-6,6),Sl(0,-6,6,0,-14,3,3.4),Lu(0,-20,6.2,3),{t:"spinner",p:[0,3,-20],arms:1,len:11.4,w:.6,h:.8,omega:1},mt(-1,-26,1,-39,3),{t:"check",p:[0,3,-27]},{t:"pendulum",p:[0,9.9,-30],len:6,r:.75,axis:"z",amp:.9,phase:0},{t:"pendulum",p:[0,9.9,-35],len:6,r:.75,axis:"z",amp:.9,phase:1.7},mt(-3,-39,3,-43,3),ot(-3,-39,-3,-43,3),ot(3,-39,3,-43,3),{t:"check",p:[-2,3,-40]},{t:"jump",p:[0,3,-41.8],dir:[0,-1],vh:13,vy:8},mt(-3,-48,2.5,-56,1),ot(-3,-56,2.5,-56,1),ot(-3,-48,-3,-56,1),{t:"check",p:[-1.5,1,-53]},{t:"seesaw",p:[8.5,1,-52],len:12,w:2.4,axis:"z"},mt(14.5,-56,22,-48,1),ot(22,-56,22,-48,1),ot(14.5,-56,22,-56,1),ot(14.5,-48,22,-48,1),Yt(3.6,3,-20),Yt(0,3,-32.5),Yt(0,4.7,-45.5),{t:"goal",p:[19,1,-52]},dt(-3,6,3),dt(3,6,3),dt(-3,3,-43),dt(3,3,-43),dt(22,1,-56),dt(22,1,-48)]}],xn={};xn.box={name:"\u91CD\u3044\u6728\u7BB1",theme:"workshop",par:40,hint:"\u7BB1\u306F\u50BE\u3051\u305F\u65B9\u3078\u6ED1\u308B\u3002\u7A74\u306B\u306F\u3081\u308C\u3070\u6A4B\u306B\u306A\u308B",els:[{t:"start",p:[0,0,0]},mt(-3,2,3,-6,0),...qe(-3,2,3,-6,0,[["n",-1.25,1.25]]),mt(-1.25,-6,1.25,-9,0),ot(-1.25,-6,-1.25,-9,0),ot(1.25,-6,1.25,-9,0),mt(-7.5,-9,-1.25,-11.5,0),ot(-7.5,-9,-1.25,-9,0),ot(-7.5,-11.5,-1.25,-11.5,0),ot(-7.5,-9,-7.5,-11.5,0),...Lp(-1.25,-9,1.25,-11.5,0),{t:"box",p:[1.4,-.2,-10.25],s:[.3,1.6,2.5],m:"brass"},{t:"block",p:[-5,0,-10.25],s:[2.4,1,2.1],axis:"x"},mt(-1.25,-11.5,1.25,-18,0),ot(-1.25,-11.5,-1.25,-18,0),ot(1.25,-11.5,1.25,-18,0),{t:"check",p:[0,0,-14.5]},mt(-5.5,-18,5.5,-21,0),...qe(-5.5,-18,5.5,-21,0,[["s",-1.25,1.25],["n",-1.25,1.25]]),{t:"block",p:[0,0,-19.5],s:[2.4,1,2.5],axis:"x"},{t:"block",p:[3.4,0,-19.5],s:[2.4,1,2.5],axis:"x"},mt(-1.25,-21,1.25,-25,0),ot(-1.25,-21,-1.25,-25,0),ot(1.25,-21,1.25,-25,0),mt(-3,-25,3,-31,0),...qe(-3,-25,3,-31,0,[["s",-1.25,1.25]]),Yt(-6.5,0,-10.25),Yt(4.8,0,-19.5),Yt(2.2,0,-29.8),{t:"goal",p:[0,0,-28.5]},dt(-3,0,2),dt(3,0,2),dt(-7.5,0,-9),dt(5.5,0,-18),dt(-5.5,0,-21),dt(-3,0,-31),dt(3,0,-31)]};xn.blade={name:"\u5927\u6642\u8A08\u306E\u5203",theme:"clock",par:45,hint:"\u5203\u306F\u50BE\u3051\u305F\u65B9\u3078\u5BC4\u308B\u3002\u6249\u306F\u76E4\u3092\u307E\u3063\u3059\u3050\u4FDD\u3064\u3068\u958B\u304F",els:[{t:"start",p:[0,0,0]},mt(-3,2,3,-5,0),...qe(-3,2,3,-5,0,[["n",-1.6,1.6]]),mt(-1.6,-5,1.6,-20,0),{t:"blade",p:[0,5.6,-9],len:5,axis:"z",amp:.75,phase:0},{t:"blade",p:[0,5.6,-13],len:5,axis:"z",amp:.75,phase:2.1},{t:"blade",p:[0,5.6,-17],len:5,axis:"z",amp:.75,phase:4.2},mt(-3,-20,3,-26,0),...qe(-3,-20,3,-26,0,[["s",-1.6,1.6],["n",-3,3]]),{t:"check",p:[-1.5,0,-22]},{t:"leveldoor",p:[0,0,-26.2],s:[6,1.4,.4],hold:1,keep:3.4},mt(-1.5,-26,1.5,-34,0),{t:"blade",p:[0,5.6,-30],len:5,axis:"z",amp:.8,phase:1},mt(-3,-34,3,-40,0),...qe(-3,-34,3,-40,0,[["s",-1.5,1.5]]),Yt(0,0,-11),Yt(2.2,0,-24.5),Yt(-2.2,0,-38.5),{t:"goal",p:[0,0,-37]},dt(-3,0,2),dt(3,0,2),dt(-3,0,-20),dt(3,0,-20),dt(-3,0,-40),dt(3,0,-40)]};xn.barrel={name:"\u9244\u6A3D\u3053\u308D\u304C\u3057",theme:"furnace",par:45,hint:"\u30D9\u30EB\u30C8\u304C\u6A3D\u3092\u904B\u3093\u3067\u304F\u308B\u3002\u3059\u304D\u9593\u3092\u898B\u3066\u6A2A\u5207\u308C",els:[{t:"start",p:[0,0,0]},mt(-3,3,3,-2,0),...qe(-3,3,3,-2,0,[["n",-1.5,1.5]]),mt(-1.5,-2,1.5,-10,0,"iron"),ot(-1.5,-2,-1.5,-10,0),ot(1.5,-2,1.5,-10,0),{t:"belt",r:[-1.5,-2.5,1.5,-9.5],y:0,dir:[0,1],speed:3},mt(-9,-10,9,-17,0,"iron"),ot(-9,-10,-1.5,-10,0),ot(1.5,-10,9,-10,0),ot(-9,-17,-1.5,-17,0),ot(1.5,-17,9,-17,0),{t:"belt",r:[-9,-10.2,9,-13.4],y:0,dir:[1,0],speed:2.2},{t:"belt",r:[-9,-13.6,9,-16.8],y:0,dir:[-1,0],speed:2.2},{t:"barrel",p:[-7,0,-11.75],r:.65,len:2.3,axis:"z",lock:!0},{t:"barrel",p:[-1,0,-11.75],r:.65,len:2.3,axis:"z",lock:!0},{t:"barrel",p:[7,0,-15.25],r:.65,len:2.3,axis:"z",lock:!0},{t:"barrel",p:[2,0,-15.25],r:.65,len:2.3,axis:"z",lock:!0},mt(-1.5,-17,1.5,-21,0,"iron"),ot(-1.5,-17,-1.5,-21,0),ot(1.5,-17,1.5,-21,0),{t:"check",p:[0,0,-19]},Sl(0,-21,0,0,-27,-2,3,"iron"),mt(-3,-27,3,-33,-2,"iron"),...qe(-3,-27,3,-33,-2,[["s",-1.5,1.5]]),{t:"bumper",p:[-1.5,-2,-29.2],r:.5},{t:"bumper",p:[1.5,-2,-29.2],r:.5},Yt(0,0,-6),Yt(7.6,0,-11.75),Yt(-7.6,0,-15.25),{t:"goal",p:[0,-2,-31]},dt(-3,0,3),dt(3,0,3),dt(-9,0,-10),dt(9,0,-17),dt(-3,-2,-33),dt(3,-2,-33)]};xn.lake={name:"\u5730\u5E95\u6E56",theme:"crystal",par:45,hint:"\u6C34\u306F\u50BE\u3051\u305F\u65B9\u3078\u5BC4\u3063\u3066\u7389\u3092\u62BC\u3057\u6D41\u3059\u3002\u6025\u306B\u50BE\u3051\u308B\u3068\u6CE2\u304C\u6765\u308B\u3067",els:[{t:"start",p:[0,0,0]},mt(-3,2,3,-4,0),...qe(-3,2,3,-4,0,[["n",-2,2]]),mt(-7,-4,7,-16,0,"stone"),Le(-7.2,-4,-7,-16,0),Le(7,-4,7.2,-16,0),Le(-7.2,-3.8,-2,-4,0),Le(2,-3.8,7.2,-4,0),Le(-7.2,-16,-2,-16.2,0),Le(2,-16,7.2,-16.2,0),{t:"water",r:[-7,-4,7,-16],y:0,depth:.45},Le(-3.5,-7.5,-2.5,-8.5,0,2.2,"crystal"),Le(2.5,-7.5,3.5,-8.5,0,2.2,"crystal"),Le(-.5,-11.5,.5,-12.5,0,2.2,"crystal"),Le(-5,-12.5,-4,-13.5,0,2.2,"crystal"),Le(4,-11,5,-12,0,2.2,"crystal"),mt(-2,-16,2,-19,0,"stone"),ot(-2,-16,-2,-19,0),ot(2,-16,2,-19,0),{t:"check",p:[0,0,-17.5]},mt(-12,-19,4,-23,0,"stone"),Le(4,-19,4.2,-23,0),Le(-12,-18.8,-2,-19,0),Le(2,-18.8,4.2,-19,0),Le(-12,-23,-2,-23.2,0),Le(2,-23,4.2,-23.2,0),{t:"water",r:[-12,-19,4,-23],y:0,depth:.5,flow:[-2.4,0],slosh:.4},mt(-2,-23,2,-27,0,"stone"),ot(-2,-23,-2,-27,0),ot(2,-23,2,-27,0),mt(-3,-27,3,-33,0,"stone"),...qe(-3,-27,3,-33,0,[["s",-2,2]]),Yt(5.6,0,-14.6),Yt(-9,0,-21),Yt(2.2,0,-31.8),{t:"goal",p:[0,0,-30.5]},dt(-3,0,2),dt(3,0,2),dt(-7,0,-4),dt(7,0,-16),dt(-2,0,-23),dt(-3,0,-33),dt(3,0,-33)]};xn.marble={name:"\u30D3\u30FC\u7389\u306E\u6D1E",theme:"crystal",par:50,hint:"\u30D3\u30FC\u7389\u3092\u306F\u304B\u308A\u306B\u96C6\u3081\u305F\u3089\u9580\u304C\u958B\u304F\u3002\u6700\u5F8C\u306E\u7D30\u9053\u306F\u30D3\u30FC\u7389\u3092\u843D\u3068\u3057\u306A\u304C\u3089\u9032\u3081",els:[{t:"start",p:[0,0,0]},mt(-3,2,3,-4,0,"stone"),...qe(-3,2,3,-4,0,[["n",-2,2]]),mt(-7,-4,7,-16,0,"stone"),...qe(-7,-4,7,-16,0,[["s",-2,2],["n",-1.5,1.5]]),{t:"marbles",r:[-5,-6,5,-11],y:0,n:44,rad:.2},{t:"scale",r:[3.6,-12.4,6.9,-15.9],y:0,need:1.5,id:"m1"},{t:"gate",p:[0,0,-16.2],s:[3,1.6,.3],id:"m1"},mt(-1.5,-16,1.5,-20,0,"stone"),ot(-1.5,-16,-1.5,-20,0),ot(1.5,-16,1.5,-20,0),{t:"check",p:[0,0,-18]},mt(-.8,-20,.8,-30,0,"crystal"),{t:"marbles",r:[-.75,-21.5,.75,-28.5],y:0,n:24,rad:.2,keep:!1},mt(-3,-30,3,-36,0,"stone"),...qe(-3,-30,3,-36,0,[["s",-.8,.8]]),Yt(-5.8,0,-14.8),Yt(0,0,-25),Yt(2.2,0,-34.8),{t:"goal",p:[0,0,-33]},dt(-3,0,2),dt(3,0,2),dt(-7,0,-4),dt(7,0,-4),dt(-7,0,-16),dt(-3,0,-36),dt(3,0,-36)]};xn.magnet={name:"\u78C1\u77F3\u901A\u308A",theme:"neon",par:50,hint:"\u6C37\u306F\u3088\u3046\u6ED1\u308B\u3002\u78C1\u77F3\u306E\u5E8A\u3067\u306F\u5F15\u3063\u3071\u3089\u308C\u308B\u5411\u304D\u304C\u5909\u308F\u308B\u3002\u5E8A\u306E\u77E2\u5370\u3092\u898B\u308D",els:[{t:"start",p:[0,0,0]},mt(-3,2,3,-4,0,"asphalt"),...qe(-3,2,3,-4,0,[["n",-2.5,2.5]]),mt(-2.5,-4,2.5,-16,0,"ice"),ot(-2.5,-4,-2.5,-16,0),ot(2.5,-4,2.5,-16,0),{t:"bumper",p:[-1.2,0,-8],r:.5},{t:"bumper",p:[1.2,0,-11],r:.5},{t:"bumper",p:[-1.2,0,-14],r:.5},mt(-6,-16,6,-19,0,"asphalt"),mt(-6,-23,6,-26,0,"asphalt"),mt(-6,-19,-2,-23,0,"asphalt"),mt(2,-19,6,-23,0,"asphalt"),...qe(-6,-16,6,-26,0,[["s",-2.5,2.5],["n",3,6]]),{t:"magnet",r:[-6,-16,6,-26],y:0,mode:"rev"},{t:"check",p:[-4,0,-17.5]},mt(3,-26,6,-30,0,"asphalt"),ot(3,-26,3,-30,0),ot(6,-26,6,-30,0),{t:"check",p:[4.5,0,-28]},mt(3,-30,6,-40,0,"asphalt"),ot(3,-30,3,-40,0),ot(6,-30,6,-40,0),{t:"magnet",r:[3,-30.5,6,-39.5],y:0,mode:"rot"},mt(1.5,-40,7.5,-46,0,"asphalt"),...qe(1.5,-40,7.5,-46,0,[["s",3,6]]),Yt(0,0,-9.5),Yt(-4.8,0,-24.8),Yt(4.5,0,-35),{t:"goal",p:[4.5,0,-43]},dt(-3,0,2),dt(3,0,2),dt(-6,0,-16),dt(6,0,-16),dt(-6,0,-26),dt(7.5,0,-46),dt(1.5,0,-46)]};xn.rope={name:"\u96F2\u306E\u540A\u308A\u6A4B",theme:"sky",par:50,hint:"\u540A\u308A\u6A4B\u306F\u50BE\u3051\u305F\u65B9\u3078\u63FA\u308C\u308B\u3002\u6A2A\u306B\u50BE\u3051\u3059\u304E\u305F\u3089\u843D\u3061\u308B\u3067",els:[{t:"start",p:[0,0,0]},mt(-3,2,3,-4,0,"grass"),...qe(-3,2,3,-4,0,[["n",-1.4,1.4]]),{t:"rope",a:[0,0,-4],b:[0,0,-16],w:2.4,n:12,slack:1.02},mt(-4,-16,4,-22,0,"grass"),...qe(-4,-16,4,-22,0,[["s",-1.4,1.4],["e",-20.2,-17.8]]),{t:"check",p:[0,0,-18.5]},{t:"rope",a:[4,0,-19],b:[16,0,-19],w:2,n:12,slack:1.025},mt(16,-15,22,-23,0,"grass"),Le(16,-14.8,22,-15,0,.7),Le(15.8,-15,16,-17.9,0,.7),Le(15.8,-20.1,16,-23,0,.7),Le(16,-23,17.8,-23.2,0,.7),Le(20.2,-23,22,-23.2,0,.7),{t:"water",r:[16,-15,22,-23],y:0,depth:.42,flow:[2,0],slosh:.45},{t:"check",p:[17.2,0,-19]},{t:"rope",a:[19,0,-23],b:[19,0,-35],w:2.2,n:12,slack:1.03},mt(15,-35,23,-41,0,"grass"),...qe(15,-35,23,-41,0,[["s",17.9,20.1]]),Yt(0,-.75,-10),Yt(-3,0,-21),Yt(21.2,0,-16.2),{t:"goal",p:[19,0,-38]},dt(-3,0,2),dt(3,0,2),dt(-4,0,-16),dt(4,0,-22),dt(16,0,-15),dt(15,0,-41),dt(23,0,-41)]};xn.final={name:"\u8077\u4EBA\u306E\u8A66\u7DF4",theme:"sky",par:120,hint:"\u6C34\u5E73\u6249\u3001\u540A\u308A\u6A4B\u3001\u5203\u3001\u9006\u3055\u78C1\u77F3\u3001\u91CD\u3044\u7BB1\u3001\u6CE2\u3002\u5168\u90E8\u307E\u3068\u3081\u3066\u8155\u306E\u898B\u305B\u3069\u3053\u308D\u3084",els:[{t:"start",p:[0,6,1]},mt(-3,3,3,-4,6,"grass"),...qe(-3,3,3,-4,6,[["n",-1.5,1.5]]),Sl(0,-4,6,0,-10,3,3,"grass"),mt(-3,-10,3,-15,3,"grass"),ot(-3,-10,-3,-15,3),ot(3,-10,3,-15,3),{t:"leveldoor",p:[0,3,-15.2],s:[6,1.4,.4],hold:1,keep:3.6},{t:"rope",a:[0,3,-15],b:[0,3,-27],w:2.2,n:12,slack:1.025},mt(-4,-27,4,-33,3,"grass"),...qe(-4,-27,4,-33,3,[["s",-1.3,1.3],["n",-1.5,1.5]]),{t:"check",p:[-2.5,3,-29]},mt(-1.5,-33,1.5,-41,3,"grass"),{t:"blade",p:[0,8.6,-37],len:5,axis:"z",amp:.75,phase:.5},mt(-5,-41,5,-49,3,"stone"),...qe(-5,-41,5,-49,3,[["s",-1.5,1.5],["n",-1.25,1.25]]),{t:"magnet",r:[-5,-41,5,-49],y:3,mode:"rev"},{t:"check",p:[-3.5,3,-42.5]},mt(-7.5,-49,-1.25,-51.5,3,"stone"),ot(-7.5,-49,-1.25,-49,3),ot(-7.5,-51.5,-1.25,-51.5,3),ot(-7.5,-49,-7.5,-51.5,3),...Lp(-1.25,-49,1.25,-51.5,3),{t:"box",p:[1.4,2.8,-50.25],s:[.3,1.6,2.5],m:"brass"},{t:"block",p:[-5,3,-50.25],s:[2.4,1,2.1],axis:"x"},mt(-1.25,-51.5,1.25,-55,3,"stone"),ot(-1.25,-51.5,-1.25,-55,3),ot(1.25,-51.5,1.25,-55,3),{t:"check",p:[0,3,-53.5]},mt(-4,-55,4,-63,3,"grass"),Le(-4.2,-55,-4,-63,3,.8),Le(4,-55,4.2,-63,3,.8),Le(-4.2,-54.8,-1.25,-55,3,.8),Le(1.25,-54.8,4.2,-55,3,.8),Le(-4.2,-63,4.2,-63.2,3,.8),{t:"water",r:[-4,-55,4,-59.5],y:3,depth:.45},Yt(0,2.3,-21),Yt(4,3,-48),Yt(-6.5,3,-50.25),{t:"goal",p:[0,3,-61.5]},dt(-3,6,3),dt(3,6,3),dt(-4,3,-27),dt(4,3,-27),dt(-5,3,-49),dt(5,3,-41),dt(-4,3,-63),dt(4,3,-63)]};var Cb=["\u4E00","\u4E8C","\u4E09","\u56DB","\u4E94","\u516D","\u4E03","\u516B","\u4E5D","\u5341","\u5341\u4E00","\u5341\u4E8C","\u5341\u4E09","\u5341\u56DB","\u5341\u4E94","\u5341\u516D","\u5341\u4E03","\u5341\u516B"],Ro={workshop:{name:"\u591C\u306E\u5DE5\u623F"},clock:{name:"\u6642\u8A08\u5854"},furnace:{name:"\u6EB6\u9271\u7089"},crystal:{name:"\u6C34\u6676\u306E\u6D1E\u7A9F"},neon:{name:"\u96E8\u4E0A\u304C\u308A\u306E\u30CD\u30AA\u30F3\u8857"},sky:{name:"\u7A7A\u4E2D\u5EAD\u5712"}},ss=[is[0],is[1],is[2],xn.box,is[3],xn.blade,is[6],is[7],is[4],xn.barrel,xn.lake,xn.marble,is[5],xn.magnet,xn.rope,xn.final].map((r,t)=>({...r,no:Cb[t]}));function qn(r){let t=r>>>0;return()=>(t=t*1664525+1013904223>>>0)/4294967296}function Ib(r,t){let e=new Float32Array(r*r);for(let n=0;n<e.length;n++)e[n]=t();return e}function ln(r,t=4,e=5){let n=qn(r),i=[];for(let o=0;o<e;o++){let a=t<<o;i.push({P:a,a:Ib(a,n)})}let s=(o,a,l)=>{let c=o.P,h=a*c,d=l*c,u=Math.floor(h),f=Math.floor(d),p=h-u,x=d-f,m=p*p*(3-2*p),g=x*x*(3-2*x),v=(u%c+c)%c,b=(f%c+c)%c,_=(v+1)%c,N=(b+1)%c,C=o.a[b*c+v],D=o.a[b*c+_],F=o.a[N*c+v],A=o.a[N*c+_];return(C*(1-m)+D*m)*(1-g)+(F*(1-m)+A*m)*g};return(o,a,l=e,c=0)=>{let h=0,d=0,u=1;for(let f=c;f<Math.min(e,c+l);f++)h+=s(i[f],o,a)*u,d+=u,u*=.5;return h/d}}function Fi(r,t=!0,e){let n=new wn(r);return t&&(n.colorSpace=ke),n.wrapS=n.wrapT=Qe,n.anisotropy=e?Math.min(8,e.capabilities.getMaxAnisotropy()):4,n}function Ui(r,t,e,n=!0){let i=document.createElement("canvas");i.width=i.height=r;let s=document.createElement("canvas");s.width=s.height=r;let o=i.getContext("2d"),a=s.getContext("2d"),l=o.createImageData(r,r),c=a.createImageData(r,r),h=l.data,d=c.data,u=[0,0,0,.5,0];for(let f=0;f<r;f++)for(let p=0;p<r;p++){u[3]=.5,u[4]=0,t(p/r,f/r,p,f,u);let x=(f*r+p)*4;h[x]=u[0],h[x+1]=u[1],h[x+2]=u[2],h[x+3]=255;let m=Math.max(0,Math.min(255,u[3]*255));d[x]=m,d[x+1]=Math.max(0,Math.min(255,u[4]*255)),d[x+2]=m,d[x+3]=255}return o.putImageData(l,0,0),a.putImageData(c,0,0),{map:Fi(i,!0,e),rough:n?Fi(s,!1,e):null}}var Be=(r,t,e)=>r+(t-r)*e,Bu=(r,t=0,e=1)=>Math.max(t,Math.min(e,r)),mi=(r,t,e)=>{let n=Bu((e-r)/(t-r));return n*n*(3-2*n)};function Bp(r,t=512){let e=ln(31,4,6),n=ln(77,8,4);return Ui(t,(i,s,o,a,l)=>{let h=i%.5/.5,d=s%.5/.5,u=i*16%1,f=s*16%1,x=Math.floor(s*16)%2?u:(u+.5)%1,m=f,g=x-.5,v=m-.5,b=.7853,_=g*Math.cos(b)-v*Math.sin(b),N=g*Math.sin(b)+v*Math.cos(b),C=Math.abs(_)<.34&&Math.abs(N)<.07?1:0,D=Math.min(h,1-h,d,1-d)<.008?1:0,F=[.06,.94].some(S=>[.06,.5,.94].some(T=>Math.hypot(h-S,d-T)<.018))||[.5].some(S=>[.06,.94].some(T=>Math.hypot(h-S,d-T)<.018)),A=mi(.55,.78,e(i,s)+n(i,s)*.25),w=70+e(i,s,3,2)*40+C*28,y=w*1.02,R=w*1.05;y=Be(y,120,A*.8),w=Be(w,62,A*.8),R=Be(R,38,A*.8),D&&(y*=.35,w*=.35,R*=.35),F&&(y+=40,w+=38,R+=36),l[0]=y,l[1]=w,l[2]=R,l[3]=D?.9:C?.32:Be(.55,.95,A),l[4]=.75-A*.7},r)}function Co(r,{size:t=512,base:e=[92,96,104],tint:n=[1,1,1],seed:i=5,rows:s=6}={}){let o=ln(i,4,6),a=qn(i+9),l=Array.from({length:64},()=>.8+a()*.35);return Ui(t,(c,h,d,u,f)=>{let p=Math.floor(h*s),x=p%2*.5/3,m=(c+x)*3,g=Math.floor(m),v=m-g,b=h*s-p,_=(p*7+(g%3+3)%3)*13%64,N=o(c,h,2,3)*.03,C=Math.min(v,1-v,b*.5,(1-b)*.5)+N,D=1-mi(.008,.03,C),F=mi(.02,.07,C),A=l[_]*(.75+o(c,h)*.5)*Be(.82,1,F);f[0]=Be(e[0]*A*n[0],30,D),f[1]=Be(e[1]*A*n[1],28,D),f[2]=Be(e[2]*A*n[2],30,D),f[3]=Be(.62+o(c*2%1,h*2%1,3)*.3,1,D)},r)}function Dp(r,t=512){let e=ln(41,4,6);return Ui(t,(n,i,s,o,a)=>{let c=n*4%1,h=i*4%1,d=(Math.floor(n*4)+Math.floor(i*4))%2,f=Math.min(c,1-c,h,1-h)<.025?1:0,p=mi(.47,.5,Math.abs(e(n,i,4,1)-.5)<.012?.5:0),x=(d?.75:1)*(.85+e(n,i)*.3);if(f){a[0]=196,a[1]=150,a[2]=76,a[3]=.25,a[4]=1;return}a[0]=46*x+p*60,a[1]=50*x+p*60,a[2]=60*x+p*64,a[3]=.22+e(n,i,2,3)*.2},r)}function Fp(r,t=512){let e=ln(13,3,6),n=qn(4),i=document.createElement("canvas");i.width=i.height=t;let s=i.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,t,t),s.strokeStyle="#fff",s.lineCap="round";for(let a=0;a<26;a++){let l=n()*t,c=n()*t,h=n()*6.28;s.lineWidth=.6+n()*1.8,s.globalAlpha=.35+n()*.6,s.beginPath(),s.moveTo(l,c);for(let d=0;d<9;d++)h+=(n()-.5)*1.1,l+=Math.cos(h)*18,c+=Math.sin(h)*18,s.lineTo(l,c),n()<.25&&(s.moveTo(l,c),h+=(n()-.5)*2.5);s.stroke()}let o=s.getImageData(0,0,t,t).data;return Ui(t,(a,l,c,h,d)=>{let u=o[(h*t+c)*4]/255,f=e(a,l),p=mi(.55,.8,f);d[0]=Be(150,235,p)+u*70,d[1]=Be(205,245,p)+u*40,d[2]=Be(235,255,p)+u*20,d[3]=.04+p*.35+u*.4},r)}function Up(r,t=512){let e=ln(57,3,6),n=qn(2);return Ui(t,(i,s,o,a,l)=>{let c=((o*73856093^a*19349663)>>>0)%997/997,h=mi(.5,.56,e(i,s)),d=34+c*22+e(i,s,2,4)*20,u=Math.abs(i-.5)<.012&&s*4%1<.55?1:0;l[0]=Be(d,14,h)+u*120,l[1]=Be(d,15,h)+u*116,l[2]=Be(d*1.05,20,h)+u*100,l[3]=Be(.55+c*.25,.02,h)*(u?.7:1)},r)}function zp(r,t=512){let e=ln(88,4,6),n=qn(19),i=document.createElement("canvas");i.width=i.height=t;let s=i.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,t,t);for(let a=0;a<9e3;a++){let l=n()*t,c=n()*t,h=3+n()*7,d=-1.57+(n()-.5)*1.2;s.strokeStyle=`rgba(255,255,255,${.2+n()*.5})`,s.lineWidth=.8+n(),s.beginPath(),s.moveTo(l,c),s.lineTo(l+Math.cos(d)*h,c+Math.sin(d)*h),s.stroke()}let o=s.getImageData(0,0,t,t).data;return Ui(t,(a,l,c,h,d)=>{let u=o[(h*t+c)*4]/255,f=e(a,l),p=mi(.55,.75,f),x=((c*92837111^h*689287499)>>>0)%4e3===0?1:0;d[0]=Be(56,118,p)+u*40+x*200,d[1]=Be(104,132,p)+u*60+x*160,d[2]=Be(36,52,p)+u*20+x*160,d[3]=.85-u*.2},r)}function Io(r,{size:t=512,base:e=[104,92,84],seed:n=61}={}){let i=ln(n,4,6),s=ln(n+3,2,4);return Ui(t,(o,a,l,c,h)=>{let d=.5+.5*Math.sin((a+s(o,a)*.35)*Math.PI*2*7),u=i(o,a),f=mi(.012,0,Math.abs(i(o,a,3,1)-.5)),p=(.6+u*.55)*Be(.85,1.08,d)*(1-f*.6);h[0]=e[0]*p,h[1]=e[1]*p,h[2]=e[2]*p,h[3]=.85+f*.1},r)}function Op(r,t=512){let e=ln(29,3,6);return Ui(t,(n,i,s,o,a)=>{let l=Math.sin((n*2+e(n,i)*5)*Math.PI*2),c=Math.pow(1-Math.abs(l),9),h=.92+e(n,i,2,3)*.12;a[0]=236*h-c*70,a[1]=230*h-c*72,a[2]=222*h-c*64,a[3]=.25+c*.3},r)}function kp(r,t=512){let e=ln(97,3,6);return Ui(t,(n,i,s,o,a)=>{let l=e(n,i),c=Math.floor(l*7)/7,h=Math.pow(1-Math.abs(Math.sin((n+i+e(n,i,3,2))*Math.PI*6)),14);a[0]=Be(80,40,c)+h*120,a[1]=Be(40,150,c)+h*140,a[2]=Be(180,230,c)+h*30,a[3]=.08+(1-c)*.15,a[4]=Bu(h*1.2+c*.25)},r)}function Hp(r){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");e.fillStyle="#1a1612",e.fillRect(0,0,128,128),e.fillStyle="#e0a810";for(let n=-2;n<4;n++)e.beginPath(),e.moveTo(n*64,0),e.lineTo(n*64+32,0),e.lineTo(n*64+160,128),e.lineTo(n*64+128,128),e.fill();return{map:Fi(t,!0,r),rough:null}}function Vp(r){let e=document.createElement("canvas");e.width=e.height=512;let n=e.getContext("2d"),i=qn(3),s=ln(12,6,5),o=n.createImageData(512,512),a=o.data;for(let c=0;c<512;c++)for(let h=0;h<512;h++){let d=Math.floor(c/102.4),u=c%(512/5)/(512/5),p=(.7+(.5+.5*Math.sin(h/512*40+s(h/512,c/512)*8+d*3))*.3)*(u<.03||u>.97?.45:1)*(.85+d%2*.12),x=(c*512+h)*4;a[x]=150*p,a[x+1]=100*p,a[x+2]=56*p,a[x+3]=255}n.putImageData(o,0,0);let l=(c,h,d,u,f)=>{n.save(),n.translate(c,h),n.rotate(f);let p=n.createLinearGradient(0,-u/2,0,u/2);p.addColorStop(0,"#a87648"),p.addColorStop(.5,"#8a5a32"),p.addColorStop(1,"#5a3a1e"),n.fillStyle=p,n.fillRect(-d/2,-u/2,d,u),n.strokeStyle="rgba(30,18,8,.7)",n.lineWidth=3,n.strokeRect(-d/2,-u/2,d,u),n.restore()};l(512/2,512/2,512*1.3,60,Math.PI/4),l(512/2,32,512,64,0),l(512/2,480,512,64,0),l(32,512/2,64,512,0),l(480,512/2,64,512,0),n.fillStyle="#2a2724";for(let[c,h]of[[0,0],[512,0],[0,512],[512,512]])n.beginPath(),n.moveTo(c,h),n.lineTo(Math.abs(c-110),h),n.lineTo(c,Math.abs(h-110)),n.fill();n.fillStyle="#8a857e";for(let[c,h]of[[32,32],[480,32],[32,480],[480,480],[512/2,32],[512/2,480],[32,512/2],[480,512/2]])n.beginPath(),n.arc(c,h,7,0,7),n.fill();return n.fillStyle="rgba(20,12,6,.75)",n.font="bold 54px serif",n.textAlign="center",n.textBaseline="middle",n.save(),n.translate(512/2+70,512/2-70),n.rotate(-.08),n.fillText("\u91CD",0,0),n.restore(),Fi(e,!0,r)}function Gp(r){let n=document.createElement("canvas");n.width=512,n.height=256;let i=n.getContext("2d"),s=ln(5,4,5),o=i.createImageData(512,256),a=o.data;for(let l=0;l<256;l++)for(let c=0;c<512;c++){let h=s(c/512,l/256),d=mi(.55,.8,h),u=(l*512+c)*4;a[u]=Be(62,128,d),a[u+1]=Be(40,62,d),a[u+2]=Be(34,34,d),a[u+3]=255}i.putImageData(o,0,0);for(let l of[.08,.36,.64,.92]){let c=l*256,h=i.createLinearGradient(0,c-12,0,c+12);h.addColorStop(0,"#2a2522"),h.addColorStop(.5,"#6c6660"),h.addColorStop(1,"#1a1614"),i.fillStyle=h,i.fillRect(0,c-12,512,24),i.fillStyle="#9a948c";for(let d=8;d<512;d+=32)i.beginPath(),i.arc(d,c,3.5,0,7),i.fill()}return i.fillStyle="rgba(230,200,120,.85)",i.font="bold 60px serif",i.textAlign="center",i.textBaseline="middle",i.fillText("\u9244",512*.25,256/2),i.fillText("\u9244",512*.75,256/2),Fi(n,!0,r)}function Wp(r){let t=document.createElement("canvas");t.width=128,t.height=128;let e=t.getContext("2d");e.fillStyle="#16171a",e.fillRect(0,0,128,128);for(let n=0;n<4;n++){let i=n*32,s=e.createLinearGradient(0,i,0,i+14);s.addColorStop(0,"#3a3c42"),s.addColorStop(.6,"#26282c"),s.addColorStop(1,"#0c0c0e"),e.fillStyle=s,e.fillRect(0,i+2,128,12)}return{map:Fi(t,!0,r)}}function qp(r,t){let n=document.createElement("canvas");n.width=n.height=256;let i=n.getContext("2d"),s=t==="rot"?["#14324a","#0c1e2e"]:["#4a1426","#2e0c18"];for(let o=0;o<2;o++)for(let a=0;a<2;a++)i.fillStyle=(o+a)%2?s[0]:s[1],i.fillRect(o*256/2,a*256/2,256/2,256/2);return i.strokeStyle="rgba(200,210,230,.25)",i.lineWidth=3,i.strokeRect(2,2,252,252),i.strokeRect(256/2-1,-2,2,260),i.strokeRect(-2,256/2-1,260,2),i.fillStyle="rgba(230,235,255,.35)",i.font="bold 44px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("N",256/4,256/4),i.fillText("S",256*3/4,256/4),i.fillText("S",256/4,256*3/4),i.fillText("N",256*3/4,256*3/4),Fi(n,!0,r)}function Xp(r,t=256){let e=ln(7,4,5),n=new Float32Array(t*t);for(let c=0;c<t;c++)for(let h=0;h<t;h++)n[c*t+h]=e(h/t,c/t);let i=document.createElement("canvas");i.width=i.height=t;let s=i.getContext("2d"),o=s.createImageData(t,t),a=o.data,l=(c,h)=>n[(h+t)%t*t+(c+t)%t];for(let c=0;c<t;c++)for(let h=0;h<t;h++){let d=(l(h+1,c)-l(h-1,c))*9,u=(l(h,c+1)-l(h,c-1))*9,f=Math.hypot(d,u,1),p=(c*t+h)*4;a[p]=(-d/f*.5+.5)*255,a[p+1]=(-u/f*.5+.5)*255,a[p+2]=(1/f*.5+.5)*255,a[p+3]=255}return s.putImageData(o,0,0),Fi(i,!1,r)}function Dr(){let r=document.createElement("canvas");r.width=128,r.height=256;let t=r.getContext("2d"),e=qn(8);t.clearRect(0,0,128,256);for(let i=0;i<90;i++){let s=e()*128,o=1+e()*4,a=.15+e()*.5,l=t.createLinearGradient(0,0,0,256),c=e();l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(c*.5,`rgba(255,255,255,${a})`),l.addColorStop(Math.min(1,c*.5+.4),`rgba(255,255,255,${a*.7})`),l.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=l,t.fillRect(s,0,o,256)}let n=new wn(r);return n.wrapS=n.wrapT=Qe,n}function Yp(){let t=ln(3,3,6),e=new Uint8Array(256*256*4);for(let i=0;i<256;i++)for(let s=0;s<256;s++){let o=s/256-.5,a=i/256-.5,l=Math.hypot(o*1.1,a*1.6)*2,c=Bu((t(s/256,i/256)*1.3-.2)*(1-mi(.45,1,l))*1.6),h=.75+.25*(i/256),d=(i*256+s)*4;e[d]=255*h,e[d+1]=248*h,e[d+2]=244*h,e[d+3]=c*255}let n=new As(e,256,256);return n.colorSpace=ke,n.magFilter=kn,n.minFilter=Si,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Zp(r,t=1){let i=qn(t),s=document.createElement("canvas");s.width=256,s.height=512;let o=s.getContext("2d");o.fillStyle="#000",o.fillRect(0,0,256,512);let a=["#ffd8a0","#ffe9c8","#a0d8ff","#ff9ad0","#fff2a8"];for(let l=6;l<512;l+=22)for(let c=6;c<256;c+=18)i()<.42&&(o.fillStyle=a[Math.floor(i()*a.length)],o.globalAlpha=.35+i()*.65,o.fillRect(c,l,11,14));return o.globalAlpha=1,Fi(s,!0,r)}function $p(r,{color:t="#ff3fa8",bg:e="#12040c",vertical:n=!0,w:i=128,h:s=512}={}){let o=document.createElement("canvas");o.width=i,o.height=s;let a=o.getContext("2d");a.fillStyle=e,a.fillRect(0,0,i,s),a.strokeStyle=t,a.lineWidth=6,a.shadowColor=t,a.shadowBlur=14,a.strokeRect(8,8,i-16,s-16),a.fillStyle="#fff",a.textAlign="center",a.textBaseline="middle";let l=[...r];if(n){let h=Math.min(i*.7,(s-40)/l.length*.9);a.font=`bold ${h}px "Zen Kaku Gothic New",sans-serif`,l.forEach((d,u)=>{a.shadowBlur=18,a.fillStyle=t,a.fillText(d,i/2,20+(s-40)*(u+.5)/l.length),a.shadowBlur=0,a.fillStyle="rgba(255,255,255,.85)",a.fillText(d,i/2,20+(s-40)*(u+.5)/l.length)})}else{let h=Math.min(s*.6,(i-30)/l.length);a.font=`bold ${h}px "Zen Kaku Gothic New",sans-serif`,a.shadowBlur=18,a.fillStyle=t,a.fillText(r,i/2,s/2),a.shadowBlur=0,a.fillStyle="rgba(255,255,255,.85)",a.fillText(r,i/2,s/2)}let c=new wn(o);return c.colorSpace=ke,c}function jp(){let t=document.createElement("canvas");t.width=t.height=1024;let e=t.getContext("2d");e.clearRect(0,0,1024,1024);let n=1024/2,i=e.createRadialGradient(n,n,0,n,n,n);i.addColorStop(0,"rgba(200,220,255,.9)"),i.addColorStop(.85,"rgba(120,150,210,.75)"),i.addColorStop(1,"rgba(60,80,120,.6)"),e.fillStyle=i,e.beginPath(),e.arc(n,n,n-4,0,7),e.fill(),e.strokeStyle="#1b1610",e.lineWidth=14;for(let a of[.2,.55,.97])e.beginPath(),e.arc(n,n,n*a,0,7),e.stroke();for(let a=0;a<12;a++){let l=a/12*Math.PI*2;e.beginPath(),e.moveTo(n+Math.cos(l)*n*.2,n+Math.sin(l)*n*.2),e.lineTo(n+Math.cos(l)*n*.97,n+Math.sin(l)*n*.97),e.lineWidth=8,e.stroke()}let s=["XII","I","II","III","IV","V","VI","VII","VIII","IX","X","XI"];e.fillStyle="#1b1610",e.font='bold 86px "Shippori Mincho B1",serif',e.textAlign="center",e.textBaseline="middle",s.forEach((a,l)=>{let c=l/12*Math.PI*2-Math.PI/2;e.save(),e.translate(n+Math.cos(c)*n*.76,n+Math.sin(c)*n*.76),e.rotate(c+Math.PI/2),e.fillText(a,0,0),e.restore()});for(let a=0;a<60;a++){let l=a/60*Math.PI*2,c=a%5?.04:.07;e.lineWidth=a%5?4:9,e.beginPath(),e.moveTo(n+Math.cos(l)*n*(.95-c),n+Math.sin(l)*n*(.95-c)),e.lineTo(n+Math.cos(l)*n*.95,n+Math.sin(l)*n*.95),e.stroke()}let o=new wn(t);return o.colorSpace=ke,o}function Jp(){let t=document.createElement("canvas");t.width=256,t.height=256/2;let e=t.getContext("2d");e.fillStyle="#f4f4f4",e.fillRect(0,0,256,256/2);let n=qn(21);for(let s=0;s<3;s++){e.strokeStyle=s===1?"rgba(255,255,255,.9)":"rgba(150,150,150,.55)",e.lineWidth=10+n()*14,e.beginPath();for(let o=-10;o<=266;o+=4){let a=64+Math.sin(o/256*Math.PI*2*2+s*2)*256/7;o<-5?e.moveTo(o,a):e.lineTo(o,a)}e.stroke()}let i=new wn(t);return i.colorSpace=ke,i.wrapS=Qe,i}function Kp(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),n=e.createRadialGradient(256/2,256/2,10,256/2,256/2,256/2);n.addColorStop(0,"#f6ecd2"),n.addColorStop(1,"#cbb98e"),e.fillStyle=n,e.fillRect(0,0,256,256),e.translate(256/2,256/2),e.strokeStyle="#c8301e",e.lineWidth=14,e.beginPath(),e.arc(0,0,256*.36,-Math.PI/2-2.3+4.6/1.1,-Math.PI/2+2.3),e.stroke(),e.strokeStyle="#2a1c10";for(let s=0;s<=22;s++){let o=-Math.PI/2-2.3+s/22*4.6,a=s%2?12:24;e.lineWidth=s%2?2:4,e.beginPath(),e.moveTo(Math.cos(o)*(256*.44-a),Math.sin(o)*(256*.44-a)),e.lineTo(Math.cos(o)*256*.44,Math.sin(o)*256*.44),e.stroke()}e.fillStyle="#2a1c10",e.font="bold 40px serif",e.textAlign="center",e.textBaseline="middle",e.fillText("\u91CD",0,256*.18),e.beginPath(),e.arc(0,0,10,0,7),e.fill();let i=new wn(t);return i.colorSpace=ke,i}var tm=(()=>{let r=new As(new Uint8Array([255,255,255,255]),1,1);return r.needsUpdate=!0,r})();function Xn({top:r,side:t,topR:e,sideR:n,scale:i=.25,sideScale:s,rough:o=1,metal:a=0,color:l=16777215,sideTint:c=.7,emissive:h=null,emiSide:d=1,metalFromG:u=!1,emiFromG:f=!1,envI:p=1}){let x=new ee({map:r,roughness:o,metalness:a,color:l,envMapIntensity:p});h&&(x.emissive=new ht(h),x.emissiveIntensity=1);let m=s??i;return x.onBeforeCompile=g=>{g.uniforms.uTS={value:i},g.uniforms.uSS={value:m},g.uniforms.uSide={value:t||r},g.uniforms.uTopR={value:e||tm},g.uniforms.uSideR={value:n||e||tm},g.uniforms.uEside={value:d},g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vTP; varying vec3 vTN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTP = position; vTN = normal;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vTP; varying vec3 vTN; uniform float uTS; uniform float uSS; uniform sampler2D uSide; uniform sampler2D uTopR; uniform sampler2D uSideR; uniform float uEside;`).replace("#include <map_fragment>",`
        vec3 tn = vTN / max(length(vTN), 1e-4);
        vec3 bw = pow(abs(tn), vec3(4.0)) + 1e-4; bw /= (bw.x + bw.y + bw.z);
        vec4 tX = texture2D(uSide, vTP.zy * uSS);
        vec4 tY = texture2D(map, vTP.xz * uTS);
        vec4 tZ = texture2D(uSide, vTP.xy * uSS + 0.37);
        vec4 tc = tX * bw.x + tY * bw.y + tZ * bw.z;
        tc.rgb *= mix(${c.toFixed(2)}, 1.0, smoothstep(0.3, 0.85, tn.y));
        diffuseColor *= tc;
        vec4 rX = texture2D(uSideR, vTP.zy * uSS);
        vec4 rY = texture2D(uTopR, vTP.xz * uTS);
        vec4 rZ = texture2D(uSideR, vTP.xy * uSS + 0.37);
        vec4 triR = rX * bw.x + rY * bw.y + rZ * bw.z;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = clamp(roughness * triR.r, 0.02, 1.0);").replace("#include <metalnessmap_fragment>",`float metalnessFactor = metalness${u?" * triR.g":""};`).replace("#include <emissivemap_fragment>",f?"totalEmissiveRadiance *= triR.g * (bw.y + uEside * (bw.x + bw.z));":"")},x.customProgramCacheKey=()=>"tri2"+c.toFixed(2)+(u?"m":"")+(f?"e":""),x}var rs={workshop:{sky:["#2c1e14","#1d140d","#0b0806","#070504"],sun:null,fog:[1379849,.0145],exposure:1.05,envI:.75,hemi:[16767405,2364940,.55],key:[16769205,2.8],keyOff:[9,22,7],rim:[8825087,1.1],rimOff:[-6,8,-14],lamp:{style:"lantern",color:16754768},dust:{col:[1,.75,.45],rise:.25,n:1},floor:"wood",stone:"stone",trim:"brass",rail:"brass",under:"column",ball:"steel"},clock:{sky:["#1d2636","#121925","#080a10","#05070a"],sun:null,fog:[856603,.0125],exposure:1.1,envI:.85,hemi:[12110079,1709070,.5],key:[13820671,2.3],keyOff:[-6,22,-10],rim:[16756848,1],rimOff:[6,6,12],lamp:{style:"gas",color:16761466},dust:{col:[.75,.85,1],rise:.12,n:1},floor:"tile",stone:"stone",trim:"brass",rail:"brass",under:"brassCol",ball:"steel"},furnace:{sky:["#140806","#240b05","#4a1404","#7a2604"],sun:null,fog:[2755845,.0135],exposure:1,envI:.8,hemi:[4865078,16734740,.8],key:[16760976,1.5],keyOff:[9,22,7],rim:[16738848,2.4],rimOff:[-3,-12,-6],lamp:{style:"cage",color:16747066},dust:{col:[3.2,1.2,.25],rise:1.6,n:1.4},floor:"iron",stone:"stone",trim:"hazard",rail:"iron",under:"girder",ball:"hot"},crystal:{sky:["#0b0a1c","#0c1226","#04060e","#020308"],sun:null,fog:[592924,.0145],exposure:1.1,envI:1,hemi:[8031487,1312810,.55],key:[11061503,1.5],keyOff:[9,22,7],rim:[16736464,1.5],rimOff:[-6,8,-14],lamp:{style:"crystal",color:5953791},dust:{col:[.45,1.1,1.5],rise:.1,n:1},floor:"caveStone",stone:"caveStone",trim:null,rail:"steel",under:"caveRock",ball:"glass"},neon:{sky:["#05040c","#140a22","#2a0d34","#100616"],sun:null,fog:[1379106,.0135],exposure:1.05,envI:1.1,hemi:[6320320,2099752,.45],key:[10465535,1.3],keyOff:[9,22,7],rim:[16727968,1.8],rimOff:[-6,8,-14],lamp:{style:"neon",color:16732080},dust:null,rain:!0,floor:"asphalt",stone:"stone",trim:"neonTrim",rail:"chrome",under:"column",ball:"steel"},sky:{sky:["#3a4c8c","#f09a62","#f6c49a","#c99aa6"],sun:{dir:[-.62,.22,-.75],col:[1,.72,.42]},clear:15774860,fog:[15249552,.0065],exposure:1,envI:1,hemi:[16765616,8022664,.85],key:[16759160,3],keyOff:[-12,19,-14],rim:[9347327,.8],shadowBias:[-8e-4,.06],rimOff:[8,6,12],lamp:{style:"toro",color:16760944},dust:{col:[1.2,1.05,.85],rise:.05,n:.7},floor:"grass",stone:"marble",trim:null,rail:"marble",under:"island",ball:"steel"}};function em(r,t){let e={},n={},i=(o,a)=>n[o]||(n[o]=a()),s={wood:()=>t.wood,dark:()=>t.dark,brass:()=>t.brass,steel:()=>t.steel,darkSteel:()=>t.darkSteel,enamel:()=>t.enamel,chrome:()=>t.chrome,iron:()=>{let o=i("iron",()=>Bp(r));return Xn({top:o.map,topR:o.rough,rough:1,metal:1,metalFromG:!0,scale:.18,sideTint:.8})},stone:()=>{let o=i("stone",()=>Co(r,{base:[118,112,104]}));return Xn({top:o.map,topR:o.rough,scale:.16,sideScale:.2,sideTint:.75})},caveStone:()=>{let o=i("cave",()=>Co(r,{base:[70,78,100],seed:17,rows:5})),a=i("caveRock",()=>Io(r,{base:[62,66,86],seed:23}));return Xn({top:o.map,topR:o.rough,side:a.map,sideR:a.rough,scale:.15,sideScale:.12,sideTint:.8})},tile:()=>{let o=i("tile",()=>Dp(r)),a=i("stone",()=>Co(r,{base:[118,112,104]}));return Xn({top:o.map,topR:o.rough,side:a.map,sideR:a.rough,rough:1,metal:1,metalFromG:!0,scale:.125,sideScale:.2,sideTint:.55})},ice:()=>{let o=i("ice",()=>Fp(r));return Xn({top:o.map,topR:o.rough,scale:.12,sideTint:.85,emissive:666176,envI:1.3})},asphalt:()=>{let o=i("asphalt",()=>Up(r)),a=i("stone",()=>Co(r,{base:[118,112,104]}));return Xn({top:o.map,topR:o.rough,side:a.map,sideR:a.rough,scale:.14,sideScale:.2,sideTint:.5,envI:1.4})},grass:()=>{let o=i("grass",()=>zp(r)),a=i("rock",()=>Io(r));return Xn({top:o.map,topR:o.rough,side:a.map,sideR:a.rough,scale:.2,sideScale:.14,sideTint:.9})},rock:()=>{let o=i("rock",()=>Io(r));return Xn({top:o.map,topR:o.rough,scale:.08,sideScale:.09,sideTint:.95})},caveRock:()=>{let o=i("caveRock",()=>Io(r,{base:[62,66,86],seed:23}));return Xn({top:o.map,topR:o.rough,scale:.1,sideScale:.1,sideTint:.95})},marble:()=>{let o=i("marble",()=>Op(r));return Xn({top:o.map,topR:o.rough,scale:.18,sideScale:.22,sideTint:.85})},crystal:()=>{let o=i("crystal",()=>kp(r));return Xn({top:o.map,topR:o.rough,scale:.3,sideScale:.3,sideTint:.95,emissive:new ht(.35,.75,1.5),emiFromG:!0,emiSide:1,envI:1.4})},hazard:()=>{let o=i("hazard",()=>Hp(r));return Xn({top:o.map,scale:1.2,sideScale:1.2,rough:.6,sideTint:1})},iron2:()=>new ee({color:4864564,metalness:.85,roughness:.55}),neonTrim:()=>new fe({color:new ht(.3,1.9,2.4)}),neonPink:()=>new fe({color:new ht(2.6,.5,1.6)}),neonCyan:()=>new fe({color:new ht(.35,1.9,2.6)})};return s.rail_iron=s.iron2,{get(o){return e[o]||(e[o]=(s[o]||s.wood)()),e[o]},tex(o,a){return i(o,a)}}}function Al(r,t){let e=rs[t];return!r||r==="wood"?e.floor:r==="stone"?e.stone:r}function Du(){let r=new Te({uniforms:{cTop:{value:new ht},cMid:{value:new ht},cBot:{value:new ht},cDeep:{value:new ht},sunDir:{value:new k(0,1,0)},sunCol:{value:new ht(0,0,0)}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = vec4(p.xy, p.w * 0.9995, p.w); }",fragmentShader:`uniform vec3 cTop; uniform vec3 cMid; uniform vec3 cBot; uniform vec3 cDeep; uniform vec3 sunDir; uniform vec3 sunCol; varying vec3 vDir;
      void main(){
        vec3 d = normalize(vDir);
        float y = d.y;
        vec3 col = y > 0.0 ? mix(cMid, cTop, pow(clamp(y, 0.0, 1.0), 0.55)) : mix(cBot, cDeep, pow(clamp(-y, 0.0, 1.0), 0.6));
        col = mix(col, cMid, exp(-abs(y) * 9.0) * (y < 0.0 ? 0.5 : 0.0));
        float s = max(dot(d, normalize(sunDir)), 0.0);
        col += sunCol * (pow(s, 900.0) * 14.0 + pow(s, 40.0) * 0.5 + pow(s, 6.0) * 0.18);
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,side:rn,depthWrite:!1,depthTest:!1,fog:!1}),t=new At(new je(300,48,24),r);return t.frustumCulled=!1,t.renderOrder=-10,t}function Fu(r,t){let e=r.material.uniforms,n=t.sky;e.cTop.value.set(n[0]).convertSRGBToLinear(),e.cMid.value.set(n[1]).convertSRGBToLinear(),e.cBot.value.set(n[2]).convertSRGBToLinear(),e.cDeep.value.set(n[3]).convertSRGBToLinear(),t.sun?(e.sunDir.value.set(...t.sun.dir),e.sunCol.value.setRGB(...t.sun.col)):e.sunCol.value.setRGB(0,0,0)}function nm(r,t){let e=new Ts,n=(c,h=30)=>{let d=new At(new Wt(h,16,h),new fe({color:c,side:rn}));d.position.y=5,e.add(d)},i=(c,h,d,u,f)=>{let p=new At(new Ae(c,h),new fe({color:d,side:Ye}));p.position.set(...u),p.rotation.set(...f),e.add(p)},s=(c,h,d)=>new ht(c,h,d),o=Math.PI/2;switch(t){case"clock":n(s(.03,.035,.05)),i(12,12,s(1.6,2,3.2),[0,6,-14.9],[0,0,0]),i(5,1.2,s(3.5,2.4,1.2),[-14.9,4,3],[0,o,0]),i(5,1.2,s(3.5,2.4,1.2),[14.9,4,3],[0,-o,0]),i(30,30,s(.08,.07,.07),[0,-2.9,0],[-o,0,0]);break;case"furnace":n(s(.05,.02,.012)),i(30,30,s(3.2,.9,.15),[0,-2.9,0],[-o,0,0]),i(8,4,s(4,1.6,.4),[12,1,-14.9],[0,0,0]),i(10,3,s(.25,.22,.22),[-3,12.9,2],[o,0,0]);break;case"crystal":n(s(.015,.02,.05)),i(6,8,s(.3,1.6,2.6),[14.9,4,-4],[0,-o,0]),i(6,8,s(2.2,.5,2.4),[-14.9,3,4],[0,o,0]),i(10,2,s(.6,.9,2.2),[0,8,-14.9],[0,0,0]),i(30,30,s(.02,.04,.07),[0,-2.9,0],[-o,0,0]);break;case"neon":n(s(.02,.015,.04)),i(3,9,s(3.2,.5,1.8),[14.9,4,-6],[0,-o,0]),i(3,7,s(.4,2.4,3.2),[14.9,4,3],[0,-o,0]),i(8,2,s(3.2,2.4,.6),[-14.9,6,-2],[0,o,0]),i(3,8,s(.6,3,1.6),[-14.9,3,6],[0,o,0]),i(10,3,s(2.6,.4,2),[0,7,-14.9],[0,0,0]),i(30,30,s(.04,.03,.06),[0,-2.9,0],[-o,0,0]);break;case"sky":{let c=Du();Fu(c,rs.sky),c.scale.setScalar(.05),e.add(c);let h=new At(new je(1.4,16,8),new fe({color:s(40,26,14)}));h.position.set(-.62*13,.22*13+2,-.75*13),e.add(h);break}default:n(new ht(.06,.04,.03)),i(10,6,s(7,5.2,3.4),[-3,12.9,2],[o,0,0]),i(4,9,s(.9,1.4,2.6),[14.9,6,-4],[0,-o,0]),i(6,1.2,s(4,2.6,1.3),[-14.9,4,3],[0,o,0]),i(8,1,s(2.4,1.7,1),[0,7,-14.9],[0,0,0]),i(30,30,s(.12,.08,.05),[0,-2.9,0],[-o,0,0])}let a=new Ss(r),l=a.fromScene(e,.02).texture;return a.dispose(),e.traverse(c=>{c.geometry&&c.geometry.dispose(),c.material&&c.material.dispose()}),l}function Pb(r,t,e,n=.25){let i=new Is,s=r*.86,o=Math.PI*2/t;for(let h=0;h<t;h++){let d=h*o;[[s,d],[r,d+o*.15],[r,d+o*.42],[s,d+o*.57]].forEach(([f,p],x)=>{let m=Math.cos(p)*f,g=Math.sin(p)*f;h===0&&x===0?i.moveTo(m,g):i.lineTo(m,g)})}i.closePath();let a=new Rs;a.absarc(0,0,r*n,0,Math.PI*2,!0),i.holes.push(a);let l=5;for(let h=0;h<l;h++){let d=h/l*Math.PI*2+.18,u=(h+1)/l*Math.PI*2-.18,f=new Rs,p=r*(n+.12),x=s-r*.12;f.moveTo(Math.cos(d)*p,Math.sin(d)*p),f.absarc(0,0,x,d,u,!1),f.lineTo(Math.cos(u)*p,Math.sin(u)*p),f.absarc(0,0,p,u,d,!0),i.holes.push(f)}let c=new Er(i,{depth:e,bevelEnabled:!0,bevelThickness:e*.12,bevelSize:r*.015,bevelSegments:1,curveSegments:6});return c.translate(0,0,-e/2),c}function Tl(r,t,e,n){let i=qn(n),s=6,o=28,a=[];for(let x=0;x<o;x++){let m=x/o*4,g=Math.floor(m),v=m-g,b,_;g===0?(b=-1+2*v,_=-1):g===1?(b=1,_=-1+2*v):g===2?(b=1-2*v,_=1):(b=-1,_=1-2*v),a.push([b*r/2,_*t/2])}let l=[],c=[],h=0,d=0;for(let x=0;x<=s;x++){let m=x/s,g=x===0?1:Math.pow(1-m,.8)*(.85+i()*.25);h+=(i()-.5)*Math.min(r,t)*.08,d+=(i()-.5)*Math.min(r,t)*.08;let v=-e*Math.pow(m,1.15)+(x?(i()-.5)*e*.06:0);c.push(a.map(([b,_])=>{let N=x===0?1:.88+i()*.26;return[h*(x?1:0)+b*g*N,v+(x?(i()-.5)*e*.05:0),d*(x?1:0)+_*g*N]}))}let u=[h,-e*1.05,d];for(let x=0;x<s;x++)for(let m=0;m<o;m++){let g=c[x][m],v=c[x][(m+1)%o],b=c[x+1][m],_=c[x+1][(m+1)%o];l.push(...g,...v,...b,...v,..._,...b)}for(let x=0;x<o;x++){let m=c[s][x],g=c[s][(x+1)%o];l.push(...m,...g,...u)}let f=[];for(let x=0;x<l.length;x+=9){let m=l[x+3]-l[x],g=l[x+4]-l[x+1],v=l[x+5]-l[x+2],b=l[x+6]-l[x],_=l[x+7]-l[x+1],N=l[x+8]-l[x+2],C=g*N-v*_,D=v*b-m*N,F=m*_-g*b;if(Math.hypot(C,D,F)>1e-6)for(let A=0;A<9;A++)f.push(l[x+A])}l.length=0,l.push(...f);let p=new be;return p.setAttribute("position",new oe(l,3)),p.computeVertexNormals(),p.setAttribute("uv",new oe(new Float32Array(l.length/3*2),2)),p}function im(){let r=new Dt(.5,.55,1,6,1).translate(0,.5,0),t=new Cs(.5,.6,6,1).translate(0,1.3,0),e=Wn([r.toNonIndexed(),t.toNonIndexed()]);return r.dispose(),t.dispose(),e.computeVertexNormals(),e}function sm(r,t){let e=new Me,n=[],i=[],s=x=>(n.push(x),x),o=(x,m,g=!1)=>{let v=new At(s(x),m);return v.castShadow=g,e.add(v),v},a=qn(t.seed*7+3),{bb:l,minTop:c}=t,h=(l.min.x+l.max.x)/2,d=(l.min.z+l.max.z)/2,u=t.radius,f=t.q!=="low",p=(x,m,g)=>Array.from({length:x},(v,b)=>{let _=(b+a()*.7)/x*Math.PI*2,N=m+a()*(g-m);return[h+Math.cos(_)*(u+N),d+Math.sin(_)*(u+N)*1.1]});switch(r){case"workshop":{let x=t.M.darkTex.clone();x.needsUpdate=!0,x.repeat.set(30,30),s(x);let m=o(new Ae(500,500),s(new ee({map:x,roughness:.9})));m.rotation.x=-Math.PI/2,m.position.y=c-34,m.receiveShadow=!1;let g=new Dt(4,4,2.4,6),v=new Dt(1.6,1.6,16,18);for(let b=0;b<5;b++){let[_,N]=p(5,6,30)[b],C=o(b%2?v.clone():g.clone(),t.M.brass);C.position.set(_,c-34+(b%2?1.6:1.2),N),b%2?(C.rotation.z=Math.PI/2,C.rotation.y=a()*3):C.rotation.y=a()}g.dispose(),v.dispose();break}case"clock":{let x=l.min.z-34,m=jp();s(m);let g=s(new fe({map:m,color:new ht(1.15,1.3,1.6),transparent:!0,fog:!1}));o(new Ae(64,64),g).position.set(h,c-4,x);let b=s(new ee({color:1380620,metalness:.6,roughness:.5})),_=o(new Wt(1.6,16,.6).translate(0,7,0),b);_.position.set(h,c-4,x+1);let N=o(new Wt(1,25,.6).translate(0,11,0),b);N.position.set(h,c-4,x+1.6),i.push((y,R)=>{N.rotation.z=-R*.05,_.rotation.z=-R*.05/12-1.2});let C=s(Dr());for(let y=0;y<4;y++){let R=s(new fe({color:new ht(.25,.32,.5),transparent:!0,opacity:.35,blending:Ze,depthWrite:!1,side:Ye,fog:!1})),S=o(new Ae(6+a()*6,80),R);S.position.set(h-18+y*12,c+8,x+30),S.rotation.x=-1,S.rotation.y=(a()-.5)*.4}let D=[t.M.brass,t.M.darkSteel,t.M.copper],F=[],A=(y,R,S,T,P,M,I,E)=>{let z=o(Pb(y,R,Math.max(.8,y*.12)),E,!1);z.position.set(S,T,P),M||(z.rotation.x=-Math.PI/2),F.push({g:z,spd:I,vertical:M})};A(14,40,h-26,c-6,x+6,!0,.05,D[0]),A(9,26,h-26+21.4,c-10,x+5,!0,-.077,D[1]),A(11,32,h+28,c-2,x+8,!0,-.06,D[2]);for(let[y,R]of p(6,8,22))A(4+a()*8,18+Math.floor(a()*20),y,c-10-a()*18,R,!1,(a()<.5?-1:1)*(.08+a()*.1),D[Math.floor(a()*3)]);for(let y of F)y.vertical||o(new Dt(.5,.5,60,10),t.M.darkSteel).position.set(y.g.position.x,y.g.position.y-30,y.g.position.z);i.push(y=>{for(let R of F)R.g.rotation.z+=R.spd*y});let w=o(new Ae(500,500),s(new ee({color:790034,roughness:.8})));w.rotation.x=-Math.PI/2,w.position.y=c-42;break}case"furnace":{let x=t.bank.tex("lavaNoise",()=>{let z=ln(91,4,6),H=document.createElement("canvas");H.width=H.height=256;let V=H.getContext("2d"),W=V.createImageData(256,256);for(let q=0;q<256;q++)for(let j=0;j<256;j++){let et=(q*256+j)*4,nt=z(j/256,q/256)*255;W.data[et]=W.data[et+1]=W.data[et+2]=nt,W.data[et+3]=255}V.putImageData(W,0,0);let $=new wn(H);return $.wrapS=$.wrapT=Qe,$}),m=s(new Te({uniforms:ui.merge([_t.fog,{uT:{value:0},uN:{value:null}}]),vertexShader:`#include <fog_pars_vertex>
          varying vec2 vW; void main(){ vec4 wp = modelMatrix * vec4(position,1.0); vW = wp.xz; vec4 mvPosition = viewMatrix * wp; gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
          }`,fragmentShader:`#include <fog_pars_fragment>
          uniform float uT; uniform sampler2D uN; varying vec2 vW;
          void main(){
            vec2 p = vW * 0.012;
            float a = texture2D(uN, p + vec2(uT*0.006, uT*0.004)).r;
            float b = texture2D(uN, p*2.3 - vec2(uT*0.011, -uT*0.007) + a*0.25).r;
            float h = a*0.6 + b*0.55;
            float crust = smoothstep(0.62, 0.78, h);
            vec3 hot = mix(vec3(4.2, 1.3, 0.18), vec3(5.0, 3.2, 0.9), smoothstep(0.2, 0.0, abs(h-0.45)));
            vec3 col = mix(hot, vec3(0.06, 0.02, 0.015), crust);
            col *= 0.85 + 0.15*sin(uT*1.7 + h*12.0);
            gl_FragColor = vec4(col, 1.0);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
            #include <fog_fragment>
          }`,fog:!0}));m.uniforms.uN.value=x;let g=o(new Ae(600,600),m);g.rotation.x=-Math.PI/2,g.position.y=c-10,i.push((E,z)=>{m.uniforms.uT.value=z}),t.lavaY=c-10;let v=s(new ee({color:2761248,metalness:.8,roughness:.6}));for(let E=0;E<6;E++){let[z,H]=p(6,10,26)[E],V=30+a()*10;o(new Wt(1.4,V,1.4),v).position.set(z,c-10+V/2-4,H)}for(let E=0;E<3;E++){let z=o(new Wt(u*2+70,1.2,1.6),v);z.position.set(h,c+14+E*3,d-u-14-E*9),z.rotation.y=(a()-.5)*.3}let b=s(new Rn(.45,.12,6,12)),_=[];for(let[E,z]of p(5,3,12))for(let H=0;H<26;H++)_.push([E,c+22-H*.78,z,H]);let N=new hi(b,t.M.darkSteel,_.length),C=new le,D=new $e,F=new bn;_.forEach(([E,z,H,V],W)=>{F.set(Math.PI/2,V%2?Math.PI/2:0,0),D.setFromEuler(F),C.compose(new k(E,z,H),D,new k(1,1.4,1)),N.setMatrixAt(W,C)}),e.add(N);let A=l.max.x+22,w=d-12,y=c+16,R=o(new Dt(5,4,7,24,1,!0),s(new ee({color:2892832,metalness:.7,roughness:.6,side:Ye})));R.position.set(A,y,w),R.rotation.z=.9;let S=o(new Qi(4.6,24),s(new fe({color:new ht(4.5,1.8,.3)})));S.position.set(A-1.6,y+1.3,w),S.rotation.y=-Math.PI/2,S.rotation.x=.9;let T=s(Dr());T.repeat.set(2,1);let P=s(new fe({map:T,color:new ht(5,2,.4),transparent:!0,blending:Ze,depthWrite:!1}));o(new Dt(1.1,1.4,y-(c-10),16,1,!0),P).position.set(A-4.2,(y+c-10)/2-1,w);let I=o(new Ae(30,30),s(new fe({map:t.glowTex,color:new ht(3,1.1,.2),transparent:!0,blending:Ze,depthWrite:!1})));I.rotation.x=-Math.PI/2,I.position.set(A-4.2,c-9.8,w),i.push((E,z)=>{T.offset.y=z*1.4%1});break}case"crystal":{let x=s(new ee({color:133134,roughness:.06,metalness:.3,envMapIntensity:1.5})),m=o(new Ae(600,600),x);m.rotation.x=-Math.PI/2,m.position.y=c-26;let g=t.bank.get("caveRock"),v=[];for(let[S,T]of p(11,5,30)){let P=c-3-a()*10,M=P-(c-26),I=2+a()*3.5,E=Tl(I*2,I*2,M,Math.floor(a()*1e6));E.rotateX(Math.PI),E.translate(S,c-26,T),v.push(E)}o(Wn(v),g),v.forEach(S=>S.dispose());let b=s(im()),_=S=>s(new Je({color:790560,emissive:S,emissiveIntensity:1.6,roughness:.08,metalness:.1,clearcoat:1,transparent:!0,opacity:.92})),N=[_(new ht(.25,.85,1.6)),_(new ht(1.3,.3,1.3)),_(new ht(.5,.45,1.7))],C=[[],[],[]],D=(S,T,P,M)=>{let I=4+Math.floor(a()*5),E=Math.floor(a()*3);for(let z=0;z<I;z++)C[E].push([S+(a()-.5)*M,T,P+(a()-.5)*M,(a()-.5)*1.1,(a()-.5)*1.1,a()*6,M*(.3+a()*.5),M*(.8+a()*1.8)])};for(let[S,T]of p(14,4,30))D(S,c-4-a()*14,T,1.4+a()*2.2);for(let[S,T]of p(10,10,40))D(S,c-26,T,3+a()*4);let F=new le,A=new $e,w=new bn,y=new k,R=new k;C.forEach((S,T)=>{if(!S.length)return;let P=new hi(b,N[T],S.length);S.forEach(([M,I,E,z,H,V,W,$],q)=>{w.set(z,V,H),A.setFromEuler(w),F.compose(y.set(M,I,E),A,R.set(W,$,W)),P.setMatrixAt(q,F)}),e.add(P)}),i.push((S,T)=>{N.forEach((P,M)=>{P.emissiveIntensity=1.45+.25*Math.sin(T*.7+M*2.1)})});break}case"neon":{let x=t.bank.tex("windows",()=>Zp(t.renderer,4)),m=[],g=(F,A,w,y)=>{let R=F.attributes.uv,S=F.attributes.normal;for(let T=0;T<R.count;T++){let P=S.getY(T);if(Math.abs(P)>.5){R.setXY(T,.01,.005);continue}let M=Math.abs(S.getX(T))>.5?y:A;R.setXY(T,R.getX(T)*M/14,R.getY(T)*w/28)}},v=[];for(let F=0;F<34;F++){let A=a()*Math.PI*2,w=u+4+a()*34,y=h+Math.cos(A)*w,R=d+Math.sin(A)*w*1.15,S=5+a()*8,T=5+a()*8,P=c-2-a()*14+(w>u+14?a()*12:0),M=P-(c-60),I=new Wt(S,M,T);g(I,S,M,T),I.translate(y,P-M/2,R),m.push(I),v.push({x:y,z:R,w:S,dd:T,top:P})}let b=s(new ee({color:724246,roughness:.55,metalness:.3,emissive:16777215,emissiveMap:x,emissiveIntensity:1.3,map:null}));o(Wn(m),b),m.forEach(F=>F.dispose());let _=[];for(let F of v.slice(0,18)){let A=new Wt(F.w+.2,.18,F.dd+.2);A.translate(F.x,F.top+.1,F.z),_.push(A)}o(Wn(_),t.bank.get(a()<.5?"neonPink":"neonCyan")),_.forEach(F=>F.dispose());let N=["\u30E9\u30FC\u30E1\u30F3","\u55AB\u8336","\u91CD\u529B","\u8077\u4EBA","\u73C8\u7432","\u5360\u3044","\u9152\u5834","\u30CD\u30B8\u5C4B","\u591C\u9CF4\u304D","\u96FB\u6C17"],C=["#ff3fa8","#3ff0ff","#ffd23f","#7dff6a","#b56aff"];v.slice(0,14).forEach((F,A)=>{let w=s($p(N[A%N.length],{color:C[A%C.length]})),y=s(new fe({map:w,color:new ht(1.5,1.5,1.5)})),R=o(new Ae(1.8,7),y),S=F.z<d||a()<.5?1:0;R.position.set(F.x+(a()-.5)*F.w*.6,F.top-5-a()*4,F.z+(S?F.dd/2+.6:-F.dd/2-.6)),S||(R.rotation.y=Math.PI)});let D=o(new Ae(600,600),s(new ee({color:460300,roughness:.1,metalness:.4})));D.rotation.x=-Math.PI/2,D.position.y=c-60;break}case"sky":{let x=t.bank.tex("cloudNoise",()=>{let P=ln(33,4,6),M=document.createElement("canvas");M.width=M.height=256;let I=M.getContext("2d"),E=I.createImageData(256,256);for(let H=0;H<256;H++)for(let V=0;V<256;V++){let W=(H*256+V)*4,$=P(V/256,H/256)*255;E.data[W]=E.data[W+1]=E.data[W+2]=$,E.data[W+3]=255}I.putImageData(E,0,0);let z=new wn(M);return z.wrapS=z.wrapT=Qe,z}),m=new k(...rs.sky.sun.dir).normalize(),g=0,v=(T,P,M,I)=>{let E=s(new Te({uniforms:{uT:{value:0},uN:{value:x},uSun:{value:m},uOp:{value:I}},vertexShader:"varying vec2 vW; varying vec3 vP; void main(){ vec4 wp = modelMatrix*vec4(position,1.0); vW = wp.xz; vP = wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp; }",fragmentShader:`uniform float uT; uniform sampler2D uN; uniform vec3 uSun; uniform float uOp; varying vec2 vW; varying vec3 vP;
            void main(){
              vec2 p = vW * ${P.toFixed(4)};
              float a = texture2D(uN, p + vec2(uT*${M.toFixed(4)}, uT*${(M*.4).toFixed(4)})).r;
              float b = texture2D(uN, p*2.7 + vec2(-uT*${(M*1.7).toFixed(4)}, 0.0) + a*0.2).r;
              float d = a*0.7 + b*0.45;
              float dens = smoothstep(0.38, 0.72, d);
              vec3 vdir = normalize(vP - cameraPosition);
              float s = max(dot(vdir, normalize(vec3(uSun.x, -uSun.y*0.2, uSun.z))), 0.0);
              vec3 lit = mix(vec3(0.95, 0.62, 0.6), vec3(1.25, 0.95, 0.75), smoothstep(0.55, 0.85, d));
              lit += vec3(1.0, 0.55, 0.25) * pow(s, 6.0) * 0.8;
              vec3 shade = vec3(0.55, 0.45, 0.62);
              vec3 col = mix(shade, lit, smoothstep(0.45, 0.8, d));
              float dist = length(vP.xz - cameraPosition.xz);
              float fade = 1.0 - smoothstep(180.0, 280.0, dist);
              gl_FragColor = vec4(col, dens * uOp * fade);
              #include <tonemapping_fragment>
              #include <colorspace_fragment>
            }`,transparent:!0,depthWrite:!1,fog:!1})),z=o(new Ae(700,700),E);return z.rotation.x=-Math.PI/2,z.position.y=T,z.renderOrder=-4+g++,i.push((H,V)=>{E.uniforms.uT.value=V}),z};v(c-30,.006,.004,.9),v(c-14,.011,.007,.75);let b=s(Yp()),_=[];for(let[T,P]of p(16,6,50)){let M=s(new Pi({map:b,color:new ht(1.05,.86,.8),transparent:!0,depthWrite:!1,opacity:.85})),I=new Ki(M),E=8+a()*14;I.scale.set(E*1.6,E,1),I.position.set(T,c-6-a()*14,P),I.renderOrder=-1,e.add(I),_.push({s:I,v:.3+a()*.5,x0:T})}i.push((T,P)=>{for(let M of _)M.s.position.x=M.x0+Math.sin(P*.02*M.v+M.x0)*6});let N=t.bank.get("grass"),C=t.bank.get("rock"),D=[],F=[],A=[],w=[],y=[];for(let[T,P]of p(7,10,40)){let M=5+a()*9,I=c-2-a()*14+(a()<.3?10:0),E=new Dt(M,M*.96,1.2,9);E.translate(T,I-.6,P),D.push(E);let z=Tl(M*1.6,M*1.6,M*1.4,Math.floor(a()*1e6));z.translate(T,I-1.2,P),F.push(z);let H=1+Math.floor(a()*3);for(let V=0;V<H;V++){let W=T+(a()-.5)*M,$=P+(a()-.5)*M,q=1.5+a()*2;A.push(new Dt(.18,.3,q,6).translate(W,I+q/2,$)),w.push(new Xa(1.2+a()*1.2,0).translate(W,I+q+.8,$))}a()<.6&&y.push([T+M*.9,I-.4,P,M])}o(Wn(D.map(T=>T.toNonIndexed())),N),D.forEach(T=>T.dispose()),o(Wn(F),C),F.forEach(T=>T.dispose()),A.length&&(o(Wn(A.map(T=>T.toNonIndexed())),s(new ee({color:5913124,roughness:.9}))),o(Wn(w.map(T=>T.index?T.toNonIndexed():T)),s(new ee({color:6261306,roughness:.85,flatShading:!0}))),A.forEach(T=>T.dispose()),w.forEach(T=>T.dispose()));let R=s(Dr()),S=s(new fe({map:R,color:new ht(1.2,1.2,1.35),transparent:!0,depthWrite:!1,side:Ye,fog:!1}));for(let[T,P,M,I]of y){let E=o(new Ae(2+I*.2,30,1,8),S);E.position.set(T+.4,P-15,M),E.rotation.y=Math.PI/2}i.push((T,P)=>{R.offset.y=P*.9%1});break}}return{group:e,dispose:n,update:(x,m)=>{for(let g of i)g(x,m)}}}function rm(r,t,e,n,i){let s=new Me,o=[],a=(h,d,u)=>{let f=new At(h,d);return f.position.y=u,f.castShadow=!0,s.add(f),o.push(h),f},l=2.45,c=null;switch(r){case"gas":{a(new Dt(.06,.12,2.6,10),t.darkSteel,1.3),a(new Dt(.24,.18,.55,8,1,!0),t.brass,2.85).castShadow=!1,a(new Cs(.36,.3,8),t.darkSteel,3.25),a(new je(.16,16,12),t.glow,2.85).castShadow=!1,l=2.85;break}case"cage":{a(new Wt(.16,2.3,.16),e.get("iron2"),1.15),a(new Wt(.8,.12,.16),e.get("iron2"),2.3).position.x=.32;let h=a(new Dt(.22,.22,.42,6,1,!0),t.darkSteel,2);h.position.x=.62,h.castShadow=!1;let d=a(new je(.15,14,10),t.glow,2);d.position.x=.62,d.castShadow=!1,l=2,s.userData.bx=.62;break}case"crystal":{a(new Dt(.25,.4,.8,7),e.get("caveRock"),.4);let h=im();o.push(h);let d=new Je({color:660516,emissive:new ht(.3,1.2,2.2),emissiveIntensity:1.5,roughness:.05,clearcoat:1});for(let u=0;u<3;u++){let f=new At(h,d);f.position.set((u-1)*.18,.75,u%2*.12),f.rotation.z=(u-1)*.35,f.scale.set(.3,u===1?1.4:.9,.3),s.add(f)}s.userData.ownMat=d,l=1.5,c=5953791;break}case"neon":{let h=i%2===0;a(new Dt(.07,.09,2.6,8),t.darkSteel,1.3);let d=a(new Dt(.07,.07,1.6,8),e.get(h?"neonPink":"neonCyan"),2);d.position.x=.18,d.castShadow=!1,l=2,c=h?16732080:5234943;break}case"toro":{let h=e.get("marble");a(new Dt(.42,.5,.25,6),h,.12),a(new Dt(.12,.16,1.2,6),h,.85),a(new Dt(.36,.3,.16,6),h,1.5);let d=a(new Dt(.28,.28,.5,6),t.glowDim,1.82);d.castShadow=!1,a(new Cs(.62,.42,6),h,2.28),a(new je(.1,8,6),h,2.55),l=1.82;break}default:a(new Dt(.07,.09,2.2,10),t.brass,1.1),a(new Dt(.2,.26,.5,6,1,!0),t.darkSteel,2.45).castShadow=!1,a(new Cs(.32,.25,6),t.brass,2.82),a(new je(.15,16,12),t.glow,2.45).castShadow=!1}return s.userData.bulbY=l,s.userData.col=c,s.userData.geos=o,s}var Lb=9.37,om=new k(0,1,0);function am(r,t){let e=r.el,n=a=>(t.dispose.push(a),a),i=(a,l,c,h=!0,d=!0)=>{let u=new At(n(l),c);return u.castShadow=h,u.receiveShadow=d,a.add(u),u},s=(a,l,c,h)=>i(t.stageG,a,l,c,h),o=a=>({x0:Math.min(a[0],a[2]),x1:Math.max(a[0],a[2]),z0:Math.min(a[1],a[3]),z1:Math.max(a[1],a[3])});switch(r.type){case"water":{let a=o(e.r),l=a.x1-a.x0,c=a.z1-a.z0,h=(a.x0+a.x1)/2,d=(a.z0+a.z1)/2,u=Math.min(48,Math.ceil(l/.4)),f=Math.min(48,Math.ceil(c/.4)),p=n(new Ae(l,c,u,f).rotateX(-Math.PI/2).translate(h,0,d)),x=p.attributes.position,m=Float32Array.from(x.array),g=t.bank.tex("waterN",()=>Xp(t.renderer)),v=n(g.clone());v.needsUpdate=!0,v.repeat.set(l/5,c/5);let b=t.theme==="crystal",_=n(new Je({color:b?2067104:5945560,roughness:.03,metalness:0,transparent:!0,opacity:b?.78:.7,normalMap:v,normalScale:new lt(.45,.45),envMapIntensity:1.7,clearcoat:1,clearcoatRoughness:.05,emissive:b?new ht(.02,.18,.24):new ht(.02,.06,.1),depthWrite:!1})),N=s(p,_,!1,!1);N.renderOrder=2;let C=t.game.zones.find(w=>w.th===r),D=e.y+(r.depth||.5),F=e.y+.95,A=e.flow||[0,0];if(t.anim.push((w,y)=>{let R=x.array;for(let S=0;S<x.count;S++){let T=m[S*3],P=m[S*3+2],M=C.level(T,P)+.035*Math.sin(T*1.7+y*2.3+P*.4)*Math.cos(P*1.3-y*1.9);R[S*3+1]=Math.min(F,Math.max(e.y-.3,M))}x.needsUpdate=!0,v.offset.x-=(A[0]*.05+r.sv[0]*.02)*w,v.offset.y+=(A[1]*.05+r.sv[1]*.02)*w+.004*w}),e.flow){let w=Math.abs(A[0])>=Math.abs(A[1]),y=Math.sign(w?A[0]:A[1]),R=w?y>0?a.x1:a.x0:null,S=w?null:y>0?a.z1:a.z0,T=w?a.z0:a.x0,P=w?a.z1:a.x1,M=14,I=[],E=[],z=[];for(let q=0;q<=M;q++){let j=q/M,et=.15+1.8*Math.sqrt(j),nt=-18*Math.pow(j,1.3);for(let xt of[T,P])w?I.push(R+y*et,D+nt,xt):I.push(xt,D+nt,S+y*et),E.push(xt===T?0:(P-T)/3,j*4)}for(let q=0;q<M;q++){let j=q*2;z.push(j,j+2,j+1,j+1,j+2,j+3)}let H=n(new be);H.setAttribute("position",new oe(I,3)),H.setAttribute("uv",new oe(E,2)),H.setIndex(z);let V=n(Dr()),W=n(new fe({map:V,color:b?new ht(.7,1.4,1.6):new ht(1.1,1.2,1.35),transparent:!0,depthWrite:!1,side:Ye,opacity:.85})),$=s(H,W,!1,!1);$.renderOrder=3,t.anim.push((q,j)=>{if(V.offset.y+=q*1.6,Math.random()<q*10){let et=T+Math.random()*(P-T),nt=w?[R+y*.4,D,et]:[et,D,S+y*.4];t.FX.spawn(nt[0],nt[1],nt[2],{vx:w?y*1.2:0,vy:.6,vz:w?0:y*1.2,life:.9,size:.35,col:[.7,.9,1.1],grav:-6,drag:.6})}})}break}case"magnet":{let a=o(e.r),l=a.x1-a.x0,c=a.z1-a.z0,h=(a.x0+a.x1)/2,d=(a.z0+a.z1)/2,u=e.mode==="rot",f=n(qp(t.renderer,e.mode));f.wrapS=f.wrapT=Qe,f.repeat.set(l/2,c/2);let p=new ht(u?1740031:16722554),x=n(new ee({map:f,roughness:.32,metalness:.65,emissive:p,emissiveIntensity:.05,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));s(new Ae(l,c).rotateX(-Math.PI/2),x,!1,!0).position.set(h,e.y+.012,d);let g=n(new fe({color:u?new ht(.3,1.4,2.8):new ht(2.8,.4,1.4)}));for(let[T,P,M,I]of[[l,.08,h,a.z0+.04],[l,.08,h,a.z1-.04],[.08,c,a.x0+.04,d],[.08,c,a.x1-.04,d]])s(new Wt(T,.03,P),g,!1,!1).position.set(M,e.y+.02,I);let v=n(t.arrowTex.clone());v.needsUpdate=!0,v.wrapT=Qe;let b=u?new ht(.35,1.5,2.6):new ht(2.6,.5,1.5),_=n(new fe({map:v,color:b.clone(),transparent:!0,depthWrite:!1,blending:Ze})),N=[];for(let T=a.x0+1;T<a.x1-.5;T+=2)for(let P=a.z0+1;P<a.z1-.5;P+=2)N.push([T,P]);let C=n(new Ae(1.1,1.1).rotateX(-Math.PI/2)),D=new hi(C,_,N.length);D.renderOrder=4,D.frustumCulled=!1,t.stageG.add(D);let F=new le,A=new $e,w=new k,y=new k,R=0,S=0;t.anim.push((T,P)=>{let M=r.pull[0],I=r.pull[1],E=Math.hypot(M,I),z=Math.min(1,E/Lb);if(S+=(z-S)*Math.min(1,T*8),E>.3){let $=Math.atan2(-M,-I)-R;$=Math.atan2(Math.sin($),Math.cos($)),R+=$*Math.min(1,T*10)}A.setFromAxisAngle(om,R);let H=.55+.45*S;N.forEach(([W,$],q)=>{F.compose(w.set(W,e.y+.04,$),A,y.set(H,1,H)),D.setMatrixAt(q,F)}),D.instanceMatrix.needsUpdate=!0,v.offset.y=-(P*(.4+1.4*S)%1);let V=r.on?1.4:1;_.color.copy(b).multiplyScalar((.18+.82*S)*V),x.emissiveIntensity=.04+.12*S*V});break}case"belt":{let a=o(e.r),l=(a.x0+a.x1)/2,c=(a.z0+a.z1)/2,[h,d]=e.dir,u=Math.abs(h)>Math.abs(d),f=u?a.x1-a.x0:a.z1-a.z0,p=u?a.z1-a.z0:a.x1-a.x0,x=n(t.bank.tex("belt",()=>Wp(t.renderer)).map.clone());x.needsUpdate=!0,x.wrapS=x.wrapT=Qe,x.repeat.set(p/1,f/1);let m=n(new ee({map:x,roughness:.75,metalness:.2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),g=s(new Ae(p,f).rotateX(-Math.PI/2),m,!1,!0);g.position.set(l,e.y+.014,c),g.rotation.y=Math.atan2(-h,-d);let v=t.bank.get("hazard");for(let _ of[-1,1]){let N=new Dt(.16,.16,p,14).rotateZ(Math.PI/2),C=s(N,t.M.steel,!1,!0);C.position.set(l+(u?_*f/2:0),e.y+0,c+(u?0:_*f/2)),u?C.rotation.y=Math.PI/2:C.rotation.y=0,s(new Wt(u?f:.12,.05,u?.12:f),v,!1,!0).position.set(l+(u?0:_*(p/2-.06)),e.y+.03,c+(u?_*(p/2-.06):0))}let b=e.speed??3;t.anim.push(_=>{x.offset.y-=b*_});break}case"block":{let[a,l,c]=e.s,h=t.bank.tex("crate",()=>Vp(t.renderer)),d=t.bank.tex("crateMat",()=>new ee({map:h,roughness:.78})),u=n(new ks(a,l,c,2,.06)),f=new At(u,d);f.castShadow=f.receiveShadow=!0,t.stageG.add(f),t.dyn.push(()=>{f.position.copy(r.body.position)});break}case"barrel":{let a=t.bank.tex("barrel",()=>Gp(t.renderer)),l=t.bank.tex("barrelMat",()=>new ee({map:a,metalness:.55,roughness:.55})),c=t.bank.tex("barrelCap",()=>new ee({color:2759186,emissive:new ht(1.6,.45,.08),emissiveIntensity:1,roughness:.4,metalness:.3})),h=new Me;t.stageG.add(h);let d=i(h,new Dt(e.r,e.r,e.len,36,1),[l,c,c]);e.axis==="x"?d.rotation.z=Math.PI/2:d.rotation.x=Math.PI/2;for(let u of[-1,1]){let f=i(h,new Rn(e.r*.98,.05,8,36),t.M.darkSteel,!0,!1);e.axis==="x"?(f.rotation.y=Math.PI/2,f.position.x=u*(e.len/2-.02)):f.position.z=u*(e.len/2-.02)}t.dyn.push(()=>{h.position.copy(r.body.position),h.quaternion.copy(r.body.quaternion)});break}case"marbles":{let a=t.bank.tex("marbleSwirl",()=>Jp()),l=t.bank.tex("marbleMat",()=>new Je({map:a,roughness:.06,metalness:0,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.5,emissive:1118481})),c=n(new je(r.rad,20,14)),h=r.bodies.length,d=new hi(c,l,h);d.castShadow=!0,d.receiveShadow=!0,d.frustumCulled=!1;let u=[0,.08,.15,.33,.5,.58,.72,.85],f=new ht;for(let _=0;_<h;_++)f.setHSL(u[_%u.length],.8,.58),d.setColorAt(_,f);t.stageG.add(d);let p=r.bodies.map(_=>t.game.movables.find(N=>N.body===_)),x=new le,m=new $e,g=new k,v=new k(1,1,1),b=new k(0,0,0);t.dyn.push(()=>{for(let _=0;_<h;_++){let N=r.bodies[_],C=p[_]&&p[_].gone;x.compose(g.set(N.position.x,N.position.y,N.position.z),m.set(N.quaternion.x,N.quaternion.y,N.quaternion.z,N.quaternion.w),C?b:v),d.setMatrixAt(_,x)}d.instanceMatrix.needsUpdate=!0});break}case"scale":{let a=o(e.r),l=a.x1-a.x0,c=a.z1-a.z0,h=(a.x0+a.x1)/2,d=(a.z0+a.z1)/2;s(new Wt(l-.1,.04,c-.1),t.M.darkSteel,!1,!0).position.set(h,e.y+.02,d);for(let[A,w,y,R]of[[l,.14,h,a.z0+.07],[l,.14,h,a.z1-.07],[.14,c,a.x0+.07,d],[.14,c,a.x1-.07,d]])s(new Wt(A,.1,w),t.M.brass,!1,!0).position.set(y,e.y+.05,R);let f=a.x1+.35,p=a.z0+.4;s(new Dt(.09,.12,2,10),t.M.brass).position.set(f,e.y+1,p);let m=n(Kp()),g=n(new ee({map:m,roughness:.4,emissive:16777215,emissiveMap:m,emissiveIntensity:.35}));s(new Qi(.62,40),g,!1,!1).position.set(f,e.y+2.35,p+.06),s(new Rn(.64,.06,8,40),t.M.brassHi,!0,!1).position.set(f,e.y+2.35,p+.06),s(new Dt(.66,.66,.1,40).rotateX(Math.PI/2),t.M.darkSteel).position.set(f,e.y+2.35,p);let N=s(new Wt(.05,.5,.02).translate(0,.22,0),n(new fe({color:new ht(2.2,.3,.2)})),!1,!1);N.position.set(f,e.y+2.35,p+.1);let C=n(new ee({color:1706502,emissive:16726554,emissiveIntensity:.8}));s(new je(.13,14,10),C,!1,!1).position.set(f,e.y+3.1,p);let F=0;t.anim.push((A,w)=>{let y=Math.min(1.1,r.load/e.need);F+=(y-F)*Math.min(1,A*5),N.rotation.z=2.3-F*4.6/1.1,r.done?(C.emissive.setHex(4259680),C.emissiveIntensity=3):C.emissiveIntensity=.5+.5*Math.sin(w*4)});break}case"leveldoor":{let[a,l,c]=e.s,h=new Me;t.stageG.add(h);let d=t.bank.tex("shutter",()=>new ee({color:5923436,metalness:.85,roughness:.38}));i(h,new ks(a,l,c,2,.05),d);for(let C=0;C<4;C++)i(h,new Wt(a+.02,.06,c+.06),t.M.darkSteel,!1,!1).position.y=-l/2+(C+.5)*l/4;t.dyn.push(()=>{h.position.copy(r.body.position)});let u=e.p[1]+l+.55;for(let C of[-1,1])s(new Wt(.3,l+1.2,.5),t.M.brass).position.set(e.p[0]+C*(a/2+.15),e.p[1]+(l+1.2)/2-.05,e.p[2]);s(new Wt(a+.6,.3,.5),t.M.darkSteel).position.set(e.p[0],u,e.p[2]),s(new Dt(.13,.13,2.4,16,1,!0).rotateZ(Math.PI/2),n(new Je({color:10485680,emissive:1739312,emissiveIntensity:.6,transparent:!0,opacity:.55,roughness:.05,clearcoat:1})),!1,!1).position.set(e.p[0],u+.35,e.p[2]+.1);let x=n(new fe({color:new ht(1.8,2.2,1.6)})),m=s(new je(.1,12,8),x,!1,!1);m.scale.set(1.6,.8,.8),s(new Wt(.03,.32,.3),t.M.brass,!1,!1).position.set(e.p[0],u+.35,e.p[2]+.1);let v=n(new fe({color:new ht(.4,2.2,.6)})),b=s(new Wt(1,.08,.06).translate(.5,0,0),v,!1,!1);b.position.set(e.p[0]-(a-.4)/2,u-.02,e.p[2]+.29);let _=e.hold??1.1,N=e.keep??3.2;t.anim.push(()=>{let C=t.game.tilt[0],D=t.game.tilt[1];m.position.set(e.p[0]+Math.max(-1.05,Math.min(1.05,-C*2.2)),u+.35+.02,e.p[2]+.1+Math.max(-.05,Math.min(.05,-D*.1)));let F=Math.hypot(C,D)<.14;x.color.setRGB(F?.6:2.4,F?2.6:1.6,F?.8:.4);let A,w;r.open?(A=Math.max(0,r.timer/N),w=[2.6,1.6,.3]):(A=r.hold/_,w=[.4,2.2,.6]),b.scale.x=Math.max(.001,A*(a-.4)),v.color.setRGB(...w)});break}case"blade":{let a=e.w??1.8,l=new Me;t.stageG.add(l);let c=new Is;c.moveTo(-a/2,.36),c.lineTo(a/2,.36),c.quadraticCurveTo(a*.52,-.2,a*.18,-.48),c.quadraticCurveTo(0,-.62,-a*.18,-.48),c.quadraticCurveTo(-a*.52,-.2,-a/2,.36);let h=new Er(c,{depth:.06,bevelEnabled:!0,bevelThickness:.04,bevelSize:.06,bevelSegments:2,curveSegments:18});h.translate(0,0,-.03);let d=i(l,h,t.bank.tex("bladeMat",()=>new Je({color:14212580,metalness:1,roughness:.16,clearcoat:.6})));e.axis==="x"&&(d.rotation.y=Math.PI/2);let u=i(l,new Dt(.2,.2,.3,16).rotateX(Math.PI/2),t.M.brass);u.position.y=.4,e.axis==="x"&&(u.rotation.y=Math.PI/2);let f=i(l,new Wt(.12,e.len-.3,.12),t.M.darkSteel);f.position.y=(e.len+.3)/2,t.dyn.push(()=>{l.position.copy(r.body.position),l.quaternion.copy(r.body.quaternion)});let p=e.len*Math.sin(Math.min(1.4,e.amp+.6))+a/2+.8,[x,m,g]=e.p,v=e.axis;t.pushStatic("dark",new Wt(v==="z"?p*2+.6:.5,.5,v==="z"?.5:p*2+.6),[x,m+.25,g]);for(let b of[-1,1]){let _=x+(v==="z"?b*p:0),N=g+(v==="x"?b*p:0);t.pushStatic("darkSteel",new Dt(.18,.24,m+40,10),[_,m-(m+40)/2,N]),t.pushStatic("brass",new Wt(.6,.15,.6),[_,m+.55,N])}t.pushStatic("brass",new Dt(.3,.3,.7,16).rotateX(v==="z"?Math.PI/2:0).rotateZ(v==="x"?Math.PI/2:0),[x,m,g]);break}case"rope":{let a=r.planks.length,l=r.w,c=r.len,h=t.bank.tex("ropePlank",()=>t.M.plank(2,2)),d=n(new Wt(c*.96,.17,l)),u=new hi(d,h,a);u.castShadow=!0,u.receiveShadow=!0,u.frustumCulled=!1,t.stageG.add(u);let f=t.bank.tex("ropeMat",()=>new ee({color:10123336,roughness:.95})),p=n(new Dt(.05,.05,1,6)),x=(a+2)*2,m=new hi(p,f,x);m.castShadow=!0,m.frustumCulled=!1,t.stageG.add(m);let g=r.A,v=r.B,b=r.perp;for(let T of[g,v])for(let P of[-1,1])t.pushStatic("dark",new Dt(.12,.15,1.6,8),[T.x+b.x*P*(l/2+.1),T.y+.5,T.z+b.z*P*(l/2+.1)]),t.pushStatic("brass",new je(.16,10,8),[T.x+b.x*P*(l/2+.1),T.y+1.32,T.z+b.z*P*(l/2+.1)]);let _=new le,N=new $e,C=new k,D=new k(1,1,1),F=new k,A=new k,w=new k,y=new k,R=[[],[]];for(let T=0;T<2;T++)for(let P=0;P<a+3;P++)R[T].push(new k);let S=new k;t.dyn.push(()=>{for(let P=0;P<a;P++){let M=r.planks[P];N.set(M.quaternion.x,M.quaternion.y,M.quaternion.z,M.quaternion.w),_.compose(C.set(M.position.x,M.position.y,M.position.z),N,D),u.setMatrixAt(P,_);for(let I=0;I<2;I++){let E=I?1:-1;P===0&&R[I][1].copy(S.set(-c/2,.11,E*(l/2-.05)).applyQuaternion(N).add(C)),R[I][P+2].copy(S.set(c/2,.11,E*(l/2-.05)).applyQuaternion(N).add(C))}}u.instanceMatrix.needsUpdate=!0;let T=0;for(let P=0;P<2;P++){let M=P?1:-1;R[P][0].set(g.x+b.x*M*(l/2-.05),g.y+.02,g.z+b.z*M*(l/2-.05)),R[P][a+2].set(v.x+b.x*M*(l/2-.05),v.y+.02,v.z+b.z*M*(l/2-.05));let I=R[P];for(let E=0;E<I.length-1&&T<x;E++){F.copy(I[E]),A.copy(I[E+1]),w.subVectors(A,F);let z=w.length()||.001;N.setFromUnitVectors(om,w.divideScalar(z)),_.compose(C.addVectors(F,A).multiplyScalar(.5),N,y.set(1,z,1)),m.setMatrixAt(T++,_)}}for(;T<x;T++)_.makeScale(0,0,0),m.setMatrixAt(T,_);m.instanceMatrix.needsUpdate=!0});break}default:return!1}return!0}var os=25,lm=22*Math.PI/180,yn=.45,yt=(r=0,t=0,e=0)=>new L(r,t,e),Yn={x:yt(1,0,0),y:yt(0,1,0),z:yt(0,0,1)};function Uu(r,t,e=1,n=new Re){return n.setFromEuler(t*lm*e,0,-r*lm*e,"XYZ"),n}function Bb(r){let t=new Re;return r&&t.setFromEuler(r[0],r[1],r[2],"XYZ"),t}function Db(r){let[t,e,n]=r.a,[i,s,o]=r.b,a=i-t,l=o-n,c=s-e,h=Math.hypot(a,l),d=Math.hypot(h,c)+.5,u=new Re().setFromAxisAngle(Yn.y,Math.atan2(-l,a)),f=new Re().setFromAxisAngle(Yn.z,Math.atan2(c,h)),p=u.mult(f),x=p.vmult(yt(0,1,0));return{c:yt((t+i)/2-x.x*.5,(e+s)/2-x.y*.5,(n+o)/2-x.z*.5),q:p,size:[d,1,r.w]}}function cm(r){let t=new vl;t.broadphase=new dl(t),t.solver.iterations=14,t.allowSleep=!1,t.gravity.set(0,-os,0);let e={ball:new ii("ball"),ground:new ii("ground"),metal:new ii("metal"),ice:new ii("ice"),slide:new ii("slide"),marble:new ii("marble")},n=(y,R,S,T)=>t.addContactMaterial(new Nr(y,R,{friction:S,restitution:T}));n(e.ball,e.ground,.5,.12),n(e.ball,e.metal,.3,.42),n(e.ground,e.ground,.55,.05),n(e.ground,e.metal,.4,.1),n(e.metal,e.metal,.3,.2),n(e.ball,e.ice,.015,.05),n(e.slide,e.ground,0,0),n(e.slide,e.metal,0,.05),n(e.slide,e.ice,0,0),n(e.slide,e.ball,.2,.15),n(e.slide,e.slide,.1,.05),n(e.marble,e.ground,.25,.3),n(e.marble,e.metal,.1,.45),n(e.marble,e.ball,.05,.5),n(e.marble,e.marble,.05,.45),n(e.marble,e.ice,.02,.3),n(e.marble,e.slide,.1,.3);let i=y=>y==="brass"||y==="steel"||y==="enamel"||y==="iron"?e.metal:y==="ice"?e.ice:e.ground,s=[],o=[],a=[],l=[],c=[],h=[],d=[],u=[],f=[],p=yt(0,0,0),x=null,m=1/0,g=yt(),v=(y,R,S,T=.6,P=2.2)=>R.x>Math.min(y[0],y[2])&&R.x<Math.max(y[0],y[2])&&R.z>Math.min(y[1],y[3])&&R.z<Math.max(y[1],y[3])&&R.y>S-T&&R.y<S+P,b=(y,R,S={})=>{let T={body:y,kind:R,spawn:y.position.clone(),spawnQ:y.quaternion.clone(),buoy:S.buoy??.3,mass:y.mass,...S};return u.push(T),T},_=(y,R,S,T,P={})=>{let M=new wt({mass:0,type:wt.STATIC,material:i(T)});return M.addShape(y),M.position.copy(R),S&&M.quaternion.copy(S),Object.assign(M,{userData:P}),t.addBody(M),M};for(let y of r.els)switch(y.t){case"start":p=yt(...y.p);break;case"goal":x=yt(...y.p),o.push({type:"goal",el:y});break;case"screw":a.push({el:y,p:yt(...y.p),got:!1});break;case"check":l.push({el:y,p:yt(...y.p),on:!1});break;case"lamp":o.push({type:"lamp",el:y});break;case"box":{let R=Bb(y.rot),S=_(new an(yt(y.s[0]/2,y.s[1]/2,y.s[2]/2)),yt(...y.p),R,y.m);o.push({type:"static",el:y,body:S}),y.floor&&(m=Math.min(m,y.p[1]+y.s[1]/2));break}case"ramp":{let R=Db(y),S=_(new an(yt(R.size[0]/2,.5,R.size[2]/2)),R.c,R.q,y.m);o.push({type:"ramp",el:y,body:S,pose:R}),m=Math.min(m,y.a[1],y.b[1]);break}case"disc":{let R=_(new Os(y.r,y.r,1,40),yt(y.p[0],y.p[1]-.5,y.p[2]),null,y.m);o.push({type:"disc",el:y,body:R}),m=Math.min(m,y.p[1]);break}case"bumper":{let R=_(new Os(y.r,y.r,1,20),yt(y.p[0],y.p[1]+.5,y.p[2]),null,"steel",{bumper:!0}),S={type:"bumper",el:y,body:R,flash:0};R.userData.thing=S,o.push(S);break}case"seesaw":{let R=y.axis==="x",S=R?yt(y.w/2,.15,y.len/2):yt(y.len/2,.15,y.w/2),T=Yn[y.axis],P=y.p[1],M=P+.4,I=yt(y.p[0],M,y.p[2]),E=new wt({mass:0,type:wt.STATIC});E.position.copy(I),t.addBody(E);let z=new wt({mass:2.2,material:e.ground,angularDamping:.35,linearDamping:.05});z.addShape(new an(S)),z.position.copy(I);let H=Math.asin((M-P+.15)/(y.len/2));z.quaternion.setFromAxisAngle(T,H),t.addBody(z),t.addConstraint(new zs(E,z,{pivotA:yt(),axisA:T,pivotB:yt(),axisB:T}));for(let W of[-1,1]){let $=(y.len/2-.5)*W,q=R?yt(I.x,P-.6,I.z+$):yt(I.x+$,P-.6,I.z),j=R?[y.w+.4,.6,1]:[1,.6,y.w+.4],et=_(new an(yt(j[0]/2,j[1]/2,j[2]/2)),q,null,"brass");o.push({type:"static",el:{t:"box",p:[q.x,q.y,q.z],s:j,m:"brass"},body:et})}o.push({type:"seesaw",el:y,body:z,half:S,pivot:I});let V=T.scale(2.2*os*.6);d.push({pre(){z.torque.vadd(V,z.torque)}});break}case"pendulum":{let R=Yn[y.axis],S=new wt({mass:0,type:wt.STATIC});S.position.set(...y.p),t.addBody(S);let T=6,P=new wt({mass:T,material:e.metal,linearDamping:0,angularDamping:0});P.addShape(new Lr(y.r));let M=Math.sqrt(os/y.len),I=y.amp*Math.cos(y.phase),E=-y.amp*M*Math.sin(y.phase);P.quaternion.setFromAxisAngle(R,I);let z=P.quaternion.vmult(yt(0,-y.len,0));P.position.set(y.p[0]+z.x,y.p[1]+z.y,y.p[2]+z.z),P.angularVelocity.copy(R.scale(E)),P.velocity.copy(R.scale(E).cross(z)),t.addBody(P),t.addConstraint(new zs(S,P,{pivotA:yt(),axisA:R,pivotB:yt(0,y.len,0),axisB:R}));let H=yt(...y.p),V={type:"pendulum",el:y,body:P};o.push(V);let W=yt(),$=yt();d.push({pre(q){P.position.vsub(H,W);let j=t.gravity,et=.5*T*P.velocity.lengthSquared()-T*j.dot(W),nt=-T*os*y.len*Math.cos(y.amp),xt=P.velocity.length();et<nt-2?xt>.3?($.copy(P.velocity),$.scale(T*6/xt,$),P.applyForce($)):($.copy(R.cross(W)),$.normalize(),$.scale(T*6,$),P.applyForce($)):et>nt+40&&xt>.3&&($.copy(P.velocity),$.scale(-T*4/xt,$),P.applyForce($))}});break}case"dominoes":{let[R,S,T]=y.size,M=y.dir[0]===0?yt(R/2,S/2,T/2):yt(T/2,S/2,R/2);for(let I=0;I<y.n;I++){let E=new wt({mass:.6,material:e.ground,angularDamping:.05});E.addShape(new an(M)),E.position.set(y.p[0]+y.dir[0]*y.step*I,y.p[1]+S/2+.002,y.p[2]+y.dir[1]*y.step*I),t.addBody(E),o.push({type:"domino",el:y,body:E,half:M,i:I})}break}case"bridge":{let R=yt(y.w/2,y.len/2,.15),S=y.dir==="-z"?-1:1,T=new wt({mass:0,type:wt.KINEMATIC,material:e.ground,angularDamping:.1});T.addShape(new an(R)),T.position.set(y.p[0],y.p[1]-.3+y.len/2+.001,y.p[2]-S*.15),t.addBody(T);let P=new wt({mass:0,type:wt.STATIC});P.position.set(y.p[0],y.p[1]-.3,y.p[2]),t.addBody(P),t.addConstraint(new zs(P,T,{pivotA:yt(),axisA:Yn.x,pivotB:yt(0,-y.len/2-.001,S*.15),axisB:Yn.x}));let M={type:"bridge",el:y,body:T,half:R,state:"up"};o.push(M);let I=()=>{M.state==="up"&&(M.state="falling",T.type=wt.DYNAMIC,T.mass=3,T.updateMassProperties(),T.velocity.setZero(),T.angularVelocity.setZero(),s.push({type:"bridge"}))};T.addEventListener("collide",V=>{V.body.type===wt.DYNAMIC&&I()});let E=yt(),z=yt(),H=yt();d.push({pre(V,W,$){if(M.state==="up"){let j=$.position.x-y.p[0],et=$.position.z-y.p[2];Math.abs(j)<y.w/2+.6&&Math.abs(et)<1.4&&Math.abs($.position.y-y.p[1])<2&&I();return}T.quaternion.vmult(yt(0,1,0),E);let q=E.z*S;M.state==="falling"&&(q<.75&&(T.quaternion.vmult(yt(0,y.len/2,0),H),z.set(0,0,S*22),T.applyForce(z,H)),q>.97&&(M.state="down",s.push({type:"thud",v:6})))}});break}case"spinner":{let R=new wt({mass:0,type:wt.KINEMATIC,material:e.metal});for(let S=0;S<y.arms;S++){let T=new Re().setFromAxisAngle(Yn.y,Math.PI*S/y.arms);R.addShape(new an(yt(y.len/2,y.h/2,y.w/2)),yt(),T)}R.addShape(new Os(.9,.9,y.h+.4,20),yt(0,.2,0)),R.position.set(y.p[0],y.p[1]+y.h/2+.03,y.p[2]),R.angularVelocity.set(0,y.omega,0),t.addBody(R),o.push({type:"spinner",el:y,body:R});break}case"jump":c.push({el:y,p:yt(...y.p),cd:0}),o.push({type:"jump",el:y});break;case"button":{let R={el:y,p:yt(...y.p),pressed:!1,depth:0};h.push(R),o.push({type:"button",el:y,bt:R});break}case"gate":{let R=new wt({mass:0,type:wt.KINEMATIC,material:e.metal});R.addShape(new an(yt(y.s[0]/2,y.s[1]/2,y.s[2]/2))),R.position.set(y.p[0],y.p[1]+y.s[1]/2,y.p[2]),t.addBody(R);let S={type:"gate",el:y,body:R,open:!1};o.push(S);let T=R.position.y,P=T-y.s[1]-.1;d.push({id:y.id,pre(M){S.open&&R.position.y>P?R.velocity.set(0,-1.6,0):(R.velocity.set(0,0,0),S.open&&(R.position.y=P))},trigger(){S.open||(S.open=!0,s.push({type:"gate"}))}});break}case"water":{let R=y.r,S=(R[0]+R[2])/2,T=(R[1]+R[3])/2,P={type:"water",el:y,s:[0,0],sv:[0,0],cx:S,cz:T,y:y.y,depth:y.depth??.7,inside:!1};o.push(P);let M=yt(...y.flow?[y.flow[0],0,y.flow[1]]:[0,0,0]),I=yt();f.push({th:P,pre(E){let z=Math.max(1,-t.gravity.y),H=y.slosh??.65;for(let V=0;V<2;V++){let $=16*((V===0?t.gravity.x:t.gravity.z)/z*H-P.s[V])-1.6*P.sv[V];P.sv[V]+=$*E,P.s[V]+=P.sv[V]*E}},level(E,z){return P.y+P.depth+P.s[0]*(E-S)+P.s[1]*(z-T)},apply(E,z,H,V){let W=E.position;if(!v(R,W,P.y,1.5,3))return 0;let $=this.level(W.x,W.z),q=Math.max(0,Math.min(1,($-(W.y-z))/(2*z)));if(q<=0)return 0;let j=E.mass,et=E.velocity;return I.set(j*(q*(g.x*1.3+M.x*3+P.sv[0]*9*(y.push??1))-et.x*2.4*q),j*(q*H*os*.9-et.y*2*q),j*(q*(g.z*1.3+M.z*3+P.sv[1]*9*(y.push??1))-et.z*2.4*q)),E.applyForce(I),q}});break}case"magnet":{let R={type:"magnet",el:y,pull:[0,0],on:0};o.push(R);let S=yt();f.push({th:R,apply(T,P,M,I){if(!I)return 0;if(!v(y.r,T.position,y.y,.3,P+.6))return R.on=0,0;let E=y.k??1.25,z=T.mass,H,V;return y.mode==="rot"?(H=-g.z,V=g.x):(H=-g.x,V=-g.z),R.pull[0]=H,R.pull[1]=V,R.on=1,S.set(z*(H*E-g.x),0,z*(V*E-g.z)),T.applyForce(S),1},pre(){y.mode==="rot"?(R.pull[0]=-g.z,R.pull[1]=g.x):(R.pull[0]=-g.x,R.pull[1]=-g.z)}});break}case"belt":{let R={type:"belt",el:y};o.push(R);let[S,T]=y.dir,P=y.speed??3,M=yt();f.push({th:R,apply(I,E){if(!v(y.r,I.position,y.y,.3,E+.35))return 0;let z=I.velocity,H=z.x*S+z.z*T,V=Math.max(-5,Math.min(5,(P-H)*4))*I.mass;return M.set(S*V,0,T*V),I.applyForce(M),1}});break}case"block":{let[R,S,T]=y.s,P=new wt({mass:y.mass??6,material:e.slide,linearDamping:.08});P.addShape(new an(yt(R/2,S/2,T/2))),P.position.set(y.p[0],y.p[1]+S/2+.01,y.p[2]),P.angularFactor.set(0,0,0),y.axis==="x"?P.linearFactor.set(1,1,0):y.axis==="z"&&P.linearFactor.set(0,1,1),t.addBody(P);let M={type:"block",el:y,body:P};o.push(M),b(P,"block",{buoy:.25,R:S/2});let I=yt();d.push({pre(E){let z=P.velocity,H=Math.hypot(z.x,z.z),V=Math.hypot(g.x*P.linearFactor.x,g.z*P.linearFactor.z);if(H<.08&&V<.26*os){z.x=0,z.z=0,I.set(-g.x*P.mass,0,-g.z*P.mass),P.applyForce(I);return}if(H<1e-4)return;let W=Math.min(.07*os*P.mass,H*P.mass/E*.5);I.set(-z.x/H*W,0,-z.z/H*W),P.applyForce(I)}}),P.addEventListener("collide",E=>{let z=Math.abs(E.contact.getImpactVelocityAlongNormal());z>2&&E.body!==N&&s.push({type:"thud",v:Math.min(8,z)})});break}case"barrel":{let R=new wt({mass:y.mass??2.5,material:e.ground,linearDamping:.05,angularDamping:.05}),S=new Os(y.r,y.r,y.len,20),T=new Re;y.axis==="x"?T.setFromAxisAngle(Yn.z,Math.PI/2):T.setFromAxisAngle(Yn.x,Math.PI/2),R.addShape(S,yt(),T),R.position.set(y.p[0],y.p[1]+y.r+.02,y.p[2]),y.axis==="x"?(R.angularFactor.set(1,0,0),R.linearFactor.set(y.lock?0:1,1,1)):(R.angularFactor.set(0,0,1),R.linearFactor.set(1,1,y.lock?0:1)),t.addBody(R);let P={type:"barrel",el:y,body:R};o.push(P),b(R,"barrel",{buoy:1.4,R:y.r}),R.addEventListener("collide",M=>{let I=Math.abs(M.contact.getImpactVelocityAlongNormal());I>3&&s.push({type:"hit",v:I,metal:!0})});break}case"marbles":{let R=y.rad??.2,S=y.r,T=[];for(let P=0;P<y.n;P++){let M=new wt({mass:y.mass??.14,material:e.marble,linearDamping:.12,angularDamping:.1});M.addShape(new Lr(R));let I=Math.max(1,Math.floor((Math.abs(S[2]-S[0])-R*.6)/(R*2.3))),E=Math.max(1,Math.floor((Math.abs(S[3]-S[1])-R*.6)/(R*2.3))),z=P%I,H=Math.floor(P/I);M.position.set(Math.min(S[0],S[2])+R*1.3+z*R*2.3+Math.floor(H/E)%2*R*.5,y.y+R+.02+Math.floor(H/E)*R*2.1,Math.min(S[1],S[3])+R*1.3+H%E*R*2.3),t.addBody(M),T.push(M),b(M,"marble",{buoy:.45,R,keep:y.keep!==!1})}o.push({type:"marbles",el:y,bodies:T,rad:R});break}case"scale":{let R={type:"scale",el:y,load:0,done:!1};o.push(R),f.push({th:R,pre(){let S=0;for(let T of u)!T.gone&&v(y.r,T.body.position,y.y,.2,1.5)&&(S+=T.mass);if(R.load+=(S-R.load)*.1,!R.done&&S>=y.need){R.done=!0,s.push({type:"button"});for(let T of d)T.id===y.id&&T.trigger()}}});break}case"leveldoor":{let R=new wt({mass:0,type:wt.KINEMATIC,material:e.metal});R.addShape(new an(yt(y.s[0]/2,y.s[1]/2,y.s[2]/2))),R.position.set(y.p[0],y.p[1]+y.s[1]/2,y.p[2]),t.addBody(R);let S={type:"leveldoor",el:y,body:R,hold:0,open:0,timer:0};o.push(S);let T=R.position.y,P=T-y.s[1]-.05,M=y.hold??1.1,I=y.keep??3.2;d.push({pre(E){let z=Math.hypot(C.tilt[0],C.tilt[1]);S.timer>0?(S.timer-=E,S.timer<=0&&(S.hold=0,s.push({type:"gate",close:!0}))):(S.hold=z<.14?Math.min(M,S.hold+E):Math.max(0,S.hold-E*2.5),S.hold>=M&&(S.timer=I,s.push({type:"gate"}))),S.open=S.timer>0?1:0;let H=S.open?P:T,V=H-R.position.y,W=Math.abs(V)<.02?0:Math.sign(V)*(S.open?5:2.2);W===0&&(R.position.y=H);let $=N.position;if(!S.open&&W>0&&Math.abs($.x-y.p[0])<y.s[0]/2+yn&&Math.abs($.z-y.p[2])<y.s[2]/2+yn&&$.y<T+y.s[1]/2+1){R.velocity.set(0,0,0),S.timer=.3;return}R.velocity.set(0,W,0)}});break}case"blade":{let R=Yn[y.axis],S=new wt({mass:0,type:wt.STATIC});S.position.set(...y.p),t.addBody(S);let T=5,P=new wt({mass:T,material:e.metal,linearDamping:0,angularDamping:0}),M=y.w??1.8;P.addShape(y.axis==="z"?new an(yt(M/2,.42,.07)):new an(yt(.07,.42,M/2))),P.quaternion.setFromAxisAngle(R,y.amp*Math.cos(y.phase??0));let I=P.quaternion.vmult(yt(0,-y.len,0));P.position.set(y.p[0]+I.x,y.p[1]+I.y,y.p[2]+I.z),t.addBody(P),t.addConstraint(new zs(S,P,{pivotA:yt(),axisA:R,pivotB:yt(0,y.len,0),axisB:R}));let E={type:"blade",el:y,body:P,center:0};o.push(E);let z=yt(...y.p),H=yt(),V=yt(),W=yt(),$=y.axis==="z"?yt(1,0,0):yt(0,0,1),q=y.gain??2.6;d.push({pre(j){let et=t.gravity.dot($)*(q-1);W.copy(t.gravity),W.vadd($.scale(et),W),V.copy($),V.scale(et*T,V),P.applyForce(V),E.center=Math.atan2(W.dot($),-W.y),P.position.vsub(z,H);let nt=.5*T*P.velocity.lengthSquared()-T*W.dot(H),xt=-T*W.length()*y.len*Math.cos(y.amp),Bt=P.velocity.length();nt<xt-2?Bt>.3?(V.copy(P.velocity),V.scale(T*7/Bt,V),P.applyForce(V)):(V.copy(R.cross(H)),V.normalize(),V.scale(T*7,V),P.applyForce(V)):nt>xt+30&&Bt>.3&&(V.copy(P.velocity),V.scale(-T*5/Bt,V),P.applyForce(V))}}),P.addEventListener("collide",j=>{j.body===N&&s.push({type:"blade"})});break}case"rope":{let R=yt(...y.a),S=yt(...y.b),T=Math.hypot(S.x-R.x,S.z-R.z),P=y.n??10,M=y.w??2.2,I=y.slack??1.025,E=yt((S.x-R.x)/T,0,(S.z-R.z)/T),z=yt(-E.z,0,E.x),H=T*I,V=H/P,W=.05,$=V-W,q=Math.sqrt(3*T*(H-T)/8),j=Math.atan2(-E.z,E.x),et=[],nt=Gt=>-4*q*Gt*(1-Gt);for(let Gt=0;Gt<P;Gt++){let it=(Gt+.5)/P,ut=new wt({mass:y.mass??.9,material:e.ground,linearDamping:.25,angularDamping:.4});ut.addShape(new an(yt($/2,.09,M/2)));let G=Math.atan2(nt(it+.5/P)-nt(it-.5/P),T/P),Ft=new Re().setFromAxisAngle(Yn.y,j),ft=new Re().setFromAxisAngle(Yn.z,G);ut.quaternion.copy(Ft.mult(ft)),ut.position.set(R.x+E.x*T*it,R.y-.09+nt(it),R.z+E.z*T*it),t.addBody(ut),et.push(ut)}let xt=Gt=>{let it=new wt({mass:0,type:wt.STATIC});return it.position.copy(Gt),t.addBody(it),it},Bt=xt(yt(R.x,R.y-.09,R.z)),Vt=xt(yt(S.x,S.y-.09,S.z));for(let Gt of[-1,1]){let it=z.scale(Gt*(M/2-.05)),ut=G=>yt(G*($/2+W/2),0,Gt*(M/2-.05));t.addConstraint(new Us(Bt,yt(it.x,0,it.z),et[0],ut(-1),400));for(let G=0;G<P-1;G++)t.addConstraint(new Us(et[G],ut(1),et[G+1],ut(-1),400));t.addConstraint(new Us(Vt,yt(it.x,0,it.z),et[P-1],ut(1),400))}o.push({type:"rope",el:y,planks:et,len:$,w:M,A:R,B:S,perp:z,dir:E}),m=Math.min(m,R.y-q);break}case"mover":{let R=new wt({mass:0,type:wt.KINEMATIC,material:e.ground});R.addShape(new an(yt(y.s[0]/2,y.s[1]/2,y.s[2]/2)));let S=yt(...y.a),T=yt(...y.b);R.position.copy(S),t.addBody(R),o.push({type:"mover",el:y,body:R});let P=2*(y.travel+y.wait),M=(E,z)=>{let H=(E%P+P)%P,V;return H<y.wait?V=0:H<y.wait+y.travel?V=(H-y.wait)/y.travel:H<2*y.wait+y.travel?V=1:V=1-(H-2*y.wait-y.travel)/y.travel,V=V*V*(3-2*V),z.set(S.x+(T.x-S.x)*V,S.y+(T.y-S.y)*V,S.z+(T.z-S.z)*V),z},I=yt();d.push({pre(E,z){M(z+E,I),R.velocity.set((I.x-R.position.x)/E,(I.y-R.position.y)/E,(I.z-R.position.z)/E)}}),y.lift&&(m=Math.min(m,y.a[1]+y.s[1]/2));break}}let N=new wt({mass:1,material:e.ball,linearDamping:.04,angularDamping:.06});N.addShape(new Lr(yn)),t.addBody(N),N.addEventListener("collide",y=>{let R=Math.abs(y.contact.getImpactVelocityAlongNormal()),S=y.body.userData||{};if(S.bumper){let T=yt(N.position.x-y.body.position.x,0,N.position.z-y.body.position.z);T.normalize(),N.velocity.x=T.x*11,N.velocity.z=T.z*11,S.thing.flash=1,s.push({type:"bumper"})}else R>1.2&&s.push({type:"hit",v:R,metal:y.body.material===e.metal})});let C={world:t,ball:N,things:o,items:a,checks:l,goal:x,start:p,def:r,events:s,respawn:yt(),time:0,falls:0,goalReached:!1,minY:m-14,tilt:[0,0]},D=y=>{N.position.set(y.x,y.y+yn+.05,y.z),N.velocity.setZero(),N.angularVelocity.setZero(),N.quaternion.set(0,0,0,1)};C.respawn.copy(p),D(p);let F=new Re,A=yt(0,-os,0),w=yt();return C.setTilt=(y,R)=>{C.tilt[0]=y,C.tilt[1]=R,Uu(y,R,1,F),F.conjugate(F),F.vmult(A,t.gravity)},C.movables=u,C.zones=f,C.step=y=>{let R=C.time;g.set(t.gravity.x,0,t.gravity.z);for(let M of d)M.pre(y,R,N);for(let M of f)M.pre&&M.pre(y);let S=0;for(let M of f)if(M.apply){let I=M.apply(N,yn,.32,!0);M.th.type==="water"&&(S=Math.max(S,I));for(let E of u)E.gone||M.apply(E.body,E.R,E.buoy,!1)}if(S>.15&&!C.wet){let M=N.velocity.length();s.push({type:"splash",v:M,p:N.position.clone()})}C.wet=S>.15?S:0,t.step(y);for(let M of u)if(!M.gone&&M.body.position.y<C.minY){if(M.keep===!1){M.gone=!0,t.removeBody(M.body),M.body.position.y=-999;continue}M.body.position.copy(M.spawn),M.body.position.y+=M.kind==="marble"?2+Math.random()*2:.3,M.kind==="marble"&&(M.body.position.x+=(Math.random()-.5)*.6,M.body.position.z+=(Math.random()-.5)*.6),M.body.quaternion.copy(M.spawnQ),M.body.velocity.setZero(),M.body.angularVelocity.setZero(),M.kind!=="marble"&&s.push({type:"respawnThing",kind:M.kind})}C.time+=y;let T=N.position,P=N.velocity.length();if(P>22&&N.velocity.scale(22/P,N.velocity),!C.goalReached){for(let M of a)!M.got&&T.distanceTo(M.p)<.95&&(M.got=!0,s.push({type:"screw",it:M}));for(let M of l)!M.on&&Math.hypot(T.x-M.p.x,T.z-M.p.z)<3&&Math.abs(T.y-M.p.y-yn)<1.2&&(M.on=!0,C.respawn.copy(M.p),s.push({type:"check",c:M}));for(let M of c)if(M.cd=Math.max(0,M.cd-y),M.cd===0&&Math.abs(T.x-M.p.x)<.95&&Math.abs(T.z-M.p.z)<.95&&T.y-M.p.y<yn+.3&&T.y>M.p.y){let[I,E]=M.el.dir,z=N.velocity.x*I+N.velocity.z*E,H=Math.max(M.el.vh,z);N.velocity.set(I*H+N.velocity.x*.3*Math.abs(E),M.el.vy,E*H+N.velocity.z*.3*Math.abs(I)),N.angularVelocity.set(N.velocity.z/yn,0,-N.velocity.x/yn),M.cd=.6,s.push({type:"jump",j:M})}for(let M of h){let I=Math.hypot(T.x-M.p.x,T.z-M.p.z)<.95&&T.y-M.p.y<yn+.5;if(M.depth+=((I||M.pressed?1:0)-M.depth)*Math.min(1,y*12),I&&!M.pressed){M.pressed=!0,s.push({type:"button"});for(let E of d)E.id===M.el.id&&E.trigger()}}x&&Math.hypot(T.x-x.x,T.z-x.z)<1&&Math.abs(T.y-x.y-yn)<.8&&(C.goalReached=!0,s.push({type:"goal"})),T.y<C.minY&&(C.falls++,s.push({type:"fall"}),D(C.respawn))}},C.restartBall=()=>D(C.respawn),C}function Fb(r){let t=r>>>0;return()=>(t=t*1664525+1013904223>>>0)/4294967296}function zu(r,t){let e=Array.from({length:r+2},t);return n=>{let i=Math.floor(n),s=n-i,o=s*s*(3-2*s);return e[i%(r+1)]*(1-o)+e[(i+1)%(r+1)]*o}}function Ou(r,{base:t=[122,78,44],dark:e=[70,40,20],light:n=[176,120,72],seed:i=7,size:s=512,plank:o=128}={}){let a=document.createElement("canvas");a.width=a.height=s;let l=a.getContext("2d"),c=l.createImageData(s,s),h=Fb(i),d=Math.ceil(s/o),u=[];for(let x=0;x<d;x++){let m=zu(64,h),g=zu(64,h),v=zu(16,h),b=new Float32Array(s);for(let _=0;_<s;_++)b[_]=m(_/s*9)*22+g(_/s*31)*5;u.push({off:b,tone:.8+h()*.35,hue:h()*.12-.06,joint:Math.floor(h()*s),knotY:h()*s,knotX:h()*o,knot:h()<.5,n3:v,freq:.55+h()*.35})}let f=c.data;for(let x=0;x<s;x++)for(let m=0;m<s;m++){let g=Math.floor(m/o),v=u[g],b=m-g*o,_=b+v.off[x];if(v.knot){let y=b-v.knotX,R=(x-v.knotY)*.5,S=Math.hypot(y,R);S<26&&(_+=(26-S)*.9*Math.sign(y||1))}let N=.5+.5*Math.sin(_*v.freq);N=Math.pow(N,2.2)*.75+.5*(.5+.5*Math.sin(_*.17+v.n3(x/s*4)*3))*.25;let C=Math.min(1,Math.max(0,N))*v.tone,D=1;(b<2||b>o-2)&&(D=.45),Math.abs(x-v.joint)<2&&(D=.5);let A=((m*73856093^x*19349663)&1023)/1023>.985?.78:1,w=(x*s+m)*4;for(let y=0;y<3;y++){let R=(e[y]+(n[y]-e[y])*C)*(1+v.hue*(y===0?1:-.6))*D*A;f[w+y]=Math.max(0,Math.min(255,R))}f[w+3]=255}l.putImageData(c,0,0);let p=new wn(a);return p.colorSpace=ke,p.wrapS=p.wrapT=Qe,p.anisotropy=Math.min(8,r.capabilities.getMaxAnisotropy()),p.generateMipmaps=!0,p}function hm(r,{rough:t=.6,scale:e=.25,side:n=.6,color:i=16777215}={}){let s=new ee({map:r,roughness:t,metalness:0,color:i});return s.onBeforeCompile=o=>{o.uniforms.uTS={value:e},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vTP; varying vec3 vTN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTP = position; vTN = normal;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vTP; varying vec3 vTN; uniform float uTS; float triLum = 0.5;`).replace("#include <map_fragment>",`
        vec3 tn = normalize(vTN);
        vec3 bw = pow(abs(tn), vec3(4.0)); bw /= (bw.x + bw.y + bw.z);
        vec4 tX = texture2D(map, vTP.zy * uTS);
        vec4 tY = texture2D(map, vTP.xz * uTS);
        vec4 tZ = texture2D(map, vTP.xy * uTS + 0.37);
        vec4 tc = tX * bw.x + tY * bw.y + tZ * bw.z;
        tc.rgb *= mix(${n.toFixed(2)}, 1.0, smoothstep(0.3, 0.85, tn.y));
        triLum = dot(tc.rgb, vec3(0.3, 0.59, 0.11));
        diffuseColor *= tc;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor * (1.3 - triLum * 1.4), 0.12, 1.0);`)},s.customProgramCacheKey=()=>"tri"+n.toFixed(2),s}function Vs(r,t,e,n=!0){let i=document.createElement("canvas");i.width=r,i.height=t,e(i.getContext("2d"),r,t);let s=new wn(i);return n&&(s.colorSpace=ke),s}function um(){return Vs(128,128,(r,t,e)=>{let n=r.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,0.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=n,r.fillRect(0,0,t,e)},!1)}function Ub(){return Vs(512,640,(r,t,e)=>{r.fillStyle="#efe6d2",r.fillRect(0,0,t,e),r.fillStyle="#1b1612",r.fillRect(30,e/2-5,t-60,10);let n=(o,a)=>{r.beginPath(),r.arc(o,a,30,0,7),r.fill()},i=[[[.5,.5]],[[.28,.28],[.72,.72]],[[.28,.28],[.5,.5],[.72,.72]],[[.28,.28],[.72,.28],[.28,.72],[.72,.72]],[[.28,.28],[.72,.28],[.5,.5],[.28,.72],[.72,.72]],[[.28,.25],[.72,.25],[.28,.5],[.72,.5],[.28,.75],[.72,.75]]],s=(o,a)=>{for(let[l,c]of i[o])n(l*t,a+c*(e/2))};s(4,0),s(2,e/2),r.strokeStyle="rgba(120,90,50,0.35)",r.lineWidth=14,r.strokeRect(7,7,t-14,e-14)})}function dm(){return Vs(256,256,(r,t,e)=>{r.clearRect(0,0,t,e),r.strokeStyle="#fff",r.lineWidth=22,r.lineCap="round",r.lineJoin="round";for(let n=0;n<3;n++){let i=70+n*62;r.globalAlpha=.45+n*.27,r.beginPath(),r.moveTo(56,i+40),r.lineTo(128,i-10),r.lineTo(200,i+40),r.stroke()}},!1)}function fm(){return Vs(4,256,(r,t,e)=>{let n=r.createLinearGradient(0,0,0,e);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.7,"rgba(255,255,255,0.35)"),n.addColorStop(1,"rgba(255,255,255,1)"),r.fillStyle=n,r.fillRect(0,0,t,e)},!1)}function pm(r){let t=Ou(r,{seed:11}),e=Ou(r,{seed:5,base:[52,34,24],dark:[24,15,10],light:[78,52,34],plank:256}),n=Ou(r,{seed:23,base:[170,120,74],dark:[120,76,40],light:[214,166,112]}),i={woodTex:t,darkTex:e,lightTex:n,wood:hm(t,{rough:.62,side:.58}),dark:hm(e,{rough:.75,side:.85}),brass:new ee({color:13146444,metalness:1,roughness:.3}),brassHi:new ee({color:15778919,metalness:1,roughness:.18,emissive:3810568,emissiveIntensity:.6}),copper:new ee({color:12086853,metalness:1,roughness:.34}),steel:new ee({color:10134186,metalness:1,roughness:.3}),darkSteel:new ee({color:3883079,metalness:.9,roughness:.42}),enamel:new Je({color:10692378,roughness:.4,clearcoat:1,clearcoatRoughness:.12}),ivory:new Je({color:15853780,roughness:.4,clearcoat:.7,clearcoatRoughness:.2}),chrome:new Je({color:16777215,metalness:1,roughness:.045}),glow:new ee({color:0,emissive:16755021,emissiveIntensity:4}),glowDim:new ee({color:1708554,emissive:16751168,emissiveIntensity:.35}),amber:new ee({color:0,emissive:16757575,emissiveIntensity:2.6}),slot:new ee({color:2759692,metalness:.6,roughness:.6})},s=Ub();return s.anisotropy=8,i.dominoFace=new Je({map:s,roughness:.4,clearcoat:.7,clearcoatRoughness:.2}),i.plank=(o,a,l=0,c=n)=>{let h=c.clone();return h.needsUpdate=!0,h.center.set(.5,.5),h.rotation=l,h.repeat.set(Math.max(1,a/4),Math.max(1,o/4)),new ee({map:h,roughness:.55})},i}var Rl=class{constructor(){this.ctx=null,this.sfx=!0,this.music=!0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=.9,this.master.connect(e.destination),this.fx=e.createGain(),this.fx.gain.value=this.sfx?1:0,this.fx.connect(this.master),this.bgm=e.createGain(),this.bgm.gain.value=this.music?.5:0,this.bgm.connect(this.master),this.verb=e.createGain(),this.verb.gain.value=.35;let n=e.createDelay(),i=e.createDelay(),s=e.createGain(),o=e.createGain(),a=e.createBiquadFilter();n.delayTime.value=.137,i.delayTime.value=.211,s.gain.value=.42,o.gain.value=.38,a.type="lowpass",a.frequency.value=2400,this.verb.connect(n),this.verb.connect(i),n.connect(s),s.connect(a),i.connect(o),o.connect(a),a.connect(n),a.connect(i),a.connect(this.master);let l=e.sampleRate*2,c=e.createBuffer(1,l,e.sampleRate),h=c.getChannelData(0),d=0;for(let x=0;x<l;x++){let m=Math.random()*2-1;d=(d+.02*m)/1.02,h[x]=d*3.5}this.brown=c;let u=e.createBuffer(1,e.sampleRate,e.sampleRate),f=u.getChannelData(0);for(let x=0;x<f.length;x++)f[x]=Math.random()*2-1;this.white=u;let p=e.createBufferSource();p.buffer=c,p.loop=!0,this.rollF=e.createBiquadFilter(),this.rollF.type="bandpass",this.rollF.Q.value=.9,this.rollF.frequency.value=200,this.rollG=e.createGain(),this.rollG.gain.value=0,p.connect(this.rollF),this.rollF.connect(this.rollG),this.rollG.connect(this.fx),p.start(),this.nextNote=e.currentTime+.5,this.step=0}setSfx(t){this.sfx=t,this.fx&&this.fx.gain.setTargetAtTime(t?1:0,this.ctx.currentTime,.05)}setMusic(t){this.music=t,this.bgm&&this.bgm.gain.setTargetAtTime(t?.5:0,this.ctx.currentTime,.2)}roll(t,e){if(!this.ctx)return;let n=this.ctx.currentTime,i=e?Math.min(.5,t*.045):0;this.rollG.gain.setTargetAtTime(i,n,.06),this.rollF.frequency.setTargetAtTime(110+t*38,n,.08)}tone(t,e,{type:n="sine",vol:i=.2,at:s=0,slide:o=0,verb:a=.3,attack:l=.004}={}){if(!this.ctx)return;let c=this.ctx,h=c.currentTime+s,d=c.createOscillator(),u=c.createGain();if(d.type=n,d.frequency.setValueAtTime(t,h),o&&d.frequency.exponentialRampToValueAtTime(Math.max(20,t*o),h+e),u.gain.setValueAtTime(1e-4,h),u.gain.exponentialRampToValueAtTime(i,h+l),u.gain.exponentialRampToValueAtTime(1e-4,h+e),d.connect(u),u.connect(this.fx),a){let f=c.createGain();f.gain.value=a,u.connect(f),f.connect(this.verb)}d.start(h),d.stop(h+e+.05)}noise(t,{freq:e=800,q:n=1,vol:i=.2,at:s=0,type:o="bandpass"}={}){if(!this.ctx)return;let a=this.ctx,l=a.currentTime+s,c=a.createBufferSource();c.buffer=this.white;let h=a.createBiquadFilter();h.type=o,h.frequency.value=e,h.Q.value=n;let d=a.createGain();d.gain.setValueAtTime(i,l),d.gain.exponentialRampToValueAtTime(1e-4,l+t),c.connect(h),h.connect(d),d.connect(this.fx),c.start(l),c.stop(l+t+.05)}hit(t,e){let n=Math.min(1,t/10);e?(this.tone(1400+Math.random()*300,.35,{vol:.12*n+.02,verb:.5}),this.tone(2650,.2,{vol:.05*n,verb:.4})):(this.tone(190+Math.random()*40,.16,{type:"triangle",vol:.3*n+.04,slide:.6,verb:.15}),this.noise(.06,{freq:1200,vol:.12*n}))}screw(){[1318.5,1975.5,2637].forEach((t,e)=>this.tone(t,.5,{vol:.13,at:e*.07,verb:.6}))}jump(){this.tone(180,.35,{type:"triangle",vol:.25,slide:3.2}),this.noise(.25,{freq:600,vol:.12})}bumper(){this.tone(880,.22,{vol:.18,verb:.4}),this.tone(1320,.18,{vol:.1,at:.03})}button(){this.noise(.05,{freq:3e3,vol:.25}),this.tone(330,.12,{type:"square",vol:.06}),this.noise(1.2,{freq:120,q:.6,vol:.25,at:.1,type:"lowpass"})}thud(){this.tone(70,.6,{type:"sine",vol:.5,slide:.5}),this.noise(.4,{freq:200,vol:.3,type:"lowpass"})}creak(){this.tone(95,1.1,{type:"sawtooth",vol:.04,slide:.7,attack:.2,verb:.2})}check(){this.tone(659.3,.4,{vol:.12,verb:.5}),this.tone(987.8,.6,{vol:.1,at:.09,verb:.5})}fall(){this.tone(520,.9,{type:"triangle",vol:.18,slide:.15})}goal(){[587.3,698.5,880,1174.7,1396.9,1760].forEach((e,n)=>this.tone(e,1.2,{vol:.12,at:n*.08,verb:.7})),this.noise(1.5,{freq:6e3,vol:.05,at:.3,type:"highpass"})}stamp(){this.tone(90,.25,{vol:.5,slide:.6}),this.noise(.12,{freq:900,vol:.4})}splash(t=3){let e=Math.min(1,t/8);this.noise(.5+e*.4,{freq:900+e*700,q:.7,vol:.18+e*.22}),this.noise(.25,{freq:2600,q:1.2,vol:.08+e*.1,at:.04}),[1,2,3].forEach(n=>this.tone(500+Math.random()*600,.12,{vol:.03,at:.05+n*.07,slide:1.8,verb:.2}))}clang(){this.tone(1240,.7,{type:"triangle",vol:.12,verb:.5}),this.tone(1873,.5,{vol:.06,at:.01}),this.noise(.08,{freq:4e3,vol:.2})}slam(){this.tone(60,.5,{vol:.35,slide:.6}),this.noise(.3,{freq:300,vol:.25,type:"lowpass"})}gateOpen(){this.tone(220,.25,{type:"square",vol:.04,slide:1.5}),this.noise(.9,{freq:180,q:.6,vol:.18,at:.05,type:"lowpass"})}poof(){this.noise(.4,{freq:1200,q:.5,vol:.12}),this.tone(440,.25,{vol:.05,slide:1.6})}click(){this.tone(1800,.05,{vol:.06,verb:0})}tick(){if(!this.ctx||!this.music)return;let t=this.ctx,e=[146.83,155.56,196,220,233.08,293.66,311.13,392,440,466.16,587.33];for(;this.nextNote<t.currentTime+.3;){let n=this.step++,i=Math.floor(n/8)%4,o=[[0,-1,4,2,-1,5,3,-1],[1,-1,3,4,-1,6,-1,5],[0,-1,2,4,7,-1,6,-1],[3,-1,5,-1,4,2,-1,1]][i][n%8];o>=0&&this.pluck(e[o+(n%16>12?2:0)]*2,this.nextNote,n%8===0?.11:.07),n%16===0&&this.pluck(e[[0,1,0,3][i]],this.nextNote,.09,2.5),this.nextNote+=.34}}pluck(t,e,n,i=1.4){let s=this.ctx,o=s.createOscillator(),a=s.createOscillator(),l=s.createGain(),c=s.createBiquadFilter();o.type="triangle",a.type="sine",o.frequency.value=t,a.frequency.value=t*2.005,c.type="lowpass",c.frequency.setValueAtTime(t*6,e),c.frequency.exponentialRampToValueAtTime(t*1.5,e+i),l.gain.setValueAtTime(1e-4,e),l.gain.exponentialRampToValueAtTime(n,e+.006),l.gain.exponentialRampToValueAtTime(1e-4,e+i);let h=s.createGain();h.gain.value=.3,o.connect(c),a.connect(h),h.connect(c),c.connect(l),l.connect(this.bgm);let d=s.createGain();d.gain.value=.5,l.connect(d),d.connect(this.verb),o.start(e),a.start(e),o.stop(e+i+.1),a.stop(e+i+.1)}};var ne=r=>document.getElementById(r),ku=1/120,Ob=.6,Qu="ontouchstart"in window||navigator.maxTouchPoints>0,Tm="jcraft_v1",me={best:{},set:{quality:"auto",control:Qu?"tilt":"key",sens:"mid",invert:"0",sfx:"1",music:"1"}};try{let r=localStorage.getItem(Tm);if(r){let t=JSON.parse(r);Object.assign(me.best,t.best||{}),Object.assign(me.set,t.set||{})}}catch{}var Fl=()=>{try{localStorage.setItem(Tm,JSON.stringify(me))}catch{}};te.opaque_fragment=te.opaque_fragment.replace("gl_FragColor = vec4( outgoingLight, diffuseColor.a );",`outgoingLight = any( isnan( outgoingLight ) ) ? vec3( 0.0 ) : clamp( outgoingLight, 0.0, 64.0 );
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`);var zr=ne("c"),Ke=new Fa({canvas:zr,antialias:!0,powerPreference:"high-performance"});Ke.toneMapping=_o;Ke.toneMappingExposure=1.05;Ke.shadowMap.enabled=!0;Ke.shadowMap.type=Kh;Ke.outputColorSpace=ke;var dn=new Ts,td=Du();dn.add(td);var mm={};dn.environmentIntensity=.75;dn.fog=new Ua(1379849,.0145);var un=new gn(50,1,.1,400);un.position.set(0,14,12);var Ll=new ja(16767405,2364940,.55);dn.add(Ll);var Ce=new vo(16769205,2.8);Ce.castShadow=!0;Ce.shadow.camera.left=Ce.shadow.camera.bottom=-15;Ce.shadow.camera.right=Ce.shadow.camera.top=15;Ce.shadow.camera.near=1;Ce.shadow.camera.far=70;Ce.shadow.bias=-4e-4;Ce.shadow.normalBias=.03;Ce.shadow.radius=3;dn.add(Ce,Ce.target);var Or=new vo(8825087,1.1);dn.add(Or,Or.target);var $t=pm(Ke),ls=um(),Hu=dm(),kb=fm(),Cl=em(Ke,$t),Hb={uniforms:{tDiffuse:{value:null},uT:{value:0},uHaze:{value:0},uVig:{value:.38}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uT, uHaze, uVig; varying vec2 vUv;
    void main(){
      vec2 uv = vUv;
      if (uHaze > 0.0) {
        float w = 0.35 + 0.65*smoothstep(0.0, 0.9, 1.0 - uv.y);
        uv.x += (sin(uv.y*58.0 + uT*5.5)*0.0016 + sin(uv.y*21.0 - uT*3.7 + uv.x*11.0)*0.0011)*uHaze*w;
        uv.y += sin(uv.x*37.0 + uT*4.1)*0.0009*uHaze*w;
      }
      vec4 c = texture2D(tDiffuse, uv);
      vec2 d = vUv - 0.5;
      c.rgb *= clamp(1.0 - uVig*dot(d, d)*2.4, 0.0, 1.0);
      gl_FragColor = c;
    }`},hs=null,Vb={uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      // NaN \u3060\u3051 0\u3001\u7121\u9650\u5927\u306F\u660E\u308B\u3044\u4E0A\u9650\u306B\u5BC4\u305B\u308B\uFF08\u9ED2\u306B\u3057\u306A\u3044\uFF09
      vec3 v = any(isnan(c.rgb)) ? vec3(0.0) : clamp(c.rgb, 0.0, 48.0);
      gl_FragColor = vec4(v, 1.0);
    }`},Gb={high:{pr:Math.min(window.devicePixelRatio||1,2),shadow:2048,bloom:!0,msaa:4},mid:{pr:Math.min(window.devicePixelRatio||1,1.5),shadow:1024,bloom:!0,msaa:2},low:{pr:1,shadow:512,bloom:!1,msaa:0}},Bl="mid",In=null,gm=null;function ed(){let r=me.set.quality==="auto"?Ur:me.set.quality;Bl=r;let t=Gb[r];if(Ke.setPixelRatio(t.pr),Ce.shadow.mapSize.x!==t.shadow&&(Ce.shadow.mapSize.set(t.shadow,t.shadow),Ce.shadow.map&&(Ce.shadow.map.dispose(),Ce.shadow.map=null)),In&&(In.dispose(),In=null,hs=null),t.bloom){let e=new hn(4,4,{type:Dn,samples:t.msaa});In=new bl(Ke,e),In.addPass(new wl(dn,un)),In.addPass(new Hs(Vb)),gm=new Br(new lt(256,256),.55,.5,.97),In.addPass(gm),hs=new Hs(Hb),hs.uniforms.uHaze.value=nd==="furnace"?1:0,In.addPass(hs),In.addPass(new El)}Am()}var Ur=Qu?"mid":"high";function Am(){let r=window.innerWidth,t=window.innerHeight;Ke.setSize(r,t,!1),un.aspect=r/t,un.fov=un.aspect<.8?60:un.aspect<1.2?54:46,un.updateProjectionMatrix(),In&&(In.setPixelRatio(Ke.getPixelRatio()),In.setSize(r,t))}window.addEventListener("resize",Am);var Ws=(()=>{let t=new be,e=new Float32Array(260*3),n=new Float32Array(260);for(let o=0;o<260;o++)e[o*3]=(Math.random()-.5)*50,e[o*3+1]=(Math.random()-.3)*22,e[o*3+2]=(Math.random()-.5)*50,n[o]=Math.random();t.setAttribute("position",new Ne(e,3)),t.setAttribute("seed",new Ne(n,1));let i=new Te({uniforms:{uT:{value:0},uC:{value:new k},uMap:{value:ls},uPR:{value:1},uCol:{value:new k(1,.75,.45)},uRise:{value:.25}},vertexShader:`uniform float uT; uniform vec3 uC; uniform float uPR; uniform float uRise; attribute float seed; varying float vA;
      void main(){ vec3 p = position; p.y += mod(uT*uRise*(0.4+seed), 22.0); p.x += sin(uT*0.3+seed*40.0)*1.5;
        p = uC + mod(p - uC + vec3(25.0,7.0,25.0), vec3(50.0,22.0,50.0)) - vec3(25.0,7.0,25.0);
        vec4 mv = modelViewMatrix*vec4(p,1.0); gl_Position = projectionMatrix*mv;
        gl_PointSize = (1.5+seed*2.5)*uPR*(30.0/-mv.z); vA = (0.25+0.5*seed)*smoothstep(60.0,10.0,-mv.z)*(0.6+0.4*sin(uT*1.3+seed*20.0)); }`,fragmentShader:"uniform sampler2D uMap; uniform vec3 uCol; varying float vA; void main(){ vec4 t = texture2D(uMap, gl_PointCoord); gl_FragColor = vec4(uCol*1.4, t.a*vA); }",transparent:!0,depthWrite:!1,blending:Ze}),s=new uo(t,i);return s.frustumCulled=!1,dn.add(s),i.userData.pts=s,i})(),Yu=(()=>{let t=new be,e=new Float32Array(1400*6),n=new Float32Array(1400*2),i=new Float32Array(1400*2);for(let a=0;a<1400;a++){let l=(Math.random()-.5)*44,c=(Math.random()-.3)*26,h=(Math.random()-.5)*44,d=Math.random();for(let u=0;u<2;u++)e.set([l,c,h],(a*2+u)*3),n[a*2+u]=d,i[a*2+u]=u}t.setAttribute("position",new Ne(e,3)),t.setAttribute("seed",new Ne(n,1)),t.setAttribute("endp",new Ne(i,1));let s=new Te({uniforms:{uT:{value:0},uC:{value:new k}},vertexShader:`uniform float uT; uniform vec3 uC; attribute float seed; attribute float endp; varying float vA;
      void main(){ vec3 p = position; p.y -= uT*(17.0+seed*7.0); p.x -= uT*1.6;
        p = uC + mod(p - uC + vec3(22.0,9.0,22.0), vec3(44.0,26.0,44.0)) - vec3(22.0,9.0,22.0);
        p.y += endp*(0.55+seed*0.4); p.x += endp*0.06;
        vec4 mv = modelViewMatrix*vec4(p,1.0); gl_Position = projectionMatrix*mv;
        vA = (1.0 - endp)*(0.12+0.22*seed)*smoothstep(55.0, 6.0, -mv.z); }`,fragmentShader:"varying float vA; void main(){ gl_FragColor = vec4(vec3(0.75,0.85,1.2)*vA, vA); }",transparent:!0,depthWrite:!1,blending:Ze}),o=new Ha(t,s);return o.frustumCulled=!1,o.visible=!1,dn.add(o),o})(),nd=null,De=rs.workshop;function Wb(r){rs[r]||(r="workshop");let t=rs[r];nd=r,De=t,Fu(td,t),dn.environment=mm[r]||(mm[r]=nm(Ke,r)),dn.environmentIntensity=t.envI,dn.fog.color.setHex(t.fog[0]),dn.fog.density=t.fog[1],Ke.toneMappingExposure=t.exposure,Ll.color.setHex(t.hemi[0]),Ll.groundColor.setHex(t.hemi[1]),Ll.intensity=t.hemi[2],Ce.color.setHex(t.key[0]),Ce.intensity=t.key[1],Or.color.setHex(t.rim[0]),Or.intensity=t.rim[1],Im(t.keyOff);let e=t.shadowBias||[-4e-4,.03];Ce.shadow.bias=e[0],Ce.shadow.normalBias=e[1],Ke.setClearColor(t.clear??t.fog[0],1),t.dust?(Ws.userData.pts.visible=!0,Ws.uniforms.uCol.value.set(...t.dust.col),Ws.uniforms.uRise.value=t.dust.rise):Ws.userData.pts.visible=!1,Yu.visible=!!t.rain,hs&&(hs.uniforms.uHaze.value=r==="furnace"?1:0)}var vn=(()=>{let t=new be,e=new Float32Array(900*3),n=new Float32Array(900*3),i=new Float32Array(900),s=new Float32Array(900);t.setAttribute("position",new Ne(e,3)),t.setAttribute("color",new Ne(n,3)),t.setAttribute("size",new Ne(i,1)),t.setAttribute("alpha",new Ne(s,1));let o=new Te({uniforms:{uMap:{value:ls},uPR:{value:1}},vertexShader:`attribute vec3 color; attribute float size; attribute float alpha; uniform float uPR; varying vec3 vC; varying float vA;
      void main(){ vC = color; vA = alpha; vec4 mv = modelViewMatrix*vec4(position,1.0); gl_Position = projectionMatrix*mv; gl_PointSize = size*uPR*(300.0/-mv.z); }`,fragmentShader:"uniform sampler2D uMap; varying vec3 vC; varying float vA; void main(){ float a = texture2D(uMap, gl_PointCoord).a*vA; if(a<0.01) discard; gl_FragColor = vec4(vC*a, a); }",transparent:!0,depthWrite:!1,blending:Ze}),a=new uo(t,o);a.frustumCulled=!1,a.renderOrder=10;let l=Array.from({length:900},()=>({life:0,max:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:1,r:1,g:1,b:1,drag:1,grav:0})),c=0,h=(p,x,m,g)=>{let v=l[c];c=(c+1)%900,v.x=p,v.y=x,v.z=m,v.vx=g.vx,v.vy=g.vy,v.vz=g.vz,v.life=v.max=g.life,v.s=g.size,[v.r,v.g,v.b]=g.col,v.drag=g.drag??1.5,v.grav=g.grav??0};return{pts:a,m:o,spawn:h,burst:(p,x,m,{n:g=20,speed:v=4,up:b=2,col:_=[3,2,.8],size:N=.25,life:C=.9,grav:D=-6,drag:F=1.6,spread:A=0}={})=>{for(let w=0;w<g;w++){let y=Math.random()*Math.PI*2,R=Math.random()*2-1,S=v*(.4+Math.random()*.6),T=Math.sqrt(1-R*R);h(p+(Math.random()-.5)*A,x,m+(Math.random()-.5)*A,{vx:Math.cos(y)*T*S,vy:Math.abs(R)*S+b*Math.random(),vz:Math.sin(y)*T*S,life:C*(.6+Math.random()*.6),size:N*(.6+Math.random()*.8),col:_,grav:D,drag:F})}},update:p=>{for(let x=0;x<900;x++){let m=l[x];if(m.life>0){m.life-=p;let v=Math.exp(-m.drag*p);m.vx*=v,m.vy=m.vy*v+m.grav*p,m.vz*=v,m.x+=m.vx*p,m.y+=m.vy*p,m.z+=m.vz*p}let g=Math.max(0,m.life/m.max);e[x*3]=m.x,e[x*3+1]=m.y,e[x*3+2]=m.z,n[x*3]=m.r,n[x*3+1]=m.g,n[x*3+2]=m.b,i[x]=m.s*(.4+.6*g),s[x]=g>0?Math.min(1,g*2.5):0}t.attributes.position.needsUpdate=t.attributes.color.needsUpdate=t.attributes.size.needsUpdate=t.attributes.alpha.needsUpdate=!0},clear:()=>{for(let p of l)p.life=0}}})(),we=new Me;dn.add(we);we.add(vn.pts);var ue=null,us=0,Ge=null,xm={wood:"wood",brass:"brass",steel:"steel",enamel:"enamel",dark:"dark"},ym=new le,qb=new $e,Xb=new k(1,1,1),zi=new k,Yb=r=>new $e(r.x,r.y,r.z,r.w);function as(r,t,e,n=.09){let i=Math.min(n,Math.min(r,t,e)*.3);return new ks(r,t,e,2,i)}function He(r,t,e){return ym.compose(zi.set(t[0],t[1],t[2]),e||qb.identity(),Xb),r.applyMatrix4(ym),r}function Rm(r){Zb(),us=r;let t=ss[r];ue=cm(t);let e=[],n=[],i=[],s=rs[t.theme]?t.theme:"workshop";Wb(s);let o={},a=(M,I)=>(o[M]||(o[M]=[])).push(I),c={brass:"brass",iron:"rail_iron",chrome:"chrome",steel:"steel",marble:"marble"}[De.rail]||"brass",h=r*31+7,d=(M,I,E,z,H,V=!1)=>{switch(De.under){case"caveRock":case"island":{let W=2.5+Math.sqrt(z*H)*.9;a(De.under==="island"?"rock":"caveRock",He(Tl(z*(V?.82:.98),H*(V?.82:.98),W,h++),[M,E+.02,I]));return}case"girder":{let $=z*H>12?[[-1,-1],[1,-1],[-1,1],[1,1]]:[[0,0]];for(let[q,j]of $)a("iron2",He(new Wt(.34,40,.34),[M+q*(z/2-.5),E-20,I+j*(H/2-.5)]));z*H>12&&(a("iron2",He(new Wt(z-.6,.32,.22),[M,E-.2,I-H/2+.5])),a("iron2",He(new Wt(z-.6,.32,.22),[M,E-.2,I+H/2-.5])));return}default:{let W=De.under==="brassCol"?"brass":"darkSteel",$=.55,q=z*H>12?[[-1,-1],[1,-1],[-1,1],[1,1]]:[[0,0]];for(let[j,et]of q){let nt=M+j*(z/2-$),xt=I+et*(H/2-$);a(W,He(new Dt(V?.4:.16,V?.5:.22,40,10),[nt,E-20,xt])),De.under==="brassCol"&&a("darkSteel",He(new Dt(.3,.3,.12,10),[nt,E-.08,xt]))}}}},u=(M,I=!0,E=!0)=>(M.castShadow=I,M.receiveShadow=E,we.add(M),M),f=(M,I,E=!0,z=!0)=>(e.push(M),u(new At(M,I),E,z)),p=M=>(e.push(M),M.map&&e.push(M.map),M),x=1/0,m=new ti,g={M:$t,bank:Cl,game:ue,stageG:we,dispose:e,dyn:n,anim:i,FX:vn,glowTex:ls,arrowTex:Hu,theme:s,renderer:Ke,q:Bl,pushStatic:(M,I,E)=>a(M,He(I,E))};for(let M of ue.things){let I=M.el;switch(M.type){case"static":{let[E,z,H]=I.s,V=I.rot?new $e().setFromEuler(new bn(...I.rot)):null,W=I.rail?c:xm[I.m]&&I.m!=="wood"?xm[I.m]:Al(I.m,s);if(a(W,He(as(E,z,H,I.rail?.1:.12),I.p,V)),I.rail&&De.rail==="chrome"&&a("neonPink",He(new Wt(E>H?E-.1:.07,.05,E>H?.07:H-.1),[I.p[0],I.p[1]+z/2+.02,I.p[2]],V)),I.floor){let $=I.p[1]+z/2;x=Math.min(x,$),m.expandByPoint(zi.set(I.p[0]-E/2,$,I.p[2]-H/2)),m.expandByPoint(zi.set(I.p[0]+E/2,$,I.p[2]+H/2)),De.trim==="neonTrim"?a("neonTrim",He(new Wt(E+.04,.05,H+.04),[I.p[0],$-.07,I.p[2]])):De.trim&&a(De.trim,He(new Wt(E+.05,.09,H+.05),[I.p[0],$-Math.min(.4,z*.4),I.p[2]])),d(I.p[0],I.p[2],I.p[1]-z/2,E,H)}break}case"ramp":{let E=M.pose;a(Al(I.m,s),He(as(E.size[0],1,E.size[2],.12),[E.c.x,E.c.y,E.c.z],Yb(E.q))),De.under==="caveRock"||De.under==="island"?d(E.c.x,E.c.z,E.c.y-.5,E.size[0]*.8,E.size[2]*.6):a("darkSteel",He(new Dt(.16,.22,40,10),[E.c.x,E.c.y-20.5,E.c.z]));break}case"disc":{let E=I.p[1];x=Math.min(x,E),m.expandByPoint(zi.set(I.p[0]-I.r,E,I.p[2]-I.r)),m.expandByPoint(zi.set(I.p[0]+I.r,E,I.p[2]+I.r)),a(Al(I.m,s),He(new Dt(I.r,I.r,1,72),[I.p[0],E-.5,I.p[2]])),De.trim==="neonTrim"?a("neonTrim",He(new Dt(I.r+.02,I.r+.02,.05,72,1,!0),[I.p[0],E-.07,I.p[2]])):De.trim&&a(De.trim,He(new Dt(I.r+.03,I.r+.03,.09,72,1,!0),[I.p[0],E-.4,I.p[2]])),De.under==="caveRock"||De.under==="island"?d(I.p[0],I.p[2],E-1,I.r*2,I.r*2,!0):a(De.under==="brassCol"?"brass":De.under==="girder"?"iron2":"darkSteel",He(new Dt(.4,.5,40,12),[I.p[0],E-21,I.p[2]]));break}case"bumper":{let E=new Me;E.position.set(I.p[0],I.p[1],I.p[2]),we.add(E);let z=new At(new Dt(I.r,I.r*1.08,.8,36),$t.brass);z.position.y=.4,z.castShadow=!0;let H=new At(new Rn(I.r*.98,.07,10,36),$t.steel);H.rotation.x=Math.PI/2,H.position.y=.82;let V=p(new ee({color:2755077,emissive:16734762,emissiveIntensity:.6,roughness:.3})),W=new At(new Dt(I.r*.82,I.r*.82,.12,36),V);W.position.y=.86,E.add(z,H,W),e.push(z.geometry,H.geometry,W.geometry),i.push($=>{M.flash=Math.max(0,M.flash-$*3),V.emissiveIntensity=.6+M.flash*7,E.scale.setScalar(1+M.flash*.12)});break}case"seesaw":{let E=M.half,z=new Me;we.add(z);let H=p($t.plank(Math.max(E.x,E.z)*2,Math.min(E.x,E.z)*2,E.x>E.z?Math.PI/2:0)),V=new At(as(E.x*2,E.y*2,E.z*2,.08),H);V.castShadow=V.receiveShadow=!0,z.add(V),e.push(V.geometry);let W=I.axis==="x";for(let et of[-1,1]){let nt=new At(new Wt(W?E.x*2+.04:.18,E.y*2+.04,W?.18:E.z*2+.04),$t.brass);W?nt.position.z=et*(E.z-.09):nt.position.x=et*(E.x-.09),z.add(nt),e.push(nt.geometry)}n.push(()=>{z.position.copy(M.body.position),z.quaternion.copy(M.body.quaternion)});let $=M.pivot,q=Math.min(E.x,E.z)*2,j=new At(new Dt(.13,.13,q+.7,16),$t.steel);j.position.set($.x,$.y,$.z),I.axis==="x"?j.rotation.z=Math.PI/2:j.rotation.x=Math.PI/2,we.add(j),e.push(j.geometry);for(let et of[-1,1]){let nt=(q/2+.3)*et,xt=new At(new Wt(.2,2.2,.5),$t.brass);xt.position.set($.x+(I.axis==="x"?nt:0),$.y-1,$.z+(I.axis==="z"?nt:0)),I.axis==="z"&&(xt.rotation.y=Math.PI/2),xt.castShadow=!0,we.add(xt),e.push(xt.geometry)}a("darkSteel",He(new Dt(.2,.3,40,10),[$.x,$.y-21.5,$.z]));break}case"pendulum":{let E=I.p,z=I.axis,H=I.len*Math.sin(I.amp)+I.r+1.6,V=as(z==="z"?H*2+.6:.5,.5,z==="z"?.5:H*2+.6,.1);a("dark",He(V,[E[0],E[1]+.25,E[2]]));for(let Bt of[-1,1]){let Vt=E[0]+(z==="z"?Bt*H:0),Gt=E[2]+(z==="x"?Bt*H:0);a("darkSteel",He(new Dt(.18,.24,E[1]+40,10),[Vt,E[1]-(E[1]+40)/2,Gt])),a("brass",He(new Wt(.6,.15,.6),[Vt,E[1]+.55,Gt]))}a("brass",He(new Dt(.28,.28,.7,16).rotateX(z==="z"?Math.PI/2:0).rotateZ(z==="x"?Math.PI/2:0),E));let W=new At(new Dt(.06,.06,1,8),$t.steel);W.castShadow=!0,we.add(W),e.push(W.geometry);let $=new Me;we.add($);let q=new At(new je(I.r,40,28),$t.darkSteel);q.castShadow=!0;let j=new At(new Rn(I.r*1,.07,10,40),$t.brass);j.rotation.y=Math.PI/2,z==="x"&&(j.rotation.y=0),$.add(q,j),e.push(q.geometry,j.geometry);let et=new k(...E),nt=new k(0,1,0),xt=new k;n.push(()=>{$.position.copy(M.body.position),$.quaternion.copy(M.body.quaternion),xt.subVectors(et,$.position);let Bt=xt.length();W.position.copy($.position).addScaledVector(xt,.5),W.scale.set(1,Bt,1),W.quaternion.setFromUnitVectors(nt,xt.normalize())});break}case"domino":{Vu||(Vu=[$t.ivory,$t.ivory,$t.ivory,$t.ivory,$t.dominoFace,$t.dominoFace]);let E=M.half,z=I.dir[0]===0?Vu:[$t.dominoFace,$t.dominoFace,$t.ivory,$t.ivory,$t.ivory,$t.ivory],H=new Wt(E.x*2,E.y*2,E.z*2);I.dir[0];let V=new At(H,z);V.castShadow=V.receiveShadow=!0,we.add(V),e.push(H),n.push(()=>{V.position.copy(M.body.position),V.quaternion.copy(M.body.quaternion)});break}case"bridge":{let E=M.half,z=new Me;we.add(z);let H=p($t.plank(E.y*2,E.x*2,0,$t.woodTex)),V=new At(as(E.x*2,E.y*2,E.z*2,.08),H);V.castShadow=V.receiveShadow=!0,z.add(V),e.push(V.geometry);for(let q of[-.33,.33]){let j=new At(new Wt(E.x*2+.04,.22,E.z*2+.06),$t.brass);j.position.y=q*E.y*2,j.castShadow=!0,z.add(j),e.push(j.geometry)}let W=new At(new Rn(.22,.05,8,20),$t.brassHi);W.position.set(0,E.y*.6,(I.dir==="-z"?1:-1)*(E.z+.05)),z.add(W),e.push(W.geometry),n.push(()=>{z.position.copy(M.body.position),z.quaternion.copy(M.body.quaternion)});let $=new At(new Dt(.12,.12,E.x*2+.4,14),$t.brass);$.rotation.z=Math.PI/2,$.position.set(I.p[0],I.p[1]-.3,I.p[2]),we.add($),e.push($.geometry);break}case"spinner":{let E=new Me;we.add(E);for(let V=0;V<I.arms;V++){let W=new At(as(I.len,I.h,I.w,.12),$t.enamel);W.rotation.y=Math.PI*V/I.arms,W.castShadow=!0,W.receiveShadow=!0,E.add(W),e.push(W.geometry);for(let $ of[-1,1]){let q=new At(new Wt(.3,I.h+.06,I.w+.06),$t.brass);q.position.set($*(I.len/2-.15),0,0),W.add(q),e.push(q.geometry)}}let z=new At(new Dt(.9,1,I.h+.4,32),$t.brass);z.position.y=.2,z.castShadow=!0;let H=new At(new je(.5,24,12,0,Math.PI*2,0,Math.PI/2),$t.brassHi);H.position.y=.4+I.h/2,E.add(z,H),e.push(z.geometry,H.geometry),n.push(()=>{E.position.copy(M.body.position),E.quaternion.copy(M.body.quaternion)});break}case"jump":{let[E,z]=I.dir,H=new Me;H.position.set(I.p[0],I.p[1],I.p[2]),H.rotation.y=Math.atan2(-E,-z),we.add(H);let V=new At(as(2,.1,2,.04),$t.brass);V.position.y=.03,V.receiveShadow=!0;let W=p(new fe({map:Hu.clone(),color:new ht(3.2,1.8,.6),transparent:!0,depthWrite:!1,blending:Ze}));W.map.needsUpdate=!0,W.map.wrapT=Qe;let $=new At(new Ae(1.6,1.6),W);$.rotation.x=-Math.PI/2,$.position.y=.1,H.add(V,$),e.push(V.geometry,$.geometry),i.push((q,j)=>{W.map.offset.y=-(j*.8%1)});break}case"button":{let E=new Me;E.position.set(I.p[0],I.p[1],I.p[2]),we.add(E);let z=new At(new Dt(.95,1.05,.1,36),$t.brass);z.position.y=.05,z.receiveShadow=!0;let H=p(new Je({color:10692378,roughness:.35,clearcoat:1,emissive:16726554,emissiveIntensity:.25})),V=new At(new Dt(.68,.72,.26,36),H);V.castShadow=!0,E.add(z,V),e.push(z.geometry,V.geometry),i.push((W,$)=>{let q=M.bt.depth;V.position.y=.23-q*.17,H.emissiveIntensity=M.bt.pressed?.15:.25+.35*(.5+.5*Math.sin($*4)),H.color.setHex(M.bt.pressed?4160042:10692378),H.emissive.setHex(M.bt.pressed?6356800:16726554)});break}case"gate":{let[E,z,H]=I.s,V=new Me;we.add(V);let W=Math.round(E/.5);for(let $=0;$<=W;$++){let q=new At(new Dt(.07,.07,z,8),$t.darkSteel);q.position.x=-E/2+E/W*$,q.castShadow=!0,V.add(q),e.push(q.geometry)}for(let $ of[-z/2+.1,z/2-.1]){let q=new At(new Wt(E+.1,.16,H),$t.brass);q.position.y=$,V.add(q),e.push(q.geometry)}a("dark",He(new Wt(E+.3,.06,.5),[I.p[0],I.p[1]+.005,I.p[2]])),n.push(()=>{V.position.copy(M.body.position)});break}case"mover":{let[E,z,H]=I.s,V=new Me;we.add(V);let W=p($t.plank(H,E,0)),$=new At(as(E,z,H,.1),W);$.castShadow=$.receiveShadow=!0;let q=new At(new Wt(E+.06,.12,H+.06),$t.brass);q.position.y=-z/2+.12,V.add($,q),e.push($.geometry,q.geometry);let j=p(new fe({map:Hu.clone(),color:new ht(1.6,1,.4),transparent:!0,depthWrite:!1,blending:Ze,opacity:.55}));j.map.needsUpdate=!0,j.map.wrapT=Qe;let et=new At(new Ae(Math.min(E,H)*.7,Math.min(E,H)*.7),j);et.rotation.x=-Math.PI/2,et.position.y=z/2+.02;let nt=new k(I.b[0]-I.a[0],I.b[1]-I.a[1],I.b[2]-I.a[2]);if(I.lift?et.visible=!1:et.rotation.z=Math.atan2(-nt.x,-nt.z),V.add(et),e.push(et.geometry),I.lift)for(let[xt,Bt]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let Vt=I.a[0]+xt*(E/2+.25),Gt=I.a[2]+Bt*(H/2+.25);a("brass",He(new Dt(.09,.09,I.b[1]-I.a[1]+2.4,10),[Vt,(I.a[1]+I.b[1])/2+.6,Gt]))}i.push((xt,Bt)=>{j.map.offset.y=-(Bt*.5%1)}),n.push(()=>{V.position.copy(M.body.position)});break}case"goal":{let E=new Me;E.position.set(I.p[0],I.p[1],I.p[2]),we.add(E);let z=new At(new Rn(1.05,.13,16,64),$t.brassHi);z.rotation.x=Math.PI/2,z.position.y=.1,z.castShadow=!0;let H=new At(new Qi(.95,48),$t.amber);H.rotation.x=-Math.PI/2,H.position.y=.02;let V=p(new fe({map:kb,color:new ht(1.4,.9,.4),transparent:!0,depthWrite:!1,blending:Ze,side:Ye,fog:!1})),W=new At(new Dt(.85,1.05,7,32,1,!0),V);W.position.y=3.5;let $=new yo(16757850,30,12,2);$.position.y=1.2,E.add(z,H,W,$),e.push(z.geometry,H.geometry,W.geometry),i.push((q,j)=>{if(V.opacity=.75+.25*Math.sin(j*2.2),z.rotation.z=j*.4,Math.random()<q*14){let et=Math.random()*Math.PI*2;vn.spawn(I.p[0]+Math.cos(et)*.9,I.p[1]+.2,I.p[2]+Math.sin(et)*.9,{vx:0,vy:1.2+Math.random()*1.6,vz:0,life:1.6,size:.16,col:[2.4,1.5,.5],drag:.2})}}),Gu=E;break}case"lamp":break;default:am(M,g)}}for(let M in o){if(!o[M].length)continue;let I=o[M].map(H=>H.index?H.toNonIndexed():H),E=Wn(I);if(o[M].forEach(H=>H.dispose()),I.forEach(H=>H.dispose()),!E)continue;let z=M==="neonTrim"||M==="neonPink"||M==="neonCyan";f(E,Cl.get(M),M!=="darkSteel"&&!z,!z)}let v=[];for(let M of ue.things){if(M.type!=="lamp")continue;let[I,E,z]=M.el.p,H=rm(De.lamp.style,$t,Cl,ls,v.length);H.position.set(I,E,z),we.add(H);let V=H.userData;V.lc=new ht(V.col??De.lamp.color);let W=new Ki(new Pi({map:ls,color:V.lc.clone().multiplyScalar(1.7),blending:Ze,depthWrite:!1,transparent:!0}));W.scale.setScalar(1.8),W.position.set(V.bx||0,V.bulbY,0),H.add(W),e.push(...V.geos,W.material),V.ownMat&&e.push(V.ownMat),v.push(H)}let b=Math.min(4,v.length),_=[];for(let M=0;M<b;M++){let I=new yo(De.lamp.color,14,9,2);we.add(I),_.push(I)}let N=ue.checks.map(M=>{let I=new Me;I.position.copy(M.p),we.add(I);let E=new At(new Dt(.06,.08,1.6,10),$t.brass);E.position.y=.8,E.castShadow=!0;let z=p(new ee({color:4860436,emissive:16751168,emissiveIntensity:.15,roughness:.6,side:Ye})),H=new At(new Ae(.7,.45),z);H.position.set(.36,1.35,0);let V=p(new ee({color:1708554,emissive:16751168,emissiveIntensity:.3})),W=new At(new je(.13,14,10),V);W.position.y=1.68;let $=new At(new Ya(.55,.7,36),p(new fe({color:new ht(1.2,.7,.3),transparent:!0,opacity:.35,depthWrite:!1})));return $.rotation.x=-Math.PI/2,$.position.y=.02,I.add(E,H,W,$),e.push(E.geometry,H.geometry,W.geometry,$.geometry),i.push((q,j)=>{H.rotation.y=Math.sin(j*2+M.p.x)*.25,M.on&&(V.emissiveIntensity=5,z.emissiveIntensity=.8,z.color.setHex(11037226))}),I}),C=(()=>{let M=new Dt(.34,.34,.14,28).translate(0,.32,0),I=new Dt(.11,.06,.62,12).translate(0,-.06,0),E=[M,I];for(let V=0;V<5;V++)E.push(new Rn(.12-V*.008,.035,6,14).rotateX(Math.PI/2+.25).translate(0,.16-V*.11,0));let z=E.map(V=>(V.index,V)),H=Wn(z);return E.forEach(V=>V.dispose()),H})(),D=new Wt(.5,.06,.09).translate(0,.39,0);e.push(C,D);let F=ue.items.map((M,I)=>{let E=new Me;E.position.copy(M.p),we.add(E);let z=new Me;z.position.y=.75,z.rotation.z=.5,E.add(z);let H=new At(C,$t.brassHi);H.castShadow=!0;let V=new At(D,$t.slot);z.add(H,V);let W=new Ki(new Pi({map:ls,color:new ht(1.6,1.2,.5),blending:Ze,depthWrite:!1,transparent:!0,opacity:.6}));W.scale.setScalar(1.7),W.position.y=.75,E.add(W),e.push(W.material);let $={g:E,inner:z,sp:W,t:0,it:M};return i.push((q,j)=>{if(!M.got)z.rotation.y=j*2+I,z.position.y=.75+Math.sin(j*2.4+I)*.12;else if(E.visible){$.t+=q;let et=$.t/.45;z.position.y+=q*6,z.rotation.y+=q*20,E.scale.setScalar(Math.max(.01,1+et*.6-et*et*1.6)),W.material.opacity=.6*(1-et),et>=1&&(E.visible=!1)}}),$}),A=new Me;we.add(A);let w=vm();if(De.ball==="hot"){w=vm().clone(),w.emissive=new ht(1,.3,.05),w.emissiveIntensity=1.2,e.push(w);let M=new Ki(new Pi({map:ls,color:new ht(2.2,.8,.2),blending:Ze,depthWrite:!1,transparent:!0,opacity:.6}));M.scale.setScalar(yn*4.2),A.add(M),e.push(M.material),i.push((I,E)=>{let z=.5+.5*Math.sin(E*3.1);if(w.emissiveIntensity=.9+.6*z,M.material.opacity=.45+.25*z,Math.random()<I*6){let H=ue.ball.position;vn.spawn(H.x+(Math.random()-.5)*.5,H.y+.2,H.z+(Math.random()-.5)*.5,{vx:0,vy:1.5,vz:0,life:.6,size:.08,col:[3,1.1,.2],drag:.5})}})}else if(De.ball==="glass"){w=Bl==="low"?new Je({color:11069695,roughness:.04,metalness:0,transparent:!0,opacity:.42,clearcoat:1,envMapIntensity:1.6}):new Je({color:16777215,roughness:.02,metalness:0,transmission:1,thickness:.9,ior:1.45,attenuationColor:new ht(.62,.9,1),attenuationDistance:1.6,clearcoat:1,envMapIntensity:1.4,specularIntensity:1}),e.push(w);let M=new At(new je(yn*.42,32,20),$t.brassHi);M.castShadow=!1;let I=new At(new Rn(yn*.62,.025,8,40),$t.brassHi);A.add(M,I),e.push(M.geometry,I.geometry)}let y=new At(new je(yn,64,48),w);y.castShadow=!0,y.receiveShadow=!1,A.add(y),e.push(y.geometry);let R=new k;m.getCenter(R);let S=new k;m.getSize(S);let T=Math.max(S.x,S.z)*.5+4,P=sm(s,{bb:m,minTop:x,center:R,radius:T,M:$t,bank:Cl,renderer:Ke,q:Bl,seed:r+1,glowTex:ls});dn.add(P.group),Ge={dispose:e,dyn:n,anim:i,ballG:A,screwVis:F,checkVis:N,lampLights:v,plights:_,center:R,radius:T,minTop:x,goalG:Gu,deco:P},Gu=null,vn.clear(),sw()}var Vu=null,Gu=null;function Zb(){if(Ge){for(let r of[...we.children])r!==vn.pts&&we.remove(r);for(let r of Ge.dispose)r.dispose&&r.dispose();if(Ge.deco){dn.remove(Ge.deco.group);for(let r of Ge.deco.dispose)r.dispose&&r.dispose()}Ge=null}}function $b(r,t){for(let o of Ge.dyn)o();for(let o of Ge.anim)o(r,t);Ge.ballG.position.copy(ue.ball.position),Ge.ballG.quaternion.copy(ue.ball.quaternion);let e=ue.ball.position,n=Ge.lampLights.map(o=>[o,(o.position.x-e.x)**2+(o.position.z-e.z)**2]).sort((o,a)=>o[1]-a[1]).slice(0,Ge.plights.length).map(o=>o[0]),i=new Set(Ge.plights.map(o=>o.userData.lamp).filter(Boolean)),s=Math.min(1,r*3);Ge.plights.forEach((o,a)=>{let l=o.userData;if(l.lamp&&!n.includes(l.lamp)&&(l.k=Math.max(0,(l.k||0)-s),l.k<=0&&(i.delete(l.lamp),l.lamp=null)),l.lamp)n.includes(l.lamp)&&(l.k=Math.min(1,(l.k||0)+s));else{let h=n.find(d=>!i.has(d));h&&(l.lamp=h,l.k=0,i.add(h))}let c=l.lamp;c&&(o.position.set(c.position.x+(c.userData.bx||0),c.position.y+c.userData.bulbY,c.position.z),o.color.copy(c.userData.lc)),o.intensity=14*(l.k||0)*(.97+.03*Math.sin(t*1.7+a*2))})}var Zu=new le,Cm=new le;function Im(r){Zu.lookAt(new k(...r),new k(0,0,0),new k(0,1,0)),Cm.copy(Zu).transpose()}Im([9,22,7]);var Fr=new k;function jb(r,t){let e=(Ce.shadow.camera.right-Ce.shadow.camera.left)/Ce.shadow.mapSize.x;Fr.copy(r).applyMatrix4(Cm),Fr.x=Math.round(Fr.x/e)*e,Fr.y=Math.round(Fr.y/e)*e,t.copy(Fr.applyMatrix4(Zu))}var Il=null;function vm(){if(Il)return Il;let r=1024,t=512,e=(o,a,l)=>{let c=(f,p,x)=>{o.fillStyle=x;for(let m of[f*r,f*r+r])o.fillRect(m-p/2,0,p,t);o.fillRect(f*r-p/2-r,0,p,t)};o.fillStyle=l?"#2e2e2e":"#eef0f2",o.fillRect(0,0,r,t);let h=l?"#5a5a5a":"#d9a548",d=l?"#4a4a4a":"#c8744a",u=l?"#8a8a8a":"#3a2a18";for(let f of[0,.5])c(f,26,u),c(f,20,h);for(let f of[.25,.75])c(f,12,u),c(f,8,d);o.fillStyle=u,o.fillRect(0,t/2-15,r,30),o.fillStyle=h,o.fillRect(0,t/2-12,r,24),l||(o.fillStyle="rgba(255,240,200,0.35)",o.fillRect(0,t/2-12,r,4))},n=Vs(r,t,o=>e(o,null,!1)),i=Vs(r,t,o=>e(o,null,!0),!1),s=Ke.capabilities.getMaxAnisotropy?Ke.capabilities.getMaxAnisotropy():1;return n.anisotropy=i.anisotropy=Math.min(8,s),Il=new Je({color:16777215,map:n,metalness:1,roughness:1,roughnessMap:i,envMapIntensity:1}),Il}var Zt={ix:0,iz:0,tx:0,tz:0,raw:null,base:null,gotEvent:!1,keys:new Set,drag:null,enabled:!1},Wu={soft:26,mid:20,hard:14};function Jb(){return((screen.orientation&&typeof screen.orientation.angle=="number"?screen.orientation.angle:window.orientation||0)%360+360)%360}function Kb(r){let t=r.beta||0,e=r.gamma||0,n=Jb();return n===90?[t,-e]:n===270?[-t,e]:n===180?[-e,-t]:[e,t]}function Qb(r){r.beta==null&&r.gamma==null||(Zt.gotEvent=!0,Zt.raw=Kb(r),Zt.base||(Zt.base=Zt.raw.slice()))}var _m=!1;async function id(r){if(_m)return!0;try{let t=window.DeviceOrientationEvent;return!t||typeof t.requestPermission=="function"&&(!r||await t.requestPermission()!=="granted")?!1:(window.addEventListener("deviceorientation",Qb),_m=!0,!0)}catch{return!1}}function Pm(){setTimeout(()=>{me.set.control==="tilt"&&!Zt.gotEvent&&(me.set.control="touch",Fo=!0,Fl(),Ul(),zo(),kr("\u3053\u306E\u753B\u9762\u3067\u306F\u50BE\u304D\u30BB\u30F3\u30B5\u30FC\u304C\u5C4A\u304B\u3078\u3093\u304B\u3063\u305F\u3002\u6307\u3067\u30C9\u30E9\u30C3\u30B0\u3057\u3066\u64CD\u4F5C\u3057\u3066\u306A",4200))},1600)}var Fo=!1;function sd(){Zt.raw&&(Zt.base=Zt.raw.slice()),kr("\u3044\u307E\u306E\u6301\u3061\u65B9\u3092\u6C34\u5E73\u306B\u3057\u305F\u3067",1500)}window.addEventListener("keydown",r=>{let t=r.key;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(t)&&r.preventDefault(),Zt.keys.add(t.length===1?t.toLowerCase():t),Jt==="play"||Jt==="intro"?t==="Escape"||t==="p"||t==="P"?ld():t==="r"||t==="R"?ad():(t==="c"||t==="C")&&sd():Jt==="pause"&&(t==="Escape"||t==="p")?cd():Jt==="result"&&(t==="Enter"||t===" ")&&ne("bNext").click()});window.addEventListener("keyup",r=>{let t=r.key;Zt.keys.delete(t.length===1?t.toLowerCase():t)});window.addEventListener("blur",()=>Zt.keys.clear());var Bo=ne("joy"),Nm=ne("knob");zr.addEventListener("pointerdown",r=>{Qt.init(),(Jt==="play"||Jt==="intro")&&(Zt.drag={id:r.pointerId,x:r.clientX,y:r.clientY,dx:0,dy:0},zr.setPointerCapture(r.pointerId),Bo.style.display="block",Bo.style.left=r.clientX+"px",Bo.style.top=r.clientY+"px",Nm.style.transform="")});zr.addEventListener("pointermove",r=>{let t=Zt.drag;if(!t||t.id!==r.pointerId)return;t.dx=r.clientX-t.x,t.dy=r.clientY-t.y;let e=60,n=Math.hypot(t.dx,t.dy),i=n>e?e/n:1;Nm.style.transform=`translate(${t.dx*i}px,${t.dy*i}px)`});var Lm=r=>{let t=Zt.drag;!t||t.id!==r.pointerId||(Zt.drag=null,Bo.style.display="none")};zr.addEventListener("pointerup",Lm);zr.addEventListener("pointercancel",Lm);function tw(r){let t=0,e=0,n=Zt.keys,i=(n.has("ArrowRight")||n.has("d")?1:0)-(n.has("ArrowLeft")||n.has("a")?1:0),s=(n.has("ArrowDown")||n.has("s")?1:0)-(n.has("ArrowUp")||n.has("w")?1:0);if(i||s)t=i,e=s,i&&s&&(t*=.7071,e*=.7071);else if(Zt.drag){let l=Wu[me.set.sens]===26?85:Wu[me.set.sens]===14?50:66;t=Zt.drag.dx/l,e=Zt.drag.dy/l,me.set.invert==="1"&&(e=-e)}else if(me.set.control==="tilt"&&Zt.raw&&Zt.base){let l=Wu[me.set.sens]||20;t=(Zt.raw[0]-Zt.base[0])/l,e=(Zt.raw[1]-Zt.base[1])/l,me.set.invert==="1"&&(e=-e),Math.hypot(t,e)<.04&&(t=0,e=0)}let o=Math.hypot(t,e);o>1&&(t/=o,e/=o),Zt.enabled||(t=0,e=0);let a=1-Math.exp(-r*(i||s?9:14));Zt.ix+=(t-Zt.ix)*a,Zt.iz+=(e-Zt.iz)*a}var Qt=new Rl;Qt.sfx=me.set.sfx==="1";Qt.music=me.set.music==="1";var ew=["title","select","hud","intro","pause","settings","result"];function ds(...r){for(let t of ew)ne(t).classList.toggle("on",r.includes(t))}var Jt="title",Mm=0;function kr(r,t=1800){let e=ne("toast");e.textContent=r,e.classList.add("on"),clearTimeout(Mm),Mm=setTimeout(()=>e.classList.remove("on"),t)}var Uo=r=>{let t=Math.floor(r/60),e=r-t*60;return`${t}:${e<10?"0":""}${e.toFixed(1)}`},Bm=["\u4E26","\u4E0A","\u7279\u4E0A"];function nw(r,t,e){return t===3&&r<=e?2:t>=2||r<=e*1.5?1:0}function iw(){let r=ne("grid");r.innerHTML="";let t=null;ss.forEach((e,n)=>{if(e.theme!==t){t=e.theme;let a=document.createElement("div");a.className="world w-"+e.theme,a.innerHTML=`<span>${(Ro[e.theme]||Ro.workshop).name}</span>`,r.appendChild(a)}let i=me.best[n],s=document.createElement("button");s.className="card w-"+e.theme;let o=[0,1,2].map(a=>`<i class="dot${i&&i.screws>a?" on":""}"></i>`).join("");s.innerHTML=`<div class="no">\u5176\u306E${e.no}</div><div class="nm">${e.name}</div>
      <div class="meta"><span>${i?"\u6700\u901F "+Uo(i.time):"\u672A\u6311\u6226"}</span><span class="dots">${o}</span></div>
      ${i?`<div class="stamp"><span class="hanko">${Bm[i.rank]}</span></div>`:""}`,s.onclick=()=>{Qt.init(),Qt.click(),zl(n)},r.appendChild(s)})}function sw(){let r=ss[us];ne("hStage").innerHTML=`<small>\u5176\u306E${r.no}</small>${r.name}`,document.querySelectorAll("#screws .sc").forEach(t=>t.classList.remove("on","pop"))}function zo(){ne("calib").style.display=me.set.control==="tilt"?"":"none",ne("ctlNote").textContent=Fo?"\u3053\u306E\u753B\u9762\u3067\u306F\u30BB\u30F3\u30B5\u30FC\u304C\u4F7F\u3048\u3078\u3093":me.set.control==="tilt"?"\u30B9\u30DE\u30DB\u3092\u50BE\u3051\u308B":me.set.control==="touch"?"\u753B\u9762\u3092\u30C9\u30E9\u30C3\u30B0":"\u77E2\u5370\u30AD\u30FC/WASD",ne("footHint").textContent=me.set.control==="tilt"?"\u30B9\u30DE\u30DB\u3092\u50BE\u3051\u3066\u92FC\u306E\u7389\u3092\u8EE2\u304C\u3057\u3001\u5149\u308B\u53F0\u3078\u904B\u307C\u3046":me.set.control==="touch"?"\u753B\u9762\u3092\u30C9\u30E9\u30C3\u30B0\u3059\u308B\u3068\u76E4\u304C\u50BE\u304F\u3002\u5149\u308B\u53F0\u3078\u7389\u3092\u904B\u307C\u3046":"\u77E2\u5370\u30AD\u30FC/WASD\u3067\u76E4\u3092\u50BE\u3051\u308B\u3002R:\u3084\u308A\u76F4\u3057 Esc:\u4F11\u6B62 C:\u6C34\u5E73"}function Ul(){document.querySelectorAll("#settings .seg").forEach(r=>{let t=r.dataset.k;r.querySelectorAll("button").forEach(e=>e.classList.toggle("on",e.dataset.v===String(me.set[t])))})}document.querySelectorAll("#settings .seg").forEach(r=>{r.addEventListener("click",async t=>{let e=t.target.closest("button");if(!e)return;let n=r.dataset.k,i=e.dataset.v;Qt.init(),Qt.click(),me.set[n]=i,n==="quality"&&(i==="auto"&&(Ur=Qu?"mid":"high"),ed()),n==="sfx"&&Qt.setSfx(i==="1"),n==="music"&&Qt.setMusic(i==="1"),n==="control"&&i==="tilt"&&(Fo=!1,await id(!0)?(Zt.gotEvent=!1,Pm()):(me.set.control="touch",Fo=!0,kr("\u50BE\u304D\u30BB\u30F3\u30B5\u30FC\u304C\u4F7F\u3048\u3078\u3093\u304B\u3063\u305F\u3002\u6307\u64CD\u4F5C\u306B\u3057\u3068\u304F\u3067",3e3))),Fl(),Ul(),zo()})});var rw=null;function rd(r){rw=r,Ul(),zo(),ne("settings").classList.add("on")}ne("bSetClose").onclick=()=>{Qt.click(),ne("settings").classList.remove("on")};ne("bTitleSet").onclick=()=>{Qt.init(),Qt.click(),rd("title")};ne("bSelSet").onclick=()=>{Qt.click(),rd("select")};ne("bPSet").onclick=()=>{Qt.click(),rd("pause")};ne("bStart").onclick=async()=>{Qt.init(),Qt.click(),me.set.control==="tilt"&&(await id(!0)?(Zt.gotEvent=!1,Pm()):(me.set.control="touch",Fo=!0,Fl(),kr("\u50BE\u304D\u30BB\u30F3\u30B5\u30FC\u304C\u4F7F\u3048\u3078\u3093\u304B\u3063\u305F\u3002\u6307\u3067\u30C9\u30E9\u30C3\u30B0\u3057\u3066\u904A\u3093\u3067\u306A",3500))),zo(),od()};ne("bSelBack").onclick=()=>{Qt.click(),ow()};ne("bPause").onclick=()=>{Qt.click(),ld()};ne("calib").onclick=()=>{Qt.click(),sd()};ne("bResume").onclick=()=>{Qt.click(),cd()};ne("bPCalib").onclick=()=>{Qt.click(),sd(),cd()};ne("bRetry").onclick=()=>{Qt.click(),ad()};ne("bToSel").onclick=()=>{Qt.click(),od()};ne("bNext").onclick=()=>{Qt.click(),zl((us+1)%ss.length)};ne("bAgain").onclick=()=>{Qt.click(),ad()};ne("bResSel").onclick=()=>{Qt.click(),od()};document.addEventListener("visibilitychange",()=>{document.hidden&&(Jt==="play"||Jt==="intro")&&ld()});function ow(){Jt="title",ds("title"),Zt.enabled=!1}function od(){Jt="select",iw(),ds("select"),Zt.enabled=!1}var $u=0,cs=0,Do=0,ju=0,Sn=0,Ju=0;function zl(r){Rm(r),cs=0,$u=0,Do=0,Jt="intro",Zt.enabled=!1,Zt.ix=Zt.iz=0;let t=ss[r];ne("intro").innerHTML=`<div class="band"><div class="wn">${(Ro[t.theme]||Ro.workshop).name}</div><div class="no">\u5176\u306E${t.no}</div><div class="nm">${t.name}</div><div class="hint">${t.hint}</div></div>`,ds("hud","intro"),ne("timer").textContent=Uo(0),hw()}function ad(){zl(us)}function ld(){Jt!=="play"&&Jt!=="intro"||(Dm=Jt,Jt="pause",ds("hud","pause"),Zt.drag=null,Bo.style.display="none")}var Dm="play";function cd(){Jt=Dm,ds("hud",...Jt==="intro"?["intro"]:[])}function aw(){Jt="play",Zt.enabled=!0,me.set.control==="tilt"&&Zt.raw&&(Zt.base=Zt.raw.slice()),ne("intro").innerHTML='<div class="go">\u306F\u3058\u3081</div>',setTimeout(()=>{Jt==="play"&&ds("hud")},750)}function Fm(){if(Jt==="goal"||Jt==="result")return;ue.goalReached=!0,Jt="goal",Do=0,Zt.enabled=!1,Qt.goal();let r=ue.goal;vn.burst(r.x,r.y+.6,r.z,{n:90,speed:7,up:5,col:[3,2.1,.8],size:.3,life:1.6,grav:-5,drag:1.2}),ue.ball.type=wt.KINEMATIC,ue.ball.velocity.setZero(),ue.ball.angularVelocity.set(0,9,0),zm(.5)}function Um(){Jt="result";let r=ss[us],t=ue.items.filter(o=>o.got).length,e=nw(cs,t,r.par),n=me.best[us],i=!n||cs<n.time;me.best[us]={time:n?Math.min(n.time,cs):cs,screws:Math.max(n?n.screws:0,t),rank:Math.max(n?n.rank:0,e)},Fl(),ne("resName").textContent=`\u5176\u306E${r.no}\u3000${r.name}`,ne("rTime").innerHTML=Uo(cs)+(i&&n?'<span class="new">\u65B0\u8A18\u9332</span>':""),ne("rScrew").textContent=`${t} / 3`,ne("rFall").textContent=`${ue.falls} \u56DE`,ne("rPar").textContent=Uo(r.par);let s=ne("resStamp");s.textContent=Bm[e],s.classList.remove("hit"),ne("bNext").textContent=us===ss.length-1?"\u5176\u306E\u4E00\u3078\u623B\u308B":"\u6B21\u306E\u76E4\u3078",ds("result"),setTimeout(()=>{s.classList.add("hit"),Qt.stamp()},450)}function zm(r){let t=ne("flash");t.style.transition="none",t.style.opacity=r,requestAnimationFrame(()=>{t.style.transition="opacity .6s",t.style.opacity=0})}function lw(){let r=ue.events;for(let t of r)switch(t.type){case"hit":if(Qt.hit(t.v,t.metal),t.v>5){let e=ue.ball.position;vn.burst(e.x,e.y-.3,e.z,{n:6,speed:3,up:1,col:[2,1.4,.7],size:.1,life:.4,grav:-10})}t.v>8&&(Sn=Math.max(Sn,.12));break;case"bumper":{Qt.bumper();let e=ue.ball.position;vn.burst(e.x,e.y,e.z,{n:16,speed:5,up:1,col:[3,1.2,.5],size:.16,life:.5}),Sn=Math.max(Sn,.15);break}case"bridge":Qt.creak();break;case"thud":Qt.thud(),Sn=Math.max(Sn,.35);break;case"screw":{Qt.screw();let e=ue.items.filter(i=>i.got).length,n=document.querySelectorAll("#screws .sc")[e-1];n&&(n.classList.add("on","pop"),setTimeout(()=>n.classList.remove("pop"),300)),vn.burst(t.it.p.x,t.it.p.y+.8,t.it.p.z,{n:28,speed:4,up:3,col:[3,2.2,.9],size:.2,life:.8});break}case"check":Qt.check(),kr("\u4E2D\u7D99\u306E\u706F\u304C\u3068\u3082\u3063\u305F",1300),vn.burst(t.c.p.x,t.c.p.y+1.7,t.c.p.z,{n:30,speed:3,up:2,col:[3,1.8,.6],size:.18,life:.9});break;case"jump":{Qt.jump();let e=t.j.p;vn.burst(e.x,e.y+.2,e.z,{n:24,speed:4,up:2,col:[2.6,1.6,.6],size:.2,life:.6,spread:1});break}case"button":Qt.button(),kr("\u3069\u3053\u304B\u3067\u6249\u304C\u958B\u3044\u305F",1500),Sn=Math.max(Sn,.1);break;case"gate":t.close?Qt.slam():Qt.gateOpen();break;case"splash":{Qt.splash(t.v);let e=t.p,n=Math.min(40,8+t.v*4),i=nd==="crystal"?[.6,1.6,2]:[1.2,1.4,1.7];vn.burst(e.x,e.y,e.z,{n,speed:2+t.v*.35,up:2.5,col:i,size:.18,life:.7,grav:-14,drag:.6});break}case"blade":if(Ju<=0){Ju=.25,Qt.clang();let e=ue.ball.position;vn.burst(e.x,e.y+.2,e.z,{n:18,speed:6,up:1.5,col:[3,2.6,2],size:.1,life:.35,grav:-12}),Sn=Math.max(Sn,.2)}break;case"respawnThing":Qt.poof();break;case"goal":Fm();break;case"fall":Qt.fall(),ju=1,Dl=.25;break}r.length=0}var En=new k,Lo=new k,bm=new k,Dl=0,cw=new k(0,13.5,10.5);function Om(){let r=un.aspect<.8?1.18:1;return zi.copy(cw).multiplyScalar(r)}function hw(){let r=ue.ball.position;En.set(r.x,r.y,r.z),Lo.copy(En).add(Om())}var Pl=new $e,Po=new Re,qu=new k,wm=new k,Ku=performance.now(),No=0,Gs=0,Nl=0,Xu=0,Em=0,Sm=!1;function km(r){requestAnimationFrame(km);let t=Math.min(.1,(r-Ku)/1e3);if(Ku=r,Gs+=t,Qt.tick(),Ju-=t,me.set.quality==="auto"&&Jt==="play"&&(Em+=t,Nl+=t,Xu++,Em>4&&Nl>2.5)){let n=Xu/Nl;Nl=0,Xu=0,n<42&&Ur!=="low"&&!Sm&&(Ur=Ur==="high"?"mid":"low",ed(),Sm=Ur==="low")}if(tw(t),ue){{let o=Jt==="play",a=o;if(ue.setTilt(a?Zt.ix:0,a?Zt.iz:0),Jt==="intro"&&($u+=t,$u>2.1&&aw()),o&&(cs+=t),Jt==="play"||Jt==="intro"||Jt==="goal"){No+=t;let l=0;for(;No>=ku&&l<14;){if(Jt==="goal"){let c=ue.goal,h=ue.ball;h.position.x+=(c.x-h.position.x)*.04,h.position.z+=(c.z-h.position.z)*.04,h.position.y+=(c.y+1.4-h.position.y)*.03}if(ue.step(ku),No-=ku,l++,lw(),Jt!=="play"&&Jt!=="intro"&&Jt!=="goal")break}l>=14&&(No=0)}else No=0;Jt==="goal"&&(Do+=t,Do>1.9&&Um()),o&&(ne("timer").textContent=Uo(cs))}let n=ue.ball,i=!1;if(Jt==="play"){for(let o of ue.world.contacts)if(o.bi===n||o.bj===n){i=!0;break}}Qt.roll(Jt==="play"?n.velocity.length():0,i),Uu(ue.tilt[0],ue.tilt[1],Ob,Po),Pl.set(Po.x,Po.y,Po.z,Po.w);let s=Math.max(n.position.y,ue.respawn.y-5);if(qu.set(n.position.x,s,n.position.z),wm.copy(qu).applyQuaternion(Pl),we.quaternion.copy(Pl),we.position.copy(qu).sub(wm),$b(t,Gs),vn.update(t),ne("bubble").style.transform=`translate(${-Zt.ix*24}px,${-Zt.iz*24}px)`,Jt==="title"||Jt==="select"){let o=Ge.center,a=Ge.radius,l=Gs*.08;Lo.set(o.x+Math.sin(l)*a*.9,o.y+a*.75+4,o.z+Math.cos(l)*a*.9),En.lerp(o,1-Math.exp(-t*2)),un.position.lerp(Lo,1-Math.exp(-t*2)),un.lookAt(En)}else{let o=zi.set(n.position.x,Math.max(n.position.y,ue.respawn.y-4),n.position.z);o.applyQuaternion(Pl).add(we.position);let a=Dl>0?1:1-Math.exp(-t*(Jt==="goal"?2:6));Dl=Math.max(0,Dl-t);let l=Jt==="play"?.25:0;bm.set(o.x+n.velocity.x*l,o.y,o.z+n.velocity.z*l),En.lerp(bm,a);let c=Om().clone();Jt==="goal"&&c.applyAxisAngle(new k(0,1,0),Do*.6).multiplyScalar(.75),Lo.copy(En).add(c),un.position.lerp(Lo,a),Sn>0&&(un.position.x+=(Math.random()-.5)*Sn,un.position.y+=(Math.random()-.5)*Sn,Sn=Math.max(0,Sn-t*1.2)),un.lookAt(En.x,En.y,En.z-1.2)}jb(En,Ce.target.position),Ce.position.copy(Ce.target.position).add(zi.set(...De.keyOff)),Or.target.position.copy(En),Or.position.copy(En).add(zi.set(...De.rimOff)),Ws.uniforms.uT.value=Gs,Ws.uniforms.uC.value.copy(En),Yu.material.uniforms.uT.value=Gs,Yu.material.uniforms.uC.value.copy(En),Ge.deco&&Ge.deco.update(t,Gs),ju>0&&(ju=0,zm(.25))}let e=Ke.getPixelRatio();Ws.uniforms.uPR.value=e,vn.m.uniforms.uPR.value=e,td.position.copy(un.position),hs&&(hs.uniforms.uT.value=Gs),In?In.render():Ke.render(dn,un)}ed();Rm(0);un.position.set(Ge.center.x,Ge.center.y+20,Ge.center.z+20);En.copy(Ge.center);zo();Ul();ds("title");requestAnimationFrame(r=>{Ku=r,km(r)});setTimeout(()=>{let r=ne("loading");r.style.opacity=0,setTimeout(()=>r.remove(),700)},250);window.__jc={get game(){return ue},get state(){return Jt},startStage:zl,showResult:Um,onGoal:Fm};me.set.control==="tilt"&&id(!1);})();
