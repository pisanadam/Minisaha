// Mini Saha 3D match view. Source: render3d/. Includes three.js, MIT License, (c) 2010-2025 three.js authors.
(()=>{var ra="172";var Vc=0,nl=1,Gc=2;var il=1,aa=2,yn=3,kn=0,It=1,bt=2,Un=0,oi=1,qs=2,sl=3,rl=4,Wc=5,Wn=100,Xc=101,qc=102,Yc=103,Zc=104,Jc=200,$c=201,jc=202,Kc=203,Nr=204,Fr=205,Qc=206,eh=207,th=208,nh=209,ih=210,sh=211,rh=212,ah=213,oh=214,oa=0,la=1,ca=2,li=3,ha=4,ua=5,fa=6,da=7,al=0,lh=1,ch=2,Nn=0,hh=1,uh=2,fh=3,pa=4,dh=5,ph=6,mh=7,Yo="attached",gh="detached",ol=300,pi=301,mi=302,ma=303,ga=304,Ys=306,ci=1e3,Gn=1001,zr=1002,Bt=1003,_h=1004;var Zs=1005;var un=1006,_a=1007;var Yn=1008;var Mn=1009,ll=1010,cl=1011,Ki=1012,xa=1013,Zn=1014,sn=1015,Qi=1016,va=1017,ya=1018,gi=1020,hl=35902,ul=1021,fl=1022,$t=1023,dl=1024,pl=1025,ai=1026,hi=1027,Ma=1028,ba=1029,ml=1030,Sa=1031;var wa=1033,Js=33776,$s=33777,js=33778,Ks=33779,Ea=35840,Ta=35841,Aa=35842,Ra=35843,Ca=36196,Ia=37492,Pa=37496,ka=37808,La=37809,Da=37810,Ua=37811,Na=37812,Fa=37813,za=37814,Oa=37815,Ba=37816,Ha=37817,Va=37818,Ga=37819,Wa=37820,Xa=37821,Qs=36492,qa=36494,Ya=36495,gl=36283,Za=36284,Ja=36285,$a=36286;var Ms=2300,Or=2301,Ur=2302,Zo=2400,Jo=2401,$o=2402;var xh=3200,vh=3201;var _l=0,yh=1,dn="",yt="srgb",ui="srgb-linear",bs="linear",et="srgb";var ri=7680;var jo=519,Mh=512,bh=513,Sh=514,xl=515,wh=516,Eh=517,Th=518,Ah=519,Br=35044;var vl="300 es",_n=2e3,Ss=2001,Ln=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mo=Math.PI/180,Hr=180/Math.PI;function In(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Lt[s&255]+Lt[s>>8&255]+Lt[s>>16&255]+Lt[s>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]).toLowerCase()}function Ge(s,e,t){return Math.max(e,Math.min(t,s))}function Nu(s,e){return(s%e+e)%e}function bo(s,e,t){return(1-t)*s+t*e}function gn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function tt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Pe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class s{constructor(e,t,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],m=n[5],g=n[8],_=i[0],p=i[3],d=i[6],S=i[1],M=i[4],v=i[7],R=i[2],A=i[5],T=i[8];return r[0]=a*_+o*S+l*R,r[3]=a*p+o*M+l*A,r[6]=a*d+o*v+l*T,r[1]=c*_+h*S+u*R,r[4]=c*p+h*M+u*A,r[7]=c*d+h*v+u*T,r[2]=f*_+m*S+g*R,r[5]=f*p+m*M+g*A,r[8]=f*d+m*v+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,m=c*r-a*l,g=t*u+n*f+i*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=f*_,e[4]=(h*t-i*l)*_,e[5]=(i*r-o*t)*_,e[6]=m*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(So.makeScale(e,t)),this}rotate(e){return this.premultiply(So.makeRotation(-e)),this}translate(e,t){return this.premultiply(So.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},So=new ke;function yl(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ws(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Rh(){let s=ws("canvas");return s.style.display="block",s}var uc={};function _i(s){s in uc||(uc[s]=!0,console.warn(s))}function Ch(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Ih(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ph(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var fc=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dc=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fu(){let s={enabled:!0,workingColorSpace:ui,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===et&&(i.r=Pn(i.r),i.g=Pn(i.g),i.b=Pn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===et&&(i.r=Vi(i.r),i.g=Vi(i.g),i.b=Vi(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===dn?bs:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ui]:{primaries:e,whitePoint:n,transfer:bs,toXYZ:fc,fromXYZ:dc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:n,transfer:et,toXYZ:fc,fromXYZ:dc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),s}var Ye=Fu();function Pn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Vi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ei,Vr=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ei===void 0&&(Ei=ws("canvas")),Ei.width=e.width,Ei.height=e.height;let n=Ei.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ei}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ws("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Pn(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pn(t[n]/255)*255):t[n]=Pn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zu=0,Es=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=In(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(wo(i[a].image)):r.push(wo(i[a]))}else r=wo(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function wo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Vr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ou=0,Rt=class s extends Ln{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Gn,i=Gn,r=un,a=Yn,o=$t,l=Mn,c=s.DEFAULT_ANISOTROPY,h=dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=In(),this.name="",this.source=new Es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ol)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ci:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case zr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ci:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case zr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=ol;Rt.DEFAULT_ANISOTROPY=1;var nt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],m=l[5],g=l[9],_=l[2],p=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,v=(m+1)/2,R=(d+1)/2,A=(h+f)/4,T=(u+_)/4,I=(g+p)/4;return M>v&&M>R?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=A/n,r=T/n):v>R?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=A/i,r=I/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=T/r,i=I/r),this.set(n,i,r,t),this}let S=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(u-_)/S,this.z=(f-h)/S,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this.w=Ge(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this.w=Ge(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gr=class extends Ln{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Rt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new Es(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Gr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ts=class extends Rt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wr=class extends Rt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ht=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],m=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==f||c!==m||h!==g){let p=1-o,d=l*f+c*m+h*g+u*_,S=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){let R=Math.sqrt(M),A=Math.atan2(R,d*S);p=Math.sin(p*A)/R,o=Math.sin(o*A)/R}let v=o*S;if(l=l*p+f*v,c=c*p+m*v,h=h*p+g*v,u=u*p+_*v,p===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*m-c*f,e[t+1]=l*g+h*f+c*u-o*m,e[t+2]=c*g+h*m+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),m=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u-f*m*g;break;case"YXZ":this._x=f*h*u+c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u+f*m*g;break;case"ZXY":this._x=f*h*u-c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u-f*m*g;break;case"ZYX":this._x=f*h*u-c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u+f*m*g;break;case"YZX":this._x=f*h*u+c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u-f*m*g;break;case"XZY":this._x=f*h*u-c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-i)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(i+a)/m,this._z=(r+c)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(r-c)/m,this._x=(i+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-i)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ge(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Eo.copy(this).projectOnVector(e),this.sub(Eo)}reflect(e){return this.sub(Eo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Eo=new k,pc=new Ht,fn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ln):ln.fromBufferAttribute(r,a),ln.applyMatrix4(e.matrixWorld),this.expandByPoint(ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hr.copy(n.boundingBox)),hr.applyMatrix4(e.matrixWorld),this.union(hr)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ln),ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fs),ur.subVectors(this.max,fs),Ti.subVectors(e.a,fs),Ai.subVectors(e.b,fs),Ri.subVectors(e.c,fs),Fn.subVectors(Ai,Ti),zn.subVectors(Ri,Ai),ti.subVectors(Ti,Ri);let t=[0,-Fn.z,Fn.y,0,-zn.z,zn.y,0,-ti.z,ti.y,Fn.z,0,-Fn.x,zn.z,0,-zn.x,ti.z,0,-ti.x,-Fn.y,Fn.x,0,-zn.y,zn.x,0,-ti.y,ti.x,0];return!To(t,Ti,Ai,Ri,ur)||(t=[1,0,0,0,1,0,0,0,1],!To(t,Ti,Ai,Ri,ur))?!1:(fr.crossVectors(Fn,zn),t=[fr.x,fr.y,fr.z],To(t,Ti,Ai,Ri,ur))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},wn=[new k,new k,new k,new k,new k,new k,new k,new k],ln=new k,hr=new fn,Ti=new k,Ai=new k,Ri=new k,Fn=new k,zn=new k,ti=new k,fs=new k,ur=new k,fr=new k,ni=new k;function To(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ni.fromArray(s,r);let o=i.x*Math.abs(ni.x)+i.y*Math.abs(ni.y)+i.z*Math.abs(ni.z),l=e.dot(ni),c=t.dot(ni),h=n.dot(ni);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Bu=new fn,ds=new k,Ao=new k,qt=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Bu.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ds.subVectors(e,this.center);let t=ds.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ds,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ao.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ds.copy(e.center).add(Ao)),this.expandByPoint(ds.copy(e.center).sub(Ao))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},En=new k,Ro=new k,dr=new k,On=new k,Co=new k,pr=new k,Io=new k,Gi=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,En)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=En.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(En.copy(this.origin).addScaledVector(this.direction,t),En.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ro.copy(e).add(t).multiplyScalar(.5),dr.copy(t).sub(e).normalize(),On.copy(this.origin).sub(Ro);let r=e.distanceTo(t)*.5,a=-this.direction.dot(dr),o=On.dot(this.direction),l=-On.dot(dr),c=On.lengthSq(),h=Math.abs(1-a*a),u,f,m,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,m=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ro).addScaledVector(dr,f),m}intersectSphere(e,t){En.subVectors(e.center,this.origin);let n=En.dot(this.direction),i=En.dot(En)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,En)!==null}intersectTriangle(e,t,n,i,r){Co.subVectors(t,e),pr.subVectors(n,e),Io.crossVectors(Co,pr);let a=this.direction.dot(Io),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;On.subVectors(this.origin,e);let l=o*this.direction.dot(pr.crossVectors(On,pr));if(l<0)return null;let c=o*this.direction.dot(Co.cross(On));if(c<0||l+c>a)return null;let h=-o*On.dot(Io);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ze=class s{constructor(e,t,n,i,r,a,o,l,c,h,u,f,m,g,_,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,f,m,g,_,p)}set(e,t,n,i,r,a,o,l,c,h,u,f,m,g,_,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=i,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=m,d[7]=g,d[11]=_,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ci.setFromMatrixColumn(e,0).length(),r=1/Ci.setFromMatrixColumn(e,1).length(),a=1/Ci.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,m=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=m+g*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=g+m*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,m=l*u,g=c*h,_=c*u;t[0]=f+_*o,t[4]=g*o-m,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=m*o-g,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,m=l*u,g=c*h,_=c*u;t[0]=f-_*o,t[4]=-a*u,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,m=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=g*c-m,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=m*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,m=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-f*u,t[8]=g*u+m,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*u+g,t[10]=f-_*u}else if(e.order==="XZY"){let f=a*l,m=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=a*h,t[9]=m*u-g,t[2]=g*u-m,t[6]=o*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hu,e,Vu)}lookAt(e,t,n){let i=this.elements;return Wt.subVectors(e,t),Wt.lengthSq()===0&&(Wt.z=1),Wt.normalize(),Bn.crossVectors(n,Wt),Bn.lengthSq()===0&&(Math.abs(n.z)===1?Wt.x+=1e-4:Wt.z+=1e-4,Wt.normalize(),Bn.crossVectors(n,Wt)),Bn.normalize(),mr.crossVectors(Wt,Bn),i[0]=Bn.x,i[4]=mr.x,i[8]=Wt.x,i[1]=Bn.y,i[5]=mr.y,i[9]=Wt.y,i[2]=Bn.z,i[6]=mr.z,i[10]=Wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],m=n[13],g=n[2],_=n[6],p=n[10],d=n[14],S=n[3],M=n[7],v=n[11],R=n[15],A=i[0],T=i[4],I=i[8],w=i[12],y=i[1],C=i[5],L=i[9],U=i[13],B=i[2],Y=i[6],G=i[10],$=i[14],V=i[3],ie=i[7],he=i[11],Me=i[15];return r[0]=a*A+o*y+l*B+c*V,r[4]=a*T+o*C+l*Y+c*ie,r[8]=a*I+o*L+l*G+c*he,r[12]=a*w+o*U+l*$+c*Me,r[1]=h*A+u*y+f*B+m*V,r[5]=h*T+u*C+f*Y+m*ie,r[9]=h*I+u*L+f*G+m*he,r[13]=h*w+u*U+f*$+m*Me,r[2]=g*A+_*y+p*B+d*V,r[6]=g*T+_*C+p*Y+d*ie,r[10]=g*I+_*L+p*G+d*he,r[14]=g*w+_*U+p*$+d*Me,r[3]=S*A+M*y+v*B+R*V,r[7]=S*T+M*C+v*Y+R*ie,r[11]=S*I+M*L+v*G+R*he,r[15]=S*w+M*U+v*$+R*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],m=e[14],g=e[3],_=e[7],p=e[11],d=e[15];return g*(+r*l*u-i*c*u-r*o*f+n*c*f+i*o*m-n*l*m)+_*(+t*l*m-t*c*f+r*a*f-i*a*m+i*c*h-r*l*h)+p*(+t*c*u-t*o*m-r*a*u+n*a*m+r*o*h-n*c*h)+d*(-i*o*h-t*l*u+t*o*f+i*a*u-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],m=e[11],g=e[12],_=e[13],p=e[14],d=e[15],S=u*p*c-_*f*c+_*l*m-o*p*m-u*l*d+o*f*d,M=g*f*c-h*p*c-g*l*m+a*p*m+h*l*d-a*f*d,v=h*_*c-g*u*c+g*o*m-a*_*m-h*o*d+a*u*d,R=g*u*l-h*_*l-g*o*f+a*_*f+h*o*p-a*u*p,A=t*S+n*M+i*v+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/A;return e[0]=S*T,e[1]=(_*f*r-u*p*r-_*i*m+n*p*m+u*i*d-n*f*d)*T,e[2]=(o*p*r-_*l*r+_*i*c-n*p*c-o*i*d+n*l*d)*T,e[3]=(u*l*r-o*f*r-u*i*c+n*f*c+o*i*m-n*l*m)*T,e[4]=M*T,e[5]=(h*p*r-g*f*r+g*i*m-t*p*m-h*i*d+t*f*d)*T,e[6]=(g*l*r-a*p*r-g*i*c+t*p*c+a*i*d-t*l*d)*T,e[7]=(a*f*r-h*l*r+h*i*c-t*f*c-a*i*m+t*l*m)*T,e[8]=v*T,e[9]=(g*u*r-h*_*r-g*n*m+t*_*m+h*n*d-t*u*d)*T,e[10]=(a*_*r-g*o*r+g*n*c-t*_*c-a*n*d+t*o*d)*T,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*m-t*o*m)*T,e[12]=R*T,e[13]=(h*_*i-g*u*i+g*n*f-t*_*f-h*n*p+t*u*p)*T,e[14]=(g*o*i-a*_*i-g*n*l+t*_*l+a*n*p-t*o*p)*T,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*f+t*o*f)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,m=r*h,g=r*u,_=a*h,p=a*u,d=o*u,S=l*c,M=l*h,v=l*u,R=n.x,A=n.y,T=n.z;return i[0]=(1-(_+d))*R,i[1]=(m+v)*R,i[2]=(g-M)*R,i[3]=0,i[4]=(m-v)*A,i[5]=(1-(f+d))*A,i[6]=(p+S)*A,i[7]=0,i[8]=(g+M)*T,i[9]=(p-S)*T,i[10]=(1-(f+_))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Ci.set(i[0],i[1],i[2]).length(),a=Ci.set(i[4],i[5],i[6]).length(),o=Ci.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],cn.copy(this);let c=1/r,h=1/a,u=1/o;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,t.setFromRotationMatrix(cn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=_n){let l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),m,g;if(o===_n)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ss)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=_n){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(a-r),f=(t+e)*c,m=(n+i)*h,g,_;if(o===_n)g=(a+r)*u,_=-2*u;else if(o===Ss)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ci=new k,cn=new ze,Hu=new k(0,0,0),Vu=new k(1,1,1),Bn=new k,mr=new k,Wt=new k,mc=new ze,gc=new Ht,Yt=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gc.setFromEuler(this),this.setFromQuaternion(gc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yt.DEFAULT_ORDER="XYZ";var As=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gu=0,_c=new k,Ii=new Ht,Tn=new ze,gr=new k,ps=new k,Wu=new k,Xu=new Ht,xc=new k(1,0,0),vc=new k(0,1,0),yc=new k(0,0,1),Mc={type:"added"},qu={type:"removed"},Pi={type:"childadded",child:null},Po={type:"childremoved",child:null},gt=class s extends Ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=In(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new k,t=new Yt,n=new Ht,i=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ze},normalMatrix:{value:new ke}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new As,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ii.setFromAxisAngle(e,t),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(e,t){return Ii.setFromAxisAngle(e,t),this.quaternion.premultiply(Ii),this}rotateX(e){return this.rotateOnAxis(xc,e)}rotateY(e){return this.rotateOnAxis(vc,e)}rotateZ(e){return this.rotateOnAxis(yc,e)}translateOnAxis(e,t){return _c.copy(e).applyQuaternion(this.quaternion),this.position.add(_c.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xc,e)}translateY(e){return this.translateOnAxis(vc,e)}translateZ(e){return this.translateOnAxis(yc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gr.copy(e):gr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(ps,gr,this.up):Tn.lookAt(gr,ps,this.up),this.quaternion.setFromRotationMatrix(Tn),i&&(Tn.extractRotation(i.matrixWorld),Ii.setFromRotationMatrix(Tn),this.quaternion.premultiply(Ii.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mc),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qu),Po.child=e,this.dispatchEvent(Po),Po.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mc),Pi.child=e,this.dispatchEvent(Pi),Pi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,e,Wu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,Xu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};gt.DEFAULT_UP=new k(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hn=new k,An=new k,ko=new k,Rn=new k,ki=new k,Li=new k,bc=new k,Lo=new k,Do=new k,Uo=new k,No=new nt,Fo=new nt,zo=new nt,Cn=class s{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),hn.subVectors(e,t),i.cross(hn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){hn.subVectors(i,t),An.subVectors(n,t),ko.subVectors(e,t);let a=hn.dot(hn),o=hn.dot(An),l=hn.dot(ko),c=An.dot(An),h=An.dot(ko),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Rn.x),l.addScaledVector(a,Rn.y),l.addScaledVector(o,Rn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return No.setScalar(0),Fo.setScalar(0),zo.setScalar(0),No.fromBufferAttribute(e,t),Fo.fromBufferAttribute(e,n),zo.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(No,r.x),a.addScaledVector(Fo,r.y),a.addScaledVector(zo,r.z),a}static isFrontFacing(e,t,n,i){return hn.subVectors(n,t),An.subVectors(e,t),hn.cross(An).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hn.subVectors(this.c,this.b),An.subVectors(this.a,this.b),hn.cross(An).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;ki.subVectors(i,n),Li.subVectors(r,n),Lo.subVectors(e,n);let l=ki.dot(Lo),c=Li.dot(Lo);if(l<=0&&c<=0)return t.copy(n);Do.subVectors(e,i);let h=ki.dot(Do),u=Li.dot(Do);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(ki,a);Uo.subVectors(e,r);let m=ki.dot(Uo),g=Li.dot(Uo);if(g>=0&&m<=g)return t.copy(r);let _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Li,o);let p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return bc.subVectors(r,i),o=(u-h)/(u-h+(m-g)),t.copy(i).addScaledVector(bc,o);let d=1/(p+_+f);return a=_*d,o=f*d,t.copy(n).addScaledVector(ki,a).addScaledVector(Li,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},_r={h:0,s:0,l:0};function Oo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var _e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ye.workingColorSpace){if(e=Nu(e,1),t=Ge(t,0,1),n=Ge(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Oo(a,r,e+1/3),this.g=Oo(a,r,e),this.b=Oo(a,r,e-1/3)}return Ye.toWorkingColorSpace(this,i),this}setStyle(e,t=yt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=kh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pn(e.r),this.g=Pn(e.g),this.b=Pn(e.b),this}copyLinearToSRGB(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return Ye.fromWorkingColorSpace(Dt.copy(this),e),Math.round(Ge(Dt.r*255,0,255))*65536+Math.round(Ge(Dt.g*255,0,255))*256+Math.round(Ge(Dt.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.fromWorkingColorSpace(Dt.copy(this),t);let n=Dt.r,i=Dt.g,r=Dt.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=yt){Ye.fromWorkingColorSpace(Dt.copy(this),e);let t=Dt.r,n=Dt.g,i=Dt.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Hn),this.setHSL(Hn.h+e,Hn.s+t,Hn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hn),e.getHSL(_r);let n=bo(Hn.h,_r.h,t),i=bo(Hn.s,_r.s,t),r=bo(Hn.l,_r.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dt=new _e;_e.NAMES=kh;var Yu=0,vn=class extends Ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=In(),this.name="",this.type="Material",this.blending=oi,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nr,this.blendDst=Fr,this.blendEquation=Wn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=li,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ri,this.stencilZFail=ri,this.stencilZPass=ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==oi&&(n.blending=this.blending),this.side!==kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nr&&(n.blendSrc=this.blendSrc),this.blendDst!==Fr&&(n.blendDst=this.blendDst),this.blendEquation!==Wn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==li&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Zt=class extends vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var vt=new k,xr=new Pe,rt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Br,this.updateRanges=[],this.gpuType=sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xr.fromBufferAttribute(this,t),xr.applyMatrix3(e),this.setXY(t,xr.x,xr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix3(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyMatrix4(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.applyNormalMatrix(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vt.fromBufferAttribute(this,t),vt.transformDirection(e),this.setXYZ(t,vt.x,vt.y,vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array),r=tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Br&&(e.usage=this.usage),e}};var Rs=class extends rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Cs=class extends rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Zu=0,en=new ze,Bo=new gt,Di=new k,Xt=new fn,ms=new fn,Et=new k,_t=class s extends Ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=In(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yl(e)?Cs:Rs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return en.makeRotationFromQuaternion(e),this.applyMatrix4(en),this}rotateX(e){return en.makeRotationX(e),this.applyMatrix4(en),this}rotateY(e){return en.makeRotationY(e),this.applyMatrix4(en),this}rotateZ(e){return en.makeRotationZ(e),this.applyMatrix4(en),this}translate(e,t,n){return en.makeTranslation(e,t,n),this.applyMatrix4(en),this}scale(e,t,n){return en.makeScale(e,t,n),this.applyMatrix4(en),this}lookAt(e){return Bo.lookAt(e),Bo.updateMatrix(),this.applyMatrix4(Bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new it(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Xt.setFromBufferAttribute(r),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,Xt.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,Xt.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint(Xt.min),this.boundingBox.expandByPoint(Xt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Xt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Et.addVectors(Xt.min,ms.min),Xt.expandByPoint(Et),Et.addVectors(Xt.max,ms.max),Xt.expandByPoint(Et)):(Xt.expandByPoint(ms.min),Xt.expandByPoint(ms.max))}Xt.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Et.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Et));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Et.fromBufferAttribute(o,c),l&&(Di.fromBufferAttribute(e,c),Et.add(Di)),i=Math.max(i,n.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new k,l[I]=new k;let c=new k,h=new k,u=new k,f=new Pe,m=new Pe,g=new Pe,_=new k,p=new k;function d(I,w,y){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,w),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),m.sub(f),g.sub(f);let C=1/(m.x*g.y-g.x*m.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(C),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(C),o[I].add(_),o[w].add(_),o[y].add(_),l[I].add(p),l[w].add(p),l[y].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let I=0,w=S.length;I<w;++I){let y=S[I],C=y.start,L=y.count;for(let U=C,B=C+L;U<B;U+=3)d(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let M=new k,v=new k,R=new k,A=new k;function T(I){R.fromBufferAttribute(i,I),A.copy(R);let w=o[I];M.copy(w),M.sub(R.multiplyScalar(R.dot(w))).normalize(),v.crossVectors(A,w);let C=v.dot(l[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,C)}for(let I=0,w=S.length;I<w;++I){let y=S[I],C=y.start,L=y.count;for(let U=C,B=C+L;U<B;U+=3)T(e.getX(U+0)),T(e.getX(U+1)),T(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let i=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,u=new k;if(e)for(let f=0,m=e.count;f<m;f+=3){let g=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),m=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*h;for(let d=0;d<h;d++)f[g++]=c[m++]}return new rt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],m=e(f,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let m=c[u];h.push(m.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sc=new ze,ii=new Gi,vr=new qt,wc=new k,yr=new k,Mr=new k,br=new k,Ho=new k,Sr=new k,Ec=new k,wr=new k,Je=class extends gt{constructor(e=new _t,t=new Zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Sr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Ho.fromBufferAttribute(u,e),a?Sr.addScaledVector(Ho,h):Sr.addScaledVector(Ho.sub(t),h))}t.add(Sr)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(r),ii.copy(e.ray).recast(e.near),!(vr.containsPoint(ii.origin)===!1&&(ii.intersectSphere(vr,wc)===null||ii.origin.distanceToSquared(wc)>(e.far-e.near)**2))&&(Sc.copy(r).invert(),ii.copy(e.ray).applyMatrix4(Sc),!(n.boundingBox!==null&&ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ii)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let p=f[g],d=a[p.materialIndex],S=Math.max(p.start,m.start),M=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let v=S,R=M;v<R;v+=3){let A=o.getX(v),T=o.getX(v+1),I=o.getX(v+2);i=Er(this,d,e,n,c,h,u,A,T,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let p=g,d=_;p<d;p+=3){let S=o.getX(p),M=o.getX(p+1),v=o.getX(p+2);i=Er(this,a,e,n,c,h,u,S,M,v),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let p=f[g],d=a[p.materialIndex],S=Math.max(p.start,m.start),M=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let v=S,R=M;v<R;v+=3){let A=v,T=v+1,I=v+2;i=Er(this,d,e,n,c,h,u,A,T,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=g,d=_;p<d;p+=3){let S=p,M=p+1,v=p+2;i=Er(this,a,e,n,c,h,u,S,M,v),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function Ju(s,e,t,n,i,r,a,o){let l;if(e.side===It?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===kn,o),l===null)return null;wr.copy(o),wr.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(wr);return c<t.near||c>t.far?null:{distance:c,point:wr.clone(),object:s}}function Er(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,yr),s.getVertexPosition(l,Mr),s.getVertexPosition(c,br);let h=Ju(s,e,t,n,yr,Mr,br,Ec);if(h){let u=new k;Cn.getBarycoord(Ec,yr,Mr,br,u),i&&(h.uv=Cn.getInterpolatedAttribute(i,o,l,c,u,new Pe)),r&&(h.uv1=Cn.getInterpolatedAttribute(r,o,l,c,u,new Pe)),a&&(h.normal=Cn.getInterpolatedAttribute(a,o,l,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new k,materialIndex:0};Cn.getNormal(yr,Mr,br,f.normal),h.face=f,h.barycoord=u}return h}var Dn=class s extends _t{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,m=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(u,2));function g(_,p,d,S,M,v,R,A,T,I,w){let y=v/T,C=R/I,L=v/2,U=R/2,B=A/2,Y=T+1,G=I+1,$=0,V=0,ie=new k;for(let he=0;he<G;he++){let Me=he*C-U;for(let Ne=0;Ne<Y;Ne++){let xe=Ne*y-L;ie[_]=xe*S,ie[p]=Me*M,ie[d]=B,c.push(ie.x,ie.y,ie.z),ie[_]=0,ie[p]=0,ie[d]=A>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(Ne/T),u.push(1-he/I),$+=1}}for(let he=0;he<I;he++)for(let Me=0;Me<T;Me++){let Ne=f+Me+Y*he,xe=f+Me+Y*(he+1),W=f+(Me+1)+Y*(he+1),j=f+(Me+1)+Y*he;l.push(Ne,xe,j),l.push(xe,W,j),V+=6}o.addGroup(m,V,w),m+=V,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function xi(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Nt(s){let e={};for(let t=0;t<s.length;t++){let n=xi(s[t]);for(let i in n)e[i]=n[i]}return e}function $u(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ml(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}var Lh={clone:xi,merge:Nt},ju=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ku=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vt=class extends vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ju,this.fragmentShader=Ku,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xi(e.uniforms),this.uniformsGroups=$u(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Is=class extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=_n}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vn=new k,Tc=new Pe,Ac=new Pe,Ut=class extends Is{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(Mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z)}getViewSize(e,t){return this.getViewBounds(e,Tc,Ac),t.subVectors(Ac,Tc)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ui=-90,Ni=1,Xr=class extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ut(Ui,Ni,e,t);i.layers=this.layers,this.add(i);let r=new Ut(Ui,Ni,e,t);r.layers=this.layers,this.add(r);let a=new Ut(Ui,Ni,e,t);a.layers=this.layers,this.add(a);let o=new Ut(Ui,Ni,e,t);o.layers=this.layers,this.add(o);let l=new Ut(Ui,Ni,e,t);l.layers=this.layers,this.add(l);let c=new Ut(Ui,Ni,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===_n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ps=class extends Rt{constructor(e,t,n,i,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:pi,super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qr=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ps(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:un}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Dn(5,5,5),r=new Vt({name:"CubemapFromEquirect",uniforms:xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:It,blending:Un});r.uniforms.tEquirect.value=t;let a=new Je(i,r),o=t.minFilter;return t.minFilter===Yn&&(t.minFilter=un),new Xr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}};var ks=class extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yt,this.environmentIntensity=1,this.environmentRotation=new Yt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Br,this.updateRanges=[],this.version=0,this.uuid=In()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},zt=new k,fi=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=gn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=gn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=gn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=gn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=tt(t,this.array),n=tt(n,this.array),i=tt(i,this.array),r=tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Xi=class extends vn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fi,gs=new k,zi=new k,Oi=new k,Bi=new Pe,_s=new Pe,Dh=new ze,Tr=new k,xs=new k,Ar=new k,Rc=new Pe,Vo=new Pe,Cc=new Pe,Ls=class extends gt{constructor(e=new Xi){if(super(),this.isSprite=!0,this.type="Sprite",Fi===void 0){Fi=new _t;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Wi(t,5);Fi.setIndex([0,1,2,0,2,3]),Fi.setAttribute("position",new fi(n,3,0,!1)),Fi.setAttribute("uv",new fi(n,2,3,!1))}this.geometry=Fi,this.material=e,this.center=new Pe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zi.setFromMatrixScale(this.matrixWorld),Dh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Oi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zi.multiplyScalar(-Oi.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Rr(Tr.set(-.5,-.5,0),Oi,a,zi,i,r),Rr(xs.set(.5,-.5,0),Oi,a,zi,i,r),Rr(Ar.set(.5,.5,0),Oi,a,zi,i,r),Rc.set(0,0),Vo.set(1,0),Cc.set(1,1);let o=e.ray.intersectTriangle(Tr,xs,Ar,!1,gs);if(o===null&&(Rr(xs.set(-.5,.5,0),Oi,a,zi,i,r),Vo.set(0,1),o=e.ray.intersectTriangle(Tr,Ar,xs,!1,gs),o===null))return;let l=e.ray.origin.distanceTo(gs);l<e.near||l>e.far||t.push({distance:l,point:gs.clone(),uv:Cn.getInterpolation(gs,Tr,xs,Ar,Rc,Vo,Cc,new Pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Rr(s,e,t,n,i,r){Bi.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(_s.x=r*Bi.x-i*Bi.y,_s.y=i*Bi.x+r*Bi.y):_s.copy(Bi),s.copy(e),s.x+=_s.x,s.y+=_s.y,s.applyMatrix4(Dh)}var Ic=new k,Pc=new nt,kc=new nt,Qu=new k,Lc=new ze,Cr=new k,Go=new qt,Dc=new ze,Wo=new Gi,Ds=class extends Je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yo,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new fn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Cr),this.boundingBox.expandByPoint(Cr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Cr),this.boundingSphere.expandByPoint(Cr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Go.copy(this.boundingSphere),Go.applyMatrix4(i),e.ray.intersectsSphere(Go)!==!1&&(Dc.copy(i).invert(),Wo.copy(e.ray).applyMatrix4(Dc),!(this.boundingBox!==null&&Wo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Wo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new nt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Yo?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===gh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Pc.fromBufferAttribute(i.attributes.skinIndex,e),kc.fromBufferAttribute(i.attributes.skinWeight,e),Ic.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=kc.getComponent(r);if(a!==0){let o=Pc.getComponent(r);Lc.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Qu.copy(Ic).applyMatrix4(Lc),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},qi=class extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Us=class extends Rt{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Bt,h=Bt,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Uc=new ze,ef=new ze,Ns=class s{constructor(e=[],t=[]){this.uuid=In(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:ef;Uc.multiplyMatrices(o,t[r]),Uc.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Us(t,e,e,$t,sn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new qi),this.bones.push(a),this.boneInverses.push(new ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Fs=class extends rt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hi=new ze,Nc=new ze,Ir=[],Fc=new fn,tf=new ze,vs=new Je,ys=new qt,zs=class extends Je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,tf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hi),Fc.copy(e.boundingBox).applyMatrix4(Hi),this.boundingBox.union(Fc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hi),ys.copy(e.boundingSphere).applyMatrix4(Hi),this.boundingSphere.union(ys)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(vs.geometry=this.geometry,vs.material=this.material,vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ys.copy(this.boundingSphere),ys.applyMatrix4(n),e.ray.intersectsSphere(ys)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Hi),Nc.multiplyMatrices(n,Hi),vs.matrixWorld=Nc,vs.raycast(e,Ir);for(let a=0,o=Ir.length;a<o;a++){let l=Ir[a];l.instanceId=r,l.object=this,t.push(l)}Ir.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Us(new Float32Array(i*this.count),i,this.count,Ma,sn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Xo=new k,nf=new k,sf=new ke,mn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Xo.subVectors(n,t).cross(nf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Xo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sf.getNormalMatrix(e),i=this.coplanarPoint(Xo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},si=new qt,Pr=new k,Yi=class{constructor(e=new mn,t=new mn,n=new mn,i=new mn,r=new mn,a=new mn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_n){let n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],m=i[8],g=i[9],_=i[10],p=i[11],d=i[12],S=i[13],M=i[14],v=i[15];if(n[0].setComponents(l-r,f-c,p-m,v-d).normalize(),n[1].setComponents(l+r,f+c,p+m,v+d).normalize(),n[2].setComponents(l+a,f+h,p+g,v+S).normalize(),n[3].setComponents(l-a,f-h,p-g,v-S).normalize(),n[4].setComponents(l-o,f-u,p-_,v-M).normalize(),t===_n)n[5].setComponents(l+o,f+u,p+_,v+M).normalize();else if(t===Ss)n[5].setComponents(o,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),si.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),si.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(e){return si.center.set(0,0,0),si.radius=.7071067811865476,si.applyMatrix4(e.matrixWorld),this.intersectsSphere(si)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Pr.x=i.normal.x>0?e.max.x:e.min.x,Pr.y=i.normal.y>0?e.max.y:e.min.y,Pr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Pr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Zi=class extends vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zc=new ze,Ko=new Gi,kr=new qt,Lr=new k,Os=class extends gt{constructor(e=new _t,t=new Zi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(i),kr.radius+=r,e.ray.intersectsSphere(kr)===!1)return;zc.copy(i).invert(),Ko.copy(e.ray).applyMatrix4(zc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let g=f,_=m;g<_;g++){let p=c.getX(g);Lr.fromBufferAttribute(u,p),Oc(Lr,p,l,i,e,t,this)}}else{let f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let g=f,_=m;g<_;g++)Lr.fromBufferAttribute(u,g),Oc(Lr,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Oc(s,e,t,n,i,r,a){let o=Ko.distanceSqToPoint(s);if(o<t){let l=new k;Ko.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Tt=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var tn=class extends Rt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bs=class extends Rt{constructor(e,t,n,i,r,a,o,l,c,h=ai){if(h!==ai&&h!==hi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ai&&(n=Zn),n===void 0&&h===hi&&(n=gi),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Bt,this.minFilter=l!==void 0?l:Bt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Ji=class s extends _t{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],m=[],g=0,_=[],p=n/2,d=0;S(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(m,2));function S(){let v=new k,R=new k,A=0,T=(t-e)/n;for(let I=0;I<=r;I++){let w=[],y=I/r,C=y*(t-e)+e;for(let L=0;L<=i;L++){let U=L/i,B=U*l+o,Y=Math.sin(B),G=Math.cos(B);R.x=C*Y,R.y=-y*n+p,R.z=C*G,u.push(R.x,R.y,R.z),v.set(Y,T,G).normalize(),f.push(v.x,v.y,v.z),m.push(U,1-y),w.push(g++)}_.push(w)}for(let I=0;I<i;I++)for(let w=0;w<r;w++){let y=_[w][I],C=_[w+1][I],L=_[w+1][I+1],U=_[w][I+1];(e>0||w!==0)&&(h.push(y,C,U),A+=3),(t>0||w!==r-1)&&(h.push(C,L,U),A+=3)}c.addGroup(d,A,0),d+=A}function M(v){let R=g,A=new Pe,T=new k,I=0,w=v===!0?e:t,y=v===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,p*y,0),f.push(0,y,0),m.push(.5,.5),g++;let C=g;for(let L=0;L<=i;L++){let B=L/i*l+o,Y=Math.cos(B),G=Math.sin(B);T.x=w*G,T.y=p*y,T.z=w*Y,u.push(T.x,T.y,T.z),f.push(0,y,0),A.x=Y*.5+.5,A.y=G*.5*y+.5,m.push(A.x,A.y),g++}for(let L=0;L<i;L++){let U=R+L,B=C+L;v===!0?h.push(B,B+1,U):h.push(B+1,B,U),I+=3}c.addGroup(d,I,v===!0?1:2),d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Jt=class s extends _t{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,f=t/l,m=[],g=[],_=[],p=[];for(let d=0;d<h;d++){let S=d*f-a;for(let M=0;M<c;M++){let v=M*u-r;g.push(v,-S,0),_.push(0,0,1),p.push(M/o),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let S=0;S<o;S++){let M=S+c*d,v=S+c*(d+1),R=S+1+c*(d+1),A=S+1+c*d;m.push(M,v,A),m.push(v,R,A)}this.setIndex(m),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(_,3)),this.setAttribute("uv",new it(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Hs=class s extends _t{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/i,m=new k,g=new Pe;for(let _=0;_<=i;_++){for(let p=0;p<=n;p++){let d=r+p/n*a;m.x=u*Math.cos(d),m.y=u*Math.sin(d),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<i;_++){let p=_*(n+1);for(let d=0;d<n;d++){let S=d+p,M=S,v=S+n+1,R=S+n+2,A=S+1;o.push(M,v,A),o.push(v,R,A)}}this.setIndex(o),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var $i=class s extends _t{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new k,f=new k,m=[],g=[],_=[],p=[];for(let d=0;d<=n;d++){let S=[],M=d/n,v=0;d===0&&a===0?v=.5/t:d===n&&l===Math.PI&&(v=-.5/t);for(let R=0;R<=t;R++){let A=R/t;u.x=-e*Math.cos(i+A*r)*Math.sin(a+M*o),u.y=e*Math.cos(a+M*o),u.z=e*Math.sin(i+A*r)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),p.push(A+v,1-M),S.push(c++)}h.push(S)}for(let d=0;d<n;d++)for(let S=0;S<t;S++){let M=h[d][S+1],v=h[d][S],R=h[d+1][S],A=h[d+1][S+1];(d!==0||a>0)&&m.push(M,v,A),(d!==n-1||l<Math.PI)&&m.push(v,R,A)}this.setIndex(m),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(_,3)),this.setAttribute("uv",new it(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ct=class extends vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_l,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Yr=class extends vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zr=class extends vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Dr(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function rf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var di=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jr=class extends di{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zo,endingEnd:Zo}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jo:r=e,o=2*t-n;break;case $o:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jo:a=e,l=2*n-t;break;case $o:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(n-t)/(i-t),_=g*g,p=_*g,d=-f*p+2*f*_-f*g,S=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*g+1,M=(-1-m)*p+(1.5+m)*_+.5*g,v=m*p-m*_;for(let R=0;R!==o;++R)r[R]=d*a[h+R]+S*a[c+R]+M*a[l+R]+v*a[u+R];return r}},$r=class extends di{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},jr=class extends di{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},nn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Dr(t,this.TimeBufferType),this.values=Dr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Dr(e.times,Array),values:Dr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $r(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jr(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ms:t=this.InterpolantFactoryMethodDiscrete;break;case Or:t=this.InterpolantFactoryMethodLinear;break;case Ur:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ms;case this.InterpolantFactoryMethodLinear:return Or;case this.InterpolantFactoryMethodSmooth:return Ur}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&rf(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ur,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,f=u-n,m=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[f+g]||_!==t[m+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let m=0;m!==n;++m)t[f+m]=t[u+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=Or;var Xn=class extends nn{constructor(e,t,n){super(e,t,n)}};Xn.prototype.ValueTypeName="bool";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=Ms;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var Kr=class extends nn{};Kr.prototype.ValueTypeName="color";var Qr=class extends nn{};Qr.prototype.ValueTypeName="number";var ea=class extends di{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ht.slerpFlat(r,0,a,c-o,a,c,l);return r}},Vs=class extends nn{InterpolantFactoryMethodLinear(e){return new ea(this.times,this.values,this.getValueSize(),e)}};Vs.prototype.ValueTypeName="quaternion";Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var qn=class extends nn{constructor(e,t,n){super(e,t,n)}};qn.prototype.ValueTypeName="string";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=Ms;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var ta=class extends nn{};ta.prototype.ValueTypeName="vector";var na=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},Uh=new na,ia=class{constructor(e){this.manager=e!==void 0?e:Uh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ia.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gs=class extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ws=class extends Gs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},qo=new ze,Bc=new k,Hc=new k,Qo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Bc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bc),Hc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hc),t.updateMatrixWorld(),qo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Xs=class extends Is{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},el=class extends Qo{constructor(){super(new Xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ji=class extends Gs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new el}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var sa=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var bl="\\[\\]\\.:\\/",af=new RegExp("["+bl+"]","g"),Sl="[^"+bl+"]",of="[^"+bl.replace("\\.","")+"]",lf=/((?:WC+[\/:])*)/.source.replace("WC",Sl),cf=/(WCOD+)?/.source.replace("WCOD",of),hf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sl),uf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sl),ff=new RegExp("^"+lf+cf+hf+uf+"$"),df=["material","materials","bones","map"],tl=class{constructor(e,t,n){let i=n||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(af,"")}static parseTrackName(e){let t=ff.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);df.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=tl;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mg=new Float32Array(1);function wl(s,e,t,n){let i=pf(n);switch(t){case ul:return s*e;case dl:return s*e;case pl:return s*e*2;case Ma:return s*e/i.components*i.byteLength;case ba:return s*e/i.components*i.byteLength;case ml:return s*e*2/i.components*i.byteLength;case Sa:return s*e*2/i.components*i.byteLength;case fl:return s*e*3/i.components*i.byteLength;case $t:return s*e*4/i.components*i.byteLength;case wa:return s*e*4/i.components*i.byteLength;case Js:case $s:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case js:case Ks:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ta:case Ra:return Math.max(s,16)*Math.max(e,8)/4;case Ea:case Aa:return Math.max(s,8)*Math.max(e,8)/2;case Ca:case Ia:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ka:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case La:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Da:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ua:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Na:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Fa:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case za:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Oa:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ba:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Va:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ga:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Wa:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Xa:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Qs:case qa:case Ya:return Math.ceil(s/4)*Math.ceil(e/4)*16;case gl:case Za:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ja:case $a:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pf(s){switch(s){case Mn:case ll:return{byteLength:1,components:1};case Ki:case cl:case Qi:return{byteLength:2,components:1};case va:case ya:return{byteLength:2,components:4};case Zn:case xa:case sn:return{byteLength:4,components:1};case hl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ra}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ra);function ru(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function mf(s){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=s.SHORT;else if(c instanceof Uint32Array)m=s.UNSIGNED_INT;else if(c instanceof Int32Array)m=s.INT;else if(c instanceof Int8Array)m=s.BYTE;else if(c instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<u.length;m++){let g=u[f],_=u[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let m=0,g=u.length;m<g;m++){let _=u[m];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var gf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_f=`#ifdef USE_ALPHAHASH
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
#endif`,xf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bf=`#ifdef USE_AOMAP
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
#endif`,Sf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wf=`#ifdef USE_BATCHING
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
#endif`,Ef=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Af=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cf=`#ifdef USE_IRIDESCENCE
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
#endif`,If=`#ifdef USE_BUMPMAP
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
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Of=`#define PI 3.141592653589793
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
} // validated`,Bf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hf=`vec3 transformedNormal = objectNormal;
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
#endif`,Vf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zf=`#ifdef USE_ENVMAP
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
#endif`,Jf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,jf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ed=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,td=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,id=`#ifdef USE_GRADIENTMAP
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
}`,sd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,od=`uniform bool receiveShadow;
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
#endif`,ld=`#ifdef USE_ENVMAP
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
#endif`,cd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ud=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dd=`PhysicalMaterial material;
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
#endif`,pd=`struct PhysicalMaterial {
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
}`,md=`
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
#endif`,gd=`#if defined( RE_IndirectDiffuse )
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
#endif`,_d=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Md=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ed=`#if defined( USE_POINTS_UV )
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
#endif`,Td=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ad=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Id=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pd=`#ifdef USE_MORPHTARGETS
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
#endif`,kd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ld=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ud=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zd=`#ifdef USE_NORMALMAP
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
#endif`,Od=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$d=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ep=`float getShadowMask() {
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
}`,tp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,np=`#ifdef USE_SKINNING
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
#endif`,ip=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sp=`#ifdef USE_SKINNING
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
#endif`,rp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ap=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,op=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cp=`#ifdef USE_TRANSMISSION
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
#endif`,hp=`#ifdef USE_TRANSMISSION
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
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gp=`uniform sampler2D t2D;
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
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mp=`#include <common>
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
}`,bp=`#if DEPTH_PACKING == 3200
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
}`,Sp=`#define DISTANCE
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
}`,wp=`#define DISTANCE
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
}`,Ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ap=`uniform float scale;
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
}`,Rp=`uniform vec3 diffuse;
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
}`,Cp=`#include <common>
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
}`,Ip=`uniform vec3 diffuse;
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
}`,Pp=`#define LAMBERT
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
}`,kp=`#define LAMBERT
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
}`,Lp=`#define MATCAP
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
}`,Dp=`#define MATCAP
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
}`,Up=`#define NORMAL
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
}`,Np=`#define NORMAL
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
}`,Fp=`#define PHONG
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
}`,zp=`#define PHONG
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
}`,Op=`#define STANDARD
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
}`,Bp=`#define STANDARD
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
}`,Hp=`#define TOON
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
}`,Vp=`#define TOON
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
}`,Gp=`uniform float size;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Xp=`#include <common>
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
}`,qp=`uniform vec3 color;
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
}`,Yp=`uniform float rotation;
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
}`,Zp=`uniform vec3 diffuse;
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
}`,Ue={alphahash_fragment:gf,alphahash_pars_fragment:_f,alphamap_fragment:xf,alphamap_pars_fragment:vf,alphatest_fragment:yf,alphatest_pars_fragment:Mf,aomap_fragment:bf,aomap_pars_fragment:Sf,batching_pars_vertex:wf,batching_vertex:Ef,begin_vertex:Tf,beginnormal_vertex:Af,bsdfs:Rf,iridescence_fragment:Cf,bumpmap_pars_fragment:If,clipping_planes_fragment:Pf,clipping_planes_pars_fragment:kf,clipping_planes_pars_vertex:Lf,clipping_planes_vertex:Df,color_fragment:Uf,color_pars_fragment:Nf,color_pars_vertex:Ff,color_vertex:zf,common:Of,cube_uv_reflection_fragment:Bf,defaultnormal_vertex:Hf,displacementmap_pars_vertex:Vf,displacementmap_vertex:Gf,emissivemap_fragment:Wf,emissivemap_pars_fragment:Xf,colorspace_fragment:qf,colorspace_pars_fragment:Yf,envmap_fragment:Zf,envmap_common_pars_fragment:Jf,envmap_pars_fragment:$f,envmap_pars_vertex:jf,envmap_physical_pars_fragment:ld,envmap_vertex:Kf,fog_vertex:Qf,fog_pars_vertex:ed,fog_fragment:td,fog_pars_fragment:nd,gradientmap_pars_fragment:id,lightmap_pars_fragment:sd,lights_lambert_fragment:rd,lights_lambert_pars_fragment:ad,lights_pars_begin:od,lights_toon_fragment:cd,lights_toon_pars_fragment:hd,lights_phong_fragment:ud,lights_phong_pars_fragment:fd,lights_physical_fragment:dd,lights_physical_pars_fragment:pd,lights_fragment_begin:md,lights_fragment_maps:gd,lights_fragment_end:_d,logdepthbuf_fragment:xd,logdepthbuf_pars_fragment:vd,logdepthbuf_pars_vertex:yd,logdepthbuf_vertex:Md,map_fragment:bd,map_pars_fragment:Sd,map_particle_fragment:wd,map_particle_pars_fragment:Ed,metalnessmap_fragment:Td,metalnessmap_pars_fragment:Ad,morphinstance_vertex:Rd,morphcolor_vertex:Cd,morphnormal_vertex:Id,morphtarget_pars_vertex:Pd,morphtarget_vertex:kd,normal_fragment_begin:Ld,normal_fragment_maps:Dd,normal_pars_fragment:Ud,normal_pars_vertex:Nd,normal_vertex:Fd,normalmap_pars_fragment:zd,clearcoat_normal_fragment_begin:Od,clearcoat_normal_fragment_maps:Bd,clearcoat_pars_fragment:Hd,iridescence_pars_fragment:Vd,opaque_fragment:Gd,packing:Wd,premultiplied_alpha_fragment:Xd,project_vertex:qd,dithering_fragment:Yd,dithering_pars_fragment:Zd,roughnessmap_fragment:Jd,roughnessmap_pars_fragment:$d,shadowmap_pars_fragment:jd,shadowmap_pars_vertex:Kd,shadowmap_vertex:Qd,shadowmask_pars_fragment:ep,skinbase_vertex:tp,skinning_pars_vertex:np,skinning_vertex:ip,skinnormal_vertex:sp,specularmap_fragment:rp,specularmap_pars_fragment:ap,tonemapping_fragment:op,tonemapping_pars_fragment:lp,transmission_fragment:cp,transmission_pars_fragment:hp,uv_pars_fragment:up,uv_pars_vertex:fp,uv_vertex:dp,worldpos_vertex:pp,background_vert:mp,background_frag:gp,backgroundCube_vert:_p,backgroundCube_frag:xp,cube_vert:vp,cube_frag:yp,depth_vert:Mp,depth_frag:bp,distanceRGBA_vert:Sp,distanceRGBA_frag:wp,equirect_vert:Ep,equirect_frag:Tp,linedashed_vert:Ap,linedashed_frag:Rp,meshbasic_vert:Cp,meshbasic_frag:Ip,meshlambert_vert:Pp,meshlambert_frag:kp,meshmatcap_vert:Lp,meshmatcap_frag:Dp,meshnormal_vert:Up,meshnormal_frag:Np,meshphong_vert:Fp,meshphong_frag:zp,meshphysical_vert:Op,meshphysical_frag:Bp,meshtoon_vert:Hp,meshtoon_frag:Vp,points_vert:Gp,points_frag:Wp,shadow_vert:Xp,shadow_frag:qp,sprite_vert:Yp,sprite_frag:Zp},ne={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},bn={basic:{uniforms:Nt([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.fog]),vertexShader:Ue.meshbasic_vert,fragmentShader:Ue.meshbasic_frag},lambert:{uniforms:Nt([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new _e(0)}}]),vertexShader:Ue.meshlambert_vert,fragmentShader:Ue.meshlambert_frag},phong:{uniforms:Nt([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:Ue.meshphong_vert,fragmentShader:Ue.meshphong_frag},standard:{uniforms:Nt([ne.common,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.roughnessmap,ne.metalnessmap,ne.fog,ne.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag},toon:{uniforms:Nt([ne.common,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.gradientmap,ne.fog,ne.lights,{emissive:{value:new _e(0)}}]),vertexShader:Ue.meshtoon_vert,fragmentShader:Ue.meshtoon_frag},matcap:{uniforms:Nt([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,{matcap:{value:null}}]),vertexShader:Ue.meshmatcap_vert,fragmentShader:Ue.meshmatcap_frag},points:{uniforms:Nt([ne.points,ne.fog]),vertexShader:Ue.points_vert,fragmentShader:Ue.points_frag},dashed:{uniforms:Nt([ne.common,ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ue.linedashed_vert,fragmentShader:Ue.linedashed_frag},depth:{uniforms:Nt([ne.common,ne.displacementmap]),vertexShader:Ue.depth_vert,fragmentShader:Ue.depth_frag},normal:{uniforms:Nt([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,{opacity:{value:1}}]),vertexShader:Ue.meshnormal_vert,fragmentShader:Ue.meshnormal_frag},sprite:{uniforms:Nt([ne.sprite,ne.fog]),vertexShader:Ue.sprite_vert,fragmentShader:Ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ue.background_vert,fragmentShader:Ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Ue.backgroundCube_vert,fragmentShader:Ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ue.cube_vert,fragmentShader:Ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ue.equirect_vert,fragmentShader:Ue.equirect_frag},distanceRGBA:{uniforms:Nt([ne.common,ne.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ue.distanceRGBA_vert,fragmentShader:Ue.distanceRGBA_frag},shadow:{uniforms:Nt([ne.lights,ne.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:Ue.shadow_vert,fragmentShader:Ue.shadow_frag}};bn.physical={uniforms:Nt([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag};var ja={r:0,b:0,g:0},vi=new Yt,Jp=new ze;function $p(s,e,t,n,i,r,a){let o=new _e(0),l=r===!0?0:1,c,h,u=null,f=0,m=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function _(M){let v=!1,R=g(M);R===null?d(o,l):R&&R.isColor&&(d(R,1),v=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(M,v){let R=g(v);R&&(R.isCubeTexture||R.mapping===Ys)?(h===void 0&&(h=new Je(new Dn(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:xi(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:It,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,T,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),vi.copy(v.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jp.makeRotationFromEuler(vi)),h.material.toneMapped=Ye.getTransfer(R.colorSpace)!==et,(u!==R||f!==R.version||m!==s.toneMapping)&&(h.material.needsUpdate=!0,u=R,f=R.version,m=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Je(new Jt(2,2),new Vt({name:"BackgroundMaterial",uniforms:xi(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ye.getTransfer(R.colorSpace)!==et,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||f!==R.version||m!==s.toneMapping)&&(c.material.needsUpdate=!0,u=R,f=R.version,m=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function d(M,v){M.getRGB(ja,Ml(s)),n.buffers.color.setClear(ja.r,ja.g,ja.b,v,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(M,v=1){o.set(M),l=v,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,d(o,l)},render:_,addToRenderList:p,dispose:S}}function jp(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(y,C,L,U,B){let Y=!1,G=u(U,L,C);r!==G&&(r=G,c(r.object)),Y=m(y,U,L,B),Y&&g(y,U,L,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,v(y,C,L,U),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,C,L){let U=L.wireframe===!0,B=n[y.id];B===void 0&&(B={},n[y.id]=B);let Y=B[C.id];Y===void 0&&(Y={},B[C.id]=Y);let G=Y[U];return G===void 0&&(G=f(l()),Y[U]=G),G}function f(y){let C=[],L=[],U=[];for(let B=0;B<t;B++)C[B]=0,L[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:U,object:y,attributes:{},index:null}}function m(y,C,L,U){let B=r.attributes,Y=C.attributes,G=0,$=L.getAttributes();for(let V in $)if($[V].location>=0){let he=B[V],Me=Y[V];if(Me===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(Me=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(Me=y.instanceColor)),he===void 0||he.attribute!==Me||Me&&he.data!==Me.data)return!0;G++}return r.attributesNum!==G||r.index!==U}function g(y,C,L,U){let B={},Y=C.attributes,G=0,$=L.getAttributes();for(let V in $)if($[V].location>=0){let he=Y[V];he===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(he=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(he=y.instanceColor));let Me={};Me.attribute=he,he&&he.data&&(Me.data=he.data),B[V]=Me,G++}r.attributes=B,r.attributesNum=G,r.index=U}function _(){let y=r.newAttributes;for(let C=0,L=y.length;C<L;C++)y[C]=0}function p(y){d(y,0)}function d(y,C){let L=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;L[y]=1,U[y]===0&&(s.enableVertexAttribArray(y),U[y]=1),B[y]!==C&&(s.vertexAttribDivisor(y,C),B[y]=C)}function S(){let y=r.newAttributes,C=r.enabledAttributes;for(let L=0,U=C.length;L<U;L++)C[L]!==y[L]&&(s.disableVertexAttribArray(L),C[L]=0)}function M(y,C,L,U,B,Y,G){G===!0?s.vertexAttribIPointer(y,C,L,B,Y):s.vertexAttribPointer(y,C,L,U,B,Y)}function v(y,C,L,U){_();let B=U.attributes,Y=L.getAttributes(),G=C.defaultAttributeValues;for(let $ in Y){let V=Y[$];if(V.location>=0){let ie=B[$];if(ie===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(ie=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(ie=y.instanceColor)),ie!==void 0){let he=ie.normalized,Me=ie.itemSize,Ne=e.get(ie);if(Ne===void 0)continue;let xe=Ne.buffer,W=Ne.type,j=Ne.bytesPerElement,ue=W===s.INT||W===s.UNSIGNED_INT||ie.gpuType===xa;if(ie.isInterleavedBufferAttribute){let te=ie.data,ve=te.stride,be=ie.offset;if(te.isInstancedInterleavedBuffer){for(let Fe=0;Fe<V.locationSize;Fe++)d(V.location+Fe,te.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Fe=0;Fe<V.locationSize;Fe++)p(V.location+Fe);s.bindBuffer(s.ARRAY_BUFFER,xe);for(let Fe=0;Fe<V.locationSize;Fe++)M(V.location+Fe,Me/V.locationSize,W,he,ve*j,(be+Me/V.locationSize*Fe)*j,ue)}else{if(ie.isInstancedBufferAttribute){for(let te=0;te<V.locationSize;te++)d(V.location+te,ie.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let te=0;te<V.locationSize;te++)p(V.location+te);s.bindBuffer(s.ARRAY_BUFFER,xe);for(let te=0;te<V.locationSize;te++)M(V.location+te,Me/V.locationSize,W,he,Me*j,Me/V.locationSize*te*j,ue)}}else if(G!==void 0){let he=G[$];if(he!==void 0)switch(he.length){case 2:s.vertexAttrib2fv(V.location,he);break;case 3:s.vertexAttrib3fv(V.location,he);break;case 4:s.vertexAttrib4fv(V.location,he);break;default:s.vertexAttrib1fv(V.location,he)}}}}S()}function R(){I();for(let y in n){let C=n[y];for(let L in C){let U=C[L];for(let B in U)h(U[B].object),delete U[B];delete C[L]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;let C=n[y.id];for(let L in C){let U=C[L];for(let B in U)h(U[B].object),delete U[B];delete C[L]}delete n[y.id]}function T(y){for(let C in n){let L=n[C];if(L[y.id]===void 0)continue;let U=L[y.id];for(let B in U)h(U[B].object),delete U[B];delete L[y.id]}}function I(){w(),a=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:p,disableUnusedAttributes:S}}function Kp(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];t.update(m,n,1)}function l(c,h,u,f){if(u===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Qp(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(T){return!(T!==$t&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let I=T===Qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Mn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==sn&&!I)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:R,maxSamples:A}}function em(s){let e=this,t=null,n=0,i=!1,r=!1,a=new mn,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||n!==0||i;return i=f,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,m){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,d=s.get(u);if(!i||g===null||g.length===0||r&&!p)r?h(null):c();else{let S=r?0:n,M=S*4,v=d.clippingState||null;l.value=v,v=h(g,f,M,m);for(let R=0;R!==M;++R)v[R]=t[R];d.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,m,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let d=m+_*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<d)&&(p=new Float32Array(d));for(let M=0,v=m;M!==_;++M,v+=4)a.copy(u[M]).applyMatrix4(S,o),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function tm(s){let e=new WeakMap;function t(a,o){return o===ma?a.mapping=pi:o===ga&&(a.mapping=mi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ma||o===ga)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new qr(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ts=4,Nh=[.125,.215,.35,.446,.526,.582],bi=20,El=new Xs,Fh=new _e,Tl=null,Al=0,Rl=0,Cl=!1,Mi=(1+Math.sqrt(5))/2,es=1/Mi,zh=[new k(-Mi,es,0),new k(Mi,es,0),new k(-es,0,Mi),new k(es,0,Mi),new k(0,Mi,-es),new k(0,Mi,es),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],eo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Tl=this._renderer.getRenderTarget(),Al=this._renderer.getActiveCubeFace(),Rl=this._renderer.getActiveMipmapLevel(),Cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Tl,Al,Rl),this._renderer.xr.enabled=Cl,e.scissorTest=!1,Ka(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===pi||e.mapping===mi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tl=this._renderer.getRenderTarget(),Al=this._renderer.getActiveCubeFace(),Rl=this._renderer.getActiveMipmapLevel(),Cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:Qi,format:$t,colorSpace:ui,depthBuffer:!1},i=Oh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nm(r)),this._blurMaterial=im(r,e,t)}return i}_compileMaterial(e){let t=new Je(this._lodPlanes[0],e);this._renderer.compile(t,El)}_sceneToCubeUV(e,t,n,i){let o=new Ut(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Fh),h.toneMapping=Nn,h.autoClear=!1;let m=new Zt({name:"PMREM.Background",side:It,depthWrite:!1,depthTest:!1}),g=new Je(new Dn,m),_=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,_=!0):(m.color.copy(Fh),_=!0);for(let d=0;d<6;d++){let S=d%3;S===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):S===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let M=this._cubeSize;Ka(i,S*M,d>2?M:0,M,M),h.setRenderTarget(i),_&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===pi||e.mapping===mi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bh());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Je(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Ka(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,El)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=zh[(i-r-1)%zh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Je(this._lodPlanes[i],c),f=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*bi-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):bi;p>bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${bi}`);let d=[],S=0;for(let T=0;T<bi;++T){let I=T/_,w=Math.exp(-I*I/2);d.push(w),T===0?S+=w:T<p&&(S+=2*w)}for(let T=0;T<d.length;T++)d[T]=d[T]/S;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let v=this._sizeLods[i],R=3*v*(i>M-ts?i-M+ts:0),A=4*(this._cubeSize-v);Ka(t,R,A,3*v,2*v),l.setRenderTarget(t),l.render(u,El)}};function nm(s){let e=[],t=[],n=[],i=s,r=s-ts+1+Nh.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);t.push(o);let l=1/o;a>s-ts?l=Nh[a-s+ts-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,_=3,p=2,d=1,S=new Float32Array(_*g*m),M=new Float32Array(p*g*m),v=new Float32Array(d*g*m);for(let A=0;A<m;A++){let T=A%3*2/3-1,I=A>2?0:-1,w=[T,I,0,T+2/3,I,0,T+2/3,I+1,0,T,I,0,T+2/3,I+1,0,T,I+1,0];S.set(w,_*g*A),M.set(f,p*g*A);let y=[A,A,A,A,A,A];v.set(y,d*g*A)}let R=new _t;R.setAttribute("position",new rt(S,_)),R.setAttribute("uv",new rt(M,p)),R.setAttribute("faceIndex",new rt(v,d)),e.push(R),i>ts&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Oh(s,e,t){let n=new xn(s,e,t);return n.texture.mapping=Ys,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ka(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function im(s,e,t){let n=new Float32Array(bi),i=new k(0,1,0);return new Vt({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Bh(){return new Vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Hh(){return new Vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Ol(){return`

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
	`}function sm(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===ma||l===ga,h=l===pi||l===mi;if(c||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new eo(s)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let m=o.image;return c&&m&&m.height>0||h&&m&&i(m)?(t===null&&(t=new eo(s)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function rm(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&_i("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function am(s,e,t,n){let i={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete i[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let m in f)e.update(f[m],s.ARRAY_BUFFER)}function c(u){let f=[],m=u.index,g=u.attributes.position,_=0;if(m!==null){let S=m.array;_=m.version;for(let M=0,v=S.length;M<v;M+=3){let R=S[M+0],A=S[M+1],T=S[M+2];f.push(R,A,A,T,T,R)}}else if(g!==void 0){let S=g.array;_=g.version;for(let M=0,v=S.length/3-1;M<v;M+=3){let R=M+0,A=M+1,T=M+2;f.push(R,A,A,T,T,R)}}else return;let p=new(yl(f)?Cs:Rs)(f,1);p.version=_;let d=r.get(u);d&&e.remove(d),r.set(u,p)}function h(u){let f=r.get(u);if(f){let m=u.index;m!==null&&f.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function om(s,e,t){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,m){s.drawElements(n,m,r,f*a),t.update(m,n,1)}function c(f,m,g){g!==0&&(s.drawElementsInstanced(n,m,r,f*a,g),t.update(m,n,g))}function h(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];t.update(p,n,1)}function u(f,m,g,_){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)c(f[d]/a,m[d],_[d]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,_,0,g);let d=0;for(let S=0;S<g;S++)d+=m[S]*_[S];t.update(d,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function lm(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function cm(s,e,t){let n=new WeakMap,i=new nt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let w=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],M=0;m===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let v=o.attributes.position.count*M,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let A=new Float32Array(v*R*4*u),T=new Ts(A,v,R,u);T.type=sn,T.needsUpdate=!0;let I=M*4;for(let y=0;y<u;y++){let C=p[y],L=d[y],U=S[y],B=v*R*4*y;for(let Y=0;Y<C.count;Y++){let G=Y*I;m===!0&&(i.fromBufferAttribute(C,Y),A[B+G+0]=i.x,A[B+G+1]=i.y,A[B+G+2]=i.z,A[B+G+3]=0),g===!0&&(i.fromBufferAttribute(L,Y),A[B+G+4]=i.x,A[B+G+5]=i.y,A[B+G+6]=i.z,A[B+G+7]=0),_===!0&&(i.fromBufferAttribute(U,Y),A[B+G+8]=i.x,A[B+G+9]=i.y,A[B+G+10]=i.z,A[B+G+11]=U.itemSize===4?i.w:1)}}f={count:u,texture:T,size:new Pe(v,R)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function hm(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var au=new Rt,Vh=new Bs(1,1),ou=new Ts,lu=new Wr,cu=new Ps,Gh=[],Wh=[],Xh=new Float32Array(16),qh=new Float32Array(9),Yh=new Float32Array(4);function is(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Gh[i];if(r===void 0&&(r=new Float32Array(i),Gh[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function St(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function wt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function no(s,e){let t=Wh[e];t===void 0&&(t=new Int32Array(e),Wh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function um(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function fm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2fv(this.addr,e),wt(t,e)}}function dm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;s.uniform3fv(this.addr,e),wt(t,e)}}function pm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4fv(this.addr,e),wt(t,e)}}function mm(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(St(t,n))return;Yh.set(n),s.uniformMatrix2fv(this.addr,!1,Yh),wt(t,n)}}function gm(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(St(t,n))return;qh.set(n),s.uniformMatrix3fv(this.addr,!1,qh),wt(t,n)}}function _m(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(St(t,n))return;Xh.set(n),s.uniformMatrix4fv(this.addr,!1,Xh),wt(t,n)}}function xm(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function vm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2iv(this.addr,e),wt(t,e)}}function ym(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;s.uniform3iv(this.addr,e),wt(t,e)}}function Mm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4iv(this.addr,e),wt(t,e)}}function bm(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Sm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;s.uniform2uiv(this.addr,e),wt(t,e)}}function wm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;s.uniform3uiv(this.addr,e),wt(t,e)}}function Em(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;s.uniform4uiv(this.addr,e),wt(t,e)}}function Tm(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Vh.compareFunction=xl,r=Vh):r=au,t.setTexture2D(e||r,i)}function Am(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||lu,i)}function Rm(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||cu,i)}function Cm(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ou,i)}function Im(s){switch(s){case 5126:return um;case 35664:return fm;case 35665:return dm;case 35666:return pm;case 35674:return mm;case 35675:return gm;case 35676:return _m;case 5124:case 35670:return xm;case 35667:case 35671:return vm;case 35668:case 35672:return ym;case 35669:case 35673:return Mm;case 5125:return bm;case 36294:return Sm;case 36295:return wm;case 36296:return Em;case 35678:case 36198:case 36298:case 36306:case 35682:return Tm;case 35679:case 36299:case 36307:return Am;case 35680:case 36300:case 36308:case 36293:return Rm;case 36289:case 36303:case 36311:case 36292:return Cm}}function Pm(s,e){s.uniform1fv(this.addr,e)}function km(s,e){let t=is(e,this.size,2);s.uniform2fv(this.addr,t)}function Lm(s,e){let t=is(e,this.size,3);s.uniform3fv(this.addr,t)}function Dm(s,e){let t=is(e,this.size,4);s.uniform4fv(this.addr,t)}function Um(s,e){let t=is(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Nm(s,e){let t=is(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Fm(s,e){let t=is(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function zm(s,e){s.uniform1iv(this.addr,e)}function Om(s,e){s.uniform2iv(this.addr,e)}function Bm(s,e){s.uniform3iv(this.addr,e)}function Hm(s,e){s.uniform4iv(this.addr,e)}function Vm(s,e){s.uniform1uiv(this.addr,e)}function Gm(s,e){s.uniform2uiv(this.addr,e)}function Wm(s,e){s.uniform3uiv(this.addr,e)}function Xm(s,e){s.uniform4uiv(this.addr,e)}function qm(s,e,t){let n=this.cache,i=e.length,r=no(t,i);St(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||au,r[a])}function Ym(s,e,t){let n=this.cache,i=e.length,r=no(t,i);St(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||lu,r[a])}function Zm(s,e,t){let n=this.cache,i=e.length,r=no(t,i);St(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||cu,r[a])}function Jm(s,e,t){let n=this.cache,i=e.length,r=no(t,i);St(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||ou,r[a])}function $m(s){switch(s){case 5126:return Pm;case 35664:return km;case 35665:return Lm;case 35666:return Dm;case 35674:return Um;case 35675:return Nm;case 35676:return Fm;case 5124:case 35670:return zm;case 35667:case 35671:return Om;case 35668:case 35672:return Bm;case 35669:case 35673:return Hm;case 5125:return Vm;case 36294:return Gm;case 36295:return Wm;case 36296:return Xm;case 35678:case 36198:case 36298:case 36306:case 35682:return qm;case 35679:case 36299:case 36307:return Ym;case 35680:case 36300:case 36308:case 36293:return Zm;case 36289:case 36303:case 36311:case 36292:return Jm}}var Pl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Im(t.type)}},kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$m(t.type)}},Ll=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Il=/(\w+)(\])?(\[|\.)?/g;function Zh(s,e){s.seq.push(e),s.map[e.id]=e}function jm(s,e,t){let n=s.name,i=n.length;for(Il.lastIndex=0;;){let r=Il.exec(n),a=Il.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Zh(t,c===void 0?new Pl(o,s,e):new kl(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Ll(o),Zh(t,u)),t=u}}}var ns=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);jm(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Jh(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Km=37297,Qm=0;function e0(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var $h=new ke;function t0(s){Ye._getMatrix($h,Ye.workingColorSpace,s);let e=`mat3( ${$h.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(s)){case bs:return[e,"LinearTransferOETF"];case et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function jh(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+e0(s.getShaderSource(e),a)}else return i}function n0(s,e){let t=t0(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function i0(s,e){let t;switch(e){case hh:t="Linear";break;case uh:t="Reinhard";break;case fh:t="Cineon";break;case pa:t="ACESFilmic";break;case ph:t="AgX";break;case mh:t="Neutral";break;case dh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qa=new k;function s0(){Ye.getLuminanceCoefficients(Qa);let s=Qa.x.toFixed(4),e=Qa.y.toFixed(4),t=Qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(er).join(`
`)}function a0(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function o0(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function er(s){return s!==""}function Kh(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var l0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dl(s){return s.replace(l0,h0)}var c0=new Map;function h0(s,e){let t=Ue[e];if(t===void 0){let n=c0.get(e);if(n!==void 0)t=Ue[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Dl(t)}var u0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eu(s){return s.replace(u0,f0)}function f0(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function tu(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function d0(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===il?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===aa?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===yn&&(e="SHADOWMAP_TYPE_VSM"),e}function p0(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case pi:case mi:e="ENVMAP_TYPE_CUBE";break;case Ys:e="ENVMAP_TYPE_CUBE_UV";break}return e}function m0(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case mi:e="ENVMAP_MODE_REFRACTION";break}return e}function g0(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case al:e="ENVMAP_BLENDING_MULTIPLY";break;case lh:e="ENVMAP_BLENDING_MIX";break;case ch:e="ENVMAP_BLENDING_ADD";break}return e}function _0(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function x0(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=d0(t),c=p0(t),h=m0(t),u=g0(t),f=_0(t),m=r0(t),g=a0(r),_=i.createProgram(),p,d,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(er).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(er).join(`
`),d.length>0&&(d+=`
`)):(p=[tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(er).join(`
`),d=[tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Nn?"#define TONE_MAPPING":"",t.toneMapping!==Nn?Ue.tonemapping_pars_fragment:"",t.toneMapping!==Nn?i0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ue.colorspace_pars_fragment,n0("linearToOutputTexel",t.outputColorSpace),s0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(er).join(`
`)),a=Dl(a),a=Kh(a,t),a=Qh(a,t),o=Dl(o),o=Kh(o,t),o=Qh(o,t),a=eu(a),o=eu(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=S+p+a,v=S+d+o,R=Jh(i,i.VERTEX_SHADER,M),A=Jh(i,i.FRAGMENT_SHADER,v);i.attachShader(_,R),i.attachShader(_,A),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function T(C){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(_).trim(),U=i.getShaderInfoLog(R).trim(),B=i.getShaderInfoLog(A).trim(),Y=!0,G=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,R,A);else{let $=jh(i,R,"vertex"),V=jh(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+$+`
`+V)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(U===""||B==="")&&(G=!1);G&&(C.diagnostics={runnable:Y,programLog:L,vertexShader:{log:U,prefix:p},fragmentShader:{log:B,prefix:d}})}i.deleteShader(R),i.deleteShader(A),I=new ns(i,_),w=o0(i,_)}let I;this.getUniforms=function(){return I===void 0&&T(this),I};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,Km)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qm++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=A,this}var v0=0,Ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nl(e),t.set(e,n)),n}},Nl=class{constructor(e){this.id=v0++,this.code=e,this.usedTimes=0}};function y0(s,e,t,n,i,r,a){let o=new As,l=new Ul,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,m=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function p(w,y,C,L,U){let B=L.fog,Y=U.geometry,G=w.isMeshStandardMaterial?L.environment:null,$=(w.isMeshStandardMaterial?t:e).get(w.envMap||G),V=$&&$.mapping===Ys?$.image.height:null,ie=g[w.type];w.precision!==null&&(m=i.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));let he=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Me=he!==void 0?he.length:0,Ne=0;Y.morphAttributes.position!==void 0&&(Ne=1),Y.morphAttributes.normal!==void 0&&(Ne=2),Y.morphAttributes.color!==void 0&&(Ne=3);let xe,W,j,ue;if(ie){let Qe=bn[ie];xe=Qe.vertexShader,W=Qe.fragmentShader}else xe=w.vertexShader,W=w.fragmentShader,l.update(w),j=l.getVertexShaderID(w),ue=l.getFragmentShaderID(w);let te=s.getRenderTarget(),ve=s.state.buffers.depth.getReversed(),be=U.isInstancedMesh===!0,Fe=U.isBatchedMesh===!0,at=!!w.map,Ve=!!w.matcap,ct=!!$,P=!!w.aoMap,Pt=!!w.lightMap,Be=!!w.bumpMap,He=!!w.normalMap,we=!!w.displacementMap,ot=!!w.emissiveMap,Se=!!w.metalnessMap,E=!!w.roughnessMap,x=w.anisotropy>0,z=w.clearcoat>0,Z=w.dispersion>0,K=w.iridescence>0,q=w.sheen>0,ye=w.transmission>0,ae=x&&!!w.anisotropyMap,de=z&&!!w.clearcoatMap,Xe=z&&!!w.clearcoatNormalMap,ee=z&&!!w.clearcoatRoughnessMap,pe=K&&!!w.iridescenceMap,Ae=K&&!!w.iridescenceThicknessMap,Re=q&&!!w.sheenColorMap,me=q&&!!w.sheenRoughnessMap,We=!!w.specularMap,De=!!w.specularColorMap,st=!!w.specularIntensityMap,D=ye&&!!w.transmissionMap,se=ye&&!!w.thicknessMap,X=!!w.gradientMap,J=!!w.alphaMap,ce=w.alphaTest>0,oe=!!w.alphaHash,Le=!!w.extensions,dt=Nn;w.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(dt=s.toneMapping);let kt={shaderID:ie,shaderType:w.type,shaderName:w.name,vertexShader:xe,fragmentShader:W,defines:w.defines,customVertexShaderID:j,customFragmentShaderID:ue,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:Fe,batchingColor:Fe&&U._colorsTexture!==null,instancing:be,instancingColor:be&&U.instanceColor!==null,instancingMorph:be&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?s.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ui,alphaToCoverage:!!w.alphaToCoverage,map:at,matcap:Ve,envMap:ct,envMapMode:ct&&$.mapping,envMapCubeUVHeight:V,aoMap:P,lightMap:Pt,bumpMap:Be,normalMap:He,displacementMap:f&&we,emissiveMap:ot,normalMapObjectSpace:He&&w.normalMapType===yh,normalMapTangentSpace:He&&w.normalMapType===_l,metalnessMap:Se,roughnessMap:E,anisotropy:x,anisotropyMap:ae,clearcoat:z,clearcoatMap:de,clearcoatNormalMap:Xe,clearcoatRoughnessMap:ee,dispersion:Z,iridescence:K,iridescenceMap:pe,iridescenceThicknessMap:Ae,sheen:q,sheenColorMap:Re,sheenRoughnessMap:me,specularMap:We,specularColorMap:De,specularIntensityMap:st,transmission:ye,transmissionMap:D,thicknessMap:se,gradientMap:X,opaque:w.transparent===!1&&w.blending===oi&&w.alphaToCoverage===!1,alphaMap:J,alphaTest:ce,alphaHash:oe,combine:w.combine,mapUv:at&&_(w.map.channel),aoMapUv:P&&_(w.aoMap.channel),lightMapUv:Pt&&_(w.lightMap.channel),bumpMapUv:Be&&_(w.bumpMap.channel),normalMapUv:He&&_(w.normalMap.channel),displacementMapUv:we&&_(w.displacementMap.channel),emissiveMapUv:ot&&_(w.emissiveMap.channel),metalnessMapUv:Se&&_(w.metalnessMap.channel),roughnessMapUv:E&&_(w.roughnessMap.channel),anisotropyMapUv:ae&&_(w.anisotropyMap.channel),clearcoatMapUv:de&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:me&&_(w.sheenRoughnessMap.channel),specularMapUv:We&&_(w.specularMap.channel),specularColorMapUv:De&&_(w.specularColorMap.channel),specularIntensityMapUv:st&&_(w.specularIntensityMap.channel),transmissionMapUv:D&&_(w.transmissionMap.channel),thicknessMapUv:se&&_(w.thicknessMap.channel),alphaMapUv:J&&_(w.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(He||x),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!Y.attributes.uv&&(at||J),fog:!!B,useFog:w.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ve,skinning:U.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:Ne,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:dt,decodeVideoTexture:at&&w.map.isVideoTexture===!0&&Ye.getTransfer(w.map.colorSpace)===et,decodeVideoTextureEmissive:ot&&w.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(w.emissiveMap.colorSpace)===et,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===bt,flipSided:w.side===It,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Le&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&w.extensions.multiDraw===!0||Fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return kt.vertexUv1s=c.has(1),kt.vertexUv2s=c.has(2),kt.vertexUv3s=c.has(3),c.clear(),kt}function d(w){let y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)y.push(C),y.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(S(y,w),M(y,w),y.push(s.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function S(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function M(w,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){let y=g[w.type],C;if(y){let L=bn[y];C=Lh.clone(L.uniforms)}else C=w.uniforms;return C}function R(w,y){let C;for(let L=0,U=h.length;L<U;L++){let B=h[L];if(B.cacheKey===y){C=B,++C.usedTimes;break}}return C===void 0&&(C=new x0(s,y,w,r),h.push(C)),C}function A(w){if(--w.usedTimes===0){let y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function T(w){l.remove(w)}function I(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:v,acquireProgram:R,releaseProgram:A,releaseShaderCache:T,programs:h,dispose:I}}function M0(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function b0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function nu(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function iu(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,f,m,g,_,p){let d=s[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:m,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},s[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=p),e++,d}function o(u,f,m,g,_,p){let d=a(u,f,m,g,_,p);m.transmission>0?n.push(d):m.transparent===!0?i.push(d):t.push(d)}function l(u,f,m,g,_,p){let d=a(u,f,m,g,_,p);m.transmission>0?n.unshift(d):m.transparent===!0?i.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||b0),n.length>1&&n.sort(f||nu),i.length>1&&i.sort(f||nu)}function h(){for(let u=e,f=s.length;u<f;u++){let m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function S0(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new iu,s.set(n,[a])):i>=r.length?(a=new iu,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function w0(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new _e};break;case"SpotLight":t={position:new k,direction:new k,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new k,halfWidth:new k,halfHeight:new k};break}return s[e.id]=t,t}}}function E0(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var T0=0;function A0(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function R0(s){let e=new w0,t=E0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let i=new k,r=new ze,a=new ze;function o(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let m=0,g=0,_=0,p=0,d=0,S=0,M=0,v=0,R=0,A=0,T=0;c.sort(A0);for(let w=0,y=c.length;w<y;w++){let C=c[w],L=C.color,U=C.intensity,B=C.distance,Y=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=L.r*U,u+=L.g*U,f+=L.b*U;else if(C.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(C.sh.coefficients[G],U);T++}else if(C.isDirectionalLight){let G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let $=C.shadow,V=t.get(C);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=Y,n.directionalShadowMatrix[m]=C.shadow.matrix,S++}n.directional[m]=G,m++}else if(C.isSpotLight){let G=e.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(L).multiplyScalar(U),G.distance=B,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,n.spot[_]=G;let $=C.shadow;if(C.map&&(n.spotLightMap[R]=C.map,R++,$.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[_]=$.matrix,C.castShadow){let V=t.get(C);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=Y,v++}_++}else if(C.isRectAreaLight){let G=e.get(C);G.color.copy(L).multiplyScalar(U),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=G,p++}else if(C.isPointLight){let G=e.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){let $=C.shadow,V=t.get(C);V.shadowIntensity=$.intensity,V.shadowBias=$.bias,V.shadowNormalBias=$.normalBias,V.shadowRadius=$.radius,V.shadowMapSize=$.mapSize,V.shadowCameraNear=$.camera.near,V.shadowCameraFar=$.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=C.shadow.matrix,M++}n.point[g]=G,g++}else if(C.isHemisphereLight){let G=e.get(C);G.skyColor.copy(C.color).multiplyScalar(U),G.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[d]=G,d++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ne.LTC_FLOAT_1,n.rectAreaLTC2=ne.LTC_FLOAT_2):(n.rectAreaLTC1=ne.LTC_HALF_1,n.rectAreaLTC2=ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==m||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==p||I.hemiLength!==d||I.numDirectionalShadows!==S||I.numPointShadows!==M||I.numSpotShadows!==v||I.numSpotMaps!==R||I.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+R-A,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,I.directionalLength=m,I.pointLength=g,I.spotLength=_,I.rectAreaLength=p,I.hemiLength=d,I.numDirectionalShadows=S,I.numPointShadows=M,I.numSpotShadows=v,I.numSpotMaps=R,I.numLightProbes=T,n.version=T0++)}function l(c,h){let u=0,f=0,m=0,g=0,_=0,p=h.matrixWorldInverse;for(let d=0,S=c.length;d<S;d++){let M=c[d];if(M.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(p),u++}else if(M.isSpotLight){let v=n.spot[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(p),_++}}}return{setup:o,setupView:l,state:n}}function su(s){let e=new R0(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function C0(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new su(s),e.set(i,[o])):r>=a.length?(o=new su(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var I0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P0=`uniform sampler2D shadow_pass;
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
}`;function k0(s,e,t){let n=new Yi,i=new Pe,r=new Pe,a=new nt,o=new Yr({depthPacking:vh}),l=new Zr,c={},h=t.maxTextureSize,u={[kn]:It,[It]:kn,[bt]:bt},f=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:I0,fragmentShader:P0}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new _t;g.setAttribute("position",new rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Je(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=il;let d=this.type;this.render=function(A,T,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;let w=s.getRenderTarget(),y=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Un),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=d!==yn&&this.type===yn,B=d===yn&&this.type!==yn;for(let Y=0,G=A.length;Y<G;Y++){let $=A[Y],V=$.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let ie=V.getFrameExtents();if(i.multiply(ie),r.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ie.x),i.x=r.x*ie.x,V.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ie.y),i.y=r.y*ie.y,V.mapSize.y=r.y)),V.map===null||U===!0||B===!0){let Me=this.type!==yn?{minFilter:Bt,magFilter:Bt}:{};V.map!==null&&V.map.dispose(),V.map=new xn(i.x,i.y,Me),V.map.texture.name=$.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();let he=V.getViewportCount();for(let Me=0;Me<he;Me++){let Ne=V.getViewport(Me);a.set(r.x*Ne.x,r.y*Ne.y,r.x*Ne.z,r.y*Ne.w),L.viewport(a),V.updateMatrices($,Me),n=V.getFrustum(),v(T,I,V.camera,$,this.type)}V.isPointLightShadow!==!0&&this.type===yn&&S(V,I),V.needsUpdate=!1}d=this.type,p.needsUpdate=!1,s.setRenderTarget(w,y,C)};function S(A,T){let I=e.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new xn(i.x,i.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(T,null,I,f,_,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(T,null,I,m,_,null)}function M(A,T,I,w){let y=null,C=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)y=C;else if(y=I.isPointLight===!0?l:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let L=y.uuid,U=T.uuid,B=c[L];B===void 0&&(B={},c[L]=B);let Y=B[U];Y===void 0&&(Y=y.clone(),B[U]=Y,T.addEventListener("dispose",R)),y=Y}if(y.visible=T.visible,y.wireframe=T.wireframe,w===yn?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:u[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let L=s.properties.get(y);L.light=I}return y}function v(A,T,I,w,y){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===yn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);let U=e.update(A),B=A.material;if(Array.isArray(B)){let Y=U.groups;for(let G=0,$=Y.length;G<$;G++){let V=Y[G],ie=B[V.materialIndex];if(ie&&ie.visible){let he=M(A,ie,w,y);A.onBeforeShadow(s,A,T,I,U,he,V),s.renderBufferDirect(I,null,U,he,A,V),A.onAfterShadow(s,A,T,I,U,he,V)}}}else if(B.visible){let Y=M(A,B,w,y);A.onBeforeShadow(s,A,T,I,U,Y,null),s.renderBufferDirect(I,null,U,Y,A,null),A.onAfterShadow(s,A,T,I,U,Y,null)}}let L=A.children;for(let U=0,B=L.length;U<B;U++)v(L[U],T,I,w,y)}function R(A){A.target.removeEventListener("dispose",R);for(let I in c){let w=c[I],y=A.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}var L0={[oa]:la,[ca]:fa,[ha]:da,[li]:ua,[la]:oa,[fa]:ca,[da]:ha,[ua]:li};function D0(s,e){function t(){let D=!1,se=new nt,X=null,J=new nt(0,0,0,0);return{setMask:function(ce){X!==ce&&!D&&(s.colorMask(ce,ce,ce,ce),X=ce)},setLocked:function(ce){D=ce},setClear:function(ce,oe,Le,dt,kt){kt===!0&&(ce*=dt,oe*=dt,Le*=dt),se.set(ce,oe,Le,dt),J.equals(se)===!1&&(s.clearColor(ce,oe,Le,dt),J.copy(se))},reset:function(){D=!1,X=null,J.set(-1,0,0,0)}}}function n(){let D=!1,se=!1,X=null,J=null,ce=null;return{setReversed:function(oe){if(se!==oe){let Le=e.get("EXT_clip_control");se?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT);let dt=ce;ce=null,this.setClear(dt)}se=oe},getReversed:function(){return se},setTest:function(oe){oe?te(s.DEPTH_TEST):ve(s.DEPTH_TEST)},setMask:function(oe){X!==oe&&!D&&(s.depthMask(oe),X=oe)},setFunc:function(oe){if(se&&(oe=L0[oe]),J!==oe){switch(oe){case oa:s.depthFunc(s.NEVER);break;case la:s.depthFunc(s.ALWAYS);break;case ca:s.depthFunc(s.LESS);break;case li:s.depthFunc(s.LEQUAL);break;case ha:s.depthFunc(s.EQUAL);break;case ua:s.depthFunc(s.GEQUAL);break;case fa:s.depthFunc(s.GREATER);break;case da:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=oe}},setLocked:function(oe){D=oe},setClear:function(oe){ce!==oe&&(se&&(oe=1-oe),s.clearDepth(oe),ce=oe)},reset:function(){D=!1,X=null,J=null,ce=null,se=!1}}}function i(){let D=!1,se=null,X=null,J=null,ce=null,oe=null,Le=null,dt=null,kt=null;return{setTest:function(Qe){D||(Qe?te(s.STENCIL_TEST):ve(s.STENCIL_TEST))},setMask:function(Qe){se!==Qe&&!D&&(s.stencilMask(Qe),se=Qe)},setFunc:function(Qe,an,Sn){(X!==Qe||J!==an||ce!==Sn)&&(s.stencilFunc(Qe,an,Sn),X=Qe,J=an,ce=Sn)},setOp:function(Qe,an,Sn){(oe!==Qe||Le!==an||dt!==Sn)&&(s.stencilOp(Qe,an,Sn),oe=Qe,Le=an,dt=Sn)},setLocked:function(Qe){D=Qe},setClear:function(Qe){kt!==Qe&&(s.clearStencil(Qe),kt=Qe)},reset:function(){D=!1,se=null,X=null,J=null,ce=null,oe=null,Le=null,dt=null,kt=null}}}let r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,m=[],g=null,_=!1,p=null,d=null,S=null,M=null,v=null,R=null,A=null,T=new _e(0,0,0),I=0,w=!1,y=null,C=null,L=null,U=null,B=null,Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,$=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=$>=2);let ie=null,he={},Me=s.getParameter(s.SCISSOR_BOX),Ne=s.getParameter(s.VIEWPORT),xe=new nt().fromArray(Me),W=new nt().fromArray(Ne);function j(D,se,X,J){let ce=new Uint8Array(4),oe=s.createTexture();s.bindTexture(D,oe),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Le=0;Le<X;Le++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(se,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,ce):s.texImage2D(se+Le,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ce);return oe}let ue={};ue[s.TEXTURE_2D]=j(s.TEXTURE_2D,s.TEXTURE_2D,1),ue[s.TEXTURE_CUBE_MAP]=j(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[s.TEXTURE_2D_ARRAY]=j(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ue[s.TEXTURE_3D]=j(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(s.DEPTH_TEST),a.setFunc(li),Be(!1),He(nl),te(s.CULL_FACE),P(Un);function te(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function ve(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function be(D,se){return u[D]!==se?(s.bindFramebuffer(D,se),u[D]=se,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=se),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=se),!0):!1}function Fe(D,se){let X=m,J=!1;if(D){X=f.get(se),X===void 0&&(X=[],f.set(se,X));let ce=D.textures;if(X.length!==ce.length||X[0]!==s.COLOR_ATTACHMENT0){for(let oe=0,Le=ce.length;oe<Le;oe++)X[oe]=s.COLOR_ATTACHMENT0+oe;X.length=ce.length,J=!0}}else X[0]!==s.BACK&&(X[0]=s.BACK,J=!0);J&&s.drawBuffers(X)}function at(D){return g!==D?(s.useProgram(D),g=D,!0):!1}let Ve={[Wn]:s.FUNC_ADD,[Xc]:s.FUNC_SUBTRACT,[qc]:s.FUNC_REVERSE_SUBTRACT};Ve[Yc]=s.MIN,Ve[Zc]=s.MAX;let ct={[Jc]:s.ZERO,[$c]:s.ONE,[jc]:s.SRC_COLOR,[Nr]:s.SRC_ALPHA,[ih]:s.SRC_ALPHA_SATURATE,[th]:s.DST_COLOR,[Qc]:s.DST_ALPHA,[Kc]:s.ONE_MINUS_SRC_COLOR,[Fr]:s.ONE_MINUS_SRC_ALPHA,[nh]:s.ONE_MINUS_DST_COLOR,[eh]:s.ONE_MINUS_DST_ALPHA,[sh]:s.CONSTANT_COLOR,[rh]:s.ONE_MINUS_CONSTANT_COLOR,[ah]:s.CONSTANT_ALPHA,[oh]:s.ONE_MINUS_CONSTANT_ALPHA};function P(D,se,X,J,ce,oe,Le,dt,kt,Qe){if(D===Un){_===!0&&(ve(s.BLEND),_=!1);return}if(_===!1&&(te(s.BLEND),_=!0),D!==Wc){if(D!==p||Qe!==w){if((d!==Wn||v!==Wn)&&(s.blendEquation(s.FUNC_ADD),d=Wn,v=Wn),Qe)switch(D){case oi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case qs:s.blendFunc(s.ONE,s.ONE);break;case sl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case rl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case oi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case qs:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case sl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case rl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}S=null,M=null,R=null,A=null,T.set(0,0,0),I=0,p=D,w=Qe}return}ce=ce||se,oe=oe||X,Le=Le||J,(se!==d||ce!==v)&&(s.blendEquationSeparate(Ve[se],Ve[ce]),d=se,v=ce),(X!==S||J!==M||oe!==R||Le!==A)&&(s.blendFuncSeparate(ct[X],ct[J],ct[oe],ct[Le]),S=X,M=J,R=oe,A=Le),(dt.equals(T)===!1||kt!==I)&&(s.blendColor(dt.r,dt.g,dt.b,kt),T.copy(dt),I=kt),p=D,w=!1}function Pt(D,se){D.side===bt?ve(s.CULL_FACE):te(s.CULL_FACE);let X=D.side===It;se&&(X=!X),Be(X),D.blending===oi&&D.transparent===!1?P(Un):P(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let J=D.stencilWrite;o.setTest(J),J&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ot(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?te(s.SAMPLE_ALPHA_TO_COVERAGE):ve(s.SAMPLE_ALPHA_TO_COVERAGE)}function Be(D){y!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),y=D)}function He(D){D!==Vc?(te(s.CULL_FACE),D!==C&&(D===nl?s.cullFace(s.BACK):D===Gc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ve(s.CULL_FACE),C=D}function we(D){D!==L&&(G&&s.lineWidth(D),L=D)}function ot(D,se,X){D?(te(s.POLYGON_OFFSET_FILL),(U!==se||B!==X)&&(s.polygonOffset(se,X),U=se,B=X)):ve(s.POLYGON_OFFSET_FILL)}function Se(D){D?te(s.SCISSOR_TEST):ve(s.SCISSOR_TEST)}function E(D){D===void 0&&(D=s.TEXTURE0+Y-1),ie!==D&&(s.activeTexture(D),ie=D)}function x(D,se,X){X===void 0&&(ie===null?X=s.TEXTURE0+Y-1:X=ie);let J=he[X];J===void 0&&(J={type:void 0,texture:void 0},he[X]=J),(J.type!==D||J.texture!==se)&&(ie!==X&&(s.activeTexture(X),ie=X),s.bindTexture(D,se||ue[D]),J.type=D,J.texture=se)}function z(){let D=he[ie];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Z(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ae(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function de(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Xe(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ee(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pe(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Re(D){xe.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),xe.copy(D))}function me(D){W.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),W.copy(D))}function We(D,se){let X=c.get(se);X===void 0&&(X=new WeakMap,c.set(se,X));let J=X.get(D);J===void 0&&(J=s.getUniformBlockIndex(se,D.name),X.set(D,J))}function De(D,se){let J=c.get(se).get(D);l.get(se)!==J&&(s.uniformBlockBinding(se,J,D.__bindingPointIndex),l.set(se,J))}function st(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ie=null,he={},u={},f=new WeakMap,m=[],g=null,_=!1,p=null,d=null,S=null,M=null,v=null,R=null,A=null,T=new _e(0,0,0),I=0,w=!1,y=null,C=null,L=null,U=null,B=null,xe.set(0,0,s.canvas.width,s.canvas.height),W.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:te,disable:ve,bindFramebuffer:be,drawBuffers:Fe,useProgram:at,setBlending:P,setMaterial:Pt,setFlipSided:Be,setCullFace:He,setLineWidth:we,setPolygonOffset:ot,setScissorTest:Se,activeTexture:E,bindTexture:x,unbindTexture:z,compressedTexImage2D:Z,compressedTexImage3D:K,texImage2D:pe,texImage3D:Ae,updateUBOMapping:We,uniformBlockBinding:De,texStorage2D:Xe,texStorage3D:ee,texSubImage2D:q,texSubImage3D:ye,compressedTexSubImage2D:ae,compressedTexSubImage3D:de,scissor:Re,viewport:me,reset:st}}function U0(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,h=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,x){return m?new OffscreenCanvas(E,x):ws("canvas")}function _(E,x,z){let Z=1,K=Se(E);if((K.width>z||K.height>z)&&(Z=z/Math.max(K.width,K.height)),Z<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let q=Math.floor(Z*K.width),ye=Math.floor(Z*K.height);u===void 0&&(u=g(q,ye));let ae=x?g(q,ye):u;return ae.width=q,ae.height=ye,ae.getContext("2d").drawImage(E,0,0,q,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+q+"x"+ye+")."),ae}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function p(E){return E.generateMipmaps}function d(E){s.generateMipmap(E)}function S(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(E,x,z,Z,K=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let q=x;if(x===s.RED&&(z===s.FLOAT&&(q=s.R32F),z===s.HALF_FLOAT&&(q=s.R16F),z===s.UNSIGNED_BYTE&&(q=s.R8)),x===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.R8UI),z===s.UNSIGNED_SHORT&&(q=s.R16UI),z===s.UNSIGNED_INT&&(q=s.R32UI),z===s.BYTE&&(q=s.R8I),z===s.SHORT&&(q=s.R16I),z===s.INT&&(q=s.R32I)),x===s.RG&&(z===s.FLOAT&&(q=s.RG32F),z===s.HALF_FLOAT&&(q=s.RG16F),z===s.UNSIGNED_BYTE&&(q=s.RG8)),x===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.RG8UI),z===s.UNSIGNED_SHORT&&(q=s.RG16UI),z===s.UNSIGNED_INT&&(q=s.RG32UI),z===s.BYTE&&(q=s.RG8I),z===s.SHORT&&(q=s.RG16I),z===s.INT&&(q=s.RG32I)),x===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.RGB8UI),z===s.UNSIGNED_SHORT&&(q=s.RGB16UI),z===s.UNSIGNED_INT&&(q=s.RGB32UI),z===s.BYTE&&(q=s.RGB8I),z===s.SHORT&&(q=s.RGB16I),z===s.INT&&(q=s.RGB32I)),x===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),z===s.UNSIGNED_INT&&(q=s.RGBA32UI),z===s.BYTE&&(q=s.RGBA8I),z===s.SHORT&&(q=s.RGBA16I),z===s.INT&&(q=s.RGBA32I)),x===s.RGB&&z===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),x===s.RGBA){let ye=K?bs:Ye.getTransfer(Z);z===s.FLOAT&&(q=s.RGBA32F),z===s.HALF_FLOAT&&(q=s.RGBA16F),z===s.UNSIGNED_BYTE&&(q=ye===et?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function v(E,x){let z;return E?x===null||x===Zn||x===gi?z=s.DEPTH24_STENCIL8:x===sn?z=s.DEPTH32F_STENCIL8:x===Ki&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Zn||x===gi?z=s.DEPTH_COMPONENT24:x===sn?z=s.DEPTH_COMPONENT32F:x===Ki&&(z=s.DEPTH_COMPONENT16),z}function R(E,x){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==Bt&&E.minFilter!==un?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function A(E){let x=E.target;x.removeEventListener("dispose",A),I(x),x.isVideoTexture&&h.delete(x)}function T(E){let x=E.target;x.removeEventListener("dispose",T),y(x)}function I(E){let x=n.get(E);if(x.__webglInit===void 0)return;let z=E.source,Z=f.get(z);if(Z){let K=Z[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&w(E),Object.keys(Z).length===0&&f.delete(z)}n.remove(E)}function w(E){let x=n.get(E);s.deleteTexture(x.__webglTexture);let z=E.source,Z=f.get(z);delete Z[x.__cacheKey],a.memory.textures--}function y(E){let x=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let K=0;K<x.__webglFramebuffer[Z].length;K++)s.deleteFramebuffer(x.__webglFramebuffer[Z][K]);else s.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)s.deleteFramebuffer(x.__webglFramebuffer[Z]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let z=E.textures;for(let Z=0,K=z.length;Z<K;Z++){let q=n.get(z[Z]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(z[Z])}n.remove(E)}let C=0;function L(){C=0}function U(){let E=C;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),C+=1,E}function B(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function Y(E,x){let z=n.get(E);if(E.isVideoTexture&&we(E),E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){let Z=E.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(z,E,x);return}}t.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+x)}function G(E,x){let z=n.get(E);if(E.version>0&&z.__version!==E.version){W(z,E,x);return}t.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+x)}function $(E,x){let z=n.get(E);if(E.version>0&&z.__version!==E.version){W(z,E,x);return}t.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+x)}function V(E,x){let z=n.get(E);if(E.version>0&&z.__version!==E.version){j(z,E,x);return}t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+x)}let ie={[ci]:s.REPEAT,[Gn]:s.CLAMP_TO_EDGE,[zr]:s.MIRRORED_REPEAT},he={[Bt]:s.NEAREST,[_h]:s.NEAREST_MIPMAP_NEAREST,[Zs]:s.NEAREST_MIPMAP_LINEAR,[un]:s.LINEAR,[_a]:s.LINEAR_MIPMAP_NEAREST,[Yn]:s.LINEAR_MIPMAP_LINEAR},Me={[Mh]:s.NEVER,[Ah]:s.ALWAYS,[bh]:s.LESS,[xl]:s.LEQUAL,[Sh]:s.EQUAL,[Th]:s.GEQUAL,[wh]:s.GREATER,[Eh]:s.NOTEQUAL};function Ne(E,x){if(x.type===sn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===un||x.magFilter===_a||x.magFilter===Zs||x.magFilter===Yn||x.minFilter===un||x.minFilter===_a||x.minFilter===Zs||x.minFilter===Yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,ie[x.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,ie[x.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,ie[x.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,he[x.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,he[x.minFilter]),x.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,Me[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Bt||x.minFilter!==Zs&&x.minFilter!==Yn||x.type===sn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function xe(E,x){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",A));let Z=x.source,K=f.get(Z);K===void 0&&(K={},f.set(Z,K));let q=B(x);if(q!==E.__cacheKey){K[q]===void 0&&(K[q]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),K[q].usedTimes++;let ye=K[E.__cacheKey];ye!==void 0&&(K[E.__cacheKey].usedTimes--,ye.usedTimes===0&&w(x)),E.__cacheKey=q,E.__webglTexture=K[q].texture}return z}function W(E,x,z){let Z=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Z=s.TEXTURE_3D);let K=xe(E,x),q=x.source;t.bindTexture(Z,E.__webglTexture,s.TEXTURE0+z);let ye=n.get(q);if(q.version!==ye.__version||K===!0){t.activeTexture(s.TEXTURE0+z);let ae=Ye.getPrimaries(Ye.workingColorSpace),de=x.colorSpace===dn?null:Ye.getPrimaries(x.colorSpace),Xe=x.colorSpace===dn||ae===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let ee=_(x.image,!1,i.maxTextureSize);ee=ot(x,ee);let pe=r.convert(x.format,x.colorSpace),Ae=r.convert(x.type),Re=M(x.internalFormat,pe,Ae,x.colorSpace,x.isVideoTexture);Ne(Z,x);let me,We=x.mipmaps,De=x.isVideoTexture!==!0,st=ye.__version===void 0||K===!0,D=q.dataReady,se=R(x,ee);if(x.isDepthTexture)Re=v(x.format===hi,x.type),st&&(De?t.texStorage2D(s.TEXTURE_2D,1,Re,ee.width,ee.height):t.texImage2D(s.TEXTURE_2D,0,Re,ee.width,ee.height,0,pe,Ae,null));else if(x.isDataTexture)if(We.length>0){De&&st&&t.texStorage2D(s.TEXTURE_2D,se,Re,We[0].width,We[0].height);for(let X=0,J=We.length;X<J;X++)me=We[X],De?D&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,me.width,me.height,pe,Ae,me.data):t.texImage2D(s.TEXTURE_2D,X,Re,me.width,me.height,0,pe,Ae,me.data);x.generateMipmaps=!1}else De?(st&&t.texStorage2D(s.TEXTURE_2D,se,Re,ee.width,ee.height),D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ee.width,ee.height,pe,Ae,ee.data)):t.texImage2D(s.TEXTURE_2D,0,Re,ee.width,ee.height,0,pe,Ae,ee.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){De&&st&&t.texStorage3D(s.TEXTURE_2D_ARRAY,se,Re,We[0].width,We[0].height,ee.depth);for(let X=0,J=We.length;X<J;X++)if(me=We[X],x.format!==$t)if(pe!==null)if(De){if(D)if(x.layerUpdates.size>0){let ce=wl(me.width,me.height,x.format,x.type);for(let oe of x.layerUpdates){let Le=me.data.subarray(oe*ce/me.data.BYTES_PER_ELEMENT,(oe+1)*ce/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,oe,me.width,me.height,1,pe,Le)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,me.width,me.height,ee.depth,pe,me.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,X,Re,me.width,me.height,ee.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?D&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,me.width,me.height,ee.depth,pe,Ae,me.data):t.texImage3D(s.TEXTURE_2D_ARRAY,X,Re,me.width,me.height,ee.depth,0,pe,Ae,me.data)}else{De&&st&&t.texStorage2D(s.TEXTURE_2D,se,Re,We[0].width,We[0].height);for(let X=0,J=We.length;X<J;X++)me=We[X],x.format!==$t?pe!==null?De?D&&t.compressedTexSubImage2D(s.TEXTURE_2D,X,0,0,me.width,me.height,pe,me.data):t.compressedTexImage2D(s.TEXTURE_2D,X,Re,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?D&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,me.width,me.height,pe,Ae,me.data):t.texImage2D(s.TEXTURE_2D,X,Re,me.width,me.height,0,pe,Ae,me.data)}else if(x.isDataArrayTexture)if(De){if(st&&t.texStorage3D(s.TEXTURE_2D_ARRAY,se,Re,ee.width,ee.height,ee.depth),D)if(x.layerUpdates.size>0){let X=wl(ee.width,ee.height,x.format,x.type);for(let J of x.layerUpdates){let ce=ee.data.subarray(J*X/ee.data.BYTES_PER_ELEMENT,(J+1)*X/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,ee.width,ee.height,1,pe,Ae,ce)}x.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,pe,Ae,ee.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Re,ee.width,ee.height,ee.depth,0,pe,Ae,ee.data);else if(x.isData3DTexture)De?(st&&t.texStorage3D(s.TEXTURE_3D,se,Re,ee.width,ee.height,ee.depth),D&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,pe,Ae,ee.data)):t.texImage3D(s.TEXTURE_3D,0,Re,ee.width,ee.height,ee.depth,0,pe,Ae,ee.data);else if(x.isFramebufferTexture){if(st)if(De)t.texStorage2D(s.TEXTURE_2D,se,Re,ee.width,ee.height);else{let X=ee.width,J=ee.height;for(let ce=0;ce<se;ce++)t.texImage2D(s.TEXTURE_2D,ce,Re,X,J,0,pe,Ae,null),X>>=1,J>>=1}}else if(We.length>0){if(De&&st){let X=Se(We[0]);t.texStorage2D(s.TEXTURE_2D,se,Re,X.width,X.height)}for(let X=0,J=We.length;X<J;X++)me=We[X],De?D&&t.texSubImage2D(s.TEXTURE_2D,X,0,0,pe,Ae,me):t.texImage2D(s.TEXTURE_2D,X,Re,pe,Ae,me);x.generateMipmaps=!1}else if(De){if(st){let X=Se(ee);t.texStorage2D(s.TEXTURE_2D,se,Re,X.width,X.height)}D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,pe,Ae,ee)}else t.texImage2D(s.TEXTURE_2D,0,Re,pe,Ae,ee);p(x)&&d(Z),ye.__version=q.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function j(E,x,z){if(x.image.length!==6)return;let Z=xe(E,x),K=x.source;t.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+z);let q=n.get(K);if(K.version!==q.__version||Z===!0){t.activeTexture(s.TEXTURE0+z);let ye=Ye.getPrimaries(Ye.workingColorSpace),ae=x.colorSpace===dn?null:Ye.getPrimaries(x.colorSpace),de=x.colorSpace===dn||ye===ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Xe=x.isCompressedTexture||x.image[0].isCompressedTexture,ee=x.image[0]&&x.image[0].isDataTexture,pe=[];for(let J=0;J<6;J++)!Xe&&!ee?pe[J]=_(x.image[J],!0,i.maxCubemapSize):pe[J]=ee?x.image[J].image:x.image[J],pe[J]=ot(x,pe[J]);let Ae=pe[0],Re=r.convert(x.format,x.colorSpace),me=r.convert(x.type),We=M(x.internalFormat,Re,me,x.colorSpace),De=x.isVideoTexture!==!0,st=q.__version===void 0||Z===!0,D=K.dataReady,se=R(x,Ae);Ne(s.TEXTURE_CUBE_MAP,x);let X;if(Xe){De&&st&&t.texStorage2D(s.TEXTURE_CUBE_MAP,se,We,Ae.width,Ae.height);for(let J=0;J<6;J++){X=pe[J].mipmaps;for(let ce=0;ce<X.length;ce++){let oe=X[ce];x.format!==$t?Re!==null?De?D&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ce,0,0,oe.width,oe.height,Re,oe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ce,We,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ce,0,0,oe.width,oe.height,Re,me,oe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ce,We,oe.width,oe.height,0,Re,me,oe.data)}}}else{if(X=x.mipmaps,De&&st){X.length>0&&se++;let J=Se(pe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,se,We,J.width,J.height)}for(let J=0;J<6;J++)if(ee){De?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,pe[J].width,pe[J].height,Re,me,pe[J].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,We,pe[J].width,pe[J].height,0,Re,me,pe[J].data);for(let ce=0;ce<X.length;ce++){let Le=X[ce].image[J].image;De?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ce+1,0,0,Le.width,Le.height,Re,me,Le.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ce+1,We,Le.width,Le.height,0,Re,me,Le.data)}}else{De?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Re,me,pe[J]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,We,Re,me,pe[J]);for(let ce=0;ce<X.length;ce++){let oe=X[ce];De?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ce+1,0,0,Re,me,oe.image[J]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,ce+1,We,Re,me,oe.image[J])}}}p(x)&&d(s.TEXTURE_CUBE_MAP),q.__version=K.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function ue(E,x,z,Z,K,q){let ye=r.convert(z.format,z.colorSpace),ae=r.convert(z.type),de=M(z.internalFormat,ye,ae,z.colorSpace),Xe=n.get(x),ee=n.get(z);if(ee.__renderTarget=x,!Xe.__hasExternalTextures){let pe=Math.max(1,x.width>>q),Ae=Math.max(1,x.height>>q);K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?t.texImage3D(K,q,de,pe,Ae,x.depth,0,ye,ae,null):t.texImage2D(K,q,de,pe,Ae,0,ye,ae,null)}t.bindFramebuffer(s.FRAMEBUFFER,E),He(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,K,ee.__webglTexture,0,Be(x)):(K===s.TEXTURE_2D||K>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,K,ee.__webglTexture,q),t.bindFramebuffer(s.FRAMEBUFFER,null)}function te(E,x,z){if(s.bindRenderbuffer(s.RENDERBUFFER,E),x.depthBuffer){let Z=x.depthTexture,K=Z&&Z.isDepthTexture?Z.type:null,q=v(x.stencilBuffer,K),ye=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=Be(x);He(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ae,q,x.width,x.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,ae,q,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,q,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,E)}else{let Z=x.textures;for(let K=0;K<Z.length;K++){let q=Z[K],ye=r.convert(q.format,q.colorSpace),ae=r.convert(q.type),de=M(q.internalFormat,ye,ae,q.colorSpace),Xe=Be(x);z&&He(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xe,de,x.width,x.height):He(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xe,de,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,de,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ve(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(x.depthTexture);Z.__renderTarget=x,(!Z.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Y(x.depthTexture,0);let K=Z.__webglTexture,q=Be(x);if(x.depthTexture.format===ai)He(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0);else if(x.depthTexture.format===hi)He(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function be(E){let x=n.get(E),z=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let Z=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Z){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Z.removeEventListener("dispose",K)};Z.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=Z}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");ve(x.__webglFramebuffer,E)}else if(z){x.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[Z]),x.__webglDepthbuffer[Z]===void 0)x.__webglDepthbuffer[Z]=s.createRenderbuffer(),te(x.__webglDepthbuffer[Z],E,!1);else{let K=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,q)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),te(x.__webglDepthbuffer,E,!1);else{let Z=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,K)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Fe(E,x,z){let Z=n.get(E);x!==void 0&&ue(Z.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&be(E)}function at(E){let x=E.texture,z=n.get(E),Z=n.get(x);E.addEventListener("dispose",T);let K=E.textures,q=E.isWebGLCubeRenderTarget===!0,ye=K.length>1;if(ye||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=x.version,a.memory.textures++),q){z.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer[ae]=[];for(let de=0;de<x.mipmaps.length;de++)z.__webglFramebuffer[ae][de]=s.createFramebuffer()}else z.__webglFramebuffer[ae]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer=[];for(let ae=0;ae<x.mipmaps.length;ae++)z.__webglFramebuffer[ae]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(ye)for(let ae=0,de=K.length;ae<de;ae++){let Xe=n.get(K[ae]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=s.createTexture(),a.memory.textures++)}if(E.samples>0&&He(E)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ae=0;ae<K.length;ae++){let de=K[ae];z.__webglColorRenderbuffer[ae]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[ae]);let Xe=r.convert(de.format,de.colorSpace),ee=r.convert(de.type),pe=M(de.internalFormat,Xe,ee,de.colorSpace,E.isXRRenderTarget===!0),Ae=Be(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ae,pe,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.RENDERBUFFER,z.__webglColorRenderbuffer[ae])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),te(z.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),Ne(s.TEXTURE_CUBE_MAP,x);for(let ae=0;ae<6;ae++)if(x.mipmaps&&x.mipmaps.length>0)for(let de=0;de<x.mipmaps.length;de++)ue(z.__webglFramebuffer[ae][de],E,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,de);else ue(z.__webglFramebuffer[ae],E,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);p(x)&&d(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let ae=0,de=K.length;ae<de;ae++){let Xe=K[ae],ee=n.get(Xe);t.bindTexture(s.TEXTURE_2D,ee.__webglTexture),Ne(s.TEXTURE_2D,Xe),ue(z.__webglFramebuffer,E,Xe,s.COLOR_ATTACHMENT0+ae,s.TEXTURE_2D,0),p(Xe)&&d(s.TEXTURE_2D)}t.unbindTexture()}else{let ae=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ae=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ae,Z.__webglTexture),Ne(ae,x),x.mipmaps&&x.mipmaps.length>0)for(let de=0;de<x.mipmaps.length;de++)ue(z.__webglFramebuffer[de],E,x,s.COLOR_ATTACHMENT0,ae,de);else ue(z.__webglFramebuffer,E,x,s.COLOR_ATTACHMENT0,ae,0);p(x)&&d(ae),t.unbindTexture()}E.depthBuffer&&be(E)}function Ve(E){let x=E.textures;for(let z=0,Z=x.length;z<Z;z++){let K=x[z];if(p(K)){let q=S(E),ye=n.get(K).__webglTexture;t.bindTexture(q,ye),d(q),t.unbindTexture()}}}let ct=[],P=[];function Pt(E){if(E.samples>0){if(He(E)===!1){let x=E.textures,z=E.width,Z=E.height,K=s.COLOR_BUFFER_BIT,q=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=n.get(E),ae=x.length>1;if(ae)for(let de=0;de<x.length;de++)t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let de=0;de<x.length;de++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=s.STENCIL_BUFFER_BIT)),ae){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ye.__webglColorRenderbuffer[de]);let Xe=n.get(x[de]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Xe,0)}s.blitFramebuffer(0,0,z,Z,0,0,z,Z,K,s.NEAREST),l===!0&&(ct.length=0,P.length=0,ct.push(s.COLOR_ATTACHMENT0+de),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ct.push(q),P.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,P)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ct))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ae)for(let de=0;de<x.length;de++){t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,ye.__webglColorRenderbuffer[de]);let Xe=n.get(x[de]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.TEXTURE_2D,Xe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let x=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function Be(E){return Math.min(i.maxSamples,E.samples)}function He(E){let x=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function we(E){let x=a.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function ot(E,x){let z=E.colorSpace,Z=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==ui&&z!==dn&&(Ye.getTransfer(z)===et?(Z!==$t||K!==Mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),x}function Se(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=Y,this.setTexture2DArray=G,this.setTexture3D=$,this.setTextureCube=V,this.rebindTextures=Fe,this.setupRenderTarget=at,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=He}function N0(s,e){function t(n,i=dn){let r,a=Ye.getTransfer(i);if(n===Mn)return s.UNSIGNED_BYTE;if(n===va)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ya)return s.UNSIGNED_SHORT_5_5_5_1;if(n===hl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ll)return s.BYTE;if(n===cl)return s.SHORT;if(n===Ki)return s.UNSIGNED_SHORT;if(n===xa)return s.INT;if(n===Zn)return s.UNSIGNED_INT;if(n===sn)return s.FLOAT;if(n===Qi)return s.HALF_FLOAT;if(n===ul)return s.ALPHA;if(n===fl)return s.RGB;if(n===$t)return s.RGBA;if(n===dl)return s.LUMINANCE;if(n===pl)return s.LUMINANCE_ALPHA;if(n===ai)return s.DEPTH_COMPONENT;if(n===hi)return s.DEPTH_STENCIL;if(n===Ma)return s.RED;if(n===ba)return s.RED_INTEGER;if(n===ml)return s.RG;if(n===Sa)return s.RG_INTEGER;if(n===wa)return s.RGBA_INTEGER;if(n===Js||n===$s||n===js||n===Ks)if(a===et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Js)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Js)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ks)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ea||n===Ta||n===Aa||n===Ra)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ta)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ca||n===Ia||n===Pa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ca||n===Ia)return a===et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pa)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ka||n===La||n===Da||n===Ua||n===Na||n===Fa||n===za||n===Oa||n===Ba||n===Ha||n===Va||n===Ga||n===Wa||n===Xa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ka)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===La)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Da)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ua)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Na)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fa)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===za)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oa)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ba)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ha)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Va)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ga)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wa)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xa)return a===et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qs||n===qa||n===Ya)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Qs)return a===et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ya)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gl||n===Za||n===Ja||n===$a)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qs)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Za)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$a)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var F0={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),d=this._getHandJoint(c,_);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(F0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},z0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O0=`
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

}`,Fl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Rt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Vt({vertexShader:z0,fragmentShader:O0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new Jt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zl=class extends Ln{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,m=null,g=null,_=new Fl,p=t.getContextAttributes(),d=null,S=null,M=[],v=[],R=new Pe,A=null,T=new Ut;T.viewport=new nt;let I=new Ut;I.viewport=new nt;let w=[T,I],y=new sa,C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let j=M[W];return j===void 0&&(j=new tr,M[W]=j),j.getTargetRaySpace()},this.getControllerGrip=function(W){let j=M[W];return j===void 0&&(j=new tr,M[W]=j),j.getGripSpace()},this.getHand=function(W){let j=M[W];return j===void 0&&(j=new tr,M[W]=j),j.getHandSpace()};function U(W){let j=v.indexOf(W.inputSource);if(j===-1)return;let ue=M[j];ue!==void 0&&(ue.update(W.inputSource,W.frame,c||a),ue.dispatchEvent({type:W.type,data:W.inputSource}))}function B(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",Y);for(let W=0;W<M.length;W++){let j=v[W];j!==null&&(v[W]=null,M[W].disconnect(j))}C=null,L=null,_.reset(),e.setRenderTarget(d),m=null,f=null,u=null,i=null,S=null,xe.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(d=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",B),i.addEventListener("inputsourceschange",Y),p.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(R),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let ue=null,te=null,ve=null;p.depth&&(ve=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=p.stencil?hi:ai,te=p.stencil?gi:Zn);let be={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(be),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new xn(f.textureWidth,f.textureHeight,{format:$t,type:Mn,depthTexture:new Bs(f.textureWidth,f.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{let ue={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,t,ue),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new xn(m.framebufferWidth,m.framebufferHeight,{format:$t,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),xe.setContext(i),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Y(W){for(let j=0;j<W.removed.length;j++){let ue=W.removed[j],te=v.indexOf(ue);te>=0&&(v[te]=null,M[te].disconnect(ue))}for(let j=0;j<W.added.length;j++){let ue=W.added[j],te=v.indexOf(ue);if(te===-1){for(let be=0;be<M.length;be++)if(be>=v.length){v.push(ue),te=be;break}else if(v[be]===null){v[be]=ue,te=be;break}if(te===-1)break}let ve=M[te];ve&&ve.connect(ue)}}let G=new k,$=new k;function V(W,j,ue){G.setFromMatrixPosition(j.matrixWorld),$.setFromMatrixPosition(ue.matrixWorld);let te=G.distanceTo($),ve=j.projectionMatrix.elements,be=ue.projectionMatrix.elements,Fe=ve[14]/(ve[10]-1),at=ve[14]/(ve[10]+1),Ve=(ve[9]+1)/ve[5],ct=(ve[9]-1)/ve[5],P=(ve[8]-1)/ve[0],Pt=(be[8]+1)/be[0],Be=Fe*P,He=Fe*Pt,we=te/(-P+Pt),ot=we*-P;if(j.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ot),W.translateZ(we),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),ve[10]===-1)W.projectionMatrix.copy(j.projectionMatrix),W.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Se=Fe+we,E=at+we,x=Be-ot,z=He+(te-ot),Z=Ve*at/E*Se,K=ct*at/E*Se;W.projectionMatrix.makePerspective(x,z,Z,K,Se,E),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function ie(W,j){j===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(j.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let j=W.near,ue=W.far;_.texture!==null&&(_.depthNear>0&&(j=_.depthNear),_.depthFar>0&&(ue=_.depthFar)),y.near=I.near=T.near=j,y.far=I.far=T.far=ue,(C!==y.near||L!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,L=y.far),T.layers.mask=W.layers.mask|2,I.layers.mask=W.layers.mask|4,y.layers.mask=T.layers.mask|I.layers.mask;let te=W.parent,ve=y.cameras;ie(y,te);for(let be=0;be<ve.length;be++)ie(ve[be],te);ve.length===2?V(y,T,I):y.projectionMatrix.copy(T.projectionMatrix),he(W,y,te)};function he(W,j,ue){ue===null?W.matrix.copy(j.matrixWorld):(W.matrix.copy(ue.matrixWorld),W.matrix.invert(),W.matrix.multiply(j.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(j.projectionMatrix),W.projectionMatrixInverse.copy(j.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Hr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=W)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let Me=null;function Ne(W,j){if(h=j.getViewerPose(c||a),g=j,h!==null){let ue=h.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let te=!1;ue.length!==y.cameras.length&&(y.cameras.length=0,te=!0);for(let be=0;be<ue.length;be++){let Fe=ue[be],at=null;if(m!==null)at=m.getViewport(Fe);else{let ct=u.getViewSubImage(f,Fe);at=ct.viewport,be===0&&(e.setRenderTargetTextures(S,ct.colorTexture,f.ignoreDepthValues?void 0:ct.depthStencilTexture),e.setRenderTarget(S))}let Ve=w[be];Ve===void 0&&(Ve=new Ut,Ve.layers.enable(be),Ve.viewport=new nt,w[be]=Ve),Ve.matrix.fromArray(Fe.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Fe.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(at.x,at.y,at.width,at.height),be===0&&(y.matrix.copy(Ve.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),te===!0&&y.cameras.push(Ve)}let ve=i.enabledFeatures;if(ve&&ve.includes("depth-sensing")){let be=u.getDepthInformation(ue[0]);be&&be.isValid&&be.texture&&_.init(e,be,i.renderState)}}for(let ue=0;ue<M.length;ue++){let te=v[ue],ve=M[ue];te!==null&&ve!==void 0&&ve.update(te,j,c||a)}Me&&Me(W,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let xe=new ru;xe.setAnimationLoop(Ne),this.setAnimationLoop=function(W){Me=W},this.dispose=function(){}}},yi=new Yt,B0=new ze;function H0(s,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Ml(s)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function i(p,d,S,M,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),u(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,v)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),_(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?l(p,d,S,M):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===It&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===It&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let S=e.get(d),M=S.envMap,v=S.envMapRotation;M&&(p.envMap.value=M,yi.copy(v),yi.x*=-1,yi.y*=-1,yi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),p.envMapRotation.value.setFromMatrix4(B0.makeRotationFromEuler(yi)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,S,M){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*S,p.scale.value=M*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,S){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===It&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function _(p,d){let S=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function V0(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){let v=M.program;n.uniformBlockBinding(S,v)}function c(S,M){let v=i[S.id];v===void 0&&(g(S),v=h(S),i[S.id]=v,S.addEventListener("dispose",p));let R=M.program;n.updateUBOMapping(S,R);let A=e.render.frame;r[S.id]!==A&&(f(S),r[S.id]=A)}function h(S){let M=u();S.__bindingPointIndex=M;let v=s.createBuffer(),R=S.__size,A=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,R,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,v),v}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let M=i[S.id],v=S.uniforms,R=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let A=0,T=v.length;A<T;A++){let I=Array.isArray(v[A])?v[A]:[v[A]];for(let w=0,y=I.length;w<y;w++){let C=I[w];if(m(C,A,w,R)===!0){let L=C.__offset,U=Array.isArray(C.value)?C.value:[C.value],B=0;for(let Y=0;Y<U.length;Y++){let G=U[Y],$=_(G);typeof G=="number"||typeof G=="boolean"?(C.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,L+B,C.__data)):G.isMatrix3?(C.__data[0]=G.elements[0],C.__data[1]=G.elements[1],C.__data[2]=G.elements[2],C.__data[3]=0,C.__data[4]=G.elements[3],C.__data[5]=G.elements[4],C.__data[6]=G.elements[5],C.__data[7]=0,C.__data[8]=G.elements[6],C.__data[9]=G.elements[7],C.__data[10]=G.elements[8],C.__data[11]=0):(G.toArray(C.__data,B),B+=$.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(S,M,v,R){let A=S.value,T=M+"_"+v;if(R[T]===void 0)return typeof A=="number"||typeof A=="boolean"?R[T]=A:R[T]=A.clone(),!0;{let I=R[T];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return R[T]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function g(S){let M=S.uniforms,v=0,R=16;for(let T=0,I=M.length;T<I;T++){let w=Array.isArray(M[T])?M[T]:[M[T]];for(let y=0,C=w.length;y<C;y++){let L=w[y],U=Array.isArray(L.value)?L.value:[L.value];for(let B=0,Y=U.length;B<Y;B++){let G=U[B],$=_(G),V=v%R,ie=V%$.boundary,he=V+ie;v+=ie,he!==0&&R-he<$.storage&&(v+=R-he),L.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=$.storage}}}let A=v%R;return A>0&&(v+=R-A),S.__size=v,S.__cache={},this}function _(S){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function p(S){let M=S.target;M.removeEventListener("dispose",p);let v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function d(){for(let S in i)s.deleteBuffer(i[S]);a=[],i={},r={}}return{bind:l,update:c,dispose:d}}var to=class{constructor(e={}){let{canvas:t=Rh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=new Uint32Array(4),_=new Int32Array(4),p=null,d=null,S=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=yt,this.toneMapping=Nn,this.toneMappingExposure=1;let v=this,R=!1,A=0,T=0,I=null,w=-1,y=null,C=new nt,L=new nt,U=null,B=new _e(0),Y=0,G=t.width,$=t.height,V=1,ie=null,he=null,Me=new nt(0,0,G,$),Ne=new nt(0,0,G,$),xe=!1,W=new Yi,j=!1,ue=!1;this.transmissionResolutionScale=1;let te=new ze,ve=new ze,be=new k,Fe=new nt,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function ct(){return I===null?V:1}let P=n;function Pt(b,N){return t.getContext(b,N)}try{let b={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ra}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",oe,!1),P===null){let N="webgl2";if(P=Pt(N,b),P===null)throw Pt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Be,He,we,ot,Se,E,x,z,Z,K,q,ye,ae,de,Xe,ee,pe,Ae,Re,me,We,De,st,D;function se(){Be=new rm(P),Be.init(),De=new N0(P,Be),He=new Qp(P,Be,e,De),we=new D0(P,Be),He.reverseDepthBuffer&&f&&we.buffers.depth.setReversed(!0),ot=new lm(P),Se=new M0,E=new U0(P,Be,we,Se,He,De,ot),x=new tm(v),z=new sm(v),Z=new mf(P),st=new jp(P,Z),K=new am(P,Z,ot,st),q=new hm(P,K,Z,ot),Re=new cm(P,He,E),ee=new em(Se),ye=new y0(v,x,z,Be,He,st,ee),ae=new H0(v,Se),de=new S0,Xe=new C0(Be),Ae=new $p(v,x,z,we,q,m,l),pe=new k0(v,q,He),D=new V0(P,ot,He,we),me=new Kp(P,Be,ot),We=new om(P,Be,ot),ot.programs=ye.programs,v.capabilities=He,v.extensions=Be,v.properties=Se,v.renderLists=de,v.shadowMap=pe,v.state=we,v.info=ot}se();let X=new zl(v,P);this.xr=X,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let b=Be.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Be.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(b){b!==void 0&&(V=b,this.setSize(G,$,!1))},this.getSize=function(b){return b.set(G,$)},this.setSize=function(b,N,O=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=b,$=N,t.width=Math.floor(b*V),t.height=Math.floor(N*V),O===!0&&(t.style.width=b+"px",t.style.height=N+"px"),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(G*V,$*V).floor()},this.setDrawingBufferSize=function(b,N,O){G=b,$=N,V=O,t.width=Math.floor(b*O),t.height=Math.floor(N*O),this.setViewport(0,0,b,N)},this.getCurrentViewport=function(b){return b.copy(C)},this.getViewport=function(b){return b.copy(Me)},this.setViewport=function(b,N,O,H){b.isVector4?Me.set(b.x,b.y,b.z,b.w):Me.set(b,N,O,H),we.viewport(C.copy(Me).multiplyScalar(V).round())},this.getScissor=function(b){return b.copy(Ne)},this.setScissor=function(b,N,O,H){b.isVector4?Ne.set(b.x,b.y,b.z,b.w):Ne.set(b,N,O,H),we.scissor(L.copy(Ne).multiplyScalar(V).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(b){we.setScissorTest(xe=b)},this.setOpaqueSort=function(b){ie=b},this.setTransparentSort=function(b){he=b},this.getClearColor=function(b){return b.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor.apply(Ae,arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha.apply(Ae,arguments)},this.clear=function(b=!0,N=!0,O=!0){let H=0;if(b){let F=!1;if(I!==null){let Q=I.texture.format;F=Q===wa||Q===Sa||Q===ba}if(F){let Q=I.texture.type,re=Q===Mn||Q===Zn||Q===Ki||Q===gi||Q===va||Q===ya,fe=Ae.getClearColor(),ge=Ae.getClearAlpha(),Ce=fe.r,Ie=fe.g,Ee=fe.b;re?(g[0]=Ce,g[1]=Ie,g[2]=Ee,g[3]=ge,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=Ce,_[1]=Ie,_[2]=Ee,_[3]=ge,P.clearBufferiv(P.COLOR,0,_))}else H|=P.COLOR_BUFFER_BIT}N&&(H|=P.DEPTH_BUFFER_BIT),O&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),Ae.dispose(),de.dispose(),Xe.dispose(),Se.dispose(),x.dispose(),z.dispose(),q.dispose(),st.dispose(),D.dispose(),ye.dispose(),X.dispose(),X.removeEventListener("sessionstart",sc),X.removeEventListener("sessionend",rc),Qn.stop()};function J(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let b=ot.autoReset,N=pe.enabled,O=pe.autoUpdate,H=pe.needsUpdate,F=pe.type;se(),ot.autoReset=b,pe.enabled=N,pe.autoUpdate=O,pe.needsUpdate=H,pe.type=F}function oe(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Le(b){let N=b.target;N.removeEventListener("dispose",Le),dt(N)}function dt(b){kt(b),Se.remove(b)}function kt(b){let N=Se.get(b).programs;N!==void 0&&(N.forEach(function(O){ye.releaseProgram(O)}),b.isShaderMaterial&&ye.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,O,H,F,Q){N===null&&(N=at);let re=F.isMesh&&F.matrixWorld.determinant()<0,fe=Iu(b,N,O,H,F);we.setMaterial(H,re);let ge=O.index,Ce=1;if(H.wireframe===!0){if(ge=K.getWireframeAttribute(O),ge===void 0)return;Ce=2}let Ie=O.drawRange,Ee=O.attributes.position,qe=Ie.start*Ce,je=(Ie.start+Ie.count)*Ce;Q!==null&&(qe=Math.max(qe,Q.start*Ce),je=Math.min(je,(Q.start+Q.count)*Ce)),ge!==null?(qe=Math.max(qe,0),je=Math.min(je,ge.count)):Ee!=null&&(qe=Math.max(qe,0),je=Math.min(je,Ee.count));let xt=je-qe;if(xt<0||xt===1/0)return;st.setup(F,H,fe,O,ge);let pt,Ze=me;if(ge!==null&&(pt=Z.get(ge),Ze=We,Ze.setIndex(pt)),F.isMesh)H.wireframe===!0?(we.setLineWidth(H.wireframeLinewidth*ct()),Ze.setMode(P.LINES)):Ze.setMode(P.TRIANGLES);else if(F.isLine){let Te=H.linewidth;Te===void 0&&(Te=1),we.setLineWidth(Te*ct()),F.isLineSegments?Ze.setMode(P.LINES):F.isLineLoop?Ze.setMode(P.LINE_LOOP):Ze.setMode(P.LINE_STRIP)}else F.isPoints?Ze.setMode(P.POINTS):F.isSprite&&Ze.setMode(P.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Ze.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))Ze.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Te=F._multiDrawStarts,At=F._multiDrawCounts,Ke=F._multiDrawCount,on=ge?Z.get(ge).bytesPerElement:1,wi=Se.get(H).currentProgram.getUniforms();for(let Gt=0;Gt<Ke;Gt++)wi.setValue(P,"_gl_DrawID",Gt),Ze.render(Te[Gt]/on,At[Gt])}else if(F.isInstancedMesh)Ze.renderInstances(qe,xt,F.count);else if(O.isInstancedBufferGeometry){let Te=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,At=Math.min(O.instanceCount,Te);Ze.renderInstances(qe,xt,At)}else Ze.render(qe,xt)};function Qe(b,N,O){b.transparent===!0&&b.side===bt&&b.forceSinglePass===!1?(b.side=It,b.needsUpdate=!0,cr(b,N,O),b.side=kn,b.needsUpdate=!0,cr(b,N,O),b.side=bt):cr(b,N,O)}this.compile=function(b,N,O=null){O===null&&(O=b),d=Xe.get(O),d.init(N),M.push(d),O.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),b!==O&&b.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),d.setupLights();let H=new Set;return b.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let Q=F.material;if(Q)if(Array.isArray(Q))for(let re=0;re<Q.length;re++){let fe=Q[re];Qe(fe,O,F),H.add(fe)}else Qe(Q,O,F),H.add(Q)}),M.pop(),d=null,H},this.compileAsync=function(b,N,O=null){let H=this.compile(b,N,O);return new Promise(F=>{function Q(){if(H.forEach(function(re){Se.get(re).currentProgram.isReady()&&H.delete(re)}),H.size===0){F(b);return}setTimeout(Q,10)}Be.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let an=null;function Sn(b){an&&an(b)}function sc(){Qn.stop()}function rc(){Qn.start()}let Qn=new ru;Qn.setAnimationLoop(Sn),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(b){an=b,X.setAnimationLoop(b),b===null?Qn.stop():Qn.start()},X.addEventListener("sessionstart",sc),X.addEventListener("sessionend",rc),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(N),N=X.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,N,I),d=Xe.get(b,M.length),d.init(N),M.push(d),ve.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),W.setFromProjectionMatrix(ve),ue=this.localClippingEnabled,j=ee.init(this.clippingPlanes,ue),p=de.get(b,S.length),p.init(),S.push(p),X.enabled===!0&&X.isPresenting===!0){let Q=v.xr.getDepthSensingMesh();Q!==null&&vo(Q,N,-1/0,v.sortObjects)}vo(b,N,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(ie,he),Ve=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Ve&&Ae.addToRenderList(p,b),this.info.render.frame++,j===!0&&ee.beginShadows();let O=d.state.shadowsArray;pe.render(O,b,N),j===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=p.opaque,F=p.transmissive;if(d.setupLights(),N.isArrayCamera){let Q=N.cameras;if(F.length>0)for(let re=0,fe=Q.length;re<fe;re++){let ge=Q[re];oc(H,F,b,ge)}Ve&&Ae.render(b);for(let re=0,fe=Q.length;re<fe;re++){let ge=Q[re];ac(p,b,ge,ge.viewport)}}else F.length>0&&oc(H,F,b,N),Ve&&Ae.render(b),ac(p,b,N);I!==null&&T===0&&(E.updateMultisampleRenderTarget(I),E.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(v,b,N),st.resetDefaultState(),w=-1,y=null,M.pop(),M.length>0?(d=M[M.length-1],j===!0&&ee.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,S.pop(),S.length>0?p=S[S.length-1]:p=null};function vo(b,N,O,H){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)O=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)d.pushLight(b),b.castShadow&&d.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||W.intersectsSprite(b)){H&&Fe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ve);let re=q.update(b),fe=b.material;fe.visible&&p.push(b,re,fe,O,Fe.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||W.intersectsObject(b))){let re=q.update(b),fe=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Fe.copy(b.boundingSphere.center)):(re.boundingSphere===null&&re.computeBoundingSphere(),Fe.copy(re.boundingSphere.center)),Fe.applyMatrix4(b.matrixWorld).applyMatrix4(ve)),Array.isArray(fe)){let ge=re.groups;for(let Ce=0,Ie=ge.length;Ce<Ie;Ce++){let Ee=ge[Ce],qe=fe[Ee.materialIndex];qe&&qe.visible&&p.push(b,re,qe,O,Fe.z,Ee)}}else fe.visible&&p.push(b,re,fe,O,Fe.z,null)}}let Q=b.children;for(let re=0,fe=Q.length;re<fe;re++)vo(Q[re],N,O,H)}function ac(b,N,O,H){let F=b.opaque,Q=b.transmissive,re=b.transparent;d.setupLightsView(O),j===!0&&ee.setGlobalState(v.clippingPlanes,O),H&&we.viewport(C.copy(H)),F.length>0&&lr(F,N,O),Q.length>0&&lr(Q,N,O),re.length>0&&lr(re,N,O),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function oc(b,N,O,H){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[H.id]===void 0&&(d.state.transmissionRenderTarget[H.id]=new xn(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?Qi:Mn,minFilter:Yn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));let Q=d.state.transmissionRenderTarget[H.id],re=H.viewport||C;Q.setSize(re.z*v.transmissionResolutionScale,re.w*v.transmissionResolutionScale);let fe=v.getRenderTarget();v.setRenderTarget(Q),v.getClearColor(B),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),Ve&&Ae.render(O);let ge=v.toneMapping;v.toneMapping=Nn;let Ce=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),d.setupLightsView(H),j===!0&&ee.setGlobalState(v.clippingPlanes,H),lr(b,O,H),E.updateMultisampleRenderTarget(Q),E.updateRenderTargetMipmap(Q),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let Ee=0,qe=N.length;Ee<qe;Ee++){let je=N[Ee],xt=je.object,pt=je.geometry,Ze=je.material,Te=je.group;if(Ze.side===bt&&xt.layers.test(H.layers)){let At=Ze.side;Ze.side=It,Ze.needsUpdate=!0,lc(xt,O,H,pt,Ze,Te),Ze.side=At,Ze.needsUpdate=!0,Ie=!0}}Ie===!0&&(E.updateMultisampleRenderTarget(Q),E.updateRenderTargetMipmap(Q))}v.setRenderTarget(fe),v.setClearColor(B,Y),Ce!==void 0&&(H.viewport=Ce),v.toneMapping=ge}function lr(b,N,O){let H=N.isScene===!0?N.overrideMaterial:null;for(let F=0,Q=b.length;F<Q;F++){let re=b[F],fe=re.object,ge=re.geometry,Ce=H===null?re.material:H,Ie=re.group;fe.layers.test(O.layers)&&lc(fe,N,O,ge,Ce,Ie)}}function lc(b,N,O,H,F,Q){b.onBeforeRender(v,N,O,H,F,Q),b.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(v,N,O,H,b,Q),F.transparent===!0&&F.side===bt&&F.forceSinglePass===!1?(F.side=It,F.needsUpdate=!0,v.renderBufferDirect(O,N,H,F,b,Q),F.side=kn,F.needsUpdate=!0,v.renderBufferDirect(O,N,H,F,b,Q),F.side=bt):v.renderBufferDirect(O,N,H,F,b,Q),b.onAfterRender(v,N,O,H,F,Q)}function cr(b,N,O){N.isScene!==!0&&(N=at);let H=Se.get(b),F=d.state.lights,Q=d.state.shadowsArray,re=F.state.version,fe=ye.getParameters(b,F.state,Q,N,O),ge=ye.getProgramCacheKey(fe),Ce=H.programs;H.environment=b.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(b.isMeshStandardMaterial?z:x).get(b.envMap||H.environment),H.envMapRotation=H.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Ce===void 0&&(b.addEventListener("dispose",Le),Ce=new Map,H.programs=Ce);let Ie=Ce.get(ge);if(Ie!==void 0){if(H.currentProgram===Ie&&H.lightsStateVersion===re)return hc(b,fe),Ie}else fe.uniforms=ye.getUniforms(b),b.onBeforeCompile(fe,v),Ie=ye.acquireProgram(fe,ge),Ce.set(ge,Ie),H.uniforms=fe.uniforms;let Ee=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ee.clippingPlanes=ee.uniform),hc(b,fe),H.needsLights=ku(b),H.lightsStateVersion=re,H.needsLights&&(Ee.ambientLightColor.value=F.state.ambient,Ee.lightProbe.value=F.state.probe,Ee.directionalLights.value=F.state.directional,Ee.directionalLightShadows.value=F.state.directionalShadow,Ee.spotLights.value=F.state.spot,Ee.spotLightShadows.value=F.state.spotShadow,Ee.rectAreaLights.value=F.state.rectArea,Ee.ltc_1.value=F.state.rectAreaLTC1,Ee.ltc_2.value=F.state.rectAreaLTC2,Ee.pointLights.value=F.state.point,Ee.pointLightShadows.value=F.state.pointShadow,Ee.hemisphereLights.value=F.state.hemi,Ee.directionalShadowMap.value=F.state.directionalShadowMap,Ee.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ee.spotShadowMap.value=F.state.spotShadowMap,Ee.spotLightMatrix.value=F.state.spotLightMatrix,Ee.spotLightMap.value=F.state.spotLightMap,Ee.pointShadowMap.value=F.state.pointShadowMap,Ee.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=Ie,H.uniformsList=null,Ie}function cc(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=ns.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function hc(b,N){let O=Se.get(b);O.outputColorSpace=N.outputColorSpace,O.batching=N.batching,O.batchingColor=N.batchingColor,O.instancing=N.instancing,O.instancingColor=N.instancingColor,O.instancingMorph=N.instancingMorph,O.skinning=N.skinning,O.morphTargets=N.morphTargets,O.morphNormals=N.morphNormals,O.morphColors=N.morphColors,O.morphTargetsCount=N.morphTargetsCount,O.numClippingPlanes=N.numClippingPlanes,O.numIntersection=N.numClipIntersection,O.vertexAlphas=N.vertexAlphas,O.vertexTangents=N.vertexTangents,O.toneMapping=N.toneMapping}function Iu(b,N,O,H,F){N.isScene!==!0&&(N=at),E.resetTextureUnits();let Q=N.fog,re=H.isMeshStandardMaterial?N.environment:null,fe=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ui,ge=(H.isMeshStandardMaterial?z:x).get(H.envMap||re),Ce=H.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Ie=!!O.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ee=!!O.morphAttributes.position,qe=!!O.morphAttributes.normal,je=!!O.morphAttributes.color,xt=Nn;H.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(xt=v.toneMapping);let pt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Ze=pt!==void 0?pt.length:0,Te=Se.get(H),At=d.state.lights;if(j===!0&&(ue===!0||b!==y)){let Ft=b===y&&H.id===w;ee.setState(H,b,Ft)}let Ke=!1;H.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==At.state.version||Te.outputColorSpace!==fe||F.isBatchedMesh&&Te.batching===!1||!F.isBatchedMesh&&Te.batching===!0||F.isBatchedMesh&&Te.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Te.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Te.instancing===!1||!F.isInstancedMesh&&Te.instancing===!0||F.isSkinnedMesh&&Te.skinning===!1||!F.isSkinnedMesh&&Te.skinning===!0||F.isInstancedMesh&&Te.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Te.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Te.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Te.instancingMorph===!1&&F.morphTexture!==null||Te.envMap!==ge||H.fog===!0&&Te.fog!==Q||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==ee.numPlanes||Te.numIntersection!==ee.numIntersection)||Te.vertexAlphas!==Ce||Te.vertexTangents!==Ie||Te.morphTargets!==Ee||Te.morphNormals!==qe||Te.morphColors!==je||Te.toneMapping!==xt||Te.morphTargetsCount!==Ze)&&(Ke=!0):(Ke=!0,Te.__version=H.version);let on=Te.currentProgram;Ke===!0&&(on=cr(H,N,F));let wi=!1,Gt=!1,us=!1,ht=on.getUniforms(),Kt=Te.uniforms;if(we.useProgram(on.program)&&(wi=!0,Gt=!0,us=!0),H.id!==w&&(w=H.id,Gt=!0),wi||y!==b){we.buffers.depth.getReversed()?(te.copy(b.projectionMatrix),Ih(te),Ph(te),ht.setValue(P,"projectionMatrix",te)):ht.setValue(P,"projectionMatrix",b.projectionMatrix),ht.setValue(P,"viewMatrix",b.matrixWorldInverse);let Ot=ht.map.cameraPosition;Ot!==void 0&&Ot.setValue(P,be.setFromMatrixPosition(b.matrixWorld)),He.logarithmicDepthBuffer&&ht.setValue(P,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ht.setValue(P,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,Gt=!0,us=!0)}if(F.isSkinnedMesh){ht.setOptional(P,F,"bindMatrix"),ht.setOptional(P,F,"bindMatrixInverse");let Ft=F.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),ht.setValue(P,"boneTexture",Ft.boneTexture,E))}F.isBatchedMesh&&(ht.setOptional(P,F,"batchingTexture"),ht.setValue(P,"batchingTexture",F._matricesTexture,E),ht.setOptional(P,F,"batchingIdTexture"),ht.setValue(P,"batchingIdTexture",F._indirectTexture,E),ht.setOptional(P,F,"batchingColorTexture"),F._colorsTexture!==null&&ht.setValue(P,"batchingColorTexture",F._colorsTexture,E));let Qt=O.morphAttributes;if((Qt.position!==void 0||Qt.normal!==void 0||Qt.color!==void 0)&&Re.update(F,O,on),(Gt||Te.receiveShadow!==F.receiveShadow)&&(Te.receiveShadow=F.receiveShadow,ht.setValue(P,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Kt.envMap.value=ge,Kt.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(Kt.envMapIntensity.value=N.environmentIntensity),Gt&&(ht.setValue(P,"toneMappingExposure",v.toneMappingExposure),Te.needsLights&&Pu(Kt,us),Q&&H.fog===!0&&ae.refreshFogUniforms(Kt,Q),ae.refreshMaterialUniforms(Kt,H,V,$,d.state.transmissionRenderTarget[b.id]),ns.upload(P,cc(Te),Kt,E)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ns.upload(P,cc(Te),Kt,E),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ht.setValue(P,"center",F.center),ht.setValue(P,"modelViewMatrix",F.modelViewMatrix),ht.setValue(P,"normalMatrix",F.normalMatrix),ht.setValue(P,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let Ft=H.uniformsGroups;for(let Ot=0,yo=Ft.length;Ot<yo;Ot++){let ei=Ft[Ot];D.update(ei,on),D.bind(ei,on)}}return on}function Pu(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function ku(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,N,O){Se.get(b.texture).__webglTexture=N,Se.get(b.depthTexture).__webglTexture=O;let H=Se.get(b);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=O===void 0,H.__autoAllocateDepthBuffer||Be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,N){let O=Se.get(b);O.__webglFramebuffer=N,O.__useDefaultFramebuffer=N===void 0};let Lu=P.createFramebuffer();this.setRenderTarget=function(b,N=0,O=0){I=b,A=N,T=O;let H=!0,F=null,Q=!1,re=!1;if(b){let ge=Se.get(b);if(ge.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(P.FRAMEBUFFER,null),H=!1;else if(ge.__webglFramebuffer===void 0)E.setupRenderTarget(b);else if(ge.__hasExternalTextures)E.rebindTextures(b,Se.get(b.texture).__webglTexture,Se.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ee=b.depthTexture;if(ge.__boundDepthTexture!==Ee){if(Ee!==null&&Se.has(Ee)&&(b.width!==Ee.image.width||b.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(b)}}let Ce=b.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(re=!0);let Ie=Se.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ie[N])?F=Ie[N][O]:F=Ie[N],Q=!0):b.samples>0&&E.useMultisampledRTT(b)===!1?F=Se.get(b).__webglMultisampledFramebuffer:Array.isArray(Ie)?F=Ie[O]:F=Ie,C.copy(b.viewport),L.copy(b.scissor),U=b.scissorTest}else C.copy(Me).multiplyScalar(V).floor(),L.copy(Ne).multiplyScalar(V).floor(),U=xe;if(O!==0&&(F=Lu),we.bindFramebuffer(P.FRAMEBUFFER,F)&&H&&we.drawBuffers(b,F),we.viewport(C),we.scissor(L),we.setScissorTest(U),Q){let ge=Se.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,ge.__webglTexture,O)}else if(re){let ge=Se.get(b.texture),Ce=N;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,ge.__webglTexture,O,Ce)}else if(b!==null&&O!==0){let ge=Se.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ge.__webglTexture,O)}w=-1},this.readRenderTargetPixels=function(b,N,O,H,F,Q,re){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=Se.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&re!==void 0&&(fe=fe[re]),fe){we.bindFramebuffer(P.FRAMEBUFFER,fe);try{let ge=b.texture,Ce=ge.format,Ie=ge.type;if(!He.textureFormatReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!He.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-H&&O>=0&&O<=b.height-F&&P.readPixels(N,O,H,F,De.convert(Ce),De.convert(Ie),Q)}finally{let ge=I!==null?Se.get(I).__webglFramebuffer:null;we.bindFramebuffer(P.FRAMEBUFFER,ge)}}},this.readRenderTargetPixelsAsync=async function(b,N,O,H,F,Q,re){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=Se.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&re!==void 0&&(fe=fe[re]),fe){let ge=b.texture,Ce=ge.format,Ie=ge.type;if(!He.textureFormatReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!He.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=b.width-H&&O>=0&&O<=b.height-F){we.bindFramebuffer(P.FRAMEBUFFER,fe);let Ee=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ee),P.bufferData(P.PIXEL_PACK_BUFFER,Q.byteLength,P.STREAM_READ),P.readPixels(N,O,H,F,De.convert(Ce),De.convert(Ie),0);let qe=I!==null?Se.get(I).__webglFramebuffer:null;we.bindFramebuffer(P.FRAMEBUFFER,qe);let je=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Ch(P,je,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ee),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Q),P.deleteBuffer(Ee),P.deleteSync(je),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,N=null,O=0){b.isTexture!==!0&&(_i("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,b=arguments[1]);let H=Math.pow(2,-O),F=Math.floor(b.image.width*H),Q=Math.floor(b.image.height*H),re=N!==null?N.x:0,fe=N!==null?N.y:0;E.setTexture2D(b,0),P.copyTexSubImage2D(P.TEXTURE_2D,O,0,0,re,fe,F,Q),we.unbindTexture()};let Du=P.createFramebuffer(),Uu=P.createFramebuffer();this.copyTextureToTexture=function(b,N,O=null,H=null,F=0,Q=null){b.isTexture!==!0&&(_i("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,b=arguments[1],N=arguments[2],Q=arguments[3]||0,O=null),Q===null&&(F!==0?(_i("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=F,F=0):Q=0);let re,fe,ge,Ce,Ie,Ee,qe,je,xt,pt=b.isCompressedTexture?b.mipmaps[Q]:b.image;if(O!==null)re=O.max.x-O.min.x,fe=O.max.y-O.min.y,ge=O.isBox3?O.max.z-O.min.z:1,Ce=O.min.x,Ie=O.min.y,Ee=O.isBox3?O.min.z:0;else{let Qt=Math.pow(2,-F);re=Math.floor(pt.width*Qt),fe=Math.floor(pt.height*Qt),b.isDataArrayTexture?ge=pt.depth:b.isData3DTexture?ge=Math.floor(pt.depth*Qt):ge=1,Ce=0,Ie=0,Ee=0}H!==null?(qe=H.x,je=H.y,xt=H.z):(qe=0,je=0,xt=0);let Ze=De.convert(N.format),Te=De.convert(N.type),At;N.isData3DTexture?(E.setTexture3D(N,0),At=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(E.setTexture2DArray(N,0),At=P.TEXTURE_2D_ARRAY):(E.setTexture2D(N,0),At=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);let Ke=P.getParameter(P.UNPACK_ROW_LENGTH),on=P.getParameter(P.UNPACK_IMAGE_HEIGHT),wi=P.getParameter(P.UNPACK_SKIP_PIXELS),Gt=P.getParameter(P.UNPACK_SKIP_ROWS),us=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,pt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,pt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ce),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ie),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ee);let ht=b.isDataArrayTexture||b.isData3DTexture,Kt=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){let Qt=Se.get(b),Ft=Se.get(N),Ot=Se.get(Qt.__renderTarget),yo=Se.get(Ft.__renderTarget);we.bindFramebuffer(P.READ_FRAMEBUFFER,Ot.__webglFramebuffer),we.bindFramebuffer(P.DRAW_FRAMEBUFFER,yo.__webglFramebuffer);for(let ei=0;ei<ge;ei++)ht&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Se.get(b).__webglTexture,F,Ee+ei),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Se.get(N).__webglTexture,Q,xt+ei)),P.blitFramebuffer(Ce,Ie,re,fe,qe,je,re,fe,P.DEPTH_BUFFER_BIT,P.NEAREST);we.bindFramebuffer(P.READ_FRAMEBUFFER,null),we.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(F!==0||b.isRenderTargetTexture||Se.has(b)){let Qt=Se.get(b),Ft=Se.get(N);we.bindFramebuffer(P.READ_FRAMEBUFFER,Du),we.bindFramebuffer(P.DRAW_FRAMEBUFFER,Uu);for(let Ot=0;Ot<ge;Ot++)ht?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Qt.__webglTexture,F,Ee+Ot):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Qt.__webglTexture,F),Kt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ft.__webglTexture,Q,xt+Ot):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ft.__webglTexture,Q),F!==0?P.blitFramebuffer(Ce,Ie,re,fe,qe,je,re,fe,P.COLOR_BUFFER_BIT,P.NEAREST):Kt?P.copyTexSubImage3D(At,Q,qe,je,xt+Ot,Ce,Ie,re,fe):P.copyTexSubImage2D(At,Q,qe,je,Ce,Ie,re,fe);we.bindFramebuffer(P.READ_FRAMEBUFFER,null),we.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Kt?b.isDataTexture||b.isData3DTexture?P.texSubImage3D(At,Q,qe,je,xt,re,fe,ge,Ze,Te,pt.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(At,Q,qe,je,xt,re,fe,ge,Ze,pt.data):P.texSubImage3D(At,Q,qe,je,xt,re,fe,ge,Ze,Te,pt):b.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Q,qe,je,re,fe,Ze,Te,pt.data):b.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Q,qe,je,pt.width,pt.height,Ze,pt.data):P.texSubImage2D(P.TEXTURE_2D,Q,qe,je,re,fe,Ze,Te,pt);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ke),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,on),P.pixelStorei(P.UNPACK_SKIP_PIXELS,wi),P.pixelStorei(P.UNPACK_SKIP_ROWS,Gt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,us),Q===0&&N.generateMipmaps&&P.generateMipmap(At),we.unbindTexture()},this.copyTextureToTexture3D=function(b,N,O=null,H=null,F=0){return b.isTexture!==!0&&(_i("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,H=arguments[1]||null,b=arguments[2],N=arguments[3],F=arguments[4]||0),_i('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,N,O,H,F)},this.initRenderTarget=function(b){Se.get(b).__webglFramebuffer===void 0&&E.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?E.setTextureCube(b,0):b.isData3DTexture?E.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?E.setTexture2DArray(b,0):E.setTexture2D(b,0),we.unbindTexture()},this.resetState=function(){A=0,T=0,I=null,we.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}};function hu(s){let e=atob(s),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}async function G0(s,e){let t=new Blob([hu(s)],{type:"image/webp"}),n;try{n=await createImageBitmap(t,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{n=await new Promise((r,a)=>{let o=new Image;o.onload=()=>r(o),o.onerror=a,o.src="data:image/webp;base64,"+s})}let i=new Rt(n);return i.flipY=!(typeof ImageBitmap<"u"&&n instanceof ImageBitmap),i.colorSpace=e?yt:dn,i.anisotropy=4,i.needsUpdate=!0,i}async function uu(s){let e=new Blob([hu(s.bin)]).stream().pipeThrough(new DecompressionStream("deflate-raw")),t=await new Response(e).arrayBuffer(),n=s.model,i=(o,[l,c])=>new o(t,l,c),r={};for(let[o,l]of Object.entries(n.meshes)){let c=i(Uint16Array,l.position),h=new Float32Array(c.length);for(let g=0;g<c.length;g++)h[g]=l.lo[g%3]+c[g]/65535*(l.hi[g%3]-l.lo[g%3]);let u=i(Uint16Array,l.uv),f=i(Uint16Array,l.weld),m=r[o]={count:l.count,position:h,weld:f,welds:f.reduce((g,_)=>Math.max(g,_),0)+1,lods:l.lods,ranges:l.ranges,morphs:{},index:new rt(i(Uint16Array,l.index),1),uv:new rt(u,2,!0),skinIndex:new rt(i(Uint8Array,l.joints),4),skinWeight:new rt(i(Uint8Array,l.weights),4,!0)};for(let g of["limb","part"])l[g]&&(m[g]=new rt(Float32Array.from(i(Uint8Array,l[g]),_=>_/50-1),1));for(let[g,_]of Object.entries(l.morphs))m.morphs[g]={scale:_.scale,index:i(Uint16Array,_.index),delta:i(Int8Array,_.delta)}}let a={};return await Promise.all(Object.entries(s.textures).map(async([o,l])=>{a[o]=await G0(l,o.startsWith("skin"))})),{meshes:r,textures:a,trims:n.trims,bones:n.bones,parents:n.parents,joints:n.joints.map(o=>new k(...o)),tips:Object.fromEntries(Object.entries(n.tips).map(([o,l])=>[o,new k(...l)]))}}var le={pelvis:0,spine1:1,spine2:2,spine3:3,neck:4,head:5,clavL:6,armL:7,foreL:8,handL:9,clavR:10,armR:11,foreR:12,handR:13,thighL:14,calfL:15,footL:16,toeL:17,thighR:18,calfR:19,footR:20,toeR:21},W0=new k(0,-1,0),Vl=`
float mshash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float msnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mshash(i),mshash(i+vec2(1,0)),f.x),mix(mshash(i+vec2(0,1)),mshash(i+vec2(1,1)),f.x),f.y);}
`;function fu(s){let e=s.joints,t=s.bones.map(()=>new Ht),n=(i,r)=>t[i].setFromUnitVectors(r.clone().sub(e[i]).normalize(),W0);return n(le.armL,e[le.foreL]),n(le.foreL,e[le.handL]),n(le.handL,s.tips.hand_l),n(le.armR,e[le.foreR]),n(le.foreR,e[le.handR]),n(le.handR,s.tips.hand_r),n(le.thighL,e[le.calfL]),n(le.calfL,e[le.footL]),n(le.thighR,e[le.calfR]),n(le.calfR,e[le.footR]),t}function X0(s,e,t){let n=s.position.slice();for(let[f,m]of Object.entries(e)){let g=s.morphs[f];if(!g||!m)continue;let _=g.scale*m;for(let p=0,d=g.index.length;p<d;p++){let S=g.index[p]*3;n[S]+=g.delta[p*3]*_,n[S+1]+=g.delta[p*3+1]*_,n[S+2]+=g.delta[p*3+2]*_}}t?.(n);let i=new Float32Array(s.welds*3),r=s.index.array,a=s.weld,[o,l]=s.lods[0];for(let f=o;f<o+l;f+=3){let m=r[f]*3,g=r[f+1]*3,_=r[f+2]*3,p=n[g]-n[m],d=n[g+1]-n[m+1],S=n[g+2]-n[m+2],M=n[_]-n[m],v=n[_+1]-n[m+1],R=n[_+2]-n[m+2],A=d*R-S*v,T=S*M-p*R,I=p*v-d*M;for(let w of[a[r[f]],a[r[f+1]],a[r[f+2]]])i[w*3]+=A,i[w*3+1]+=T,i[w*3+2]+=I}let c=new Int8Array(s.count*4);for(let f=0;f<s.count;f++){let m=a[f]*3,g=127/(Math.hypot(i[m],i[m+1],i[m+2])||1);c[f*4]=i[m]*g,c[f*4+1]=i[m+1]*g,c[f*4+2]=i[m+2]*g}let h=new _t;h.setAttribute("position",new rt(n,3));let u=new Wi(c,4);return h.setAttribute("normal",new fi(u,3,0,!0)),h.setAttribute("uv",s.uv),h.setAttribute("skinIndex",s.skinIndex),h.setAttribute("skinWeight",s.skinWeight),s.limb&&h.setAttribute("limb",s.limb),s.part&&h.setAttribute("part",s.part),h.setIndex(s.index),h.boundingSphere=new qt(new k(0,1,0),2.2),h}function q0(s,e,t){let n=new Ct({map:s.textures[e.dark?"skin_dark":"skin_light"],roughness:.58,metalness:0}),i=n.userData.uniforms={uMasks:{value:s.textures.masks},uTint:{value:new _e(...e.tint)},uHair:{value:new _e(e.hairColor)},uBuzz:{value:e.buzz},uBeard:{value:e.beard},uEye:{value:e.eye},uSleeve:{value:t.sleeve?1:0},uSleeveColor:{value:new _e(t.main)},uGlove:{value:t.gloves?1:0},uGloveColor:{value:new _e(t.gloves||"#fff")}};return n.onBeforeCompile=r=>{Object.assign(r.uniforms,i),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute float limb;varying float vLimb;uniform float uEye,uSleeve,uGlove;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vLimb=limb;if(limb<-.5)vMapUv.x+=uEye*.12;`).replace("#include <begin_vertex>",`#include <begin_vertex>
if(limb>.01)transformed+=normal*(uSleeve*.016*(1.-smoothstep(1.98,2.06,limb))+uGlove*.013*smoothstep(1.92,2.,limb));`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vLimb;uniform sampler2D uMasks;uniform vec3 uTint,uHair,uSleeveColor,uGloveColor;uniform float uBuzz,uBeard,uSleeve,uGlove;float msGloss=0.;`+Vl).replace("#include <map_fragment>",`#include <map_fragment>
        if(vLimb<-.5){msGloss=1.;}
        else{
          vec3 k=vMapUv.x<.5?texture2D(uMasks,vec2(vMapUv.x*2.,vMapUv.y)).rgb:vec3(0.);float n=msnoise(vMapUv*vec2(700.,520.))*.6+msnoise(vMapUv*vec2(260.,190.))*.4;
          diffuseColor.rgb*=uTint;
          diffuseColor.rgb=mix(diffuseColor.rgb,uHair*(.35+.5*n),clamp(k.r*uBuzz*(.72+.5*n),0.,.96));
          diffuseColor.rgb=mix(diffuseColor.rgb,uHair*(.3+.55*n),clamp(k.g*uBeard*(.55+.8*n),0.,.95));
          diffuseColor.rgb=mix(diffuseColor.rgb,uHair*.42,clamp(k.b*2.1,0.,.93));
          if(vLimb>.01){
            float sl=uSleeve*(1.-smoothstep(1.98,2.01,vLimb)),gl=uGlove*smoothstep(1.9,1.94,vLimb);
            diffuseColor.rgb=mix(diffuseColor.rgb,uSleeveColor,sl);diffuseColor.rgb=mix(diffuseColor.rgb,uGloveColor*(.86+.14*n),gl);msGloss=-max(sl,gl);
          }
        }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
if(msGloss>.5)roughnessFactor=.12;else if(msGloss<-.5)roughnessFactor=.85;`).replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*vec3(.10,.035,.02)*pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>"ms-skin",n}function Y0(s,e,t){let n=new Ct({map:t.texture,normalMap:s.textures.kit_normal,normalScale:new Pe(.95,.95),roughness:.82,metalness:0,side:bt}),i=n.userData.uniforms={uDecal:{value:t.decal},uBoot:{value:new _e(e.boots)},uAo:{value:s.textures.kit_ao}};return n.onBeforeCompile=r=>{Object.assign(r.uniforms,i),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute float part;varying float vPart;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vPart=part;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vPart;uniform sampler2D uDecal,uAo;uniform vec3 uBoot;`+Vl+`
        vec4 msDecal(vec2 uv,vec4 r,vec4 d){vec2 q=(uv-r.xy)/(r.zw-r.xy);if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)return vec4(0.);return texture2D(uDecal,mix(d.xy,d.zw,q));}`).replace("#include <map_fragment>",`#include <map_fragment>
        if(vPart>2.5){
          vec2 b=vec2((vMapUv.x-.80)/.19,(vMapUv.y-.40)/.15);
          vec3 c=mix(uBoot,vec3(1.)-step(.5,dot(uBoot,vec3(.33))),smoothstep(.02,.0,abs(b.y-.50-.22*sin(b.x*3.1))-.035)*step(.2,b.x)*step(b.x,.72));
          c=mix(vec3(.03),c,smoothstep(.12,.17,b.y));diffuseColor.rgb=c;
        }else{
          if(vPart<1.5){
            vec4 d=msDecal(vMapUv,vec4(BACK_RECT),vec4(0.,.30,1.,1.));
            d=mix(d,msDecal(vMapUv,vec4(FRONT_RECT),vec4(0.,0.,.5,.29)),step(d.a,.001));
            d=mix(d,msDecal(vMapUv,vec4(SHORT_RECT),vec4(.5,0.,1.,.29)),step(d.a,.001));
            diffuseColor.rgb=mix(diffuseColor.rgb,d.rgb/max(d.a,.001),d.a);
            diffuseColor.rgb*=mix(1.,texture2D(uAo,vMapUv).r,.55);
            diffuseColor.rgb*=.965+.07*msnoise(vMapUv*900.);
          }else diffuseColor.rgb*=.94+.08*step(.5,fract(vMapUv.x*260.));
          if(!gl_FrontFacing)diffuseColor.rgb*=.45;
        }`.replace("BACK_RECT",Bl.back.join()).replace("FRONT_RECT",Bl.front.join()).replace("SHORT_RECT",Bl.short.join())).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
if(vPart>2.5)roughnessFactor=.35;`).replace("#include <normal_fragment_maps>",`if(vPart<1.5){
#include <normal_fragment_maps>
}`)},n.customProgramCacheKey=()=>"ms-kit",n}var Bl={back:[.464,.672,.609,.869],front:[.152,.742,.208,.808],short:[.118,.315,.168,.375]};function Z0(s,e){let t=new Ct({map:s.textures["hair_"+e.hair],alphaTest:e.hair==="afro01"&&e.volume<.5?.02:.36,side:bt,roughness:.62,metalness:0}),n=t.userData.uniforms={uHair:{value:new _e(e.hairColor)},uCurl:{value:e.hair==="afro01"?1:0}};return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uHair;uniform float uCurl;`+Vl).replace("#include <map_fragment>",`#include <map_fragment>
if(uCurl<.5)diffuseColor.a*=.35+.65*smoothstep(.25,.95,texture2D(map,vMapUv,3.5).a+(msnoise(vMapUv*vec2(420.,420.))-.5)*.9);
float hl=diffuseColor.r;diffuseColor.rgb=uHair*mix(.25+1.7*hl*hl,.35+.95*msnoise(vMapUv*190.)*msnoise(vMapUv*83.+7.)*2.,uCurl);`)},t.customProgramCacheKey=()=>"ms-hair",t}var Hl=new Ht,io=new Yt,so=new k,ro=class{constructor(e,t,n,i){this.assets=e,this.align=t,this.look=n,this.group=new Tt,this.inverse=t.map(o=>o.clone().invert()),this.bones=e.bones.map(()=>new qi),this.root=new Tt,this.group.add(this.root),e.parents.forEach((o,l)=>{let c=e.joints[l];o<0?(this.root.add(this.bones[l]),this.bones[l].position.copy(c)):(this.bones[o].add(this.bones[l]),this.bones[l].position.copy(c).sub(e.joints[o]))});let r=e.joints.map(o=>new ze().makeTranslation(-o.x,-o.y,-o.z));this.skeleton=new Ns(this.bones,r),this.height=e.tips.head.y,this.scale=n.height/this.height,this.meshes=[];let a=(o,l,c)=>{let h=e.meshes[o],u=new Ds(X0(h,n.morphs,c),l);return u.bind(this.skeleton,new ze),u.frustumCulled=!1,u.castShadow=!0,u.receiveShadow=!0,u.userData.lods=h.lods,u.onBeforeShadow=()=>{let f=h.lods[2];u.geometry.setDrawRange(f[0],f[1])},u.onAfterShadow=()=>this.range(u),this.root.add(u),this.meshes.push(u),u};if(this.skin=a("skin",q0(e,n,i)),this.kit=a("kit",Y0(e,n,i)),n.hair){let o=e.joints[le.head],l=n.volume??1,c=e.meshes["hair_"+n.hair],h=o.y+.105,u=o.z+.004,f=a("hair_"+n.hair,Z0(e,n),l===1?null:m=>{for(let g=0;g<m.length;g+=3){let _=m[g],p=m[g+1]-h,d=m[g+2]-u,S=Math.hypot(_/.076,p/(p>0?.059:.15),d/.099);if(S>1){let M=(1+(S-1)*l)/S;m[g]=_*M,m[g+1]=h+p*M,m[g+2]=u+d*M}}});f.renderOrder=1}this.setLod(0)}range(e){let t=e.userData.lods[this.lod];e.geometry.setDrawRange(t[0],t[1])}setLod(e){if(e!==this.lod){this.lod=e;for(let t of this.meshes)this.range(t)}}apply(e){for(let i=0;i<22;i++){io.set(e[i*3],e[i*3+1],e[i*3+2],"YXZ"),Hl.setFromEuler(io);let r=this.bones[i].quaternion,a=this.assets.parents[i];a>=0?r.copy(this.inverse[a]).multiply(Hl).multiply(this.align[i]):r.copy(Hl).multiply(this.align[i])}let t=this.scale,n=this.assets.joints[0].y;io.set(e[69],e[70],e[71],"YXZ"),this.root.quaternion.setFromEuler(io),this.root.scale.setScalar(t),so.set(0,n,0).applyQuaternion(this.root.quaternion),this.root.position.set((e[66]-so.x)*t,(e[67]+n-so.y)*t,(e[68]-so.z)*t)}dispose(){for(let e of this.meshes)e.geometry.dispose(),e.material.dispose();this.skeleton.dispose()}};var ut=Math.PI/180,nr=Math.PI*2,J0=72,rn=(s,e,t)=>s<e?e:s>t?t:s,Mt=(s,e,t)=>s+(e-s)*t,du=s=>(s=rn(s,0,1),s*s*(3-2*s)),mu={pv:le.pelvis,s1:le.spine1,s2:le.spine2,s3:le.spine3,nk:le.neck,hd:le.head,cl:le.clavL,al:le.armL,el:le.foreL,wl:le.handL,cr:le.clavR,ar:le.armR,er:le.foreR,wr:le.handR,hl:le.thighL,kl:le.calfL,fl:le.footL,tl:le.toeL,hr:le.thighR,kr:le.calfR,fr:le.footR,tr:le.toeR},Wl={x:66,y:67,z:68,p:69,yw:70,r:71},Xl={};for(let s of Object.keys(mu))Xl[s]="pv s1 s2 s3 nk hd".includes(s)?[1,1,1]:s[0]==="k"?[1,s[1]==="l"?1:-1,0]:[-1,s[1]==="l"?1:-1,s[1]==="l"?1:-1];var $0=s=>s in Wl||"pv s1 s2 s3 nk hd".includes(s)?s:s[0]+(s[1]==="l"?"r":"l"),ir=[{v:1.35,stance:.6,hip:[27,24,14,3,-7,-11,2,20,30,31],knee:[4,16,14,8,7,22,50,60,38,10],foot:[0,-5,3,8,10,-8,-16,-4,2,3],arm:17,armC:-2,elbow:18,elbowA:8,abd:9,lean:2,twist:5,peak:.9,bob:0,toe:14},{v:3.6,stance:.37,hip:[31,26,12,-3,-13,-2,17,34,41,38],knee:[16,37,35,22,24,62,94,84,46,18],foot:[5,17,17,2,-22,-14,0,6,8,7],arm:31,armC:-10,elbow:78,elbowA:16,abd:13,lean:8,twist:9,peak:.84,bob:.055,toe:22},{v:8.6,stance:.25,hip:[43,26,3,-16,-17,8,40,66,70,57],knee:[22,35,28,20,44,100,124,104,60,26],foot:[6,13,4,-20,-26,-8,4,8,9,8],arm:52,armC:-8,elbow:88,elbowA:18,abd:15,lean:15,twist:12,peak:.8,bob:.085,toe:26}];function Jn(s,e){e=(e-Math.floor(e))*s.length;let t=e|0,n=e-t,i=s.length,r=s[(t+i-1)%i],a=s[t%i],o=s[(t+1)%i],l=s[(t+2)%i];return a+.5*n*(o-r+n*(2*r-5*a+4*o-l+n*(3*(a-o)+l-r)))}var $n={thigh:.5,calf:.485,ankle:.098,toe:.24,heel:.07};for(let s of ir){let e=t=>{let n=Jn(s.hip,t)*ut,i=Jn(s.knee,t)*ut;return $n.thigh*Math.sin(n)+$n.calf*Math.sin(n-i)};s.stride=(e(0)-e(s.stance))/s.stance*1.04}var gu={shoot:{dur:.62,in:.035,out:.26,contact:.1,keys:[[0,{hr:[-32,0,8],kr:82,fr:-30,hl:[20,0,4],kl:26,fl:6,s1:[-3,8,0],s3:[-7,16,0],al:[35,0,62],el:30,ar:[-42,0,38],er:34,nk:[14,-10,0],y:-.05,p:-6}],[.1,{hr:[26,0,6],kr:24,fr:-38,hl:[2,0,5],kl:22,fl:14,s1:[6,-4,0],s3:[8,-10,0],al:[-14,0,60],el:24,ar:[12,0,48],er:40,nk:[16,4,0],y:-.045,p:-3}],[.21,{hr:[82,0,-6],kr:9,fr:-34,hl:[-8,0,4],kl:12,fl:-14,s1:[12,-8,0],s3:[14,-20,0],al:[-38,0,46],el:22,ar:[44,0,40],er:46,nk:[-8,12,0],y:.01,p:-4}],[.36,{hr:[66,0,-8],kr:44,fr:-16,hl:[-10,0,3],kl:14,fl:-14,s1:[10,-6,0],s3:[9,-14,0],al:[-26,0,34],el:34,ar:[28,0,30],er:54,nk:[-6,8,0],y:.015,p:0}],[.62,{hr:[26,0,0],kr:26,fr:0,hl:[-6,0,3],kl:16,fl:0,s1:[6,0,0],s3:[5,0,0],al:[-8,0,16],el:50,ar:[10,0,16],er:55,nk:[0,0,0],y:0,p:0}]]},pass:{dur:.42,in:.03,out:.2,contact:.07,keys:[[0,{hr:[-20,-34,8],kr:46,fr:6,hl:[14,0,4],kl:20,fl:6,s3:[2,8,0],al:[18,0,36],el:36,ar:[-22,0,24],er:40,nk:[14,-4,0],y:-.03}],[.07,{hr:[14,-58,10],kr:28,fr:12,hl:[4,0,4],kl:18,fl:10,s3:[5,-2,0],al:[-6,0,38],el:32,ar:[4,0,28],er:40,nk:[16,0,0],y:-.03}],[.17,{hr:[42,-48,6],kr:16,fr:10,hl:[-6,0,4],kl:14,fl:-4,s3:[6,-8,0],al:[-20,0,30],el:34,ar:[20,0,26],er:44,nk:[4,4,0],y:-.01}],[.42,{hr:[14,-8,2],kr:20,fr:0,hl:[0,0,3],kl:14,fl:0,s3:[4,0,0],al:[-6,0,14],el:44,ar:[6,0,14],er:46,nk:[0,0,0],y:0}]]},cross:{dur:.6,in:.035,out:.25,contact:.09,keys:[[0,{hr:[-34,-18,26],kr:72,fr:-20,hl:[16,0,0],kl:26,fl:8,s1:[-2,14,-6],s3:[-4,22,-8],al:[20,0,82],el:20,ar:[-40,0,44],er:30,nk:[12,-16,0],y:-.05,r:8}],[.09,{hr:[20,-36,24],kr:24,fr:-22,hl:[2,0,0],kl:24,fl:12,s1:[4,-4,-8],s3:[6,-8,-10],al:[-16,0,78],el:20,ar:[6,0,52],er:36,nk:[12,0,4],y:-.045,r:12}],[.22,{hr:[66,-20,2],kr:12,fr:-24,hl:[-8,0,2],kl:14,fl:-10,s1:[8,-14,-4],s3:[10,-28,-6],al:[-46,0,50],el:24,ar:[38,0,40],er:46,nk:[-6,20,0],y:0,r:6}],[.6,{hr:[20,0,0],kr:24,fr:0,hl:[-4,0,3],kl:14,fl:0,s1:[4,0,0],s3:[4,0,0],al:[-8,0,16],el:46,ar:[8,0,16],er:50,nk:[0,0,0],y:0,r:0}]]},poke:{dur:.42,in:.05,out:.2,keys:[[0,{hr:[6,-10,4],kr:40,hl:[26,0,8],kl:48,y:-.12,s1:[8,0,0],s3:[6,8,0],al:[20,0,44],el:40,ar:[-20,0,40],er:40}],[.12,{hr:[58,-24,8],kr:10,fr:8,hl:[24,0,10],kl:66,fl:20,y:-.2,s1:[10,0,0],s3:[8,-10,0],al:[-20,0,56],el:34,ar:[26,0,44],er:40}],[.42,{hr:[20,0,4],kr:24,fr:0,hl:[10,0,6],kl:24,fl:4,y:-.05,s1:[6,0,0],s3:[4,0,0],al:[0,0,20],el:44,ar:[0,0,20],er:44}]]},slide:{dur:1.02,in:.07,out:.22,keys:[[0,{hr:[40,0,4],kr:40,hl:[20,0,6],kl:60,y:-.25,p:-14,s1:[8,0,0],al:[-20,0,40],el:30,ar:[-30,0,40],er:30}],[.13,{hr:[66,0,4],kr:8,fr:-12,hl:[46,0,26],kl:112,fl:-20,y:-.82,p:-50,r:12,s1:[18,0,0],s3:[16,0,0],nk:[16,0,0],al:[-34,0,34],el:14,ar:[30,0,60],er:30}],[.42,{hr:[62,0,2],kr:4,fr:-16,hl:[44,0,30],kl:118,fl:-20,y:-.86,p:-56,r:14,s1:[18,0,0],s3:[18,0,0],nk:[18,0,0],al:[-40,0,30],el:10,ar:[36,0,64],er:26}],[.72,{hr:[52,0,6],kr:60,fr:6,hl:[74,0,14],kl:118,fl:0,y:-.52,p:-6,r:4,s1:[22,0,0],s3:[14,0,0],nk:[-6,0,0],al:[-20,0,34],el:24,ar:[30,0,30],er:40}],[1.02,{hr:[18,0,4],kr:30,fr:6,hl:[24,0,4],kl:34,fl:6,y:-.06,p:4,r:0,s1:[8,0,0],s3:[4,0,0],nk:[0,0,0],al:[0,0,16],el:40,ar:[0,0,16],er:40}]]},header:{dur:.62,in:.05,out:.2,contact:.12,keys:[[0,{y:.16,s1:[-10,0,0],s2:[-10,0,0],s3:[-12,0,0],nk:[-16,0,0],hr:[-18,0,6],kr:48,fr:-30,hl:[-10,0,6],kl:40,fl:-30,al:[50,0,50],el:70,ar:[50,0,50],er:70}],[.12,{y:.36,s1:[10,0,0],s2:[10,0,0],s3:[12,0,0],nk:[18,0,0],hr:[10,0,6],kr:26,fr:-30,hl:[16,0,6],kl:30,fl:-30,al:[-30,0,46],el:60,ar:[-30,0,46],er:60}],[.34,{y:.12,s1:[10,0,0],s2:[8,0,0],s3:[8,0,0],nk:[6,0,0],hr:[8,0,5],kr:16,fr:-20,hl:[10,0,5],kl:16,fl:-20,al:[-10,0,36],el:50,ar:[-10,0,36],er:50}],[.44,{y:-.14,s1:[12,0,0],s2:[6,0,0],s3:[6,0,0],nk:[-6,0,0],hr:[44,0,6],kr:66,fr:22,hl:[44,0,6],kl:66,fl:22,al:[0,0,34],el:40,ar:[0,0,34],er:40}],[.62,{y:0,s1:[3,0,0],s2:[2,0,0],s3:[2,0,0],nk:[0,0,0],hr:[6,0,4],kr:12,fr:6,hl:[6,0,4],kl:12,fl:6,al:[0,0,14],el:24,ar:[0,0,14],er:24}]]},dive:{dur:1.55,in:.06,out:.3,keys:[[0,{y:-.16,r:14,hr:[36,0,16],kr:52,hl:[20,0,20],kl:40,s1:[6,0,-6],ar:[70,0,60],er:30,al:[60,0,20],el:40}],[.16,{y:-.14,r:58,hr:[6,0,6],kr:18,fr:-30,hl:[0,0,26],kl:22,fl:-34,s1:[0,0,-8],s3:[0,0,-8],nk:[-4,0,-14],ar:[168,0,6],er:6,al:[158,0,-14],el:12}],[.36,{y:-.58,r:84,hr:[10,0,2],kr:26,fr:-30,hl:[-4,0,22],kl:30,fl:-30,s1:[2,0,-10],s3:[2,0,-8],nk:[-2,0,-16],ar:[172,0,2],er:6,al:[160,0,-16],el:14}],[.52,{y:-.86,r:88,hr:[24,0,2],kr:44,fr:-16,hl:[12,0,16],kl:46,fl:-20,s1:[8,0,-4],s3:[8,0,-4],nk:[4,0,-10],ar:[150,0,0],er:26,al:[138,0,-12],el:34}],[.85,{y:-.84,r:74,hr:[52,0,4],kr:84,hl:[40,0,10],kl:70,s1:[16,0,0],s3:[12,0,0],nk:[-6,0,0],ar:[96,0,8],er:54,al:[80,0,6],el:60}],[1.18,{y:-.5,r:16,p:14,hr:[88,0,8],kr:104,fr:14,hl:[30,0,10],kl:96,fl:-20,s1:[18,0,0],s3:[10,0,0],nk:[-14,0,0],ar:[34,0,24],er:40,al:[30,0,24],el:50}],[1.55,{y:-.08,r:0,p:0,hr:[26,0,10],kr:38,fr:12,hl:[26,0,10],kl:38,fl:12,s1:[10,0,0],s3:[6,0,0],nk:[-6,0,0],ar:[22,0,28],er:50,al:[22,0,28],el:50}]]},block:{dur:.7,in:.06,out:.25,keys:[[0,{y:-.2,hr:[40,0,18],kr:60,hl:[40,0,18],kl:60,s1:[14,0,0],ar:[40,0,30],er:30,al:[40,0,30],el:30}],[.14,{y:-.42,hr:[62,-20,24],kr:100,hl:[66,20,20],kl:96,s1:[22,0,0],s3:[14,0,0],nk:[6,0,0],ar:[48,0,14],er:24,al:[48,0,14],el:24}],[.7,{y:-.08,hr:[26,0,10],kr:38,hl:[26,0,10],kl:38,s1:[10,0,0],s3:[4,0,0],nk:[0,0,0],ar:[22,0,24],er:46,al:[22,0,24],el:46}]]},throwBall:{dur:.5,in:.04,out:.22,contact:.08,keys:[[0,{ar:[150,0,34],er:70,al:[66,0,26],el:20,s1:[-4,14,0],s3:[-8,24,0],hr:[-14,0,4],kr:20,hl:[24,0,4],kl:18}],[.1,{ar:[128,0,26],er:12,al:[10,0,34],el:40,s1:[6,-6,0],s3:[10,-10,0],hr:[-20,0,4],kr:28,hl:[26,0,4],kl:24}],[.24,{ar:[40,0,8],er:14,al:[-24,0,30],el:50,s1:[14,-16,0],s3:[16,-22,0],hr:[-10,0,4],kr:40,hl:[20,0,4],kl:22}],[.5,{ar:[6,0,12],er:26,al:[0,0,12],el:26,s1:[4,0,0],s3:[2,0,0],hr:[0,0,4],kr:12,hl:[8,0,4],kl:12}]]},throwIn:{dur:.5,in:.03,out:.22,contact:.08,keys:[[0,{ar:[172,0,4],er:74,al:[172,0,4],el:74,s1:[-10,0,0],s3:[-12,0,0],nk:[6,0,0],hr:[-10,0,3],kr:16,hl:[16,0,3],kl:20}],[.1,{ar:[140,0,4],er:20,al:[140,0,4],el:20,s1:[8,0,0],s3:[10,0,0],nk:[-4,0,0],hr:[-20,0,3],kr:20,hl:[14,0,3],kl:16}],[.24,{ar:[66,0,8],er:12,al:[66,0,8],el:12,s1:[18,0,0],s3:[14,0,0],nk:[-10,0,0],hr:[-22,0,3],kr:30,hl:[16,0,3],kl:18}],[.5,{ar:[8,0,10],er:20,al:[8,0,10],el:20,s1:[3,0,0],s3:[2,0,0],nk:[0,0,0],hr:[0,0,3],kr:8,hl:[6,0,3],kl:8}]]},stumble:{dur:1.7,in:.06,out:.35,keys:[[0,{y:-.1,p:18,hr:[30,0,4],kr:60,hl:[-10,0,4],kl:30,ar:[60,0,40],er:20,al:[60,0,40],el:20}],[.22,{y:-.62,p:66,s1:[-6,0,0],nk:[-26,0,0],hr:[18,0,8],kr:70,hl:[4,0,6],kl:40,ar:[96,0,26],er:24,al:[96,0,26],el:24}],[.42,{y:-.87,p:86,r:10,s1:[-4,0,0],nk:[-24,0,0],hr:[10,0,10],kr:40,fr:-30,hl:[2,0,8],kl:24,fl:-30,ar:[120,0,40],er:60,al:[110,0,40],el:70}],[.95,{y:-.84,p:80,r:4,s1:[-10,0,0],nk:[-20,0,0],hr:[24,0,10],kr:60,hl:[14,0,8],kl:50,ar:[80,0,34],er:70,al:[80,0,34],el:70}],[1.35,{y:-.46,p:34,r:0,s1:[12,0,0],nk:[-20,0,0],hr:[92,0,8],kr:100,fr:14,hl:[24,0,6],kl:92,fl:-20,ar:[50,0,14],er:20,al:[40,0,14],el:30}],[1.7,{y:-.04,p:4,s1:[8,0,0],nk:[0,0,0],hr:[16,0,4],kr:24,fr:6,hl:[16,0,4],kl:24,fl:6,ar:[6,0,14],er:30,al:[6,0,14],el:30}]]},fistPump:{dur:2.2,in:.16,out:.3,keys:[[0,{ar:[30,0,20],er:110,al:[-10,0,26],el:70,s1:[10,0,0],y:-.1,hr:[30,0,8],kr:44,fr:14,hl:[22,0,8],kl:40,fl:16}],[.24,{ar:[150,0,14],er:50,al:[-20,0,34],el:80,s1:[-6,0,0],s3:[-8,0,0],nk:[-10,0,0],y:.22,hr:[40,0,4],kr:80,fr:-20,hl:[-6,0,4],kl:20,fl:-30}],[.5,{ar:[50,0,26],er:124,al:[20,0,30],el:110,s1:[14,0,0],s3:[8,0,0],nk:[-8,0,0],y:-.14,hr:[34,0,12],kr:52,fr:16,hl:[34,0,12],kl:52,fl:16}],[.9,{ar:[62,0,22],er:118,al:[62,0,22],el:118,s1:[10,0,0],s3:[4,0,0],nk:[-14,0,0],y:-.08,hr:[22,0,12],kr:34,fr:12,hl:[22,0,12],kl:34,fl:12}],[1.2,{ar:[40,0,26],er:126,al:[40,0,26],el:126,s1:[16,0,0],y:-.14,hr:[32,0,12],kr:50,fr:16,hl:[32,0,12],kl:50,fl:16}],[2.2,{ar:[150,0,24],er:20,al:[150,0,24],el:20,s1:[-4,0,0],s3:[-6,0,0],nk:[-10,0,0],y:0,hr:[0,0,8],kr:6,fr:4,hl:[0,0,8],kl:6,fl:4}]]},jumpTurn:{dur:2.4,in:.12,out:.3,keys:[[0,{y:-.16,hr:[36,0,8],kr:56,fr:18,hl:[36,0,8],kl:56,fl:18,s1:[12,0,0],ar:[-40,0,20],er:20,al:[-40,0,20],el:20,yw:0}],[.3,{y:.46,hr:[16,0,10],kr:40,fr:-30,hl:[6,0,10],kl:26,fl:-30,s1:[-4,0,0],ar:[150,0,40],er:30,al:[150,0,40],el:30,yw:100}],[.6,{y:-.1,hr:[16,0,24],kr:30,fr:10,hl:[16,0,24],kl:30,fl:10,s1:[6,0,0],s3:[-6,0,0],ar:[-26,0,36],er:4,al:[-26,0,36],el:4,yw:180}],[.75,{y:-.03,hr:[2,0,24],kr:6,fr:2,hl:[2,0,24],kl:6,fl:2,s1:[-6,0,0],s3:[-14,0,0],nk:[-10,0,0],ar:[-30,0,40],er:0,al:[-30,0,40],el:0,yw:180}],[2.4,{y:-.03,hr:[2,0,24],kr:6,fr:2,hl:[2,0,24],kl:6,fl:2,s1:[-6,0,0],s3:[-12,0,0],nk:[-10,0,0],ar:[-28,0,38],er:0,al:[-28,0,38],el:0,yw:180}]]},kneeSlide:{dur:2.4,in:.14,out:.35,keys:[[0,{y:-.2,p:-4,hr:[30,0,8],kr:60,hl:[30,0,8],kl:60,ar:[20,0,50],er:20,al:[20,0,50],el:20}],[.28,{y:-.5,p:-14,hr:[4,0,14],kr:100,fr:-50,hl:[4,0,14],kl:100,fl:-50,s1:[-8,0,0],s3:[-10,0,0],nk:[-10,0,0],ar:[10,0,96],er:12,al:[10,0,96],el:12}],[1.5,{y:-.5,p:-16,hr:[4,0,14],kr:100,fr:-50,hl:[4,0,14],kl:100,fl:-50,s1:[-10,0,0],s3:[-14,0,0],nk:[-14,0,0],ar:[20,0,118],er:14,al:[20,0,118],el:14}],[2.4,{y:-.5,p:-6,hr:[4,0,14],kr:96,fr:-50,hl:[4,0,14],kl:96,fl:-50,s1:[0,0,0],s3:[0,0,0],nk:[0,0,0],ar:[60,0,40],er:100,al:[60,0,40],el:100}]]}},j0={airplane:{al:[6,0,88],el:8,ar:[6,0,88],er:8},armsUp:{al:[158,0,22],el:18,ar:[158,0,22],er:18,nk:[-10,0,0]},point:{ar:[128,0,10],er:6,al:[-6,0,20],el:40,nk:[-8,0,0]},hips:{al:[-22,0,44],el:[86,-60,0],ar:[-22,0,44],er:[86,-60,0],nk:[20,0,0],s3:[6,0,0]},headHands:{al:[132,0,52],el:138,ar:[132,0,52],er:138,nk:[18,0,0],s3:[6,0,0]},hold:{al:[44,14,8],el:78,ar:[44,14,8],er:78},overhead:{al:[172,0,4],el:66,ar:[172,0,4],er:66,s1:[-5,0,0],s3:[-6,0,0]},ready:{al:[30,0,30],el:56,ar:[30,0,30],er:56},wall:{al:[30,26,0],el:46,ar:[30,26,0],er:46,nk:[8,0,0]},card:{ar:[170,0,8],er:6,al:[0,0,8],el:14},whistle:{ar:[70,0,10],er:128,al:[0,0,8],el:16}};function ql(s,e){let t=[];for(let[n,i]of Object.entries(s)){let r=e?$0(n):n;if(r in Wl){let l=e&&(r==="x"||r==="yw"||r==="r")?-1:1;t.push([Wl[r],(r==="x"||r==="y"||r==="z"?i:i*ut)*l]);continue}let a=Array.isArray(i)?i:[i,0,0],o="pv s1 s2 s3 nk hd".includes(r);for(let l=0;l<3;l++)Xl[r][l]&&t.push([mu[r]*3+l,a[l]*Xl[r][l]*ut*(e&&o&&l?-1:1)])}return t}var _u={};for(let[s,e]of Object.entries(gu))_u[s]=[!1,!0].map(t=>{let n=new Map;for(let[i,r]of e.keys)for(let[a,o]of ql(r,t))n.has(a)||n.set(a,[]),n.get(a).push([i,o]);for(let i of n.values())i[0][0]>0&&i.unshift([0,0]);return{...e,tracks:[...n]}});var pu=Object.fromEntries(Object.entries(j0).map(([s,e])=>[s,[ql(e,!1),ql(e,!0)]]));function K0(s,e){if(e<=s[0][0])return s[0][1];for(let t=1;t<s.length;t++)if(e<s[t][0]){let[n,i]=s[t-1],[r,a]=s[t],o=r-n,l=(e-n)/o,c=t>1?(a-s[t-2][1])/(r-s[t-2][0])*o:a-i,h=t<s.length-1?(s[t+1][1]-i)/(s[t+1][0]-n)*o:0,u=l*l,f=u*l;return i*(2*f-3*u+1)+c*(f-2*u+l)*.6+a*(3*u-2*f)+h*(f-u)*.6}return s[s.length-1][1]}var xu=s=>gu[s],Gl=s=>(s=(s+Math.PI)%nr,s<0?s+Math.PI:s-Math.PI),ao=class{constructor(e=0){this.pose=new Float32Array(J0),this.phase=e%1,this.seed=e,this.time=e*7,this.yaw=0,this.v=0,this.fwd=0,this.side=0,this.turn=0,this.lean=0,this.action=null,this.held={},this.crouch=0,this.look=[0,0]}play(e,{mirror:t=!1,at:n=0,rate:i=1}={}){this.action={name:e,clip:_u[e][t?1:0],t:n,age:0,rate:i}}get acting(){return this.action?.name}update(e,t){this.time+=e;let n=this.pose;n.fill(0);let i=Math.hypot(t.vx,t.vz),r=this.v;this.v+=(i-this.v)*(1-Math.exp(-e*14));let a=this.v,o=Gl(t.face-this.yaw),l=t.turnRate||11,c=o*(1-Math.exp(-e*l));this.yaw=Gl(this.yaw+c),this.turn+=(rn(c/Math.max(e,.001),-5,5)-this.turn)*(1-Math.exp(-e*8)),this.lean+=(rn((a-r)/Math.max(e,.001),-9,9)-this.lean)*(1-Math.exp(-e*6));let h=i>.15?Math.atan2(t.vx,t.vz)-this.yaw:0,u=1-Math.exp(-e*10);this.fwd+=((i>.15?Math.cos(h):1)-this.fwd)*u,this.side+=((i>.15?Math.sin(h):0)-this.side)*u;let f=0;for(;f<ir.length-2&&a>ir[f+1].v;)f++;let m=ir[f],g=ir[f+1],_=rn((a-m.v)/(g.v-m.v),0,1),p=xe=>Mt(m[xe],g[xe],_),d=rn(a/1.1,0,1),S=p("stride")*Mt(1,1.12,rn((a-g.v)/3,0,1));this.phase+=e*Math.max(a,0)/S*(this.fwd<-.3?-1:1),this.phase-=Math.floor(this.phase);let M=this.phase,v=1-d,R=Math.sin(this.time*1.9),A=Math.sin(this.time*.7+this.seed*9);this.crouch+=((t.crouch||0)-this.crouch)*(1-Math.exp(-e*7));let T=this.crouch*(1-.75*rn(a/5,0,1)),I=Math.max(.2,Math.abs(this.fwd)),w=this.side;for(let[xe,W,j,ue,te,ve]of[[-1,0,le.thighR,le.calfR,le.footR,le.toeR],[1,.5,le.thighL,le.calfL,le.footL,le.toeL]]){let be=M+W,Fe=Mt(Jn(m.hip,be),Jn(g.hip,be),_),at=Mt(Jn(m.knee,be),Jn(g.knee,be),_),Ve=Mt(Jn(m.foot,be),Jn(g.foot,be),_),ct=10,P=ct+(Fe-ct)*I,Pt=[3+T*30+(xe===1?1:-1)*A*1.5,6+T*44,3+T*14],Be=Math.sin((be-p("stance")/2)*nr);n[j*3]=-Mt(Pt[0],P+T*14,d)*ut,n[j*3+2]=xe*Mt(4+T*9,2+3*Math.abs(w),d)*ut+w*-Be*17*d*rn(a/2,.4,1)*ut,n[j*3+1]=xe*Mt(9,3,d)*ut,n[ue*3]=Mt(Pt[1],at*Mt(.65,1,I)+T*20,d)*ut,n[te*3]=-Mt(Pt[2],Ve,d)*ut;let He=Math.max(0,Math.sin((be-p("stance")+.13)/.26*Math.PI))*(be%1>p("stance")-.13&&be%1<p("stance")+.13?1:0);n[ve*3]=-He*p("toe")*d*ut}let y=p("arm")*I,C=p("peak");for(let[xe,W,j,ue,te]of[[-1,.5,le.armR,le.foreR,le.clavR],[1,0,le.armL,le.foreL,le.clavL]]){let ve=Math.cos((M+W-C)*nr);n[j*3]=-Mt(2+R*.8,p("armC")+y*ve,d)*ut,n[j*3+2]=xe*Mt(8+T*14,p("abd")+Math.max(0,-ve)*7,d)*ut,n[j*3+1]=-xe*Mt(6,10+16*Math.max(0,ve)*_,d)*ut,n[ue*3]=-Mt(12+T*34,p("elbow")+p("elbowA")*ve,d)*ut,n[te*3+1]=-xe*ve*5*d*ut}let L=Math.cos((M-C)*nr)*p("twist")*d*I,U=Mt(1.5,p("lean")*this.fwd,d)+rn(this.lean,-8,8)*1.3+T*13;n[1]=L*.55*ut,n[69]=U*.35*ut,n[71]=-this.turn*rn(a/6,0,1)*4.2*ut,n[2]=Math.sin((M-.12)*nr)*3*d*ut;for(let[xe,W]of[[1,.25],[2,.25],[3,.3]])n[xe*3]=(U*W+R*v*.5)*ut,n[xe*3+1]=-L*W*1.7*ut,n[xe*3+2]=-n[2]*W;let B=rn(Gl((t.lookYaw??this.yaw)-this.yaw),-1.25,1.25),Y=rn(t.lookPitch||0,-.6,.7),G=1-Math.exp(-e*7);this.look[0]+=(B-this.look[0])*G,this.look[1]+=(Y-this.look[1])*G,n[le.neck*3+1]=this.look[0]*.42,n[le.head*3+1]=this.look[0]*.48,n[le.spine3*3+1]+=this.look[0]*.12,n[le.neck*3]=-U*.4*ut+this.look[1]*.4,n[le.head*3]=-U*.35*ut+this.look[1]*.5;for(let xe of Object.keys(pu)){let W=t.poses?.[xe]||0,j=this.held[xe]||0;if(!(!W&&!j)){j+=(W-j)*(1-Math.exp(-e*9)),this.held[xe]=j<.004&&!W?0:j;for(let[ue,te]of pu[xe][t.mirrorPose?1:0])n[ue]=Mt(n[ue],te,j)}}let $=this.action,V=1;if($){$.t+=e*$.rate,$.age+=e;let xe=$.clip,W=du($.age/xe.in)*du((xe.dur-$.t)/xe.out);if($.t>=xe.dur)this.action=null;else for(let[j,ue]of xe.tracks)n[j]=Mt(n[j],K0(ue,$.t),W);xe.tracks.some(([j])=>j===67)&&(V=1-W)}let ie=p("bob")*d,he=p("stance"),Me=Math.max(0,Math.sin((M*2%1-he*2)/(1-he*2)*Math.PI))*(M*2%1>he*2?1:0),Ne=-this.lowest()+ie*Me;if(n[67]=Mt(n[67],Ne,V),V<1){let xe=-this.lowest();n[67]<xe&&Math.abs(n[69])<.5&&Math.abs(n[71])<.5&&(n[67]=Mt(n[67],xe,1-V))}return n[66]=n[68]=0,n}lowest(){let e=this.pose,t=9;for(let[n,i,r]of[[le.thighR,le.calfR,le.footR],[le.thighL,le.calfL,le.footL]]){let a=e[n*3],o=e[n*3+2],l=a+e[i*3],c=l+e[r*3],h=e[69],u=Math.cos(o),f=1.083-$n.thigh*Math.cos(a+h)*u-$n.calf*Math.cos(l+h)*u,m=c+h,g=f-$n.ankle*Math.cos(m)-$n.toe*Math.sin(m),_=f-$n.ankle*Math.cos(m)+$n.heel*Math.sin(m);t=Math.min(t,g,_)}return t}};var ft=1024,Q0={front:[.02,.06,.31,.36],back:[.42,.06,.235,.36],legL:[.02,.43,.29,.3],legR:[.48,.43,.27,.3],sock:[.8,.64,.16,.34]};function rs(s){let e=new _e(s);return .2126*e.r+.7152*e.g+.0722*e.b}function sr(s,e){let t=rs(s)+.05,n=rs(e)+.05;return Math.max(t,n)/Math.min(t,n)}function Yl({main:s,trim:e,pattern:t="plain",shorts:n,socks:i,accent:r},a,o=4){let l=document.createElement("canvas");l.width=l.height=ft;let c=l.getContext("2d");n||(n=s),i||(i=s),r||(r=e);let h=(g,_)=>{c.fillStyle=_,c.fillRect(g[0]*ft,g[1]*ft,g[2]*ft,g[3]*ft)};c.fillStyle=s,c.fillRect(0,0,ft,ft*.43);for(let g of["front","back"]){let[_,p,d,S]=Q0[g].map(M=>M*ft);if(c.save(),c.beginPath(),c.rect(_-8,p-20,d+16,S+30),c.clip(),c.fillStyle=e,t==="stripes"||t==="pinstripes"){let M=t==="stripes"?7:15,v=d/M;for(let R=1;R<M;R+=2)c.fillRect(_+R*v+(t==="pinstripes"?v*.38:0),p-20,t==="pinstripes"?v*.24:v,S+30)}else if(t==="halves")c.fillRect(g==="front"?_+d/2:_-8,p-20,d/2+8,S+30);else if(t==="hoops")for(let M=0;M<7;M+=2)c.fillRect(_-8,p+(M+.4)*S/7,d+16,S/7);else if(t==="sash"){c.beginPath();let M=g==="front",v=M?_:_+d,R=M?_+d:_;c.moveTo(v-10,p+S*.06),c.lineTo(v+(R-v)*.24,p-10),c.lineTo(R,p+S*.78),c.lineTo(R,p+S*1.02),c.closePath(),c.fill()}else if(t==="band")c.fillRect(_+d*.33,p-20,d*.34,S+30);else if(t==="chestband")c.fillRect(_-8,p+S*.3,d+16,S*.13);else if(t==="checks")for(let M=0;M<8;M++)for(let v=0;v<9;v++)(M+v)%2&&c.fillRect(_+M*d/8,p+v*S/9,d/8,S/9);if(g==="back"&&eg.includes(t)&&(c.fillStyle=s,c.beginPath(),c.roundRect?.(ft*.474,ft*.128,ft*.126,ft*.2,8),c.fill()),t==="fade"){let M=c.createLinearGradient(0,p,0,p+S);M.addColorStop(.25,s),M.addColorStop(1,e),c.fillStyle=M,c.fillRect(_-8,p-20,d+16,S+30)}c.restore()}h([.66,0,.34,.285],t==="halves"||t==="sleeves"?e:s),h([.66,.285,.34,.145],t==="sleeves"?e:s),c.lineCap="round",c.strokeStyle=r;for(let[g,_]of[["collar",26],["cuff",30],["hem",12]]){c.lineWidth=_,c.beginPath();for(let[p,d,S,M]of a?.[g]||[])c.moveTo(p*ft,(1-d)*ft),c.lineTo(S*ft,(1-M)*ft);c.stroke()}c.fillStyle=n,c.fillRect(0,ft*.43,ft*.78,ft*.36);let u=sr(n,r)>1.3?r:s;c.fillStyle=u;for(let g of tg)c.fillRect((g-.008)*ft,ft*.44,.016*ft,ft*.32);h([.78,.62,.22,.38],i);let f=sr(i,r)>1.3?r:s;h([.78,.655,.22,.014],f),h([.78,.682,.22,.014],f);let m=new tn(l);return m.colorSpace=yt,m.anisotropy=o,m}var eg=["stripes","hoops","checks"],tg=[.213,.562];function Zl(s,e,t,n){let i=document.createElement("canvas");i.width=256,i.height=512;let r=i.getContext("2d");r.textAlign="center",r.textBaseline="middle",r.lineJoin="round",r.fillStyle=t,r.strokeStyle=n||"transparent";let a=(l,c,h,u,f,m,g="900")=>{r.font=`${g} ${u}px "Arial Narrow",Arial,Helvetica,sans-serif`;let _=r.measureText(l).width,p=Math.min(1,f/_);r.save(),r.translate(c,h),r.scale(p,1),r.lineWidth=m,n&&r.strokeText(l,0,0),r.fillText(l,0,0),r.restore()};a(s,128,34,46,244,5,"800"),a(String(e),128,200,272,236,14),a(String(e),64,438,128,110,7),a(String(e),192,438,128,110,7);let o=new tn(i);return o.colorSpace=yt,o.anisotropy=4,o}function vu(s){let e=String(s).replace(/\s+(Jr\.?|Júnior)$/i," Jr").split(/\s+/);if(e.length===1)return e[0].toLocaleUpperCase("en").slice(0,14);let t=e.findIndex((i,r)=>r&&/^(van|von|de|der|den|di|da|dos|del|el|al|ter|la|le|ten|mac|st\.?)$/i.test(i)),n=e.slice(t>0?t:-1).join(" ");return(n==="Jr"?e.join(" "):n).toLocaleUpperCase("en").slice(0,15)}var ng=`
lionel messi 3cm6170|cristiano ronaldo 4ck1187MJ|neymar 4sd5175S|kylian mbappe 7fk0178|erling haaland 1tb0195LM|harry kane 2cl5188L|kevin de bruyne 1sr2181R|mohamed salah 5qk8175|virgil van dijk 6tk7195M|thibaut courtois 2cm1200L
rodri 2nm1191|pedri 3sd2174S|lamine yamal 6qk0180S|jude bellingham 6fk1186|ousmane dembele 7fk2178S|vitinha 3sd2172|michael olise 6qk1184S|son heung-min 2nk0183e|bruno fernandes 3sd5179|bernardo silva 3sd5173S
joshua kimmich 2sl3177|casemiro 5zk4185M|vini jr. 8fk1176S|khvicha kvaratskhelia 2sd6183|willian pacho 8zk1188|nuno mendes 7qk3180|gabriel 7zk4190M|gianluigi donnarumma 2sd5196|luis diaz 6sk1180S|jan oblak 2sd3188
raphinha 5sk3176|achraf hakimi 5sk4181|joao neves 3sd1174|declan rice 1cl4188|william saliba 8fk2192|david raya 3sd5183|jonathan tah 7fk4195M|dayot upamecano 8zk2186M|jamal musiala 6nk0184S|gregor kobel 1sb2195
nico schlotterbeck 1sb1191|federico valverde 2sd2182|marquinhos 5sk4183|lautaro martinez 4sk4174M|alisson 3cd8193|alisson becker 3cd8193|bukayo saka 8fk1178|mike maignan 8qk5191M|ruben dias 3cd5187M|nicolo barella 3sd4175
julian alvarez 3sd1170|joan garcia 2sd2191|frenkie de jong 1cb1180|pau cubarsi 2nm0184|cucurella 2Ad4173|fabian ruiz 3sm3189|desire doue 7qk0181|enzo fernandez 3sd4178|bruno guimaraes 4sk4182
bremer 8zk2188M|moises caicedo 8zk1178|rayan cherki 5sk4177|florian wirtz 1sl1177|martin odegaard 1cb0178|diogo costa 3sd5186|scott mctominay 1cm1191|viktor gyokeres 2cl4189M|alexander isak 7qk1192S|dominik szoboszlai 2cm3186
marco carnesecchi 2sm1191|federico dimarco 2sl3175|alessandro bastoni 2sd3190|konrad laimer 1sl3180|serhou guirassy 8zk3187|felix nmecha 7fk1190|deniz undav 3zd7178|unai simon 2sd4190|grimaldo 3sd4171|marcos llorente 3cl2184
eric garcia 2nd2183|jules kounde 7qk1180|fermin 3sm0174|bradley barcola 6qk0182S|emiliano martinez 3sm5195|paulo dybala 3sl2177|antoine semenyo 8fk1185M|victor osimhen 8zw1186|jordan pickford 1sb0185|marc guehi 8zk1182
cole palmer 2sl0189S|adrien rabiot 2tm1188|marcus thuram 7fk3192M|hugo ekitike 8fk0190S|ryan gravenberch 7qk1190|ruben neves 3sd6180|granit xhaka 2cd4186|hakan calhanoglu 3sd4178|youri tielemans 2sm3176|josko gvardiol 2sd3185M
sandro tonali 2sm4181|luka modric 2tl2172S|mile svilar 2sm3189|waldemar anton 2sl4189|aleix garcia 3sd4173|oliver baumann 2nm3187|aymeric laporte 2sm3191|nico williams 7qk0181|dani olmo 3sd2179|trent alexander-arnold 6fk3180
eder militao 6zk1186|ibrahima konate 8fk2194M|aurelien tchouameni 7fk3188|rodrygo 6fk0174|yan diomande 8zk0180|oyarzabal 2sm2181|ferran torres 3sd2184|julian quinones 8zk2178|alexis mac allister 2sr4176
nico paz 2sl1186|matheus cunha 5sk3183|piero hincapie 5sk1184|bryan mbeumo 7fk1171|ezri konsa 7zk2183|elliot anderson 1sl1179|eberechi eze 8qk2178|morgan rogers 6fk1187|phil foden 1sl0171|reece james 6fk2180M
boubacar kamara 7fk1184|antoine griezmann 2sl3176|tijjani reijnders 4nd1185|zubimendi 2nm2181|yann sommer 2cl2183|kenan yildiz 2sm0185|jeremy doku 8qk0173|jurrien timber 6fk2179|manuel locatelli 2sd2185
gianluca mancini 2cd6190|wladimiro falcone 2sd5195|arda guler 2nd0176S|ugurcan cakir 2sd3191|altay bayindir 2sd3198|mert gunok 2nd4196|merih demiral 3zd5190M|abdulkerim bardakci 3sk6185|ferdi kadioglu 3sd3174|zeki celik 3sk5180
mert muldur 3sk3184|caglar soyuncu 2tm5187|samet akaydin 3sk5190|kaan ayhan 2sd4185|orkun kokcu 3sd4175|ismail yuksek 3sd3183|salih ozcan 3sd5183|kerem akturkoglu 3sk3173|baris alper yilmaz 3sk4186M|irfan can kahveci 3sd5176
yunus akgun 3sk3173|semih kilicsoy 3sk1178|oguz aydin 3sk3175|cenk tosun 3sk6183|burak yilmaz 3sk4188|eren elmali 3sk2181|can uzun 3sd1186|cengiz under 3sk4173|enes unal 2sd3187|okay yokuslu 2sd5190|yusuf yazici 3sk3184|umut nayir 2sd4190
mauro icardi 3cd7181|lucas torreira 3sk4166|davinson sanchez 8zk2187|gabriel sara 4sd3177|leroy sane 6qk2183|fernando muslera 3cd4190|mario lemina 8fk3184|wilfried singo 8zk1190|ismail jakobs 7fk1184|ilkay gundogan 3sk6180|roland sallai 2sm4183|noa lang 5fk2179
edson alvarez 4sk5187|milan skriniar 2sm4188|talisca 5fk3191|anderson talisca 5fk3191|jhon duran 8fk2185M|youssef en-nesyri 5sk3189|fred 5sk2169|sebastian szymanski 1sb1174|sofyan amrabat 5bk8185|jayden oosterwolde 7fk2190|nelson semedo 7fk2177|marco asensio 2sm4182
ederson 4zk6188|n'golo kante 8zk0168|matteo guendouzi 4Ad4185|dominik livakovic 2sd4187|rafa silva 4sk4170|ciro immobile 2sm4185|gedson fernandes 7fk2184|tammy abraham 8qk2194S|wilfred ndidi 8zk2183|milot rashica 2sm3177|gabriel paulista 5sk4187|vaclav cerny 1sb3182
andre onana 8zk3190|paul onuachu 8fk2201|edin visca 2sm4172|stefan savic 2sd5187|ernest muci 2sd3180|romelu lukaku 8fk4191H|leandro trossard 2sd4172|amadou onana 7qk1195|charles de ketelaere 1sb0192S|memphis depay 6fk4176M|cody gakpo 6fk1193|xavi simons 5tk1179
denzel dumfries 7fk3188M|nathan ake 6tk3180|matthijs de ligt 1sb1189M|micky van de ven 2cl1193|bart verbruggen 1sb1193|donyell malen 7fk1179|wout weghorst 1sb3197|teun koopmeiners 1sl2184|kai havertz 2sd2193S|leon goretzka 2cd3189M|antonio rudiger 8zk4190M|robert andrich 2zm4187
niclas fullkrug 1sl4189|marc-andre ter stegen 1cl4187|manuel neuer 1sl1193M|thomas muller 1sl2185S|toni kroos 1cb2183|serge gnabry 7fk4176|karim adeyemi 7fk1180|david raum 2sm3180|nick woltemade 1sb0198S|angelo stiller 2sl1183|robert lewandowski 2cm2185M|wojciech szczesny 2sd4196|piotr zielinski 1sl2180
karim benzema 4zk8185|sergio ramos 3cd7184M|gareth bale 2cd2185M|eden hazard 2nd3175H|luis suarez 3sk3182|sergio busquets 3sk3189S|jordi alba 3sd4170|ivan rakitic 1cb4184|thiago alcantara 4zk4174|dani carvajal 2sd5173|angel di maria 3sk2180S|david de gea 2cm5192S
sadio mane 8zk2174|raphael varane 7zk2191|gerard pique 2cd6194|pepe 5bk2187|vincent kompany 6bk3191|mats hummels 2cd5191|leonardo bonucci 3sd5190|giorgio chiellini 2zd5187N|marek hamsik 2sd3183|dries mertens 2sm5169|roberto firmino 5sk3181|blaise matuidi 8zk2180S|gonzalo higuain 3bk7186
sergio aguero 3sk4173|carlos tevez 4sk2171M|javier mascherano 3zk3174|marcus rashford 7fk1185S|jack grealish 1cl3175|kyle walker 6fk3183M|john stones 1sl2188|harry maguire 1cm2194M|luke shaw 1sm4178H|mason mount 2sd1178|ollie watkins 7fk2180|anthony gordon 1cb0183S|kobbie mainoo 8fk0175
dominic solanke 6sk4187|james maddison 1sm3175|dean henderson 1sl2188|nick pope 1sl2191|noni madueke 7fk1182|myles lewis-skelly 7fk0178|ethan nwaneri 8fk0176|levi colwill 7qk2187|gabriel martinelli 3sd2178|gabriel jesus 5zk2175|ben white 2cm3186|riccardo calafiori 2td3188|mikel merino 2sm4189
cristian romero 3zk4185|dejan kulusevski 2cl3186|pedro porro 3sk4173|richarlison 5sk2184|mohammed kudus 8fk1177|nicolas jackson 8fk1187|pedro neto 4sk2172|alejandro garnacho 4sw1180S|joao pedro 5sk2182|estevao 7fk0176|endrick 7zk0173M|malo gusto 7fk1179|robert sanchez 5sk3197|wesley fofana 8zk1190
lisandro martinez 3sk4175|diogo dalot 4sk3183|leny yoro 8fk0190S|benjamin sesko 2sd1195|amad diallo 8fk0173S|manuel ugarte 3sd4182|andrew robertson 1sm4178|milos kerkez 2sl1180|jeremie frimpong 8fk1171|giorgi mamardashvili 2sd5197|federico chiesa 2sm3175|wataru endo 3nk4178e|curtis jones 6qk3185
savinho 6sk0176|omar marmoush 4sk4183|abdukodir khusanov 3nk0186|mateo kovacic 2sb4177|nico gonzalez 5sk2188|nico o'reilly 4sk0193|andriy lunin 1sb1191|dean huijsen 2cl0197|alvaro carreras 2sm2186|eduardo camavinga 8qk1182S|franco mastantuono 2sd0177|brahim diaz 4sk2170|david alaba 6sk2180|ferland mendy 8zk3180
ronald araujo 7zk3192M|alejandro balde 8fk0175|gavi 3sd0173|andreas christensen 1sb2187|koke 3sk3176|alexander sorloth 1cl2195M|giuliano simeone 3sd1173|jose maria gimenez 2sd5185M|robin le normand 2cl4187|pablo barrios 3sd0181|alex baena 3sd2174|thiago almada 4sk2171|axel witsel 6Ad5186|david hancko 2sl4188
alphonso davies 8fk1183|kim min jae 2nk1190eM|aleksandar pavlovic 2sm1188|raphael guerreiro 4sk3170|hiroki ito 2nk0188e|emre can 3sk4186|marcel sabitzer 2cm3178|julian brandt 1cb1185|julian ryerson 1sb2183|ramy bensebaini 4sk4187|jobe bellingham 6fk0191|patrik schick 2cl3191|exequiel palacios 3sk3177|edmond tapsoba 8zk1194|mark flekken 1cb3195
warren zaire-emery 7fk1178|lee kang in 2nk0173e|goncalo ramos 3sd3185|lucas hernandez 3sd4184|lucas chevalier 2sd1189|henrikh mkhitaryan 3sk5177|francesco acerbi 2zm5192|stefan de vrij 2sm2189|benjamin pavard 2qd2186|manuel akanji 7fk3188|davide frattesi 2sd5178|francesco pio esposito 2sd1191|rafael leao 8qk3188M|christian pulisic 2sm3178|fikayo tomori 8zk2185
strahinja pavlovic 2sm3194M|theo hernandez 3sd3184|christopher nkunku 8zk2175|santiago gimenez 3sd2182|alessandro buongiorno 2sd4190|amir rrahmani 2sd4192|stanislav lobotka 2zl3170|frank zambo anguissa 8zk3184|giovanni di lorenzo 2sd5183|rasmus hojlund 1cb0191|matteo politano 3sk4171|andrea cambiaso 2sm3182|dusan vlahovic 2sm4190|weston mckennie 6qk2183|khephren thuram 8zk1192
pierre kalulu 8fk1182|francisco conceicao 3sd1170|jonathan david 8fk1178|joao cancelo 5sk3182|joao felix 3sm2181|yassine bounou 4sk5195|noussair mazraoui 4sk5183|raul jimenez 4sk4190|guillermo ochoa 4Ak3183|takefusa kubo 2nk0173e|kaoru mitoma 2nk0178e|ritsu doan 2sw1172e|takumi minamino 2nk1174e|mehdi taremi 3sk4187|sergej milinkovic-savic 2sd4191|aleksandar mitrovic 3zk4189M
kalidou koulibaly 8zk4187M|edouard mendy 8zk2194|ismaila sarr 8zk1185S|franck kessie 8zk2183M|sebastien haller 7fk3190|nicolas pepe 8fk2183|thomas partey 8fk2185|inaki williams 8fk2186|ademola lookman 8qk1174|alex iwobi 8fk2180|riyad mahrez 4sk4179S|ismael bennacer 4sk4175|james rodriguez 4sk3180|darwin nunez 4tk3187|rodrigo bentancur 3sd3187|enner valencia 8zk2177
pervis estupinan 8zk2175|breel embolo 8fk2187M|sander berge 1sb2195|antonio nusa 7fk0180|anthony elanga 8fk1178|lucas bergvall 1cb0187|john mcginn 1sm4178|evan ferguson 1sl0188|matz sels 1sl2188|lois openda 7fk1177|dodi lukebakio 7fk1187|arthur vermeeren 2sl0180|zeno debast 1sb0191|hwang hee-chan 2nk1177e|antonee robinson 6fk2183|tyler adams 6fk2175|folarin balogun 7fk1178
pele 8ak0173M|diego maradona 4Ak0165H|johan cruyff 2nd0178S|ronaldo nazario 6zk0183M|zinedine zidane 3bk2185|franz beckenbauer 2nd0181|paolo maldini 3cd2186|ferenc puskas 2cd0172H|alfredo di stefano 2zl0178|garrincha 6sk0169|ronaldinho 6tk3182|lev yashin 2cd0189|eusebio 8ak0175M|gerd muller 2nd2176H|marco van basten 2nm0188|michel platini 2qd0178|zico 3nl0172
franco baresi 2sl0176|giuseppe meazza 2ck0169|gianluigi buffon 3cd3192|george best 2nk5175|bobby charlton 1zl0173|romario 6sk0167|ruud gullit 6Ak4191|thierry henry 8zk3188|rivaldo 6sk0186S|xavi 3sd2170|andres iniesta 1zd2171|luis suarez miramontes 2ck0175|oliver kahn 1cb0188M|lothar matthaus 2sd0174|karl-heinz rummenigge 1nb0182|alessandro nesta 3cd3187|fabio cannavaro 3zd2175M
gaetano scirea 2nd0178|roberto baggio 3tk5174|stanley matthews 1cd0175|peter schmeichel 1sb0193M|michael laudrup 2nm0183|andriy shevchenko 2sm1183|zlatan ibrahimovic 4tk5195MN|bobby moore 1sb0178|frank rijkaard 6Ak3190|dennis bergkamp 1sb0183|lilian thuram 8bk0182|raymond kopa 2cd0169|franck ribery 2zd4170|arjen robben 2bm2180S|edwin van der sar 2nd0197S|kaka 2nd0186
didi 8ak0174|carlos alberto 6ak0180|cafu 7ak1176|roberto carlos 6bk0168M|jairzinho 8Ak0173|mario kempes 3td0182|gabriel batistuta 3tl4185|omar sivori 3nk0163|luis figo 4ck3180|iker casillas 3sd3182|raul 3sd0180|fernando gento 2ck0171|ricardo zamora 2ck0186|philipp lahm 1sl1170|giacinto facchetti 2nm0188|dino zoff 3cd0182|andrea pirlo 2td7177|francesco totti 2sl2180|alessandro del piero 2sd2174
steven gerrard 1sm1183|alan shearer 1sm0183M|jimmy greaves 1cm0173|kenny dalglish 1nm0173|petr cech 1sl1196|pavel nedved 1tb0177|hristo stoichkov 3sk3178|gheorghe hagi 3sk0174|samuel eto'o 8zk1180|hugo sanchez 4Ak0175|lefter kucukandonyadis 3ck0169|metin oktay 3ck0182|eric cantona 2sd3188M|patrick vieira 8zk1193|marcel desailly 8zk0185M|jean-pierre papin 2nk0176|just fontaine 3ck0174
ruud van nistelrooy 2sk1188L|clarence seedorf 8bk1177M|jaap stam 1bm3191M|socrates 3Ak8192S|djalma santos 8ak0174|nilton santos 3ck0184|tostao 2nd0172|javier zanetti 2cd0178|juan roman riquelme 3sk1182|fernando redondo 3cd0186|daniel passarella 3nd0174|david villa 3sk4175|xabi alonso 2cl5183|fernando hierro 3sk0187|carles puyol 3Ad1178|david silva 3sk3170|emilio butragueno 2qb0170
sepp maier 2qd0185|michael ballack 2sk1189|jurgen kohler 2nd0186|matthias sammer 1sr0181|rudi voller 2Al4180|uwe seeler 1bl0169|giuseppe bergomi 3sk2185|paolo rossi 2nd0174|paul scholes 1sr2168|david beckham 2cb4183|frank lampard 2sd1184|wayne rooney 1zl4176H|gary lineker 2nd0177|rio ferdinand 6zk1189|john terry 1sl1187|gordon banks 1cd0185|kevin keegan 2Ak0173|ian rush 1nd4180|ryan giggs 3sk2179
denis law 1cb0175|allan simonsen 1nb0165|davor suker 2nd0183|nemanja vidic 2zd3190|didier drogba 8tk2189M|yaya toure 8zk0187M|enzo francescoli 3nd0181|henrik larsson 5zk1177|hakki yeten 2ck0178|claude makelele 8zk0174|laurent blanc 2nd0192|david trezeguet 3zk2190|robin van persie 2sk3186|patrick kluivert 7zk0188|ronald koeman 1sb0181|wesley sneijder 2zd2170|bebeto 5nk0177
adriano 6zk0189M|alex de souza 3zd1176|lucio 5sk0188|julio cesar 3sk3186|dida 8bk0196|marcelo 6Ak2174|maicon 8zk1184M|dani alves 5fk3172|hernan crespo 2nd1184|walter samuel 3sk1183|rui costa 3nk0180|deco 4sk2174|paulo futre 3Ak0175|ricardo carvalho 4sk1183|fernando torres 1cb1186|cesc fabregas 3sk3175|bastian schweinsteiger 1sb2183|andreas brehme 1nb0176|miroslav klose 1sd1184
jurgen klinsmann 1nb0181|mesut ozil 3sk2180SG|bernd schuster 1tb0181|walter zenga 3nd2188|filippo inzaghi 2nk0181|christian vieri 2zd1185M|gianfranco zola 2nd0168|gianluca zambrotta 2sd2181|gianluca vialli 2bd4180|michael owen 1zl0173|ashley cole 6fk2176|sol campbell 8zk0188M|peter shilton 1nd0183|bryan robson 1nm0178|paul gascoigne 1sl0177|glenn hoddle 1nm0185|roy keane 1zd4178
brian laudrup 1sb0186|jay-jay okocha 8zk0173|roger milla 8ak2176|abedi pele 8ak1174|cha bum-kun 3nk0179e|rafael marquez 4sk2183|carlos valderrama 5Ab4175|ivan cordoba 6zk0173|diego forlan 2cb1180|jose luis chilavert 3sk1188H|ivan zamorano 4sk0178|jari litmanen 2nd1181|tanju colak 3nk4176|hakan sukur 3sk1191|nihat kahveci 3zd3175|can bartu 2ck0183|ridvan dilmen 3nd0172|sergen yalcin 3nd1180|arda turan 3sk8177
tugay kerimoglu 3sk1175|rustu recber 3tk4187|emre belozoglu 3zk4171|hamit altintop 3zk4183|senol gunes 2nd0183|volkan demirel 2zd4191|bulent korkmaz 3sk0183|cemil turan 3nk0176|tuncay sanli 3sk1182|pascal nouma 8zk1187|daniel amokachi 8zk0179M|ilhan mansiz 3tk1183|mario jardel 5zk0188|pierre van hooijdonk 6zk1193|bafetimbi gomis 8bk3184M|moussa sow 8zk1180|demba ba 8zk1189M|gokhan gonul 3sk4177|selcuk inan 3sk4182|atiba hutchinson 8bk5187
gennaro gattuso 2cd7177|gary neville 1nm0180|robbie keane 2sd0175|hidetoshi nakata 3nk1175e|park ji-sung 3nk0178e|shunsuke nakamura 3nk0178e|keisuke honda 3sw0182e|freddie ljungberg 2zl1175|ole gunnar solskjaer 1sl0178|rene higuita 5Ak5175|jorge campos 4sk0168|cuauhtemoc blanco 4sk0177|tomas rosicky 1sm1178|nwankwo kanu 8zk0197S|michael essien 8zk0178M|john obi mikel 8zk0188|jan koller 1bl0202|dirk kuyt 1sb0184|per mertesacker 1sb0198S
ricardo bochini 2zd0168|roberto ayala 3nd0177|ubaldo fillol 3qk0181|preben elkjaer 1nd0183|zvonimir boban 2nd0181|robert pires 3nk3187|frank de boer 1sb0180|juninho pernambucano 4zk1179|dunga 3zl0177|claudio taffarel 2nl0181|juan sebastian veron 3zd4186|pablo aimar 3Ad0170|diego milito 3nk1183|vitor baia 3nk0185|jose antonio camacho 3nk0176|gianluca pagliuca 3zd1190|daniele de rossi 2sl7184|antonio di natale 3zk3170|luca toni 3nk1193|ian wright 8zk1175|david seaman 1nd4191|graeme souness 1qd4180|paul mcgrath 7zk1183|gheorghe popescu 2nd0185|robert prosinecki 1nb0182|dejan stankovic 2sd2181|alvaro recoba 3nk0179|marcelo salas 4nk0173|thomas brolin 1nb0178|sami hyypia 1cb1193|ariel ortega 4nk0170|gilberto silva 6sk1185|esteban cambiasso 2bd1178|pauleta 3nk1180|fernando morientes 3nk0186|gaizka mendieta 2sb1173|mario gomez 3ck2189|mark hughes 2qd0180|gordon strachan 1nr0168|karel poborsky 2Ad0174|darijo srna 2sd3182|sinisa mihajlovic 2nd0185|hossam hassan 4zk3181|ali daei 3nk4192|harry kewell 2nd1183|tim cahill 5zk1178|mark viduka 2nd1188H|landon donovan 2zd1173|shay given 1zd1185|georgi kinkladze 2nd0168|feyyaz ucar 3nk0180|metin tekin 3Ak4175
mark van bommel 2nd1187|juninho paulista 4nk0167|joan capdevila 2sd1182|michel salgado 3sd3174|damien duff 1zd1177|milan baros 2sd0184|mustapha hadji 5Ak4180|ahmed hassan 4nk1178|sami al-jaber 5nk4176|mark schwarzer 1zd1195|clint dempsey 2zd1185|tim howard 6bk6191|john arne riise 1sr0188|oguz cetin 3nd0178|aykut kocaman 3nd4177|yildiray basturk 3zk1168|fatih tekke 3nk1177|murat yakin 3sk1187|hakan yakin 3sk1180|shota arveladze 2zd0181|pablo zabaleta 2sl3178|roque santa cruz 3nd1191|nuno gomes 3tk1181|slaven bilic 2nd1188|okan buruk 3nk0170|alpay ozalan 3zk1188|hakan unsal 3nk0178|umit ozat 3zk1182|ergun penbe 3nd0180|tumer metin 3sk2176|mehmet aurelio 5zk1180|gokdeniz karadeniz 3nk1169|umit karan 3sk2183|ogun temizkanoglu 3nk0183|fatih akyel 3nk1180|necati ates 3zk1180|ugur boral 3sk1180
ismael saibari 6sk1189|willi orban 1zd3186|maximilian mittelstadt 1sl2180|matthias ginter 1cl1190|morten hjulmand 1sb2185|isco 3sk6176|jarrod bowen 1sm3175|rodrigo de paul 3zd4180|ibanez 4zk3185|evan ndicka 8fk1192|lewis hall 1sl0179|morgan gibbs-white 6fk1171|mason greenwood 6fk1181|ivan toney 7zk2185|kingsley coman 8fk2180|trincao 3sk1184|matheus nunes 5sk1183|inigo martinez 2sd4182|ivan provedel 2sd3192|palhinha 3sd4190|joey veerman 1sb1185|christoph baumgartner 1sl1180|vivian 2sd2184|sancet 2sm1188|juan musso 3sd3191|giuliano 3sd1173|ante budimir 2sd3190|balde 8fk0175|peter gulacsi 2nm2191|corentin tolisso 3sd4181|florian thauvin 2cl2179|marcos senesi 3sd4185|murillo 5sk1184|fabinho 5zk3188|igor thiago 6zk1191|daniel munoz 5sk2183|iliman ndiaye 7qk0180|andre-franck zambo anguissa 8zk3184|james garner 1sl1182|adam wharton 1sl0182|maxence lacroix 7fk1190|moussa diaby 8fk1170|mohamed simakan 7fk2187|pedro goncalves 3sd2173|danilo pereira 7zk3188|ricardo horta 3sk3173|senne lammens 1sb0193|koen casteels 1sb2197|yannick carrasco 3sk4181|christos tzolis 3sk2179|riccardo orsolini 3sd5183|moise kean 8zk2183|mattia zaccagni 3sd4177|domenico berardi 2zd4183|maximilian beier 1sl0185|castello lukeba 7qk0184|andrej kramaric 2nl1177|iago aspas 2sd2176|antony 5zw1174|abde 5sk1177|giovani lo celso 3sd4177
`,Mu=new Map;for(let s of ng.trim().split(/[|\n]/)){let e=s.lastIndexOf(" ");Mu.set(s.slice(0,e),s.slice(e+1))}var ig=s=>Mu.get(Jl(s));function Jl(s){return String(s).replace(/ı/g,"i").replace(/İ/g,"I").replace(/ø/gi,"o").replace(/ł/gi,"l").replace(/đ/gi,"d").replace(/ß/g,"ss").replace(/æ/gi,"ae").replace(/’/g,"'").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim()}function oo(s){let e=2166136261;for(let t of String(s))e^=t.charCodeAt(0),e=Math.imul(e,16777619);return()=>(e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296)}var sg={north:[9,1,.3,.7,.5],mixed:[6,1.5,.8,2,2],south:[4,5,.4,.4,.3],turkic:[2.5,7,.4,0,0],arab:[.6,5,3.5,.7,.2],latin:[2,5,2.5,1.2,.5],brazil:[2,3,3,2.4,1.4],carib:[.2,.8,2,4,3.5],africa:[0,.1,.6,4,6],east:[5,4,0,0,0]},rg={north:[4,12,13,17,23,24,25,35,36,37,40,42,43,44,46,49,50],mixed:[7,14,18,21,34,47,70,95,195],south:[1,8,9,10,20,22,26,27,38,39,45,51,219],turkic:[48,191],arab:[97,111,129,145,161,162,164,171,183],latin:[52,53,55,57,58,59,60,61,72,81,83,56],brazil:[54],carib:[80,82,85,87],east:[155,163,166,167]},bu={};for(let[s,e]of Object.entries(rg))for(let t of e)bu[t]=s;var ag={turkiye:48,england:14,brazil:54,france:18,germany:21,spain:45,italy:27,argentina:52,portugal:38,netherlands:34},og=[["skin_light",1.03,.98,.95],["skin_light",1.02,.95,.9],["skin_light",.99,.9,.81],["skin_light",.92,.8,.69],["skin_light",.82,.67,.54],["skin_light",.68,.52,.4],["skin_dark",1.75,1.72,1.68],["skin_dark",1.36,1.32,1.28],["skin_dark",1.02,.98,.96],["skin_dark",.8,.77,.76]],yu={k:"#17120f",d:"#2a1c14",m:"#4a3020",l:"#7a5636",b:"#b99459",r:"#a2562a",w:"#d9c08a",g:"#8b8782"},lg=["#f5f5f2","#16181c","#ff5a36","#d7ff3e","#23c4ff","#ff3d8b","#f3c64b","#f5f5f2"];function $l({name:s="",id:e=s,nationalityId:t,teamKey:n,age:i=26,role:r="mid"}={}){let a=oo("look"+(e??s)),o=L=>L[Math.floor(a()*L.length)],l=ig(s),c=t||ag[n]||0,h=bu[c]||(c>=96&&c<=149?"africa":"south"),u,f,m,g,_,p;if(l)[u,f,m,g]=l,u=+u,g=+g,_=+l.slice(4,7),p=l.slice(7);else{let L=sg[h],U=a()*L.reduce((Y,G)=>Y+G),B=0;for(;B<4&&(U-=L[B])>0;)B++;u=[o([1,1,2,2]),o([2,3,3]),o([4,5]),o([6,7]),o([8,8,9])][B],f=o(u>5?"zzffffqqaab":u>4?"ssnczfq":h==="east"?"nnnss":"sssssccnnnzt"),i>33&&a()<.3&&(f=o("zb")),m=u>3||h==="east"?"k":o(h==="north"?"dmlllbbr":h==="mixed"?"ddmmlb":"kkddm"),g=i<21?o([0,0,0,1]):o([0,0,1,2,3,4,5,7]),_=Math.round((r==="gk"?190:r==="def"?185:r==="fw"?182:179)+(a()+a()+a()-1.5)*9),p=(h==="east"?"e":"")+o(["","","L","R","J","N"])+o(["","","","M","S"])}let d=L=>p.includes(L)?1:0,S=(L,U=0)=>U+(a()*2-1)*L,M=u>5?.75+a()*.35:u===5?.35:0,v=d("e")?1.1:0,R={african:M,asian:v,caucasian:M||v?0:.5+a()*.3,old:Math.max(0,Math.min(.55,(i-27)*.035))+d("O")*.3,muscle:d("M")*.9+S(.15),slim:d("S")*.8,heavy:d("H")*.8,headWide:S(.22,d("R")*.3-d("L")*.2),headLong:S(.2,d("L")*.45-d("R")*.1),square:d("J")*.55+a()*.15,oval:a()*.3,round:d("R")*.5+a()*.12,diamond:a()*.25,faceFat:S(.18,d("R")*.25+d("H")*.4-d("S")*.25),noseWide:S(.45),noseLong:S(.4,d("N")*.5),noseHump:Math.max(0,S(.4,d("N")*.4)),noseOut:S(.3,d("N")*.3),noseUp:S(.25),nostrils:S(.25),jaw:S(.4,d("J")*.5),chinLong:S(.25,d("L")*.2),chinOut:S(.3,d("J")*.3),jawBones:S(.25,d("J")*.4),cheekBones:S(.5),cheekIn:a()*.35+d("S")*.2,eyesBig:S(.15,d("G")*.7),eyesApart:S(.2),eyesNarrow:.25+a()*.35,browDown:S(.35,.1),browAngle:S(.3),mouthWide:S(.4),lipsFull:S(.35),earsOut:a()*.5,earsBig:S(.25),forehead:S(.2,-.35),smile:.25+a()*.35};for(let L in R)Math.abs(R[L])<.02&&delete R[L];let A={b:[null,0,.1],z:[null,0,.92],f:["afro01",.16,1],q:["afro01",.42,1],a:["afro01",.68,1],A:["afro01",1,.9],s:["short01",.85+a()*.2,.6],n:["short02",.9,.5],c:["short04",1,.6],t:["ponytail01",1,.7]},[T,I,w]=A[f]||A.s,[y,...C]=og[u];return{known:!!l,dark:y==="skin_dark",tint:C,hair:T,volume:I,buzz:w,hairColor:yu[m]||yu.d,beard:g/9*.95,eye:u>3||"kd".includes(m)?0:o([0,1,1,2,3]),morphs:R,height:_/100,boots:o(lg)}}var cg=`
arsenal: sleeves e01a22 fff fff e01a22 fff|aston villa: sleeves 6b1238 95bfe5 fff 95bfe5 95bfe5|afc bournemouth: stripes d7141a 111 111 111 111|brentford: stripes e30613 fff 111 111 111|brighton & hove albion: stripes 0057b8 fff 0057b8 fff fff|chelsea: plain 034694 fff 034694 fff fff|coventry city: plain 6ab5e6 fff 6ab5e6 6ab5e6 fff|crystal palace: halves 1b458f c4122e 1b458f 1b458f f5c84b|everton: plain 00369c fff fff fff fff|fulham: plain fff 111 111 fff 111|hull city: stripes f5971d 111 111 f5971d 111|ipswich town: sleeves 3764a4 fff fff 3764a4 fff|leeds united: plain fff 1d428a fff fff ffcd00|liverpool: plain c8102e f6eb61 c8102e c8102e f6eb61|manchester city: plain 6cabdd fff fff 6cabdd fff|manchester united: plain da291c fbe122 fff 111 111|newcastle united: stripes 111 fff 111 111 fff|nottingham forest: plain dd0000 fff fff dd0000 fff|sunderland: stripes eb172b fff 111 111 fff|tottenham hotspur: plain fff 132257 132257 fff 132257
athletic club: stripes ee2523 fff 111 111 fff|atletico de madrid: stripes cb3524 fff 1b3d8f cb3524 1b3d8f|ca osasuna: plain c8102e 0a2342 0a2342 0a2342 0a2342|deportivo alaves: stripes 0a49a5 fff 0a49a5 0a49a5 fff|elche cf: chestband fff 05642c fff fff 05642c|fc barcelona: stripes 1d3a8a a50044 1d3a8a 1d3a8a edbb00|getafe cf: plain 005999 fff 005999 005999 fff|levante ud: stripes 2a4b9b b4053f 2a4b9b 2a4b9b fff|malaga cf: stripes 5fa8dc fff fff 5fa8dc fff|r. racing club: plain fff 0a8a42 111 fff 0a8a42|rayo vallecano: sash fff e53027 fff fff e53027|rc celta: plain 8ac3ee fff fff 8ac3ee fff|rc deportivo: stripes 2a6db5 fff 2a6db5 2a6db5 fff|rcd espanyol: stripes 1a7fd0 fff 1a7fd0 1a7fd0 fff|real betis: stripes 0bb363 fff fff 0bb363 fff|real madrid: plain fff c9a227 fff fff c9a227|real sociedad: stripes 0067b1 fff fff 0067b1 fff|sevilla fc: plain fff d4021d fff 111 d4021d|valencia cf: plain fff 111 111 fff ee7f1d|villarreal cf: plain ffe667 005187 ffe667 ffe667 005187
atalanta: stripes 1e71b8 111 111 111 fff|bologna: stripes a21c26 1a2f48 fff 1a2f48 fff|como: plain 1d4f9c fff 1d4f9c 1d4f9c fff|fiorentina: plain 5a2d91 fff 5a2d91 5a2d91 fff|frosinone: plain ffd800 004292 004292 ffd800 004292|genoa: halves a51e2c 14284b 14284b 14284b fff|inter milan: stripes 0068a8 111 111 111 fff|juventus: stripes fff 111 fff fff 111|lazio: plain 8bbfe6 fff fff fff 0b2a4a|ac milan: stripes d1121f 111 fff 111 fff|napoli: plain 12a0d7 fff fff 12a0d7 fff|parma: plain fff ffd200 fff fff 1b4094|roma: plain 8e1f2f f0bc42 8e1f2f 111 f0bc42|sassuolo: stripes 00a752 111 111 111 fff|torino: plain 8a1e03 fff fff 8a1e03 fff|udinese: stripes fff 111 111 fff 111|venezia: plain 111 f28c28 111 111 0a7a3b|cagliari: halves a5162b 0b2348 0b2348 0b2348 fff|lecce: stripes ffd100 d8232a 1f3f8f 1f3f8f fff|hellas verona: plain 003c80 ffe500 003c80 003c80 ffe500
bayern munich: plain dc052d fff dc052d dc052d fff|borussia dortmund: plain fde100 111 111 fde100 111|bayer leverkusen: plain e32221 111 e32221 e32221 111|rb leipzig: plain fff dd0741 dd0741 fff dd0741|vfb stuttgart: chestband fff e32219 fff fff e32219|eintracht frankfurt: plain 141414 e1000f 141414 141414 fff|tsg hoffenheim: plain 1c63b7 fff 1c63b7 1c63b7 fff|sc freiburg: plain d0111b 111 111 d0111b fff|mainz 05: plain c3141e fff fff c3141e fff|fc augsburg: plain fff ba3733 fff fff 46714d|werder bremen: plain 1d9053 fff fff 1d9053 fff|borussia monchengladbach: plain fff 111 fff fff 00a24f|1. fc koln: plain fff ed1c24 ed1c24 fff ed1c24|union berlin: plain d4011d ffe600 fff d4011d ffe600|hamburger sv: plain fff 0a3f86 dc1f26 0a3f86 0a3f86|schalke 04: plain 004d9d fff fff 004d9d fff|sv elversberg: plain fff 111 111 fff 111|sc paderborn 07: plain 005ca8 111 111 005ca8 fff
paris saint-germain: band 0a1f44 da291c 0a1f44 0a1f44 fff|olympique marseille: plain fff 2faee0 fff fff 2faee0|olympique lyonnais: plain fff 14387f fff fff da291c|as monaco: sash e63031 fff e63031 e63031 fff|losc lille: plain e01e13 fff 20325f e01e13 20325f|ogc nice: stripes e00a16 111 111 111 fff|stade rennais: plain e13327 111 111 111 111|rc lens: stripes fff200 e2001a 111 e2001a 111|rc strasbourg: plain 009fe3 fff fff 009fe3 fff|fc nantes: plain fcd405 00854a fcd405 fcd405 00854a|montpellier hsc: plain 1c3f7d ee7623 1c3f7d 1c3f7d ee7623|toulouse fc: plain 5d2e8c fff 5d2e8c 5d2e8c fff|stade brestois: plain ed1c24 fff fff ed1c24 fff|stade de reims: sleeves ed1c24 fff fff ed1c24 fff|fc lorient: plain f58113 111 111 f58113 111|fc metz: plain 6e0f12 fff fff 6e0f12 fff|angers sco: stripes fff 111 111 111 111|aj auxerre: plain fff 0056a5 fff fff 0056a5
galatasaray: halves a90432 fdb912 a90432 a90432 fdb912|fenerbahce: stripes 002d72 ffed00 fff 002d72 ffed00|besiktas: stripes fff 111 111 fff 111|trabzonspor: stripes 811a3c 4aa7de 811a3c 811a3c 4aa7de|basaksehir: plain f26a21 14305d f26a21 f26a21 14305d|goztepe: stripes fcd20f e2231a e2231a fcd20f e2231a|samsunspor: plain e4032e fff e4032e e4032e fff|konyaspor: plain 0a8f3c fff 0a8f3c 0a8f3c fff|caykur rizespor: stripes 0a7a3b 1277c4 0a7a3b 0a7a3b fff|kocaelispor: stripes 0b7f3a 111 111 0b7f3a fff|gaziantep fk: stripes d8141c 111 111 111 fff|alanyaspor: halves f47b20 00853f f47b20 f47b20 00853f|kasimpasa: plain 0f3e8c fff 0f3e8c 0f3e8c fff|eyupspor: stripes 5a2a82 ffdd00 5a2a82 5a2a82 ffdd00|genclerbirligi: halves d6001c 111 111 d6001c 111|erzurumspor fk: plain 1f5fae fff fff 1f5fae fff|amed sk: stripes d3161e 0c8b3f d3161e d3161e fff|corum fk: stripes d5121c 111 111 d5121c fff
canada: plain d80621 fff d80621 d80621 fff|mexico: plain 006847 ce1126 fff ce1126 fff|usa: plain fff b22234 1f2f5c fff 1f2f5c|argentina: stripes fff 75aadb 111 fff 111|bolivia: plain 0a7a36 fff fff 0a7a36 fde100|brazil: plain fedd00 009b3a 0a4da2 fff 009b3a|colombia: plain fcd116 003087 003087 ce1126 003087|ecuador: plain ffdd00 0b3a8d 0b3a8d d52b1e 0b3a8d|paraguay: stripes d52b1e fff 0038a8 0038a8 0038a8|uruguay: plain 5cbfeb 111 111 111 fff|australia: plain ffcd00 00843d 00843d fff 00843d|iran: plain fff da0000 fff fff 239f40|iraq: plain 0b8a43 fff 0b8a43 0b8a43 fff|japan: plain 0b1f6b fff 0b1f6b 0b1f6b e60012|jordan: plain fff ce1126 fff fff ce1126|qatar: plain 7a1537 fff 7a1537 7a1537 fff|saudi: plain 006c35 fff 006c35 006c35 fff|southkorea: plain e2231a 111 111 e2231a 111|uzbekistan: plain fff 0099b5 fff fff 0099b5|algeria: plain fff 006233 fff fff 006233|capeverde: plain 003893 cf2027 003893 003893 fff|egypt: plain ce1126 111 111 ce1126 fff|ghana: plain fff 111 fff fff fcd116|ivorycoast: plain ff8200 009a44 ff8200 ff8200 fff|morocco: plain c1272d 006233 006233 c1272d 006233|nigeria: plain 078a45 fff fff 078a45 fff|senegal: plain fff 00853f fff fff fdef42|southafrica: plain ffb81c 007749 007749 ffb81c 007749|tunisia: plain e70013 fff e70013 e70013 fff|cameroon: plain 007a5e ce1126 ce1126 fcd116 fcd116|costarica: plain ce1126 fff 002b7f fff 002b7f|curacao: plain 002b7f f9e814 002b7f 002b7f f9e814|haiti: plain 00209f d21034 00209f 00209f fff|honduras: plain fff 0073cf fff fff 0073cf|jamaica: plain fed100 009b3a 111 fed100 111|panama: plain da121a fff da121a da121a fff|england: plain fff 0a1f44 0a1f44 fff cf081f|france: plain 1a2a5e fff fff ed2939 ed2939|germany: plain fff 111 111 fff dd0000|netherlands: plain f36c21 111 fff f36c21 111|norway: plain ba0c2f 00205b fff 00205b 00205b|portugal: plain c4142b 046a38 046a38 c4142b 046a38|scotland: plain 0b1f4b fff fff 0b1f4b fff|spain: plain c60b1e ffc400 1a2c57 1a2c57 ffc400|sweden: plain fecc02 006aa7 006aa7 fecc02 006aa7|switzerland: plain d52b1e fff fff d52b1e fff|turkiye: plain e30a17 fff e30a17 e30a17 fff|belgium: plain c8102e 111 c8102e c8102e fdda24|italy: plain 0f52a5 fff fff 0f52a5 fff
`,rr=s=>"#"+(s.length===3?[...s].map(e=>e+e).join(""):s),jl=new Map;for(let s of cg.trim().split(/[|\n]/)){let[e,t]=s.split(/: /),[n,i,r,a,o,l]=t.split(" ");jl.set(e,{pattern:n,main:rr(i),trim:rr(r),shorts:rr(a),socks:rr(o),accent:rr(l||r)})}function Si(s,e){let t=new _e(s).convertLinearToSRGB(),n=new _e(e).convertLinearToSRGB();return Math.hypot((t.r-n.r)*1,(t.g-n.g)*1.2,(t.b-n.b)*.8)}function Kl(s,e){return jl.get(Jl(s.name))||jl.get(s.key)||{pattern:"plain",main:e.main,trim:e.trim,shorts:e.main,socks:e.main,accent:e.trim}}var hg=(s,e,t)=>"#"+new _e(s).lerp(new _e(e),t).getHexString();function ug(s){let e=rs(s.main)>.45,t=sr(s.trim,e?"#1b2437":"#fff")>1.6?s.trim:s.main;return e?{pattern:"plain",main:"#1b2437",trim:t,shorts:"#1b2437",socks:"#1b2437",accent:t}:{pattern:"plain",main:"#f4f5f2",trim:s.main,shorts:"#f4f5f2",socks:"#f4f5f2",accent:s.main}}var lo=s=>["stripes","halves","hoops","checks"].includes(s.pattern)?hg(s.main,s.trim,.5):s.main;function Su(s,e){let t=(c,h)=>Si(lo(c),lo(h))<.42||Si(c.main,h.main)<.3,n=e;t(s,n)&&(n=ug(e),t(s,n)&&(n={pattern:"plain",main:"#ffe14d",trim:"#1b2437",shorts:"#1b2437",socks:"#ffe14d",accent:"#1b2437"}));let i=[lo(s),s.main,lo(n),n.main,"#3f8f45"],r=["#c7f23c","#ff8a1f","#23c7d9","#8a4fd8","#2b2e35","#ff5fa2"],a=c=>Math.min(...i.map(h=>Si(c,h))),o=r.sort((c,h)=>a(h)-a(c)),l=c=>({pattern:"plain",main:c,trim:rs(c)>.25?"#14181f":"#f2f4ee",shorts:c,socks:c,accent:c,keeper:!0});return{blue:s,red:n,blueGk:l(o[0]),redGk:l(o[1])}}function wu(s){let e=s.pattern==="halves",t=e?[s.main,s.trim]:[s.main],n=[s.accent,s.trim,"#ffffff","#10131a"].map(a=>[Math.min(...t.map(o=>sr(o,a))),a]),[i,r]=n.find(([a])=>a>(e?2.6:3.4))||n.sort((a,o)=>o[0]-a[0])[0];return{color:r,outline:["plain","sleeves","fade"].includes(s.pattern)&&i>3?"":rs(r)>.3?"#10131a":"#ffffff"}}var os=.1,Ql=.085,ls=s=>(s-500)*os,cs=s=>(s-310)*os,mt={x:43,z:25},as={half:6.5,height:3.42,depth:3.4},ec=`
float sh1(float n){return fract(sin(n*127.1)*43758.5453);}
float sh2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float sn2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(sh2(i),sh2(i+vec2(1,0)),f.x),mix(sh2(i+vec2(0,1)),sh2(i+vec2(1,1)),f.x),f.y);}`,Eu={night:{sky:["#050a18","#13233f"],hemi:["#d5e4ff","#40583c",1.55],sun:["#fff8ea",2.5,[-16,42,26]],fill:["#cfe0ff",1.15,[22,30,-26]],grass:1,crowd:.62,lamps:1,exposure:1.02,stars:1},day:{sky:["#2f74c8","#bfdcf2"],hemi:["#e6f1ff","#5f7d4d",1.7],sun:["#fff1d4",3.5,[-24,40,18]],fill:["#dbe8ff",.5,[20,26,-20]],grass:1.04,crowd:.95,lamps:0,exposure:.95,stars:0},dusk:{sky:["#27406f","#f0a56a"],hemi:["#ffe2cc","#4c5e3e",1.5],sun:["#ffd9a8",2.7,[-30,26,14]],fill:["#c5d4ff",1,[22,28,-24]],grass:1,crowd:.75,lamps:.8,exposure:1,stars:0}};function fg(){let s=new Ct({color:"#fff",roughness:1,metalness:0}),e=s.userData.uniforms={uGrass:{value:1}};s.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=(modelMatrix*vec4(position,1.)).xz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vP;uniform float uGrass;`+ec+`
      float ln(float d,float w,float a){return 1.-smoothstep(w-a,w+a,abs(d));}
      float box(vec2 p,vec2 c,vec2 h,float w,float a){vec2 q=abs(p-c)-h;return 1.-smoothstep(w-a,w+a,abs(max(q.x,q.y)+0.*length(max(q,0.))));}`).replace("#include <map_fragment>",`
        vec2 p=vP;float dist=length(vViewPosition);
        float a=max(fwidth(p.x),fwidth(p.y))*.75+.006,w=.064;
        bool inside=abs(p.x)<43.&&abs(p.y)<25.;
        // Mowing pattern: light and dark bands plus a faint cross cut.
        float band=smoothstep(-.06,.06,sin((p.x+43.)/9.5555*3.14159));
        float cross_=smoothstep(-.06,.06,sin((p.y+25.)/8.3333*3.14159));
        float n=sn2(p*.55)*.5+sn2(p*2.3)*.3+sn2(p*vec2(9.,7.))*.2,fine=sn2(p*vec2(58.,31.));
        float blades=sn2(p*vec2(170.,64.))*(1.-smoothstep(8.,34.,dist));
        vec3 g=mix(vec3(.050,.170,.036),vec3(.080,.240,.050),inside?band*.78+cross_*.22:.35);
        g*=.80+.26*n+.13*fine+.22*blades*step(.01,1.-dist/34.);
        g=mix(g,vec3(.17,.17,.07),.10*smoothstep(.55,.85,sn2(p*.23+9.))*(inside?1.:.3));
        // Worn turf in front of both goals.
        vec2 gm=vec2(abs(p.x)-41.,p.y);g=mix(g,vec3(.16,.14,.07),.33*exp(-dot(gm*vec2(.5,.22),gm*vec2(.5,.22)))*smoothstep(.3,.7,n));
        float l=0.;vec2 q=vec2(abs(p.x),p.y);
        l=max(l,box(p,vec2(0.),vec2(43.,25.),w,a));
        l=max(l,ln(p.x,w,a)*step(abs(p.y),25.));
        l=max(l,ln(length(p)-7.4,w,a));
        l=max(l,1.-smoothstep(.2-a,.2+a,length(p)));
        l=max(l,box(q,vec2(43.-7.1,0.),vec2(7.1,12.2),w,a)*step(q.x,43.05));
        l=max(l,box(q,vec2(43.-2.9,0.),vec2(2.9,6.8),w,a)*step(q.x,43.05));
        l=max(l,1.-smoothstep(.18-a,.18+a,length(q-vec2(33.5,0.))));
        l=max(l,ln(length(q-vec2(33.5,0.))-7.4,w,a)*step(q.x,28.8));
        l=max(l,ln(length(vec2(q.x,abs(q.y))-vec2(43.,25.))-1.1,w,a)*step(q.x,43.)*step(abs(q.y),25.));
        g=mix(g,vec3(.78,.82,.77)*(.86+.2*fine),clamp(l,0.,1.)*.93);
        // Hard apron beyond the grass.
        float out_=max(abs(p.x)-51.,abs(p.y)-30.5);g=mix(g,vec3(.045,.05,.06)*(.8+.3*n),smoothstep(-.05,.05,out_));
        diffuseColor.rgb=g*uGrass;`)};let t=new Je(new Jt(190,150).rotateX(-Math.PI/2),s);return t.receiveShadow=!0,t}function dg(){let s=document.createElement("canvas");s.width=s.height=64;let e=s.getContext("2d");e.strokeStyle="#fff",e.lineWidth=5,e.strokeRect(0,0,64,64);let t=new tn(s);return t.wrapS=t.wrapT=ci,t.anisotropy=4,t}var co=class{constructor(e,t){this.side=e,this.group=new Tt,this.hit={value:new nt(0,1.5,0,0)};let n=new Ct({color:"#f7f7f5",roughness:.35}),i=.13,r=as.height,a=as.half,o=as.depth,l=(m,g,_,p,d,S=i)=>{let M=new Je(new Ji(S,S,m,14),n);M.position.set(g,_,p),d&&M.rotation.set(...d),M.castShadow=!0,this.group.add(M)};l(r,0,r/2,-a),l(r,0,r/2,a),l(a*2+i*2,0,r,0,[Math.PI/2,0,0]);for(let m of[-1,1])l(o,o/2,.05,m*a,[0,0,Math.PI/2],.05),l(1.25,.62,r,m*a,[0,0,Math.PI/2],.05),l(Math.hypot(o-1.25,r),1.25+(o-1.25)/2,r/2,m*a,[0,0,Math.atan2(o-1.25,r)],.05);l(a*2,o,.05,0,[Math.PI/2,0,0],.05),l(a*2,1.25,r,0,[Math.PI/2,0,0],.05);let c=new Zt({map:t,transparent:!0,opacity:.62,side:bt,depthWrite:!1,alphaTest:.02,color:"#eef3f0"});c.onBeforeCompile=m=>{m.uniforms.uHit=this.hit,m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
uniform vec4 uHit;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float hd=distance(position,uHit.xyz);transformed.x+=uHit.w*exp(-hd*hd*.35);transformed.y-=.02*sin(position.z*4.);`)};let h=(m,g,_,p,d,S)=>{let M=[],v=[],R=[],A=m.clone(),T=m.distanceTo(g)/.24,I=m.distanceTo(p)/.24;for(let C=0;C<=S;C++)for(let L=0;L<=d;L++){let U=L/d,B=C/S;A.copy(m).lerp(g,U).lerp(p.clone().lerp(_,U),B),M.push(A.x,A.y,A.z),v.push(U*T,B*I)}for(let C=0;C<S;C++)for(let L=0;L<d;L++){let U=C*(d+1)+L;R.push(U,U+1,U+d+1,U+1,U+d+2,U+d+1)}let w=new _t;w.setAttribute("position",new it(M,3)),w.setAttribute("uv",new it(v,2)),w.setIndex(R);let y=new Je(w,c);y.frustumCulled=!1,y.renderOrder=2,this.group.add(y)},u=(m,g,_)=>new k(m,g,_),f=1.25;h(u(o,0,-a),u(o,0,a),u(f,r,a),u(f,r,-a),26,9),h(u(0,r,-a),u(0,r,a),u(f,r,a),u(f,r,-a),12,2);for(let m of[-1,1])h(u(0,0,m*a),u(o,0,m*a),u(f,r,m*a),u(0,r,m*a),6,8);this.group.position.x=e*mt.x,e<0&&(this.group.rotation.y=Math.PI),this.k=0,this.t=9}strike(e,t,n){this.hit.value.set(2.2,e,this.side<0?-t:t,0),this.k=Math.min(1.3,n),this.t=0}update(e){this.t+=e,this.hit.value.w=this.t>3?0:this.k*Math.exp(-this.t*2.2)*(this.t<.12?this.t/.12:Math.cos((this.t-.12)*9)*.6+.4)}};function pg(s){let e=[],t=[],n=[],i=[],r=[],a=(g,_,p,d,S,M,v,R,A)=>{let T=e.length/3;e.push(g,S,_,p,S,d,p,S+M,d,g,S+M,_),t.push(0,0,v,0,v,1,0,1),n.push(R,R,R,R),i.push(A,A,A,A),r.push(T,T+1,T+2,T,T+2,T+3)},c=0,h=(g,_,p,d,S,M)=>{for(let v=0;v<_;v++,c++){let R=p+v*S,A=d+v*M;if(g==="far"){let T=47+v*.3;a(-T,-R,T,-R,A,1.5,2*T/.84,c,0)}if(g==="near"){let T=47+v*.3;a(T,R,-T,R,A,1.5,2*T/.84,c,0)}if(g==="left"||g==="right"){let T=g==="left"?-1:1,I=26+v*.3;a(T*R,T<0?I:-I,T*R,T<0?-I:I,A,1.5,2*I/.84,c,T)}}},u=new Tt,f=()=>{let g=new _t;g.setAttribute("position",new it(e.splice(0),3)),g.setAttribute("uv",new it(t.splice(0),2)),g.setAttribute("row",new it(n.splice(0),1)),g.setAttribute("side",new it(i.splice(0),1)),g.setIndex(r.splice(0));let _=new Je(g,m);return _.frustumCulled=!1,u.add(_),_},m=new Vt({uniforms:s,vertexShader:`
      attribute float row,side;varying vec2 vU;varying float vRow,vSide,vX,vFog;
      void main(){vU=uv;vRow=row;vSide=side;vX=position.x;vec4 mv=modelViewMatrix*vec4(position,1.);vFog=-mv.z;gl_Position=projectionMatrix*mv;}`,fragmentShader:`
      varying vec2 vU;varying float vRow,vSide,vX,vFog;uniform float uTime,uBlue,uRed,uLight;uniform vec3 uC[4];`+ec+`
      void main(){
        float row=floor(vRow+.5),cell=floor(vU.x),h=sh2(vec2(cell,row)),h2=sh2(vec2(cell+31.,row*1.7)),h3=sh2(vec2(row+5.,cell*.7));
        // Home fans fill the left and most of the far side, visitors the right end.
        float away=step(vSide*30.+vX+(h3-.5)*7.,24.)<.5?1.:0.,mood=mix(uBlue,uRed,away);
        float jump=abs(sin(uTime*(5.2+h*2.6)+h2*6.283))*mood*.17*step(.18,h3)+.02*sin(uTime*1.3+h*20.);
        vec2 p=vec2(fract(vU.x)+.05*(h-.5),vU.y*1.5-jump);float a=fwidth(vU.y)*1.5+.01;
        vec3 seat=mix(uC[0],uC[2],away)*.16+.02;vec3 col=seat*(.5+.5*smoothstep(.0,.5,vU.y));
        float here=step(h,.965);
        vec3 shirt=h2<.52?mix(uC[0],uC[2],away):h2<.70?mix(uC[1],uC[3],away):h2<.80?vec3(.75):h2<.90?vec3(.05,.06,.08):vec3(.10,.16,.30)+h*.2;
        vec3 skin=mix(vec3(.72,.48,.35),vec3(.22,.11,.07),step(.8,h3)*.9),hair=h<.6?vec3(.03,.022,.018):h<.85?vec3(.12,.07,.035):vec3(.35,.24,.11);
        float body=(1.-smoothstep(.30-a,.30+a,abs(p.x-.5)*(1.+max(0.,p.y-.55)*1.6)))*(1.-smoothstep(.72-a,.72+a,p.y));
        float head=1.-smoothstep(.115-a,.115+a,length((p-vec2(.5,.86))*vec2(1.,.82)));
        float up=smoothstep(.25,.8,mood)*step(.45,h2);
        float arm=up*(1.-smoothstep(.055-a,.055+a,abs(abs(p.x-.5)-.27-.05*sin(uTime*6.+h*9.))))*step(.5,p.y)*step(p.y,1.16);
        col=mix(col,mix(shirt,skin,step(.93,p.y)),arm*here);
        col=mix(col,shirt*(.62+.38*smoothstep(.1,.6,p.y)),body*here);
        col=mix(col,mix(skin,hair,step(.89+.03*h,p.y)),head*here);
        // Scarves held up and the odd camera flash.
        col=mix(col,mix(mix(uC[1],uC[0],step(.5,fract(p.x*3.))),mix(uC[3],uC[2],step(.5,fract(p.x*3.))),away),here*up*step(.80,h3)*step(1.0,p.y)*step(p.y,1.14));
        float any=max(max(body,head),arm)*here;if(any<.35&&p.y+jump>.36)discard;
        float shade=.45+.55*smoothstep(0.,14.,vRow<20.?vRow+6.:vRow-14.);
        float flash=step(.9996,sh2(vec2(cell*1.3,row+floor(uTime*5.)*.37)))*step(.03,mood);
        gl_FragColor=vec4(col*shade*uLight+flash*vec3(1.6,1.7,2.),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});return h("far",15,33.5,1.6,1.05,.66),h("far",15,50.5,14.2,1,.82),h("left",15,54.5,1.6,1.05,.66),h("left",13,71.5,14.2,1,.82),h("right",15,54.5,1.6,1.05,.66),h("right",13,71.5,14.2,1,.82),f(),h("near",15,33.5,1.6,1.05,.66),h("near",15,50.5,14.2,1,.82),u.near=f(),u.near.visible=!1,u}function mg(){let s=new Tt,e=new Tt,t=new Ct({color:"#2a313b",roughness:.95}),n=new Ct({color:"#12161d",roughness:.8,side:bt}),i=new Ct({color:"#39424f",roughness:.6,metalness:.2,side:bt}),r=(l,c,h,u,f,m,g,_,p=s)=>{let d=new Je(new Dn(l,h,c),_);return d.position.set(u,f,m),d.rotation.y=g||0,p.add(d),d},a=(l,c,h,u,f,m,g)=>{let _=new _t,p=[[-l,h,c],[l,h,c],[l,f,u],[-l,f,u]].flatMap(d=>m(...d));_.setAttribute("position",new it(p,3)),_.setIndex([0,1,2,0,2,3]),_.computeVertexNormals(),g.add(new Je(_,n))},o=[];for(let[l,c,h,u]of[["far",56,0,s],["near",56,0,e],["left",34,21,s],["right",34,21,s]]){let f=(p,d,S)=>l==="far"?[p,d,-S]:l==="near"?[p,d,S]:[l==="left"?-S-h:S+h,d,p],m=h?Math.PI/2:0,g=(p,d,S,M,v,R,A)=>{let T=f(M,v,R);return r(p,d,S,T[0],T[1],T[2],m,A,u)};a(c,33.2,.9,49.2,11.2,f,u),a(c,50.2,13.6,66,26.4,f,u),g(c*2,.4,1.7,0,.85,32.9,t),g(c*2,.5,2.1,0,12.7,49.9,t),g(c*2,.5,34,0,16,67,n);let _=g(c*2+8,25,.5,0,32.4,55.5,i);l==="far"&&(_.rotation.x=.06),l==="near"&&(_.rotation.x=-.06),h&&(_.rotation.z=l==="left"?-.06:.06),g(c*2+8,.5,1.6,0,31.6,43.2,i);for(let p=-c+6;p<=c-6;p+=8.2)o.push([...f(p,30.7,42.8),m,l]);for(let p=-c+4;p<=c;p+=17)g(.35,.35,20,p,22,60,i)}return{group:s,near:e,lamps:o}}function gg(){let s=document.createElement("canvas");s.width=s.height=128;let e=s.getContext("2d"),t=e.createRadialGradient(64,64,2,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.12,"rgba(236,244,255,.75)"),t.addColorStop(.4,"rgba(190,215,255,.16)"),t.addColorStop(1,"rgba(180,205,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new tn(s)}function _g(){let s=document.createElement("canvas");s.width=2048,s.height=64;let e=new tn(s);e.wrapS=ci,e.colorSpace=yt,e.anisotropy=8;let t=new Zt({map:e,toneMapped:!1}),n=new Ct({color:"#15191f"}),i=new Tt,r=(o,l,c,h)=>{let f=new Jt(o,1.15),m=f.attributes.uv;for(let p=0;p<m.count;p++)m.setX(p,m.getX(p)*o/36);let g=new Je(f,t);g.position.set(l,1.15/2+.05,c),g.rotation.y=h,i.add(g);let _=new Je(new Dn(o,1.15+.1,.2),n);_.position.set(l-Math.sin(h)*.12,1.15/2,c-Math.cos(h)*.12),_.rotation.y=h,_.castShadow=!0,i.add(_)};return r(90,0,-29.2,0),r(20,-49.4,17.6,Math.PI/2),r(20,-49.4,-17.6,Math.PI/2),r(20,49.4,17.6,-Math.PI/2),r(20,49.4,-17.6,-Math.PI/2),r(12,-49.4,0,Math.PI/2),r(12,49.4,0,-Math.PI/2),{group:i,write:(o,l)=>{let c=s.getContext("2d"),h=["M\u0130N\u0130 SAHA",o[0],"FUTBOL SEN\u0130N SAHANDA",o[1]],u=2048/h.length;h.forEach((f,m)=>{let[g,_]=m%2?l[m>>1]:m?["#0d1a14","#c5fa75"]:["#c5fa75","#13231a"];c.fillStyle=g,c.fillRect(m*u,0,u,64),c.fillStyle=_,c.font="900 42px Arial,Helvetica,sans-serif",c.textAlign="center",c.textBaseline="middle",c.fillText(f.toLocaleUpperCase("tr"),m*u+u/2,35,u-40)}),c.fillStyle="rgba(0,0,0,.16)";for(let f=0;f<64;f+=4)c.fillRect(0,f,2048,1);e.needsUpdate=!0},texture:e}}function xg(){let s=new Ct({color:"#fff",roughness:.38});s.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=normalize(position);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <map_fragment>",`
        vec3 o=normalize(vO);float b1=-1.,b2=-1.;vec3 v1=vec3(0.);
        for(int i=0;i<12;i++){float s1=mod(float(i),2.)<.5?1.:-1.,s2=mod(floor(float(i)/2.),2.)<.5?1.:-1.;vec3 v=vec3(0.,s1,s2*1.618034);int ax=i/4;v=ax==0?v:ax==1?v.zxy:v.yzx;v=normalize(v);float d=dot(o,v);if(d>b1){b2=b1;b1=d;v1=v;}else if(d>b2)b2=d;}
        vec3 t=normalize(cross(v1,abs(v1.y)<.9?vec3(0,1,0):vec3(1,0,0))),e=o-v1*b1;float an=atan(dot(e,cross(v1,t)),dot(e,t));
        float edge=.927+.012*cos(an*5.);float pent=smoothstep(edge-.006,edge+.006,b1);
        float seam=(1.-smoothstep(.0,.014,abs(b1-b2)))*(1.-pent)*.55;
        diffuseColor.rgb=mix(mix(vec3(.93,.94,.92),vec3(.30,.32,.33),seam),vec3(.035,.045,.07),pent);`)};let e=new Je(new $i(1,28,20),s);return e.castShadow=!0,e}var ho=class{constructor(e){this.scene=e,this.time=0,this.crowdUniforms={uTime:{value:0},uBlue:{value:.1},uRed:{value:.1},uLight:{value:.6},uC:{value:[0,1,2,3].map(()=>new _e("#fff"))}},this.ground=fg(),e.add(this.ground);let t=dg();this.goals={"-1":new co(-1,t),1:new co(1,t)},e.add(this.goals[-1].group,this.goals[1].group),this.crowd=pg(this.crowdUniforms),e.add(this.crowd);let n=mg();e.add(n.group,n.near),this.near=n.near,n.near.visible=!1,this.boards=_g(),e.add(this.boards.group);let i=new zs(new Jt(4.6,1.1),new Zt({color:"#fff",side:bt,toneMapped:!1}),n.lamps.length),r=new gt,a=new Xi({map:gg(),transparent:!0,depthWrite:!1,blending:qs,toneMapped:!1});this.halos=new Tt,this.nearHalos=new Tt,n.lamps.forEach(([l,c,h,u,f],m)=>{if(r.position.set(l,c,h),r.lookAt(0,6,0),r.updateMatrix(),i.setMatrixAt(m,r.matrix),m%2===0){let g=new Ls(a);g.position.set(l*.995,c,h*.995),g.scale.setScalar(15),(f==="near"?this.nearHalos:this.halos).add(g)}}),this.lamps=i,this.halo=a,e.add(i,this.halos,this.nearHalos),this.flags=[];let o=new Ct({color:"#f2e54a"});this.flagMat=new Ct({color:"#e5283c",side:bt});for(let l of[-1,1])for(let c of[-1,1]){let h=new Je(new Ji(.045,.045,2.3,8),o);h.position.set(l*mt.x,1.15,c*mt.z),h.castShadow=!0;let u=new Je(new Jt(.8,.52,8,1).translate(.4,0,0),this.flagMat);u.position.set(l*mt.x,2,c*mt.z),u.castShadow=!0,e.add(h,u),this.flags.push(u)}this.sky=new Je(new $i(300,24,16),new Vt({side:It,depthWrite:!1,uniforms:{a:{value:new _e},b:{value:new _e},stars:{value:0}},vertexShader:"varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 v;uniform vec3 a,b;uniform float stars;"+ec+`void main(){float h=clamp(v.y*1.5,0.,1.);vec3 c=mix(b,a,pow(h,.55));vec2 g=vec2(atan(v.z,v.x)*70.,v.y*90.);c+=stars*step(.9965,sh2(floor(g)))*(1.-smoothstep(.1,.45,length(fract(g)-.5)))*.8*h;gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`})),e.add(this.sky),this.hemi=new Ws,this.sun=new ji,this.fill=new ji,e.add(this.hemi,this.sun,this.sun.target,this.fill),this.sun.castShadow=!0,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.04,this.ball=xg(),e.add(this.ball),this.setTime("night")}setTime(e){let t=this.preset=Eu[e]||Eu.night,n=this.sky.material.uniforms;n.a.value.set(t.sky[0]),n.b.value.set(t.sky[1]),n.stars.value=t.stars,this.hemi.color.set(t.hemi[0]),this.hemi.groundColor.set(t.hemi[1]),this.hemi.intensity=t.hemi[2],this.sun.color.set(t.sun[0]),this.sun.intensity=t.sun[1],this.fill.color.set(t.fill[0]),this.fill.intensity=t.fill[1],this.fill.position.set(...t.fill[2]),this.ground.material.userData.uniforms.uGrass.value=t.grass,this.crowdUniforms.uLight.value=t.crowd,this.halo.opacity=.75*t.lamps,this.lamps.material.color.setScalar(t.lamps?1:.55)}setTeams(e,t,n){let i=this.crowdUniforms.uC.value;i[0].set(e.blue.main),i[1].set(e.blue.trim),i[2].set(e.red.main),i[3].set(e.red.trim);for(let r of i).2126*r.r+.7152*r.g+.0722*r.b<.012&&r.addScalar(.02);this.boards.write(t,[[e.blue.main,n[0]],[e.red.main,n[1]]]),this.flagMat.color.set(e.blue.main)}showNear(e){this.near.visible=this.crowd.near.visible=this.nearHalos.visible=e}focus(e,t,n){let i=this.sun,r=this.preset.sun[2],a=i.shadow.camera,o=n/64;e=Math.round(e/o)*o,t=Math.round(t/o)*o,i.target.position.set(e,0,t),i.position.set(e+r[0],r[1],t+r[2]),a.right!==n&&(a.left=-n,a.right=n,a.top=n*.8,a.bottom=-n*.8,a.near=5,a.far=110,a.updateProjectionMatrix())}update(e){this.time+=e;let t=this.crowdUniforms;t.uTime.value=this.time,this.boards.texture.offset.x=(this.boards.texture.offset.x+e*.02)%1;for(let[n,i]of this.flags.entries()){let r=i.geometry.attributes.position;for(let a=0;a<r.count;a++){let o=r.getX(a);r.setZ(a,Math.sin(o*7-this.time*7+n)*.09*o)}r.needsUpdate=!0,i.rotation.y=.5+Math.sin(this.time*.6+n)*.25}this.goals[-1].update(e),this.goals[1].update(e)}};var or=Math.PI*2,Oe=(s,e,t)=>s<e?e:s>t?t:s,$e=(s,e,t)=>s+(e-s)*t,uo=s=>(s=(s+Math.PI)%or,s<0?s+Math.PI:s-Math.PI),fo=s=>(s=Oe(s,0,1),s*s*(3-2*s)),jn=(s,e)=>1-Math.exp(-s*e),tc=s=>s==="blue"?"red":"blue",ar={low:{ratio:1,shadow:0,lod:[2,2,1],referee:!1,crowd:!0,aa:!1},medium:{ratio:1.5,shadow:1024,lod:[2,1,1],referee:!0,crowd:!0,aa:!0},high:{ratio:2,shadow:2048,lod:[1,1,0],referee:!0,crowd:!0,aa:!0}},Tu={tv:{reach:18.5,up:27,fov:26,follow:.62},close:{reach:14,up:20,fov:30,follow:.8},wide:{reach:28.5,up:36,fov:27,follow:.45}},hs=170,po=1/30,nc=72,mo=nc+4,pn=new k,Au=new k,go=new Ht,_o=class{constructor(e,t,n,i,r,a,o){this.key=t,this.team=n,this.role=i,this.look=r,this.seed=oo("move"+t)(),this.index=o,this.human=new ro(e.assets,e.align,r,a),this.anim=new ao(this.seed),this.group=this.human.group,this.group.visible=!1,e.scene.add(this.group),this.x=this.z=0,this.vx=this.vz=0,this.fresh=!0,this.left=this.seed<.24,this.decal=a.decal,this.lockT=0,this.lockYaw=0,this.ring=null,this.temp=new Float32Array(nc),this.setback=0,this.known=r.known}place(e,t,n){this.x=e,this.z=t,this.vx=this.vz=0,n!==void 0&&(this.anim.yaw=n,this.lockT=0),this.fresh=!1}play(e,t={}){this.anim.play(e,t)}face(e,t){this.lockYaw=e,this.lockT=t}step(e,t,n,i,r){this.fresh&&this.place(n,i,r.yaw);let a=Math.hypot(n-this.x,i-this.z)>2.4+e*26,o=0;if(a&&!r.free&&(this.place(n,i,r.yaw),this.anim.action=null,o=1),e>0){let m=r.free?1:jn(30,e),g=$e(this.x,n,m),_=$e(this.z,i,m),p=jn(16,e);this.vx=$e(this.vx,(g-this.x)/e,p),this.vz=$e(this.vz,(_-this.z)/e,p),this.x=g,this.z=_}this.lockT=Math.max(0,this.lockT-e);let l=this.lockT>0?this.lockYaw:r.yaw,c=r.ball,h=l,u=0;if(c){let m=c.x-this.x,g=c.z-this.z,_=Math.hypot(m,g);_>.3&&(h=Math.atan2(m,g)),u=Oe(Math.atan2(1.6*t-c.y,_+.4)*.75,-.5,.6)}let f=this.anim.update(e,{vx:this.vx/t,vz:this.vz/t,face:l,turnRate:this.lockT>0?20:r.turnRate||12,lookYaw:h,lookPitch:u,crouch:r.crouch,poses:r.poses,mirrorPose:r.mirrorPose});return this.human.apply(f),this.sync(t),o}sync(e){this.group.position.set(this.x-Math.sin(this.anim.yaw)*this.setback,0,this.z-Math.cos(this.anim.yaw)*this.setback),this.group.rotation.y=this.anim.yaw,this.group.scale.setScalar(e)}hands(e){return this.group.updateWorldMatrix(!0,!0),this.human.bones[le.handL].getWorldPosition(e),this.human.bones[le.handR].getWorldPosition(Au),e.add(Au).multiplyScalar(.5)}dispose(e){e.remove(this.group),this.human.dispose(),this.decal?.dispose()}},xo=class{constructor(e,t={}){this.host=e,this.options={quality:"auto",camera:"tv",cinema:!0,...t},this.canvas=document.createElement("canvas"),this.canvas.id="game3d",this.canvas.setAttribute("aria-hidden","true"),this.overlay=document.createElement("canvas"),this.overlay.id="game3dInfo",this.overlay.setAttribute("aria-label","\xDC\xE7 boyutlu futbol sahas\u0131"),e.append(this.canvas,this.overlay),this.g=this.overlay.getContext("2d");let n=matchMedia("(pointer:coarse)").matches;this.level=this.options.quality==="auto"?n||(navigator.hardwareConcurrency||4)<6?"medium":"high":this.options.quality,this.renderer=new to({canvas:this.canvas,antialias:ar[this.level].aa,powerPreference:"high-performance"}),this.renderer.toneMapping=pa,this.renderer.shadowMap.type=aa,this.renderer.info.autoReset=!0,this.lost=!1,this.canvas.addEventListener("webglcontextlost",i=>{i.preventDefault(),this.lost=!0}),this.canvas.addEventListener("webglcontextrestored",()=>{this.lost=!1}),this.scene=new ks,this.camera=new Ut(26,16/9,.3,700),this.stadium=new ho(this.scene),this.actors=new Map,this.queue=[],this.S=1.45,this.last=0,this.prev={},this.cam={x:0,z:0,reach:20,shake:0},this.fade=0,this.ratio=1,this.slow=0,this.samples=[],this.ball={x:0,y:0,z:0,w:0,spin:0},this.excite={blue:.12,red:.12},this.cine=null,this.mood=null,this.ring={head:0,size:0,t:0,actors:[],ball:new Float32Array(hs*7)},this.marks(),this.applyLevel(),this.eye=new k(0,22,42),this.aim=new k}async load(){return this.assets=await uu(window.MINISAHA_PLAYERS3D),this.align=fu(this.assets),this}applyLevel(){let e=ar[this.level];this.renderer.shadowMap.enabled=!!e.shadow,this.ratio=1,this.samples=[];let t=this.stadium.sun.shadow;e.shadow&&t.mapSize.x!==e.shadow&&(t.mapSize.set(e.shadow,e.shadow),t.map?.dispose(),t.map=null),this.stadium.sun.castShadow=!!e.shadow,this.scene.traverse(n=>{if(n.material)for(let i of[].concat(n.material))i.needsUpdate=!0});for(let n of this.blobs)n.visible=!e.shadow}setOptions(e){if(Object.assign(this.options,e),e.quality){let t=e.quality==="auto"?this.level:e.quality;t!==this.level&&(this.level=t,this.applyLevel())}}marks(){let e=(h,u,f,m)=>{let g=new Je(new Hs(h,u,48).rotateX(-Math.PI/2),new Zt({color:f,transparent:!0,opacity:m,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return g.position.y=.03,g.visible=!1,g.renderOrder=1,this.scene.add(g),g};this.selectRing=e(.78,.95,"#c9ff70",.95),this.pressRing=e(.7,.84,"#ffda75",.8),this.targetRing=e(.95,1.2,"#ffd76a",.95),this.offside=new Je(new Jt(.35,50).rotateX(-Math.PI/2),new Zt({color:"#ffd34d",transparent:!0,depthWrite:!1,toneMapped:!1})),this.offside.position.y=.04,this.offside.visible=!1,this.scene.add(this.offside);let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d"),i=n.createRadialGradient(32,32,2,32,32,32);i.addColorStop(0,"rgba(0,0,0,.55)"),i.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=i,n.fillRect(0,0,64,64);let r=new tn(t),a=new Jt(1,1).rotateX(-Math.PI/2),o=new Zt({map:r,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1});this.blobs=Array.from({length:24},()=>{let h=new Je(a,o);return h.position.set(0,.02,999),h.renderOrder=1,this.scene.add(h),h});let l=420,c=new _t;this.paper={n:l,p:new Float32Array(l*3),v:new Float32Array(l*3),life:0},c.setAttribute("position",new rt(this.paper.p,3)),this.paper.color=new rt(new Float32Array(l*3),3),c.setAttribute("color",this.paper.color),this.paper.mesh=new Os(c,new Zi({size:.2,vertexColors:!0,toneMapped:!1})),this.paper.mesh.frustumCulled=!1,this.paper.mesh.visible=!1,this.scene.add(this.paper.mesh)}burst(e,t,n){let i=this.paper,r=new _e(this.kits[n].main),a=new _e(this.kits[n].trim),o=new _e("#fff");i.life=6,i.mesh.visible=!0;for(let l=0;l<i.n;l++){i.p.set([e+(Math.random()-.5)*26,5+Math.random()*12,t+(Math.random()-.5)*26],l*3),i.v.set([(Math.random()-.5)*3,1+Math.random()*3,(Math.random()-.5)*3],l*3);let c=l%3?l%3>1?r:a:o;i.color.setXYZ(l,c.r,c.g,c.b)}i.color.needsUpdate=!0}keyOf(e){return e.team+":"+(e.roster?.id??e.num)}sync(e){let t=[e.teams.blue.key,e.teams.red.key].join("|");if(t!==this.matchup){this.matchup=t,this.kits=Su(Kl(e.teams.blue,e.teams.blue.kit),Kl(e.teams.red,e.teams.red.kit));for(let a of Object.values(this.textures||{}))a.dispose();this.textures={},this.inks={};let i=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());for(let a of["blue","red","blueGk","redGk"])this.textures[a]=Yl(this.kits[a],this.assets.trims,i),this.inks[a]=wu(this.kits[a]);this.stadium.setTeams(this.kits,[e.teams.blue.name,e.teams.red.name],[this.inks.blue.color,this.inks.red.color]);let r=oo("sky"+t)();this.stadium.setTime(this.options.time||(r<.62?"night":r<.84?"day":"dusk")),this.renderer.toneMappingExposure=this.stadium.preset.exposure,this.clear()}this.S=e.matchSize===5?1.6:1.45;let n=new Set;for(let i of e.players){let r=this.keyOf(i);n.add(r);let a=this.actors.get(r);a?a.p=i:this.queue.some(o=>o.key===r)||this.queue.push({key:r,p:i})}for(let[i,r]of this.actors)!n.has(i)&&i!=="referee"&&(r.dispose(this.scene),this.actors.delete(i),this.ring.size=0);this.queue=this.queue.filter(i=>n.has(i.key)),ar[this.level].referee&&!this.referee&&!this.queue.length&&this.buildReferee()}clear(){for(let e of this.actors.values())e.dispose(this.scene);this.actors.clear(),this.queue=[],this.referee=null,this.ring.size=0}build(e){let t=performance.now()+e;do{let n=this.queue.shift();if(!n)return;let i=n.p,r=i.roster||{},a=i.role==="gk",o=i.team+(a?"Gk":""),l=this.kits[o],c=this.inks[o],h=r.dateOfBirth?(Date.now()-Date.parse(r.dateOfBirth))/315576e5:27;h>42&&(h=28);let u=$l({name:r.name,id:r.id??i.num,nationalityId:r.nationalityId,teamKey:r.nation||this.teamKey(i.team),age:h,role:i.role}),f=Zl(vu(r.name||String(i.num)),r.jersey||i.num,c.color,c.outline),m=new _o(this,n.key,i.team,i.role,u,{texture:this.textures[o],decal:f,main:l.main,sleeve:a,gloves:a?Si(l.main,"#f4f6ee")>.5?"#f4f6ee":"#1f2937":""},this.actors.size);m.p=i,m.number=r.jersey||i.num,m.name=r.name||"#"+i.num,this.actors.set(n.key,m)}while(performance.now()<t)}teamKey(e){return this.matchup.split("|")[e==="blue"?0:1]}buildReferee(){let e=[this.kits.blue.main,this.kits.red.main,this.kits.blueGk.main,this.kits.redGk.main],t=["#101216","#ffe14d","#19c4d8","#ff7a2f"].sort((a,o)=>Math.min(...e.map(l=>Si(o,l)))-Math.min(...e.map(l=>Si(a,l))))[0],n={pattern:"plain",main:t,trim:"#101216",shorts:"#101216",socks:"#101216",accent:"#101216"},i=$l({name:"hakem",id:"ref"+this.matchup,nationalityId:45,age:36});this.textures.referee=Yl(n,this.assets.trims);let r=new _o(this,"referee","referee","ref",{...i,boots:"#101216"},{texture:this.textures.referee,decal:Zl("","","#fff",""),main:t},99);r.place(3,6,0),this.referee=r,this.actors.set("referee",r)}get ready(){return!!this.assets&&this.actors.size>0&&!this.queue.length}holding(){return this.building||!!this.cine}matchStart(e){this.wantIntro=e&&this.options.cinema,this.cine=null,this.mood=null,this.prev={},this.ring.size=0,this.excite={blue:.2,red:.2};for(let t of this.actors.values())t.fresh=!0,t.anim.action=null}skip(){this.building?this.wantIntro=!1:this.cine&&(this.cine.skip=!0)}endCine(){let e=this.cine;if(this.cine=null,!!e){this.fade=1,this.stadium.showNear(!1),this.camSnap=!0,e.kind==="goal"&&(this.mood={team:e.team,t:0,scorer:e.scorer});for(let t of this.actors.values())t.anim.action=null,t.fresh=!0}}pick(e,t,n){let i=this.overlay.getBoundingClientRect(),r=null,a=Math.max(44,i.width*.06);for(let o of n){let l=this.actors.get(this.keyOf(o));if(l)for(let c of[.3,1.1,1.8]){let h=this.project(l.group.position.x,c*this.S,l.group.position.z);if(!h)continue;let u=Math.hypot(h.x-(e-i.left),h.y-(t-i.top));u<a&&(a=u,r=o)}}return r}project(e,t,n){return pn.set(e,t,n).project(this.camera),pn.z>1?null:{x:(pn.x*.5+.5)*this.w,y:(-pn.y*.5+.5)*this.h}}resize(){let e=this.host.clientWidth&&this.canvas.clientWidth,t=this.canvas.clientHeight;if(!e||!t)return!1;let n=Math.min(window.devicePixelRatio||1,ar[this.level].ratio)*this.ratio,i=Math.min(window.devicePixelRatio||1,2),r=[e,t,n,i].join();return r!==this.sized&&(this.sized=r,this.w=e,this.h=t,this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.overlay.width=Math.round(e*i),this.overlay.height=Math.round(t*i),this.dpr=i,this.camera.aspect=e/t,this.camera.updateProjectionMatrix()),!0}render(e,t){let n=Oe((e-(this.last||e))/1e3,0,.1);if(this.last=e,this.s=t,!this.resize())return;if(this.sync(t),this.building=this.queue.length>0,this.building)return this.build(document.hidden?60:14),this.fade=1,this.camSnap=!0,this.loading(t);this.wantIntro&&(this.wantIntro=!1,this.startIntro(t));let i=t.paused?0:n;this.adapt(n,t),this.cine?this.runCine(i,t):t.penalties?this.runPenalties(i,t):this.runLive(i,t),this.stadium.update(i),this.updateMood(i,t),this.fly(i),this.fade=Math.max(0,this.fade-n*3.2),this.lods(),this.renderer.render(this.scene,this.camera),this.info(t)}adapt(e,t){if(this.options.quality!=="auto"||t.paused||document.hidden||e<=0||(this.samples.push(e),this.samples.length<75))return;let n=this.samples.sort((i,r)=>i-r)[37];this.samples=[],n>.0245&&(this.ratio>.72?this.ratio*=.84:this.level!=="low"&&(this.level=this.level==="high"?"medium":"low",this.applyLevel()))}lods(){let e=ar[this.level].lod,t=this.h*Math.min(window.devicePixelRatio||1,2)/(2*Math.tan(this.camera.fov*Math.PI/360)),n=0;for(let i of this.actors.values()){if(i.group.visible=!i.hidden,i.hidden){this.blobs[n]&&(this.blobs[n++].position.z=999);continue}let r=1.85*this.S/this.camera.position.distanceTo(i.group.position)*t;i.human.setLod(r>330?e[2]:r>150?e[1]:e[0]);let a=this.blobs[n++];if(a&&a.visible){let o=Math.max(0,i.anim.pose[67]);a.position.set(i.group.position.x,.02,i.group.position.z),a.scale.setScalar(this.S*(1.15-o*.4))}}}kitOf(e){return this.kits[e.team+(e.role==="gk"?"Gk":"")]}actor(e){return e?this.actors.get(this.keyOf(e)):null}runLive(e,t){let n=this.S,i=t.ball,r=this.prev,a=t.setPiece,o=this.actor(i.owner),l=.2*n/1.45;(e>0||!r.seen)&&this.events(t,o);let c={x:this.ball.x,y:this.ball.y,z:this.ball.z},h=0,u=a&&this.actor(a.taker),f=a&&!["kickoff","throw"].includes(a.kind);for(let M of this.actors.values()){if(M===this.referee)continue;M.hidden=!1;let v=M.p,R=M.role==="gk",A=ls(v.x),T=cs(v.y),I={ball:c,poses:{},crouch:0,yaw:Math.atan2(v.faceX||0,v.faceY||(v.faceX?0:1))},w=Math.hypot(M.vx,M.vz)/n,y=Math.hypot(c.x-A,c.z-T),C=Math.atan2(c.x-A,c.z-T);if(R){if(i.owner===v&&i.held)I.poses.hold=1;else if(i.owner!==v){I.yaw=C;let U=Oe(1.5-y/26,0,1);I.crouch=U,I.poses.ready=U*Oe(1.4-w/3,0,1),I.turnRate=9}}else if(!i.owner||i.owner!==v){if(w<1.1)I.yaw=C;else if(w>1.4){let U=Math.atan2(M.vx,M.vz),B=uo(C-U);I.yaw=w<3.4&&Math.abs(B)<2.4?U+B*.55:U}i.owner&&i.owner.team!==v.team&&y<5.5&&(I.crouch=.55)}if(a&&M===u){let L=a.previewTarget||a.target||a.defaultTarget,U=L?Math.atan2(ls(L.x)-A,cs(L.y)-T):I.yaw;I.yaw=a.kind==="throw"&&!L?T>0?Math.PI:0:a.kind==="penalty"||!L?I.yaw:U,a.kind==="throw"?I.poses.overhead=1:f&&(I.poses.hips=Oe((a.age??1.7)-.7,0,1))}M.setback=$e(M.setback,M===u&&f?1.05*n:0,jn(f?30:9,e||.016)),(t.goalPause>0||this.mood)&&this.react(M,I,t),v.slideTime>0&&(I.yaw=Math.atan2(v.tackleX,v.tackleY),M.face(I.yaw,.3)),h+=M.step(e,n,A,T,I)}h>3&&!this.camSnap&&(this.fade=.92,this.camSnap=!0,this.ring.size=0),this.moveReferee(e,t,c);let m={x:ls(i.x),y:i.z*Ql+l,z:cs(i.y)},g=0,_=m.x,p=l,d=m.z;if(o&&!f){g=1;let M=o.anim.yaw,v=Math.hypot(o.vx,o.vz)/n;if(i.held||a?.kind==="throw"){o.hands(pn);let R=a?.02:.12;_=pn.x+Math.sin(M)*R*n,p=Math.max(l,pn.y+(a?.12:.02)*n),d=pn.z+Math.cos(M)*R*n}else{let R=v>1?.16*Oe(v/4,0,1)*(1+Math.sin(o.anim.phase*or*2+1)):0,A=(a?.34:.4+.05*v)+R,T=o.left?.1:-.1;_=o.x+(Math.sin(M)*A+Math.cos(M)*T)*n,d=o.z+(Math.cos(M)*A-Math.sin(M)*T)*n}}let S=this.ball;this.camSnap&&(S.w=g),S.w+=(g-S.w)*jn(g?i.held?26:15:16,e),f&&(S.w=0),this.moveBall(e,$e(m.x,_,S.w),$e(m.y,p,S.w),$e(m.z,d,S.w),l),this.record(e),this.track(e,t),Object.assign(r,{seen:!0,owner:i.owner,held:i.held,z:i.z,kicker:i.kicker,shotTeam:i.shotTeam,sp:a?a.kind:null,spTaker:a?.taker,vx:i.vx,vy:i.vy,goalPause:t.goalPause,blue:t.score.blue,red:t.score.red,cards:t.cards})}events(e,t){let n=e.ball,i=this.prev,r=Math.hypot(n.vx,n.vy),a=this.last;for(let l of this.actors.values()){let c=l.p;if(!c)continue;let h=l.mem||(l.mem={});if(c.slideTime>0&&!(h.slide>0)?l.play("slide",{mirror:l.left,at:.03}):c.tackleTime>0&&!(h.tackle>0)&&!(c.slideTime>0)&&l.play("poke",{mirror:l.left}),c.diveTime>0&&!(h.dive>0)&&l.role==="gk"){let u=Math.sign(c.diveY||n.vy||1),f=c.team==="blue"?1:-1,m=Math.abs(cs(n.y+n.vy*.25)-l.z);l.face(f*Math.PI/2,1.2),Math.abs(c.diveY)>.2&&m>.55*this.S?l.play("dive",{mirror:u*f<0,at:.02,rate:1.1}):l.play("block",{})}h.slide=c.slideTime,h.tackle=c.tackleTime,h.dive=c.diveTime}if(!i.seen)return;let o=null;if(i.owner&&!n.owner&&r>50)if(n.lastPlayer&&n.lastPlayer!==i.owner&&n.lastPlayer.team!==i.owner.team){let l=this.actor(i.owner),c=this.actor(n.lastPlayer);l&&c?.anim.acting==="slide"&&l.play("stumble",{mirror:l.left})}else o=i.owner;else n.kicker&&n.kicker!==i.kicker&&n.kicker!==i.owner&&r>50&&(o=n.kicker);o&&this.kick(o,e,r),e.setPiece&&!i.sp&&["free-kick","penalty"].includes(e.setPiece.kind)&&(this.refAct={pose:e.cards>(i.cards||0)?"card":"whistle",t:1.6}),e.goalPause>0&&!(i.goalPause>0)&&this.goal(e)}kick(e,t,n){let i=this.actor(e),r=t.ball,a=this.prev;if(!i)return;let o=Math.atan2(r.vx,r.vy),l=uo(o-i.anim.yaw),c=a.held&&a.owner===e,h=r.shotTeam===void 0,u=Math.abs(ls(r.x))>15&&Math.sign(r.vx)===(e.team==="blue"?1:-1),f="pass";a.sp==="throw"?f="throwIn":c?f=r.vz>130&&n>380?"shoot":"throwBall":a.z>17&&!a.owner?f="header":r.shotTeam===e.team||h&&n>430&&u?f="shoot":r.vz>95?f="cross":n>470&&(f="shoot");let m=f==="throwBall"||l>.5?!1:l<-.5?!0:i.left;i.play(f,{mirror:m,at:Math.max(0,(xu(f).contact||.06)-.035)}),i.face(f==="pass"?i.anim.yaw+Oe(l,-1.2,1.2):o,.28),f==="shoot"&&n>380&&(this.cam.shake=.5,this.excite[e.team]=Math.max(this.excite[e.team],.55))}moveBall(e,t,n,i,r){let a=this.ball,o=this.stadium.ball,l=t-a.x,c=i-a.z,h=Math.hypot(l,c);e>0&&h>5e-4&&h<4&&(pn.set(c/h,0,-l/h),go.setFromAxisAngle(pn,Math.min(h/r,1.1)),o.quaternion.premultiply(go)),e>0&&(a.vx=l/e,a.vz=c/e,a.vy=(n-a.y)/e),a.x=t,a.y=n,a.z=i,o.position.set(t,n,i),o.scale.setScalar(r)}moveReferee(e,t,n){let i=this.referee;if(!i)return;i.hidden=!!t.penalties;let r=this.S,a=Oe(n.x*.86-Math.sign(n.x||1)*5,-36,36),o=Oe(n.z*.55+8.5,-17,20),l=a-i.x,c=o-i.z,h=Math.hypot(l,c),u=h>3?Math.min(6.6,h*.9)*r*.8:0,f=this.refAct;f&&(f.t-=e)<=0&&(this.refAct=null),i.step(e,r,h?i.x+l/h*Math.min(u*e,h):i.x,h?i.z+c/h*Math.min(u*e,h):i.z,{free:!0,ball:n,poses:this.refAct?{[this.refAct.pose]:1}:{},crouch:0,yaw:u>2?Math.atan2(l,c):Math.atan2(n.x-i.x,n.z-i.z)})}react(e,t,n){let i=this.mood;if(!i)return;let r=e.team===i.team;r&&e!==i.scorer&&e.role!=="gk"?t.poses.armsUp=e.seed>.4?1:0:r?t.poses[e===i.scorer?"point":"armsUp"]=1:t.poses[e.role==="gk"||e.seed<.35?"headHands":"hips"]=1}goal(e){let t=e.score.blue>(this.prev.blue??0)?"blue":e.score.red>(this.prev.red??0)?"red":e.ball.x>500?"blue":"red",n=t==="blue"?1:-1,i=e.scorer||e.ball.lastPlayer,r=i&&i.team===t?this.actor(i):null;this.excite[t]=1.15,this.excite[tc(t)]=0,this.stadium.goals[n].strike(Oe(e.ball.z*Ql+.3,.4,2.6),Oe(cs(e.ball.y),-5.8,5.8),1.1),this.burst(n*34,0,t),this.mood={team:t,t:0,scorer:r},this.options.cinema&&e.local&&r?this.startGoal(t,n,r,e):r&&r.play("fistPump")}updateMood(e,t){let n=t.penalties?.45:Oe((Math.abs(this.ball.x)-22)/18,0,1)*.4,i=this.ball.x>0?"blue":"red";for(let a of["blue","red"]){let o=t.ended?t.score[a]>=t.score[tc(a)]?.95:.04:a===i?.1+n:.1;this.excite[a]+=(o-this.excite[a])*jn(this.excite[a]>o?.35:1.4,e)}if(this.stadium.crowdUniforms.uBlue.value=this.excite.blue,this.stadium.crowdUniforms.uRed.value=this.excite.red,this.mood&&(this.mood.t+=e,this.mood.t>1.6&&!(t.goalPause>0)&&(this.mood=null)),t.ended&&!this.over){this.over=!0;let a=t.winner;for(let o of this.actors.values())o.team===a&&o.play(o.seed<.5?"fistPump":"jumpTurn",{mirror:o.left});a&&this.kits[a]&&this.burst(this.cam.x,0,a)}else t.ended||(this.over=!1);let r=this.paper;if(r.life>0){r.life-=e;for(let a=0;a<r.n;a++){let o=a*3;r.v[o+1]=Math.max(-1.6,r.v[o+1]-5*e),r.p[o]+=(r.v[o]+Math.sin(r.life*5+a)*.9)*e,r.p[o+1]=Math.max(.04,r.p[o+1]+r.v[o+1]*e),r.p[o+2]+=r.v[o+2]*e}r.mesh.geometry.attributes.position.needsUpdate=!0,r.life<=0&&(r.mesh.visible=!1)}}shot(e,t,n,i,r=6){let a=this.camSnap?1:jn(r,i);this.eye.lerp(e,a),this.aim.lerp(t,a),this.camera.fov=this.camSnap?n:$e(this.camera.fov,n,a),this.camSnap=!1}fly(e){let t=this.camera;if(t.position.copy(this.eye),this.cam.shake>0){this.cam.shake=Math.max(0,this.cam.shake-e*2.4);let r=this.cam.shake*.05;t.position.x+=Math.sin(this.last*.05)*r,t.position.y+=Math.cos(this.last*.061)*r}t.lookAt(this.aim),t.updateProjectionMatrix(),t.updateMatrixWorld();let n=this.eye.distanceTo(this.aim),i=Oe(n*Math.tan(t.fov*Math.PI/360)*Math.max(1,t.aspect)*1.55,7,46);this.stadium.focus(this.aim.x,Oe(this.aim.z,-14,14),Math.ceil(i/4)*4)}track(e,t){let n=Tu[this.options.camera]||Tu.tv,i=this.w/this.h,r=i<1.25,a=this.ball,o=this.actor(t.selected),l=this.cam,c=n.reach*(r?.74:i>2?1.08:1)*(t.matchSize===5?.94:1),h=Oe((a.vx||0)*.22,-5,5),u=a.x+h,f=a.z*n.follow;o&&(u=$e(u,o.x,.22),f=$e(f,o.z*n.follow,.3)),Math.abs(a.x)>27&&(c*=.94);let m=Math.max(0,mt.x+5-c);u=Oe(u,-m,m),f=Oe(f,-15,12);let g=this.camSnap?1:jn(2.6,e);l.x=$e(l.x,u,g),l.z=$e(l.z,f,g),l.reach=$e(l.reach,c,this.camSnap?1:jn(1.2,e));let _=(n.up+(r?9:0))*Math.PI/180,p=l.reach/(Math.tan(n.fov*Math.PI/360)*i),d=pn.set(l.x*.93,Math.sin(_)*p,l.z+Math.cos(_)*p).clone(),S=new k(l.x,r?.2:1.1,l.z-(r?.5:1.2));this.stadium.showNear(!1),this.shot(d,S,n.fov,e,14)}record(e){let t=this.ring;for(t.t=Math.min(t.t+e,po*6);t.t>=po;)t.t-=po,this.snapshot(t)}snapshot(e){let t=[...this.actors.values()],n=e.head,i=this.ball,r=this.stadium.ball.quaternion;for(let a of t){a.ring||(a.ring=new Float32Array(hs*mo));let o=n*mo;a.ring.set(a.anim.pose,o),a.ring[o+72]=a.group.position.x,a.ring[o+73]=a.group.position.z,a.ring[o+74]=a.anim.yaw,a.ring[o+75]=a.hidden?0:1}e.ball.set([i.x,i.y,i.z,r.x,r.y,r.z,r.w],n*7),e.head=(n+1)%hs,e.size=Math.min(hs,e.size+1)}playback(e){let t=this.ring,n=u=>(t.head-t.size+u+hs*2)%hs,i=Oe(Math.floor(e),0,t.size-1),r=Math.min(i+1,t.size-1),a=Oe(e-i,0,1),o=n(i),l=n(r);for(let u of this.actors.values()){if(!u.ring)continue;let f=u.temp,m=o*mo,g=l*mo,_=u.ring;for(let p=0;p<nc;p++){let d=uo(_[g+p]-_[m+p]);f[p]=p>65&&p<69?$e(_[m+p],_[g+p],a):_[m+p]+d*a}u.human.apply(f),u.group.position.set($e(_[m+72],_[g+72],a),0,$e(_[m+73],_[g+73],a)),u.group.rotation.y=_[m+74]+uo(_[g+74]-_[m+74])*a,u.hidden=!_[m+75]}let c=t.ball,h=this.stadium.ball;return h.position.set($e(c[o*7],c[l*7],a),$e(c[o*7+1],c[l*7+1],a),$e(c[o*7+2],c[l*7+2],a)),h.quaternion.set(...c.subarray(o*7+3,o*7+7)),go.set(...c.subarray(l*7+3,l*7+7)),h.quaternion.slerp(go,a),h.position}startIntro(e){let t=[...this.actors.values()].filter(r=>r!==this.referee),n=this.S,i=new Map;for(let r of["blue","red"])t.filter(o=>o.team===r).sort((o,l)=>(l.role==="gk")-(o.role==="gk")||o.index-l.index).forEach((o,l)=>i.set(o,[(r==="blue"?-1:1)*(1.25+l*.82)*n,1.5]));this.referee&&i.set(this.referee,[0,1.5]);for(let[r,[a,o]]of i)r.place(a,o,0),r.anim.action=null;this.cine={kind:"intro",t:0,spots:i,span:(1.25+(Math.max(...["blue","red"].map(r=>t.filter(a=>a.team===r).length))-1)*.82)*n,names:e.teams},this.camSnap=!0,this.fade=1,this.excite={blue:.7,red:.7}}startGoal(e,t,n,i){let r=this.cine={kind:"goal",team:e,side:t,scorer:n,t:0,name:n.name,number:n.number,minute:i.clock,runs:new Map,ball:{x:this.ball.x,y:this.ball.y,z:this.ball.z,vx:Oe(i.ball.vx*os||this.prev.vx*os,-30,30)*.4,vy:1,vz:Oe((i.ball.vy||this.prev.vy)*os,-14,14)*.3},dance:["kneeSlide","jumpTurn","fistPump","airplane"][Math.floor(Math.random()*4)],replayFrom:0};r.ball.vx||(r.ball.vx=t*7);let a=Math.abs(n.z)>5?Math.sign(n.z):1,o=[t*34,a*17];r.runs.set(n,{x:o[0],z:o[1],v:7.2}),[...this.actors.values()].filter(c=>c.team===e&&c!==n&&c.role!=="gk").sort((c,h)=>Math.hypot(c.x-n.x,c.z-n.z)-Math.hypot(h.x-n.x,h.z-n.z)).slice(0,5).forEach((c,h)=>{let u=(h-2)*.75+Math.PI*(t>0?1:0);r.runs.set(c,{x:o[0]+Math.cos(u)*2.1*this.S-t*1.2,z:o[1]-a*(1.1+h%2*.7)*this.S,v:6.7})})}runCine(e,t){let n=this.cine,i=this.S;if(n.t+=e,n.skip&&n.t>.35)return this.endCine();if(n.kind==="intro")return this.runIntro(e,n,i);if(n.t<4.3){let u=n.scorer;for(let _ of this.actors.values()){let p=n.runs.get(_),d=_.team!==n.team&&_!==this.referee,S={free:!0,poses:{},crouch:0,yaw:_.anim.yaw,ball:_===u?null:{x:u.x,y:1.5*i,z:u.z}},M=_.x,v=_.z;if(p){let R=p.x-_.x,A=p.z-_.z,T=Math.hypot(R,A),I=_===u?0:.35,w=n.t>I&&T>.5&&!(_===u&&p.done);if(w){let y=Math.min(p.v*i*Oe((n.t-I)*2.2+.35,0,1),T*3.2+1);M+=R/T*y*e,v+=A/T*y*e,S.yaw=Math.atan2(R,A)}if(_===u){if(S.poses[n.dance==="airplane"?"airplane":n.t<1?"point":"airplane"]=w?1:0,!p.done&&(T<3.4*i||n.t>2.1)&&(p.done=!0,p.vx=Math.sin(_.anim.yaw)*6*i,p.vz=Math.cos(_.anim.yaw)*6*i,n.dance!=="airplane"?_.play(n.dance):_.play("fistPump")),p.done){let y=_.anim.action;(!y||y.clip.dur-y.t<.4)&&(S.poses.armsUp=1);let C=Math.exp(-(p.age=(p.age||0)+e)*(n.dance==="kneeSlide"?2:6));M+=p.vx*C*e,v+=p.vz*C*e,p.age>.9&&n.dance!=="kneeSlide"&&_.anim.acting!=="jumpTurn"&&(S.yaw=0)}}else S.poses.armsUp=w?.9:1,w||(S.yaw=Math.atan2(u.x-_.x,u.z-_.z))}else if(d)S.poses[_.role==="gk"||_.seed<.4?"headHands":"hips"]=1;else if(_!==this.referee){S.poses.armsUp=1;let R=Math.hypot(u.x-_.x,u.z-_.z),A=3.2*i;_.role!=="gk"&&R>9&&(M+=(u.x-_.x)/R*A*e,v+=(u.z-_.z)/R*A*e),S.yaw=Math.atan2(u.x-_.x,u.z-_.z)}_.step(e,i,Oe(M,-47,47),Oe(v,-28,28),S)}let f=n.ball,m=.2*i/1.45,g=mt.x+as.depth*.72;if(f.vy-=9.8*e,f.x+=f.vx*e,f.y+=f.vy*e,f.z+=f.vz*e,f.y<m&&(f.y=m,f.vy=Math.abs(f.vy)*.45,f.vx*=.94,f.vz*=.94),Math.abs(f.x)>g&&(f.x=Math.sign(f.x)*g,f.vx*=-.08,f.vz*=.4),f.vx*=Math.exp(-e*1.1),f.vz=Math.abs(f.z)>as.half-.4?-f.vz*.3:f.vz*Math.exp(-e*1.1),this.moveBall(e,f.x,f.y,f.z,m),n.t<.75&&this.record(e),n.t<.5)this.track(e,t);else{let _=Math.sin(n.t*.5)*.25,p=this.w<this.h*1.2,d=(p?7.4:5.6)*i,S=new k(u.x-n.side*(2.4+_),1.25*i,u.z+d),M=new k(u.x,1.08*i,u.z);n.cut||(n.cut=!0,this.camSnap=!0,this.fade=.5),this.shot(S,M,30,e,5)}return}let a=this.ring;if(a.size<45)return this.endCine();n.replay||(n.replay=!0,n.f=Math.max(0,a.size-105),n.angle=0,this.camSnap=!0,this.fade=1,this.stadium.goals[n.side].t=9);let o=a.size-24,l=n.angle?.5:.62;n.f+=e/po*l;let c=this.playback(n.f);this.ball.x=c.x,this.ball.y=c.y,this.ball.z=c.z,Math.abs(c.x)>mt.x+1.2&&!n.struck&&(n.struck=!0,this.stadium.goals[n.side].strike(Oe(c.y,.4,2.6),Oe(c.z,-5.8,5.8),1.1)),n.angle===0?this.shot(new k(n.side*(mt.x+8.5),5.4,Oe(c.z*.3,-4,4)+5.5),new k(c.x*.92,.8,c.z),33,e,5):this.shot(new k(c.x*.9-n.side*6,2.4,Oe(c.z+13,4,29)),new k(c.x+n.side*2.2,1.5,c.z),30,e,5),n.f>=a.size-1&&(n.angle===0?(n.angle=1,n.f=Math.max(0,o-44),n.struck=!1,this.camSnap=!0,this.fade=.8):this.endCine())}runIntro(e,t,n){for(let[h,[u,f]]of t.spots){h.hidden=!1;let m=t.t>2.6+.2&&h.seed>.82;h.step(e,n,u,f,{free:!0,yaw:0,crouch:0,poses:m?{armsUp:0}:{},ball:{x:this.eye.x,y:this.eye.y,z:this.eye.z}})}if(this.moveBall(e,0,.2,0,.2*n/1.45),t.t<2.6){let h=fo(t.t/2.6);this.stadium.showNear(!0),this.shot(new k($e(-52,-16,h),$e(27,5,h),$e(-20,17,h)),new k($e(8,-3,h),$e(5,1.8,h),$e(2,1.5,h)),44,e,30);return}t.cut||(t.cut=!0,this.camSnap=!0,this.fade=.6);let a=(t.t-2.6)/5.4,o=this.w<this.h*1.2,l=$e(-t.span+.6,t.span-.6,Oe(a,0,1));this.stadium.showNear(!0),this.shot(new k(l+.5,1.52*n,1.5+(o?3.5:2.7)*n),new k(l,1.38*n,1.5),o?36:30,e,9);let c=null;for(let[h,[u]]of t.spots)h!==this.referee&&(!c||Math.abs(u-l)<Math.abs(c.x-l))&&(c=h);t.focus=c,a>=1&&this.endCine()}runPenalties(e,t){let n=t.penalty,i=this.S,r=n?.scene;if(!n||!r)return;let a=n.stage==="shoot"?"blue":"red",o=tc(a),l=n.stage==="shoot"?n.blueKicks||0:n.redKicks||0,c=t.players.filter(L=>L.team===a&&L.role!=="gk").sort((L,U)=>(U.roster?.shot||0)-(L.roster?.shot||0)),h=this.actor(c[l%Math.max(1,c.length)]),u=this.actor(t.players.find(L=>L.team===o&&L.role==="gk")||t.players.find(L=>L.team===o));if(!h||!u)return;let f=33.5,m=mt.x-.15,g=.2*i/1.45,_=n.stage+l,p=this.pen||(this.pen={});if(p.id!==_&&(p.id=_,p.t=0,p.shot=null,this.camSnap=!0,this.fade=1,h.place(f-1.9*i,.55*i,Math.PI/2),u.place(m,0,-Math.PI/2),u.anim.action=h.anim.action=null,p.ball=null),p.t+=e,r.phase==="anim"&&p.shot!==r){p.shot=r,p.st=0,p.moved=!1;let L=r.keeperDive;h.play("shoot",{at:.03}),L==="center"?u.play("block"):u.play("dive",{mirror:L==="right",at:.02})}for(let L of this.actors.values())L.hidden=L!==h&&L!==u,L.hidden&&(L.fresh=!0);let d=this.ball,S={left:-1,center:0,right:1},M=!!p.shot&&p.shot===r;M&&(p.st+=e);let v=M?fo(p.st/.16):0;h.step(e,i,$e(f-1.9*i,f-.35*i,v),$e(.55*i,.16*i,v),{free:!0,yaw:Math.PI/2,crouch:0,poses:M?{}:{hips:1},ball:d});let R=M?S[r.keeperDive]:0,A=M?fo((p.st-.02)/.45):0,T=M?0:Math.sin(p.t*2.3)*.5;u.step(e,i,m-.2,T+R*2*i*A,{free:!0,yaw:-Math.PI/2,crouch:1,poses:{ready:M?0:1},ball:d});let I=f,w=g,y=0;if(M){let L=r.kind==="save"?r.success:!r.success&&r.keeperDive===r.shotDir,U=r.kind==="shoot"?r.success:!r.success,B=S[r.shotDir],Y=Oe((p.st-.1)/.42,0,1),G=!U&&!L,$={x:U?mt.x+2.3:G?mt.x+7:m-.5,y:U?B?1.7:2.6:G?B?2.2:5.4:B?1.5:1.1,z:U?B*5:G?B*8.4:B*3*i*.95};if(I=$e(I,$.x,Y),y=$e(y,$.z,Y),w=$e(g,$.y,Y)+Math.sin(Y*Math.PI)*.35,Y>=1){let V=p.st-.52;p.moved||(p.moved=!0,U&&this.stadium.goals[1].strike($.y,$.z,1.1),this.excite[U?a:o]=1.1,h.play(U?"fistPump":"stumble",U?{}:{at:9})),w=Math.max(g,$.y-4.9*V*V),L?(I=$.x-Math.min(V*5,3),y=$.z+B*V*2.5):G&&(I+=V*9)}}this.moveBall(e,I,w,y,g),this.stadium.showNear(!1);let C=this.w<this.h*1.2;this.shot(new k(f-(C?13:9.2)*(i/1.45),3.3,C?1.2:2.6),new k(mt.x,1.5,0),C?52:40,e,4)}text(e,t,n,i,r,a="center",o=800,l){let c=this.g;c.font=`${o} ${i}px Arial,Helvetica,sans-serif`,c.textAlign=a,c.textBaseline="middle",c.fillStyle=r,c.fillText(e,t,n,l)}pill(e,t,n,i,r,a){let o=this.g;o.fillStyle=a,o.beginPath(),o.roundRect?o.roundRect(e,t,n,i,r):o.rect(e,t,n,i),o.fill()}loading(e){let t=this.g,n=this.w,i=this.h,r=e.players.length||22,a=Oe(this.actors.size/r,0,1);t.setTransform(this.dpr,0,0,this.dpr,0,0),t.clearRect(0,0,n,i),t.fillStyle="#0b1a14",t.fillRect(0,0,n,i),this.text("OYUNCULAR SAHAYA \xC7IKIYOR",n/2,i/2-16,Math.min(20,n*.045),"#e8f6dc","center",900),this.pill(n/2-90,i/2+6,180,6,3,"#ffffff22"),this.pill(n/2-90,i/2+6,180*a,6,3,"#c5fa75"),this.text(`${e.teams.blue.name} \u2013 ${e.teams.red.name}`,n/2,i/2+30,12,"#a9c3ad","center",700,n-30)}info(e){let t=this.g,n=this.w,i=this.h,r=this.S;t.setTransform(this.dpr,0,0,this.dpr,0,0),t.clearRect(0,0,n,i),this.selectRing.visible=this.pressRing.visible=this.targetRing.visible=this.offside.visible=!1;let a=!this.cine&&!e.penalties,o=Oe(n/900,.8,1.25);if(a&&!e.ended){let l=e.setPiece,c=this.actor(e.selected),h=(g,_,p=1)=>{g.visible=!0,g.position.x=_.group.position.x,g.position.z=_.group.position.z,g.scale.setScalar(r/1.45*p)};c&&h(this.selectRing,c);let u=this.actor(e.supportPresser);u&&h(this.pressRing,u);let f=this.actor(l?.team==="blue"?l.previewTarget||l.target||l.defaultTarget:e.ball.held&&e.ball.owner?.team==="blue"?e.keeperPassTarget:null);if(f&&(h(this.targetRing,f,1+Math.sin(this.last*.006)*.08),this.tag(f,f.name,"#ffd76a",o)),e.offsideLine?.time>0){this.offside.visible=!0,this.offside.position.x=ls(e.offsideLine.x),this.offside.material.opacity=Oe(e.offsideLine.time/1.65,0,1);let g=this.project(this.offside.position.x,0,-20);g&&(this.pill(g.x-40,g.y-34,80,24,5,"#000a"),this.text("OFSAYT",g.x,g.y-21,14,"#ffd34d","center",900))}let m=this.actor(e.ball.owner);m&&m!==c&&m!==f&&this.tag(m,m.name,m.team==="blue"?"#e6ffd0":"#ffc4bb",o*.9),this.radar(e,o),c&&this.selected(c,e,o)}e.penalties&&e.penalty&&!e.penalty.locked&&this.meter(e.penalty),this.cine&&this.captions(e,o),e.pausedLabel&&(t.fillStyle="rgba(0,0,0,.45)",t.fillRect(0,0,n,i),this.text("DURAKLATILDI",n/2,i/2,34*o,"#fff","center",900)),this.fade>0&&(t.fillStyle=`rgba(4,10,8,${fo(this.fade)})`,t.fillRect(0,0,n,i))}head(e,t){return this.project(e.group.position.x,(e.look.height+t)*this.S+Math.max(0,e.anim.pose[67])*this.S,e.group.position.z)}tag(e,t,n,i){let r=this.head(e,.22);if(!r)return;let a=this.g,o=11*i;a.font=`800 ${o}px Arial,Helvetica,sans-serif`;let l=t.split(" ").slice(-1)[0],c=a.measureText(l).width+12;this.pill(r.x-c/2,r.y-o*1.5,c,o*1.6,4,"#07130dA0"),this.text(l,r.x,r.y-o*.68,o,n)}selected(e,t,n){let i=this.g,r=this.head(e,.16);if(!r)return;let a=7*n,o=Math.sin(this.last*.005)*1.5;i.fillStyle="#c9ff70",i.strokeStyle="#0a1c10",i.lineWidth=1.5,i.beginPath(),i.moveTo(r.x,r.y+o),i.lineTo(r.x-a,r.y-a*1.25+o),i.lineTo(r.x+a,r.y-a*1.25+o),i.closePath(),i.stroke(),i.fill();let l=this.project(e.group.position.x,0,e.group.position.z+.95*this.S);if(!l)return;let c=12*n,h=e.number+"  "+e.name;i.font=`800 ${c}px Arial,Helvetica,sans-serif`;let u=i.measureText(h).width+16,f=Math.min(l.y+4,this.h-46);this.pill(l.x-u/2,f,u,c*1.65,4,"#07130dB8"),this.text(h,l.x,f+c*.88,c,"#f0ffe0");let m=Math.max(54,u*.8),g=f+c*1.65+3;this.pill(l.x-m/2,g,m,4,2,"#00000080"),this.pill(l.x-m/2,g,m*Oe(e.p.stamina??1,0,1),4,2,e.p.exhausted?"#ff786a":"#c5fa75"),t.booked?.(e.p)&&(i.fillStyle="#ffd400",i.fillRect(l.x+u/2+4,f+2,8,12));let _=t.charge;if(_){let p=92*n,d=l.x-p/2,S=g+9;this.pill(d-5,S-2,p+10,25,5,"#07130dC8"),this.text({pass:"PAS",through:"ARA PAS",cross:"ORTA",shoot:"\u015EUT"}[_.kind]||"",l.x,S+6,9.5,"#fff"),this.pill(d,S+13,p,6,3,"#ffffff2e"),this.pill(d,S+13,p*Oe(_.power,0,1),6,3,_.kind==="cross"?"#dfb0fa":_.power>.8?"#ff9f5c":"#bcf889")}}radar(e,t){let n=this.g,i=e.radar;if(!i)return;let r=i.w,a=r*.58,o=i.x==="center"?(this.w-r)/2:i.x<0?this.w-r+i.x:i.x,l=i.y<0?this.h-a+i.y:i.y,c=u=>o+(u+mt.x)/(2*mt.x)*r,h=u=>l+(u+mt.z)/(2*mt.z)*a;n.globalAlpha=.82,this.pill(o-3,l-3,r+6,a+6,5,"#0a1f16b0"),n.strokeStyle="#ffffff66",n.lineWidth=1,n.strokeRect(o,l,r,a),n.beginPath(),n.moveTo(o+r/2,l),n.lineTo(o+r/2,l+a),n.moveTo(o+r/2+a*.15,l+a/2),n.arc(o+r/2,l+a/2,a*.15,0,or),n.stroke(),n.strokeRect(o,l+a*.26,r*.16,a*.48),n.strokeRect(o+r*.84,l+a*.26,r*.16,a*.48),n.globalAlpha=1;for(let u of this.actors.values()){if(u===this.referee)continue;let f=u.p===e.selected;n.fillStyle=f?"#c9ff70":u.team==="blue"?this.dots?.[0]||(this.dots=this.radarColors())[0]:this.dots?.[1],n.beginPath(),n.arc(c(u.x),h(u.z),f?3.4:2.5,0,or),n.fill(),n.strokeStyle="#04100a",n.lineWidth=.8,n.stroke()}n.fillStyle="#fff",n.beginPath(),n.arc(c(Oe(this.ball.x,-mt.x,mt.x)),h(Oe(this.ball.z,-mt.z,mt.z)),2.2,0,or),n.fill()}radarColors(){return["#5fb4ff","#ff6b5e"]}meter(e){let t=Math.min(this.w-40,560),n=18,i=(this.w-t)/2,r=this.h-58,a=e.stage==="shoot",o=a?[[0,.5,"#d43d3d"],[.5,.75,"#dbb31f"],[.75,1,"#1fcf69"]]:[[0,.85,"#d43d3d"],[.85,.95,"#dbb31f"],[.95,1,"#1fcf69"]],l=this.g;this.pill(i-10,r-26,t+20,n+56,9,"#07130dC8"),this.text(a?"\u015EUT \xB7 \u0130breyi ye\u015Filde durdur":"KURTARI\u015E \xB7 \u0130breyi ye\u015Filde durdur",this.w/2,r-12,13,"#f0ffe0","center",900,t);for(let[h,u,f]of o)l.fillStyle=f,l.fillRect(i+t*h,r,t*(u-h),n);let c=i+t*(e.meter||0);l.fillStyle="#fff",l.fillRect(c-2,r-4,4,n+8),l.beginPath(),l.moveTo(c,r+1),l.lineTo(c-7,r-9),l.lineTo(c+7,r-9),l.closePath(),l.fill(),this.text(a?"Ye\u015Fil: gol \xB7 Sar\u0131: %5 gol \xB7 K\u0131rm\u0131z\u0131: ka\xE7ar":"Ye\u015Fil: kurtar\u0131\u015F \xB7 Sar\u0131: %5 kurtar\u0131\u015F \xB7 K\u0131rm\u0131z\u0131: gol",this.w/2,r+n+14,11,"#c4d8c6","center",700,t)}captions(e,t){let n=this.cine,i=this.w,r=this.h,a=this.g,o=r*.07;a.fillStyle="#000",a.fillRect(0,0,i,o),a.fillRect(0,r-o,i,o),this.text(matchMedia("(pointer:coarse)").matches?"Ge\xE7mek i\xE7in dokun":"Ge\xE7mek i\xE7in bir tu\u015Fa bas",i-14,r-o/2,11,"#c8d6cc","right",700);let l=(c,h,u,f)=>{let m=24*t;a.font=`900 ${m}px Arial,Helvetica,sans-serif`;let g=Math.min(i-32,Math.max(a.measureText(c).width,150)+40),_=62*t,p=16,d=r-o-_-14;this.pill(p,d,g,_,6,"#07130dE0"),this.pill(p,d,7,_,3,u),this.text(c,p+22,d+_*.38,m,"#fff","left",900,g-34),this.text(h,p+22,d+_*.75,12.5*t,"#c5fa75","left",800,g-34)};n.kind==="intro"?n.focus?l(n.focus.name,`${n.focus.number} \xB7 ${e.teams[n.focus.team].name}`,this.kitOf(n.focus).main):(this.text(e.teams.blue.name+"  \u2013  "+e.teams.red.name,i/2,r-o-44*t,28*t,"#fff","center",900,i-30),this.text(e.matchSize===5?"5\u2019E 5":"11\u2019E 11",i/2,r-o-16*t,13*t,"#c5fa75","center",800)):n.replay?(this.pill(16,o+12,92,26,5,"#d8232aE6"),this.text("\u25CF TEKRAR",62,o+26,13,"#fff","center",900),l(n.name,"GOL \xB7 "+n.minute,this.kits[n.team].main)):n.t>.7&&l(n.name,`GOL \xB7 ${n.minute} \xB7 ${e.score.blue}\u2013${e.score.red}`,this.kits[n.team].main)}destroy(){this.clear(),this.renderer.dispose(),this.canvas.remove(),this.overlay.remove()}};var jt=null,Ru=null,Kn="",ic={};function vg(){if(Kn||!window.MINISAHA_PLAYERS3D||typeof DecompressionStream>"u")return!1;try{let s=document.createElement("canvas"),e=s.getContext("webgl2");return e?.getExtension("WEBGL_lose_context")?.loseContext(),e||(Kn="webgl"),!!e}catch{return Kn="webgl",!1}}var yg,Cu=()=>yg??(yg=vg());window.MINISAHA_3D={supported:Cu,get failed(){return Kn},get active(){return!!jt?.assets&&!Kn&&!jt.lost},load(s){return Cu()?(Ru||(Ru=(async()=>{let e=new xo(s,ic);return await e.load(),jt=e,!0})().catch(e=>(Kn=String(e?.message||e),console.error(e),document.getElementById("game3d")?.remove(),document.getElementById("game3dInfo")?.remove(),!1))),Ru):Promise.resolve(!1)},setOptions(s){ic={...ic,...s},jt?.setOptions(s)},matchStart(s){jt?.matchStart(s)},holding(){return!!jt&&!Kn&&jt.holding()},skip(){jt?.skip()},pick(s,e,t){return jt?.pick(s,e,t)||null},render(s,e){try{return jt.render(s,e),!0}catch(t){return jt.renderer.getContext().isContextLost()?(jt.lost=!0,!1):(Kn=String(t?.message||t),console.error(t),!1)}},get view(){return jt}};})();
