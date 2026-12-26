// Mini Saha 3D match view. Source: render3d/. Includes three.js, MIT License, (c) 2010-2025 three.js authors.
(()=>{var _r="172";var rc=0,_o=1,ac=2;var wo=1,wr=2,yt=3,Dt=0,Ie=1,fe=2,Ut=0,dn=1,es=2,Mo=3,bo=4,oc=5,qt=100,lc=101,cc=102,hc=103,fc=104,uc=200,dc=201,pc=202,mc=203,Zs=204,$s=205,gc=206,vc=207,xc=208,yc=209,_c=210,wc=211,Mc=212,bc=213,Ec=214,Mr=0,br=1,Er=2,pn=3,Sr=4,Pr=5,Tr=6,Cr=7,Eo=0,Sc=1,Pc=2,zt=0,Tc=1,Cc=2,Rc=3,Rr=4,Bc=5,Ic=6,Dc=7,ho="attached",kc="detached",So=300,Mn=301,bn=302,Br=303,Ir=304,ts=306,kt=1e3,Xt=1001,Ar=1002,We=1003,Fc=1004;var ns=1005;var ht=1006,Dr=1007;var An=1008;var _t=1009,Po=1010,To=1011,oi=1012,kr=1013,en=1014,st=1015,li=1016,Fr=1017,Lr=1018,En=1020,Co=35902,Ro=1021,Bo=1022,$e=1023,Io=1024,Do=1025,un=1026,mn=1027,Ur=1028,zr=1029,ko=1030,Nr=1031;var Or=1033,is=33776,ss=33777,rs=33778,as=33779,Hr=35840,Gr=35841,Qr=35842,Vr=35843,Wr=36196,Yr=37492,Xr=37496,qr=37808,jr=37809,Jr=37810,Kr=37811,Zr=37812,$r=37813,Aa=37814,ea=37815,ta=37816,na=37817,ia=37818,sa=37819,ra=37820,aa=37821,os=36492,oa=36494,la=36495,Fo=36283,ca=36284,ha=36285,fa=36286;var Di=2300,er=2301,Ks=2302,fo=2400,uo=2401,po=2402;var Lc=3200,Uc=3201;var Lo=0,zc=1,ut="",me="srgb",gn="srgb-linear",ki="linear",ee="srgb";var fn=7680;var mo=519,Nc=512,Oc=513,Hc=514,Uo=515,Gc=516,Qc=517,Vc=518,Wc=519,tr=35044;var zo="300 es",mt=2e3,Fi=2001,Ft=class{addEventListener(A,e){this._listeners===void 0&&(this._listeners={});let t=this._listeners;t[A]===void 0&&(t[A]=[]),t[A].indexOf(e)===-1&&t[A].push(e)}hasEventListener(A,e){if(this._listeners===void 0)return!1;let t=this._listeners;return t[A]!==void 0&&t[A].indexOf(e)!==-1}removeEventListener(A,e){if(this._listeners===void 0)return;let i=this._listeners[A];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(A){if(this._listeners===void 0)return;let t=this._listeners[A.type];if(t!==void 0){A.target=this;let i=t.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,A);A.target=null}}},Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Na=Math.PI/180,nr=180/Math.PI;function Bt(){let n=Math.random()*4294967295|0,A=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0;return(Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]+"-"+Le[A&255]+Le[A>>8&255]+"-"+Le[A>>16&15|64]+Le[A>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[t&255]+Le[t>>8&255]+Le[t>>16&255]+Le[t>>24&255]).toLowerCase()}function GA(n,A,e){return Math.max(A,Math.min(e,n))}function Zh(n,A){return(n%A+A)%A}function Oa(n,A,e){return(1-e)*n+e*A}function pt(n,A){switch(A.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ne(n,A){switch(A.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var RA=class n{constructor(A=0,e=0){n.prototype.isVector2=!0,this.x=A,this.y=e}get width(){return this.x}set width(A){this.x=A}get height(){return this.y}set height(A){this.y=A}set(A,e){return this.x=A,this.y=e,this}setScalar(A){return this.x=A,this.y=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y)}copy(A){return this.x=A.x,this.y=A.y,this}add(A){return this.x+=A.x,this.y+=A.y,this}addScalar(A){return this.x+=A,this.y+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this}subScalar(A){return this.x-=A,this.y-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this}multiply(A){return this.x*=A.x,this.y*=A.y,this}multiplyScalar(A){return this.x*=A,this.y*=A,this}divide(A){return this.x/=A.x,this.y/=A.y,this}divideScalar(A){return this.multiplyScalar(1/A)}applyMatrix3(A){let e=this.x,t=this.y,i=A.elements;return this.x=i[0]*e+i[3]*t+i[6],this.y=i[1]*e+i[4]*t+i[7],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this}clamp(A,e){return this.x=GA(this.x,A.x,e.x),this.y=GA(this.y,A.y,e.y),this}clampScalar(A,e){return this.x=GA(this.x,A,e),this.y=GA(this.y,A,e),this}clampLength(A,e){let t=this.length();return this.divideScalar(t||1).multiplyScalar(GA(t,A,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(A){return this.x*A.x+this.y*A.y}cross(A){return this.x*A.y-this.y*A.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(A){let e=Math.sqrt(this.lengthSq()*A.lengthSq());if(e===0)return Math.PI/2;let t=this.dot(A)/e;return Math.acos(GA(t,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let e=this.x-A.x,t=this.y-A.y;return e*e+t*t}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this}lerpVectors(A,e,t){return this.x=A.x+(e.x-A.x)*t,this.y=A.y+(e.y-A.y)*t,this}equals(A){return A.x===this.x&&A.y===this.y}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this}rotateAround(A,e){let t=Math.cos(e),i=Math.sin(e),s=this.x-A.x,r=this.y-A.y;return this.x=s*t-r*i+A.x,this.y=s*i+r*t+A.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kA=class n{constructor(A,e,t,i,s,r,a,o,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],A!==void 0&&this.set(A,e,t,i,s,r,a,o,l)}set(A,e,t,i,s,r,a,o,l){let c=this.elements;return c[0]=A,c[1]=i,c[2]=a,c[3]=e,c[4]=s,c[5]=o,c[6]=t,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(A){let e=this.elements,t=A.elements;return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],this}extractBasis(A,e,t){return A.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),t.setFromMatrix3Column(this,2),this}setFromMatrix4(A){let e=A.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,e){let t=A.elements,i=e.elements,s=this.elements,r=t[0],a=t[3],o=t[6],l=t[1],c=t[4],h=t[7],f=t[2],p=t[5],m=t[8],g=i[0],d=i[3],u=i[6],_=i[1],y=i[4],x=i[7],E=i[2],P=i[5],C=i[8];return s[0]=r*g+a*_+o*E,s[3]=r*d+a*y+o*P,s[6]=r*u+a*x+o*C,s[1]=l*g+c*_+h*E,s[4]=l*d+c*y+h*P,s[7]=l*u+c*x+h*C,s[2]=f*g+p*_+m*E,s[5]=f*d+p*y+m*P,s[8]=f*u+p*x+m*C,this}multiplyScalar(A){let e=this.elements;return e[0]*=A,e[3]*=A,e[6]*=A,e[1]*=A,e[4]*=A,e[7]*=A,e[2]*=A,e[5]*=A,e[8]*=A,this}determinant(){let A=this.elements,e=A[0],t=A[1],i=A[2],s=A[3],r=A[4],a=A[5],o=A[6],l=A[7],c=A[8];return e*r*c-e*a*l-t*s*c+t*a*o+i*s*l-i*r*o}invert(){let A=this.elements,e=A[0],t=A[1],i=A[2],s=A[3],r=A[4],a=A[5],o=A[6],l=A[7],c=A[8],h=c*r-a*l,f=a*o-c*s,p=l*s-r*o,m=e*h+t*f+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return A[0]=h*g,A[1]=(i*l-c*t)*g,A[2]=(a*t-i*r)*g,A[3]=f*g,A[4]=(c*e-i*o)*g,A[5]=(i*s-a*e)*g,A[6]=p*g,A[7]=(t*o-l*e)*g,A[8]=(r*e-t*s)*g,this}transpose(){let A,e=this.elements;return A=e[1],e[1]=e[3],e[3]=A,A=e[2],e[2]=e[6],e[6]=A,A=e[5],e[5]=e[7],e[7]=A,this}getNormalMatrix(A){return this.setFromMatrix4(A).invert().transpose()}transposeIntoArray(A){let e=this.elements;return A[0]=e[0],A[1]=e[3],A[2]=e[6],A[3]=e[1],A[4]=e[4],A[5]=e[7],A[6]=e[2],A[7]=e[5],A[8]=e[8],this}setUvTransform(A,e,t,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(t*o,t*l,-t*(o*r+l*a)+r+A,-i*l,i*o,-i*(-l*r+o*a)+a+e,0,0,1),this}scale(A,e){return this.premultiply(Ha.makeScale(A,e)),this}rotate(A){return this.premultiply(Ha.makeRotation(-A)),this}translate(A,e){return this.premultiply(Ha.makeTranslation(A,e)),this}makeTranslation(A,e){return A.isVector2?this.set(1,0,A.x,0,1,A.y,0,0,1):this.set(1,0,A,0,1,e,0,0,1),this}makeRotation(A){let e=Math.cos(A),t=Math.sin(A);return this.set(e,-t,0,t,e,0,0,0,1),this}makeScale(A,e){return this.set(A,0,0,0,e,0,0,0,1),this}equals(A){let e=this.elements,t=A.elements;for(let i=0;i<9;i++)if(e[i]!==t[i])return!1;return!0}fromArray(A,e=0){for(let t=0;t<9;t++)this.elements[t]=A[t+e];return this}toArray(A=[],e=0){let t=this.elements;return A[e]=t[0],A[e+1]=t[1],A[e+2]=t[2],A[e+3]=t[3],A[e+4]=t[4],A[e+5]=t[5],A[e+6]=t[6],A[e+7]=t[7],A[e+8]=t[8],A}clone(){return new this.constructor().fromArray(this.elements)}},Ha=new kA;function No(n){for(let A=n.length-1;A>=0;--A)if(n[A]>=65535)return!0;return!1}function Li(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yc(){let n=Li("canvas");return n.style.display="block",n}var Cl={};function Sn(n){n in Cl||(Cl[n]=!0,console.warn(n))}function Xc(n,A,e){return new Promise(function(t,i){function s(){switch(n.clientWaitSync(A,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:t()}}setTimeout(s,e)})}function qc(n){let A=n.elements;A[2]=.5*A[2]+.5*A[3],A[6]=.5*A[6]+.5*A[7],A[10]=.5*A[10]+.5*A[11],A[14]=.5*A[14]+.5*A[15]}function jc(n){let A=n.elements;A[11]===-1?(A[10]=-A[10]-1,A[14]=-A[14]):(A[10]=-A[10],A[14]=-A[14]+1)}var Rl=new kA().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bl=new kA().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $h(){let n={enabled:!0,workingColorSpace:gn,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===ee&&(i.r=It(i.r),i.g=It(i.g),i.b=It(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ee&&(i.r=ei(i.r),i.g=ei(i.g),i.b=ei(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ut?ki:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},A=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],t=[.3127,.329];return n.define({[gn]:{primaries:A,whitePoint:t,transfer:ki,toXYZ:Rl,fromXYZ:Bl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:me},outputColorSpaceConfig:{drawingBufferColorSpace:me}},[me]:{primaries:A,whitePoint:t,transfer:ee,toXYZ:Rl,fromXYZ:Bl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:me}}}),n}var jA=$h();function It(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ei(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var zn,ir=class{static getDataURL(A){if(/^data:/i.test(A.src)||typeof HTMLCanvasElement>"u")return A.src;let e;if(A instanceof HTMLCanvasElement)e=A;else{zn===void 0&&(zn=Li("canvas")),zn.width=A.width,zn.height=A.height;let t=zn.getContext("2d");A instanceof ImageData?t.putImageData(A,0,0):t.drawImage(A,0,0,A.width,A.height),e=zn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",A),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let e=Li("canvas");e.width=A.width,e.height=A.height;let t=e.getContext("2d");t.drawImage(A,0,0,A.width,A.height);let i=t.getImageData(0,0,A.width,A.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=It(s[r]/255)*255;return t.putImageData(i,0,0),e}else if(A.data){let e=A.data.slice(0);for(let t=0;t<e.length;t++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[t]=Math.floor(It(e[t]/255)*255):e[t]=It(e[t]);return{data:e,width:A.width,height:A.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),A}},Af=0,Ui=class{constructor(A=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Bt(),this.data=A,this.dataReady=!0,this.version=0}set needsUpdate(A){A===!0&&this.version++}toJSON(A){let e=A===void 0||typeof A=="string";if(!e&&A.images[this.uuid]!==void 0)return A.images[this.uuid];let t={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(Ga(i[r].image)):s.push(Ga(i[r]))}else s=Ga(i);t.url=s}return e||(A.images[this.uuid]=t),t}};function Ga(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ir.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ef=0,ke=class n extends Ft{constructor(A=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,t=Xt,i=Xt,s=ht,r=An,a=$e,o=_t,l=n.DEFAULT_ANISOTROPY,c=ut){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Bt(),this.name="",this.source=new Ui(A),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=t,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new RA(0,0),this.repeat=new RA(1,1),this.center=new RA(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kA,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(A=null){this.source.data=A}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(A){return this.name=A.name,this.source=A.source,this.mipmaps=A.mipmaps.slice(0),this.mapping=A.mapping,this.channel=A.channel,this.wrapS=A.wrapS,this.wrapT=A.wrapT,this.magFilter=A.magFilter,this.minFilter=A.minFilter,this.anisotropy=A.anisotropy,this.format=A.format,this.internalFormat=A.internalFormat,this.type=A.type,this.offset.copy(A.offset),this.repeat.copy(A.repeat),this.center.copy(A.center),this.rotation=A.rotation,this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrix.copy(A.matrix),this.generateMipmaps=A.generateMipmaps,this.premultiplyAlpha=A.premultiplyAlpha,this.flipY=A.flipY,this.unpackAlignment=A.unpackAlignment,this.colorSpace=A.colorSpace,this.renderTarget=A.renderTarget,this.isRenderTargetTexture=A.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(A.userData)),this.needsUpdate=!0,this}toJSON(A){let e=A===void 0||typeof A=="string";if(!e&&A.textures[this.uuid]!==void 0)return A.textures[this.uuid];let t={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(A).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(t.userData=this.userData),e||(A.textures[this.uuid]=t),t}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(A){if(this.mapping!==So)return A;if(A.applyMatrix3(this.matrix),A.x<0||A.x>1)switch(this.wrapS){case kt:A.x=A.x-Math.floor(A.x);break;case Xt:A.x=A.x<0?0:1;break;case Ar:Math.abs(Math.floor(A.x)%2)===1?A.x=Math.ceil(A.x)-A.x:A.x=A.x-Math.floor(A.x);break}if(A.y<0||A.y>1)switch(this.wrapT){case kt:A.y=A.y-Math.floor(A.y);break;case Xt:A.y=A.y<0?0:1;break;case Ar:Math.abs(Math.floor(A.y)%2)===1?A.y=Math.ceil(A.y)-A.y:A.y=A.y-Math.floor(A.y);break}return this.flipY&&(A.y=1-A.y),A}set needsUpdate(A){A===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(A){A===!0&&this.pmremVersion++}};ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=So;ke.DEFAULT_ANISOTROPY=1;var te=class n{constructor(A=0,e=0,t=0,i=1){n.prototype.isVector4=!0,this.x=A,this.y=e,this.z=t,this.w=i}get width(){return this.z}set width(A){this.z=A}get height(){return this.w}set height(A){this.w=A}set(A,e,t,i){return this.x=A,this.y=e,this.z=t,this.w=i,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this.w=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setW(A){return this.w=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this.w=A.w!==void 0?A.w:1,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this.w+=A.w,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this.w+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this.z=A.z+e.z,this.w=A.w+e.w,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this.z+=A.z*e,this.w+=A.w*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this.w-=A.w,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this.w-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this.z=A.z-e.z,this.w=A.w-e.w,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this.w*=A.w,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this.w*=A,this}applyMatrix4(A){let e=this.x,t=this.y,i=this.z,s=this.w,r=A.elements;return this.x=r[0]*e+r[4]*t+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*t+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*t+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*t+r[11]*i+r[15]*s,this}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this.w/=A.w,this}divideScalar(A){return this.multiplyScalar(1/A)}setAxisAngleFromQuaternion(A){this.w=2*Math.acos(A.w);let e=Math.sqrt(1-A.w*A.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=A.x/e,this.y=A.y/e,this.z=A.z/e),this}setAxisAngleFromRotationMatrix(A){let e,t,i,s,o=A.elements,l=o[0],c=o[4],h=o[8],f=o[1],p=o[5],m=o[9],g=o[2],d=o[6],u=o[10];if(Math.abs(c-f)<.01&&Math.abs(h-g)<.01&&Math.abs(m-d)<.01){if(Math.abs(c+f)<.1&&Math.abs(h+g)<.1&&Math.abs(m+d)<.1&&Math.abs(l+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,x=(p+1)/2,E=(u+1)/2,P=(c+f)/4,C=(h+g)/4,R=(m+d)/4;return y>x&&y>E?y<.01?(t=0,i=.707106781,s=.707106781):(t=Math.sqrt(y),i=P/t,s=C/t):x>E?x<.01?(t=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),t=P/i,s=R/i):E<.01?(t=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),t=C/s,i=R/s),this.set(t,i,s,e),this}let _=Math.sqrt((d-m)*(d-m)+(h-g)*(h-g)+(f-c)*(f-c));return Math.abs(_)<.001&&(_=1),this.x=(d-m)/_,this.y=(h-g)/_,this.z=(f-c)/_,this.w=Math.acos((l+p+u-1)/2),this}setFromMatrixPosition(A){let e=A.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this.w=Math.min(this.w,A.w),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this.w=Math.max(this.w,A.w),this}clamp(A,e){return this.x=GA(this.x,A.x,e.x),this.y=GA(this.y,A.y,e.y),this.z=GA(this.z,A.z,e.z),this.w=GA(this.w,A.w,e.w),this}clampScalar(A,e){return this.x=GA(this.x,A,e),this.y=GA(this.y,A,e),this.z=GA(this.z,A,e),this.w=GA(this.w,A,e),this}clampLength(A,e){let t=this.length();return this.divideScalar(t||1).multiplyScalar(GA(t,A,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z+this.w*A.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this.z+=(A.z-this.z)*e,this.w+=(A.w-this.w)*e,this}lerpVectors(A,e,t){return this.x=A.x+(e.x-A.x)*t,this.y=A.y+(e.y-A.y)*t,this.z=A.z+(e.z-A.z)*t,this.w=A.w+(e.w-A.w)*t,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z&&A.w===this.w}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this.z=A[e+2],this.w=A[e+3],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A[e+2]=this.z,A[e+3]=this.w,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this.z=A.getZ(e),this.w=A.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sr=class extends Ft{constructor(A=1,e=1,t={}){super(),this.isRenderTarget=!0,this.width=A,this.height=e,this.depth=1,this.scissor=new te(0,0,A,e),this.scissorTest=!1,this.viewport=new te(0,0,A,e);let i={width:A,height:e,depth:1};t=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ht,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},t);let s=new ke(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace);s.flipY=!1,s.generateMipmaps=t.generateMipmaps,s.internalFormat=t.internalFormat,this.textures=[];let r=t.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=t.depthTexture,this.samples=t.samples}get texture(){return this.textures[0]}set texture(A){this.textures[0]=A}set depthTexture(A){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),A!==null&&(A.renderTarget=this),this._depthTexture=A}get depthTexture(){return this._depthTexture}setSize(A,e,t=1){if(this.width!==A||this.height!==e||this.depth!==t){this.width=A,this.height=e,this.depth=t;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=A,this.textures[i].image.height=e,this.textures[i].image.depth=t;this.dispose()}this.viewport.set(0,0,A,e),this.scissor.set(0,0,A,e)}clone(){return new this.constructor().copy(this)}copy(A){this.width=A.width,this.height=A.height,this.depth=A.depth,this.scissor.copy(A.scissor),this.scissorTest=A.scissorTest,this.viewport.copy(A.viewport),this.textures.length=0;for(let t=0,i=A.textures.length;t<i;t++)this.textures[t]=A.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let e=Object.assign({},A.texture.image);return this.texture.source=new Ui(e),this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,A.depthTexture!==null&&(this.depthTexture=A.depthTexture.clone()),this.samples=A.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gt=class extends sr{constructor(A=1,e=1,t={}){super(A,e,t),this.isWebGLRenderTarget=!0}},zi=class extends ke{constructor(A=null,e=1,t=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:A,width:e,height:t,depth:i},this.magFilter=We,this.minFilter=We,this.wrapR=Xt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(A){this.layerUpdates.add(A)}clearLayerUpdates(){this.layerUpdates.clear()}};var rr=class extends ke{constructor(A=null,e=1,t=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:A,width:e,height:t,depth:i},this.magFilter=We,this.minFilter=We,this.wrapR=Xt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ye=class{constructor(A=0,e=0,t=0,i=1){this.isQuaternion=!0,this._x=A,this._y=e,this._z=t,this._w=i}static slerpFlat(A,e,t,i,s,r,a){let o=t[i+0],l=t[i+1],c=t[i+2],h=t[i+3],f=s[r+0],p=s[r+1],m=s[r+2],g=s[r+3];if(a===0){A[e+0]=o,A[e+1]=l,A[e+2]=c,A[e+3]=h;return}if(a===1){A[e+0]=f,A[e+1]=p,A[e+2]=m,A[e+3]=g;return}if(h!==g||o!==f||l!==p||c!==m){let d=1-a,u=o*f+l*p+c*m+h*g,_=u>=0?1:-1,y=1-u*u;if(y>Number.EPSILON){let E=Math.sqrt(y),P=Math.atan2(E,u*_);d=Math.sin(d*P)/E,a=Math.sin(a*P)/E}let x=a*_;if(o=o*d+f*x,l=l*d+p*x,c=c*d+m*x,h=h*d+g*x,d===1-a){let E=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=E,l*=E,c*=E,h*=E}}A[e]=o,A[e+1]=l,A[e+2]=c,A[e+3]=h}static multiplyQuaternionsFlat(A,e,t,i,s,r){let a=t[i],o=t[i+1],l=t[i+2],c=t[i+3],h=s[r],f=s[r+1],p=s[r+2],m=s[r+3];return A[e]=a*m+c*h+o*p-l*f,A[e+1]=o*m+c*f+l*h-a*p,A[e+2]=l*m+c*p+a*f-o*h,A[e+3]=c*m-a*h-o*f-l*p,A}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get w(){return this._w}set w(A){this._w=A,this._onChangeCallback()}set(A,e,t,i){return this._x=A,this._y=e,this._z=t,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(A){return this._x=A.x,this._y=A.y,this._z=A.z,this._w=A.w,this._onChangeCallback(),this}setFromEuler(A,e=!0){let t=A._x,i=A._y,s=A._z,r=A._order,a=Math.cos,o=Math.sin,l=a(t/2),c=a(i/2),h=a(s/2),f=o(t/2),p=o(i/2),m=o(s/2);switch(r){case"XYZ":this._x=f*c*h+l*p*m,this._y=l*p*h-f*c*m,this._z=l*c*m+f*p*h,this._w=l*c*h-f*p*m;break;case"YXZ":this._x=f*c*h+l*p*m,this._y=l*p*h-f*c*m,this._z=l*c*m-f*p*h,this._w=l*c*h+f*p*m;break;case"ZXY":this._x=f*c*h-l*p*m,this._y=l*p*h+f*c*m,this._z=l*c*m+f*p*h,this._w=l*c*h-f*p*m;break;case"ZYX":this._x=f*c*h-l*p*m,this._y=l*p*h+f*c*m,this._z=l*c*m-f*p*h,this._w=l*c*h+f*p*m;break;case"YZX":this._x=f*c*h+l*p*m,this._y=l*p*h+f*c*m,this._z=l*c*m-f*p*h,this._w=l*c*h-f*p*m;break;case"XZY":this._x=f*c*h-l*p*m,this._y=l*p*h-f*c*m,this._z=l*c*m+f*p*h,this._w=l*c*h+f*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(A,e){let t=e/2,i=Math.sin(t);return this._x=A.x*i,this._y=A.y*i,this._z=A.z*i,this._w=Math.cos(t),this._onChangeCallback(),this}setFromRotationMatrix(A){let e=A.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10],f=t+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(c-o)*p,this._y=(s-l)*p,this._z=(r-i)*p}else if(t>a&&t>h){let p=2*Math.sqrt(1+t-a-h);this._w=(c-o)/p,this._x=.25*p,this._y=(i+r)/p,this._z=(s+l)/p}else if(a>h){let p=2*Math.sqrt(1+a-t-h);this._w=(s-l)/p,this._x=(i+r)/p,this._y=.25*p,this._z=(o+c)/p}else{let p=2*Math.sqrt(1+h-t-a);this._w=(r-i)/p,this._x=(s+l)/p,this._y=(o+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(A,e){let t=A.dot(e)+1;return t<Number.EPSILON?(t=0,Math.abs(A.x)>Math.abs(A.z)?(this._x=-A.y,this._y=A.x,this._z=0,this._w=t):(this._x=0,this._y=-A.z,this._z=A.y,this._w=t)):(this._x=A.y*e.z-A.z*e.y,this._y=A.z*e.x-A.x*e.z,this._z=A.x*e.y-A.y*e.x,this._w=t),this.normalize()}angleTo(A){return 2*Math.acos(Math.abs(GA(this.dot(A),-1,1)))}rotateTowards(A,e){let t=this.angleTo(A);if(t===0)return this;let i=Math.min(1,e/t);return this.slerp(A,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(A){return this._x*A._x+this._y*A._y+this._z*A._z+this._w*A._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let A=this.length();return A===0?(this._x=0,this._y=0,this._z=0,this._w=1):(A=1/A,this._x=this._x*A,this._y=this._y*A,this._z=this._z*A,this._w=this._w*A),this._onChangeCallback(),this}multiply(A){return this.multiplyQuaternions(this,A)}premultiply(A){return this.multiplyQuaternions(A,this)}multiplyQuaternions(A,e){let t=A._x,i=A._y,s=A._z,r=A._w,a=e._x,o=e._y,l=e._z,c=e._w;return this._x=t*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-t*l,this._z=s*c+r*l+t*o-i*a,this._w=r*c-t*a-i*o-s*l,this._onChangeCallback(),this}slerp(A,e){if(e===0)return this;if(e===1)return this.copy(A);let t=this._x,i=this._y,s=this._z,r=this._w,a=r*A._w+t*A._x+i*A._y+s*A._z;if(a<0?(this._w=-A._w,this._x=-A._x,this._y=-A._y,this._z=-A._z,a=-a):this.copy(A),a>=1)return this._w=r,this._x=t,this._y=i,this._z=s,this;let o=1-a*a;if(o<=Number.EPSILON){let p=1-e;return this._w=p*r+e*this._w,this._x=p*t+e*this._x,this._y=p*i+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}let l=Math.sqrt(o),c=Math.atan2(l,a),h=Math.sin((1-e)*c)/l,f=Math.sin(e*c)/l;return this._w=r*h+this._w*f,this._x=t*h+this._x*f,this._y=i*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(A,e,t){return this.copy(A).slerp(e,t)}random(){let A=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),t=Math.random(),i=Math.sqrt(1-t),s=Math.sqrt(t);return this.set(i*Math.sin(A),i*Math.cos(A),s*Math.sin(e),s*Math.cos(e))}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._w===this._w}fromArray(A,e=0){return this._x=A[e],this._y=A[e+1],this._z=A[e+2],this._w=A[e+3],this._onChangeCallback(),this}toArray(A=[],e=0){return A[e]=this._x,A[e+1]=this._y,A[e+2]=this._z,A[e+3]=this._w,A}fromBufferAttribute(A,e){return this._x=A.getX(e),this._y=A.getY(e),this._z=A.getZ(e),this._w=A.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(A=0,e=0,t=0){n.prototype.isVector3=!0,this.x=A,this.y=e,this.z=t}set(A,e,t){return t===void 0&&(t=this.z),this.x=A,this.y=e,this.z=t,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this.z=A.z+e.z,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this.z+=A.z*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this.z=A.z-e.z,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this}multiplyVectors(A,e){return this.x=A.x*e.x,this.y=A.y*e.y,this.z=A.z*e.z,this}applyEuler(A){return this.applyQuaternion(Il.setFromEuler(A))}applyAxisAngle(A,e){return this.applyQuaternion(Il.setFromAxisAngle(A,e))}applyMatrix3(A){let e=this.x,t=this.y,i=this.z,s=A.elements;return this.x=s[0]*e+s[3]*t+s[6]*i,this.y=s[1]*e+s[4]*t+s[7]*i,this.z=s[2]*e+s[5]*t+s[8]*i,this}applyNormalMatrix(A){return this.applyMatrix3(A).normalize()}applyMatrix4(A){let e=this.x,t=this.y,i=this.z,s=A.elements,r=1/(s[3]*e+s[7]*t+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*t+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*t+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*t+s[10]*i+s[14])*r,this}applyQuaternion(A){let e=this.x,t=this.y,i=this.z,s=A.x,r=A.y,a=A.z,o=A.w,l=2*(r*i-a*t),c=2*(a*e-s*i),h=2*(s*t-r*e);return this.x=e+o*l+r*h-a*c,this.y=t+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(A){return this.applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix)}unproject(A){return this.applyMatrix4(A.projectionMatrixInverse).applyMatrix4(A.matrixWorld)}transformDirection(A){let e=this.x,t=this.y,i=this.z,s=A.elements;return this.x=s[0]*e+s[4]*t+s[8]*i,this.y=s[1]*e+s[5]*t+s[9]*i,this.z=s[2]*e+s[6]*t+s[10]*i,this.normalize()}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this}divideScalar(A){return this.multiplyScalar(1/A)}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this}clamp(A,e){return this.x=GA(this.x,A.x,e.x),this.y=GA(this.y,A.y,e.y),this.z=GA(this.z,A.z,e.z),this}clampScalar(A,e){return this.x=GA(this.x,A,e),this.y=GA(this.y,A,e),this.z=GA(this.z,A,e),this}clampLength(A,e){let t=this.length();return this.divideScalar(t||1).multiplyScalar(GA(t,A,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this.z+=(A.z-this.z)*e,this}lerpVectors(A,e,t){return this.x=A.x+(e.x-A.x)*t,this.y=A.y+(e.y-A.y)*t,this.z=A.z+(e.z-A.z)*t,this}cross(A){return this.crossVectors(this,A)}crossVectors(A,e){let t=A.x,i=A.y,s=A.z,r=e.x,a=e.y,o=e.z;return this.x=i*o-s*a,this.y=s*r-t*o,this.z=t*a-i*r,this}projectOnVector(A){let e=A.lengthSq();if(e===0)return this.set(0,0,0);let t=A.dot(this)/e;return this.copy(A).multiplyScalar(t)}projectOnPlane(A){return Qa.copy(this).projectOnVector(A),this.sub(Qa)}reflect(A){return this.sub(Qa.copy(A).multiplyScalar(2*this.dot(A)))}angleTo(A){let e=Math.sqrt(this.lengthSq()*A.lengthSq());if(e===0)return Math.PI/2;let t=this.dot(A)/e;return Math.acos(GA(t,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let e=this.x-A.x,t=this.y-A.y,i=this.z-A.z;return e*e+t*t+i*i}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)+Math.abs(this.z-A.z)}setFromSpherical(A){return this.setFromSphericalCoords(A.radius,A.phi,A.theta)}setFromSphericalCoords(A,e,t){let i=Math.sin(e)*A;return this.x=i*Math.sin(t),this.y=Math.cos(e)*A,this.z=i*Math.cos(t),this}setFromCylindrical(A){return this.setFromCylindricalCoords(A.radius,A.theta,A.y)}setFromCylindricalCoords(A,e,t){return this.x=A*Math.sin(e),this.y=t,this.z=A*Math.cos(e),this}setFromMatrixPosition(A){let e=A.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(A){let e=this.setFromMatrixColumn(A,0).length(),t=this.setFromMatrixColumn(A,1).length(),i=this.setFromMatrixColumn(A,2).length();return this.x=e,this.y=t,this.z=i,this}setFromMatrixColumn(A,e){return this.fromArray(A.elements,e*4)}setFromMatrix3Column(A,e){return this.fromArray(A.elements,e*3)}setFromEuler(A){return this.x=A._x,this.y=A._y,this.z=A._z,this}setFromColor(A){return this.x=A.r,this.y=A.g,this.z=A.b,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this.z=A[e+2],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A[e+2]=this.z,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this.z=A.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let A=Math.random()*Math.PI*2,e=Math.random()*2-1,t=Math.sqrt(1-e*e);return this.x=t*Math.cos(A),this.y=e,this.z=t*Math.sin(A),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qa=new k,Il=new Ye,ft=class{constructor(A=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=A,this.max=e}set(A,e){return this.min.copy(A),this.max.copy(e),this}setFromArray(A){this.makeEmpty();for(let e=0,t=A.length;e<t;e+=3)this.expandByPoint(ot.fromArray(A,e));return this}setFromBufferAttribute(A){this.makeEmpty();for(let e=0,t=A.count;e<t;e++)this.expandByPoint(ot.fromBufferAttribute(A,e));return this}setFromPoints(A){this.makeEmpty();for(let e=0,t=A.length;e<t;e++)this.expandByPoint(A[e]);return this}setFromCenterAndSize(A,e){let t=ot.copy(e).multiplyScalar(.5);return this.min.copy(A).sub(t),this.max.copy(A).add(t),this}setFromObject(A,e=!1){return this.makeEmpty(),this.expandByObject(A,e)}clone(){return new this.constructor().copy(this)}copy(A){return this.min.copy(A.min),this.max.copy(A.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(A){return this.isEmpty()?A.set(0,0,0):A.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(A){return this.isEmpty()?A.set(0,0,0):A.subVectors(this.max,this.min)}expandByPoint(A){return this.min.min(A),this.max.max(A),this}expandByVector(A){return this.min.sub(A),this.max.add(A),this}expandByScalar(A){return this.min.addScalar(-A),this.max.addScalar(A),this}expandByObject(A,e=!1){A.updateWorldMatrix(!1,!1);let t=A.geometry;if(t!==void 0){let s=t.getAttribute("position");if(e===!0&&s!==void 0&&A.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)A.isMesh===!0?A.getVertexPosition(r,ot):ot.fromBufferAttribute(s,r),ot.applyMatrix4(A.matrixWorld),this.expandByPoint(ot);else A.boundingBox!==void 0?(A.boundingBox===null&&A.computeBoundingBox(),Ss.copy(A.boundingBox)):(t.boundingBox===null&&t.computeBoundingBox(),Ss.copy(t.boundingBox)),Ss.applyMatrix4(A.matrixWorld),this.union(Ss)}let i=A.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(A){return A.x>=this.min.x&&A.x<=this.max.x&&A.y>=this.min.y&&A.y<=this.max.y&&A.z>=this.min.z&&A.z<=this.max.z}containsBox(A){return this.min.x<=A.min.x&&A.max.x<=this.max.x&&this.min.y<=A.min.y&&A.max.y<=this.max.y&&this.min.z<=A.min.z&&A.max.z<=this.max.z}getParameter(A,e){return e.set((A.x-this.min.x)/(this.max.x-this.min.x),(A.y-this.min.y)/(this.max.y-this.min.y),(A.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(A){return A.max.x>=this.min.x&&A.min.x<=this.max.x&&A.max.y>=this.min.y&&A.min.y<=this.max.y&&A.max.z>=this.min.z&&A.min.z<=this.max.z}intersectsSphere(A){return this.clampPoint(A.center,ot),ot.distanceToSquared(A.center)<=A.radius*A.radius}intersectsPlane(A){let e,t;return A.normal.x>0?(e=A.normal.x*this.min.x,t=A.normal.x*this.max.x):(e=A.normal.x*this.max.x,t=A.normal.x*this.min.x),A.normal.y>0?(e+=A.normal.y*this.min.y,t+=A.normal.y*this.max.y):(e+=A.normal.y*this.max.y,t+=A.normal.y*this.min.y),A.normal.z>0?(e+=A.normal.z*this.min.z,t+=A.normal.z*this.max.z):(e+=A.normal.z*this.max.z,t+=A.normal.z*this.min.z),e<=-A.constant&&t>=-A.constant}intersectsTriangle(A){if(this.isEmpty())return!1;this.getCenter(bi),Ps.subVectors(this.max,bi),Nn.subVectors(A.a,bi),On.subVectors(A.b,bi),Hn.subVectors(A.c,bi),Ht.subVectors(On,Nn),Gt.subVectors(Hn,On),on.subVectors(Nn,Hn);let e=[0,-Ht.z,Ht.y,0,-Gt.z,Gt.y,0,-on.z,on.y,Ht.z,0,-Ht.x,Gt.z,0,-Gt.x,on.z,0,-on.x,-Ht.y,Ht.x,0,-Gt.y,Gt.x,0,-on.y,on.x,0];return!Va(e,Nn,On,Hn,Ps)||(e=[1,0,0,0,1,0,0,0,1],!Va(e,Nn,On,Hn,Ps))?!1:(Ts.crossVectors(Ht,Gt),e=[Ts.x,Ts.y,Ts.z],Va(e,Nn,On,Hn,Ps))}clampPoint(A,e){return e.copy(A).clamp(this.min,this.max)}distanceToPoint(A){return this.clampPoint(A,ot).distanceTo(A)}getBoundingSphere(A){return this.isEmpty()?A.makeEmpty():(this.getCenter(A.center),A.radius=this.getSize(ot).length()*.5),A}intersect(A){return this.min.max(A.min),this.max.min(A.max),this.isEmpty()&&this.makeEmpty(),this}union(A){return this.min.min(A.min),this.max.max(A.max),this}applyMatrix4(A){return this.isEmpty()?this:(Et[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(A),Et[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(A),Et[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(A),Et[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(A),Et[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(A),Et[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(A),Et[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(A),Et[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(A),this.setFromPoints(Et),this)}translate(A){return this.min.add(A),this.max.add(A),this}equals(A){return A.min.equals(this.min)&&A.max.equals(this.max)}},Et=[new k,new k,new k,new k,new k,new k,new k,new k],ot=new k,Ss=new ft,Nn=new k,On=new k,Hn=new k,Ht=new k,Gt=new k,on=new k,bi=new k,Ps=new k,Ts=new k,ln=new k;function Va(n,A,e,t,i){for(let s=0,r=n.length-3;s<=r;s+=3){ln.fromArray(n,s);let a=i.x*Math.abs(ln.x)+i.y*Math.abs(ln.y)+i.z*Math.abs(ln.z),o=A.dot(ln),l=e.dot(ln),c=t.dot(ln);if(Math.max(-Math.max(o,l,c),Math.min(o,l,c))>a)return!1}return!0}var tf=new ft,Ei=new k,Wa=new k,Ke=class{constructor(A=new k,e=-1){this.isSphere=!0,this.center=A,this.radius=e}set(A,e){return this.center.copy(A),this.radius=e,this}setFromPoints(A,e){let t=this.center;e!==void 0?t.copy(e):tf.setFromPoints(A).getCenter(t);let i=0;for(let s=0,r=A.length;s<r;s++)i=Math.max(i,t.distanceToSquared(A[s]));return this.radius=Math.sqrt(i),this}copy(A){return this.center.copy(A.center),this.radius=A.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(A){return A.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(A){return A.distanceTo(this.center)-this.radius}intersectsSphere(A){let e=this.radius+A.radius;return A.center.distanceToSquared(this.center)<=e*e}intersectsBox(A){return A.intersectsSphere(this)}intersectsPlane(A){return Math.abs(A.distanceToPoint(this.center))<=this.radius}clampPoint(A,e){let t=this.center.distanceToSquared(A);return e.copy(A),t>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(A){return this.isEmpty()?(A.makeEmpty(),A):(A.set(this.center,this.center),A.expandByScalar(this.radius),A)}applyMatrix4(A){return this.center.applyMatrix4(A),this.radius=this.radius*A.getMaxScaleOnAxis(),this}translate(A){return this.center.add(A),this}expandByPoint(A){if(this.isEmpty())return this.center.copy(A),this.radius=0,this;Ei.subVectors(A,this.center);let e=Ei.lengthSq();if(e>this.radius*this.radius){let t=Math.sqrt(e),i=(t-this.radius)*.5;this.center.addScaledVector(Ei,i/t),this.radius+=i}return this}union(A){return A.isEmpty()?this:this.isEmpty()?(this.copy(A),this):(this.center.equals(A.center)===!0?this.radius=Math.max(this.radius,A.radius):(Wa.subVectors(A.center,this.center).setLength(A.radius),this.expandByPoint(Ei.copy(A.center).add(Wa)),this.expandByPoint(Ei.copy(A.center).sub(Wa))),this)}equals(A){return A.center.equals(this.center)&&A.radius===this.radius}clone(){return new this.constructor().copy(this)}},St=new k,Ya=new k,Cs=new k,Qt=new k,Xa=new k,Rs=new k,qa=new k,ti=class{constructor(A=new k,e=new k(0,0,-1)){this.origin=A,this.direction=e}set(A,e){return this.origin.copy(A),this.direction.copy(e),this}copy(A){return this.origin.copy(A.origin),this.direction.copy(A.direction),this}at(A,e){return e.copy(this.origin).addScaledVector(this.direction,A)}lookAt(A){return this.direction.copy(A).sub(this.origin).normalize(),this}recast(A){return this.origin.copy(this.at(A,St)),this}closestPointToPoint(A,e){e.subVectors(A,this.origin);let t=e.dot(this.direction);return t<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,t)}distanceToPoint(A){return Math.sqrt(this.distanceSqToPoint(A))}distanceSqToPoint(A){let e=St.subVectors(A,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(A):(St.copy(this.origin).addScaledVector(this.direction,e),St.distanceToSquared(A))}distanceSqToSegment(A,e,t,i){Ya.copy(A).add(e).multiplyScalar(.5),Cs.copy(e).sub(A).normalize(),Qt.copy(this.origin).sub(Ya);let s=A.distanceTo(e)*.5,r=-this.direction.dot(Cs),a=Qt.dot(this.direction),o=-Qt.dot(Cs),l=Qt.lengthSq(),c=Math.abs(1-r*r),h,f,p,m;if(c>0)if(h=r*o-a,f=r*a-o,m=s*c,h>=0)if(f>=-m)if(f<=m){let g=1/c;h*=g,f*=g,p=h*(h+r*f+2*a)+f*(r*h+f+2*o)+l}else f=s,h=Math.max(0,-(r*f+a)),p=-h*h+f*(f+2*o)+l;else f=-s,h=Math.max(0,-(r*f+a)),p=-h*h+f*(f+2*o)+l;else f<=-m?(h=Math.max(0,-(-r*s+a)),f=h>0?-s:Math.min(Math.max(-s,-o),s),p=-h*h+f*(f+2*o)+l):f<=m?(h=0,f=Math.min(Math.max(-s,-o),s),p=f*(f+2*o)+l):(h=Math.max(0,-(r*s+a)),f=h>0?s:Math.min(Math.max(-s,-o),s),p=-h*h+f*(f+2*o)+l);else f=r>0?-s:s,h=Math.max(0,-(r*f+a)),p=-h*h+f*(f+2*o)+l;return t&&t.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Ya).addScaledVector(Cs,f),p}intersectSphere(A,e){St.subVectors(A.center,this.origin);let t=St.dot(this.direction),i=St.dot(St)-t*t,s=A.radius*A.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=t-r,o=t+r;return o<0?null:a<0?this.at(o,e):this.at(a,e)}intersectsSphere(A){return this.distanceSqToPoint(A.center)<=A.radius*A.radius}distanceToPlane(A){let e=A.normal.dot(this.direction);if(e===0)return A.distanceToPoint(this.origin)===0?0:null;let t=-(this.origin.dot(A.normal)+A.constant)/e;return t>=0?t:null}intersectPlane(A,e){let t=this.distanceToPlane(A);return t===null?null:this.at(t,e)}intersectsPlane(A){let e=A.distanceToPoint(this.origin);return e===0||A.normal.dot(this.direction)*e<0}intersectBox(A,e){let t,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(t=(A.min.x-f.x)*l,i=(A.max.x-f.x)*l):(t=(A.max.x-f.x)*l,i=(A.min.x-f.x)*l),c>=0?(s=(A.min.y-f.y)*c,r=(A.max.y-f.y)*c):(s=(A.max.y-f.y)*c,r=(A.min.y-f.y)*c),t>r||s>i||((s>t||isNaN(t))&&(t=s),(r<i||isNaN(i))&&(i=r),h>=0?(a=(A.min.z-f.z)*h,o=(A.max.z-f.z)*h):(a=(A.max.z-f.z)*h,o=(A.min.z-f.z)*h),t>o||a>i)||((a>t||t!==t)&&(t=a),(o<i||i!==i)&&(i=o),i<0)?null:this.at(t>=0?t:i,e)}intersectsBox(A){return this.intersectBox(A,St)!==null}intersectTriangle(A,e,t,i,s){Xa.subVectors(e,A),Rs.subVectors(t,A),qa.crossVectors(Xa,Rs);let r=this.direction.dot(qa),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Qt.subVectors(this.origin,A);let o=a*this.direction.dot(Rs.crossVectors(Qt,Rs));if(o<0)return null;let l=a*this.direction.dot(Xa.cross(Qt));if(l<0||o+l>r)return null;let c=-a*Qt.dot(qa);return c<0?null:this.at(c/r,s)}applyMatrix4(A){return this.origin.applyMatrix4(A),this.direction.transformDirection(A),this}equals(A){return A.origin.equals(this.origin)&&A.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},LA=class n{constructor(A,e,t,i,s,r,a,o,l,c,h,f,p,m,g,d){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],A!==void 0&&this.set(A,e,t,i,s,r,a,o,l,c,h,f,p,m,g,d)}set(A,e,t,i,s,r,a,o,l,c,h,f,p,m,g,d){let u=this.elements;return u[0]=A,u[4]=e,u[8]=t,u[12]=i,u[1]=s,u[5]=r,u[9]=a,u[13]=o,u[2]=l,u[6]=c,u[10]=h,u[14]=f,u[3]=p,u[7]=m,u[11]=g,u[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(A){let e=this.elements,t=A.elements;return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],this}copyPosition(A){let e=this.elements,t=A.elements;return e[12]=t[12],e[13]=t[13],e[14]=t[14],this}setFromMatrix3(A){let e=A.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(A,e,t){return A.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),t.setFromMatrixColumn(this,2),this}makeBasis(A,e,t){return this.set(A.x,e.x,t.x,0,A.y,e.y,t.y,0,A.z,e.z,t.z,0,0,0,0,1),this}extractRotation(A){let e=this.elements,t=A.elements,i=1/Gn.setFromMatrixColumn(A,0).length(),s=1/Gn.setFromMatrixColumn(A,1).length(),r=1/Gn.setFromMatrixColumn(A,2).length();return e[0]=t[0]*i,e[1]=t[1]*i,e[2]=t[2]*i,e[3]=0,e[4]=t[4]*s,e[5]=t[5]*s,e[6]=t[6]*s,e[7]=0,e[8]=t[8]*r,e[9]=t[9]*r,e[10]=t[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(A){let e=this.elements,t=A.x,i=A.y,s=A.z,r=Math.cos(t),a=Math.sin(t),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(A.order==="XYZ"){let f=r*c,p=r*h,m=a*c,g=a*h;e[0]=o*c,e[4]=-o*h,e[8]=l,e[1]=p+m*l,e[5]=f-g*l,e[9]=-a*o,e[2]=g-f*l,e[6]=m+p*l,e[10]=r*o}else if(A.order==="YXZ"){let f=o*c,p=o*h,m=l*c,g=l*h;e[0]=f+g*a,e[4]=m*a-p,e[8]=r*l,e[1]=r*h,e[5]=r*c,e[9]=-a,e[2]=p*a-m,e[6]=g+f*a,e[10]=r*o}else if(A.order==="ZXY"){let f=o*c,p=o*h,m=l*c,g=l*h;e[0]=f-g*a,e[4]=-r*h,e[8]=m+p*a,e[1]=p+m*a,e[5]=r*c,e[9]=g-f*a,e[2]=-r*l,e[6]=a,e[10]=r*o}else if(A.order==="ZYX"){let f=r*c,p=r*h,m=a*c,g=a*h;e[0]=o*c,e[4]=m*l-p,e[8]=f*l+g,e[1]=o*h,e[5]=g*l+f,e[9]=p*l-m,e[2]=-l,e[6]=a*o,e[10]=r*o}else if(A.order==="YZX"){let f=r*o,p=r*l,m=a*o,g=a*l;e[0]=o*c,e[4]=g-f*h,e[8]=m*h+p,e[1]=h,e[5]=r*c,e[9]=-a*c,e[2]=-l*c,e[6]=p*h+m,e[10]=f-g*h}else if(A.order==="XZY"){let f=r*o,p=r*l,m=a*o,g=a*l;e[0]=o*c,e[4]=-h,e[8]=l*c,e[1]=f*h+g,e[5]=r*c,e[9]=p*h-m,e[2]=m*h-p,e[6]=a*c,e[10]=g*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(A){return this.compose(nf,A,sf)}lookAt(A,e,t){let i=this.elements;return je.subVectors(A,e),je.lengthSq()===0&&(je.z=1),je.normalize(),Vt.crossVectors(t,je),Vt.lengthSq()===0&&(Math.abs(t.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),Vt.crossVectors(t,je)),Vt.normalize(),Bs.crossVectors(je,Vt),i[0]=Vt.x,i[4]=Bs.x,i[8]=je.x,i[1]=Vt.y,i[5]=Bs.y,i[9]=je.y,i[2]=Vt.z,i[6]=Bs.z,i[10]=je.z,this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,e){let t=A.elements,i=e.elements,s=this.elements,r=t[0],a=t[4],o=t[8],l=t[12],c=t[1],h=t[5],f=t[9],p=t[13],m=t[2],g=t[6],d=t[10],u=t[14],_=t[3],y=t[7],x=t[11],E=t[15],P=i[0],C=i[4],R=i[8],M=i[12],v=i[1],S=i[5],B=i[9],I=i[13],z=i[2],V=i[6],N=i[10],K=i[14],Q=i[3],eA=i[7],tA=i[11],nA=i[15];return s[0]=r*P+a*v+o*z+l*Q,s[4]=r*C+a*S+o*V+l*eA,s[8]=r*R+a*B+o*N+l*tA,s[12]=r*M+a*I+o*K+l*nA,s[1]=c*P+h*v+f*z+p*Q,s[5]=c*C+h*S+f*V+p*eA,s[9]=c*R+h*B+f*N+p*tA,s[13]=c*M+h*I+f*K+p*nA,s[2]=m*P+g*v+d*z+u*Q,s[6]=m*C+g*S+d*V+u*eA,s[10]=m*R+g*B+d*N+u*tA,s[14]=m*M+g*I+d*K+u*nA,s[3]=_*P+y*v+x*z+E*Q,s[7]=_*C+y*S+x*V+E*eA,s[11]=_*R+y*B+x*N+E*tA,s[15]=_*M+y*I+x*K+E*nA,this}multiplyScalar(A){let e=this.elements;return e[0]*=A,e[4]*=A,e[8]*=A,e[12]*=A,e[1]*=A,e[5]*=A,e[9]*=A,e[13]*=A,e[2]*=A,e[6]*=A,e[10]*=A,e[14]*=A,e[3]*=A,e[7]*=A,e[11]*=A,e[15]*=A,this}determinant(){let A=this.elements,e=A[0],t=A[4],i=A[8],s=A[12],r=A[1],a=A[5],o=A[9],l=A[13],c=A[2],h=A[6],f=A[10],p=A[14],m=A[3],g=A[7],d=A[11],u=A[15];return m*(+s*o*h-i*l*h-s*a*f+t*l*f+i*a*p-t*o*p)+g*(+e*o*p-e*l*f+s*r*f-i*r*p+i*l*c-s*o*c)+d*(+e*l*h-e*a*p-s*r*h+t*r*p+s*a*c-t*l*c)+u*(-i*a*c-e*o*h+e*a*f+i*r*h-t*r*f+t*o*c)}transpose(){let A=this.elements,e;return e=A[1],A[1]=A[4],A[4]=e,e=A[2],A[2]=A[8],A[8]=e,e=A[6],A[6]=A[9],A[9]=e,e=A[3],A[3]=A[12],A[12]=e,e=A[7],A[7]=A[13],A[13]=e,e=A[11],A[11]=A[14],A[14]=e,this}setPosition(A,e,t){let i=this.elements;return A.isVector3?(i[12]=A.x,i[13]=A.y,i[14]=A.z):(i[12]=A,i[13]=e,i[14]=t),this}invert(){let A=this.elements,e=A[0],t=A[1],i=A[2],s=A[3],r=A[4],a=A[5],o=A[6],l=A[7],c=A[8],h=A[9],f=A[10],p=A[11],m=A[12],g=A[13],d=A[14],u=A[15],_=h*d*l-g*f*l+g*o*p-a*d*p-h*o*u+a*f*u,y=m*f*l-c*d*l-m*o*p+r*d*p+c*o*u-r*f*u,x=c*g*l-m*h*l+m*a*p-r*g*p-c*a*u+r*h*u,E=m*h*o-c*g*o-m*a*f+r*g*f+c*a*d-r*h*d,P=e*_+t*y+i*x+s*E;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/P;return A[0]=_*C,A[1]=(g*f*s-h*d*s-g*i*p+t*d*p+h*i*u-t*f*u)*C,A[2]=(a*d*s-g*o*s+g*i*l-t*d*l-a*i*u+t*o*u)*C,A[3]=(h*o*s-a*f*s-h*i*l+t*f*l+a*i*p-t*o*p)*C,A[4]=y*C,A[5]=(c*d*s-m*f*s+m*i*p-e*d*p-c*i*u+e*f*u)*C,A[6]=(m*o*s-r*d*s-m*i*l+e*d*l+r*i*u-e*o*u)*C,A[7]=(r*f*s-c*o*s+c*i*l-e*f*l-r*i*p+e*o*p)*C,A[8]=x*C,A[9]=(m*h*s-c*g*s-m*t*p+e*g*p+c*t*u-e*h*u)*C,A[10]=(r*g*s-m*a*s+m*t*l-e*g*l-r*t*u+e*a*u)*C,A[11]=(c*a*s-r*h*s-c*t*l+e*h*l+r*t*p-e*a*p)*C,A[12]=E*C,A[13]=(c*g*i-m*h*i+m*t*f-e*g*f-c*t*d+e*h*d)*C,A[14]=(m*a*i-r*g*i-m*t*o+e*g*o+r*t*d-e*a*d)*C,A[15]=(r*h*i-c*a*i+c*t*o-e*h*o-r*t*f+e*a*f)*C,this}scale(A){let e=this.elements,t=A.x,i=A.y,s=A.z;return e[0]*=t,e[4]*=i,e[8]*=s,e[1]*=t,e[5]*=i,e[9]*=s,e[2]*=t,e[6]*=i,e[10]*=s,e[3]*=t,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let A=this.elements,e=A[0]*A[0]+A[1]*A[1]+A[2]*A[2],t=A[4]*A[4]+A[5]*A[5]+A[6]*A[6],i=A[8]*A[8]+A[9]*A[9]+A[10]*A[10];return Math.sqrt(Math.max(e,t,i))}makeTranslation(A,e,t){return A.isVector3?this.set(1,0,0,A.x,0,1,0,A.y,0,0,1,A.z,0,0,0,1):this.set(1,0,0,A,0,1,0,e,0,0,1,t,0,0,0,1),this}makeRotationX(A){let e=Math.cos(A),t=Math.sin(A);return this.set(1,0,0,0,0,e,-t,0,0,t,e,0,0,0,0,1),this}makeRotationY(A){let e=Math.cos(A),t=Math.sin(A);return this.set(e,0,t,0,0,1,0,0,-t,0,e,0,0,0,0,1),this}makeRotationZ(A){let e=Math.cos(A),t=Math.sin(A);return this.set(e,-t,0,0,t,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(A,e){let t=Math.cos(e),i=Math.sin(e),s=1-t,r=A.x,a=A.y,o=A.z,l=s*r,c=s*a;return this.set(l*r+t,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+t,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+t,0,0,0,0,1),this}makeScale(A,e,t){return this.set(A,0,0,0,0,e,0,0,0,0,t,0,0,0,0,1),this}makeShear(A,e,t,i,s,r){return this.set(1,t,s,0,A,1,r,0,e,i,1,0,0,0,0,1),this}compose(A,e,t){let i=this.elements,s=e._x,r=e._y,a=e._z,o=e._w,l=s+s,c=r+r,h=a+a,f=s*l,p=s*c,m=s*h,g=r*c,d=r*h,u=a*h,_=o*l,y=o*c,x=o*h,E=t.x,P=t.y,C=t.z;return i[0]=(1-(g+u))*E,i[1]=(p+x)*E,i[2]=(m-y)*E,i[3]=0,i[4]=(p-x)*P,i[5]=(1-(f+u))*P,i[6]=(d+_)*P,i[7]=0,i[8]=(m+y)*C,i[9]=(d-_)*C,i[10]=(1-(f+g))*C,i[11]=0,i[12]=A.x,i[13]=A.y,i[14]=A.z,i[15]=1,this}decompose(A,e,t){let i=this.elements,s=Gn.set(i[0],i[1],i[2]).length(),r=Gn.set(i[4],i[5],i[6]).length(),a=Gn.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),A.x=i[12],A.y=i[13],A.z=i[14],lt.copy(this);let l=1/s,c=1/r,h=1/a;return lt.elements[0]*=l,lt.elements[1]*=l,lt.elements[2]*=l,lt.elements[4]*=c,lt.elements[5]*=c,lt.elements[6]*=c,lt.elements[8]*=h,lt.elements[9]*=h,lt.elements[10]*=h,e.setFromRotationMatrix(lt),t.x=s,t.y=r,t.z=a,this}makePerspective(A,e,t,i,s,r,a=mt){let o=this.elements,l=2*s/(e-A),c=2*s/(t-i),h=(e+A)/(e-A),f=(t+i)/(t-i),p,m;if(a===mt)p=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(a===Fi)p=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return o[0]=l,o[4]=0,o[8]=h,o[12]=0,o[1]=0,o[5]=c,o[9]=f,o[13]=0,o[2]=0,o[6]=0,o[10]=p,o[14]=m,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(A,e,t,i,s,r,a=mt){let o=this.elements,l=1/(e-A),c=1/(t-i),h=1/(r-s),f=(e+A)*l,p=(t+i)*c,m,g;if(a===mt)m=(r+s)*h,g=-2*h;else if(a===Fi)m=s*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return o[0]=2*l,o[4]=0,o[8]=0,o[12]=-f,o[1]=0,o[5]=2*c,o[9]=0,o[13]=-p,o[2]=0,o[6]=0,o[10]=g,o[14]=-m,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(A){let e=this.elements,t=A.elements;for(let i=0;i<16;i++)if(e[i]!==t[i])return!1;return!0}fromArray(A,e=0){for(let t=0;t<16;t++)this.elements[t]=A[t+e];return this}toArray(A=[],e=0){let t=this.elements;return A[e]=t[0],A[e+1]=t[1],A[e+2]=t[2],A[e+3]=t[3],A[e+4]=t[4],A[e+5]=t[5],A[e+6]=t[6],A[e+7]=t[7],A[e+8]=t[8],A[e+9]=t[9],A[e+10]=t[10],A[e+11]=t[11],A[e+12]=t[12],A[e+13]=t[13],A[e+14]=t[14],A[e+15]=t[15],A}},Gn=new k,lt=new LA,nf=new k(0,0,0),sf=new k(1,1,1),Vt=new k,Bs=new k,je=new k,Dl=new LA,kl=new Ye,Ze=class n{constructor(A=0,e=0,t=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=A,this._y=e,this._z=t,this._order=i}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get order(){return this._order}set order(A){this._order=A,this._onChangeCallback()}set(A,e,t,i=this._order){return this._x=A,this._y=e,this._z=t,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(A){return this._x=A._x,this._y=A._y,this._z=A._z,this._order=A._order,this._onChangeCallback(),this}setFromRotationMatrix(A,e=this._order,t=!0){let i=A.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],f=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(GA(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-GA(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(GA(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(o,s));break;case"ZYX":this._y=Math.asin(-GA(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(o,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(GA(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-GA(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,t===!0&&this._onChangeCallback(),this}setFromQuaternion(A,e,t){return Dl.makeRotationFromQuaternion(A),this.setFromRotationMatrix(Dl,e,t)}setFromVector3(A,e=this._order){return this.set(A.x,A.y,A.z,e)}reorder(A){return kl.setFromEuler(this),this.setFromQuaternion(kl,A)}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._order===this._order}fromArray(A){return this._x=A[0],this._y=A[1],this._z=A[2],A[3]!==void 0&&(this._order=A[3]),this._onChangeCallback(),this}toArray(A=[],e=0){return A[e]=this._x,A[e+1]=this._y,A[e+2]=this._z,A[e+3]=this._order,A}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ze.DEFAULT_ORDER="XYZ";var Ni=class{constructor(){this.mask=1}set(A){this.mask=(1<<A|0)>>>0}enable(A){this.mask|=1<<A|0}enableAll(){this.mask=-1}toggle(A){this.mask^=1<<A|0}disable(A){this.mask&=~(1<<A|0)}disableAll(){this.mask=0}test(A){return(this.mask&A.mask)!==0}isEnabled(A){return(this.mask&(1<<A|0))!==0}},rf=0,Fl=new k,Qn=new Ye,Pt=new LA,Is=new k,Si=new k,af=new k,of=new Ye,Ll=new k(1,0,0),Ul=new k(0,1,0),zl=new k(0,0,1),Nl={type:"added"},lf={type:"removed"},Vn={type:"childadded",child:null},ja={type:"childremoved",child:null},xe=class n extends Ft{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Bt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let A=new k,e=new Ze,t=new Ye,i=new k(1,1,1);function s(){t.setFromEuler(e,!1)}function r(){e.setFromQuaternion(t,void 0,!1)}e._onChange(s),t._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:A},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:t},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new LA},normalMatrix:{value:new kA}}),this.matrix=new LA,this.matrixWorld=new LA,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ni,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(A){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(A),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(A){return this.quaternion.premultiply(A),this}setRotationFromAxisAngle(A,e){this.quaternion.setFromAxisAngle(A,e)}setRotationFromEuler(A){this.quaternion.setFromEuler(A,!0)}setRotationFromMatrix(A){this.quaternion.setFromRotationMatrix(A)}setRotationFromQuaternion(A){this.quaternion.copy(A)}rotateOnAxis(A,e){return Qn.setFromAxisAngle(A,e),this.quaternion.multiply(Qn),this}rotateOnWorldAxis(A,e){return Qn.setFromAxisAngle(A,e),this.quaternion.premultiply(Qn),this}rotateX(A){return this.rotateOnAxis(Ll,A)}rotateY(A){return this.rotateOnAxis(Ul,A)}rotateZ(A){return this.rotateOnAxis(zl,A)}translateOnAxis(A,e){return Fl.copy(A).applyQuaternion(this.quaternion),this.position.add(Fl.multiplyScalar(e)),this}translateX(A){return this.translateOnAxis(Ll,A)}translateY(A){return this.translateOnAxis(Ul,A)}translateZ(A){return this.translateOnAxis(zl,A)}localToWorld(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(this.matrixWorld)}worldToLocal(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(Pt.copy(this.matrixWorld).invert())}lookAt(A,e,t){A.isVector3?Is.copy(A):Is.set(A,e,t);let i=this.parent;this.updateWorldMatrix(!0,!1),Si.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pt.lookAt(Si,Is,this.up):Pt.lookAt(Is,Si,this.up),this.quaternion.setFromRotationMatrix(Pt),i&&(Pt.extractRotation(i.matrixWorld),Qn.setFromRotationMatrix(Pt),this.quaternion.premultiply(Qn.invert()))}add(A){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return A===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",A),this):(A&&A.isObject3D?(A.removeFromParent(),A.parent=this,this.children.push(A),A.dispatchEvent(Nl),Vn.child=A,this.dispatchEvent(Vn),Vn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",A),this)}remove(A){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.remove(arguments[t]);return this}let e=this.children.indexOf(A);return e!==-1&&(A.parent=null,this.children.splice(e,1),A.dispatchEvent(lf),ja.child=A,this.dispatchEvent(ja),ja.child=null),this}removeFromParent(){let A=this.parent;return A!==null&&A.remove(this),this}clear(){return this.remove(...this.children)}attach(A){return this.updateWorldMatrix(!0,!1),Pt.copy(this.matrixWorld).invert(),A.parent!==null&&(A.parent.updateWorldMatrix(!0,!1),Pt.multiply(A.parent.matrixWorld)),A.applyMatrix4(Pt),A.removeFromParent(),A.parent=this,this.children.push(A),A.updateWorldMatrix(!1,!0),A.dispatchEvent(Nl),Vn.child=A,this.dispatchEvent(Vn),Vn.child=null,this}getObjectById(A){return this.getObjectByProperty("id",A)}getObjectByName(A){return this.getObjectByProperty("name",A)}getObjectByProperty(A,e){if(this[A]===e)return this;for(let t=0,i=this.children.length;t<i;t++){let r=this.children[t].getObjectByProperty(A,e);if(r!==void 0)return r}}getObjectsByProperty(A,e,t=[]){this[A]===e&&t.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(A,e,t);return t}getWorldPosition(A){return this.updateWorldMatrix(!0,!1),A.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Si,A,af),A}getWorldScale(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Si,of,A),A}getWorldDirection(A){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return A.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(A){A(this);let e=this.children;for(let t=0,i=e.length;t<i;t++)e[t].traverse(A)}traverseVisible(A){if(this.visible===!1)return;A(this);let e=this.children;for(let t=0,i=e.length;t<i;t++)e[t].traverseVisible(A)}traverseAncestors(A){let e=this.parent;e!==null&&(A(e),e.traverseAncestors(A))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(A){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||A)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,A=!0);let e=this.children;for(let t=0,i=e.length;t<i;t++)e[t].updateMatrixWorld(A)}updateWorldMatrix(A,e){let t=this.parent;if(A===!0&&t!==null&&t.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(A){let e=A===void 0||typeof A=="string",t={};e&&(A={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},t.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(A),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(A)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,o){return a[o.uuid]===void 0&&(a[o.uuid]=o.toJSON(A)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(A).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(A).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(A.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(A.shapes,h)}else s(A.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(A.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(A.materials,this.material[o]));i.material=a}else i.material=s(A.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(A).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(A.animations,o))}}if(e){let a=r(A.geometries),o=r(A.materials),l=r(A.textures),c=r(A.images),h=r(A.shapes),f=r(A.skeletons),p=r(A.animations),m=r(A.nodes);a.length>0&&(t.geometries=a),o.length>0&&(t.materials=o),l.length>0&&(t.textures=l),c.length>0&&(t.images=c),h.length>0&&(t.shapes=h),f.length>0&&(t.skeletons=f),p.length>0&&(t.animations=p),m.length>0&&(t.nodes=m)}return t.object=i,t;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(A){return new this.constructor().copy(this,A)}copy(A,e=!0){if(this.name=A.name,this.up.copy(A.up),this.position.copy(A.position),this.rotation.order=A.rotation.order,this.quaternion.copy(A.quaternion),this.scale.copy(A.scale),this.matrix.copy(A.matrix),this.matrixWorld.copy(A.matrixWorld),this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrixWorldAutoUpdate=A.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=A.matrixWorldNeedsUpdate,this.layers.mask=A.layers.mask,this.visible=A.visible,this.castShadow=A.castShadow,this.receiveShadow=A.receiveShadow,this.frustumCulled=A.frustumCulled,this.renderOrder=A.renderOrder,this.animations=A.animations.slice(),this.userData=JSON.parse(JSON.stringify(A.userData)),e===!0)for(let t=0;t<A.children.length;t++){let i=A.children[t];this.add(i.clone())}return this}};xe.DEFAULT_UP=new k(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ct=new k,Tt=new k,Ja=new k,Ct=new k,Wn=new k,Yn=new k,Ol=new k,Ka=new k,Za=new k,$a=new k,Ao=new te,eo=new te,to=new te,Rt=class n{constructor(A=new k,e=new k,t=new k){this.a=A,this.b=e,this.c=t}static getNormal(A,e,t,i){i.subVectors(t,e),ct.subVectors(A,e),i.cross(ct);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(A,e,t,i,s){ct.subVectors(i,e),Tt.subVectors(t,e),Ja.subVectors(A,e);let r=ct.dot(ct),a=ct.dot(Tt),o=ct.dot(Ja),l=Tt.dot(Tt),c=Tt.dot(Ja),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,p=(l*o-a*c)*f,m=(r*c-a*o)*f;return s.set(1-p-m,m,p)}static containsPoint(A,e,t,i){return this.getBarycoord(A,e,t,i,Ct)===null?!1:Ct.x>=0&&Ct.y>=0&&Ct.x+Ct.y<=1}static getInterpolation(A,e,t,i,s,r,a,o){return this.getBarycoord(A,e,t,i,Ct)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(s,Ct.x),o.addScaledVector(r,Ct.y),o.addScaledVector(a,Ct.z),o)}static getInterpolatedAttribute(A,e,t,i,s,r){return Ao.setScalar(0),eo.setScalar(0),to.setScalar(0),Ao.fromBufferAttribute(A,e),eo.fromBufferAttribute(A,t),to.fromBufferAttribute(A,i),r.setScalar(0),r.addScaledVector(Ao,s.x),r.addScaledVector(eo,s.y),r.addScaledVector(to,s.z),r}static isFrontFacing(A,e,t,i){return ct.subVectors(t,e),Tt.subVectors(A,e),ct.cross(Tt).dot(i)<0}set(A,e,t){return this.a.copy(A),this.b.copy(e),this.c.copy(t),this}setFromPointsAndIndices(A,e,t,i){return this.a.copy(A[e]),this.b.copy(A[t]),this.c.copy(A[i]),this}setFromAttributeAndIndices(A,e,t,i){return this.a.fromBufferAttribute(A,e),this.b.fromBufferAttribute(A,t),this.c.fromBufferAttribute(A,i),this}clone(){return new this.constructor().copy(this)}copy(A){return this.a.copy(A.a),this.b.copy(A.b),this.c.copy(A.c),this}getArea(){return ct.subVectors(this.c,this.b),Tt.subVectors(this.a,this.b),ct.cross(Tt).length()*.5}getMidpoint(A){return A.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(A){return n.getNormal(this.a,this.b,this.c,A)}getPlane(A){return A.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(A,e){return n.getBarycoord(A,this.a,this.b,this.c,e)}getInterpolation(A,e,t,i,s){return n.getInterpolation(A,this.a,this.b,this.c,e,t,i,s)}containsPoint(A){return n.containsPoint(A,this.a,this.b,this.c)}isFrontFacing(A){return n.isFrontFacing(this.a,this.b,this.c,A)}intersectsBox(A){return A.intersectsTriangle(this)}closestPointToPoint(A,e){let t=this.a,i=this.b,s=this.c,r,a;Wn.subVectors(i,t),Yn.subVectors(s,t),Ka.subVectors(A,t);let o=Wn.dot(Ka),l=Yn.dot(Ka);if(o<=0&&l<=0)return e.copy(t);Za.subVectors(A,i);let c=Wn.dot(Za),h=Yn.dot(Za);if(c>=0&&h<=c)return e.copy(i);let f=o*h-c*l;if(f<=0&&o>=0&&c<=0)return r=o/(o-c),e.copy(t).addScaledVector(Wn,r);$a.subVectors(A,s);let p=Wn.dot($a),m=Yn.dot($a);if(m>=0&&p<=m)return e.copy(s);let g=p*l-o*m;if(g<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(t).addScaledVector(Yn,a);let d=c*m-p*h;if(d<=0&&h-c>=0&&p-m>=0)return Ol.subVectors(s,i),a=(h-c)/(h-c+(p-m)),e.copy(i).addScaledVector(Ol,a);let u=1/(d+g+f);return r=g*u,a=f*u,e.copy(t).addScaledVector(Wn,r).addScaledVector(Yn,a)}equals(A){return A.a.equals(this.a)&&A.b.equals(this.b)&&A.c.equals(this.c)}},Jc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wt={h:0,s:0,l:0},Ds={h:0,s:0,l:0};function no(n,A,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(A-n)*6*e:e<1/2?A:e<2/3?n+(A-n)*6*(2/3-e):n}var pA=class{constructor(A,e,t){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(A,e,t)}set(A,e,t){if(e===void 0&&t===void 0){let i=A;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(A,e,t);return this}setScalar(A){return this.r=A,this.g=A,this.b=A,this}setHex(A,e=me){return A=Math.floor(A),this.r=(A>>16&255)/255,this.g=(A>>8&255)/255,this.b=(A&255)/255,jA.toWorkingColorSpace(this,e),this}setRGB(A,e,t,i=jA.workingColorSpace){return this.r=A,this.g=e,this.b=t,jA.toWorkingColorSpace(this,i),this}setHSL(A,e,t,i=jA.workingColorSpace){if(A=Zh(A,1),e=GA(e,0,1),t=GA(t,0,1),e===0)this.r=this.g=this.b=t;else{let s=t<=.5?t*(1+e):t+e-t*e,r=2*t-s;this.r=no(r,s,A+1/3),this.g=no(r,s,A),this.b=no(r,s,A-1/3)}return jA.toWorkingColorSpace(this,i),this}setStyle(A,e=me){function t(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+A+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(A)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return t(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return t(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return t(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+A)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(A)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+A)}else if(A&&A.length>0)return this.setColorName(A,e);return this}setColorName(A,e=me){let t=Jc[A.toLowerCase()];return t!==void 0?this.setHex(t,e):console.warn("THREE.Color: Unknown color "+A),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(A){return this.r=A.r,this.g=A.g,this.b=A.b,this}copySRGBToLinear(A){return this.r=It(A.r),this.g=It(A.g),this.b=It(A.b),this}copyLinearToSRGB(A){return this.r=ei(A.r),this.g=ei(A.g),this.b=ei(A.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(A=me){return jA.fromWorkingColorSpace(Ue.copy(this),A),Math.round(GA(Ue.r*255,0,255))*65536+Math.round(GA(Ue.g*255,0,255))*256+Math.round(GA(Ue.b*255,0,255))}getHexString(A=me){return("000000"+this.getHex(A).toString(16)).slice(-6)}getHSL(A,e=jA.workingColorSpace){jA.fromWorkingColorSpace(Ue.copy(this),e);let t=Ue.r,i=Ue.g,s=Ue.b,r=Math.max(t,i,s),a=Math.min(t,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=.5?h/(r+a):h/(2-r-a),r){case t:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-t)/h+2;break;case s:o=(t-i)/h+4;break}o/=6}return A.h=o,A.s=l,A.l=c,A}getRGB(A,e=jA.workingColorSpace){return jA.fromWorkingColorSpace(Ue.copy(this),e),A.r=Ue.r,A.g=Ue.g,A.b=Ue.b,A}getStyle(A=me){jA.fromWorkingColorSpace(Ue.copy(this),A);let e=Ue.r,t=Ue.g,i=Ue.b;return A!==me?`color(${A} ${e.toFixed(3)} ${t.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(t*255)},${Math.round(i*255)})`}offsetHSL(A,e,t){return this.getHSL(Wt),this.setHSL(Wt.h+A,Wt.s+e,Wt.l+t)}add(A){return this.r+=A.r,this.g+=A.g,this.b+=A.b,this}addColors(A,e){return this.r=A.r+e.r,this.g=A.g+e.g,this.b=A.b+e.b,this}addScalar(A){return this.r+=A,this.g+=A,this.b+=A,this}sub(A){return this.r=Math.max(0,this.r-A.r),this.g=Math.max(0,this.g-A.g),this.b=Math.max(0,this.b-A.b),this}multiply(A){return this.r*=A.r,this.g*=A.g,this.b*=A.b,this}multiplyScalar(A){return this.r*=A,this.g*=A,this.b*=A,this}lerp(A,e){return this.r+=(A.r-this.r)*e,this.g+=(A.g-this.g)*e,this.b+=(A.b-this.b)*e,this}lerpColors(A,e,t){return this.r=A.r+(e.r-A.r)*t,this.g=A.g+(e.g-A.g)*t,this.b=A.b+(e.b-A.b)*t,this}lerpHSL(A,e){this.getHSL(Wt),A.getHSL(Ds);let t=Oa(Wt.h,Ds.h,e),i=Oa(Wt.s,Ds.s,e),s=Oa(Wt.l,Ds.l,e);return this.setHSL(t,i,s),this}setFromVector3(A){return this.r=A.x,this.g=A.y,this.b=A.z,this}applyMatrix3(A){let e=this.r,t=this.g,i=this.b,s=A.elements;return this.r=s[0]*e+s[3]*t+s[6]*i,this.g=s[1]*e+s[4]*t+s[7]*i,this.b=s[2]*e+s[5]*t+s[8]*i,this}equals(A){return A.r===this.r&&A.g===this.g&&A.b===this.b}fromArray(A,e=0){return this.r=A[e],this.g=A[e+1],this.b=A[e+2],this}toArray(A=[],e=0){return A[e]=this.r,A[e+1]=this.g,A[e+2]=this.b,A}fromBufferAttribute(A,e){return this.r=A.getX(e),this.g=A.getY(e),this.b=A.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ue=new pA;pA.NAMES=Jc;var cf=0,vt=class extends Ft{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Bt(),this.name="",this.type="Material",this.blending=dn,this.side=Dt,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zs,this.blendDst=$s,this.blendEquation=qt,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pA(0,0,0),this.blendAlpha=0,this.depthFunc=pn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fn,this.stencilZFail=fn,this.stencilZPass=fn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(A){this._alphaTest>0!=A>0&&this.version++,this._alphaTest=A}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(A){if(A!==void 0)for(let e in A){let t=A[e];if(t===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(t):i&&i.isVector3&&t&&t.isVector3?i.copy(t):this[e]=t}}toJSON(A){let e=A===void 0||typeof A=="string";e&&(A={textures:{},images:{}});let t={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),this.color&&this.color.isColor&&(t.color=this.color.getHex()),this.roughness!==void 0&&(t.roughness=this.roughness),this.metalness!==void 0&&(t.metalness=this.metalness),this.sheen!==void 0&&(t.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(t.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(t.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(t.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(t.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(t.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(t.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(t.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(t.shininess=this.shininess),this.clearcoat!==void 0&&(t.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(t.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(t.clearcoatMap=this.clearcoatMap.toJSON(A).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(t.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(A).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(t.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(A).uuid,t.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(t.dispersion=this.dispersion),this.iridescence!==void 0&&(t.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(t.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(t.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(t.iridescenceMap=this.iridescenceMap.toJSON(A).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(t.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(A).uuid),this.anisotropy!==void 0&&(t.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(t.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(t.anisotropyMap=this.anisotropyMap.toJSON(A).uuid),this.map&&this.map.isTexture&&(t.map=this.map.toJSON(A).uuid),this.matcap&&this.matcap.isTexture&&(t.matcap=this.matcap.toJSON(A).uuid),this.alphaMap&&this.alphaMap.isTexture&&(t.alphaMap=this.alphaMap.toJSON(A).uuid),this.lightMap&&this.lightMap.isTexture&&(t.lightMap=this.lightMap.toJSON(A).uuid,t.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(t.aoMap=this.aoMap.toJSON(A).uuid,t.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(t.bumpMap=this.bumpMap.toJSON(A).uuid,t.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(t.normalMap=this.normalMap.toJSON(A).uuid,t.normalMapType=this.normalMapType,t.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(t.displacementMap=this.displacementMap.toJSON(A).uuid,t.displacementScale=this.displacementScale,t.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(t.roughnessMap=this.roughnessMap.toJSON(A).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(t.metalnessMap=this.metalnessMap.toJSON(A).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(t.emissiveMap=this.emissiveMap.toJSON(A).uuid),this.specularMap&&this.specularMap.isTexture&&(t.specularMap=this.specularMap.toJSON(A).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(t.specularIntensityMap=this.specularIntensityMap.toJSON(A).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(t.specularColorMap=this.specularColorMap.toJSON(A).uuid),this.envMap&&this.envMap.isTexture&&(t.envMap=this.envMap.toJSON(A).uuid,this.combine!==void 0&&(t.combine=this.combine)),this.envMapRotation!==void 0&&(t.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(t.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(t.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(t.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(t.gradientMap=this.gradientMap.toJSON(A).uuid),this.transmission!==void 0&&(t.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(t.transmissionMap=this.transmissionMap.toJSON(A).uuid),this.thickness!==void 0&&(t.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(t.thicknessMap=this.thicknessMap.toJSON(A).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(t.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(t.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(t.size=this.size),this.shadowSide!==null&&(t.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(t.sizeAttenuation=this.sizeAttenuation),this.blending!==dn&&(t.blending=this.blending),this.side!==Dt&&(t.side=this.side),this.vertexColors===!0&&(t.vertexColors=!0),this.opacity<1&&(t.opacity=this.opacity),this.transparent===!0&&(t.transparent=!0),this.blendSrc!==Zs&&(t.blendSrc=this.blendSrc),this.blendDst!==$s&&(t.blendDst=this.blendDst),this.blendEquation!==qt&&(t.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(t.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(t.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(t.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(t.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(t.blendAlpha=this.blendAlpha),this.depthFunc!==pn&&(t.depthFunc=this.depthFunc),this.depthTest===!1&&(t.depthTest=this.depthTest),this.depthWrite===!1&&(t.depthWrite=this.depthWrite),this.colorWrite===!1&&(t.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(t.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mo&&(t.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(t.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(t.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fn&&(t.stencilFail=this.stencilFail),this.stencilZFail!==fn&&(t.stencilZFail=this.stencilZFail),this.stencilZPass!==fn&&(t.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(t.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(t.rotation=this.rotation),this.polygonOffset===!0&&(t.polygonOffset=!0),this.polygonOffsetFactor!==0&&(t.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(t.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(t.linewidth=this.linewidth),this.dashSize!==void 0&&(t.dashSize=this.dashSize),this.gapSize!==void 0&&(t.gapSize=this.gapSize),this.scale!==void 0&&(t.scale=this.scale),this.dithering===!0&&(t.dithering=!0),this.alphaTest>0&&(t.alphaTest=this.alphaTest),this.alphaHash===!0&&(t.alphaHash=!0),this.alphaToCoverage===!0&&(t.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(t.premultipliedAlpha=!0),this.forceSinglePass===!0&&(t.forceSinglePass=!0),this.wireframe===!0&&(t.wireframe=!0),this.wireframeLinewidth>1&&(t.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(t.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(t.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(t.flatShading=!0),this.visible===!1&&(t.visible=!1),this.toneMapped===!1&&(t.toneMapped=!1),this.fog===!1&&(t.fog=!1),Object.keys(this.userData).length>0&&(t.userData=this.userData);function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(e){let s=i(A.textures),r=i(A.images);s.length>0&&(t.textures=s),r.length>0&&(t.images=r)}return t}clone(){return new this.constructor().copy(this)}copy(A){this.name=A.name,this.blending=A.blending,this.side=A.side,this.vertexColors=A.vertexColors,this.opacity=A.opacity,this.transparent=A.transparent,this.blendSrc=A.blendSrc,this.blendDst=A.blendDst,this.blendEquation=A.blendEquation,this.blendSrcAlpha=A.blendSrcAlpha,this.blendDstAlpha=A.blendDstAlpha,this.blendEquationAlpha=A.blendEquationAlpha,this.blendColor.copy(A.blendColor),this.blendAlpha=A.blendAlpha,this.depthFunc=A.depthFunc,this.depthTest=A.depthTest,this.depthWrite=A.depthWrite,this.stencilWriteMask=A.stencilWriteMask,this.stencilFunc=A.stencilFunc,this.stencilRef=A.stencilRef,this.stencilFuncMask=A.stencilFuncMask,this.stencilFail=A.stencilFail,this.stencilZFail=A.stencilZFail,this.stencilZPass=A.stencilZPass,this.stencilWrite=A.stencilWrite;let e=A.clippingPlanes,t=null;if(e!==null){let i=e.length;t=new Array(i);for(let s=0;s!==i;++s)t[s]=e[s].clone()}return this.clippingPlanes=t,this.clipIntersection=A.clipIntersection,this.clipShadows=A.clipShadows,this.shadowSide=A.shadowSide,this.colorWrite=A.colorWrite,this.precision=A.precision,this.polygonOffset=A.polygonOffset,this.polygonOffsetFactor=A.polygonOffsetFactor,this.polygonOffsetUnits=A.polygonOffsetUnits,this.dithering=A.dithering,this.alphaTest=A.alphaTest,this.alphaHash=A.alphaHash,this.alphaToCoverage=A.alphaToCoverage,this.premultipliedAlpha=A.premultipliedAlpha,this.forceSinglePass=A.forceSinglePass,this.visible=A.visible,this.toneMapped=A.toneMapped,this.userData=JSON.parse(JSON.stringify(A.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(A){A===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Se=class extends vt{constructor(A){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pA(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=Eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.fog=A.fog,this}};var we=new k,ks=new RA,ie=class{constructor(A,e,t=!1){if(Array.isArray(A))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=A,this.itemSize=e,this.count=A!==void 0?A.length/e:0,this.normalized=t,this.usage=tr,this.updateRanges=[],this.gpuType=st,this.version=0}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,e){this.updateRanges.push({start:A,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.name=A.name,this.array=new A.array.constructor(A.array),this.itemSize=A.itemSize,this.count=A.count,this.normalized=A.normalized,this.usage=A.usage,this.gpuType=A.gpuType,this}copyAt(A,e,t){A*=this.itemSize,t*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[A+i]=e.array[t+i];return this}copyArray(A){return this.array.set(A),this}applyMatrix3(A){if(this.itemSize===2)for(let e=0,t=this.count;e<t;e++)ks.fromBufferAttribute(this,e),ks.applyMatrix3(A),this.setXY(e,ks.x,ks.y);else if(this.itemSize===3)for(let e=0,t=this.count;e<t;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(A),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(A){for(let e=0,t=this.count;e<t;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(A),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(A){for(let e=0,t=this.count;e<t;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(A),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(A){for(let e=0,t=this.count;e<t;e++)we.fromBufferAttribute(this,e),we.transformDirection(A),this.setXYZ(e,we.x,we.y,we.z);return this}set(A,e=0){return this.array.set(A,e),this}getComponent(A,e){let t=this.array[A*this.itemSize+e];return this.normalized&&(t=pt(t,this.array)),t}setComponent(A,e,t){return this.normalized&&(t=ne(t,this.array)),this.array[A*this.itemSize+e]=t,this}getX(A){let e=this.array[A*this.itemSize];return this.normalized&&(e=pt(e,this.array)),e}setX(A,e){return this.normalized&&(e=ne(e,this.array)),this.array[A*this.itemSize]=e,this}getY(A){let e=this.array[A*this.itemSize+1];return this.normalized&&(e=pt(e,this.array)),e}setY(A,e){return this.normalized&&(e=ne(e,this.array)),this.array[A*this.itemSize+1]=e,this}getZ(A){let e=this.array[A*this.itemSize+2];return this.normalized&&(e=pt(e,this.array)),e}setZ(A,e){return this.normalized&&(e=ne(e,this.array)),this.array[A*this.itemSize+2]=e,this}getW(A){let e=this.array[A*this.itemSize+3];return this.normalized&&(e=pt(e,this.array)),e}setW(A,e){return this.normalized&&(e=ne(e,this.array)),this.array[A*this.itemSize+3]=e,this}setXY(A,e,t){return A*=this.itemSize,this.normalized&&(e=ne(e,this.array),t=ne(t,this.array)),this.array[A+0]=e,this.array[A+1]=t,this}setXYZ(A,e,t,i){return A*=this.itemSize,this.normalized&&(e=ne(e,this.array),t=ne(t,this.array),i=ne(i,this.array)),this.array[A+0]=e,this.array[A+1]=t,this.array[A+2]=i,this}setXYZW(A,e,t,i,s){return A*=this.itemSize,this.normalized&&(e=ne(e,this.array),t=ne(t,this.array),i=ne(i,this.array),s=ne(s,this.array)),this.array[A+0]=e,this.array[A+1]=t,this.array[A+2]=i,this.array[A+3]=s,this}onUpload(A){return this.onUploadCallback=A,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let A={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(A.name=this.name),this.usage!==tr&&(A.usage=this.usage),A}};var Oi=class extends ie{constructor(A,e,t){super(new Uint16Array(A),e,t)}};var Hi=class extends ie{constructor(A,e,t){super(new Uint32Array(A),e,t)}};var se=class extends ie{constructor(A,e,t){super(new Float32Array(A),e,t)}},hf=0,nt=new LA,io=new xe,Xn=new k,Je=new ft,Pi=new ft,Re=new k,he=class n extends Ft{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Bt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(A){return Array.isArray(A)?this.index=new(No(A)?Hi:Oi)(A,1):this.index=A,this}setIndirect(A){return this.indirect=A,this}getIndirect(){return this.indirect}getAttribute(A){return this.attributes[A]}setAttribute(A,e){return this.attributes[A]=e,this}deleteAttribute(A){return delete this.attributes[A],this}hasAttribute(A){return this.attributes[A]!==void 0}addGroup(A,e,t=0){this.groups.push({start:A,count:e,materialIndex:t})}clearGroups(){this.groups=[]}setDrawRange(A,e){this.drawRange.start=A,this.drawRange.count=e}applyMatrix4(A){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(A),e.needsUpdate=!0);let t=this.attributes.normal;if(t!==void 0){let s=new kA().getNormalMatrix(A);t.applyNormalMatrix(s),t.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(A),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(A){return nt.makeRotationFromQuaternion(A),this.applyMatrix4(nt),this}rotateX(A){return nt.makeRotationX(A),this.applyMatrix4(nt),this}rotateY(A){return nt.makeRotationY(A),this.applyMatrix4(nt),this}rotateZ(A){return nt.makeRotationZ(A),this.applyMatrix4(nt),this}translate(A,e,t){return nt.makeTranslation(A,e,t),this.applyMatrix4(nt),this}scale(A,e,t){return nt.makeScale(A,e,t),this.applyMatrix4(nt),this}lookAt(A){return io.lookAt(A),io.updateMatrix(),this.applyMatrix4(io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xn).negate(),this.translate(Xn.x,Xn.y,Xn.z),this}setFromPoints(A){let e=this.getAttribute("position");if(e===void 0){let t=[];for(let i=0,s=A.length;i<s;i++){let r=A[i];t.push(r.x,r.y,r.z||0)}this.setAttribute("position",new se(t,3))}else{let t=Math.min(A.length,e.count);for(let i=0;i<t;i++){let s=A[i];e.setXYZ(i,s.x,s.y,s.z||0)}A.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ft);let A=this.attributes.position,e=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(A!==void 0){if(this.boundingBox.setFromBufferAttribute(A),e)for(let t=0,i=e.length;t<i;t++){let s=e[t];Je.setFromBufferAttribute(s),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ke);let A=this.attributes.position,e=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(A){let t=this.boundingSphere.center;if(Je.setFromBufferAttribute(A),e)for(let s=0,r=e.length;s<r;s++){let a=e[s];Pi.setFromBufferAttribute(a),this.morphTargetsRelative?(Re.addVectors(Je.min,Pi.min),Je.expandByPoint(Re),Re.addVectors(Je.max,Pi.max),Je.expandByPoint(Re)):(Je.expandByPoint(Pi.min),Je.expandByPoint(Pi.max))}Je.getCenter(t);let i=0;for(let s=0,r=A.count;s<r;s++)Re.fromBufferAttribute(A,s),i=Math.max(i,t.distanceToSquared(Re));if(e)for(let s=0,r=e.length;s<r;s++){let a=e[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++)Re.fromBufferAttribute(a,l),o&&(Xn.fromBufferAttribute(A,l),Re.add(Xn)),i=Math.max(i,t.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let A=this.index,e=this.attributes;if(A===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let t=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ie(new Float32Array(4*t.count),4));let r=this.getAttribute("tangent"),a=[],o=[];for(let R=0;R<t.count;R++)a[R]=new k,o[R]=new k;let l=new k,c=new k,h=new k,f=new RA,p=new RA,m=new RA,g=new k,d=new k;function u(R,M,v){l.fromBufferAttribute(t,R),c.fromBufferAttribute(t,M),h.fromBufferAttribute(t,v),f.fromBufferAttribute(s,R),p.fromBufferAttribute(s,M),m.fromBufferAttribute(s,v),c.sub(l),h.sub(l),p.sub(f),m.sub(f);let S=1/(p.x*m.y-m.x*p.y);isFinite(S)&&(g.copy(c).multiplyScalar(m.y).addScaledVector(h,-p.y).multiplyScalar(S),d.copy(h).multiplyScalar(p.x).addScaledVector(c,-m.x).multiplyScalar(S),a[R].add(g),a[M].add(g),a[v].add(g),o[R].add(d),o[M].add(d),o[v].add(d))}let _=this.groups;_.length===0&&(_=[{start:0,count:A.count}]);for(let R=0,M=_.length;R<M;++R){let v=_[R],S=v.start,B=v.count;for(let I=S,z=S+B;I<z;I+=3)u(A.getX(I+0),A.getX(I+1),A.getX(I+2))}let y=new k,x=new k,E=new k,P=new k;function C(R){E.fromBufferAttribute(i,R),P.copy(E);let M=a[R];y.copy(M),y.sub(E.multiplyScalar(E.dot(M))).normalize(),x.crossVectors(P,M);let S=x.dot(o[R])<0?-1:1;r.setXYZW(R,y.x,y.y,y.z,S)}for(let R=0,M=_.length;R<M;++R){let v=_[R],S=v.start,B=v.count;for(let I=S,z=S+B;I<z;I+=3)C(A.getX(I+0)),C(A.getX(I+1)),C(A.getX(I+2))}}computeVertexNormals(){let A=this.index,e=this.getAttribute("position");if(e!==void 0){let t=this.getAttribute("normal");if(t===void 0)t=new ie(new Float32Array(e.count*3),3),this.setAttribute("normal",t);else for(let f=0,p=t.count;f<p;f++)t.setXYZ(f,0,0,0);let i=new k,s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k;if(A)for(let f=0,p=A.count;f<p;f+=3){let m=A.getX(f+0),g=A.getX(f+1),d=A.getX(f+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,d),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(t,m),o.fromBufferAttribute(t,g),l.fromBufferAttribute(t,d),a.add(c),o.add(c),l.add(c),t.setXYZ(m,a.x,a.y,a.z),t.setXYZ(g,o.x,o.y,o.z),t.setXYZ(d,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),t.setXYZ(f+0,c.x,c.y,c.z),t.setXYZ(f+1,c.x,c.y,c.z),t.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),t.needsUpdate=!0}}normalizeNormals(){let A=this.attributes.normal;for(let e=0,t=A.count;e<t;e++)Re.fromBufferAttribute(A,e),Re.normalize(),A.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function A(a,o){let l=a.array,c=a.itemSize,h=a.normalized,f=new l.constructor(o.length*c),p=0,m=0;for(let g=0,d=o.length;g<d;g++){a.isInterleavedBufferAttribute?p=o[g]*a.data.stride+a.offset:p=o[g]*c;for(let u=0;u<c;u++)f[m++]=l[p++]}return new ie(f,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,t=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=A(o,t);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let f=l[c],p=A(f,t);o.push(p)}e.morphAttributes[a]=o}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let A={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(A.uuid=this.uuid,A.type=this.type,this.name!==""&&(A.name=this.name),Object.keys(this.userData).length>0&&(A.userData=this.userData),this.parameters!==void 0){let o=this.parameters;for(let l in o)o[l]!==void 0&&(A[l]=o[l]);return A}A.data={attributes:{}};let e=this.index;e!==null&&(A.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let t=this.attributes;for(let o in t){let l=t[o];A.data.attributes[o]=l.toJSON(A.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,f=l.length;h<f;h++){let p=l[h];c.push(p.toJSON(A.data))}c.length>0&&(i[o]=c,s=!0)}s&&(A.data.morphAttributes=i,A.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(A.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(A.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),A}clone(){return new this.constructor().copy(this)}copy(A){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=A.name;let t=A.index;t!==null&&this.setIndex(t.clone(e));let i=A.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=A.morphAttributes;for(let l in s){let c=[],h=s[l];for(let f=0,p=h.length;f<p;f++)c.push(h[f].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=A.morphTargetsRelative;let r=A.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=A.boundingBox;a!==null&&(this.boundingBox=a.clone());let o=A.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=A.drawRange.start,this.drawRange.count=A.drawRange.count,this.userData=A.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hl=new LA,cn=new ti,Fs=new Ke,Gl=new k,Ls=new k,Us=new k,zs=new k,so=new k,Ns=new k,Ql=new k,Os=new k,NA=class extends xe{constructor(A=new he,e=new Se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=A,this.material=e,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),A.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=A.morphTargetInfluences.slice()),A.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary)),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(A,e){let t=this.geometry,i=t.attributes.position,s=t.morphAttributes.position,r=t.morphTargetsRelative;e.fromBufferAttribute(i,A);let a=this.morphTargetInfluences;if(s&&a){Ns.set(0,0,0);for(let o=0,l=s.length;o<l;o++){let c=a[o],h=s[o];c!==0&&(so.fromBufferAttribute(h,A),r?Ns.addScaledVector(so,c):Ns.addScaledVector(so.sub(e),c))}e.add(Ns)}return e}raycast(A,e){let t=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere),Fs.applyMatrix4(s),cn.copy(A.ray).recast(A.near),!(Fs.containsPoint(cn.origin)===!1&&(cn.intersectSphere(Fs,Gl)===null||cn.origin.distanceToSquared(Gl)>(A.far-A.near)**2))&&(Hl.copy(s).invert(),cn.copy(A.ray).applyMatrix4(Hl),!(t.boundingBox!==null&&cn.intersectsBox(t.boundingBox)===!1)&&this._computeIntersections(A,e,cn)))}_computeIntersections(A,e,t){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,g=f.length;m<g;m++){let d=f[m],u=r[d.materialIndex],_=Math.max(d.start,p.start),y=Math.min(a.count,Math.min(d.start+d.count,p.start+p.count));for(let x=_,E=y;x<E;x+=3){let P=a.getX(x),C=a.getX(x+1),R=a.getX(x+2);i=Hs(this,u,A,t,l,c,h,P,C,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=d.materialIndex,e.push(i))}}else{let m=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let d=m,u=g;d<u;d+=3){let _=a.getX(d),y=a.getX(d+1),x=a.getX(d+2);i=Hs(this,r,A,t,l,c,h,_,y,x),i&&(i.faceIndex=Math.floor(d/3),e.push(i))}}else if(o!==void 0)if(Array.isArray(r))for(let m=0,g=f.length;m<g;m++){let d=f[m],u=r[d.materialIndex],_=Math.max(d.start,p.start),y=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let x=_,E=y;x<E;x+=3){let P=x,C=x+1,R=x+2;i=Hs(this,u,A,t,l,c,h,P,C,R),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=d.materialIndex,e.push(i))}}else{let m=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let d=m,u=g;d<u;d+=3){let _=d,y=d+1,x=d+2;i=Hs(this,r,A,t,l,c,h,_,y,x),i&&(i.faceIndex=Math.floor(d/3),e.push(i))}}}};function ff(n,A,e,t,i,s,r,a){let o;if(A.side===Ie?o=t.intersectTriangle(r,s,i,!0,a):o=t.intersectTriangle(i,s,r,A.side===Dt,a),o===null)return null;Os.copy(a),Os.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Os);return l<e.near||l>e.far?null:{distance:l,point:Os.clone(),object:n}}function Hs(n,A,e,t,i,s,r,a,o,l){n.getVertexPosition(a,Ls),n.getVertexPosition(o,Us),n.getVertexPosition(l,zs);let c=ff(n,A,e,t,Ls,Us,zs,Ql);if(c){let h=new k;Rt.getBarycoord(Ql,Ls,Us,zs,h),i&&(c.uv=Rt.getInterpolatedAttribute(i,a,o,l,h,new RA)),s&&(c.uv1=Rt.getInterpolatedAttribute(s,a,o,l,h,new RA)),r&&(c.normal=Rt.getInterpolatedAttribute(r,a,o,l,h,new k),c.normal.dot(t.direction)>0&&c.normal.multiplyScalar(-1));let f={a,b:o,c:l,normal:new k,materialIndex:0};Rt.getNormal(Ls,Us,zs,f.normal),c.face=f,c.barycoord=h}return c}var xt=class n extends he{constructor(A=1,e=1,t=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:A,height:e,depth:t,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],f=0,p=0;m("z","y","x",-1,-1,t,e,A,r,s,0),m("z","y","x",1,-1,t,e,-A,r,s,1),m("x","z","y",1,1,A,t,e,i,r,2),m("x","z","y",1,-1,A,t,-e,i,r,3),m("x","y","z",1,-1,A,e,t,i,s,4),m("x","y","z",-1,-1,A,e,-t,i,s,5),this.setIndex(o),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(h,2));function m(g,d,u,_,y,x,E,P,C,R,M){let v=x/C,S=E/R,B=x/2,I=E/2,z=P/2,V=C+1,N=R+1,K=0,Q=0,eA=new k;for(let tA=0;tA<N;tA++){let nA=tA*S-I;for(let CA=0;CA<V;CA++){let HA=CA*v-B;eA[g]=HA*_,eA[d]=nA*y,eA[u]=z,l.push(eA.x,eA.y,eA.z),eA[g]=0,eA[d]=0,eA[u]=P>0?1:-1,c.push(eA.x,eA.y,eA.z),h.push(CA/C),h.push(1-tA/R),K+=1}}for(let tA=0;tA<R;tA++)for(let nA=0;nA<C;nA++){let CA=f+nA+V*tA,HA=f+nA+V*(tA+1),Y=f+(nA+1)+V*(tA+1),J=f+(nA+1)+V*tA;o.push(CA,HA,J),o.push(HA,Y,J),Q+=6}a.addGroup(p,Q,M),p+=Q,f+=K}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.width,A.height,A.depth,A.widthSegments,A.heightSegments,A.depthSegments)}};function Pn(n){let A={};for(let e in n){A[e]={};for(let t in n[e]){let i=n[e][t];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),A[e][t]=null):A[e][t]=i.clone():Array.isArray(i)?A[e][t]=i.slice():A[e][t]=i}}return A}function Ne(n){let A={};for(let e=0;e<n.length;e++){let t=Pn(n[e]);for(let i in t)A[i]=t[i]}return A}function uf(n){let A=[];for(let e=0;e<n.length;e++)A.push(n[e].clone());return A}function Oo(n){let A=n.getRenderTarget();return A===null?n.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:jA.workingColorSpace}var Kc={clone:Pn,merge:Ne},df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xe=class extends vt{constructor(A){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=df,this.fragmentShader=pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,A!==void 0&&this.setValues(A)}copy(A){return super.copy(A),this.fragmentShader=A.fragmentShader,this.vertexShader=A.vertexShader,this.uniforms=Pn(A.uniforms),this.uniformsGroups=uf(A.uniformsGroups),this.defines=Object.assign({},A.defines),this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.fog=A.fog,this.lights=A.lights,this.clipping=A.clipping,this.extensions=Object.assign({},A.extensions),this.glslVersion=A.glslVersion,this}toJSON(A){let e=super.toJSON(A);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(A).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let t={};for(let i in this.extensions)this.extensions[i]===!0&&(t[i]=!0);return Object.keys(t).length>0&&(e.extensions=t),e}},Gi=class extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new LA,this.projectionMatrix=new LA,this.projectionMatrixInverse=new LA,this.coordinateSystem=mt}copy(A,e){return super.copy(A,e),this.matrixWorldInverse.copy(A.matrixWorldInverse),this.projectionMatrix.copy(A.projectionMatrix),this.projectionMatrixInverse.copy(A.projectionMatrixInverse),this.coordinateSystem=A.coordinateSystem,this}getWorldDirection(A){return super.getWorldDirection(A).negate()}updateMatrixWorld(A){super.updateMatrixWorld(A),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(A,e){super.updateWorldMatrix(A,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yt=new k,Vl=new RA,Wl=new RA,Be=class extends Gi{constructor(A=50,e=1,t=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=A,this.zoom=1,this.near=t,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(A,e){return super.copy(A,e),this.fov=A.fov,this.zoom=A.zoom,this.near=A.near,this.far=A.far,this.focus=A.focus,this.aspect=A.aspect,this.view=A.view===null?null:Object.assign({},A.view),this.filmGauge=A.filmGauge,this.filmOffset=A.filmOffset,this}setFocalLength(A){let e=.5*this.getFilmHeight()/A;this.fov=nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let A=Math.tan(Na*.5*this.fov);return .5*this.getFilmHeight()/A}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(A,e,t){Yt.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yt.x,Yt.y).multiplyScalar(-A/Yt.z),Yt.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yt.x,Yt.y).multiplyScalar(-A/Yt.z)}getViewSize(A,e){return this.getViewBounds(A,Vl,Wl),e.subVectors(Wl,Vl)}setViewOffset(A,e,t,i,s,r){this.aspect=A/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=e,this.view.offsetX=t,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=this.near,e=A*Math.tan(Na*.5*this.fov)/this.zoom,t=2*e,i=this.aspect*t,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let o=r.fullWidth,l=r.fullHeight;s+=r.offsetX*i/o,e-=r.offsetY*t/l,i*=r.width/o,t*=r.height/l}let a=this.filmOffset;a!==0&&(s+=A*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-t,A,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let e=super.toJSON(A);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qn=-90,jn=1,ar=class extends xe{constructor(A,e,t){super(),this.type="CubeCamera",this.renderTarget=t,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Be(qn,jn,A,e);i.layers=this.layers,this.add(i);let s=new Be(qn,jn,A,e);s.layers=this.layers,this.add(s);let r=new Be(qn,jn,A,e);r.layers=this.layers,this.add(r);let a=new Be(qn,jn,A,e);a.layers=this.layers,this.add(a);let o=new Be(qn,jn,A,e);o.layers=this.layers,this.add(o);let l=new Be(qn,jn,A,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let A=this.coordinateSystem,e=this.children.concat(),[t,i,s,r,a,o]=e;for(let l of e)this.remove(l);if(A===mt)t.up.set(0,1,0),t.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(A===Fi)t.up.set(0,-1,0),t.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+A);for(let l of e)this.add(l),l.updateMatrixWorld()}update(A,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:t,activeMipmapLevel:i}=this;this.coordinateSystem!==A.coordinateSystem&&(this.coordinateSystem=A.coordinateSystem,this.updateCoordinateSystem());let[s,r,a,o,l,c]=this.children,h=A.getRenderTarget(),f=A.getActiveCubeFace(),p=A.getActiveMipmapLevel(),m=A.xr.enabled;A.xr.enabled=!1;let g=t.texture.generateMipmaps;t.texture.generateMipmaps=!1,A.setRenderTarget(t,0,i),A.render(e,s),A.setRenderTarget(t,1,i),A.render(e,r),A.setRenderTarget(t,2,i),A.render(e,a),A.setRenderTarget(t,3,i),A.render(e,o),A.setRenderTarget(t,4,i),A.render(e,l),t.texture.generateMipmaps=g,A.setRenderTarget(t,5,i),A.render(e,c),A.setRenderTarget(h,f,p),A.xr.enabled=m,t.texture.needsPMREMUpdate=!0}},Qi=class extends ke{constructor(A,e,t,i,s,r,a,o,l,c){A=A!==void 0?A:[],e=e!==void 0?e:Mn,super(A,e,t,i,s,r,a,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(A){this.image=A}},or=class extends gt{constructor(A=1,e={}){super(A,A,e),this.isWebGLCubeRenderTarget=!0;let t={width:A,height:A,depth:1},i=[t,t,t,t,t,t];this.texture=new Qi(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ht}fromEquirectangularTexture(A,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let t={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new xt(5,5,5),s=new Xe({name:"CubemapFromEquirect",uniforms:Pn(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:Ie,blending:Ut});s.uniforms.tEquirect.value=e;let r=new NA(i,s),a=e.minFilter;return e.minFilter===An&&(e.minFilter=ht),new ar(1,10,this).update(A,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(A,e,t,i){let s=A.getRenderTarget();for(let r=0;r<6;r++)A.setRenderTarget(this,r),A.clear(e,t,i);A.setRenderTarget(s)}};var Lt=class extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ze,this.environmentIntensity=1,this.environmentRotation=new Ze,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(A,e){return super.copy(A,e),A.background!==null&&(this.background=A.background.clone()),A.environment!==null&&(this.environment=A.environment.clone()),A.fog!==null&&(this.fog=A.fog.clone()),this.backgroundBlurriness=A.backgroundBlurriness,this.backgroundIntensity=A.backgroundIntensity,this.backgroundRotation.copy(A.backgroundRotation),this.environmentIntensity=A.environmentIntensity,this.environmentRotation.copy(A.environmentRotation),A.overrideMaterial!==null&&(this.overrideMaterial=A.overrideMaterial.clone()),this.matrixAutoUpdate=A.matrixAutoUpdate,this}toJSON(A){let e=super.toJSON(A);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ni=class{constructor(A,e){this.isInterleavedBuffer=!0,this.array=A,this.stride=e,this.count=A!==void 0?A.length/e:0,this.usage=tr,this.updateRanges=[],this.version=0,this.uuid=Bt()}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,e){this.updateRanges.push({start:A,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.array=new A.array.constructor(A.array),this.count=A.count,this.stride=A.stride,this.usage=A.usage,this}copyAt(A,e,t){A*=this.stride,t*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[A+i]=e.array[t+i];return this}set(A,e=0){return this.array.set(A,e),this}clone(A){A.arrayBuffers===void 0&&(A.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bt()),A.arrayBuffers[this.array.buffer._uuid]===void 0&&(A.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(A.arrayBuffers[this.array.buffer._uuid]),t=new this.constructor(e,this.stride);return t.setUsage(this.usage),t}onUpload(A){return this.onUploadCallback=A,this}toJSON(A){return A.arrayBuffers===void 0&&(A.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bt()),A.arrayBuffers[this.array.buffer._uuid]===void 0&&(A.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ge=new k,vn=class n{constructor(A,e,t,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=A,this.itemSize=e,this.offset=t,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(A){this.data.needsUpdate=A}applyMatrix4(A){for(let e=0,t=this.data.count;e<t;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(A),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(A){for(let e=0,t=this.count;e<t;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(A),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(A){for(let e=0,t=this.count;e<t;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(A),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}getComponent(A,e){let t=this.array[A*this.data.stride+this.offset+e];return this.normalized&&(t=pt(t,this.array)),t}setComponent(A,e,t){return this.normalized&&(t=ne(t,this.array)),this.data.array[A*this.data.stride+this.offset+e]=t,this}setX(A,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[A*this.data.stride+this.offset]=e,this}setY(A,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[A*this.data.stride+this.offset+1]=e,this}setZ(A,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[A*this.data.stride+this.offset+2]=e,this}setW(A,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[A*this.data.stride+this.offset+3]=e,this}getX(A){let e=this.data.array[A*this.data.stride+this.offset];return this.normalized&&(e=pt(e,this.array)),e}getY(A){let e=this.data.array[A*this.data.stride+this.offset+1];return this.normalized&&(e=pt(e,this.array)),e}getZ(A){let e=this.data.array[A*this.data.stride+this.offset+2];return this.normalized&&(e=pt(e,this.array)),e}getW(A){let e=this.data.array[A*this.data.stride+this.offset+3];return this.normalized&&(e=pt(e,this.array)),e}setXY(A,e,t){return A=A*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),t=ne(t,this.array)),this.data.array[A+0]=e,this.data.array[A+1]=t,this}setXYZ(A,e,t,i){return A=A*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),t=ne(t,this.array),i=ne(i,this.array)),this.data.array[A+0]=e,this.data.array[A+1]=t,this.data.array[A+2]=i,this}setXYZW(A,e,t,i,s){return A=A*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),t=ne(t,this.array),i=ne(i,this.array),s=ne(s,this.array)),this.data.array[A+0]=e,this.data.array[A+1]=t,this.data.array[A+2]=i,this.data.array[A+3]=s,this}clone(A){if(A===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let t=0;t<this.count;t++){let i=t*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.clone(A)),new n(A.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(A){if(A===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let t=0;t<this.count;t++){let i=t*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.toJSON(A)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ii=class extends vt{constructor(A){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pA(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.rotation=A.rotation,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},Jn,Ti=new k,Kn=new k,Zn=new k,$n=new RA,Ci=new RA,Zc=new LA,Gs=new k,Ri=new k,Qs=new k,Yl=new RA,ro=new RA,Xl=new RA,Vi=class extends xe{constructor(A=new ii){if(super(),this.isSprite=!0,this.type="Sprite",Jn===void 0){Jn=new he;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),t=new ni(e,5);Jn.setIndex([0,1,2,0,2,3]),Jn.setAttribute("position",new vn(t,3,0,!1)),Jn.setAttribute("uv",new vn(t,2,3,!1))}this.geometry=Jn,this.material=A,this.center=new RA(.5,.5)}raycast(A,e){A.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Kn.setFromMatrixScale(this.matrixWorld),Zc.copy(A.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(A.camera.matrixWorldInverse,this.matrixWorld),Zn.setFromMatrixPosition(this.modelViewMatrix),A.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Kn.multiplyScalar(-Zn.z);let t=this.material.rotation,i,s;t!==0&&(s=Math.cos(t),i=Math.sin(t));let r=this.center;Vs(Gs.set(-.5,-.5,0),Zn,r,Kn,i,s),Vs(Ri.set(.5,-.5,0),Zn,r,Kn,i,s),Vs(Qs.set(.5,.5,0),Zn,r,Kn,i,s),Yl.set(0,0),ro.set(1,0),Xl.set(1,1);let a=A.ray.intersectTriangle(Gs,Ri,Qs,!1,Ti);if(a===null&&(Vs(Ri.set(-.5,.5,0),Zn,r,Kn,i,s),ro.set(0,1),a=A.ray.intersectTriangle(Gs,Qs,Ri,!1,Ti),a===null))return;let o=A.ray.origin.distanceTo(Ti);o<A.near||o>A.far||e.push({distance:o,point:Ti.clone(),uv:Rt.getInterpolation(Ti,Gs,Ri,Qs,Yl,ro,Xl,new RA),face:null,object:this})}copy(A,e){return super.copy(A,e),A.center!==void 0&&this.center.copy(A.center),this.material=A.material,this}};function Vs(n,A,e,t,i,s){$n.subVectors(n,e).addScalar(.5).multiply(t),i!==void 0?(Ci.x=s*$n.x-i*$n.y,Ci.y=i*$n.x+s*$n.y):Ci.copy($n),n.copy(A),n.x+=Ci.x,n.y+=Ci.y,n.applyMatrix4(Zc)}var ql=new k,jl=new te,Jl=new te,mf=new k,Kl=new LA,Ws=new k,ao=new Ke,Zl=new LA,oo=new ti,Wi=class extends NA{constructor(A,e){super(A,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ho,this.bindMatrix=new LA,this.bindMatrixInverse=new LA,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let A=this.geometry;this.boundingBox===null&&(this.boundingBox=new ft),this.boundingBox.makeEmpty();let e=A.getAttribute("position");for(let t=0;t<e.count;t++)this.getVertexPosition(t,Ws),this.boundingBox.expandByPoint(Ws)}computeBoundingSphere(){let A=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ke),this.boundingSphere.makeEmpty();let e=A.getAttribute("position");for(let t=0;t<e.count;t++)this.getVertexPosition(t,Ws),this.boundingSphere.expandByPoint(Ws)}copy(A,e){return super.copy(A,e),this.bindMode=A.bindMode,this.bindMatrix.copy(A.bindMatrix),this.bindMatrixInverse.copy(A.bindMatrixInverse),this.skeleton=A.skeleton,A.boundingBox!==null&&(this.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(this.boundingSphere=A.boundingSphere.clone()),this}raycast(A,e){let t=this.material,i=this.matrixWorld;t!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ao.copy(this.boundingSphere),ao.applyMatrix4(i),A.ray.intersectsSphere(ao)!==!1&&(Zl.copy(i).invert(),oo.copy(A.ray).applyMatrix4(Zl),!(this.boundingBox!==null&&oo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(A,e,oo)))}getVertexPosition(A,e){return super.getVertexPosition(A,e),this.applyBoneTransform(A,e),e}bind(A,e){this.skeleton=A,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let A=new te,e=this.geometry.attributes.skinWeight;for(let t=0,i=e.count;t<i;t++){A.fromBufferAttribute(e,t);let s=1/A.manhattanLength();s!==1/0?A.multiplyScalar(s):A.set(1,0,0,0),e.setXYZW(t,A.x,A.y,A.z,A.w)}}updateMatrixWorld(A){super.updateMatrixWorld(A),this.bindMode===ho?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===kc?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(A,e){let t=this.skeleton,i=this.geometry;jl.fromBufferAttribute(i.attributes.skinIndex,A),Jl.fromBufferAttribute(i.attributes.skinWeight,A),ql.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){let r=Jl.getComponent(s);if(r!==0){let a=jl.getComponent(s);Kl.multiplyMatrices(t.bones[a].matrixWorld,t.boneInverses[a]),e.addScaledVector(mf.copy(ql).applyMatrix4(Kl),r)}}return e.applyMatrix4(this.bindMatrixInverse)}},si=class extends xe{constructor(){super(),this.isBone=!0,this.type="Bone"}},Yi=class extends ke{constructor(A=null,e=1,t=1,i,s,r,a,o,l=We,c=We,h,f){super(null,r,a,o,l,c,i,s,h,f),this.isDataTexture=!0,this.image={data:A,width:e,height:t},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$l=new LA,gf=new LA,Xi=class n{constructor(A=[],e=[]){this.uuid=Bt(),this.bones=A.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let A=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(A.length*16),e.length===0)this.calculateInverses();else if(A.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let t=0,i=this.bones.length;t<i;t++)this.boneInverses.push(new LA)}}calculateInverses(){this.boneInverses.length=0;for(let A=0,e=this.bones.length;A<e;A++){let t=new LA;this.bones[A]&&t.copy(this.bones[A].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let A=0,e=this.bones.length;A<e;A++){let t=this.bones[A];t&&t.matrixWorld.copy(this.boneInverses[A]).invert()}for(let A=0,e=this.bones.length;A<e;A++){let t=this.bones[A];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let A=this.bones,e=this.boneInverses,t=this.boneMatrices,i=this.boneTexture;for(let s=0,r=A.length;s<r;s++){let a=A[s]?A[s].matrixWorld:gf;$l.multiplyMatrices(a,e[s]),$l.toArray(t,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let A=Math.sqrt(this.bones.length*4);A=Math.ceil(A/4)*4,A=Math.max(A,4);let e=new Float32Array(A*A*4);e.set(this.boneMatrices);let t=new Yi(e,A,A,$e,st);return t.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=t,this}getBoneByName(A){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];if(i.name===A)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(A,e){this.uuid=A.uuid;for(let t=0,i=A.bones.length;t<i;t++){let s=A.bones[t],r=e[s];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),r=new si),this.bones.push(r),this.boneInverses.push(new LA().fromArray(A.boneInverses[t]))}return this.init(),this}toJSON(){let A={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};A.uuid=this.uuid;let e=this.bones,t=this.boneInverses;for(let i=0,s=e.length;i<s;i++){let r=e[i];A.bones.push(r.uuid);let a=t[i];A.boneInverses.push(a.toArray())}return A}},qi=class extends ie{constructor(A,e,t,i=1){super(A,e,t),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(A){return super.copy(A),this.meshPerAttribute=A.meshPerAttribute,this}toJSON(){let A=super.toJSON();return A.meshPerAttribute=this.meshPerAttribute,A.isInstancedBufferAttribute=!0,A}},Ai=new LA,Ac=new LA,Ys=[],ec=new ft,vf=new LA,Bi=new NA,Ii=new Ke,jt=class extends NA{constructor(A,e,t){super(A,e),this.isInstancedMesh=!0,this.instanceMatrix=new qi(new Float32Array(t*16),16),this.instanceColor=null,this.morphTexture=null,this.count=t,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<t;i++)this.setMatrixAt(i,vf)}computeBoundingBox(){let A=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ft),A.boundingBox===null&&A.computeBoundingBox(),this.boundingBox.makeEmpty();for(let t=0;t<e;t++)this.getMatrixAt(t,Ai),ec.copy(A.boundingBox).applyMatrix4(Ai),this.boundingBox.union(ec)}computeBoundingSphere(){let A=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ke),A.boundingSphere===null&&A.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let t=0;t<e;t++)this.getMatrixAt(t,Ai),Ii.copy(A.boundingSphere).applyMatrix4(Ai),this.boundingSphere.union(Ii)}copy(A,e){return super.copy(A,e),this.instanceMatrix.copy(A.instanceMatrix),A.morphTexture!==null&&(this.morphTexture=A.morphTexture.clone()),A.instanceColor!==null&&(this.instanceColor=A.instanceColor.clone()),this.count=A.count,A.boundingBox!==null&&(this.boundingBox=A.boundingBox.clone()),A.boundingSphere!==null&&(this.boundingSphere=A.boundingSphere.clone()),this}getColorAt(A,e){e.fromArray(this.instanceColor.array,A*3)}getMatrixAt(A,e){e.fromArray(this.instanceMatrix.array,A*16)}getMorphAt(A,e){let t=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=t.length+1,r=A*s+1;for(let a=0;a<t.length;a++)t[a]=i[r+a]}raycast(A,e){let t=this.matrixWorld,i=this.count;if(Bi.geometry=this.geometry,Bi.material=this.material,Bi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ii.copy(this.boundingSphere),Ii.applyMatrix4(t),A.ray.intersectsSphere(Ii)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ai),Ac.multiplyMatrices(t,Ai),Bi.matrixWorld=Ac,Bi.raycast(A,Ys);for(let r=0,a=Ys.length;r<a;r++){let o=Ys[r];o.instanceId=s,o.object=this,e.push(o)}Ys.length=0}}setColorAt(A,e){this.instanceColor===null&&(this.instanceColor=new qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,A*3)}setMatrixAt(A,e){e.toArray(this.instanceMatrix.array,A*16)}setMorphAt(A,e){let t=e.morphTargetInfluences,i=t.length+1;this.morphTexture===null&&(this.morphTexture=new Yi(new Float32Array(i*this.count),i,this.count,Ur,st));let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<t.length;l++)r+=t[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*A;s[o]=a,s.set(t,o+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},lo=new k,xf=new k,yf=new kA,dt=class{constructor(A=new k(1,0,0),e=0){this.isPlane=!0,this.normal=A,this.constant=e}set(A,e){return this.normal.copy(A),this.constant=e,this}setComponents(A,e,t,i){return this.normal.set(A,e,t),this.constant=i,this}setFromNormalAndCoplanarPoint(A,e){return this.normal.copy(A),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(A,e,t){let i=lo.subVectors(t,e).cross(xf.subVectors(A,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,A),this}copy(A){return this.normal.copy(A.normal),this.constant=A.constant,this}normalize(){let A=1/this.normal.length();return this.normal.multiplyScalar(A),this.constant*=A,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(A){return this.normal.dot(A)+this.constant}distanceToSphere(A){return this.distanceToPoint(A.center)-A.radius}projectPoint(A,e){return e.copy(A).addScaledVector(this.normal,-this.distanceToPoint(A))}intersectLine(A,e){let t=A.delta(lo),i=this.normal.dot(t);if(i===0)return this.distanceToPoint(A.start)===0?e.copy(A.start):null;let s=-(A.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(A.start).addScaledVector(t,s)}intersectsLine(A){let e=this.distanceToPoint(A.start),t=this.distanceToPoint(A.end);return e<0&&t>0||t<0&&e>0}intersectsBox(A){return A.intersectsPlane(this)}intersectsSphere(A){return A.intersectsPlane(this)}coplanarPoint(A){return A.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(A,e){let t=e||yf.getNormalMatrix(A),i=this.coplanarPoint(lo).applyMatrix4(A),s=this.normal.applyMatrix3(t).normalize();return this.constant=-i.dot(s),this}translate(A){return this.constant-=A.dot(this.normal),this}equals(A){return A.normal.equals(this.normal)&&A.constant===this.constant}clone(){return new this.constructor().copy(this)}},hn=new Ke,Xs=new k,ri=class{constructor(A=new dt,e=new dt,t=new dt,i=new dt,s=new dt,r=new dt){this.planes=[A,e,t,i,s,r]}set(A,e,t,i,s,r){let a=this.planes;return a[0].copy(A),a[1].copy(e),a[2].copy(t),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(A){let e=this.planes;for(let t=0;t<6;t++)e[t].copy(A.planes[t]);return this}setFromProjectionMatrix(A,e=mt){let t=this.planes,i=A.elements,s=i[0],r=i[1],a=i[2],o=i[3],l=i[4],c=i[5],h=i[6],f=i[7],p=i[8],m=i[9],g=i[10],d=i[11],u=i[12],_=i[13],y=i[14],x=i[15];if(t[0].setComponents(o-s,f-l,d-p,x-u).normalize(),t[1].setComponents(o+s,f+l,d+p,x+u).normalize(),t[2].setComponents(o+r,f+c,d+m,x+_).normalize(),t[3].setComponents(o-r,f-c,d-m,x-_).normalize(),t[4].setComponents(o-a,f-h,d-g,x-y).normalize(),e===mt)t[5].setComponents(o+a,f+h,d+g,x+y).normalize();else if(e===Fi)t[5].setComponents(a,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(A){if(A.boundingSphere!==void 0)A.boundingSphere===null&&A.computeBoundingSphere(),hn.copy(A.boundingSphere).applyMatrix4(A.matrixWorld);else{let e=A.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hn.copy(e.boundingSphere).applyMatrix4(A.matrixWorld)}return this.intersectsSphere(hn)}intersectsSprite(A){return hn.center.set(0,0,0),hn.radius=.7071067811865476,hn.applyMatrix4(A.matrixWorld),this.intersectsSphere(hn)}intersectsSphere(A){let e=this.planes,t=A.center,i=-A.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(t)<i)return!1;return!0}intersectsBox(A){let e=this.planes;for(let t=0;t<6;t++){let i=e[t];if(Xs.x=i.normal.x>0?A.max.x:A.min.x,Xs.y=i.normal.y>0?A.max.y:A.min.y,Xs.z=i.normal.z>0?A.max.z:A.min.z,i.distanceToPoint(Xs)<0)return!1}return!0}containsPoint(A){let e=this.planes;for(let t=0;t<6;t++)if(e[t].distanceToPoint(A)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ai=class extends vt{constructor(A){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pA(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.size=A.size,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}},tc=new LA,go=new ti,qs=new Ke,js=new k,ji=class extends xe{constructor(A=new he,e=new ai){super(),this.isPoints=!0,this.type="Points",this.geometry=A,this.material=e,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}raycast(A,e){let t=this.geometry,i=this.matrixWorld,s=A.params.Points.threshold,r=t.drawRange;if(t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere),qs.applyMatrix4(i),qs.radius+=s,A.ray.intersectsSphere(qs)===!1)return;tc.copy(i).invert(),go.copy(A.ray).applyMatrix4(tc);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,l=t.index,h=t.attributes.position;if(l!==null){let f=Math.max(0,r.start),p=Math.min(l.count,r.start+r.count);for(let m=f,g=p;m<g;m++){let d=l.getX(m);js.fromBufferAttribute(h,d),nc(js,d,o,i,A,e,this)}}else{let f=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let m=f,g=p;m<g;m++)js.fromBufferAttribute(h,m),nc(js,m,o,i,A,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function nc(n,A,e,t,i,s,r){let a=go.distanceSqToPoint(n);if(a<e){let o=new k;go.closestPointToPoint(n,o),o.applyMatrix4(t);let l=i.ray.origin.distanceTo(o);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:o,index:A,face:null,faceIndex:null,barycoord:null,object:r})}}var Me=class extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Qe=class extends ke{constructor(A,e,t,i,s,r,a,o,l){super(A,e,t,i,s,r,a,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ji=class extends ke{constructor(A,e,t,i,s,r,a,o,l,c=un){if(c!==un&&c!==mn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");t===void 0&&c===un&&(t=en),t===void 0&&c===mn&&(t=En),super(null,i,s,r,a,o,c,t,l),this.isDepthTexture=!0,this.image={width:A,height:e},this.magFilter=a!==void 0?a:We,this.minFilter=o!==void 0?o:We,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(A){return super.copy(A),this.compareFunction=A.compareFunction,this}toJSON(A){let e=super.toJSON(A);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var xn=class n extends he{constructor(A=1,e=32,t=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:A,segments:e,thetaStart:t,thetaLength:i},e=Math.max(3,e);let s=[],r=[],a=[],o=[],l=new k,c=new RA;r.push(0,0,0),a.push(0,0,1),o.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let p=t+h/e*i;l.x=A*Math.cos(p),l.y=A*Math.sin(p),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[f]/A+1)/2,c.y=(r[f+1]/A+1)/2,o.push(c.x,c.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(o,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.radius,A.segments,A.thetaStart,A.thetaLength)}},Jt=class n extends he{constructor(A=1,e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:A,radiusBottom:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],f=[],p=[],m=0,g=[],d=t/2,u=0;_(),r===!1&&(A>0&&y(!0),e>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new se(h,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(p,2));function _(){let x=new k,E=new k,P=0,C=(e-A)/t;for(let R=0;R<=s;R++){let M=[],v=R/s,S=v*(e-A)+A;for(let B=0;B<=i;B++){let I=B/i,z=I*o+a,V=Math.sin(z),N=Math.cos(z);E.x=S*V,E.y=-v*t+d,E.z=S*N,h.push(E.x,E.y,E.z),x.set(V,C,N).normalize(),f.push(x.x,x.y,x.z),p.push(I,1-v),M.push(m++)}g.push(M)}for(let R=0;R<i;R++)for(let M=0;M<s;M++){let v=g[M][R],S=g[M+1][R],B=g[M+1][R+1],I=g[M][R+1];(A>0||M!==0)&&(c.push(v,S,I),P+=3),(e>0||M!==s-1)&&(c.push(S,B,I),P+=3)}l.addGroup(u,P,0),u+=P}function y(x){let E=m,P=new RA,C=new k,R=0,M=x===!0?A:e,v=x===!0?1:-1;for(let B=1;B<=i;B++)h.push(0,d*v,0),f.push(0,v,0),p.push(.5,.5),m++;let S=m;for(let B=0;B<=i;B++){let z=B/i*o+a,V=Math.cos(z),N=Math.sin(z);C.x=M*N,C.y=d*v,C.z=M*V,h.push(C.x,C.y,C.z),f.push(0,v,0),P.x=V*.5+.5,P.y=N*.5*v+.5,p.push(P.x,P.y),m++}for(let B=0;B<i;B++){let I=E+B,z=S+B;x===!0?c.push(z,z+1,I):c.push(z+1,z,I),R+=3}l.addGroup(u,R,x===!0?1:2),u+=R}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.radiusTop,A.radiusBottom,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}};var ze=class n extends he{constructor(A=1,e=1,t=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:A,height:e,widthSegments:t,heightSegments:i};let s=A/2,r=e/2,a=Math.floor(t),o=Math.floor(i),l=a+1,c=o+1,h=A/a,f=e/o,p=[],m=[],g=[],d=[];for(let u=0;u<c;u++){let _=u*f-r;for(let y=0;y<l;y++){let x=y*h-s;m.push(x,-_,0),g.push(0,0,1),d.push(y/a),d.push(1-u/o)}}for(let u=0;u<o;u++)for(let _=0;_<a;_++){let y=_+l*u,x=_+l*(u+1),E=_+1+l*(u+1),P=_+1+l*u;p.push(y,x,P),p.push(x,E,P)}this.setIndex(p),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(g,3)),this.setAttribute("uv",new se(d,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.width,A.height,A.widthSegments,A.heightSegments)}},Ki=class n extends he{constructor(A=.5,e=1,t=32,i=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:A,outerRadius:e,thetaSegments:t,phiSegments:i,thetaStart:s,thetaLength:r},t=Math.max(3,t),i=Math.max(1,i);let a=[],o=[],l=[],c=[],h=A,f=(e-A)/i,p=new k,m=new RA;for(let g=0;g<=i;g++){for(let d=0;d<=t;d++){let u=s+d/t*r;p.x=h*Math.cos(u),p.y=h*Math.sin(u),o.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,c.push(m.x,m.y)}h+=f}for(let g=0;g<i;g++){let d=g*(t+1);for(let u=0;u<t;u++){let _=u+d,y=_,x=_+t+1,E=_+t+2,P=_+1;a.push(y,x,P),a.push(x,E,P)}}this.setIndex(a),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.innerRadius,A.outerRadius,A.thetaSegments,A.phiSegments,A.thetaStart,A.thetaLength)}};var yn=class n extends he{constructor(A=1,e=32,t=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:A,widthSegments:e,heightSegments:t,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),t=Math.max(2,Math.floor(t));let o=Math.min(r+a,Math.PI),l=0,c=[],h=new k,f=new k,p=[],m=[],g=[],d=[];for(let u=0;u<=t;u++){let _=[],y=u/t,x=0;u===0&&r===0?x=.5/e:u===t&&o===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){let P=E/e;h.x=-A*Math.cos(i+P*s)*Math.sin(r+y*a),h.y=A*Math.cos(r+y*a),h.z=A*Math.sin(i+P*s)*Math.sin(r+y*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),g.push(f.x,f.y,f.z),d.push(P+x,1-y),_.push(l++)}c.push(_)}for(let u=0;u<t;u++)for(let _=0;_<e;_++){let y=c[u][_+1],x=c[u][_],E=c[u+1][_],P=c[u+1][_+1];(u!==0||r>0)&&p.push(y,x,P),(u!==t-1||o<Math.PI)&&p.push(x,E,P)}this.setIndex(p),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(g,3)),this.setAttribute("uv",new se(d,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.radius,A.widthSegments,A.heightSegments,A.phiStart,A.phiLength,A.thetaStart,A.thetaLength)}};var ye=class extends vt{constructor(A){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pA(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new RA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.defines={STANDARD:""},this.color.copy(A.color),this.roughness=A.roughness,this.metalness=A.metalness,this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.roughnessMap=A.roughnessMap,this.metalnessMap=A.metalnessMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.envMapIntensity=A.envMapIntensity,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}};var lr=class extends vt{constructor(A){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(A)}copy(A){return super.copy(A),this.depthPacking=A.depthPacking,this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this}},cr=class extends vt{constructor(A){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(A)}copy(A){return super.copy(A),this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this}};function Js(n,A,e){return!n||!e&&n.constructor===A?n:typeof A.BYTES_PER_ELEMENT=="number"?new A(n):Array.prototype.slice.call(n)}function _f(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var _n=class{constructor(A,e,t,i){this.parameterPositions=A,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(t),this.sampleValues=e,this.valueSize=t,this.settings=null,this.DefaultSettings_={}}evaluate(A){let e=this.parameterPositions,t=this._cachedIndex,i=e[t],s=e[t-1];t:{A:{let r;e:{n:if(!(A<i)){for(let a=t+2;;){if(i===void 0){if(A<s)break n;return t=e.length,this._cachedIndex=t,this.copySampleValue_(t-1)}if(t===a)break;if(s=i,i=e[++t],A<i)break A}r=e.length;break e}if(!(A>=s)){let a=e[1];A<a&&(t=2,s=a);for(let o=t-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(t===o)break;if(i=s,s=e[--t-1],A>=s)break A}r=t,t=0;break e}break t}for(;t<r;){let a=t+r>>>1;A<e[a]?r=a:t=a+1}if(i=e[t],s=e[t-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return t=e.length,this._cachedIndex=t,this.copySampleValue_(t-1)}this._cachedIndex=t,this.intervalChanged_(t,s,i)}return this.interpolate_(t,s,A,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(A){let e=this.resultBuffer,t=this.sampleValues,i=this.valueSize,s=A*i;for(let r=0;r!==i;++r)e[r]=t[s+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hr=class extends _n{constructor(A,e,t,i){super(A,e,t,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fo,endingEnd:fo}}intervalChanged_(A,e,t){let i=this.parameterPositions,s=A-2,r=A+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case uo:s=A,a=2*e-t;break;case po:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=A,a=t}if(o===void 0)switch(this.getSettings_().endingEnd){case uo:r=A,o=2*t-e;break;case po:r=1,o=t+i[1]-i[0];break;default:r=A-1,o=e}let l=(t-e)*.5,c=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(o-t),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(A,e,t,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=A*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(t-e)/(i-e),g=m*m,d=g*m,u=-f*d+2*f*g-f*m,_=(1+f)*d+(-1.5-2*f)*g+(-.5+f)*m+1,y=(-1-p)*d+(1.5+p)*g+.5*m,x=p*d-p*g;for(let E=0;E!==a;++E)s[E]=u*r[c+E]+_*r[l+E]+y*r[o+E]+x*r[h+E];return s}},fr=class extends _n{constructor(A,e,t,i){super(A,e,t,i)}interpolate_(A,e,t,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=A*a,l=o-a,c=(t-e)/(i-e),h=1-c;for(let f=0;f!==a;++f)s[f]=r[l+f]*h+r[o+f]*c;return s}},ur=class extends _n{constructor(A,e,t,i){super(A,e,t,i)}interpolate_(A){return this.copySampleValue_(A-1)}},it=class{constructor(A,e,t,i){if(A===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+A);this.name=A,this.times=Js(e,this.TimeBufferType),this.values=Js(t,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(A){let e=A.constructor,t;if(e.toJSON!==this.toJSON)t=e.toJSON(A);else{t={name:A.name,times:Js(A.times,Array),values:Js(A.values,Array)};let i=A.getInterpolation();i!==A.DefaultInterpolation&&(t.interpolation=i)}return t.type=A.ValueTypeName,t}InterpolantFactoryMethodDiscrete(A){return new ur(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodLinear(A){return new fr(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodSmooth(A){return new hr(this.times,this.values,this.getValueSize(),A)}setInterpolation(A){let e;switch(A){case Di:e=this.InterpolantFactoryMethodDiscrete;break;case er:e=this.InterpolantFactoryMethodLinear;break;case Ks:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let t="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(A!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(t);return console.warn("THREE.KeyframeTrack:",t),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Di;case this.InterpolantFactoryMethodLinear:return er;case this.InterpolantFactoryMethodSmooth:return Ks}}getValueSize(){return this.values.length/this.times.length}shift(A){if(A!==0){let e=this.times;for(let t=0,i=e.length;t!==i;++t)e[t]+=A}return this}scale(A){if(A!==1){let e=this.times;for(let t=0,i=e.length;t!==i;++t)e[t]*=A}return this}trim(A,e){let t=this.times,i=t.length,s=0,r=i-1;for(;s!==i&&t[s]<A;)++s;for(;r!==-1&&t[r]>e;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let a=this.getValueSize();this.times=t.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let A=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),A=!1);let t=this.times,i=this.values,s=t.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),A=!1);let r=null;for(let a=0;a!==s;a++){let o=t[a];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,o),A=!1;break}if(r!==null&&r>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,o,r),A=!1;break}r=o}if(i!==void 0&&_f(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),A=!1;break}}return A}optimize(){let A=this.times.slice(),e=this.values.slice(),t=this.getValueSize(),i=this.getInterpolation()===Ks,s=A.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=A[a],c=A[a+1];if(l!==c&&(a!==1||l!==A[0]))if(i)o=!0;else{let h=a*t,f=h-t,p=h+t;for(let m=0;m!==t;++m){let g=e[h+m];if(g!==e[f+m]||g!==e[p+m]){o=!0;break}}}if(o){if(a!==r){A[r]=A[a];let h=a*t,f=r*t;for(let p=0;p!==t;++p)e[f+p]=e[h+p]}++r}}if(s>0){A[r]=A[s];for(let a=s*t,o=r*t,l=0;l!==t;++l)e[o+l]=e[a+l];++r}return r!==A.length?(this.times=A.slice(0,r),this.values=e.slice(0,r*t)):(this.times=A,this.values=e),this}clone(){let A=this.times.slice(),e=this.values.slice(),t=this.constructor,i=new t(this.name,A,e);return i.createInterpolant=this.createInterpolant,i}};it.prototype.TimeBufferType=Float32Array;it.prototype.ValueBufferType=Float32Array;it.prototype.DefaultInterpolation=er;var Kt=class extends it{constructor(A,e,t){super(A,e,t)}};Kt.prototype.ValueTypeName="bool";Kt.prototype.ValueBufferType=Array;Kt.prototype.DefaultInterpolation=Di;Kt.prototype.InterpolantFactoryMethodLinear=void 0;Kt.prototype.InterpolantFactoryMethodSmooth=void 0;var dr=class extends it{};dr.prototype.ValueTypeName="color";var pr=class extends it{};pr.prototype.ValueTypeName="number";var mr=class extends _n{constructor(A,e,t,i){super(A,e,t,i)}interpolate_(A,e,t,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(t-e)/(i-e),l=A*a;for(let c=l+a;l!==c;l+=4)Ye.slerpFlat(s,0,r,l-a,r,l,o);return s}},Zi=class extends it{InterpolantFactoryMethodLinear(A){return new mr(this.times,this.values,this.getValueSize(),A)}};Zi.prototype.ValueTypeName="quaternion";Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Zt=class extends it{constructor(A,e,t){super(A,e,t)}};Zt.prototype.ValueTypeName="string";Zt.prototype.ValueBufferType=Array;Zt.prototype.DefaultInterpolation=Di;Zt.prototype.InterpolantFactoryMethodLinear=void 0;Zt.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends it{};gr.prototype.ValueTypeName="vector";var vr=class{constructor(A,e,t){let i=this,s=!1,r=0,a=0,o,l=[];this.onStart=void 0,this.onLoad=A,this.onProgress=e,this.onError=t,this.itemStart=function(c){a++,s===!1&&i.onStart!==void 0&&i.onStart(c,r,a),s=!0},this.itemEnd=function(c){r++,i.onProgress!==void 0&&i.onProgress(c,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,f=l.length;h<f;h+=2){let p=l[h],m=l[h+1];if(p.global&&(p.lastIndex=0),p.test(c))return m}return null}}},$c=new vr,xr=class{constructor(A){this.manager=A!==void 0?A:$c,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(A,e){let t=this;return new Promise(function(i,s){t.load(A,i,e,s)})}parse(){}setCrossOrigin(A){return this.crossOrigin=A,this}setWithCredentials(A){return this.withCredentials=A,this}setPath(A){return this.path=A,this}setResourcePath(A){return this.resourcePath=A,this}setRequestHeader(A){return this.requestHeader=A,this}};xr.DEFAULT_MATERIAL_NAME="__DEFAULT";var $i=class extends xe{constructor(A,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pA(A),this.intensity=e}dispose(){}copy(A,e){return super.copy(A,e),this.color.copy(A.color),this.intensity=A.intensity,this}toJSON(A){let e=super.toJSON(A);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},wn=class extends $i{constructor(A,e,t){super(A,t),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pA(e)}copy(A,e){return super.copy(A,e),this.groundColor.copy(A.groundColor),this}},co=new LA,ic=new k,sc=new k,vo=class{constructor(A){this.camera=A,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new RA(512,512),this.map=null,this.mapPass=null,this.matrix=new LA,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ri,this._frameExtents=new RA(1,1),this._viewportCount=1,this._viewports=[new te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(A){let e=this.camera,t=this.matrix;ic.setFromMatrixPosition(A.matrixWorld),e.position.copy(ic),sc.setFromMatrixPosition(A.target.matrixWorld),e.lookAt(sc),e.updateMatrixWorld(),co.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(co),t.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),t.multiply(co)}getViewport(A){return this._viewports[A]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(A){return this.camera=A.camera.clone(),this.intensity=A.intensity,this.bias=A.bias,this.radius=A.radius,this.mapSize.copy(A.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let A={};return this.intensity!==1&&(A.intensity=this.intensity),this.bias!==0&&(A.bias=this.bias),this.normalBias!==0&&(A.normalBias=this.normalBias),this.radius!==1&&(A.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(A.mapSize=this.mapSize.toArray()),A.camera=this.camera.toJSON(!1).object,delete A.camera.matrix,A}};var As=class extends Gi{constructor(A=-1,e=1,t=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=A,this.right=e,this.top=t,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(A,e){return super.copy(A,e),this.left=A.left,this.right=A.right,this.top=A.top,this.bottom=A.bottom,this.near=A.near,this.far=A.far,this.zoom=A.zoom,this.view=A.view===null?null:Object.assign({},A.view),this}setViewOffset(A,e,t,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=e,this.view.offsetX=t,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),t=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=t-A,r=t+A,a=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let e=super.toJSON(A);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xo=class extends vo{constructor(){super(new As(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$t=class extends $i{constructor(A,e){super(A,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new xo}dispose(){this.shadow.dispose()}copy(A){return super.copy(A),this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}};var yr=class extends Be{constructor(A=[]){super(),this.isArrayCamera=!0,this.cameras=A}};var Ho="\\[\\]\\.:\\/",wf=new RegExp("["+Ho+"]","g"),Go="[^"+Ho+"]",Mf="[^"+Ho.replace("\\.","")+"]",bf=/((?:WC+[\/:])*)/.source.replace("WC",Go),Ef=/(WCOD+)?/.source.replace("WCOD",Mf),Sf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Go),Pf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Go),Tf=new RegExp("^"+bf+Ef+Sf+Pf+"$"),Cf=["material","materials","bones","map"],yo=class{constructor(A,e,t){let i=t||oe.parseTrackName(e);this._targetGroup=A,this._bindings=A.subscribe_(e,i)}getValue(A,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(A,e)}setValue(A,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=t.length;i!==s;++i)t[i].setValue(A,e)}bind(){let A=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=A.length;e!==t;++e)A[e].bind()}unbind(){let A=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=A.length;e!==t;++e)A[e].unbind()}},oe=class n{constructor(A,e,t){this.path=e,this.parsedPath=t||n.parseTrackName(e),this.node=n.findNode(A,this.parsedPath.nodeName),this.rootNode=A,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(A,e,t){return A&&A.isAnimationObjectGroup?new n.Composite(A,e,t):new n(A,e,t)}static sanitizeNodeName(A){return A.replace(/\s/g,"_").replace(wf,"")}static parseTrackName(A){let e=Tf.exec(A);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+A);let t={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=t.nodeName&&t.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=t.nodeName.substring(i+1);Cf.indexOf(s)!==-1&&(t.nodeName=t.nodeName.substring(0,i),t.objectName=s)}if(t.propertyName===null||t.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+A);return t}static findNode(A,e){if(e===void 0||e===""||e==="."||e===-1||e===A.name||e===A.uuid)return A;if(A.skeleton){let t=A.skeleton.getBoneByName(e);if(t!==void 0)return t}if(A.children){let t=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===e||a.uuid===e)return a;let o=t(a.children);if(o)return o}return null},i=t(A.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(A,e){A[e]=this.targetObject[this.propertyName]}_getValue_array(A,e){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)A[e++]=t[i]}_getValue_arrayElement(A,e){A[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(A,e){this.resolvedProperty.toArray(A,e)}_setValue_direct(A,e){this.targetObject[this.propertyName]=A[e]}_setValue_direct_setNeedsUpdate(A,e){this.targetObject[this.propertyName]=A[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(A,e){this.targetObject[this.propertyName]=A[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(A,e){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)t[i]=A[e++]}_setValue_array_setNeedsUpdate(A,e){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)t[i]=A[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(A,e){let t=this.resolvedProperty;for(let i=0,s=t.length;i!==s;++i)t[i]=A[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(A,e){this.resolvedProperty[this.propertyIndex]=A[e]}_setValue_arrayElement_setNeedsUpdate(A,e){this.resolvedProperty[this.propertyIndex]=A[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(A,e){this.resolvedProperty[this.propertyIndex]=A[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(A,e){this.resolvedProperty.fromArray(A,e)}_setValue_fromArray_setNeedsUpdate(A,e){this.resolvedProperty.fromArray(A,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(A,e){this.resolvedProperty.fromArray(A,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(A,e){this.bind(),this.getValue(A,e)}_setValue_unbound(A,e){this.bind(),this.setValue(A,e)}bind(){let A=this.node,e=this.parsedPath,t=e.objectName,i=e.propertyName,s=e.propertyIndex;if(A||(A=n.findNode(this.rootNode,e.nodeName),this.node=A),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!A){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(t){let l=e.objectIndex;switch(t){case"materials":if(!A.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}A=A.material.materials;break;case"bones":if(!A.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}A=A.skeleton.bones;for(let c=0;c<A.length;c++)if(A[c].name===l){l=c;break}break;case"map":if("map"in A){A=A.map;break}if(!A.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}A=A.material.map;break;default:if(A[t]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}A=A[t]}if(l!==void 0){if(A[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,A);return}A=A[l]}}let r=A[i];if(r===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",A);return}let a=this.Versioning.None;this.targetObject=A,A.isMaterial===!0?a=this.Versioning.NeedsUpdate:A.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!A.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!A.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}A.morphTargetDictionary[s]!==void 0&&(s=A.morphTargetDictionary[s])}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(o=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oe.Composite=yo;oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray];oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wg=new Float32Array(1);function Qo(n,A,e,t){let i=Rf(t);switch(e){case Ro:return n*A;case Io:return n*A;case Do:return n*A*2;case Ur:return n*A/i.components*i.byteLength;case zr:return n*A/i.components*i.byteLength;case ko:return n*A*2/i.components*i.byteLength;case Nr:return n*A*2/i.components*i.byteLength;case Bo:return n*A*3/i.components*i.byteLength;case $e:return n*A*4/i.components*i.byteLength;case Or:return n*A*4/i.components*i.byteLength;case is:case ss:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*8;case rs:case as:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*16;case Gr:case Vr:return Math.max(n,16)*Math.max(A,8)/4;case Hr:case Qr:return Math.max(n,8)*Math.max(A,8)/2;case Wr:case Yr:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*8;case Xr:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*16;case qr:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*16;case jr:return Math.floor((n+4)/5)*Math.floor((A+3)/4)*16;case Jr:return Math.floor((n+4)/5)*Math.floor((A+4)/5)*16;case Kr:return Math.floor((n+5)/6)*Math.floor((A+4)/5)*16;case Zr:return Math.floor((n+5)/6)*Math.floor((A+5)/6)*16;case $r:return Math.floor((n+7)/8)*Math.floor((A+4)/5)*16;case Aa:return Math.floor((n+7)/8)*Math.floor((A+5)/6)*16;case ea:return Math.floor((n+7)/8)*Math.floor((A+7)/8)*16;case ta:return Math.floor((n+9)/10)*Math.floor((A+4)/5)*16;case na:return Math.floor((n+9)/10)*Math.floor((A+5)/6)*16;case ia:return Math.floor((n+9)/10)*Math.floor((A+7)/8)*16;case sa:return Math.floor((n+9)/10)*Math.floor((A+9)/10)*16;case ra:return Math.floor((n+11)/12)*Math.floor((A+9)/10)*16;case aa:return Math.floor((n+11)/12)*Math.floor((A+11)/12)*16;case os:case oa:case la:return Math.ceil(n/4)*Math.ceil(A/4)*16;case Fo:case ca:return Math.ceil(n/4)*Math.ceil(A/4)*8;case ha:case fa:return Math.ceil(n/4)*Math.ceil(A/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Rf(n){switch(n){case _t:case Po:return{byteLength:1,components:1};case oi:case To:case li:return{byteLength:2,components:1};case Fr:case Lr:return{byteLength:2,components:4};case en:case kr:case st:return{byteLength:4,components:1};case Co:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_r}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_r);function Mh(){let n=null,A=!1,e=null,t=null;function i(s,r){e(s,r),t=n.requestAnimationFrame(i)}return{start:function(){A!==!0&&e!==null&&(t=n.requestAnimationFrame(i),A=!0)},stop:function(){n.cancelAnimationFrame(t),A=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function Bf(n){let A=new WeakMap;function e(a,o){let l=a.array,c=a.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(o,f),n.bufferData(o,l,c),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function t(a,o,l){let c=o.array,h=o.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,c);else{h.sort((p,m)=>p.start-m.start);let f=0;for(let p=1;p<h.length;p++){let m=h[f],g=h[p];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,h[f]=g)}h.length=f+1;for(let p=0,m=h.length;p<m;p++){let g=h[p];n.bufferSubData(l,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}o.clearUpdateRanges()}o.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),A.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let o=A.get(a);o&&(n.deleteBuffer(o.buffer),A.delete(a))}function r(a,o){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=A.get(a);(!c||c.version<a.version)&&A.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=A.get(a);if(l===void 0)A.set(a,e(a,o));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");t(l.buffer,a,o),l.version=a.version}}return{get:i,remove:s,update:r}}var If=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Df=`#ifdef USE_ALPHAHASH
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
#endif`,kf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ff=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zf=`#ifdef USE_AOMAP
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
#endif`,Nf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Of=`#ifdef USE_BATCHING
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
#endif`,Hf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wf=`#ifdef USE_IRIDESCENCE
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
#endif`,Yf=`#ifdef USE_BUMPMAP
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
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Au=`#if defined( USE_COLOR_ALPHA )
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
#endif`,eu=`#define PI 3.141592653589793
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
} // validated`,tu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nu=`vec3 transformedNormal = objectNormal;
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
#endif`,iu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,su=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ru=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,au=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ou="gl_FragColor = linearToOutputTexel( gl_FragColor );",lu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cu=`#ifdef USE_ENVMAP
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
#endif`,hu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fu=`#ifdef USE_ENVMAP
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
#endif`,uu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,du=`#ifdef USE_ENVMAP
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
#endif`,pu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xu=`#ifdef USE_GRADIENTMAP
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
}`,yu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_u=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mu=`uniform bool receiveShadow;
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
#endif`,bu=`#ifdef USE_ENVMAP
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
#endif`,Eu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Su=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cu=`PhysicalMaterial material;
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
#endif`,Ru=`struct PhysicalMaterial {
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
}`,Bu=`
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
#endif`,Iu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Du=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ku=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ou=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hu=`#if defined( USE_POINTS_UV )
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
#endif`,Gu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xu=`#ifdef USE_MORPHTARGETS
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
#endif`,qu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ju=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ju=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ku=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$u=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ad=`#ifdef USE_NORMALMAP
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
#endif`,ed=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,td=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,id=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ad=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,od=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ld=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ud=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,md=`float getShadowMask() {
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
}`,gd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vd=`#ifdef USE_SKINNING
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
#endif`,xd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yd=`#ifdef USE_SKINNING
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
#endif`,_d=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Md=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ed=`#ifdef USE_TRANSMISSION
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
#endif`,Sd=`#ifdef USE_TRANSMISSION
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
#endif`,Pd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Td=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Id=`uniform sampler2D t2D;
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
}`,Dd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ld=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ud=`#include <common>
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
}`,zd=`#if DEPTH_PACKING == 3200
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
}`,Nd=`#define DISTANCE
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
}`,Od=`#define DISTANCE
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
}`,Hd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qd=`uniform float scale;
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
}`,Vd=`uniform vec3 diffuse;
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
}`,Wd=`#include <common>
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
}`,Yd=`uniform vec3 diffuse;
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
}`,Xd=`#define LAMBERT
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
}`,qd=`#define LAMBERT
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
}`,jd=`#define MATCAP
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
}`,Jd=`#define MATCAP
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
}`,Kd=`#define NORMAL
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
}`,Zd=`#define NORMAL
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
}`,$d=`#define PHONG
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
}`,Ap=`#define PHONG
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
}`,ep=`#define STANDARD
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
}`,tp=`#define STANDARD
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
}`,np=`#define TOON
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
}`,ip=`#define TOON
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
}`,sp=`uniform float size;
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
}`,rp=`uniform vec3 diffuse;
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
}`,ap=`#include <common>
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
}`,op=`uniform vec3 color;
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
}`,lp=`uniform float rotation;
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
}`,cp=`uniform vec3 diffuse;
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
}`,zA={alphahash_fragment:If,alphahash_pars_fragment:Df,alphamap_fragment:kf,alphamap_pars_fragment:Ff,alphatest_fragment:Lf,alphatest_pars_fragment:Uf,aomap_fragment:zf,aomap_pars_fragment:Nf,batching_pars_vertex:Of,batching_vertex:Hf,begin_vertex:Gf,beginnormal_vertex:Qf,bsdfs:Vf,iridescence_fragment:Wf,bumpmap_pars_fragment:Yf,clipping_planes_fragment:Xf,clipping_planes_pars_fragment:qf,clipping_planes_pars_vertex:jf,clipping_planes_vertex:Jf,color_fragment:Kf,color_pars_fragment:Zf,color_pars_vertex:$f,color_vertex:Au,common:eu,cube_uv_reflection_fragment:tu,defaultnormal_vertex:nu,displacementmap_pars_vertex:iu,displacementmap_vertex:su,emissivemap_fragment:ru,emissivemap_pars_fragment:au,colorspace_fragment:ou,colorspace_pars_fragment:lu,envmap_fragment:cu,envmap_common_pars_fragment:hu,envmap_pars_fragment:fu,envmap_pars_vertex:uu,envmap_physical_pars_fragment:bu,envmap_vertex:du,fog_vertex:pu,fog_pars_vertex:mu,fog_fragment:gu,fog_pars_fragment:vu,gradientmap_pars_fragment:xu,lightmap_pars_fragment:yu,lights_lambert_fragment:_u,lights_lambert_pars_fragment:wu,lights_pars_begin:Mu,lights_toon_fragment:Eu,lights_toon_pars_fragment:Su,lights_phong_fragment:Pu,lights_phong_pars_fragment:Tu,lights_physical_fragment:Cu,lights_physical_pars_fragment:Ru,lights_fragment_begin:Bu,lights_fragment_maps:Iu,lights_fragment_end:Du,logdepthbuf_fragment:ku,logdepthbuf_pars_fragment:Fu,logdepthbuf_pars_vertex:Lu,logdepthbuf_vertex:Uu,map_fragment:zu,map_pars_fragment:Nu,map_particle_fragment:Ou,map_particle_pars_fragment:Hu,metalnessmap_fragment:Gu,metalnessmap_pars_fragment:Qu,morphinstance_vertex:Vu,morphcolor_vertex:Wu,morphnormal_vertex:Yu,morphtarget_pars_vertex:Xu,morphtarget_vertex:qu,normal_fragment_begin:ju,normal_fragment_maps:Ju,normal_pars_fragment:Ku,normal_pars_vertex:Zu,normal_vertex:$u,normalmap_pars_fragment:Ad,clearcoat_normal_fragment_begin:ed,clearcoat_normal_fragment_maps:td,clearcoat_pars_fragment:nd,iridescence_pars_fragment:id,opaque_fragment:sd,packing:rd,premultiplied_alpha_fragment:ad,project_vertex:od,dithering_fragment:ld,dithering_pars_fragment:cd,roughnessmap_fragment:hd,roughnessmap_pars_fragment:fd,shadowmap_pars_fragment:ud,shadowmap_pars_vertex:dd,shadowmap_vertex:pd,shadowmask_pars_fragment:md,skinbase_vertex:gd,skinning_pars_vertex:vd,skinning_vertex:xd,skinnormal_vertex:yd,specularmap_fragment:_d,specularmap_pars_fragment:wd,tonemapping_fragment:Md,tonemapping_pars_fragment:bd,transmission_fragment:Ed,transmission_pars_fragment:Sd,uv_pars_fragment:Pd,uv_pars_vertex:Td,uv_vertex:Cd,worldpos_vertex:Rd,background_vert:Bd,background_frag:Id,backgroundCube_vert:Dd,backgroundCube_frag:kd,cube_vert:Fd,cube_frag:Ld,depth_vert:Ud,depth_frag:zd,distanceRGBA_vert:Nd,distanceRGBA_frag:Od,equirect_vert:Hd,equirect_frag:Gd,linedashed_vert:Qd,linedashed_frag:Vd,meshbasic_vert:Wd,meshbasic_frag:Yd,meshlambert_vert:Xd,meshlambert_frag:qd,meshmatcap_vert:jd,meshmatcap_frag:Jd,meshnormal_vert:Kd,meshnormal_frag:Zd,meshphong_vert:$d,meshphong_frag:Ap,meshphysical_vert:ep,meshphysical_frag:tp,meshtoon_vert:np,meshtoon_frag:ip,points_vert:sp,points_frag:rp,shadow_vert:ap,shadow_frag:op,sprite_vert:lp,sprite_frag:cp},rA={common:{diffuse:{value:new pA(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kA},alphaMap:{value:null},alphaMapTransform:{value:new kA},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kA}},envmap:{envMap:{value:null},envMapRotation:{value:new kA},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kA}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kA}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kA},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kA},normalScale:{value:new RA(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kA},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kA}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kA}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kA}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pA(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pA(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kA},alphaTest:{value:0},uvTransform:{value:new kA}},sprite:{diffuse:{value:new pA(16777215)},opacity:{value:1},center:{value:new RA(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kA},alphaMap:{value:null},alphaMapTransform:{value:new kA},alphaTest:{value:0}}},wt={basic:{uniforms:Ne([rA.common,rA.specularmap,rA.envmap,rA.aomap,rA.lightmap,rA.fog]),vertexShader:zA.meshbasic_vert,fragmentShader:zA.meshbasic_frag},lambert:{uniforms:Ne([rA.common,rA.specularmap,rA.envmap,rA.aomap,rA.lightmap,rA.emissivemap,rA.bumpmap,rA.normalmap,rA.displacementmap,rA.fog,rA.lights,{emissive:{value:new pA(0)}}]),vertexShader:zA.meshlambert_vert,fragmentShader:zA.meshlambert_frag},phong:{uniforms:Ne([rA.common,rA.specularmap,rA.envmap,rA.aomap,rA.lightmap,rA.emissivemap,rA.bumpmap,rA.normalmap,rA.displacementmap,rA.fog,rA.lights,{emissive:{value:new pA(0)},specular:{value:new pA(1118481)},shininess:{value:30}}]),vertexShader:zA.meshphong_vert,fragmentShader:zA.meshphong_frag},standard:{uniforms:Ne([rA.common,rA.envmap,rA.aomap,rA.lightmap,rA.emissivemap,rA.bumpmap,rA.normalmap,rA.displacementmap,rA.roughnessmap,rA.metalnessmap,rA.fog,rA.lights,{emissive:{value:new pA(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zA.meshphysical_vert,fragmentShader:zA.meshphysical_frag},toon:{uniforms:Ne([rA.common,rA.aomap,rA.lightmap,rA.emissivemap,rA.bumpmap,rA.normalmap,rA.displacementmap,rA.gradientmap,rA.fog,rA.lights,{emissive:{value:new pA(0)}}]),vertexShader:zA.meshtoon_vert,fragmentShader:zA.meshtoon_frag},matcap:{uniforms:Ne([rA.common,rA.bumpmap,rA.normalmap,rA.displacementmap,rA.fog,{matcap:{value:null}}]),vertexShader:zA.meshmatcap_vert,fragmentShader:zA.meshmatcap_frag},points:{uniforms:Ne([rA.points,rA.fog]),vertexShader:zA.points_vert,fragmentShader:zA.points_frag},dashed:{uniforms:Ne([rA.common,rA.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zA.linedashed_vert,fragmentShader:zA.linedashed_frag},depth:{uniforms:Ne([rA.common,rA.displacementmap]),vertexShader:zA.depth_vert,fragmentShader:zA.depth_frag},normal:{uniforms:Ne([rA.common,rA.bumpmap,rA.normalmap,rA.displacementmap,{opacity:{value:1}}]),vertexShader:zA.meshnormal_vert,fragmentShader:zA.meshnormal_frag},sprite:{uniforms:Ne([rA.sprite,rA.fog]),vertexShader:zA.sprite_vert,fragmentShader:zA.sprite_frag},background:{uniforms:{uvTransform:{value:new kA},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zA.background_vert,fragmentShader:zA.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kA}},vertexShader:zA.backgroundCube_vert,fragmentShader:zA.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zA.cube_vert,fragmentShader:zA.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zA.equirect_vert,fragmentShader:zA.equirect_frag},distanceRGBA:{uniforms:Ne([rA.common,rA.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zA.distanceRGBA_vert,fragmentShader:zA.distanceRGBA_frag},shadow:{uniforms:Ne([rA.lights,rA.fog,{color:{value:new pA(0)},opacity:{value:1}}]),vertexShader:zA.shadow_vert,fragmentShader:zA.shadow_frag}};wt.physical={uniforms:Ne([wt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kA},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kA},clearcoatNormalScale:{value:new RA(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kA},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kA},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kA},sheen:{value:0},sheenColor:{value:new pA(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kA},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kA},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kA},transmissionSamplerSize:{value:new RA},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kA},attenuationDistance:{value:0},attenuationColor:{value:new pA(0)},specularColor:{value:new pA(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kA},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kA},anisotropyVector:{value:new RA},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kA}}]),vertexShader:zA.meshphysical_vert,fragmentShader:zA.meshphysical_frag};var ua={r:0,b:0,g:0},Tn=new Ze,hp=new LA;function fp(n,A,e,t,i,s,r){let a=new pA(0),o=s===!0?0:1,l,c,h=null,f=0,p=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:A).get(x)),x}function g(y){let x=!1,E=m(y);E===null?u(a,o):E&&E.isColor&&(u(E,1),x=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?t.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function d(y,x){let E=m(x);E&&(E.isCubeTexture||E.mapping===ts)?(c===void 0&&(c=new NA(new xt(1,1,1),new Xe({name:"BackgroundCubeMaterial",uniforms:Pn(wt.backgroundCube.uniforms),vertexShader:wt.backgroundCube.vertexShader,fragmentShader:wt.backgroundCube.fragmentShader,side:Ie,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Tn.copy(x.backgroundRotation),Tn.x*=-1,Tn.y*=-1,Tn.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Tn.y*=-1,Tn.z*=-1),c.material.uniforms.envMap.value=E,c.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hp.makeRotationFromEuler(Tn)),c.material.toneMapped=jA.getTransfer(E.colorSpace)!==ee,(h!==E||f!==E.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=E,f=E.version,p=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new NA(new ze(2,2),new Xe({name:"BackgroundMaterial",uniforms:Pn(wt.background.uniforms),vertexShader:wt.background.vertexShader,fragmentShader:wt.background.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=jA.getTransfer(E.colorSpace)!==ee,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=E,f=E.version,p=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function u(y,x){y.getRGB(ua,Oo(n)),t.buffers.color.setClear(ua.r,ua.g,ua.b,x,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),o=x,u(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,u(a,o)},render:g,addToRenderList:d,dispose:_}}function up(n,A){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),t={},i=f(null),s=i,r=!1;function a(v,S,B,I,z){let V=!1,N=h(I,B,S);s!==N&&(s=N,l(s.object)),V=p(v,I,B,z),V&&m(v,I,B,z),z!==null&&A.update(z,n.ELEMENT_ARRAY_BUFFER),(V||r)&&(r=!1,x(v,S,B,I),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,A.get(z).buffer))}function o(){return n.createVertexArray()}function l(v){return n.bindVertexArray(v)}function c(v){return n.deleteVertexArray(v)}function h(v,S,B){let I=B.wireframe===!0,z=t[v.id];z===void 0&&(z={},t[v.id]=z);let V=z[S.id];V===void 0&&(V={},z[S.id]=V);let N=V[I];return N===void 0&&(N=f(o()),V[I]=N),N}function f(v){let S=[],B=[],I=[];for(let z=0;z<e;z++)S[z]=0,B[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:B,attributeDivisors:I,object:v,attributes:{},index:null}}function p(v,S,B,I){let z=s.attributes,V=S.attributes,N=0,K=B.getAttributes();for(let Q in K)if(K[Q].location>=0){let tA=z[Q],nA=V[Q];if(nA===void 0&&(Q==="instanceMatrix"&&v.instanceMatrix&&(nA=v.instanceMatrix),Q==="instanceColor"&&v.instanceColor&&(nA=v.instanceColor)),tA===void 0||tA.attribute!==nA||nA&&tA.data!==nA.data)return!0;N++}return s.attributesNum!==N||s.index!==I}function m(v,S,B,I){let z={},V=S.attributes,N=0,K=B.getAttributes();for(let Q in K)if(K[Q].location>=0){let tA=V[Q];tA===void 0&&(Q==="instanceMatrix"&&v.instanceMatrix&&(tA=v.instanceMatrix),Q==="instanceColor"&&v.instanceColor&&(tA=v.instanceColor));let nA={};nA.attribute=tA,tA&&tA.data&&(nA.data=tA.data),z[Q]=nA,N++}s.attributes=z,s.attributesNum=N,s.index=I}function g(){let v=s.newAttributes;for(let S=0,B=v.length;S<B;S++)v[S]=0}function d(v){u(v,0)}function u(v,S){let B=s.newAttributes,I=s.enabledAttributes,z=s.attributeDivisors;B[v]=1,I[v]===0&&(n.enableVertexAttribArray(v),I[v]=1),z[v]!==S&&(n.vertexAttribDivisor(v,S),z[v]=S)}function _(){let v=s.newAttributes,S=s.enabledAttributes;for(let B=0,I=S.length;B<I;B++)S[B]!==v[B]&&(n.disableVertexAttribArray(B),S[B]=0)}function y(v,S,B,I,z,V,N){N===!0?n.vertexAttribIPointer(v,S,B,z,V):n.vertexAttribPointer(v,S,B,I,z,V)}function x(v,S,B,I){g();let z=I.attributes,V=B.getAttributes(),N=S.defaultAttributeValues;for(let K in V){let Q=V[K];if(Q.location>=0){let eA=z[K];if(eA===void 0&&(K==="instanceMatrix"&&v.instanceMatrix&&(eA=v.instanceMatrix),K==="instanceColor"&&v.instanceColor&&(eA=v.instanceColor)),eA!==void 0){let tA=eA.normalized,nA=eA.itemSize,CA=A.get(eA);if(CA===void 0)continue;let HA=CA.buffer,Y=CA.type,J=CA.bytesPerElement,sA=Y===n.INT||Y===n.UNSIGNED_INT||eA.gpuType===kr;if(eA.isInterleavedBufferAttribute){let $=eA.data,yA=$.stride,bA=eA.offset;if($.isInstancedInterleavedBuffer){for(let OA=0;OA<Q.locationSize;OA++)u(Q.location+OA,$.meshPerAttribute);v.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let OA=0;OA<Q.locationSize;OA++)d(Q.location+OA);n.bindBuffer(n.ARRAY_BUFFER,HA);for(let OA=0;OA<Q.locationSize;OA++)y(Q.location+OA,nA/Q.locationSize,Y,tA,yA*J,(bA+nA/Q.locationSize*OA)*J,sA)}else{if(eA.isInstancedBufferAttribute){for(let $=0;$<Q.locationSize;$++)u(Q.location+$,eA.meshPerAttribute);v.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=eA.meshPerAttribute*eA.count)}else for(let $=0;$<Q.locationSize;$++)d(Q.location+$);n.bindBuffer(n.ARRAY_BUFFER,HA);for(let $=0;$<Q.locationSize;$++)y(Q.location+$,nA/Q.locationSize,Y,tA,nA*J,nA/Q.locationSize*$*J,sA)}}else if(N!==void 0){let tA=N[K];if(tA!==void 0)switch(tA.length){case 2:n.vertexAttrib2fv(Q.location,tA);break;case 3:n.vertexAttrib3fv(Q.location,tA);break;case 4:n.vertexAttrib4fv(Q.location,tA);break;default:n.vertexAttrib1fv(Q.location,tA)}}}}_()}function E(){R();for(let v in t){let S=t[v];for(let B in S){let I=S[B];for(let z in I)c(I[z].object),delete I[z];delete S[B]}delete t[v]}}function P(v){if(t[v.id]===void 0)return;let S=t[v.id];for(let B in S){let I=S[B];for(let z in I)c(I[z].object),delete I[z];delete S[B]}delete t[v.id]}function C(v){for(let S in t){let B=t[S];if(B[v.id]===void 0)continue;let I=B[v.id];for(let z in I)c(I[z].object),delete I[z];delete B[v.id]}}function R(){M(),r=!0,s!==i&&(s=i,l(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:P,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:d,disableUnusedAttributes:_}}function dp(n,A,e){let t;function i(l){t=l}function s(l,c){n.drawArrays(t,l,c),e.update(c,t,1)}function r(l,c,h){h!==0&&(n.drawArraysInstanced(t,l,c,h),e.update(c,t,h))}function a(l,c,h){if(h===0)return;A.get("WEBGL_multi_draw").multiDrawArraysWEBGL(t,l,0,c,0,h);let p=0;for(let m=0;m<h;m++)p+=c[m];e.update(p,t,1)}function o(l,c,h,f){if(h===0)return;let p=A.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<l.length;m++)r(l[m],c[m],f[m]);else{p.multiDrawArraysInstancedWEBGL(t,l,0,c,0,f,0,h);let m=0;for(let g=0;g<h;g++)m+=c[g]*f[g];e.update(m,t,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=o}function pp(n,A,e,t){let i;function s(){if(i!==void 0)return i;if(A.has("EXT_texture_filter_anisotropic")===!0){let C=A.get("EXT_texture_filter_anisotropic");i=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(C){return!(C!==$e&&t.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let R=C===li&&(A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float"));return!(C!==_t&&t.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==st&&!R)}function o(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",c=o(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&A.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:o,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:d,maxAttributes:u,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:E,maxSamples:P}}function mp(n){let A=this,e=null,t=0,i=!1,s=!1,r=new dt,a=new kA,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||t!==0||i;return i=f,t=h.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){e=c(h,f,0)},this.setState=function(h,f,p){let m=h.clippingPlanes,g=h.clipIntersection,d=h.clipShadows,u=n.get(h);if(!i||m===null||m.length===0||s&&!d)s?c(null):l();else{let _=s?0:t,y=_*4,x=u.clippingState||null;o.value=x,x=c(m,f,y,p);for(let E=0;E!==y;++E)x[E]=e[E];u.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function l(){o.value!==e&&(o.value=e,o.needsUpdate=t>0),A.numPlanes=t,A.numIntersection=0}function c(h,f,p,m){let g=h!==null?h.length:0,d=null;if(g!==0){if(d=o.value,m!==!0||d===null){let u=p+g*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(d===null||d.length<u)&&(d=new Float32Array(u));for(let y=0,x=p;y!==g;++y,x+=4)r.copy(h[y]).applyMatrix4(_,a),r.normal.toArray(d,x),d[x+3]=r.constant}o.value=d,o.needsUpdate=!0}return A.numPlanes=g,A.numIntersection=0,d}}function gp(n){let A=new WeakMap;function e(r,a){return a===Br?r.mapping=Mn:a===Ir&&(r.mapping=bn),r}function t(r){if(r&&r.isTexture){let a=r.mapping;if(a===Br||a===Ir)if(A.has(r)){let o=A.get(r).texture;return e(o,r.mapping)}else{let o=r.image;if(o&&o.height>0){let l=new or(o.height);return l.fromEquirectangularTexture(n,r),A.set(r,l),r.addEventListener("dispose",i),e(l.texture,r.mapping)}else return null}}return r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let o=A.get(a);o!==void 0&&(A.delete(a),o.dispose())}function s(){A=new WeakMap}return{get:t,dispose:s}}var hi=4,Ah=[.125,.215,.35,.446,.526,.582],Bn=20,Vo=new As,eh=new pA,Wo=null,Yo=0,Xo=0,qo=!1,Rn=(1+Math.sqrt(5))/2,ci=1/Rn,th=[new k(-Rn,ci,0),new k(Rn,ci,0),new k(-ci,0,Rn),new k(ci,0,Rn),new k(0,Rn,-ci),new k(0,Rn,ci),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],ui=class{constructor(A){this._renderer=A,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(A,e=0,t=.1,i=100){Wo=this._renderer.getRenderTarget(),Yo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(A,t,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(A,e=null){return this._fromTexture(A,e)}fromCubemap(A,e=null){return this._fromTexture(A,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(A){this._lodMax=Math.floor(Math.log2(A)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let A=0;A<this._lodPlanes.length;A++)this._lodPlanes[A].dispose()}_cleanup(A){this._renderer.setRenderTarget(Wo,Yo,Xo),this._renderer.xr.enabled=qo,A.scissorTest=!1,da(A,0,0,A.width,A.height)}_fromTexture(A,e){A.mapping===Mn||A.mapping===bn?this._setSize(A.image.length===0?16:A.image[0].width||A.image[0].image.width):this._setSize(A.image.width/4),Wo=this._renderer.getRenderTarget(),Yo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let t=e||this._allocateTargets();return this._textureToCubeUV(A,t),this._applyPMREM(t),this._cleanup(t),t}_allocateTargets(){let A=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,t={magFilter:ht,minFilter:ht,generateMipmaps:!1,type:li,format:$e,colorSpace:gn,depthBuffer:!1},i=nh(A,e,t);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==A||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nh(A,e,t);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vp(s)),this._blurMaterial=xp(s,A,e)}return i}_compileMaterial(A){let e=new NA(this._lodPlanes[0],A);this._renderer.compile(e,Vo)}_sceneToCubeUV(A,e,t,i){let a=new Be(90,1,e,t),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,f=c.toneMapping;c.getClearColor(eh),c.toneMapping=zt,c.autoClear=!1;let p=new Se({name:"PMREM.Background",side:Ie,depthWrite:!1,depthTest:!1}),m=new NA(new xt,p),g=!1,d=A.background;d?d.isColor&&(p.color.copy(d),A.background=null,g=!0):(p.color.copy(eh),g=!0);for(let u=0;u<6;u++){let _=u%3;_===0?(a.up.set(0,o[u],0),a.lookAt(l[u],0,0)):_===1?(a.up.set(0,0,o[u]),a.lookAt(0,l[u],0)):(a.up.set(0,o[u],0),a.lookAt(0,0,l[u]));let y=this._cubeSize;da(i,_*y,u>2?y:0,y,y),c.setRenderTarget(i),g&&c.render(m,a),c.render(A,a)}m.geometry.dispose(),m.material.dispose(),c.toneMapping=f,c.autoClear=h,A.background=d}_textureToCubeUV(A,e){let t=this._renderer,i=A.mapping===Mn||A.mapping===bn;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=A.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ih());let s=i?this._cubemapMaterial:this._equirectMaterial,r=new NA(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=A;let o=this._cubeSize;da(e,0,0,3*o,2*o),t.setRenderTarget(e),t.render(r,Vo)}_applyPMREM(A){let e=this._renderer,t=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=th[(i-s-1)%th.length];this._blur(A,s-1,s,r,a)}e.autoClear=t}_blur(A,e,t,i,s){let r=this._pingPongRenderTarget;this._halfBlur(A,r,e,t,i,"latitudinal",s),this._halfBlur(r,A,t,t,i,"longitudinal",s)}_halfBlur(A,e,t,i,s,r,a){let o=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,h=new NA(this._lodPlanes[i],l),f=l.uniforms,p=this._sizeLods[t]-1,m=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Bn-1),g=s/m,d=isFinite(s)?1+Math.floor(c*g):Bn;d>Bn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Bn}`);let u=[],_=0;for(let C=0;C<Bn;++C){let R=C/g,M=Math.exp(-R*R/2);u.push(M),C===0?_+=M:C<d&&(_+=2*M)}for(let C=0;C<u.length;C++)u[C]=u[C]/_;f.envMap.value=A.texture,f.samples.value=d,f.weights.value=u,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-t;let x=this._sizeLods[i],E=3*x*(i>y-hi?i-y+hi:0),P=4*(this._cubeSize-x);da(e,E,P,3*x,2*x),o.setRenderTarget(e),o.render(h,Vo)}};function vp(n){let A=[],e=[],t=[],i=n,s=n-hi+1+Ah.length;for(let r=0;r<s;r++){let a=Math.pow(2,i);e.push(a);let o=1/a;r>n-hi?o=Ah[r-n+hi-1]:r===0&&(o=0),t.push(o);let l=1/(a-2),c=-l,h=1+l,f=[c,c,h,c,h,h,c,c,h,h,c,h],p=6,m=6,g=3,d=2,u=1,_=new Float32Array(g*m*p),y=new Float32Array(d*m*p),x=new Float32Array(u*m*p);for(let P=0;P<p;P++){let C=P%3*2/3-1,R=P>2?0:-1,M=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];_.set(M,g*m*P),y.set(f,d*m*P);let v=[P,P,P,P,P,P];x.set(v,u*m*P)}let E=new he;E.setAttribute("position",new ie(_,g)),E.setAttribute("uv",new ie(y,d)),E.setAttribute("faceIndex",new ie(x,u)),A.push(E),i>hi&&i--}return{lodPlanes:A,sizeLods:e,sigmas:t}}function nh(n,A,e){let t=new gt(n,A,e);return t.texture.mapping=ts,t.texture.name="PMREM.cubeUv",t.scissorTest=!0,t}function da(n,A,e,t,i){n.viewport.set(A,e,t,i),n.scissor.set(A,e,t,i)}function xp(n,A,e){let t=new Float32Array(Bn),i=new k(0,1,0);return new Xe({name:"SphericalGaussianBlur",defines:{n:Bn,CUBEUV_TEXEL_WIDTH:1/A,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:t},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:il(),fragmentShader:`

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
		`,blending:Ut,depthTest:!1,depthWrite:!1})}function ih(){return new Xe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:il(),fragmentShader:`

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
		`,blending:Ut,depthTest:!1,depthWrite:!1})}function sh(){return new Xe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ut,depthTest:!1,depthWrite:!1})}function il(){return`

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
	`}function yp(n){let A=new WeakMap,e=null;function t(a){if(a&&a.isTexture){let o=a.mapping,l=o===Br||o===Ir,c=o===Mn||o===bn;if(l||c){let h=A.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ui(n)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,A.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return l&&p&&p.height>0||c&&p&&i(p)?(e===null&&(e=new ui(n)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,A.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function i(a){let o=0,l=6;for(let c=0;c<l;c++)a[c]!==void 0&&o++;return o===l}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=A.get(o);l!==void 0&&(A.delete(o),l.dispose())}function r(){A=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:t,dispose:r}}function _p(n){let A={};function e(t){if(A[t]!==void 0)return A[t];let i;switch(t){case"WEBGL_depth_texture":i=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=n.getExtension(t)}return A[t]=i,i}return{has:function(t){return e(t)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(t){let i=e(t);return i===null&&Sn("THREE.WebGLRenderer: "+t+" extension not supported."),i}}}function wp(n,A,e,t){let i={},s=new WeakMap;function r(h){let f=h.target;f.index!==null&&A.remove(f.index);for(let m in f.attributes)A.remove(f.attributes[m]);f.removeEventListener("dispose",r),delete i[f.id];let p=s.get(f);p&&(A.remove(p),s.delete(f)),t.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",r),i[f.id]=!0,e.memory.geometries++),f}function o(h){let f=h.attributes;for(let p in f)A.update(f[p],n.ARRAY_BUFFER)}function l(h){let f=[],p=h.index,m=h.attributes.position,g=0;if(p!==null){let _=p.array;g=p.version;for(let y=0,x=_.length;y<x;y+=3){let E=_[y+0],P=_[y+1],C=_[y+2];f.push(E,P,P,C,C,E)}}else if(m!==void 0){let _=m.array;g=m.version;for(let y=0,x=_.length/3-1;y<x;y+=3){let E=y+0,P=y+1,C=y+2;f.push(E,P,P,C,C,E)}}else return;let d=new(No(f)?Hi:Oi)(f,1);d.version=g;let u=s.get(h);u&&A.remove(u),s.set(h,d)}function c(h){let f=s.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:o,getWireframeAttribute:c}}function Mp(n,A,e){let t;function i(f){t=f}let s,r;function a(f){s=f.type,r=f.bytesPerElement}function o(f,p){n.drawElements(t,p,s,f*r),e.update(p,t,1)}function l(f,p,m){m!==0&&(n.drawElementsInstanced(t,p,s,f*r,m),e.update(p,t,m))}function c(f,p,m){if(m===0)return;A.get("WEBGL_multi_draw").multiDrawElementsWEBGL(t,p,0,s,f,0,m);let d=0;for(let u=0;u<m;u++)d+=p[u];e.update(d,t,1)}function h(f,p,m,g){if(m===0)return;let d=A.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<f.length;u++)l(f[u]/r,p[u],g[u]);else{d.multiDrawElementsInstancedWEBGL(t,p,0,s,f,0,g,0,m);let u=0;for(let _=0;_<m;_++)u+=p[_]*g[_];e.update(u,t,1)}}this.setMode=i,this.setIndex=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function bp(n){let A={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function t(s,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:A,render:e,programs:null,autoReset:!0,reset:i,update:t}}function Ep(n,A,e){let t=new WeakMap,i=new te;function s(r,a,o){let l=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,f=t.get(a);if(f===void 0||f.count!==h){let M=function(){C.dispose(),t.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;p===!0&&(y=1),m===!0&&(y=2),g===!0&&(y=3);let x=a.attributes.position.count*y,E=1;x>A.maxTextureSize&&(E=Math.ceil(x/A.maxTextureSize),x=A.maxTextureSize);let P=new Float32Array(x*E*4*h),C=new zi(P,x,E,h);C.type=st,C.needsUpdate=!0;let R=y*4;for(let v=0;v<h;v++){let S=d[v],B=u[v],I=_[v],z=x*E*4*v;for(let V=0;V<S.count;V++){let N=V*R;p===!0&&(i.fromBufferAttribute(S,V),P[z+N+0]=i.x,P[z+N+1]=i.y,P[z+N+2]=i.z,P[z+N+3]=0),m===!0&&(i.fromBufferAttribute(B,V),P[z+N+4]=i.x,P[z+N+5]=i.y,P[z+N+6]=i.z,P[z+N+7]=0),g===!0&&(i.fromBufferAttribute(I,V),P[z+N+8]=i.x,P[z+N+9]=i.y,P[z+N+10]=i.z,P[z+N+11]=I.itemSize===4?i.w:1)}}f={count:h,texture:C,size:new RA(x,E)},t.set(a,f),a.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];let m=a.morphTargetsRelative?1:1-p;o.getUniforms().setValue(n,"morphTargetBaseInfluence",m),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),o.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Sp(n,A,e,t){let i=new WeakMap;function s(o){let l=t.render.frame,c=o.geometry,h=A.get(o,c);if(i.get(h)!==l&&(A.update(h),i.set(h,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener("dispose",a),i.get(o)!==l&&(e.update(o.instanceMatrix,n.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,n.ARRAY_BUFFER),i.set(o,l))),o.isSkinnedMesh){let f=o.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return h}function r(){i=new WeakMap}function a(o){let l=o.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:r}}var bh=new ke,rh=new Ji(1,1),Eh=new zi,Sh=new rr,Ph=new Qi,ah=[],oh=[],lh=new Float32Array(16),ch=new Float32Array(9),hh=new Float32Array(4);function di(n,A,e){let t=n[0];if(t<=0||t>0)return n;let i=A*e,s=ah[i];if(s===void 0&&(s=new Float32Array(i),ah[i]=s),A!==0){t.toArray(s,0);for(let r=1,a=0;r!==A;++r)a+=e,n[r].toArray(s,a)}return s}function Pe(n,A){if(n.length!==A.length)return!1;for(let e=0,t=n.length;e<t;e++)if(n[e]!==A[e])return!1;return!0}function Te(n,A){for(let e=0,t=A.length;e<t;e++)n[e]=A[e]}function ga(n,A){let e=oh[A];e===void 0&&(e=new Int32Array(A),oh[A]=e);for(let t=0;t!==A;++t)e[t]=n.allocateTextureUnit();return e}function Pp(n,A){let e=this.cache;e[0]!==A&&(n.uniform1f(this.addr,A),e[0]=A)}function Tp(n,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(n.uniform2f(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(Pe(e,A))return;n.uniform2fv(this.addr,A),Te(e,A)}}function Cp(n,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(n.uniform3f(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else if(A.r!==void 0)(e[0]!==A.r||e[1]!==A.g||e[2]!==A.b)&&(n.uniform3f(this.addr,A.r,A.g,A.b),e[0]=A.r,e[1]=A.g,e[2]=A.b);else{if(Pe(e,A))return;n.uniform3fv(this.addr,A),Te(e,A)}}function Rp(n,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(n.uniform4f(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(Pe(e,A))return;n.uniform4fv(this.addr,A),Te(e,A)}}function Bp(n,A){let e=this.cache,t=A.elements;if(t===void 0){if(Pe(e,A))return;n.uniformMatrix2fv(this.addr,!1,A),Te(e,A)}else{if(Pe(e,t))return;hh.set(t),n.uniformMatrix2fv(this.addr,!1,hh),Te(e,t)}}function Ip(n,A){let e=this.cache,t=A.elements;if(t===void 0){if(Pe(e,A))return;n.uniformMatrix3fv(this.addr,!1,A),Te(e,A)}else{if(Pe(e,t))return;ch.set(t),n.uniformMatrix3fv(this.addr,!1,ch),Te(e,t)}}function Dp(n,A){let e=this.cache,t=A.elements;if(t===void 0){if(Pe(e,A))return;n.uniformMatrix4fv(this.addr,!1,A),Te(e,A)}else{if(Pe(e,t))return;lh.set(t),n.uniformMatrix4fv(this.addr,!1,lh),Te(e,t)}}function kp(n,A){let e=this.cache;e[0]!==A&&(n.uniform1i(this.addr,A),e[0]=A)}function Fp(n,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(n.uniform2i(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(Pe(e,A))return;n.uniform2iv(this.addr,A),Te(e,A)}}function Lp(n,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(n.uniform3i(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else{if(Pe(e,A))return;n.uniform3iv(this.addr,A),Te(e,A)}}function Up(n,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(n.uniform4i(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(Pe(e,A))return;n.uniform4iv(this.addr,A),Te(e,A)}}function zp(n,A){let e=this.cache;e[0]!==A&&(n.uniform1ui(this.addr,A),e[0]=A)}function Np(n,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(n.uniform2ui(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(Pe(e,A))return;n.uniform2uiv(this.addr,A),Te(e,A)}}function Op(n,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(n.uniform3ui(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else{if(Pe(e,A))return;n.uniform3uiv(this.addr,A),Te(e,A)}}function Hp(n,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(n.uniform4ui(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(Pe(e,A))return;n.uniform4uiv(this.addr,A),Te(e,A)}}function Gp(n,A,e){let t=this.cache,i=e.allocateTextureUnit();t[0]!==i&&(n.uniform1i(this.addr,i),t[0]=i);let s;this.type===n.SAMPLER_2D_SHADOW?(rh.compareFunction=Uo,s=rh):s=bh,e.setTexture2D(A||s,i)}function Qp(n,A,e){let t=this.cache,i=e.allocateTextureUnit();t[0]!==i&&(n.uniform1i(this.addr,i),t[0]=i),e.setTexture3D(A||Sh,i)}function Vp(n,A,e){let t=this.cache,i=e.allocateTextureUnit();t[0]!==i&&(n.uniform1i(this.addr,i),t[0]=i),e.setTextureCube(A||Ph,i)}function Wp(n,A,e){let t=this.cache,i=e.allocateTextureUnit();t[0]!==i&&(n.uniform1i(this.addr,i),t[0]=i),e.setTexture2DArray(A||Eh,i)}function Yp(n){switch(n){case 5126:return Pp;case 35664:return Tp;case 35665:return Cp;case 35666:return Rp;case 35674:return Bp;case 35675:return Ip;case 35676:return Dp;case 5124:case 35670:return kp;case 35667:case 35671:return Fp;case 35668:case 35672:return Lp;case 35669:case 35673:return Up;case 5125:return zp;case 36294:return Np;case 36295:return Op;case 36296:return Hp;case 35678:case 36198:case 36298:case 36306:case 35682:return Gp;case 35679:case 36299:case 36307:return Qp;case 35680:case 36300:case 36308:case 36293:return Vp;case 36289:case 36303:case 36311:case 36292:return Wp}}function Xp(n,A){n.uniform1fv(this.addr,A)}function qp(n,A){let e=di(A,this.size,2);n.uniform2fv(this.addr,e)}function jp(n,A){let e=di(A,this.size,3);n.uniform3fv(this.addr,e)}function Jp(n,A){let e=di(A,this.size,4);n.uniform4fv(this.addr,e)}function Kp(n,A){let e=di(A,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Zp(n,A){let e=di(A,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function $p(n,A){let e=di(A,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Am(n,A){n.uniform1iv(this.addr,A)}function em(n,A){n.uniform2iv(this.addr,A)}function tm(n,A){n.uniform3iv(this.addr,A)}function nm(n,A){n.uniform4iv(this.addr,A)}function im(n,A){n.uniform1uiv(this.addr,A)}function sm(n,A){n.uniform2uiv(this.addr,A)}function rm(n,A){n.uniform3uiv(this.addr,A)}function am(n,A){n.uniform4uiv(this.addr,A)}function om(n,A,e){let t=this.cache,i=A.length,s=ga(e,i);Pe(t,s)||(n.uniform1iv(this.addr,s),Te(t,s));for(let r=0;r!==i;++r)e.setTexture2D(A[r]||bh,s[r])}function lm(n,A,e){let t=this.cache,i=A.length,s=ga(e,i);Pe(t,s)||(n.uniform1iv(this.addr,s),Te(t,s));for(let r=0;r!==i;++r)e.setTexture3D(A[r]||Sh,s[r])}function cm(n,A,e){let t=this.cache,i=A.length,s=ga(e,i);Pe(t,s)||(n.uniform1iv(this.addr,s),Te(t,s));for(let r=0;r!==i;++r)e.setTextureCube(A[r]||Ph,s[r])}function hm(n,A,e){let t=this.cache,i=A.length,s=ga(e,i);Pe(t,s)||(n.uniform1iv(this.addr,s),Te(t,s));for(let r=0;r!==i;++r)e.setTexture2DArray(A[r]||Eh,s[r])}function fm(n){switch(n){case 5126:return Xp;case 35664:return qp;case 35665:return jp;case 35666:return Jp;case 35674:return Kp;case 35675:return Zp;case 35676:return $p;case 5124:case 35670:return Am;case 35667:case 35671:return em;case 35668:case 35672:return tm;case 35669:case 35673:return nm;case 5125:return im;case 36294:return sm;case 36295:return rm;case 36296:return am;case 35678:case 36198:case 36298:case 36306:case 35682:return om;case 35679:case 36299:case 36307:return lm;case 35680:case 36300:case 36308:case 36293:return cm;case 36289:case 36303:case 36311:case 36292:return hm}}var Jo=class{constructor(A,e,t){this.id=A,this.addr=t,this.cache=[],this.type=e.type,this.setValue=Yp(e.type)}},Ko=class{constructor(A,e,t){this.id=A,this.addr=t,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fm(e.type)}},Zo=class{constructor(A){this.id=A,this.seq=[],this.map={}}setValue(A,e,t){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(A,e[a.id],t)}}},jo=/(\w+)(\])?(\[|\.)?/g;function fh(n,A){n.seq.push(A),n.map[A.id]=A}function um(n,A,e){let t=n.name,i=t.length;for(jo.lastIndex=0;;){let s=jo.exec(t),r=jo.lastIndex,a=s[1],o=s[2]==="]",l=s[3];if(o&&(a=a|0),l===void 0||l==="["&&r+2===i){fh(e,l===void 0?new Jo(a,n,A):new Ko(a,n,A));break}else{let h=e.map[a];h===void 0&&(h=new Zo(a),fh(e,h)),e=h}}}var fi=class{constructor(A,e){this.seq=[],this.map={};let t=A.getProgramParameter(e,A.ACTIVE_UNIFORMS);for(let i=0;i<t;++i){let s=A.getActiveUniform(e,i),r=A.getUniformLocation(e,s.name);um(s,r,this)}}setValue(A,e,t,i){let s=this.map[e];s!==void 0&&s.setValue(A,t,i)}setOptional(A,e,t){let i=e[t];i!==void 0&&this.setValue(A,t,i)}static upload(A,e,t,i){for(let s=0,r=e.length;s!==r;++s){let a=e[s],o=t[a.id];o.needsUpdate!==!1&&a.setValue(A,o.value,i)}}static seqWithValue(A,e){let t=[];for(let i=0,s=A.length;i!==s;++i){let r=A[i];r.id in e&&t.push(r)}return t}};function uh(n,A,e){let t=n.createShader(A);return n.shaderSource(t,e),n.compileShader(t),t}var dm=37297,pm=0;function mm(n,A){let e=n.split(`
`),t=[],i=Math.max(A-6,0),s=Math.min(A+6,e.length);for(let r=i;r<s;r++){let a=r+1;t.push(`${a===A?">":" "} ${a}: ${e[r]}`)}return t.join(`
`)}var dh=new kA;function gm(n){jA._getMatrix(dh,jA.workingColorSpace,n);let A=`mat3( ${dh.elements.map(e=>e.toFixed(4))} )`;switch(jA.getTransfer(n)){case ki:return[A,"LinearTransferOETF"];case ee:return[A,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[A,"LinearTransferOETF"]}}function ph(n,A,e){let t=n.getShaderParameter(A,n.COMPILE_STATUS),i=n.getShaderInfoLog(A).trim();if(t&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let r=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+mm(n.getShaderSource(A),r)}else return i}function vm(n,A){let e=gm(A);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function xm(n,A){let e;switch(A){case Tc:e="Linear";break;case Cc:e="Reinhard";break;case Rc:e="Cineon";break;case Rr:e="ACESFilmic";break;case Ic:e="AgX";break;case Dc:e="Neutral";break;case Bc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",A),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pa=new k;function ym(){jA.getLuminanceCoefficients(pa);let n=pa.x.toFixed(4),A=pa.y.toFixed(4),e=pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${A}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _m(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ls).join(`
`)}function wm(n){let A=[];for(let e in n){let t=n[e];t!==!1&&A.push("#define "+e+" "+t)}return A.join(`
`)}function Mm(n,A){let e={},t=n.getProgramParameter(A,n.ACTIVE_ATTRIBUTES);for(let i=0;i<t;i++){let s=n.getActiveAttrib(A,i),r=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:n.getAttribLocation(A,r),locationSize:a}}return e}function ls(n){return n!==""}function mh(n,A){let e=A.numSpotLightShadows+A.numSpotLightMaps-A.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,A.numDirLights).replace(/NUM_SPOT_LIGHTS/g,A.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,A.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,A.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,A.numPointLights).replace(/NUM_HEMI_LIGHTS/g,A.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,A.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,A.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,A.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,A.numPointLightShadows)}function gh(n,A){return n.replace(/NUM_CLIPPING_PLANES/g,A.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,A.numClippingPlanes-A.numClipIntersection)}var bm=/^[ \t]*#include +<([\w\d./]+)>/gm;function $o(n){return n.replace(bm,Sm)}var Em=new Map;function Sm(n,A){let e=zA[A];if(e===void 0){let t=Em.get(A);if(t!==void 0)e=zA[t],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',A,t);else throw new Error("Can not resolve #include <"+A+">")}return $o(e)}var Pm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vh(n){return n.replace(Pm,Tm)}function Tm(n,A,e,t){let i="";for(let s=parseInt(A);s<parseInt(e);s++)i+=t.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function xh(n){let A=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?A+=`
#define HIGH_PRECISION`:n.precision==="mediump"?A+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(A+=`
#define LOW_PRECISION`),A}function Cm(n){let A="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===wo?A="SHADOWMAP_TYPE_PCF":n.shadowMapType===wr?A="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===yt&&(A="SHADOWMAP_TYPE_VSM"),A}function Rm(n){let A="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Mn:case bn:A="ENVMAP_TYPE_CUBE";break;case ts:A="ENVMAP_TYPE_CUBE_UV";break}return A}function Bm(n){let A="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case bn:A="ENVMAP_MODE_REFRACTION";break}return A}function Im(n){let A="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Eo:A="ENVMAP_BLENDING_MULTIPLY";break;case Sc:A="ENVMAP_BLENDING_MIX";break;case Pc:A="ENVMAP_BLENDING_ADD";break}return A}function Dm(n){let A=n.envMapCubeUVHeight;if(A===null)return null;let e=Math.log2(A)-2,t=1/A;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:t,maxMip:e}}function km(n,A,e,t){let i=n.getContext(),s=e.defines,r=e.vertexShader,a=e.fragmentShader,o=Cm(e),l=Rm(e),c=Bm(e),h=Im(e),f=Dm(e),p=_m(e),m=wm(s),g=i.createProgram(),d,u,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ls).join(`
`),d.length>0&&(d+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ls).join(`
`),u.length>0&&(u+=`
`)):(d=[xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ls).join(`
`),u=[xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zt?"#define TONE_MAPPING":"",e.toneMapping!==zt?zA.tonemapping_pars_fragment:"",e.toneMapping!==zt?xm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zA.colorspace_pars_fragment,vm("linearToOutputTexel",e.outputColorSpace),ym(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ls).join(`
`)),r=$o(r),r=mh(r,e),r=gh(r,e),a=$o(a),a=mh(a,e),a=gh(a,e),r=vh(r),a=vh(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,d=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,u=["#define varying in",e.glslVersion===zo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let y=_+d+r,x=_+u+a,E=uh(i,i.VERTEX_SHADER,y),P=uh(i,i.FRAGMENT_SHADER,x);i.attachShader(g,E),i.attachShader(g,P),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function C(S){if(n.debug.checkShaderErrors){let B=i.getProgramInfoLog(g).trim(),I=i.getShaderInfoLog(E).trim(),z=i.getShaderInfoLog(P).trim(),V=!0,N=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,g,E,P);else{let K=ph(i,E,"vertex"),Q=ph(i,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+B+`
`+K+`
`+Q)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(I===""||z==="")&&(N=!1);N&&(S.diagnostics={runnable:V,programLog:B,vertexShader:{log:I,prefix:d},fragmentShader:{log:z,prefix:u}})}i.deleteShader(E),i.deleteShader(P),R=new fi(i,g),M=Mm(i,g)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(g,dm)),v},this.destroy=function(){t.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=pm++,this.cacheKey=A,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=P,this}var Fm=0,Al=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(A){let e=A.vertexShader,t=A.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(t),r=this._getShaderCacheForMaterial(A);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(A){let e=this.materialCache.get(A);for(let t of e)t.usedTimes--,t.usedTimes===0&&this.shaderCache.delete(t.code);return this.materialCache.delete(A),this}getVertexShaderID(A){return this._getShaderStage(A.vertexShader).id}getFragmentShaderID(A){return this._getShaderStage(A.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(A){let e=this.materialCache,t=e.get(A);return t===void 0&&(t=new Set,e.set(A,t)),t}_getShaderStage(A){let e=this.shaderCache,t=e.get(A);return t===void 0&&(t=new el(A),e.set(A,t)),t}},el=class{constructor(A){this.id=Fm++,this.code=A,this.usedTimes=0}};function Lm(n,A,e,t,i,s,r){let a=new Ni,o=new Al,l=new Set,c=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return l.add(M),M===0?"uv":`uv${M}`}function d(M,v,S,B,I){let z=B.fog,V=I.geometry,N=M.isMeshStandardMaterial?B.environment:null,K=(M.isMeshStandardMaterial?e:A).get(M.envMap||N),Q=K&&K.mapping===ts?K.image.height:null,eA=m[M.type];M.precision!==null&&(p=i.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let tA=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,nA=tA!==void 0?tA.length:0,CA=0;V.morphAttributes.position!==void 0&&(CA=1),V.morphAttributes.normal!==void 0&&(CA=2),V.morphAttributes.color!==void 0&&(CA=3);let HA,Y,J,sA;if(eA){let Ae=wt[eA];HA=Ae.vertexShader,Y=Ae.fragmentShader}else HA=M.vertexShader,Y=M.fragmentShader,o.update(M),J=o.getVertexShaderID(M),sA=o.getFragmentShaderID(M);let $=n.getRenderTarget(),yA=n.state.buffers.depth.getReversed(),bA=I.isInstancedMesh===!0,OA=I.isBatchedMesh===!0,ce=!!M.map,YA=!!M.matcap,ve=!!K,D=!!M.aoMap,At=!!M.lightMap,QA=!!M.bumpMap,VA=!!M.normalMap,MA=!!M.displacementMap,ae=!!M.emissiveMap,wA=!!M.metalnessMap,T=!!M.roughnessMap,w=M.anisotropy>0,O=M.clearcoat>0,q=M.dispersion>0,Z=M.iridescence>0,X=M.sheen>0,_A=M.transmission>0,cA=w&&!!M.anisotropyMap,dA=O&&!!M.clearcoatMap,XA=O&&!!M.clearcoatNormalMap,iA=O&&!!M.clearcoatRoughnessMap,mA=Z&&!!M.iridescenceMap,TA=Z&&!!M.iridescenceThicknessMap,BA=X&&!!M.sheenColorMap,gA=X&&!!M.sheenRoughnessMap,WA=!!M.specularMap,UA=!!M.specularColorMap,re=!!M.specularIntensityMap,F=_A&&!!M.transmissionMap,aA=_A&&!!M.thicknessMap,W=!!M.gradientMap,j=!!M.alphaMap,fA=M.alphaTest>0,hA=!!M.alphaHash,FA=!!M.extensions,de=zt;M.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(de=n.toneMapping);let Fe={shaderID:eA,shaderType:M.type,shaderName:M.name,vertexShader:HA,fragmentShader:Y,defines:M.defines,customVertexShaderID:J,customFragmentShaderID:sA,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:OA,batchingColor:OA&&I._colorsTexture!==null,instancing:bA,instancingColor:bA&&I.instanceColor!==null,instancingMorph:bA&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:gn,alphaToCoverage:!!M.alphaToCoverage,map:ce,matcap:YA,envMap:ve,envMapMode:ve&&K.mapping,envMapCubeUVHeight:Q,aoMap:D,lightMap:At,bumpMap:QA,normalMap:VA,displacementMap:f&&MA,emissiveMap:ae,normalMapObjectSpace:VA&&M.normalMapType===zc,normalMapTangentSpace:VA&&M.normalMapType===Lo,metalnessMap:wA,roughnessMap:T,anisotropy:w,anisotropyMap:cA,clearcoat:O,clearcoatMap:dA,clearcoatNormalMap:XA,clearcoatRoughnessMap:iA,dispersion:q,iridescence:Z,iridescenceMap:mA,iridescenceThicknessMap:TA,sheen:X,sheenColorMap:BA,sheenRoughnessMap:gA,specularMap:WA,specularColorMap:UA,specularIntensityMap:re,transmission:_A,transmissionMap:F,thicknessMap:aA,gradientMap:W,opaque:M.transparent===!1&&M.blending===dn&&M.alphaToCoverage===!1,alphaMap:j,alphaTest:fA,alphaHash:hA,combine:M.combine,mapUv:ce&&g(M.map.channel),aoMapUv:D&&g(M.aoMap.channel),lightMapUv:At&&g(M.lightMap.channel),bumpMapUv:QA&&g(M.bumpMap.channel),normalMapUv:VA&&g(M.normalMap.channel),displacementMapUv:MA&&g(M.displacementMap.channel),emissiveMapUv:ae&&g(M.emissiveMap.channel),metalnessMapUv:wA&&g(M.metalnessMap.channel),roughnessMapUv:T&&g(M.roughnessMap.channel),anisotropyMapUv:cA&&g(M.anisotropyMap.channel),clearcoatMapUv:dA&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:XA&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:iA&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:mA&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:TA&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:BA&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:gA&&g(M.sheenRoughnessMap.channel),specularMapUv:WA&&g(M.specularMap.channel),specularColorMapUv:UA&&g(M.specularColorMap.channel),specularIntensityMapUv:re&&g(M.specularIntensityMap.channel),transmissionMapUv:F&&g(M.transmissionMap.channel),thicknessMapUv:aA&&g(M.thicknessMap.channel),alphaMapUv:j&&g(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(VA||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!V.attributes.uv&&(ce||j),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:yA,skinning:I.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:nA,morphTextureStride:CA,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:de,decodeVideoTexture:ce&&M.map.isVideoTexture===!0&&jA.getTransfer(M.map.colorSpace)===ee,decodeVideoTextureEmissive:ae&&M.emissiveMap.isVideoTexture===!0&&jA.getTransfer(M.emissiveMap.colorSpace)===ee,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===fe,flipSided:M.side===Ie,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:FA&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(FA&&M.extensions.multiDraw===!0||OA)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function u(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let S in M.defines)v.push(S),v.push(M.defines[S]);return M.isRawShaderMaterial===!1&&(_(v,M),y(v,M),v.push(n.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function _(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function y(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){let v=m[M.type],S;if(v){let B=wt[v];S=Kc.clone(B.uniforms)}else S=M.uniforms;return S}function E(M,v){let S;for(let B=0,I=c.length;B<I;B++){let z=c[B];if(z.cacheKey===v){S=z,++S.usedTimes;break}}return S===void 0&&(S=new km(n,v,M,s),c.push(S)),S}function P(M){if(--M.usedTimes===0){let v=c.indexOf(M);c[v]=c[c.length-1],c.pop(),M.destroy()}}function C(M){o.remove(M)}function R(){o.dispose()}return{getParameters:d,getProgramCacheKey:u,getUniforms:x,acquireProgram:E,releaseProgram:P,releaseShaderCache:C,programs:c,dispose:R}}function Um(){let n=new WeakMap;function A(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{has:A,get:e,remove:t,update:i,dispose:s}}function zm(n,A){return n.groupOrder!==A.groupOrder?n.groupOrder-A.groupOrder:n.renderOrder!==A.renderOrder?n.renderOrder-A.renderOrder:n.material.id!==A.material.id?n.material.id-A.material.id:n.z!==A.z?n.z-A.z:n.id-A.id}function yh(n,A){return n.groupOrder!==A.groupOrder?n.groupOrder-A.groupOrder:n.renderOrder!==A.renderOrder?n.renderOrder-A.renderOrder:n.z!==A.z?A.z-n.z:n.id-A.id}function _h(){let n=[],A=0,e=[],t=[],i=[];function s(){A=0,e.length=0,t.length=0,i.length=0}function r(h,f,p,m,g,d){let u=n[A];return u===void 0?(u={id:h.id,object:h,geometry:f,material:p,groupOrder:m,renderOrder:h.renderOrder,z:g,group:d},n[A]=u):(u.id=h.id,u.object=h,u.geometry=f,u.material=p,u.groupOrder=m,u.renderOrder=h.renderOrder,u.z=g,u.group=d),A++,u}function a(h,f,p,m,g,d){let u=r(h,f,p,m,g,d);p.transmission>0?t.push(u):p.transparent===!0?i.push(u):e.push(u)}function o(h,f,p,m,g,d){let u=r(h,f,p,m,g,d);p.transmission>0?t.unshift(u):p.transparent===!0?i.unshift(u):e.unshift(u)}function l(h,f){e.length>1&&e.sort(h||zm),t.length>1&&t.sort(f||yh),i.length>1&&i.sort(f||yh)}function c(){for(let h=A,f=n.length;h<f;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:t,transparent:i,init:s,push:a,unshift:o,finish:c,sort:l}}function Nm(){let n=new WeakMap;function A(t,i){let s=n.get(t),r;return s===void 0?(r=new _h,n.set(t,[r])):i>=s.length?(r=new _h,s.push(r)):r=s[i],r}function e(){n=new WeakMap}return{get:A,dispose:e}}function Om(){let n={};return{get:function(A){if(n[A.id]!==void 0)return n[A.id];let e;switch(A.type){case"DirectionalLight":e={direction:new k,color:new pA};break;case"SpotLight":e={position:new k,direction:new k,color:new pA,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new pA,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new pA,groundColor:new pA};break;case"RectAreaLight":e={color:new pA,position:new k,halfWidth:new k,halfHeight:new k};break}return n[A.id]=e,e}}}function Hm(){let n={};return{get:function(A){if(n[A.id]!==void 0)return n[A.id];let e;switch(A.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new RA};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new RA};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new RA,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[A.id]=e,e}}}var Gm=0;function Qm(n,A){return(A.castShadow?2:0)-(n.castShadow?2:0)+(A.map?1:0)-(n.map?1:0)}function Vm(n){let A=new Om,e=Hm(),t={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)t.probe.push(new k);let i=new k,s=new LA,r=new LA;function a(l){let c=0,h=0,f=0;for(let M=0;M<9;M++)t.probe[M].set(0,0,0);let p=0,m=0,g=0,d=0,u=0,_=0,y=0,x=0,E=0,P=0,C=0;l.sort(Qm);for(let M=0,v=l.length;M<v;M++){let S=l[M],B=S.color,I=S.intensity,z=S.distance,V=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)c+=B.r*I,h+=B.g*I,f+=B.b*I;else if(S.isLightProbe){for(let N=0;N<9;N++)t.probe[N].addScaledVector(S.sh.coefficients[N],I);C++}else if(S.isDirectionalLight){let N=A.get(S);if(N.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let K=S.shadow,Q=e.get(S);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,t.directionalShadow[p]=Q,t.directionalShadowMap[p]=V,t.directionalShadowMatrix[p]=S.shadow.matrix,_++}t.directional[p]=N,p++}else if(S.isSpotLight){let N=A.get(S);N.position.setFromMatrixPosition(S.matrixWorld),N.color.copy(B).multiplyScalar(I),N.distance=z,N.coneCos=Math.cos(S.angle),N.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),N.decay=S.decay,t.spot[g]=N;let K=S.shadow;if(S.map&&(t.spotLightMap[E]=S.map,E++,K.updateMatrices(S),S.castShadow&&P++),t.spotLightMatrix[g]=K.matrix,S.castShadow){let Q=e.get(S);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,t.spotShadow[g]=Q,t.spotShadowMap[g]=V,x++}g++}else if(S.isRectAreaLight){let N=A.get(S);N.color.copy(B).multiplyScalar(I),N.halfWidth.set(S.width*.5,0,0),N.halfHeight.set(0,S.height*.5,0),t.rectArea[d]=N,d++}else if(S.isPointLight){let N=A.get(S);if(N.color.copy(S.color).multiplyScalar(S.intensity),N.distance=S.distance,N.decay=S.decay,S.castShadow){let K=S.shadow,Q=e.get(S);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,Q.shadowCameraNear=K.camera.near,Q.shadowCameraFar=K.camera.far,t.pointShadow[m]=Q,t.pointShadowMap[m]=V,t.pointShadowMatrix[m]=S.shadow.matrix,y++}t.point[m]=N,m++}else if(S.isHemisphereLight){let N=A.get(S);N.skyColor.copy(S.color).multiplyScalar(I),N.groundColor.copy(S.groundColor).multiplyScalar(I),t.hemi[u]=N,u++}}d>0&&(n.has("OES_texture_float_linear")===!0?(t.rectAreaLTC1=rA.LTC_FLOAT_1,t.rectAreaLTC2=rA.LTC_FLOAT_2):(t.rectAreaLTC1=rA.LTC_HALF_1,t.rectAreaLTC2=rA.LTC_HALF_2)),t.ambient[0]=c,t.ambient[1]=h,t.ambient[2]=f;let R=t.hash;(R.directionalLength!==p||R.pointLength!==m||R.spotLength!==g||R.rectAreaLength!==d||R.hemiLength!==u||R.numDirectionalShadows!==_||R.numPointShadows!==y||R.numSpotShadows!==x||R.numSpotMaps!==E||R.numLightProbes!==C)&&(t.directional.length=p,t.spot.length=g,t.rectArea.length=d,t.point.length=m,t.hemi.length=u,t.directionalShadow.length=_,t.directionalShadowMap.length=_,t.pointShadow.length=y,t.pointShadowMap.length=y,t.spotShadow.length=x,t.spotShadowMap.length=x,t.directionalShadowMatrix.length=_,t.pointShadowMatrix.length=y,t.spotLightMatrix.length=x+E-P,t.spotLightMap.length=E,t.numSpotLightShadowsWithMaps=P,t.numLightProbes=C,R.directionalLength=p,R.pointLength=m,R.spotLength=g,R.rectAreaLength=d,R.hemiLength=u,R.numDirectionalShadows=_,R.numPointShadows=y,R.numSpotShadows=x,R.numSpotMaps=E,R.numLightProbes=C,t.version=Gm++)}function o(l,c){let h=0,f=0,p=0,m=0,g=0,d=c.matrixWorldInverse;for(let u=0,_=l.length;u<_;u++){let y=l[u];if(y.isDirectionalLight){let x=t.directional[h];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(d),h++}else if(y.isSpotLight){let x=t.spot[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(d),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(d),p++}else if(y.isRectAreaLight){let x=t.rectArea[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(d),r.identity(),s.copy(y.matrixWorld),s.premultiply(d),r.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),m++}else if(y.isPointLight){let x=t.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(d),f++}else if(y.isHemisphereLight){let x=t.hemi[g];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(d),g++}}}return{setup:a,setupView:o,state:t}}function wh(n){let A=new Vm(n),e=[],t=[];function i(c){l.camera=c,e.length=0,t.length=0}function s(c){e.push(c)}function r(c){t.push(c)}function a(){A.setup(e)}function o(c){A.setupView(e,c)}let l={lightsArray:e,shadowsArray:t,camera:null,lights:A,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:o,pushLight:s,pushShadow:r}}function Wm(n){let A=new WeakMap;function e(i,s=0){let r=A.get(i),a;return r===void 0?(a=new wh(n),A.set(i,[a])):s>=r.length?(a=new wh(n),r.push(a)):a=r[s],a}function t(){A=new WeakMap}return{get:e,dispose:t}}var Ym=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xm=`uniform sampler2D shadow_pass;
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
}`;function qm(n,A,e){let t=new ri,i=new RA,s=new RA,r=new te,a=new lr({depthPacking:Uc}),o=new cr,l={},c=e.maxTextureSize,h={[Dt]:Ie,[Ie]:Dt,[fe]:fe},f=new Xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new RA},radius:{value:4}},vertexShader:Ym,fragmentShader:Xm}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new he;m.setAttribute("position",new ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new NA(m,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wo;let u=this.type;this.render=function(P,C,R){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||P.length===0)return;let M=n.getRenderTarget(),v=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Ut),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let I=u!==yt&&this.type===yt,z=u===yt&&this.type!==yt;for(let V=0,N=P.length;V<N;V++){let K=P[V],Q=K.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;i.copy(Q.mapSize);let eA=Q.getFrameExtents();if(i.multiply(eA),s.copy(Q.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(s.x=Math.floor(c/eA.x),i.x=s.x*eA.x,Q.mapSize.x=s.x),i.y>c&&(s.y=Math.floor(c/eA.y),i.y=s.y*eA.y,Q.mapSize.y=s.y)),Q.map===null||I===!0||z===!0){let nA=this.type!==yt?{minFilter:We,magFilter:We}:{};Q.map!==null&&Q.map.dispose(),Q.map=new gt(i.x,i.y,nA),Q.map.texture.name=K.name+".shadowMap",Q.camera.updateProjectionMatrix()}n.setRenderTarget(Q.map),n.clear();let tA=Q.getViewportCount();for(let nA=0;nA<tA;nA++){let CA=Q.getViewport(nA);r.set(s.x*CA.x,s.y*CA.y,s.x*CA.z,s.y*CA.w),B.viewport(r),Q.updateMatrices(K,nA),t=Q.getFrustum(),x(C,R,Q.camera,K,this.type)}Q.isPointLightShadow!==!0&&this.type===yt&&_(Q,R),Q.needsUpdate=!1}u=this.type,d.needsUpdate=!1,n.setRenderTarget(M,v,S)};function _(P,C){let R=A.update(g);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new gt(i.x,i.y)),f.uniforms.shadow_pass.value=P.map.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(C,null,R,f,g,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(C,null,R,p,g,null)}function y(P,C,R,M){let v=null,S=R.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(S!==void 0)v=S;else if(v=R.isPointLight===!0?o:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let B=v.uuid,I=C.uuid,z=l[B];z===void 0&&(z={},l[B]=z);let V=z[I];V===void 0&&(V=v.clone(),z[I]=V,C.addEventListener("dispose",E)),v=V}if(v.visible=C.visible,v.wireframe=C.wireframe,M===yt?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:h[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let B=n.properties.get(v);B.light=R}return v}function x(P,C,R,M,v){if(P.visible===!1)return;if(P.layers.test(C.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&v===yt)&&(!P.frustumCulled||t.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,P.matrixWorld);let I=A.update(P),z=P.material;if(Array.isArray(z)){let V=I.groups;for(let N=0,K=V.length;N<K;N++){let Q=V[N],eA=z[Q.materialIndex];if(eA&&eA.visible){let tA=y(P,eA,M,v);P.onBeforeShadow(n,P,C,R,I,tA,Q),n.renderBufferDirect(R,null,I,tA,P,Q),P.onAfterShadow(n,P,C,R,I,tA,Q)}}}else if(z.visible){let V=y(P,z,M,v);P.onBeforeShadow(n,P,C,R,I,V,null),n.renderBufferDirect(R,null,I,V,P,null),P.onAfterShadow(n,P,C,R,I,V,null)}}let B=P.children;for(let I=0,z=B.length;I<z;I++)x(B[I],C,R,M,v)}function E(P){P.target.removeEventListener("dispose",E);for(let R in l){let M=l[R],v=P.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var jm={[Mr]:br,[Er]:Tr,[Sr]:Cr,[pn]:Pr,[br]:Mr,[Tr]:Er,[Cr]:Sr,[Pr]:pn};function Jm(n,A){function e(){let F=!1,aA=new te,W=null,j=new te(0,0,0,0);return{setMask:function(fA){W!==fA&&!F&&(n.colorMask(fA,fA,fA,fA),W=fA)},setLocked:function(fA){F=fA},setClear:function(fA,hA,FA,de,Fe){Fe===!0&&(fA*=de,hA*=de,FA*=de),aA.set(fA,hA,FA,de),j.equals(aA)===!1&&(n.clearColor(fA,hA,FA,de),j.copy(aA))},reset:function(){F=!1,W=null,j.set(-1,0,0,0)}}}function t(){let F=!1,aA=!1,W=null,j=null,fA=null;return{setReversed:function(hA){if(aA!==hA){let FA=A.get("EXT_clip_control");aA?FA.clipControlEXT(FA.LOWER_LEFT_EXT,FA.ZERO_TO_ONE_EXT):FA.clipControlEXT(FA.LOWER_LEFT_EXT,FA.NEGATIVE_ONE_TO_ONE_EXT);let de=fA;fA=null,this.setClear(de)}aA=hA},getReversed:function(){return aA},setTest:function(hA){hA?$(n.DEPTH_TEST):yA(n.DEPTH_TEST)},setMask:function(hA){W!==hA&&!F&&(n.depthMask(hA),W=hA)},setFunc:function(hA){if(aA&&(hA=jm[hA]),j!==hA){switch(hA){case Mr:n.depthFunc(n.NEVER);break;case br:n.depthFunc(n.ALWAYS);break;case Er:n.depthFunc(n.LESS);break;case pn:n.depthFunc(n.LEQUAL);break;case Sr:n.depthFunc(n.EQUAL);break;case Pr:n.depthFunc(n.GEQUAL);break;case Tr:n.depthFunc(n.GREATER);break;case Cr:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}j=hA}},setLocked:function(hA){F=hA},setClear:function(hA){fA!==hA&&(aA&&(hA=1-hA),n.clearDepth(hA),fA=hA)},reset:function(){F=!1,W=null,j=null,fA=null,aA=!1}}}function i(){let F=!1,aA=null,W=null,j=null,fA=null,hA=null,FA=null,de=null,Fe=null;return{setTest:function(Ae){F||(Ae?$(n.STENCIL_TEST):yA(n.STENCIL_TEST))},setMask:function(Ae){aA!==Ae&&!F&&(n.stencilMask(Ae),aA=Ae)},setFunc:function(Ae,rt,bt){(W!==Ae||j!==rt||fA!==bt)&&(n.stencilFunc(Ae,rt,bt),W=Ae,j=rt,fA=bt)},setOp:function(Ae,rt,bt){(hA!==Ae||FA!==rt||de!==bt)&&(n.stencilOp(Ae,rt,bt),hA=Ae,FA=rt,de=bt)},setLocked:function(Ae){F=Ae},setClear:function(Ae){Fe!==Ae&&(n.clearStencil(Ae),Fe=Ae)},reset:function(){F=!1,aA=null,W=null,j=null,fA=null,hA=null,FA=null,de=null,Fe=null}}}let s=new e,r=new t,a=new i,o=new WeakMap,l=new WeakMap,c={},h={},f=new WeakMap,p=[],m=null,g=!1,d=null,u=null,_=null,y=null,x=null,E=null,P=null,C=new pA(0,0,0),R=0,M=!1,v=null,S=null,B=null,I=null,z=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,K=0,Q=n.getParameter(n.VERSION);Q.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(Q)[1]),N=K>=1):Q.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),N=K>=2);let eA=null,tA={},nA=n.getParameter(n.SCISSOR_BOX),CA=n.getParameter(n.VIEWPORT),HA=new te().fromArray(nA),Y=new te().fromArray(CA);function J(F,aA,W,j){let fA=new Uint8Array(4),hA=n.createTexture();n.bindTexture(F,hA),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let FA=0;FA<W;FA++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(aA,0,n.RGBA,1,1,j,0,n.RGBA,n.UNSIGNED_BYTE,fA):n.texImage2D(aA+FA,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fA);return hA}let sA={};sA[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),sA[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),sA[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),sA[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),$(n.DEPTH_TEST),r.setFunc(pn),QA(!1),VA(_o),$(n.CULL_FACE),D(Ut);function $(F){c[F]!==!0&&(n.enable(F),c[F]=!0)}function yA(F){c[F]!==!1&&(n.disable(F),c[F]=!1)}function bA(F,aA){return h[F]!==aA?(n.bindFramebuffer(F,aA),h[F]=aA,F===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=aA),F===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=aA),!0):!1}function OA(F,aA){let W=p,j=!1;if(F){W=f.get(aA),W===void 0&&(W=[],f.set(aA,W));let fA=F.textures;if(W.length!==fA.length||W[0]!==n.COLOR_ATTACHMENT0){for(let hA=0,FA=fA.length;hA<FA;hA++)W[hA]=n.COLOR_ATTACHMENT0+hA;W.length=fA.length,j=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,j=!0);j&&n.drawBuffers(W)}function ce(F){return m!==F?(n.useProgram(F),m=F,!0):!1}let YA={[qt]:n.FUNC_ADD,[lc]:n.FUNC_SUBTRACT,[cc]:n.FUNC_REVERSE_SUBTRACT};YA[hc]=n.MIN,YA[fc]=n.MAX;let ve={[uc]:n.ZERO,[dc]:n.ONE,[pc]:n.SRC_COLOR,[Zs]:n.SRC_ALPHA,[_c]:n.SRC_ALPHA_SATURATE,[xc]:n.DST_COLOR,[gc]:n.DST_ALPHA,[mc]:n.ONE_MINUS_SRC_COLOR,[$s]:n.ONE_MINUS_SRC_ALPHA,[yc]:n.ONE_MINUS_DST_COLOR,[vc]:n.ONE_MINUS_DST_ALPHA,[wc]:n.CONSTANT_COLOR,[Mc]:n.ONE_MINUS_CONSTANT_COLOR,[bc]:n.CONSTANT_ALPHA,[Ec]:n.ONE_MINUS_CONSTANT_ALPHA};function D(F,aA,W,j,fA,hA,FA,de,Fe,Ae){if(F===Ut){g===!0&&(yA(n.BLEND),g=!1);return}if(g===!1&&($(n.BLEND),g=!0),F!==oc){if(F!==d||Ae!==M){if((u!==qt||x!==qt)&&(n.blendEquation(n.FUNC_ADD),u=qt,x=qt),Ae)switch(F){case dn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case es:n.blendFunc(n.ONE,n.ONE);break;case Mo:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bo:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case dn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case es:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Mo:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bo:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}_=null,y=null,E=null,P=null,C.set(0,0,0),R=0,d=F,M=Ae}return}fA=fA||aA,hA=hA||W,FA=FA||j,(aA!==u||fA!==x)&&(n.blendEquationSeparate(YA[aA],YA[fA]),u=aA,x=fA),(W!==_||j!==y||hA!==E||FA!==P)&&(n.blendFuncSeparate(ve[W],ve[j],ve[hA],ve[FA]),_=W,y=j,E=hA,P=FA),(de.equals(C)===!1||Fe!==R)&&(n.blendColor(de.r,de.g,de.b,Fe),C.copy(de),R=Fe),d=F,M=!1}function At(F,aA){F.side===fe?yA(n.CULL_FACE):$(n.CULL_FACE);let W=F.side===Ie;aA&&(W=!W),QA(W),F.blending===dn&&F.transparent===!1?D(Ut):D(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),s.setMask(F.colorWrite);let j=F.stencilWrite;a.setTest(j),j&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ae(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):yA(n.SAMPLE_ALPHA_TO_COVERAGE)}function QA(F){v!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),v=F)}function VA(F){F!==rc?($(n.CULL_FACE),F!==S&&(F===_o?n.cullFace(n.BACK):F===ac?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):yA(n.CULL_FACE),S=F}function MA(F){F!==B&&(N&&n.lineWidth(F),B=F)}function ae(F,aA,W){F?($(n.POLYGON_OFFSET_FILL),(I!==aA||z!==W)&&(n.polygonOffset(aA,W),I=aA,z=W)):yA(n.POLYGON_OFFSET_FILL)}function wA(F){F?$(n.SCISSOR_TEST):yA(n.SCISSOR_TEST)}function T(F){F===void 0&&(F=n.TEXTURE0+V-1),eA!==F&&(n.activeTexture(F),eA=F)}function w(F,aA,W){W===void 0&&(eA===null?W=n.TEXTURE0+V-1:W=eA);let j=tA[W];j===void 0&&(j={type:void 0,texture:void 0},tA[W]=j),(j.type!==F||j.texture!==aA)&&(eA!==W&&(n.activeTexture(W),eA=W),n.bindTexture(F,aA||sA[F]),j.type=F,j.texture=aA)}function O(){let F=tA[eA];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _A(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function cA(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function dA(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function XA(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function iA(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mA(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function TA(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function BA(F){HA.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),HA.copy(F))}function gA(F){Y.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Y.copy(F))}function WA(F,aA){let W=l.get(aA);W===void 0&&(W=new WeakMap,l.set(aA,W));let j=W.get(F);j===void 0&&(j=n.getUniformBlockIndex(aA,F.name),W.set(F,j))}function UA(F,aA){let j=l.get(aA).get(F);o.get(aA)!==j&&(n.uniformBlockBinding(aA,j,F.__bindingPointIndex),o.set(aA,j))}function re(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},eA=null,tA={},h={},f=new WeakMap,p=[],m=null,g=!1,d=null,u=null,_=null,y=null,x=null,E=null,P=null,C=new pA(0,0,0),R=0,M=!1,v=null,S=null,B=null,I=null,z=null,HA.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:$,disable:yA,bindFramebuffer:bA,drawBuffers:OA,useProgram:ce,setBlending:D,setMaterial:At,setFlipSided:QA,setCullFace:VA,setLineWidth:MA,setPolygonOffset:ae,setScissorTest:wA,activeTexture:T,bindTexture:w,unbindTexture:O,compressedTexImage2D:q,compressedTexImage3D:Z,texImage2D:mA,texImage3D:TA,updateUBOMapping:WA,uniformBlockBinding:UA,texStorage2D:XA,texStorage3D:iA,texSubImage2D:X,texSubImage3D:_A,compressedTexSubImage2D:cA,compressedTexSubImage3D:dA,scissor:BA,viewport:gA,reset:re}}function Km(n,A,e,t,i,s,r){let a=A.has("WEBGL_multisampled_render_to_texture")?A.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new RA,c=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,w){return p?new OffscreenCanvas(T,w):Li("canvas")}function g(T,w,O){let q=1,Z=wA(T);if((Z.width>O||Z.height>O)&&(q=O/Math.max(Z.width,Z.height)),q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let X=Math.floor(q*Z.width),_A=Math.floor(q*Z.height);h===void 0&&(h=m(X,_A));let cA=w?m(X,_A):h;return cA.width=X,cA.height=_A,cA.getContext("2d").drawImage(T,0,0,X,_A),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+X+"x"+_A+")."),cA}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),T;return T}function d(T){return T.generateMipmaps}function u(T){n.generateMipmap(T)}function _(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(T,w,O,q,Z=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let X=w;if(w===n.RED&&(O===n.FLOAT&&(X=n.R32F),O===n.HALF_FLOAT&&(X=n.R16F),O===n.UNSIGNED_BYTE&&(X=n.R8)),w===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(X=n.R8UI),O===n.UNSIGNED_SHORT&&(X=n.R16UI),O===n.UNSIGNED_INT&&(X=n.R32UI),O===n.BYTE&&(X=n.R8I),O===n.SHORT&&(X=n.R16I),O===n.INT&&(X=n.R32I)),w===n.RG&&(O===n.FLOAT&&(X=n.RG32F),O===n.HALF_FLOAT&&(X=n.RG16F),O===n.UNSIGNED_BYTE&&(X=n.RG8)),w===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(X=n.RG8UI),O===n.UNSIGNED_SHORT&&(X=n.RG16UI),O===n.UNSIGNED_INT&&(X=n.RG32UI),O===n.BYTE&&(X=n.RG8I),O===n.SHORT&&(X=n.RG16I),O===n.INT&&(X=n.RG32I)),w===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(X=n.RGB8UI),O===n.UNSIGNED_SHORT&&(X=n.RGB16UI),O===n.UNSIGNED_INT&&(X=n.RGB32UI),O===n.BYTE&&(X=n.RGB8I),O===n.SHORT&&(X=n.RGB16I),O===n.INT&&(X=n.RGB32I)),w===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),O===n.UNSIGNED_INT&&(X=n.RGBA32UI),O===n.BYTE&&(X=n.RGBA8I),O===n.SHORT&&(X=n.RGBA16I),O===n.INT&&(X=n.RGBA32I)),w===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),w===n.RGBA){let _A=Z?ki:jA.getTransfer(q);O===n.FLOAT&&(X=n.RGBA32F),O===n.HALF_FLOAT&&(X=n.RGBA16F),O===n.UNSIGNED_BYTE&&(X=_A===ee?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&A.get("EXT_color_buffer_float"),X}function x(T,w){let O;return T?w===null||w===en||w===En?O=n.DEPTH24_STENCIL8:w===st?O=n.DEPTH32F_STENCIL8:w===oi&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===en||w===En?O=n.DEPTH_COMPONENT24:w===st?O=n.DEPTH_COMPONENT32F:w===oi&&(O=n.DEPTH_COMPONENT16),O}function E(T,w){return d(T)===!0||T.isFramebufferTexture&&T.minFilter!==We&&T.minFilter!==ht?Math.log2(Math.max(w.width,w.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?w.mipmaps.length:1}function P(T){let w=T.target;w.removeEventListener("dispose",P),R(w),w.isVideoTexture&&c.delete(w)}function C(T){let w=T.target;w.removeEventListener("dispose",C),v(w)}function R(T){let w=t.get(T);if(w.__webglInit===void 0)return;let O=T.source,q=f.get(O);if(q){let Z=q[w.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&M(T),Object.keys(q).length===0&&f.delete(O)}t.remove(T)}function M(T){let w=t.get(T);n.deleteTexture(w.__webglTexture);let O=T.source,q=f.get(O);delete q[w.__cacheKey],r.memory.textures--}function v(T){let w=t.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),t.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(w.__webglFramebuffer[q]))for(let Z=0;Z<w.__webglFramebuffer[q].length;Z++)n.deleteFramebuffer(w.__webglFramebuffer[q][Z]);else n.deleteFramebuffer(w.__webglFramebuffer[q]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[q])}else{if(Array.isArray(w.__webglFramebuffer))for(let q=0;q<w.__webglFramebuffer.length;q++)n.deleteFramebuffer(w.__webglFramebuffer[q]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let q=0;q<w.__webglColorRenderbuffer.length;q++)w.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[q]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let O=T.textures;for(let q=0,Z=O.length;q<Z;q++){let X=t.get(O[q]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),r.memory.textures--),t.remove(O[q])}t.remove(T)}let S=0;function B(){S=0}function I(){let T=S;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),S+=1,T}function z(T){let w=[];return w.push(T.wrapS),w.push(T.wrapT),w.push(T.wrapR||0),w.push(T.magFilter),w.push(T.minFilter),w.push(T.anisotropy),w.push(T.internalFormat),w.push(T.format),w.push(T.type),w.push(T.generateMipmaps),w.push(T.premultiplyAlpha),w.push(T.flipY),w.push(T.unpackAlignment),w.push(T.colorSpace),w.join()}function V(T,w){let O=t.get(T);if(T.isVideoTexture&&MA(T),T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){let q=T.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(O,T,w);return}}e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+w)}function N(T,w){let O=t.get(T);if(T.version>0&&O.__version!==T.version){Y(O,T,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+w)}function K(T,w){let O=t.get(T);if(T.version>0&&O.__version!==T.version){Y(O,T,w);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+w)}function Q(T,w){let O=t.get(T);if(T.version>0&&O.__version!==T.version){J(O,T,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+w)}let eA={[kt]:n.REPEAT,[Xt]:n.CLAMP_TO_EDGE,[Ar]:n.MIRRORED_REPEAT},tA={[We]:n.NEAREST,[Fc]:n.NEAREST_MIPMAP_NEAREST,[ns]:n.NEAREST_MIPMAP_LINEAR,[ht]:n.LINEAR,[Dr]:n.LINEAR_MIPMAP_NEAREST,[An]:n.LINEAR_MIPMAP_LINEAR},nA={[Nc]:n.NEVER,[Wc]:n.ALWAYS,[Oc]:n.LESS,[Uo]:n.LEQUAL,[Hc]:n.EQUAL,[Vc]:n.GEQUAL,[Gc]:n.GREATER,[Qc]:n.NOTEQUAL};function CA(T,w){if(w.type===st&&A.has("OES_texture_float_linear")===!1&&(w.magFilter===ht||w.magFilter===Dr||w.magFilter===ns||w.magFilter===An||w.minFilter===ht||w.minFilter===Dr||w.minFilter===ns||w.minFilter===An)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,eA[w.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,eA[w.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,eA[w.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,tA[w.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,tA[w.minFilter]),w.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,nA[w.compareFunction])),A.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===We||w.minFilter!==ns&&w.minFilter!==An||w.type===st&&A.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||t.get(w).__currentAnisotropy){let O=A.get("EXT_texture_filter_anisotropic");n.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),t.get(w).__currentAnisotropy=w.anisotropy}}}function HA(T,w){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,w.addEventListener("dispose",P));let q=w.source,Z=f.get(q);Z===void 0&&(Z={},f.set(q,Z));let X=z(w);if(X!==T.__cacheKey){Z[X]===void 0&&(Z[X]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,O=!0),Z[X].usedTimes++;let _A=Z[T.__cacheKey];_A!==void 0&&(Z[T.__cacheKey].usedTimes--,_A.usedTimes===0&&M(w)),T.__cacheKey=X,T.__webglTexture=Z[X].texture}return O}function Y(T,w,O){let q=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(q=n.TEXTURE_3D);let Z=HA(T,w),X=w.source;e.bindTexture(q,T.__webglTexture,n.TEXTURE0+O);let _A=t.get(X);if(X.version!==_A.__version||Z===!0){e.activeTexture(n.TEXTURE0+O);let cA=jA.getPrimaries(jA.workingColorSpace),dA=w.colorSpace===ut?null:jA.getPrimaries(w.colorSpace),XA=w.colorSpace===ut||cA===dA?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,XA);let iA=g(w.image,!1,i.maxTextureSize);iA=ae(w,iA);let mA=s.convert(w.format,w.colorSpace),TA=s.convert(w.type),BA=y(w.internalFormat,mA,TA,w.colorSpace,w.isVideoTexture);CA(q,w);let gA,WA=w.mipmaps,UA=w.isVideoTexture!==!0,re=_A.__version===void 0||Z===!0,F=X.dataReady,aA=E(w,iA);if(w.isDepthTexture)BA=x(w.format===mn,w.type),re&&(UA?e.texStorage2D(n.TEXTURE_2D,1,BA,iA.width,iA.height):e.texImage2D(n.TEXTURE_2D,0,BA,iA.width,iA.height,0,mA,TA,null));else if(w.isDataTexture)if(WA.length>0){UA&&re&&e.texStorage2D(n.TEXTURE_2D,aA,BA,WA[0].width,WA[0].height);for(let W=0,j=WA.length;W<j;W++)gA=WA[W],UA?F&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,gA.width,gA.height,mA,TA,gA.data):e.texImage2D(n.TEXTURE_2D,W,BA,gA.width,gA.height,0,mA,TA,gA.data);w.generateMipmaps=!1}else UA?(re&&e.texStorage2D(n.TEXTURE_2D,aA,BA,iA.width,iA.height),F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,iA.width,iA.height,mA,TA,iA.data)):e.texImage2D(n.TEXTURE_2D,0,BA,iA.width,iA.height,0,mA,TA,iA.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){UA&&re&&e.texStorage3D(n.TEXTURE_2D_ARRAY,aA,BA,WA[0].width,WA[0].height,iA.depth);for(let W=0,j=WA.length;W<j;W++)if(gA=WA[W],w.format!==$e)if(mA!==null)if(UA){if(F)if(w.layerUpdates.size>0){let fA=Qo(gA.width,gA.height,w.format,w.type);for(let hA of w.layerUpdates){let FA=gA.data.subarray(hA*fA/gA.data.BYTES_PER_ELEMENT,(hA+1)*fA/gA.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,hA,gA.width,gA.height,1,mA,FA)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,gA.width,gA.height,iA.depth,mA,gA.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,W,BA,gA.width,gA.height,iA.depth,0,gA.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else UA?F&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,gA.width,gA.height,iA.depth,mA,TA,gA.data):e.texImage3D(n.TEXTURE_2D_ARRAY,W,BA,gA.width,gA.height,iA.depth,0,mA,TA,gA.data)}else{UA&&re&&e.texStorage2D(n.TEXTURE_2D,aA,BA,WA[0].width,WA[0].height);for(let W=0,j=WA.length;W<j;W++)gA=WA[W],w.format!==$e?mA!==null?UA?F&&e.compressedTexSubImage2D(n.TEXTURE_2D,W,0,0,gA.width,gA.height,mA,gA.data):e.compressedTexImage2D(n.TEXTURE_2D,W,BA,gA.width,gA.height,0,gA.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):UA?F&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,gA.width,gA.height,mA,TA,gA.data):e.texImage2D(n.TEXTURE_2D,W,BA,gA.width,gA.height,0,mA,TA,gA.data)}else if(w.isDataArrayTexture)if(UA){if(re&&e.texStorage3D(n.TEXTURE_2D_ARRAY,aA,BA,iA.width,iA.height,iA.depth),F)if(w.layerUpdates.size>0){let W=Qo(iA.width,iA.height,w.format,w.type);for(let j of w.layerUpdates){let fA=iA.data.subarray(j*W/iA.data.BYTES_PER_ELEMENT,(j+1)*W/iA.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,iA.width,iA.height,1,mA,TA,fA)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,iA.width,iA.height,iA.depth,mA,TA,iA.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,BA,iA.width,iA.height,iA.depth,0,mA,TA,iA.data);else if(w.isData3DTexture)UA?(re&&e.texStorage3D(n.TEXTURE_3D,aA,BA,iA.width,iA.height,iA.depth),F&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,iA.width,iA.height,iA.depth,mA,TA,iA.data)):e.texImage3D(n.TEXTURE_3D,0,BA,iA.width,iA.height,iA.depth,0,mA,TA,iA.data);else if(w.isFramebufferTexture){if(re)if(UA)e.texStorage2D(n.TEXTURE_2D,aA,BA,iA.width,iA.height);else{let W=iA.width,j=iA.height;for(let fA=0;fA<aA;fA++)e.texImage2D(n.TEXTURE_2D,fA,BA,W,j,0,mA,TA,null),W>>=1,j>>=1}}else if(WA.length>0){if(UA&&re){let W=wA(WA[0]);e.texStorage2D(n.TEXTURE_2D,aA,BA,W.width,W.height)}for(let W=0,j=WA.length;W<j;W++)gA=WA[W],UA?F&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,mA,TA,gA):e.texImage2D(n.TEXTURE_2D,W,BA,mA,TA,gA);w.generateMipmaps=!1}else if(UA){if(re){let W=wA(iA);e.texStorage2D(n.TEXTURE_2D,aA,BA,W.width,W.height)}F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mA,TA,iA)}else e.texImage2D(n.TEXTURE_2D,0,BA,mA,TA,iA);d(w)&&u(q),_A.__version=X.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function J(T,w,O){if(w.image.length!==6)return;let q=HA(T,w),Z=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+O);let X=t.get(Z);if(Z.version!==X.__version||q===!0){e.activeTexture(n.TEXTURE0+O);let _A=jA.getPrimaries(jA.workingColorSpace),cA=w.colorSpace===ut?null:jA.getPrimaries(w.colorSpace),dA=w.colorSpace===ut||_A===cA?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,dA);let XA=w.isCompressedTexture||w.image[0].isCompressedTexture,iA=w.image[0]&&w.image[0].isDataTexture,mA=[];for(let j=0;j<6;j++)!XA&&!iA?mA[j]=g(w.image[j],!0,i.maxCubemapSize):mA[j]=iA?w.image[j].image:w.image[j],mA[j]=ae(w,mA[j]);let TA=mA[0],BA=s.convert(w.format,w.colorSpace),gA=s.convert(w.type),WA=y(w.internalFormat,BA,gA,w.colorSpace),UA=w.isVideoTexture!==!0,re=X.__version===void 0||q===!0,F=Z.dataReady,aA=E(w,TA);CA(n.TEXTURE_CUBE_MAP,w);let W;if(XA){UA&&re&&e.texStorage2D(n.TEXTURE_CUBE_MAP,aA,WA,TA.width,TA.height);for(let j=0;j<6;j++){W=mA[j].mipmaps;for(let fA=0;fA<W.length;fA++){let hA=W[fA];w.format!==$e?BA!==null?UA?F&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,fA,0,0,hA.width,hA.height,BA,hA.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,fA,WA,hA.width,hA.height,0,hA.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):UA?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,fA,0,0,hA.width,hA.height,BA,gA,hA.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,fA,WA,hA.width,hA.height,0,BA,gA,hA.data)}}}else{if(W=w.mipmaps,UA&&re){W.length>0&&aA++;let j=wA(mA[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,aA,WA,j.width,j.height)}for(let j=0;j<6;j++)if(iA){UA?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,mA[j].width,mA[j].height,BA,gA,mA[j].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,WA,mA[j].width,mA[j].height,0,BA,gA,mA[j].data);for(let fA=0;fA<W.length;fA++){let FA=W[fA].image[j].image;UA?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,fA+1,0,0,FA.width,FA.height,BA,gA,FA.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,fA+1,WA,FA.width,FA.height,0,BA,gA,FA.data)}}else{UA?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,BA,gA,mA[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,WA,BA,gA,mA[j]);for(let fA=0;fA<W.length;fA++){let hA=W[fA];UA?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,fA+1,0,0,BA,gA,hA.image[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,fA+1,WA,BA,gA,hA.image[j])}}}d(w)&&u(n.TEXTURE_CUBE_MAP),X.__version=Z.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function sA(T,w,O,q,Z,X){let _A=s.convert(O.format,O.colorSpace),cA=s.convert(O.type),dA=y(O.internalFormat,_A,cA,O.colorSpace),XA=t.get(w),iA=t.get(O);if(iA.__renderTarget=w,!XA.__hasExternalTextures){let mA=Math.max(1,w.width>>X),TA=Math.max(1,w.height>>X);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?e.texImage3D(Z,X,dA,mA,TA,w.depth,0,_A,cA,null):e.texImage2D(Z,X,dA,mA,TA,0,_A,cA,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),VA(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,Z,iA.__webglTexture,0,QA(w)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,Z,iA.__webglTexture,X),e.bindFramebuffer(n.FRAMEBUFFER,null)}function $(T,w,O){if(n.bindRenderbuffer(n.RENDERBUFFER,T),w.depthBuffer){let q=w.depthTexture,Z=q&&q.isDepthTexture?q.type:null,X=x(w.stencilBuffer,Z),_A=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,cA=QA(w);VA(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,cA,X,w.width,w.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,cA,X,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,X,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_A,n.RENDERBUFFER,T)}else{let q=w.textures;for(let Z=0;Z<q.length;Z++){let X=q[Z],_A=s.convert(X.format,X.colorSpace),cA=s.convert(X.type),dA=y(X.internalFormat,_A,cA,X.colorSpace),XA=QA(w);O&&VA(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,XA,dA,w.width,w.height):VA(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,XA,dA,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,dA,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function yA(T,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=t.get(w.depthTexture);q.__renderTarget=w,(!q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),V(w.depthTexture,0);let Z=q.__webglTexture,X=QA(w);if(w.depthTexture.format===un)VA(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0);else if(w.depthTexture.format===mn)VA(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function bA(T){let w=t.get(T),O=T.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==T.depthTexture){let q=T.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),q){let Z=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,q.removeEventListener("dispose",Z)};q.addEventListener("dispose",Z),w.__depthDisposeCallback=Z}w.__boundDepthTexture=q}if(T.depthTexture&&!w.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");yA(w.__webglFramebuffer,T)}else if(O){w.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[q]),w.__webglDepthbuffer[q]===void 0)w.__webglDepthbuffer[q]=n.createRenderbuffer(),$(w.__webglDepthbuffer[q],T,!1);else{let Z=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=w.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,X)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),$(w.__webglDepthbuffer,T,!1);else{let q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,Z)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function OA(T,w,O){let q=t.get(T);w!==void 0&&sA(q.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&bA(T)}function ce(T){let w=T.texture,O=t.get(T),q=t.get(w);T.addEventListener("dispose",C);let Z=T.textures,X=T.isWebGLCubeRenderTarget===!0,_A=Z.length>1;if(_A||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=w.version,r.memory.textures++),X){O.__webglFramebuffer=[];for(let cA=0;cA<6;cA++)if(w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer[cA]=[];for(let dA=0;dA<w.mipmaps.length;dA++)O.__webglFramebuffer[cA][dA]=n.createFramebuffer()}else O.__webglFramebuffer[cA]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer=[];for(let cA=0;cA<w.mipmaps.length;cA++)O.__webglFramebuffer[cA]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(_A)for(let cA=0,dA=Z.length;cA<dA;cA++){let XA=t.get(Z[cA]);XA.__webglTexture===void 0&&(XA.__webglTexture=n.createTexture(),r.memory.textures++)}if(T.samples>0&&VA(T)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let cA=0;cA<Z.length;cA++){let dA=Z[cA];O.__webglColorRenderbuffer[cA]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[cA]);let XA=s.convert(dA.format,dA.colorSpace),iA=s.convert(dA.type),mA=y(dA.internalFormat,XA,iA,dA.colorSpace,T.isXRRenderTarget===!0),TA=QA(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,TA,mA,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+cA,n.RENDERBUFFER,O.__webglColorRenderbuffer[cA])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),$(O.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),CA(n.TEXTURE_CUBE_MAP,w);for(let cA=0;cA<6;cA++)if(w.mipmaps&&w.mipmaps.length>0)for(let dA=0;dA<w.mipmaps.length;dA++)sA(O.__webglFramebuffer[cA][dA],T,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+cA,dA);else sA(O.__webglFramebuffer[cA],T,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+cA,0);d(w)&&u(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_A){for(let cA=0,dA=Z.length;cA<dA;cA++){let XA=Z[cA],iA=t.get(XA);e.bindTexture(n.TEXTURE_2D,iA.__webglTexture),CA(n.TEXTURE_2D,XA),sA(O.__webglFramebuffer,T,XA,n.COLOR_ATTACHMENT0+cA,n.TEXTURE_2D,0),d(XA)&&u(n.TEXTURE_2D)}e.unbindTexture()}else{let cA=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(cA=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(cA,q.__webglTexture),CA(cA,w),w.mipmaps&&w.mipmaps.length>0)for(let dA=0;dA<w.mipmaps.length;dA++)sA(O.__webglFramebuffer[dA],T,w,n.COLOR_ATTACHMENT0,cA,dA);else sA(O.__webglFramebuffer,T,w,n.COLOR_ATTACHMENT0,cA,0);d(w)&&u(cA),e.unbindTexture()}T.depthBuffer&&bA(T)}function YA(T){let w=T.textures;for(let O=0,q=w.length;O<q;O++){let Z=w[O];if(d(Z)){let X=_(T),_A=t.get(Z).__webglTexture;e.bindTexture(X,_A),u(X),e.unbindTexture()}}}let ve=[],D=[];function At(T){if(T.samples>0){if(VA(T)===!1){let w=T.textures,O=T.width,q=T.height,Z=n.COLOR_BUFFER_BIT,X=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_A=t.get(T),cA=w.length>1;if(cA)for(let dA=0;dA<w.length;dA++)e.bindFramebuffer(n.FRAMEBUFFER,_A.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dA,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,_A.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dA,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,_A.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_A.__webglFramebuffer);for(let dA=0;dA<w.length;dA++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),cA){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_A.__webglColorRenderbuffer[dA]);let XA=t.get(w[dA]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,XA,0)}n.blitFramebuffer(0,0,O,q,0,0,O,q,Z,n.NEAREST),o===!0&&(ve.length=0,D.length=0,ve.push(n.COLOR_ATTACHMENT0+dA),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ve.push(X),D.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ve))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),cA)for(let dA=0;dA<w.length;dA++){e.bindFramebuffer(n.FRAMEBUFFER,_A.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dA,n.RENDERBUFFER,_A.__webglColorRenderbuffer[dA]);let XA=t.get(w[dA]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,_A.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dA,n.TEXTURE_2D,XA,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_A.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&o){let w=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function QA(T){return Math.min(i.maxSamples,T.samples)}function VA(T){let w=t.get(T);return T.samples>0&&A.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function MA(T){let w=r.render.frame;c.get(T)!==w&&(c.set(T,w),T.update())}function ae(T,w){let O=T.colorSpace,q=T.format,Z=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==gn&&O!==ut&&(jA.getTransfer(O)===ee?(q!==$e||Z!==_t)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),w}function wA(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=B,this.setTexture2D=V,this.setTexture2DArray=N,this.setTexture3D=K,this.setTextureCube=Q,this.rebindTextures=OA,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=YA,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=bA,this.setupFrameBufferTexture=sA,this.useMultisampledRTT=VA}function Zm(n,A){function e(t,i=ut){let s,r=jA.getTransfer(i);if(t===_t)return n.UNSIGNED_BYTE;if(t===Fr)return n.UNSIGNED_SHORT_4_4_4_4;if(t===Lr)return n.UNSIGNED_SHORT_5_5_5_1;if(t===Co)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===Po)return n.BYTE;if(t===To)return n.SHORT;if(t===oi)return n.UNSIGNED_SHORT;if(t===kr)return n.INT;if(t===en)return n.UNSIGNED_INT;if(t===st)return n.FLOAT;if(t===li)return n.HALF_FLOAT;if(t===Ro)return n.ALPHA;if(t===Bo)return n.RGB;if(t===$e)return n.RGBA;if(t===Io)return n.LUMINANCE;if(t===Do)return n.LUMINANCE_ALPHA;if(t===un)return n.DEPTH_COMPONENT;if(t===mn)return n.DEPTH_STENCIL;if(t===Ur)return n.RED;if(t===zr)return n.RED_INTEGER;if(t===ko)return n.RG;if(t===Nr)return n.RG_INTEGER;if(t===Or)return n.RGBA_INTEGER;if(t===is||t===ss||t===rs||t===as)if(r===ee)if(s=A.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(t===is)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===ss)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===rs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===as)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=A.get("WEBGL_compressed_texture_s3tc"),s!==null){if(t===is)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===ss)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===rs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===as)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(t===Hr||t===Gr||t===Qr||t===Vr)if(s=A.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(t===Hr)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Gr)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Qr)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Vr)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(t===Wr||t===Yr||t===Xr)if(s=A.get("WEBGL_compressed_texture_etc"),s!==null){if(t===Wr||t===Yr)return r===ee?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(t===Xr)return r===ee?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(t===qr||t===jr||t===Jr||t===Kr||t===Zr||t===$r||t===Aa||t===ea||t===ta||t===na||t===ia||t===sa||t===ra||t===aa)if(s=A.get("WEBGL_compressed_texture_astc"),s!==null){if(t===qr)return r===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===jr)return r===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Jr)return r===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Kr)return r===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Zr)return r===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===$r)return r===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Aa)return r===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===ea)return r===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===ta)return r===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===na)return r===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===ia)return r===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===sa)return r===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===ra)return r===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===aa)return r===ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(t===os||t===oa||t===la)if(s=A.get("EXT_texture_compression_bptc"),s!==null){if(t===os)return r===ee?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===oa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===la)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(t===Fo||t===ca||t===ha||t===fa)if(s=A.get("EXT_texture_compression_rgtc"),s!==null){if(t===os)return s.COMPRESSED_RED_RGTC1_EXT;if(t===ca)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===ha)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===fa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return t===En?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}return{convert:e}}var $m={type:"move"},cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(A){return this._targetRay!==null&&this._targetRay.dispatchEvent(A),this._grip!==null&&this._grip.dispatchEvent(A),this._hand!==null&&this._hand.dispatchEvent(A),this}connect(A){if(A&&A.hand){let e=this._hand;if(e)for(let t of A.hand.values())this._getHandJoint(e,t)}return this.dispatchEvent({type:"connected",data:A}),this}disconnect(A){return this.dispatchEvent({type:"disconnected",data:A}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(A,e,t){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(A&&e.session.visibilityState!=="visible-blurred"){if(l&&A.hand){r=!0;for(let g of A.hand.values()){let d=e.getJointPose(g,t),u=this._getHandJoint(l,g);d!==null&&(u.matrix.fromArray(d.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=d.radius),u.visible=d!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=c.position.distanceTo(h.position),p=.02,m=.005;l.inputState.pinching&&f>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:A.handedness,target:this})):!l.inputState.pinching&&f<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:A.handedness,target:this}))}else o!==null&&A.gripSpace&&(s=e.getPose(A.gripSpace,t),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1));a!==null&&(i=e.getPose(A.targetRaySpace,t),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($m)))}return a!==null&&(a.visible=i!==null),o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(A,e){if(A.joints[e.jointName]===void 0){let t=new Me;t.matrixAutoUpdate=!1,t.visible=!1,A.joints[e.jointName]=t,A.add(t)}return A.joints[e.jointName]}},Ag=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eg=`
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

}`,tl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(A,e,t){if(this.texture===null){let i=new ke,s=A.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(A){if(this.texture!==null&&this.mesh===null){let e=A.cameras[0].viewport,t=new Xe({vertexShader:Ag,fragmentShader:eg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new NA(new ze(20,20),t)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nl=class extends Ft{constructor(A,e){super();let t=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,f=null,p=null,m=null,g=new tl,d=e.getContextAttributes(),u=null,_=null,y=[],x=[],E=new RA,P=null,C=new Be;C.viewport=new te;let R=new Be;R.viewport=new te;let M=[C,R],v=new yr,S=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=y[Y];return J===void 0&&(J=new cs,y[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=y[Y];return J===void 0&&(J=new cs,y[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=y[Y];return J===void 0&&(J=new cs,y[Y]=J),J.getHandSpace()};function I(Y){let J=x.indexOf(Y.inputSource);if(J===-1)return;let sA=y[J];sA!==void 0&&(sA.update(Y.inputSource,Y.frame,l||r),sA.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){i.removeEventListener("select",I),i.removeEventListener("selectstart",I),i.removeEventListener("selectend",I),i.removeEventListener("squeeze",I),i.removeEventListener("squeezestart",I),i.removeEventListener("squeezeend",I),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",V);for(let Y=0;Y<y.length;Y++){let J=x[Y];J!==null&&(x[Y]=null,y[Y].disconnect(J))}S=null,B=null,g.reset(),A.setRenderTarget(u),p=null,f=null,h=null,i=null,_=null,HA.stop(),t.isPresenting=!1,A.setPixelRatio(P),A.setSize(E.width,E.height,!1),t.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,t.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,t.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(u=A.getRenderTarget(),i.addEventListener("select",I),i.addEventListener("selectstart",I),i.addEventListener("selectend",I),i.addEventListener("squeeze",I),i.addEventListener("squeezestart",I),i.addEventListener("squeezeend",I),i.addEventListener("end",z),i.addEventListener("inputsourceschange",V),d.xrCompatible!==!0&&await e.makeXRCompatible(),P=A.getPixelRatio(),A.getSize(E),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let sA=null,$=null,yA=null;d.depth&&(yA=d.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,sA=d.stencil?mn:un,$=d.stencil?En:en);let bA={colorFormat:e.RGBA8,depthFormat:yA,scaleFactor:s};h=new XRWebGLBinding(i,e),f=h.createProjectionLayer(bA),i.updateRenderState({layers:[f]}),A.setPixelRatio(1),A.setSize(f.textureWidth,f.textureHeight,!1),_=new gt(f.textureWidth,f.textureHeight,{format:$e,type:_t,depthTexture:new Ji(f.textureWidth,f.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,sA),stencilBuffer:d.stencil,colorSpace:A.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{let sA={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,e,sA),i.updateRenderState({baseLayer:p}),A.setPixelRatio(1),A.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new gt(p.framebufferWidth,p.framebufferHeight,{format:$e,type:_t,colorSpace:A.outputColorSpace,stencilBuffer:d.stencil})}_.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),HA.setContext(i),HA.start(),t.isPresenting=!0,t.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(Y){for(let J=0;J<Y.removed.length;J++){let sA=Y.removed[J],$=x.indexOf(sA);$>=0&&(x[$]=null,y[$].disconnect(sA))}for(let J=0;J<Y.added.length;J++){let sA=Y.added[J],$=x.indexOf(sA);if($===-1){for(let bA=0;bA<y.length;bA++)if(bA>=x.length){x.push(sA),$=bA;break}else if(x[bA]===null){x[bA]=sA,$=bA;break}if($===-1)break}let yA=y[$];yA&&yA.connect(sA)}}let N=new k,K=new k;function Q(Y,J,sA){N.setFromMatrixPosition(J.matrixWorld),K.setFromMatrixPosition(sA.matrixWorld);let $=N.distanceTo(K),yA=J.projectionMatrix.elements,bA=sA.projectionMatrix.elements,OA=yA[14]/(yA[10]-1),ce=yA[14]/(yA[10]+1),YA=(yA[9]+1)/yA[5],ve=(yA[9]-1)/yA[5],D=(yA[8]-1)/yA[0],At=(bA[8]+1)/bA[0],QA=OA*D,VA=OA*At,MA=$/(-D+At),ae=MA*-D;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ae),Y.translateZ(MA),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),yA[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let wA=OA+MA,T=ce+MA,w=QA-ae,O=VA+($-ae),q=YA*ce/T*wA,Z=ve*ce/T*wA;Y.projectionMatrix.makePerspective(w,O,q,Z,wA,T),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function eA(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let J=Y.near,sA=Y.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(sA=g.depthFar)),v.near=R.near=C.near=J,v.far=R.far=C.far=sA,(S!==v.near||B!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),S=v.near,B=v.far),C.layers.mask=Y.layers.mask|2,R.layers.mask=Y.layers.mask|4,v.layers.mask=C.layers.mask|R.layers.mask;let $=Y.parent,yA=v.cameras;eA(v,$);for(let bA=0;bA<yA.length;bA++)eA(yA[bA],$);yA.length===2?Q(v,C,R):v.projectionMatrix.copy(C.projectionMatrix),tA(Y,v,$)};function tA(Y,J,sA){sA===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(sA.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=nr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&p===null))return o},this.setFoveation=function(Y){o=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(v)};let nA=null;function CA(Y,J){if(c=J.getViewerPose(l||r),m=J,c!==null){let sA=c.views;p!==null&&(A.setRenderTargetFramebuffer(_,p.framebuffer),A.setRenderTarget(_));let $=!1;sA.length!==v.cameras.length&&(v.cameras.length=0,$=!0);for(let bA=0;bA<sA.length;bA++){let OA=sA[bA],ce=null;if(p!==null)ce=p.getViewport(OA);else{let ve=h.getViewSubImage(f,OA);ce=ve.viewport,bA===0&&(A.setRenderTargetTextures(_,ve.colorTexture,f.ignoreDepthValues?void 0:ve.depthStencilTexture),A.setRenderTarget(_))}let YA=M[bA];YA===void 0&&(YA=new Be,YA.layers.enable(bA),YA.viewport=new te,M[bA]=YA),YA.matrix.fromArray(OA.transform.matrix),YA.matrix.decompose(YA.position,YA.quaternion,YA.scale),YA.projectionMatrix.fromArray(OA.projectionMatrix),YA.projectionMatrixInverse.copy(YA.projectionMatrix).invert(),YA.viewport.set(ce.x,ce.y,ce.width,ce.height),bA===0&&(v.matrix.copy(YA.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),$===!0&&v.cameras.push(YA)}let yA=i.enabledFeatures;if(yA&&yA.includes("depth-sensing")){let bA=h.getDepthInformation(sA[0]);bA&&bA.isValid&&bA.texture&&g.init(A,bA,i.renderState)}}for(let sA=0;sA<y.length;sA++){let $=x[sA],yA=y[sA];$!==null&&yA!==void 0&&yA.update($,J,l||r)}nA&&nA(Y,J),J.detectedPlanes&&t.dispatchEvent({type:"planesdetected",data:J}),m=null}let HA=new Mh;HA.setAnimationLoop(CA),this.setAnimationLoop=function(Y){nA=Y},this.dispose=function(){}}},Cn=new Ze,tg=new LA;function ng(n,A){function e(d,u){d.matrixAutoUpdate===!0&&d.updateMatrix(),u.value.copy(d.matrix)}function t(d,u){u.color.getRGB(d.fogColor.value,Oo(n)),u.isFog?(d.fogNear.value=u.near,d.fogFar.value=u.far):u.isFogExp2&&(d.fogDensity.value=u.density)}function i(d,u,_,y,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(d,u):u.isMeshToonMaterial?(s(d,u),h(d,u)):u.isMeshPhongMaterial?(s(d,u),c(d,u)):u.isMeshStandardMaterial?(s(d,u),f(d,u),u.isMeshPhysicalMaterial&&p(d,u,x)):u.isMeshMatcapMaterial?(s(d,u),m(d,u)):u.isMeshDepthMaterial?s(d,u):u.isMeshDistanceMaterial?(s(d,u),g(d,u)):u.isMeshNormalMaterial?s(d,u):u.isLineBasicMaterial?(r(d,u),u.isLineDashedMaterial&&a(d,u)):u.isPointsMaterial?o(d,u,_,y):u.isSpriteMaterial?l(d,u):u.isShadowMaterial?(d.color.value.copy(u.color),d.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(d,u){d.opacity.value=u.opacity,u.color&&d.diffuse.value.copy(u.color),u.emissive&&d.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(d.map.value=u.map,e(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.bumpMap&&(d.bumpMap.value=u.bumpMap,e(u.bumpMap,d.bumpMapTransform),d.bumpScale.value=u.bumpScale,u.side===Ie&&(d.bumpScale.value*=-1)),u.normalMap&&(d.normalMap.value=u.normalMap,e(u.normalMap,d.normalMapTransform),d.normalScale.value.copy(u.normalScale),u.side===Ie&&d.normalScale.value.negate()),u.displacementMap&&(d.displacementMap.value=u.displacementMap,e(u.displacementMap,d.displacementMapTransform),d.displacementScale.value=u.displacementScale,d.displacementBias.value=u.displacementBias),u.emissiveMap&&(d.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,d.emissiveMapTransform)),u.specularMap&&(d.specularMap.value=u.specularMap,e(u.specularMap,d.specularMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest);let _=A.get(u),y=_.envMap,x=_.envMapRotation;y&&(d.envMap.value=y,Cn.copy(x),Cn.x*=-1,Cn.y*=-1,Cn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Cn.y*=-1,Cn.z*=-1),d.envMapRotation.value.setFromMatrix4(tg.makeRotationFromEuler(Cn)),d.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=u.reflectivity,d.ior.value=u.ior,d.refractionRatio.value=u.refractionRatio),u.lightMap&&(d.lightMap.value=u.lightMap,d.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,d.lightMapTransform)),u.aoMap&&(d.aoMap.value=u.aoMap,d.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,d.aoMapTransform))}function r(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,u.map&&(d.map.value=u.map,e(u.map,d.mapTransform))}function a(d,u){d.dashSize.value=u.dashSize,d.totalSize.value=u.dashSize+u.gapSize,d.scale.value=u.scale}function o(d,u,_,y){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.size.value=u.size*_,d.scale.value=y*.5,u.map&&(d.map.value=u.map,e(u.map,d.uvTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function l(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.rotation.value=u.rotation,u.map&&(d.map.value=u.map,e(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function c(d,u){d.specular.value.copy(u.specular),d.shininess.value=Math.max(u.shininess,1e-4)}function h(d,u){u.gradientMap&&(d.gradientMap.value=u.gradientMap)}function f(d,u){d.metalness.value=u.metalness,u.metalnessMap&&(d.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,d.metalnessMapTransform)),d.roughness.value=u.roughness,u.roughnessMap&&(d.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,d.roughnessMapTransform)),u.envMap&&(d.envMapIntensity.value=u.envMapIntensity)}function p(d,u,_){d.ior.value=u.ior,u.sheen>0&&(d.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),d.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(d.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,d.sheenColorMapTransform)),u.sheenRoughnessMap&&(d.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,d.sheenRoughnessMapTransform))),u.clearcoat>0&&(d.clearcoat.value=u.clearcoat,d.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(d.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,d.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(d.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ie&&d.clearcoatNormalScale.value.negate())),u.dispersion>0&&(d.dispersion.value=u.dispersion),u.iridescence>0&&(d.iridescence.value=u.iridescence,d.iridescenceIOR.value=u.iridescenceIOR,d.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(d.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,d.iridescenceMapTransform)),u.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),u.transmission>0&&(d.transmission.value=u.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),u.transmissionMap&&(d.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,d.transmissionMapTransform)),d.thickness.value=u.thickness,u.thicknessMap&&(d.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=u.attenuationDistance,d.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(d.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(d.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=u.specularIntensity,d.specularColor.value.copy(u.specularColor),u.specularColorMap&&(d.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,d.specularColorMapTransform)),u.specularIntensityMap&&(d.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,d.specularIntensityMapTransform))}function m(d,u){u.matcap&&(d.matcap.value=u.matcap)}function g(d,u){let _=A.get(u).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:t,refreshMaterialUniforms:i}}function ig(n,A,e,t){let i={},s={},r=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function o(_,y){let x=y.program;t.uniformBlockBinding(_,x)}function l(_,y){let x=i[_.id];x===void 0&&(m(_),x=c(_),i[_.id]=x,_.addEventListener("dispose",d));let E=y.program;t.updateUBOMapping(_,E);let P=A.render.frame;s[_.id]!==P&&(f(_),s[_.id]=P)}function c(_){let y=h();_.__bindingPointIndex=y;let x=n.createBuffer(),E=_.__size,P=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,E,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function h(){for(let _=0;_<a;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=i[_.id],x=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let P=0,C=x.length;P<C;P++){let R=Array.isArray(x[P])?x[P]:[x[P]];for(let M=0,v=R.length;M<v;M++){let S=R[M];if(p(S,P,M,E)===!0){let B=S.__offset,I=Array.isArray(S.value)?S.value:[S.value],z=0;for(let V=0;V<I.length;V++){let N=I[V],K=g(N);typeof N=="number"||typeof N=="boolean"?(S.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,B+z,S.__data)):N.isMatrix3?(S.__data[0]=N.elements[0],S.__data[1]=N.elements[1],S.__data[2]=N.elements[2],S.__data[3]=0,S.__data[4]=N.elements[3],S.__data[5]=N.elements[4],S.__data[6]=N.elements[5],S.__data[7]=0,S.__data[8]=N.elements[6],S.__data[9]=N.elements[7],S.__data[10]=N.elements[8],S.__data[11]=0):(N.toArray(S.__data,z),z+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,S.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(_,y,x,E){let P=_.value,C=y+"_"+x;if(E[C]===void 0)return typeof P=="number"||typeof P=="boolean"?E[C]=P:E[C]=P.clone(),!0;{let R=E[C];if(typeof P=="number"||typeof P=="boolean"){if(R!==P)return E[C]=P,!0}else if(R.equals(P)===!1)return R.copy(P),!0}return!1}function m(_){let y=_.uniforms,x=0,E=16;for(let C=0,R=y.length;C<R;C++){let M=Array.isArray(y[C])?y[C]:[y[C]];for(let v=0,S=M.length;v<S;v++){let B=M[v],I=Array.isArray(B.value)?B.value:[B.value];for(let z=0,V=I.length;z<V;z++){let N=I[z],K=g(N),Q=x%E,eA=Q%K.boundary,tA=Q+eA;x+=eA,tA!==0&&E-tA<K.storage&&(x+=E-tA),B.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=K.storage}}}let P=x%E;return P>0&&(x+=E-P),_.__size=x,_.__cache={},this}function g(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function d(_){let y=_.target;y.removeEventListener("dispose",d);let x=r.indexOf(y.__bindingPointIndex);r.splice(x,1),n.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function u(){for(let _ in i)n.deleteBuffer(i[_]);r=[],i={},s={}}return{bind:o,update:l,dispose:u}}var ma=class{constructor(A={}){let{canvas:e=Yc(),context:t=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=A;this.isWebGLRenderer=!0;let p;if(t!==null){if(typeof WebGLRenderingContext<"u"&&t instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=t.getContextAttributes().alpha}else p=r;let m=new Uint32Array(4),g=new Int32Array(4),d=null,u=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=me,this.toneMapping=zt,this.toneMappingExposure=1;let x=this,E=!1,P=0,C=0,R=null,M=-1,v=null,S=new te,B=new te,I=null,z=new pA(0),V=0,N=e.width,K=e.height,Q=1,eA=null,tA=null,nA=new te(0,0,N,K),CA=new te(0,0,N,K),HA=!1,Y=new ri,J=!1,sA=!1;this.transmissionResolutionScale=1;let $=new LA,yA=new LA,bA=new k,OA=new te,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},YA=!1;function ve(){return R===null?Q:1}let D=t;function At(b,L){return e.getContext(b,L)}try{let b={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${_r}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",fA,!1),e.addEventListener("webglcontextcreationerror",hA,!1),D===null){let L="webgl2";if(D=At(L,b),D===null)throw At(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let QA,VA,MA,ae,wA,T,w,O,q,Z,X,_A,cA,dA,XA,iA,mA,TA,BA,gA,WA,UA,re,F;function aA(){QA=new _p(D),QA.init(),UA=new Zm(D,QA),VA=new pp(D,QA,A,UA),MA=new Jm(D,QA),VA.reverseDepthBuffer&&f&&MA.buffers.depth.setReversed(!0),ae=new bp(D),wA=new Um,T=new Km(D,QA,MA,wA,VA,UA,ae),w=new gp(x),O=new yp(x),q=new Bf(D),re=new up(D,q),Z=new wp(D,q,ae,re),X=new Sp(D,Z,q,ae),BA=new Ep(D,VA,T),iA=new mp(wA),_A=new Lm(x,w,O,QA,VA,re,iA),cA=new ng(x,wA),dA=new Nm,XA=new Wm(QA),TA=new fp(x,w,O,MA,X,p,o),mA=new qm(x,X,VA),F=new ig(D,ae,VA,MA),gA=new dp(D,QA,ae),WA=new Mp(D,QA,ae),ae.programs=_A.programs,x.capabilities=VA,x.extensions=QA,x.properties=wA,x.renderLists=dA,x.shadowMap=mA,x.state=MA,x.info=ae}aA();let W=new nl(x,D);this.xr=W,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let b=QA.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=QA.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(b){b!==void 0&&(Q=b,this.setSize(N,K,!1))},this.getSize=function(b){return b.set(N,K)},this.setSize=function(b,L,H=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=b,K=L,e.width=Math.floor(b*Q),e.height=Math.floor(L*Q),H===!0&&(e.style.width=b+"px",e.style.height=L+"px"),this.setViewport(0,0,b,L)},this.getDrawingBufferSize=function(b){return b.set(N*Q,K*Q).floor()},this.setDrawingBufferSize=function(b,L,H){N=b,K=L,Q=H,e.width=Math.floor(b*H),e.height=Math.floor(L*H),this.setViewport(0,0,b,L)},this.getCurrentViewport=function(b){return b.copy(S)},this.getViewport=function(b){return b.copy(nA)},this.setViewport=function(b,L,H,G){b.isVector4?nA.set(b.x,b.y,b.z,b.w):nA.set(b,L,H,G),MA.viewport(S.copy(nA).multiplyScalar(Q).round())},this.getScissor=function(b){return b.copy(CA)},this.setScissor=function(b,L,H,G){b.isVector4?CA.set(b.x,b.y,b.z,b.w):CA.set(b,L,H,G),MA.scissor(B.copy(CA).multiplyScalar(Q).round())},this.getScissorTest=function(){return HA},this.setScissorTest=function(b){MA.setScissorTest(HA=b)},this.setOpaqueSort=function(b){eA=b},this.setTransparentSort=function(b){tA=b},this.getClearColor=function(b){return b.copy(TA.getClearColor())},this.setClearColor=function(){TA.setClearColor.apply(TA,arguments)},this.getClearAlpha=function(){return TA.getClearAlpha()},this.setClearAlpha=function(){TA.setClearAlpha.apply(TA,arguments)},this.clear=function(b=!0,L=!0,H=!0){let G=0;if(b){let U=!1;if(R!==null){let AA=R.texture.format;U=AA===Or||AA===Nr||AA===zr}if(U){let AA=R.texture.type,oA=AA===_t||AA===en||AA===oi||AA===En||AA===Fr||AA===Lr,uA=TA.getClearColor(),vA=TA.getClearAlpha(),IA=uA.r,DA=uA.g,EA=uA.b;oA?(m[0]=IA,m[1]=DA,m[2]=EA,m[3]=vA,D.clearBufferuiv(D.COLOR,0,m)):(g[0]=IA,g[1]=DA,g[2]=EA,g[3]=vA,D.clearBufferiv(D.COLOR,0,g))}else G|=D.COLOR_BUFFER_BIT}L&&(G|=D.DEPTH_BUFFER_BIT),H&&(G|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",fA,!1),e.removeEventListener("webglcontextcreationerror",hA,!1),TA.dispose(),dA.dispose(),XA.dispose(),wA.dispose(),w.dispose(),O.dispose(),X.dispose(),re.dispose(),F.dispose(),_A.dispose(),W.dispose(),W.removeEventListener("sessionstart",wl),W.removeEventListener("sessionend",Ml),rn.stop()};function j(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function fA(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let b=ae.autoReset,L=mA.enabled,H=mA.autoUpdate,G=mA.needsUpdate,U=mA.type;aA(),ae.autoReset=b,mA.enabled=L,mA.autoUpdate=H,mA.needsUpdate=G,mA.type=U}function hA(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function FA(b){let L=b.target;L.removeEventListener("dispose",FA),de(L)}function de(b){Fe(b),wA.remove(b)}function Fe(b){let L=wA.get(b).programs;L!==void 0&&(L.forEach(function(H){_A.releaseProgram(H)}),b.isShaderMaterial&&_A.releaseShaderCache(b))}this.renderBufferDirect=function(b,L,H,G,U,AA){L===null&&(L=ce);let oA=U.isMesh&&U.matrixWorld.determinant()<0,uA=Yh(b,L,H,G,U);MA.setMaterial(G,oA);let vA=H.index,IA=1;if(G.wireframe===!0){if(vA=Z.getWireframeAttribute(H),vA===void 0)return;IA=2}let DA=H.drawRange,EA=H.attributes.position,qA=DA.start*IA,ZA=(DA.start+DA.count)*IA;AA!==null&&(qA=Math.max(qA,AA.start*IA),ZA=Math.min(ZA,(AA.start+AA.count)*IA)),vA!==null?(qA=Math.max(qA,0),ZA=Math.min(ZA,vA.count)):EA!=null&&(qA=Math.max(qA,0),ZA=Math.min(ZA,EA.count));let _e=ZA-qA;if(_e<0||_e===1/0)return;re.setup(U,G,uA,H,vA);let pe,JA=gA;if(vA!==null&&(pe=q.get(vA),JA=WA,JA.setIndex(pe)),U.isMesh)G.wireframe===!0?(MA.setLineWidth(G.wireframeLinewidth*ve()),JA.setMode(D.LINES)):JA.setMode(D.TRIANGLES);else if(U.isLine){let PA=G.linewidth;PA===void 0&&(PA=1),MA.setLineWidth(PA*ve()),U.isLineSegments?JA.setMode(D.LINES):U.isLineLoop?JA.setMode(D.LINE_LOOP):JA.setMode(D.LINE_STRIP)}else U.isPoints?JA.setMode(D.POINTS):U.isSprite&&JA.setMode(D.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)JA.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(QA.get("WEBGL_multi_draw"))JA.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let PA=U._multiDrawStarts,De=U._multiDrawCounts,$A=U._multiDrawCount,at=vA?q.get(vA).bytesPerElement:1,Un=wA.get(G).currentProgram.getUniforms();for(let qe=0;qe<$A;qe++)Un.setValue(D,"_gl_DrawID",qe),JA.render(PA[qe]/at,De[qe])}else if(U.isInstancedMesh)JA.renderInstances(qA,_e,U.count);else if(H.isInstancedBufferGeometry){let PA=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,De=Math.min(H.instanceCount,PA);JA.renderInstances(qA,_e,De)}else JA.render(qA,_e)};function Ae(b,L,H){b.transparent===!0&&b.side===fe&&b.forceSinglePass===!1?(b.side=Ie,b.needsUpdate=!0,Es(b,L,H),b.side=Dt,b.needsUpdate=!0,Es(b,L,H),b.side=fe):Es(b,L,H)}this.compile=function(b,L,H=null){H===null&&(H=b),u=XA.get(H),u.init(L),y.push(u),H.traverseVisible(function(U){U.isLight&&U.layers.test(L.layers)&&(u.pushLight(U),U.castShadow&&u.pushShadow(U))}),b!==H&&b.traverseVisible(function(U){U.isLight&&U.layers.test(L.layers)&&(u.pushLight(U),U.castShadow&&u.pushShadow(U))}),u.setupLights();let G=new Set;return b.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let AA=U.material;if(AA)if(Array.isArray(AA))for(let oA=0;oA<AA.length;oA++){let uA=AA[oA];Ae(uA,H,U),G.add(uA)}else Ae(AA,H,U),G.add(AA)}),y.pop(),u=null,G},this.compileAsync=function(b,L,H=null){let G=this.compile(b,L,H);return new Promise(U=>{function AA(){if(G.forEach(function(oA){wA.get(oA).currentProgram.isReady()&&G.delete(oA)}),G.size===0){U(b);return}setTimeout(AA,10)}QA.get("KHR_parallel_shader_compile")!==null?AA():setTimeout(AA,10)})};let rt=null;function bt(b){rt&&rt(b)}function wl(){rn.stop()}function Ml(){rn.start()}let rn=new Mh;rn.setAnimationLoop(bt),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(b){rt=b,W.setAnimationLoop(b),b===null?rn.stop():rn.start()},W.addEventListener("sessionstart",wl),W.addEventListener("sessionend",Ml),this.render=function(b,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(L),L=W.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,L,R),u=XA.get(b,y.length),u.init(L),y.push(u),yA.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),Y.setFromProjectionMatrix(yA),sA=this.localClippingEnabled,J=iA.init(this.clippingPlanes,sA),d=dA.get(b,_.length),d.init(),_.push(d),W.enabled===!0&&W.isPresenting===!0){let AA=x.xr.getDepthSensingMesh();AA!==null&&Ua(AA,L,-1/0,x.sortObjects)}Ua(b,L,0,x.sortObjects),d.finish(),x.sortObjects===!0&&d.sort(eA,tA),YA=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,YA&&TA.addToRenderList(d,b),this.info.render.frame++,J===!0&&iA.beginShadows();let H=u.state.shadowsArray;mA.render(H,b,L),J===!0&&iA.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=d.opaque,U=d.transmissive;if(u.setupLights(),L.isArrayCamera){let AA=L.cameras;if(U.length>0)for(let oA=0,uA=AA.length;oA<uA;oA++){let vA=AA[oA];El(G,U,b,vA)}YA&&TA.render(b);for(let oA=0,uA=AA.length;oA<uA;oA++){let vA=AA[oA];bl(d,b,vA,vA.viewport)}}else U.length>0&&El(G,U,b,L),YA&&TA.render(b),bl(d,b,L);R!==null&&C===0&&(T.updateMultisampleRenderTarget(R),T.updateRenderTargetMipmap(R)),b.isScene===!0&&b.onAfterRender(x,b,L),re.resetDefaultState(),M=-1,v=null,y.pop(),y.length>0?(u=y[y.length-1],J===!0&&iA.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,_.pop(),_.length>0?d=_[_.length-1]:d=null};function Ua(b,L,H,G){if(b.visible===!1)return;if(b.layers.test(L.layers)){if(b.isGroup)H=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(L);else if(b.isLight)u.pushLight(b),b.castShadow&&u.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Y.intersectsSprite(b)){G&&OA.setFromMatrixPosition(b.matrixWorld).applyMatrix4(yA);let oA=X.update(b),uA=b.material;uA.visible&&d.push(b,oA,uA,H,OA.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Y.intersectsObject(b))){let oA=X.update(b),uA=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),OA.copy(b.boundingSphere.center)):(oA.boundingSphere===null&&oA.computeBoundingSphere(),OA.copy(oA.boundingSphere.center)),OA.applyMatrix4(b.matrixWorld).applyMatrix4(yA)),Array.isArray(uA)){let vA=oA.groups;for(let IA=0,DA=vA.length;IA<DA;IA++){let EA=vA[IA],qA=uA[EA.materialIndex];qA&&qA.visible&&d.push(b,oA,qA,H,OA.z,EA)}}else uA.visible&&d.push(b,oA,uA,H,OA.z,null)}}let AA=b.children;for(let oA=0,uA=AA.length;oA<uA;oA++)Ua(AA[oA],L,H,G)}function bl(b,L,H,G){let U=b.opaque,AA=b.transmissive,oA=b.transparent;u.setupLightsView(H),J===!0&&iA.setGlobalState(x.clippingPlanes,H),G&&MA.viewport(S.copy(G)),U.length>0&&bs(U,L,H),AA.length>0&&bs(AA,L,H),oA.length>0&&bs(oA,L,H),MA.buffers.depth.setTest(!0),MA.buffers.depth.setMask(!0),MA.buffers.color.setMask(!0),MA.setPolygonOffset(!1)}function El(b,L,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[G.id]===void 0&&(u.state.transmissionRenderTarget[G.id]=new gt(1,1,{generateMipmaps:!0,type:QA.has("EXT_color_buffer_half_float")||QA.has("EXT_color_buffer_float")?li:_t,minFilter:An,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jA.workingColorSpace}));let AA=u.state.transmissionRenderTarget[G.id],oA=G.viewport||S;AA.setSize(oA.z*x.transmissionResolutionScale,oA.w*x.transmissionResolutionScale);let uA=x.getRenderTarget();x.setRenderTarget(AA),x.getClearColor(z),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),YA&&TA.render(H);let vA=x.toneMapping;x.toneMapping=zt;let IA=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),u.setupLightsView(G),J===!0&&iA.setGlobalState(x.clippingPlanes,G),bs(b,H,G),T.updateMultisampleRenderTarget(AA),T.updateRenderTargetMipmap(AA),QA.has("WEBGL_multisampled_render_to_texture")===!1){let DA=!1;for(let EA=0,qA=L.length;EA<qA;EA++){let ZA=L[EA],_e=ZA.object,pe=ZA.geometry,JA=ZA.material,PA=ZA.group;if(JA.side===fe&&_e.layers.test(G.layers)){let De=JA.side;JA.side=Ie,JA.needsUpdate=!0,Sl(_e,H,G,pe,JA,PA),JA.side=De,JA.needsUpdate=!0,DA=!0}}DA===!0&&(T.updateMultisampleRenderTarget(AA),T.updateRenderTargetMipmap(AA))}x.setRenderTarget(uA),x.setClearColor(z,V),IA!==void 0&&(G.viewport=IA),x.toneMapping=vA}function bs(b,L,H){let G=L.isScene===!0?L.overrideMaterial:null;for(let U=0,AA=b.length;U<AA;U++){let oA=b[U],uA=oA.object,vA=oA.geometry,IA=G===null?oA.material:G,DA=oA.group;uA.layers.test(H.layers)&&Sl(uA,L,H,vA,IA,DA)}}function Sl(b,L,H,G,U,AA){b.onBeforeRender(x,L,H,G,U,AA),b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),U.onBeforeRender(x,L,H,G,b,AA),U.transparent===!0&&U.side===fe&&U.forceSinglePass===!1?(U.side=Ie,U.needsUpdate=!0,x.renderBufferDirect(H,L,G,U,b,AA),U.side=Dt,U.needsUpdate=!0,x.renderBufferDirect(H,L,G,U,b,AA),U.side=fe):x.renderBufferDirect(H,L,G,U,b,AA),b.onAfterRender(x,L,H,G,U,AA)}function Es(b,L,H){L.isScene!==!0&&(L=ce);let G=wA.get(b),U=u.state.lights,AA=u.state.shadowsArray,oA=U.state.version,uA=_A.getParameters(b,U.state,AA,L,H),vA=_A.getProgramCacheKey(uA),IA=G.programs;G.environment=b.isMeshStandardMaterial?L.environment:null,G.fog=L.fog,G.envMap=(b.isMeshStandardMaterial?O:w).get(b.envMap||G.environment),G.envMapRotation=G.environment!==null&&b.envMap===null?L.environmentRotation:b.envMapRotation,IA===void 0&&(b.addEventListener("dispose",FA),IA=new Map,G.programs=IA);let DA=IA.get(vA);if(DA!==void 0){if(G.currentProgram===DA&&G.lightsStateVersion===oA)return Tl(b,uA),DA}else uA.uniforms=_A.getUniforms(b),b.onBeforeCompile(uA,x),DA=_A.acquireProgram(uA,vA),IA.set(vA,DA),G.uniforms=uA.uniforms;let EA=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(EA.clippingPlanes=iA.uniform),Tl(b,uA),G.needsLights=qh(b),G.lightsStateVersion=oA,G.needsLights&&(EA.ambientLightColor.value=U.state.ambient,EA.lightProbe.value=U.state.probe,EA.directionalLights.value=U.state.directional,EA.directionalLightShadows.value=U.state.directionalShadow,EA.spotLights.value=U.state.spot,EA.spotLightShadows.value=U.state.spotShadow,EA.rectAreaLights.value=U.state.rectArea,EA.ltc_1.value=U.state.rectAreaLTC1,EA.ltc_2.value=U.state.rectAreaLTC2,EA.pointLights.value=U.state.point,EA.pointLightShadows.value=U.state.pointShadow,EA.hemisphereLights.value=U.state.hemi,EA.directionalShadowMap.value=U.state.directionalShadowMap,EA.directionalShadowMatrix.value=U.state.directionalShadowMatrix,EA.spotShadowMap.value=U.state.spotShadowMap,EA.spotLightMatrix.value=U.state.spotLightMatrix,EA.spotLightMap.value=U.state.spotLightMap,EA.pointShadowMap.value=U.state.pointShadowMap,EA.pointShadowMatrix.value=U.state.pointShadowMatrix),G.currentProgram=DA,G.uniformsList=null,DA}function Pl(b){if(b.uniformsList===null){let L=b.currentProgram.getUniforms();b.uniformsList=fi.seqWithValue(L.seq,b.uniforms)}return b.uniformsList}function Tl(b,L){let H=wA.get(b);H.outputColorSpace=L.outputColorSpace,H.batching=L.batching,H.batchingColor=L.batchingColor,H.instancing=L.instancing,H.instancingColor=L.instancingColor,H.instancingMorph=L.instancingMorph,H.skinning=L.skinning,H.morphTargets=L.morphTargets,H.morphNormals=L.morphNormals,H.morphColors=L.morphColors,H.morphTargetsCount=L.morphTargetsCount,H.numClippingPlanes=L.numClippingPlanes,H.numIntersection=L.numClipIntersection,H.vertexAlphas=L.vertexAlphas,H.vertexTangents=L.vertexTangents,H.toneMapping=L.toneMapping}function Yh(b,L,H,G,U){L.isScene!==!0&&(L=ce),T.resetTextureUnits();let AA=L.fog,oA=G.isMeshStandardMaterial?L.environment:null,uA=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:gn,vA=(G.isMeshStandardMaterial?O:w).get(G.envMap||oA),IA=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,DA=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),EA=!!H.morphAttributes.position,qA=!!H.morphAttributes.normal,ZA=!!H.morphAttributes.color,_e=zt;G.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(_e=x.toneMapping);let pe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,JA=pe!==void 0?pe.length:0,PA=wA.get(G),De=u.state.lights;if(J===!0&&(sA===!0||b!==v)){let He=b===v&&G.id===M;iA.setState(G,b,He)}let $A=!1;G.version===PA.__version?(PA.needsLights&&PA.lightsStateVersion!==De.state.version||PA.outputColorSpace!==uA||U.isBatchedMesh&&PA.batching===!1||!U.isBatchedMesh&&PA.batching===!0||U.isBatchedMesh&&PA.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&PA.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&PA.instancing===!1||!U.isInstancedMesh&&PA.instancing===!0||U.isSkinnedMesh&&PA.skinning===!1||!U.isSkinnedMesh&&PA.skinning===!0||U.isInstancedMesh&&PA.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&PA.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&PA.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&PA.instancingMorph===!1&&U.morphTexture!==null||PA.envMap!==vA||G.fog===!0&&PA.fog!==AA||PA.numClippingPlanes!==void 0&&(PA.numClippingPlanes!==iA.numPlanes||PA.numIntersection!==iA.numIntersection)||PA.vertexAlphas!==IA||PA.vertexTangents!==DA||PA.morphTargets!==EA||PA.morphNormals!==qA||PA.morphColors!==ZA||PA.toneMapping!==_e||PA.morphTargetsCount!==JA)&&($A=!0):($A=!0,PA.__version=G.version);let at=PA.currentProgram;$A===!0&&(at=Es(G,L,U));let Un=!1,qe=!1,Mi=!1,le=at.getUniforms(),et=PA.uniforms;if(MA.useProgram(at.program)&&(Un=!0,qe=!0,Mi=!0),G.id!==M&&(M=G.id,qe=!0),Un||v!==b){MA.buffers.depth.getReversed()?($.copy(b.projectionMatrix),qc($),jc($),le.setValue(D,"projectionMatrix",$)):le.setValue(D,"projectionMatrix",b.projectionMatrix),le.setValue(D,"viewMatrix",b.matrixWorldInverse);let Ve=le.map.cameraPosition;Ve!==void 0&&Ve.setValue(D,bA.setFromMatrixPosition(b.matrixWorld)),VA.logarithmicDepthBuffer&&le.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&le.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),v!==b&&(v=b,qe=!0,Mi=!0)}if(U.isSkinnedMesh){le.setOptional(D,U,"bindMatrix"),le.setOptional(D,U,"bindMatrixInverse");let He=U.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),le.setValue(D,"boneTexture",He.boneTexture,T))}U.isBatchedMesh&&(le.setOptional(D,U,"batchingTexture"),le.setValue(D,"batchingTexture",U._matricesTexture,T),le.setOptional(D,U,"batchingIdTexture"),le.setValue(D,"batchingIdTexture",U._indirectTexture,T),le.setOptional(D,U,"batchingColorTexture"),U._colorsTexture!==null&&le.setValue(D,"batchingColorTexture",U._colorsTexture,T));let tt=H.morphAttributes;if((tt.position!==void 0||tt.normal!==void 0||tt.color!==void 0)&&BA.update(U,H,at),(qe||PA.receiveShadow!==U.receiveShadow)&&(PA.receiveShadow=U.receiveShadow,le.setValue(D,"receiveShadow",U.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(et.envMap.value=vA,et.flipEnvMap.value=vA.isCubeTexture&&vA.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&L.environment!==null&&(et.envMapIntensity.value=L.environmentIntensity),qe&&(le.setValue(D,"toneMappingExposure",x.toneMappingExposure),PA.needsLights&&Xh(et,Mi),AA&&G.fog===!0&&cA.refreshFogUniforms(et,AA),cA.refreshMaterialUniforms(et,G,Q,K,u.state.transmissionRenderTarget[b.id]),fi.upload(D,Pl(PA),et,T)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(fi.upload(D,Pl(PA),et,T),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&le.setValue(D,"center",U.center),le.setValue(D,"modelViewMatrix",U.modelViewMatrix),le.setValue(D,"normalMatrix",U.normalMatrix),le.setValue(D,"modelMatrix",U.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let He=G.uniformsGroups;for(let Ve=0,za=He.length;Ve<za;Ve++){let an=He[Ve];F.update(an,at),F.bind(an,at)}}return at}function Xh(b,L){b.ambientLightColor.needsUpdate=L,b.lightProbe.needsUpdate=L,b.directionalLights.needsUpdate=L,b.directionalLightShadows.needsUpdate=L,b.pointLights.needsUpdate=L,b.pointLightShadows.needsUpdate=L,b.spotLights.needsUpdate=L,b.spotLightShadows.needsUpdate=L,b.rectAreaLights.needsUpdate=L,b.hemisphereLights.needsUpdate=L}function qh(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(b,L,H){wA.get(b.texture).__webglTexture=L,wA.get(b.depthTexture).__webglTexture=H;let G=wA.get(b);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||QA.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,L){let H=wA.get(b);H.__webglFramebuffer=L,H.__useDefaultFramebuffer=L===void 0};let jh=D.createFramebuffer();this.setRenderTarget=function(b,L=0,H=0){R=b,P=L,C=H;let G=!0,U=null,AA=!1,oA=!1;if(b){let vA=wA.get(b);if(vA.__useDefaultFramebuffer!==void 0)MA.bindFramebuffer(D.FRAMEBUFFER,null),G=!1;else if(vA.__webglFramebuffer===void 0)T.setupRenderTarget(b);else if(vA.__hasExternalTextures)T.rebindTextures(b,wA.get(b.texture).__webglTexture,wA.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let EA=b.depthTexture;if(vA.__boundDepthTexture!==EA){if(EA!==null&&wA.has(EA)&&(b.width!==EA.image.width||b.height!==EA.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(b)}}let IA=b.texture;(IA.isData3DTexture||IA.isDataArrayTexture||IA.isCompressedArrayTexture)&&(oA=!0);let DA=wA.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(DA[L])?U=DA[L][H]:U=DA[L],AA=!0):b.samples>0&&T.useMultisampledRTT(b)===!1?U=wA.get(b).__webglMultisampledFramebuffer:Array.isArray(DA)?U=DA[H]:U=DA,S.copy(b.viewport),B.copy(b.scissor),I=b.scissorTest}else S.copy(nA).multiplyScalar(Q).floor(),B.copy(CA).multiplyScalar(Q).floor(),I=HA;if(H!==0&&(U=jh),MA.bindFramebuffer(D.FRAMEBUFFER,U)&&G&&MA.drawBuffers(b,U),MA.viewport(S),MA.scissor(B),MA.setScissorTest(I),AA){let vA=wA.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+L,vA.__webglTexture,H)}else if(oA){let vA=wA.get(b.texture),IA=L;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,vA.__webglTexture,H,IA)}else if(b!==null&&H!==0){let vA=wA.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,vA.__webglTexture,H)}M=-1},this.readRenderTargetPixels=function(b,L,H,G,U,AA,oA){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let uA=wA.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&oA!==void 0&&(uA=uA[oA]),uA){MA.bindFramebuffer(D.FRAMEBUFFER,uA);try{let vA=b.texture,IA=vA.format,DA=vA.type;if(!VA.textureFormatReadable(IA)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!VA.textureTypeReadable(DA)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=b.width-G&&H>=0&&H<=b.height-U&&D.readPixels(L,H,G,U,UA.convert(IA),UA.convert(DA),AA)}finally{let vA=R!==null?wA.get(R).__webglFramebuffer:null;MA.bindFramebuffer(D.FRAMEBUFFER,vA)}}},this.readRenderTargetPixelsAsync=async function(b,L,H,G,U,AA,oA){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let uA=wA.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&oA!==void 0&&(uA=uA[oA]),uA){let vA=b.texture,IA=vA.format,DA=vA.type;if(!VA.textureFormatReadable(IA))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!VA.textureTypeReadable(DA))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=b.width-G&&H>=0&&H<=b.height-U){MA.bindFramebuffer(D.FRAMEBUFFER,uA);let EA=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,EA),D.bufferData(D.PIXEL_PACK_BUFFER,AA.byteLength,D.STREAM_READ),D.readPixels(L,H,G,U,UA.convert(IA),UA.convert(DA),0);let qA=R!==null?wA.get(R).__webglFramebuffer:null;MA.bindFramebuffer(D.FRAMEBUFFER,qA);let ZA=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Xc(D,ZA,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,EA),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,AA),D.deleteBuffer(EA),D.deleteSync(ZA),AA}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,L=null,H=0){b.isTexture!==!0&&(Sn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,b=arguments[1]);let G=Math.pow(2,-H),U=Math.floor(b.image.width*G),AA=Math.floor(b.image.height*G),oA=L!==null?L.x:0,uA=L!==null?L.y:0;T.setTexture2D(b,0),D.copyTexSubImage2D(D.TEXTURE_2D,H,0,0,oA,uA,U,AA),MA.unbindTexture()};let Jh=D.createFramebuffer(),Kh=D.createFramebuffer();this.copyTextureToTexture=function(b,L,H=null,G=null,U=0,AA=null){b.isTexture!==!0&&(Sn("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,b=arguments[1],L=arguments[2],AA=arguments[3]||0,H=null),AA===null&&(U!==0?(Sn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),AA=U,U=0):AA=0);let oA,uA,vA,IA,DA,EA,qA,ZA,_e,pe=b.isCompressedTexture?b.mipmaps[AA]:b.image;if(H!==null)oA=H.max.x-H.min.x,uA=H.max.y-H.min.y,vA=H.isBox3?H.max.z-H.min.z:1,IA=H.min.x,DA=H.min.y,EA=H.isBox3?H.min.z:0;else{let tt=Math.pow(2,-U);oA=Math.floor(pe.width*tt),uA=Math.floor(pe.height*tt),b.isDataArrayTexture?vA=pe.depth:b.isData3DTexture?vA=Math.floor(pe.depth*tt):vA=1,IA=0,DA=0,EA=0}G!==null?(qA=G.x,ZA=G.y,_e=G.z):(qA=0,ZA=0,_e=0);let JA=UA.convert(L.format),PA=UA.convert(L.type),De;L.isData3DTexture?(T.setTexture3D(L,0),De=D.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(T.setTexture2DArray(L,0),De=D.TEXTURE_2D_ARRAY):(T.setTexture2D(L,0),De=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,L.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,L.unpackAlignment);let $A=D.getParameter(D.UNPACK_ROW_LENGTH),at=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Un=D.getParameter(D.UNPACK_SKIP_PIXELS),qe=D.getParameter(D.UNPACK_SKIP_ROWS),Mi=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,pe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,pe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,IA),D.pixelStorei(D.UNPACK_SKIP_ROWS,DA),D.pixelStorei(D.UNPACK_SKIP_IMAGES,EA);let le=b.isDataArrayTexture||b.isData3DTexture,et=L.isDataArrayTexture||L.isData3DTexture;if(b.isDepthTexture){let tt=wA.get(b),He=wA.get(L),Ve=wA.get(tt.__renderTarget),za=wA.get(He.__renderTarget);MA.bindFramebuffer(D.READ_FRAMEBUFFER,Ve.__webglFramebuffer),MA.bindFramebuffer(D.DRAW_FRAMEBUFFER,za.__webglFramebuffer);for(let an=0;an<vA;an++)le&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,wA.get(b).__webglTexture,U,EA+an),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,wA.get(L).__webglTexture,AA,_e+an)),D.blitFramebuffer(IA,DA,oA,uA,qA,ZA,oA,uA,D.DEPTH_BUFFER_BIT,D.NEAREST);MA.bindFramebuffer(D.READ_FRAMEBUFFER,null),MA.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(U!==0||b.isRenderTargetTexture||wA.has(b)){let tt=wA.get(b),He=wA.get(L);MA.bindFramebuffer(D.READ_FRAMEBUFFER,Jh),MA.bindFramebuffer(D.DRAW_FRAMEBUFFER,Kh);for(let Ve=0;Ve<vA;Ve++)le?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,tt.__webglTexture,U,EA+Ve):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,tt.__webglTexture,U),et?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,He.__webglTexture,AA,_e+Ve):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,He.__webglTexture,AA),U!==0?D.blitFramebuffer(IA,DA,oA,uA,qA,ZA,oA,uA,D.COLOR_BUFFER_BIT,D.NEAREST):et?D.copyTexSubImage3D(De,AA,qA,ZA,_e+Ve,IA,DA,oA,uA):D.copyTexSubImage2D(De,AA,qA,ZA,IA,DA,oA,uA);MA.bindFramebuffer(D.READ_FRAMEBUFFER,null),MA.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else et?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(De,AA,qA,ZA,_e,oA,uA,vA,JA,PA,pe.data):L.isCompressedArrayTexture?D.compressedTexSubImage3D(De,AA,qA,ZA,_e,oA,uA,vA,JA,pe.data):D.texSubImage3D(De,AA,qA,ZA,_e,oA,uA,vA,JA,PA,pe):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,AA,qA,ZA,oA,uA,JA,PA,pe.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,AA,qA,ZA,pe.width,pe.height,JA,pe.data):D.texSubImage2D(D.TEXTURE_2D,AA,qA,ZA,oA,uA,JA,PA,pe);D.pixelStorei(D.UNPACK_ROW_LENGTH,$A),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,at),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Un),D.pixelStorei(D.UNPACK_SKIP_ROWS,qe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Mi),AA===0&&L.generateMipmaps&&D.generateMipmap(De),MA.unbindTexture()},this.copyTextureToTexture3D=function(b,L,H=null,G=null,U=0){return b.isTexture!==!0&&(Sn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,b=arguments[2],L=arguments[3],U=arguments[4]||0),Sn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,L,H,G,U)},this.initRenderTarget=function(b){wA.get(b).__webglFramebuffer===void 0&&T.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?T.setTextureCube(b,0):b.isData3DTexture?T.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?T.setTexture2DArray(b,0):T.setTexture2D(b,0),MA.unbindTexture()},this.resetState=function(){P=0,C=0,R=null,MA.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(A){this._outputColorSpace=A;let e=this.getContext();e.drawingBufferColorspace=jA._getDrawingBufferColorSpace(A),e.unpackColorSpace=jA._getUnpackColorSpace()}};function Th(n){let A=atob(n),e=new Uint8Array(A.length);for(let t=0;t<A.length;t++)e[t]=A.charCodeAt(t);return e}async function sg(n,A){let e=new Blob([Th(n)],{type:"image/webp"}),t;try{t=await createImageBitmap(e,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{t=await new Promise((s,r)=>{let a=new Image;a.onload=()=>s(a),a.onerror=r,a.src="data:image/webp;base64,"+n})}let i=new ke(t);return i.flipY=!(typeof ImageBitmap<"u"&&t instanceof ImageBitmap),i.colorSpace=A?me:ut,i.anisotropy=4,i.needsUpdate=!0,i}async function Ch(n){let A=new Blob([Th(n.bin)]).stream().pipeThrough(new DecompressionStream("deflate-raw")),e=await new Response(A).arrayBuffer(),t=n.model,i=(a,[o,l])=>new a(e,o,l),s={};for(let[a,o]of Object.entries(t.meshes)){let l=i(Uint16Array,o.position),c=new Float32Array(l.length);for(let m=0;m<l.length;m++)c[m]=o.lo[m%3]+l[m]/65535*(o.hi[m%3]-o.lo[m%3]);let h=i(Uint16Array,o.uv),f=i(Uint16Array,o.weld),p=s[a]={count:o.count,position:c,weld:f,welds:f.reduce((m,g)=>Math.max(m,g),0)+1,lods:o.lods,ranges:o.ranges,morphs:{},index:new ie(i(Uint16Array,o.index),1),uv:new ie(h,2,!0),skinIndex:new ie(i(Uint8Array,o.joints),4),skinWeight:new ie(i(Uint8Array,o.weights),4,!0)};for(let m of["limb","part"])o[m]&&(p[m]=new ie(Float32Array.from(i(Uint8Array,o[m]),g=>g/50-1),1));for(let[m,g]of Object.entries(o.morphs))p.morphs[m]={scale:g.scale,index:i(Uint16Array,g.index),delta:i(Int8Array,g.delta)}}let r={};return await Promise.all(Object.entries(n.textures).map(async([a,o])=>{r[a]=await sg(o,a.startsWith("skin"))})),{meshes:s,textures:r,trims:t.trims,bones:t.bones,parents:t.parents,joints:t.joints.map(a=>new k(...a)),tips:Object.fromEntries(Object.entries(t.tips).map(([a,o])=>[a,new k(...o)]))}}var lA={pelvis:0,spine1:1,spine2:2,spine3:3,neck:4,head:5,clavL:6,armL:7,foreL:8,handL:9,clavR:10,armR:11,foreR:12,handR:13,thighL:14,calfL:15,footL:16,toeL:17,thighR:18,calfR:19,footR:20,toeR:21},rg=new k(0,-1,0),al=`
float mshash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float msnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mshash(i),mshash(i+vec2(1,0)),f.x),mix(mshash(i+vec2(0,1)),mshash(i+vec2(1,1)),f.x),f.y);}
`;function Rh(n){let A=n.joints,e=n.bones.map(()=>new Ye),t=(i,s)=>e[i].setFromUnitVectors(s.clone().sub(A[i]).normalize(),rg);return t(lA.armL,A[lA.foreL]),t(lA.foreL,A[lA.handL]),t(lA.handL,n.tips.hand_l),t(lA.armR,A[lA.foreR]),t(lA.foreR,A[lA.handR]),t(lA.handR,n.tips.hand_r),t(lA.thighL,A[lA.calfL]),t(lA.calfL,A[lA.footL]),t(lA.thighR,A[lA.calfR]),t(lA.calfR,A[lA.footR]),e}function ag(n,A,e){let t=n.position.slice();for(let[f,p]of Object.entries(A)){let m=n.morphs[f];if(!m||!p)continue;let g=m.scale*p;for(let d=0,u=m.index.length;d<u;d++){let _=m.index[d]*3;t[_]+=m.delta[d*3]*g,t[_+1]+=m.delta[d*3+1]*g,t[_+2]+=m.delta[d*3+2]*g}}e?.(t);let i=new Float32Array(n.welds*3),s=n.index.array,r=n.weld,[a,o]=n.lods[0];for(let f=a;f<a+o;f+=3){let p=s[f]*3,m=s[f+1]*3,g=s[f+2]*3,d=t[m]-t[p],u=t[m+1]-t[p+1],_=t[m+2]-t[p+2],y=t[g]-t[p],x=t[g+1]-t[p+1],E=t[g+2]-t[p+2],P=u*E-_*x,C=_*y-d*E,R=d*x-u*y;for(let M of[r[s[f]],r[s[f+1]],r[s[f+2]]])i[M*3]+=P,i[M*3+1]+=C,i[M*3+2]+=R}let l=new Int8Array(n.count*4);for(let f=0;f<n.count;f++){let p=r[f]*3,m=127/(Math.hypot(i[p],i[p+1],i[p+2])||1);l[f*4]=i[p]*m,l[f*4+1]=i[p+1]*m,l[f*4+2]=i[p+2]*m}let c=new he;c.setAttribute("position",new ie(t,3));let h=new ni(l,4);return c.setAttribute("normal",new vn(h,3,0,!0)),c.setAttribute("uv",n.uv),c.setAttribute("skinIndex",n.skinIndex),c.setAttribute("skinWeight",n.skinWeight),n.limb&&c.setAttribute("limb",n.limb),n.part&&c.setAttribute("part",n.part),c.setIndex(n.index),c.boundingSphere=new Ke(new k(0,1,0),2.2),c}function og(n,A,e){let t=new ye({map:n.textures[A.dark?"skin_dark":"skin_light"],roughness:.58,metalness:0}),i=t.userData.uniforms={uMasks:{value:n.textures.masks},uTint:{value:new pA(...A.tint)},uHair:{value:new pA(A.hairColor)},uBuzz:{value:A.buzz},uBeard:{value:A.beard},uEye:{value:A.eye},uSleeve:{value:e.sleeve?1:0},uSleeveColor:{value:new pA(e.main)},uGlove:{value:e.gloves?1:0},uGloveColor:{value:new pA(e.gloves||"#fff")}};return t.onBeforeCompile=s=>{Object.assign(s.uniforms,i),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float limb;varying float vLimb;uniform float uEye,uSleeve,uGlove;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vLimb=limb;if(limb<-.5)vMapUv.x+=uEye*.12;`).replace("#include <begin_vertex>",`#include <begin_vertex>
if(limb>.01)transformed+=normal*(uSleeve*.016*(1.-smoothstep(1.98,2.06,limb))+uGlove*.013*smoothstep(1.92,2.,limb));`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying float vLimb;uniform sampler2D uMasks;uniform vec3 uTint,uHair,uSleeveColor,uGloveColor;uniform float uBuzz,uBeard,uSleeve,uGlove;float msGloss=0.;`+al).replace("#include <map_fragment>",`#include <map_fragment>
        if(vLimb<-.5){msGloss=1.;diffuseColor.rgb*=.62;}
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
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>"ms-skin",t}function lg(n,A,e){let t=new ye({map:e.texture,normalMap:n.textures.kit_normal,normalScale:new RA(.95,.95),roughness:.82,metalness:0,side:fe}),i=t.userData.uniforms={uDecal:{value:e.decal},uBoot:{value:new pA(A.boots)},uAo:{value:n.textures.kit_ao}};return t.onBeforeCompile=s=>{Object.assign(s.uniforms,i),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float part;varying float vPart;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vPart=part;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying float vPart;uniform sampler2D uDecal,uAo;uniform vec3 uBoot;`+al+`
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
        }`.replace("BACK_RECT",sl.back.join()).replace("FRONT_RECT",sl.front.join()).replace("SHORT_RECT",sl.short.join())).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
if(vPart>2.5)roughnessFactor=.35;`).replace("#include <normal_fragment_maps>",`if(vPart<1.5){
#include <normal_fragment_maps>
}`)},t.customProgramCacheKey=()=>"ms-kit",t}var sl={back:[.464,.672,.609,.869],front:[.152,.742,.208,.808],short:[.118,.315,.168,.375]};function cg(n,A){let e=new ye({map:n.textures["hair_"+A.hair],alphaTest:A.hair==="afro01"&&A.volume<.5?.02:.36,side:fe,roughness:.62,metalness:0}),t=e.userData.uniforms={uHair:{value:new pA(A.hairColor)},uCurl:{value:A.hair==="afro01"?1:0}};return e.onBeforeCompile=i=>{Object.assign(i.uniforms,t),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uHair;uniform float uCurl;`+al).replace("#include <map_fragment>",`#include <map_fragment>
if(uCurl<.5)diffuseColor.a*=.35+.65*smoothstep(.25,.95,texture2D(map,vMapUv,3.5).a+(msnoise(vMapUv*vec2(420.,420.))-.5)*.9);
float hl=diffuseColor.r;diffuseColor.rgb=uHair*mix(.25+1.7*hl*hl,.35+.95*msnoise(vMapUv*190.)*msnoise(vMapUv*83.+7.)*2.,uCurl);`)},e.customProgramCacheKey=()=>"ms-hair",e}var rl=new Ye,va=new Ze,xa=new k,pi=class{constructor(A,e,t,i){this.assets=A,this.align=e,this.look=t,this.group=new Me,this.inverse=e.map(a=>a.clone().invert()),this.bones=A.bones.map(()=>new si),this.root=new Me,this.group.add(this.root),A.parents.forEach((a,o)=>{let l=A.joints[o];a<0?(this.root.add(this.bones[o]),this.bones[o].position.copy(l)):(this.bones[a].add(this.bones[o]),this.bones[o].position.copy(l).sub(A.joints[a]))});let s=A.joints.map(a=>new LA().makeTranslation(-a.x,-a.y,-a.z));this.skeleton=new Xi(this.bones,s),this.height=A.tips.head.y,this.scale=t.height/this.height,this.meshes=[];let r=(a,o,l)=>{let c=A.meshes[a],h=new Wi(ag(c,t.morphs,l),o);return h.bind(this.skeleton,new LA),h.frustumCulled=!1,h.castShadow=!0,h.receiveShadow=!0,h.userData.lods=c.lods,h.onBeforeShadow=()=>{let f=c.lods[2];h.geometry.setDrawRange(f[0],f[1])},h.onAfterShadow=()=>this.range(h),this.root.add(h),this.meshes.push(h),h};if(this.skin=r("skin",og(A,t,i)),this.kit=r("kit",lg(A,t,i)),t.hair){let a=A.joints[lA.head],o=t.volume??1,l=A.meshes["hair_"+t.hair],c=a.y+.105,h=a.z+.004,f=r("hair_"+t.hair,cg(A,t),o===1?null:p=>{for(let m=0;m<p.length;m+=3){let g=p[m],d=p[m+1]-c,u=p[m+2]-h,_=Math.hypot(g/.076,d/(d>0?.059:.15),u/.099);if(_>1){let y=(1+(_-1)*o)/_;p[m]=g*y,p[m+1]=c+d*y,p[m+2]=h+u*y}}});f.renderOrder=1}this.setLod(0)}range(A){let e=A.userData.lods[this.lod];A.geometry.setDrawRange(e[0],e[1])}setLod(A){if(A!==this.lod){this.lod=A;for(let e of this.meshes)this.range(e)}}apply(A){for(let i=0;i<22;i++){va.set(A[i*3],A[i*3+1],A[i*3+2],"YXZ"),rl.setFromEuler(va);let s=this.bones[i].quaternion,r=this.assets.parents[i];r>=0?s.copy(this.inverse[r]).multiply(rl).multiply(this.align[i]):s.copy(rl).multiply(this.align[i])}let e=this.scale,t=this.assets.joints[0].y;va.set(A[69],A[70],A[71],"YXZ"),this.root.quaternion.setFromEuler(va),this.root.scale.setScalar(e),xa.set(0,t,0).applyQuaternion(this.root.quaternion),this.root.position.set((A[66]-xa.x)*e,(A[67]+t-xa.y)*e,(A[68]-xa.z)*e)}dispose(){for(let A of this.meshes)A.geometry.dispose(),A.material.dispose();this.skeleton.dispose()}};var Bh={walk:{n:32,data:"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",stride:1.636,speed:1.48,cycles:6},jog:{n:32,data:"AAAAAAAAvQIc/5L+sP/2/vb/Of5v/+oAmfpSAA0AgAWhAO//AAAAAAAAzgFA/AkBwuEAAAAAAAAAAAAAAAAAAAAAlQmKAqYAQuIAAAAAAAAAAAAAMANu/ef8YAoAAAAARgTP/sL6AgAAAAAAcPYQADoAyAYAAAAAAf/r/3gFof0AAAAAAACRAAAAmwEt/wIBAAAAAAAA8QIo/6n+0P8J//L/Ov55/9gAtvpJAA0AOwWIAM7/AAAAAAAA9QE9/NwAX+IAAAAAAAAAAAAAAAAAAAAAHgmoArMAJuIAAAAAAAAAAAAArwLT/RD9rwwAAAAABgSd/r76HgAAAAAA2va5/24ACgcAAAAAHP8mAHYFLP4AAAAAAABSAAAAbAEg/w8BAAAAAAAANANA/9T+7v8p//b/Lv6K/8EAvvpGAAoALAV7ALP/AAAAAAAANQJB/LgACOMAAAAAAAAAAAAAAAAAAAAAgwjMAqMANuIAAAAAAAAAAAAADwJ6/mP9ag8AAAAAkwOo/rn6fAAAAAAAPfeG/7AAZwgAAAAAa/7sAHwFl/8AAAAAAAAeAAAAGgH2/v4AAAAAAAAAkANo/zv/BgBV/w0AD/6g/5sAtPpCAAYAOQVuAJn/AAAAAAAAggJS/IAAt+MAAAAAAAAAAAAAAAAAAAAAtwf8AosAUuIAAAAAAAAAAAAAFgFH/yb+cxIAAAAArQID/676swAAAAAAqPd0/ywBXAoAAAAAsvzfAI8FwwAAAAAAAAAFAAAAxwDR/q4AAAAAAAAA5gOc/9//HQCF/zoA8f24/2oAmfo9AAcAOAVeAHP/AAAAAAAA0QJ//CoAeeQAAAAAAAAAAAAAAAAAAAAAjgZGA14Af+IAAAAAAAAAAAAAif/8/2H/bhUAAAAAsgFo/6P6owAAAAAANfhx//IBJQwAAAAAnPqX/6cF7wAAAAAAAAAAAAAAnQDQ/h4AAAAAAAAAFATL/3oALACu/20A5P3M/0QAbvo4ABAAJwVRAEn/AAAAAAAAOQPE/M7/L+UAAAAAAAAAAAAAAAAAAAAAFAWjAwUAwuIAAAAAAAAAAAAAZf1gAJ0A/hcAAAAA4wCU/5v6ngAAAAAA8/hw/7ICMg0AAAAA+PgZ/rwFlQAAAAAAAAABAAAApgD1/o7/AAAAAAAAHATt/8YALgDR/4oA3/3d/zIARfoxABkAFQVDADP/AAAAAAAA2QPu/Ir/gOUAAAAAAAAAAAAAAAAAAAAAnAPpA53/4+IAAAAAAAAAAAAA7Pp8AFMB3hkAAAAAEACt/5L6wQAAAAAA7Pl5/wgDdg0AAAAA+/dL/coFYwAAAAAAAAADAAAAzQAr/0X/AAAAAAAAFgQRANQAIQD+/4gA1v31/x4AOfofABgABgUiAEL/AAAAAAAAqgTO/Gj/ROUAAAAAAAAAAAAAAAAAAAAAewL9A2P/neIAAAAAAAAAAAAAjviGAHwBxhoAAAAAJf/w/4n6vwAAAAAAJfug//gCKQ0AAAAAiPcM/dIFFgAAAAAAAAAAAAAA/ABZ/0D/AAAAAAAAAgRIAPAADQBBAHQA0P0bAOv/QfoAAAsAAAXm/2n/AAAAAAAAiQV1/Gf/veQAAAAAAAAAAAAAAAAAAAAAwQHkA2D//OEAAAAAAAAAAAAAp/aSAGoBhBoAAAAAWf4yAID6cgAAAAAAl/zw/94CfgwAAAAAvvcV/dAFF/8AAAAAAAADAAAAJQF5/z//AAAAAAAA2AOHADMB+P+KAF4A1v1GAKD/Q/rd//7/EgWj/43/AAAAAAAAXQYs/Hv/R+QAAAAAAAAAAAAAAAAAAAAAUAG7A2P/VeEAAAAAAAAAAAAAWfWJAEgBKxkAAAAAvf0wAHr6FAAAAAAAJ/5JAOgCiAsAAAAA7viX/cAFp/0AAAAAAAAYAAAARAGe/yf/AAAAAAAApAOwAGoB5v+4AEcA5f1iAGD/QfrG//n/NQV1/6D/AAAAAAAALAco/If/+uMAAAAAAAAAAAAAAAAAAAAAFQGZA0//6uAAAAAAAAAAAAAAnfRhAPQA/xYAAAAAL/0MAHT6v/8AAAAAtv94ANwCUgoAAAAARvul/qIFt/wAAAAAAAAtAAAAVQHg/xz/AAAAAAAAbwO2AGYB1f/CACgA8/1rAEH/VPq5//v/VwVf/6z/AAAAAAAA+Qdb/Hz/v+MAAAAAAAAAAAAAAAAAAAAAEAGHAzP/w+AAAAAAAAAAAAAAZfQrAGkAKxQAAAAA2fzv/3D6Uf8AAAAAMgGGAJYC8QgAAAAAlv66/3sF3vwAAAAAAAAkAAAAXgFHAEL/AAAAAAAALAOxAEgBwf/CAAkABf5sADP/d/qt//v/egVN/7z/AAAAAAAAswim/HP/ieMAAAAAAAAAAAAAAAAAAAAANgGBAxX/yuAAAAAAAAAAAAAAmPTs/+z/xhAAAAAAGv2b/3P62f4AAAAAfgLHAFkCqAcAAAAAEwJWAFQF4v0AAAAAAAAWAAAAaQG0AHf/AAAAAAAA2AK5AEYBqv/SAPj/Hf51ACH/iPqh//j/rwU4/87/AAAAAAAASgn5/IX/VeMAAAAAAAAAAAAAAAAAAAAAbgGHA+3+5uAAAAAAAAAAAAAACfWp/8P/KQ0AAAAA1P3//nv6l/4AAAAAaANnAXoC9gYAAAAAiQSQADkFHP8AAAAAAAAzAAAAewH8AIH/AAAAAAAAmgLQAGQBmP/xAPn/MP6FAA7/gfqb//X/3QUv/9//AAAAAAAArglH/ZX/B+MAAAAAAAAAAAAAAAAAAAAAnAGZA8n+DuEAAAAAAAAAAAAAiPWD/9r/+gkAAAAAcv7F/oL6af4AAAAAwwMnAt0CQQcAAAAARAW6ADEF8P8AAAAAAAB8AAAAkQEHAVb/AAAAAAAAlgLiAHcBmf8JAQIAN/6QAAr/gfqh//P/zQVA//T/AAAAAAAAzAl2/YH/nOIAAAAAAAAAAAAAAAAAAAAAuAGwA83+T+EAAAAAAAAAAAAA//Wd/+b/xQcAAAAAv/5i/4X6+v0AAAAAnAOYAh4DgAgAAAAAzgTyADcFHwAAAAAAAACpAAAAogHqACD/AAAAAAAAvQLkAG4BsP8KAQoAOf6RABb/mfqu//P/gAVf/xEAAAAAAAAAlQl2/Vr/QuIAAAAAAAAAAAAAAAAAAAAAzgHAA/f+wuEAAAAAAAAAAAAAcPbw/8b/yAYAAAAAAf8VAIj6of0AAAAAMAOSAhkDYAoAAAAARgQxAT4FAgAAAAAAAACRAAAAmwHTAP7+AAAAAAAA8QLYAFcB0P/3AA4AOv6HACj/tvq3//P/OwV4/zIAAAAAAAAAHglY/U3/JuIAAAAAAAAAAAAAAAAAAAAA9QHDAyT/X+IAAAAAAAAAAAAA2vZHAJL/CgcAAAAAHP/a/4r6LP4AAAAArwItAvACrwwAAAAABgRjAUIFHgAAAAAAAABSAAAAbAHgAPH+AAAAAAAANAPAACwB7v/XAAoALv52AD//vvq6//b/LAWF/00AAAAAAAAAgwg0/V3/NuIAAAAAAAAAAAAAAAAAAAAANQK/A0j/COMAAAAAAAAAAAAAPfd6AFD/ZwgAAAAAa/4U/4T6l/8AAAAADwKGAZ0Cag8AAAAAkwNYAUcFfAAAAAAAAAAeAAAAGgEKAQL/AAAAAAAAkAOYAMUABgCrAPP/D/5gAGX/tPq+//r/OQWS/2cAAAAAAAAAtwcE/XX/UuIAAAAAAAAAAAAAAAAAAAAAggKuA4D/t+MAAAAAAAAAAAAAqPeMANT+XAoAAAAAsvwh/3H6wwAAAAAAFgG5ANoBcxIAAAAArQL9AFIFswAAAAAAAAAFAAAAxwAvAVL/AAAAAAAA5gNkACEAHQB7AMb/8f1IAJb/mfrD//n/OAWi/40AAAAAAAAAjga6/KL/f+IAAAAAAAAAAAAAAAAAAAAA0QKBA9b/eeQAAAAAAAAAAAAANfiPAA7+JQwAAAAAnPppAFn67wAAAAAAif8EAJ8AbhUAAAAAsgGYAF0FowAAAAAAAAAAAAAAnQAwAeL/AAAAAAAAFAQ1AIb/LABSAJP/5P00ALz/bvrI//D/JwWv/7cAAAAAAAAAFAVd/Pv/wuIAAAAAAAAAAAAAAAAAAAAAOQM8AzIAL+UAAAAAAAAAAAAA8/iQAE79Mg0AAAAA+PjnAUT6lQAAAAAAZf2g/2P//hcAAAAA4wBsAGUFngAAAAAAAAABAAAApgALAXIAAAAAAAAAHAQTADr/LgAvAHb/3/0jAM7/RfrP/+f/FQW9/80AAAAAAAAAnAMX/GMA4+IAAAAAAAAAAAAAAAAAAAAA2QMSA3YAgOUAAAAAAAAAAAAA7PmHAPj8dg0AAAAA+/e1Ajb6YwAAAAAA7PqE/63+3hkAAAAAEABTAG4FwQAAAAAAAAADAAAAzQDVALsAAAAAAAAAFgTv/yz/IQACAHj/1v0LAOL/Ofrh/+j/BgXe/74AAAAAAAAAewID/J0AneIAAAAAAAAAAAAAAAAAAAAAqgQyA5gAROUAAAAAAAAAAAAAJftgAAj9KQ0AAAAAiPf0Ai76FgAAAAAAjvh6/4T+xhoAAAAAJf8QAHcFvwAAAAAAAAAAAAAA/ACnAMAAAAAAAAAAAgS4/xD/DQC//4z/0P3l/xUAQfoAAPX/AAUaAJcAAAAAAAAAwQEc/KAA/OEAAAAAAAAAAAAAAAAAAAAAiQWLA5kAveQAAAAAAAAAAAAAl/wQACL9fgwAAAAAvvfrAjD6F/8AAAAAp/Zu/5b+hBoAAAAAWf7O/4AFcgAAAAAAAAADAAAAJQGHAMEAAAAAAAAA2AN5/83++P92/6L/1v26/2AAQ/ojAAIAEgVdAHMAAAAAAAAAUAFF/J0AVeEAAAAAAAAAAAAAAAAAAAAAXQbUA4UAR+QAAAAAAAAAAAAAJ/63/xj9iAsAAAAA7vhpAkD6p/0AAAAAWfV3/7j+KxkAAAAAvf3Q/4YFFAAAAAAAAAAYAAAARAFiANkAAAAAAAAApANQ/5b+5v9I/7n/5f2e/6AAQfo6AAcANQWLAGAAAAAAAAAAFQFn/LEA6uAAAAAAAAAAAAAAAAAAAAAALAfYA3kA+uMAAAAAAAAAAAAAtv+I/yT9UgoAAAAARvtbAV76t/wAAAAAnfSf/wz//xYAAAAAL/30/4wFv/8AAAAAAAAtAAAAVQEgAOQAAAAAAAAAbwNK/5r+1f8+/9j/8/2V/78AVPpHAAUAVwWhAFQAAAAAAAAAEAF5/M0Aw+AAAAAAAAAAAAAAAAAAAAAA+QelA4QAv+MAAAAAAAAAAAAAMgF6/2r98QgAAAAAlv5GAIX63vwAAAAAZfTV/5f/KxQAAAAA2fwRAJAFUf8AAAAAAAAkAAAAXgG5/74AAAAAAAAALANP/7j+wf8+//f/Bf6U/80Ad/pTAAUAegWzAEQAAAAAAAAANgF//OsAyuAAAAAAAAAAAAAAAAAAAAAAswhaA40AieMAAAAAAAAAAAAAfgI5/6f9qAcAAAAAEwKq/6z64v0AAAAAmPQUABQAxhAAAAAAGv1lAI0F2f4AAAAAAAAWAAAAaQFM/4kAAAAAAAAA2AJH/7r+qv8u/wgAHf6L/98AiPpfAAgArwXIADIAAAAAAAAAbgF5/BMB5uAAAAAAAAAAAAAAAAAAAAAASgkHA3sAVeMAAAAAAAAAAAAAaAOZ/ob99gYAAAAAiQRw/8f6HP8AAAAACfVXAD0AKQ0AAAAA1P0BAYUFl/4AAAAAAAAzAAAAewEE/38AAAAAAAAAmgIw/5z+mP8P/wcAMP57//IAgfplAAsA3QXRACEAAAAAAAAAnAFn/DcBDuEAAAAAAAAAAAAAAAAAAAAArgm5AmsAB+MAAAAAAAAAAAAAwwPZ/SP9QQcAAAAARAVG/8/68P8AAAAAiPV9ACYA+gkAAAAAcv47AX4Faf4AAAAAAAB8AAAAkQH5/qoAAAAAAAAAlgIe/4n+mf/3/v7/N/5w//YAgfpfAA0AzQXAAAwAAAAAAAAAuAFQ/DMBT+EAAAAAAAAAAAAAAAAAAAAAzAmKAn8AnOIAAAAAAAAAAAAAnANo/eL8gAgAAAAAzgQO/8n6HwAAAAAA//VjABoAxQcAAAAAv/6eAHsF+v0AAAAAAACpAAAAogEW/+AA",stride:2.572,speed:3.29,cycles:5},run:{n:32,data:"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",stride:2.818,speed:3.77,cycles:3},run2:{n:32,data:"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",stride:3.51,speed:5.4,cycles:2},sprint:{n:32,data:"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",stride:3.804,speed:8.6},back:{n:32,data:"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",stride:1.275,speed:1.16,cycles:4},idle:{n:80,data:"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",hz:10},idle2:{n:80,data:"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",hz:10},pass:{n:32,data:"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",hz:40,contact:.3},shoot:{n:38,data:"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",hz:40,contact:.32},drive:{n:38,data:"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",hz:40,contact:.32},cross:{n:37,data:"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",hz:40,contact:.32},brake:{n:41,data:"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",hz:30},jump:{n:28,data:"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",hz:30}};var be=Math.PI/180,Dh=Math.PI*2,nn=72,Ee=(n,A,e)=>n<A?A:n>e?e:n,Mt=(n,A,e)=>n+(A-n)*e,hs=n=>(n=Ee(n,0,1),n*n*(3-2*n)),kh={pv:lA.pelvis,s1:lA.spine1,s2:lA.spine2,s3:lA.spine3,nk:lA.neck,hd:lA.head,cl:lA.clavL,al:lA.armL,el:lA.foreL,wl:lA.handL,cr:lA.clavR,ar:lA.armR,er:lA.foreR,wr:lA.handR,hl:lA.thighL,kl:lA.calfL,fl:lA.footL,tl:lA.toeL,hr:lA.thighR,kr:lA.calfR,fr:lA.footR,tr:lA.toeR},cl={x:66,y:67,z:68,p:69,yw:70,r:71},hl={};for(let n of Object.keys(kh))hl[n]="pv s1 s2 s3 nk hd".includes(n)?[1,1,1]:n[0]==="k"?[1,n[1]==="l"?1:-1,0]:[-1,n[1]==="l"?1:-1,n[1]==="l"?1:-1];var fg=n=>n in cl||"pv s1 s2 s3 nk hd".includes(n)?n:n[0]+(n[1]==="l"?"r":"l"),Dn=Bh;function ug(n){let A=atob(n.data),e=n.f=new Float32Array(A.length/2);for(let t=0;t<e.length;t++){let i=A.charCodeAt(t*2)|A.charCodeAt(t*2+1)<<8;e[t]=(i>32767?i-65536:i)/4e3}return e}function ol(n,A,e,t,i=0){let s=A.n,r=A.f||ug(A);t?(e%=s,e<0&&(e+=s)):e=Ee(e,0,s-1);let a=Math.min(e|0,s-1),o=e-a,l=m=>(t?(m+s)%s:Ee(m,0,s-1))*nn,c=l(a-1),h=l(a),f=l(a+1),p=l(a+2);for(let m=0;m<nn;m++){let g=r[c+m],d=r[h+m],u=r[f+m],_=r[p+m];n[m]=d+.5*o*(u-g+o*(2*g-5*d+4*u-_+o*(3*(d-u)+_-g)))}return i?pg(n):n}var dg=[[6,10],[7,11],[8,12],[9,13],[14,18],[15,19],[16,20],[17,21]];function pg(n){for(let[A,e]of dg)for(let t=0;t<3;t++){let i=n[A*3+t];n[A*3+t]=n[e*3+t],n[e*3+t]=i}for(let A=0;A<22;A++)n[A*3+1]*=-1,n[A*3+2]*=-1;return n[66]*=-1,n[70]*=-1,n[71]*=-1,n}var fs=[["walk",1.4],["jog",3.1],["run",4.2],["run2",5.8,.9],["sprint",8.8,.9]].map(([n,A,e=1])=>({...Dn[n],v:A,stride:Dn[n].stride*e})),tn={thigh:.5,calf:.485,ankle:.098,toe:.24,heel:.07},ul={shoot:{clip:"shoot",in:.07,out:.24},drive:{clip:"drive",in:.07,out:.24},cross:{clip:"cross",in:.07,out:.24},pass:{clip:"pass",in:.06,out:.22},brake:{clip:"brake",in:.16,out:.4},poke:{dur:.42,in:.05,out:.2,keys:[[0,{hr:[6,-10,4],kr:40,hl:[26,0,8],kl:48,y:-.12,s1:[8,0,0],s3:[6,8,0],al:[20,0,44],el:40,ar:[-20,0,40],er:40}],[.12,{hr:[58,-24,8],kr:10,fr:8,hl:[24,0,10],kl:66,fl:20,y:-.2,s1:[10,0,0],s3:[8,-10,0],al:[-20,0,56],el:34,ar:[26,0,44],er:40}],[.42,{hr:[20,0,4],kr:24,fr:0,hl:[10,0,6],kl:24,fl:4,y:-.05,s1:[6,0,0],s3:[4,0,0],al:[0,0,20],el:44,ar:[0,0,20],er:44}]]},slide:{dur:1.02,in:.07,out:.22,keys:[[0,{hr:[40,0,4],kr:40,hl:[20,0,6],kl:60,y:-.25,p:-14,s1:[8,0,0],al:[-20,0,40],el:30,ar:[-30,0,40],er:30}],[.13,{hr:[66,0,4],kr:8,fr:-12,hl:[46,0,26],kl:112,fl:-20,y:-.82,p:-50,r:12,s1:[18,0,0],s3:[16,0,0],nk:[16,0,0],al:[-34,0,34],el:14,ar:[30,0,60],er:30}],[.42,{hr:[62,0,2],kr:4,fr:-16,hl:[44,0,30],kl:118,fl:-20,y:-.86,p:-56,r:14,s1:[18,0,0],s3:[18,0,0],nk:[18,0,0],al:[-40,0,30],el:10,ar:[36,0,64],er:26}],[.72,{hr:[52,0,6],kr:60,fr:6,hl:[74,0,14],kl:118,fl:0,y:-.52,p:-6,r:4,s1:[22,0,0],s3:[14,0,0],nk:[-6,0,0],al:[-20,0,34],el:24,ar:[30,0,30],er:40}],[1.02,{hr:[18,0,4],kr:30,fr:6,hl:[24,0,4],kl:34,fl:6,y:-.06,p:4,r:0,s1:[8,0,0],s3:[4,0,0],nk:[0,0,0],al:[0,0,16],el:40,ar:[0,0,16],er:40}]]},header:{clip:"jump",in:.06,out:.22,contact:.36,keys:[[0,{s1:[2,0,0],s2:[0,0,0],s3:[0,0,0],nk:[-6,0,0],al:[20,0,30],el:50,ar:[20,0,30],er:50}],[.26,{s1:[-10,0,0],s2:[-10,0,0],s3:[-14,0,0],nk:[-14,0,0],al:[46,0,52],el:64,ar:[46,0,52],er:64}],[.36,{s1:[10,0,0],s2:[10,0,0],s3:[14,0,0],nk:[20,0,0],al:[-24,0,50],el:56,ar:[-24,0,50],er:56}],[.58,{s1:[10,0,0],s2:[6,0,0],s3:[6,0,0],nk:[4,0,0],al:[-6,0,40],el:44,ar:[-6,0,40],er:44}],[.93,{s1:[3,0,0],s2:[2,0,0],s3:[2,0,0],nk:[0,0,0],al:[0,0,14],el:24,ar:[0,0,14],er:24}]]},dive:{dur:1.55,in:.06,out:.3,keys:[[0,{y:-.16,r:14,hr:[36,0,16],kr:52,hl:[20,0,20],kl:40,s1:[6,0,-6],ar:[70,0,60],er:30,al:[60,0,20],el:40}],[.16,{y:-.14,r:58,hr:[6,0,6],kr:18,fr:-30,hl:[0,0,26],kl:22,fl:-34,s1:[0,0,-8],s3:[0,0,-8],nk:[-4,0,-14],ar:[168,0,6],er:6,al:[158,0,-14],el:12}],[.36,{y:-.58,r:84,hr:[10,0,2],kr:26,fr:-30,hl:[-4,0,22],kl:30,fl:-30,s1:[2,0,-10],s3:[2,0,-8],nk:[-2,0,-16],ar:[172,0,2],er:6,al:[160,0,-16],el:14}],[.52,{y:-.86,r:88,hr:[24,0,2],kr:44,fr:-16,hl:[12,0,16],kl:46,fl:-20,s1:[8,0,-4],s3:[8,0,-4],nk:[4,0,-10],ar:[150,0,0],er:26,al:[138,0,-12],el:34}],[.85,{y:-.84,r:74,hr:[52,0,4],kr:84,hl:[40,0,10],kl:70,s1:[16,0,0],s3:[12,0,0],nk:[-6,0,0],ar:[96,0,8],er:54,al:[80,0,6],el:60}],[1.18,{y:-.5,r:16,p:14,hr:[88,0,8],kr:104,fr:14,hl:[30,0,10],kl:96,fl:-20,s1:[18,0,0],s3:[10,0,0],nk:[-14,0,0],ar:[34,0,24],er:40,al:[30,0,24],el:50}],[1.55,{y:-.08,r:0,p:0,hr:[26,0,10],kr:38,fr:12,hl:[26,0,10],kl:38,fl:12,s1:[10,0,0],s3:[6,0,0],nk:[-6,0,0],ar:[22,0,28],er:50,al:[22,0,28],el:50}]]},block:{dur:.7,in:.06,out:.25,keys:[[0,{y:-.2,hr:[40,0,18],kr:60,hl:[40,0,18],kl:60,s1:[14,0,0],ar:[40,0,30],er:30,al:[40,0,30],el:30}],[.14,{y:-.42,hr:[62,-20,24],kr:100,hl:[66,20,20],kl:96,s1:[22,0,0],s3:[14,0,0],nk:[6,0,0],ar:[48,0,14],er:24,al:[48,0,14],el:24}],[.7,{y:-.08,hr:[26,0,10],kr:38,hl:[26,0,10],kl:38,s1:[10,0,0],s3:[4,0,0],nk:[0,0,0],ar:[22,0,24],er:46,al:[22,0,24],el:46}]]},throwBall:{dur:.5,in:.04,out:.22,contact:.08,keys:[[0,{ar:[150,0,34],er:70,al:[66,0,26],el:20,s1:[-4,14,0],s3:[-8,24,0],hr:[-14,0,4],kr:20,hl:[24,0,4],kl:18}],[.1,{ar:[128,0,26],er:12,al:[10,0,34],el:40,s1:[6,-6,0],s3:[10,-10,0],hr:[-20,0,4],kr:28,hl:[26,0,4],kl:24}],[.24,{ar:[40,0,8],er:14,al:[-24,0,30],el:50,s1:[14,-16,0],s3:[16,-22,0],hr:[-10,0,4],kr:40,hl:[20,0,4],kl:22}],[.5,{ar:[6,0,12],er:26,al:[0,0,12],el:26,s1:[4,0,0],s3:[2,0,0],hr:[0,0,4],kr:12,hl:[8,0,4],kl:12}]]},throwIn:{dur:.5,in:.03,out:.22,contact:.08,keys:[[0,{ar:[172,0,4],er:74,al:[172,0,4],el:74,s1:[-10,0,0],s3:[-12,0,0],nk:[6,0,0],hr:[-10,0,3],kr:16,hl:[16,0,3],kl:20}],[.1,{ar:[140,0,4],er:20,al:[140,0,4],el:20,s1:[8,0,0],s3:[10,0,0],nk:[-4,0,0],hr:[-20,0,3],kr:20,hl:[14,0,3],kl:16}],[.24,{ar:[66,0,8],er:12,al:[66,0,8],el:12,s1:[18,0,0],s3:[14,0,0],nk:[-10,0,0],hr:[-22,0,3],kr:30,hl:[16,0,3],kl:18}],[.5,{ar:[8,0,10],er:20,al:[8,0,10],el:20,s1:[3,0,0],s3:[2,0,0],nk:[0,0,0],hr:[0,0,3],kr:8,hl:[6,0,3],kl:8}]]},stumble:{dur:1.7,in:.06,out:.35,keys:[[0,{y:-.1,p:18,hr:[30,0,4],kr:60,hl:[-10,0,4],kl:30,ar:[60,0,40],er:20,al:[60,0,40],el:20}],[.22,{y:-.62,p:66,s1:[-6,0,0],nk:[-26,0,0],hr:[18,0,8],kr:70,hl:[4,0,6],kl:40,ar:[96,0,26],er:24,al:[96,0,26],el:24}],[.42,{y:-.87,p:86,r:10,s1:[-4,0,0],nk:[-24,0,0],hr:[10,0,10],kr:40,fr:-30,hl:[2,0,8],kl:24,fl:-30,ar:[120,0,40],er:60,al:[110,0,40],el:70}],[.95,{y:-.84,p:80,r:4,s1:[-10,0,0],nk:[-20,0,0],hr:[24,0,10],kr:60,hl:[14,0,8],kl:50,ar:[80,0,34],er:70,al:[80,0,34],el:70}],[1.35,{y:-.46,p:34,r:0,s1:[12,0,0],nk:[-20,0,0],hr:[92,0,8],kr:100,fr:14,hl:[24,0,6],kl:92,fl:-20,ar:[50,0,14],er:20,al:[40,0,14],el:30}],[1.7,{y:-.04,p:4,s1:[8,0,0],nk:[0,0,0],hr:[16,0,4],kr:24,fr:6,hl:[16,0,4],kl:24,fl:6,ar:[6,0,14],er:30,al:[6,0,14],el:30}]]},fistPump:{dur:2.2,in:.16,out:.3,keys:[[0,{ar:[30,0,20],er:110,al:[-10,0,26],el:70,s1:[10,0,0],y:-.1,hr:[30,0,8],kr:44,fr:14,hl:[22,0,8],kl:40,fl:16}],[.24,{ar:[150,0,14],er:50,al:[-20,0,34],el:80,s1:[-6,0,0],s3:[-8,0,0],nk:[-10,0,0],y:.22,hr:[40,0,4],kr:80,fr:-20,hl:[-6,0,4],kl:20,fl:-30}],[.5,{ar:[50,0,26],er:124,al:[20,0,30],el:110,s1:[14,0,0],s3:[8,0,0],nk:[-8,0,0],y:-.14,hr:[34,0,12],kr:52,fr:16,hl:[34,0,12],kl:52,fl:16}],[.9,{ar:[62,0,22],er:118,al:[62,0,22],el:118,s1:[10,0,0],s3:[4,0,0],nk:[-14,0,0],y:-.08,hr:[22,0,12],kr:34,fr:12,hl:[22,0,12],kl:34,fl:12}],[1.2,{ar:[40,0,26],er:126,al:[40,0,26],el:126,s1:[16,0,0],y:-.14,hr:[32,0,12],kr:50,fr:16,hl:[32,0,12],kl:50,fl:16}],[2.2,{ar:[150,0,24],er:20,al:[150,0,24],el:20,s1:[-4,0,0],s3:[-6,0,0],nk:[-10,0,0],y:0,hr:[0,0,8],kr:6,fr:4,hl:[0,0,8],kl:6,fl:4}]]},jumpTurn:{dur:2.4,in:.12,out:.3,keys:[[0,{y:-.16,hr:[36,0,8],kr:56,fr:18,hl:[36,0,8],kl:56,fl:18,s1:[12,0,0],ar:[-40,0,20],er:20,al:[-40,0,20],el:20,yw:0}],[.3,{y:.46,hr:[16,0,10],kr:40,fr:-30,hl:[6,0,10],kl:26,fl:-30,s1:[-4,0,0],ar:[150,0,40],er:30,al:[150,0,40],el:30,yw:100}],[.6,{y:-.1,hr:[16,0,24],kr:30,fr:10,hl:[16,0,24],kl:30,fl:10,s1:[6,0,0],s3:[-6,0,0],ar:[-26,0,36],er:4,al:[-26,0,36],el:4,yw:180}],[.75,{y:-.03,hr:[2,0,24],kr:6,fr:2,hl:[2,0,24],kl:6,fl:2,s1:[-6,0,0],s3:[-14,0,0],nk:[-10,0,0],ar:[-30,0,40],er:0,al:[-30,0,40],el:0,yw:180}],[2.4,{y:-.03,hr:[2,0,24],kr:6,fr:2,hl:[2,0,24],kl:6,fl:2,s1:[-6,0,0],s3:[-12,0,0],nk:[-10,0,0],ar:[-28,0,38],er:0,al:[-28,0,38],el:0,yw:180}]]},kneeSlide:{dur:2.4,in:.14,out:.35,keys:[[0,{y:-.2,p:-4,hr:[30,0,8],kr:60,hl:[30,0,8],kl:60,ar:[20,0,50],er:20,al:[20,0,50],el:20}],[.28,{y:-.5,p:-14,hr:[4,0,14],kr:100,fr:-50,hl:[4,0,14],kl:100,fl:-50,s1:[-8,0,0],s3:[-10,0,0],nk:[-10,0,0],ar:[10,0,96],er:12,al:[10,0,96],el:12}],[1.5,{y:-.5,p:-16,hr:[4,0,14],kr:100,fr:-50,hl:[4,0,14],kl:100,fl:-50,s1:[-10,0,0],s3:[-14,0,0],nk:[-14,0,0],ar:[20,0,118],er:14,al:[20,0,118],el:14}],[2.4,{y:-.5,p:-6,hr:[4,0,14],kr:96,fr:-50,hl:[4,0,14],kl:96,fl:-50,s1:[0,0,0],s3:[0,0,0],nk:[0,0,0],ar:[60,0,40],er:100,al:[60,0,40],el:100}]]}},mg={airplane:{al:[6,0,88],el:8,ar:[6,0,88],er:8},armsUp:{al:[158,0,22],el:18,ar:[158,0,22],er:18,nk:[-10,0,0]},point:{ar:[128,0,10],er:6,al:[-6,0,20],el:40,nk:[-8,0,0]},hips:{al:[-22,0,44],el:[86,-60,0],ar:[-22,0,44],er:[86,-60,0],nk:[20,0,0],s3:[6,0,0]},folded:{al:[30,0,4],el:[92,-72,0],ar:[38,0,4],er:[86,-76,0],s3:[-3,0,0],nk:[-2,0,0]},headHands:{al:[132,0,52],el:138,ar:[132,0,52],er:138,nk:[18,0,0],s3:[6,0,0]},hold:{al:[24,0,12],el:[84,-34,0],ar:[24,0,12],er:[84,-34,0],s1:[4,0,0]},overhead:{al:[172,0,4],el:66,ar:[172,0,4],er:66,s1:[-5,0,0],s3:[-6,0,0]},clap:{al:[62,0,6],el:[62,-44,0],ar:[62,0,6],er:[62,-44,0],nk:[-4,0,0]},scarf:{al:[146,0,34],el:26,ar:[146,0,34],er:26,nk:[-6,0,0]},ready:{al:[30,0,30],el:56,ar:[30,0,30],er:56},wall:{al:[30,26,0],el:46,ar:[30,26,0],er:46,nk:[8,0,0]},card:{ar:[170,0,8],er:6,al:[0,0,8],el:14},whistle:{ar:[70,0,10],er:128,al:[0,0,8],el:16}};function fl(n,A){let e=[];for(let[t,i]of Object.entries(n)){let s=A?fg(t):t;if(s in cl){let o=A&&(s==="x"||s==="yw"||s==="r")?-1:1;e.push([cl[s],(s==="x"||s==="y"||s==="z"?i:i*be)*o]);continue}let r=Array.isArray(i)?i:[i,0,0],a="pv s1 s2 s3 nk hd".includes(s);for(let o=0;o<3;o++)hl[s][o]&&e.push([kh[s]*3+o,r[o]*hl[s][o]*be*(A&&a&&o?-1:1)])}return e}for(let n of Object.values(ul))if(n.clip){let A=Dn[n.clip];n.dur=(A.n-1)/A.hz,n.contact??(n.contact=A.contact)}var Fh={};for(let[n,A]of Object.entries(ul))Fh[n]=[!1,!0].map(e=>{let t=new Map;for(let[i,s]of A.keys||[])for(let[r,a]of fl(s,e))t.has(r)||t.set(r,[]),t.get(r).push([i,a]);for(let i of t.values())i[0][0]>0&&i.unshift([0,0]);return{...A,tracks:[...t]}});var Ih=Object.fromEntries(Object.entries(mg).map(([n,A])=>[n,[fl(A,!1),fl(A,!0)]]));function gg(n,A){if(A<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++)if(A<n[e][0]){let[t,i]=n[e-1],[s,r]=n[e],a=s-t,o=(A-t)/a,l=e>1?(r-n[e-2][1])/(s-n[e-2][0])*a:r-i,c=e<n.length-1?(n[e+1][1]-i)/(n[e+1][0]-t)*a:0,h=o*o,f=h*o;return i*(2*f-3*h+1)+l*(f-2*h+o)*.6+r*(3*h-2*f)+c*(f-h)*.6}return n[n.length-1][1]}var dl=n=>ul[n],ll=n=>(n=(n+Math.PI)%Dh,n<0?n+Math.PI:n-Math.PI),us=new Float32Array(nn),mi=class{constructor(A=0){let e=t=>{let i=Math.sin(A*91.7+t*47.3)*43758.5;return(i-Math.floor(i))*2-1};this.pose=new Float32Array(nn),this.last=new Float32Array(nn),this.phase=A%1,this.seed=A,this.time=0,this.yaw=0,this.v=0,this.fwd=1,this.side=0,this.turn=0,this.style={arms:1+e(1)*.16,elbow:e(2)*9*be,lean:e(3)*2*be,pace:1+e(4)*.035,idle:e(5)>0?"idle":"idle2",side:e(6)>0?1:0,from:(e(7)+1)*40,wide:e(8)*3*be},this.action=null,this.held={},this.crouch=0,this.look=[0,0],this.vel=[0,0],this.acc=[0,0],this.top=0,this.rest=0,this.settle=9,this.shown=!1}play(A,{mirror:e=!1,at:t=0,rate:i=1,weight:s=1}={}){this.shown&&(this.settle=0,this.last.set(this.pose)),this.action={name:A,clip:Fh[A][e?1:0],mirror:e,t,age:0,rate:i,weight:s,fade:1}}get acting(){return this.action?.name}update(A,e){this.time+=A;let t=this.pose,i=this.style,s=Math.max(A,.001),r=Math.hypot(e.vx,e.vz);this.v+=(r-this.v)*(1-Math.exp(-A*14));let a=this.v,o=ll(e.face-this.yaw),l=o*(1-Math.exp(-A*(e.turnRate||11)));if(this.yaw=ll(this.yaw+l),this.turn+=(Ee(l/s,-6,6)-this.turn)*(1-Math.exp(-A*8)),A>0){let J=1-Math.exp(-A*7);for(let[sA,$]of[[0,e.vx],[1,e.vz]])this.acc[sA]+=(Ee(($-this.vel[sA])/s,-14,14)-this.acc[sA])*J,this.vel[sA]=$}let c=Math.sin(this.yaw),h=Math.cos(this.yaw),f=Ee(this.acc[0]*c+this.acc[1]*h,-10,9),p=Ee(this.acc[0]*h-this.acc[1]*c,-9,9),m=r>.15?Math.atan2(e.vx,e.vz)-this.yaw:0,g=1-Math.exp(-A*10);this.fwd+=((r>.15?Math.cos(m):1)-this.fwd)*g,this.side+=((r>.15?Math.sin(m):0)-this.side)*g;let d=Math.max(a,Math.min(1,Math.abs(this.turn)*.34)),u=hs(d/.95),_=hs((-this.fwd-.25)/.5),y=0;for(;y<fs.length-2&&d>fs[y+1].v;)y++;let x=fs[y],E=fs[y+1],P=Ee((d-x.v)/(E.v-x.v),0,1),C=Mt(x.stride,E.stride,P)*Mt(.62,1,Ee(d/fs[0].v,0,1))*Mt(1,1.28,Ee((d-8.8)/4,0,1));C=Mt(C,Dn.back.stride*Mt(.7,1.7,Ee(d/3.4,0,1)),_),this.phase+=A*d/C*i.pace,this.phase-=Math.floor(this.phase);let R=this.phase*32,M=Dn[i.idle];if(ol(t,M,(this.time+i.from)*M.hz,!0,i.side),u>0){let J=(sA,$)=>{if(!($<=.001)){ol(us,sA,R,!0);for(let yA=0;yA<nn;yA++)t[yA]+=(us[yA]-t[yA])*$}};J(x,u),P>0&&J(E,u*P),_>0&&J(Dn.back,_*u)}this.crouch+=((e.crouch||0)-this.crouch)*(1-Math.exp(-A*7));let v=this.crouch*(1-.75*Ee(a/5,0,1)),S=Ee(a/3,0,1),B=Math.sin((this.phase-.15)*Dh)*this.side*15*u*Ee(a/2,.4,1)*be;t[lA.thighR*3]-=v*26*be,t[lA.thighL*3]-=v*26*be,t[lA.calfR*3]+=v*40*be,t[lA.calfL*3]+=v*40*be,t[lA.footR*3]-=v*13*be,t[lA.footL*3]-=v*13*be,t[lA.thighR*3+2]+=-(v*8+(1-u)*4)*be-B,t[lA.thighL*3+2]+=(v*8+(1-u)*4)*be+B;for(let[J,sA,$]of[[lA.armR,lA.foreR,-1],[lA.armL,lA.foreL,1]])t[J*3]=t[J*3]*Mt(1,i.arms,S)-v*10*be,t[J*3+2]+=$*(v*14*be+i.wide*S),t[sA*3]=Math.min(.03,t[sA*3]-i.elbow*S-v*22*be);let I=Ee(f/9.8*.62,-.34,.36)*Ee(.35+a/4,0,1),z=Ee(-p/9.8*.62,-.36,.36)*Ee(a/2.5,0,1);t[69]+=I+i.lean*S+v*5*be,t[71]+=z,t[lA.spine1*3]+=v*6*be,t[lA.spine3*3]+=v*5*be-I*.2,t[lA.spine2*3+2]-=z*.3,t[lA.neck*3+2]=t[lA.neck*3+2]*.15-z*.35,t[lA.head*3+2]*=.15;let V=Ee(ll((e.lookYaw??this.yaw)-this.yaw),-1.25,1.25),N=Ee(e.lookPitch||0,-.6,.7),K=1-Math.exp(-A*7);this.look[0]+=(V-this.look[0])*K,this.look[1]+=(N-this.look[1])*K;let Q=t[69]+t[3]+t[6]+t[9],eA=lA.neck*3,tA=lA.head*3;t[eA]=t[eA]*.15-Q*.42+this.look[1]*.4,t[tA]=t[tA]*.15-Q*.34+this.look[1]*.5,t[eA+1]=t[eA+1]*.3+this.look[0]*.42,t[tA+1]=t[tA+1]*.3+this.look[0]*.48,t[lA.spine3*3+1]+=this.look[0]*.12;for(let J of Object.keys(Ih)){let sA=e.poses?.[J]||0,$=this.held[J]||0;if(!(!sA&&!$)){$+=(sA-$)*(1-Math.exp(-A*9)),this.held[J]=$<.004&&!sA?0:$;for(let[yA,bA]of Ih[J][e.mirrorPose?1:0])t[yA]=Mt(t[yA],bA,$)}}this.top=Math.max(a,this.top-A*9),this.rest=Math.max(0,this.rest-A),!this.action&&!this.rest&&this.top>5.4&&a<this.top*.5&&r<1.8&&this.fwd>.5&&!e.steady&&(this.rest=3,this.top=0,this.play("brake",{mirror:this.turn>.3?!0:this.turn<-.3?!1:this.phase>.5,at:.1,weight:.85}));let nA=this.action,CA=1;if(nA){nA.t+=A*nA.rate,nA.age+=A,nA.name==="brake"&&r>2.8&&(nA.fade=Math.max(0,nA.fade-A*6));let J=nA.clip,sA=hs(nA.age/J.in)*hs((J.dur-nA.t)/J.out)*nA.weight*nA.fade;if(nA.t>=J.dur||!nA.fade)this.action=null;else{if(J.clip){let $=Dn[J.clip],yA=[t[eA],t[eA+1],t[tA],t[tA+1]];ol(us,$,nA.t*$.hz,!1,nA.mirror),nA.name==="brake"&&(us[70]*=.55);for(let bA=0;bA<nn;bA++)t[bA]+=(us[bA]-t[bA])*sA;nA.name==="brake"&&([t[eA],t[eA+1],t[tA],t[tA+1]]=yA)}for(let[$,yA]of J.tracks)t[$]=Mt(t[$],gg(yA,nA.t),sA);J.tracks.some(([$])=>$===67)&&(CA=1-sA)}}let HA=-this.lowest(),Y=t[67];if(t[67]=Mt(Y,HA+Math.max(0,CA<1?0:Y),CA),CA<1&&t[67]<HA&&Math.abs(t[69])<.5&&Math.abs(t[71])<.5&&(t[67]=Mt(t[67],HA,1-CA)),t[66]=t[68]=0,this.settle<.16){this.settle+=A;let J=1-hs(this.settle/.16);for(let sA=0;sA<nn;sA++)t[sA]+=(this.last[sA]-t[sA])*J}return this.shown=!0,t}lowest(){let A=this.pose,e=9,t=Math.sin(A[69]),i=Math.cos(A[69]),s=Math.sin(A[71]),r=Math.cos(A[71]);for(let[a,o,l,c]of[[lA.thighR,lA.calfR,lA.footR,-1],[lA.thighL,lA.calfL,lA.footL,1]]){let h=(v,S,B)=>i*(s*v+r*S)-t*B,f=A[a*3],p=A[a*3+2],m=Math.cos(p),g=Math.sin(p),d=f+A[o*3],u=d+A[l*3],_=Math.cos(u),y=Math.sin(u),x=c*.1,E=tn.thigh*Math.cos(f)+tn.calf*Math.cos(d),P=x+g*E,C=-m*E,R=-tn.thigh*Math.sin(f)-tn.calf*Math.sin(d),M=v=>h(P,C-tn.ankle*_-v*y,R-tn.ankle*y+v*_);e=Math.min(e,1.083+M(tn.toe),1.083+M(-tn.heel))}return e}};var ue=1024,vg={front:[.02,.06,.31,.36],back:[.42,.06,.235,.36],legL:[.02,.43,.29,.3],legR:[.48,.43,.27,.3],sock:[.8,.64,.16,.34]};function gi(n){let A=new pA(n);return .2126*A.r+.7152*A.g+.0722*A.b}function vi(n,A){let e=gi(n)+.05,t=gi(A)+.05;return Math.max(e,t)/Math.min(e,t)}function ds({main:n,trim:A,pattern:e="plain",shorts:t,socks:i,accent:s},r,a=4){let o=document.createElement("canvas");o.width=o.height=ue;let l=o.getContext("2d");t||(t=n),i||(i=n),s||(s=A);let c=(m,g)=>{l.fillStyle=g,l.fillRect(m[0]*ue,m[1]*ue,m[2]*ue,m[3]*ue)};l.fillStyle=n,l.fillRect(0,0,ue,ue*.43);for(let m of["front","back"]){let[g,d,u,_]=vg[m].map(y=>y*ue);if(l.save(),l.beginPath(),l.rect(g-8,d-20,u+16,_+30),l.clip(),l.fillStyle=A,e==="stripes"||e==="pinstripes"){let y=e==="stripes"?7:15,x=u/y;for(let E=1;E<y;E+=2)l.fillRect(g+E*x+(e==="pinstripes"?x*.38:0),d-20,e==="pinstripes"?x*.24:x,_+30)}else if(e==="halves")l.fillRect(m==="front"?g+u/2:g-8,d-20,u/2+8,_+30);else if(e==="hoops")for(let y=0;y<7;y+=2)l.fillRect(g-8,d+(y+.4)*_/7,u+16,_/7);else if(e==="sash"){l.beginPath();let y=m==="front",x=y?g:g+u,E=y?g+u:g;l.moveTo(x-10,d+_*.06),l.lineTo(x+(E-x)*.24,d-10),l.lineTo(E,d+_*.78),l.lineTo(E,d+_*1.02),l.closePath(),l.fill()}else if(e==="band")l.fillRect(g+u*.33,d-20,u*.34,_+30);else if(e==="chestband")l.fillRect(g-8,d+_*.3,u+16,_*.13);else if(e==="checks")for(let y=0;y<8;y++)for(let x=0;x<9;x++)(y+x)%2&&l.fillRect(g+y*u/8,d+x*_/9,u/8,_/9);if(m==="back"&&xg.includes(e)&&(l.fillStyle=n,l.beginPath(),l.roundRect?.(ue*.474,ue*.128,ue*.126,ue*.2,8),l.fill()),e==="fade"){let y=l.createLinearGradient(0,d,0,d+_);y.addColorStop(.25,n),y.addColorStop(1,A),l.fillStyle=y,l.fillRect(g-8,d-20,u+16,_+30)}l.restore()}c([.66,0,.34,.285],e==="halves"||e==="sleeves"?A:n),c([.66,.285,.34,.145],e==="sleeves"?A:n),l.lineCap="round",l.strokeStyle=s;for(let[m,g]of[["collar",26],["cuff",30],["hem",12]]){l.lineWidth=g,l.beginPath();for(let[d,u,_,y]of r?.[m]||[])l.moveTo(d*ue,(1-u)*ue),l.lineTo(_*ue,(1-y)*ue);l.stroke()}l.fillStyle=t,l.fillRect(0,ue*.43,ue*.78,ue*.36);let h=vi(t,s)>1.3?s:n;l.fillStyle=h;for(let m of yg)l.fillRect((m-.008)*ue,ue*.44,.016*ue,ue*.32);c([.78,.62,.22,.38],i);let f=vi(i,s)>1.3?s:n;c([.78,.655,.22,.014],f),c([.78,.682,.22,.014],f);let p=new Qe(o);return p.colorSpace=me,p.anisotropy=a,p}var xg=["stripes","hoops","checks"],yg=[.213,.562];function ps(n,A,e,t){let i=document.createElement("canvas");i.width=256,i.height=512;let s=i.getContext("2d");s.textAlign="center",s.textBaseline="middle",s.lineJoin="round",s.fillStyle=e,s.strokeStyle=t||"transparent";let r=(o,l,c,h,f,p,m="900")=>{s.font=`${m} condensed ${h}px Anybody,"Arial Narrow",Arial,sans-serif`;let g=s.measureText(o).width,d=Math.min(1,f/g);s.save(),s.translate(l,c),s.scale(d,1),s.lineWidth=p,t&&s.strokeText(o,0,0),s.fillText(o,0,0),s.restore()};r(n,128,34,46,244,5,"800"),r(String(A),128,200,272,236,14),r(String(A),64,438,128,110,7),r(String(A),192,438,128,110,7);let a=new Qe(i);return a.colorSpace=me,a.anisotropy=4,a}function ya(n){let A=String(n).replace(/\s+(Jr\.?|Júnior)$/i," Jr").split(/\s+/);if(A.length===1)return A[0].toLocaleUpperCase("en").slice(0,14);let e=A.findIndex((i,s)=>s&&/^(van|von|de|der|den|di|da|dos|del|el|al|ter|la|le|ten|mac|st\.?)$/i.test(i)),t=A.slice(e>0?e:-1).join(" ");return(t==="Jr"?A.join(" "):t).toLocaleUpperCase("en").slice(0,15)}var _g=`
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
`,Uh=new Map;for(let n of _g.trim().split(/[|\n]/)){let A=n.lastIndexOf(" ");Uh.set(n.slice(0,A),n.slice(A+1))}var wg=n=>Uh.get(pl(n));function pl(n){return String(n).replace(/ı/g,"i").replace(/İ/g,"I").replace(/ø/gi,"o").replace(/ł/gi,"l").replace(/đ/gi,"d").replace(/ß/g,"ss").replace(/æ/gi,"ae").replace(/’/g,"'").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim()}function xi(n){let A=2166136261;for(let e of String(n))A^=e.charCodeAt(0),A=Math.imul(A,16777619);return()=>(A=Math.imul(A^A>>>15,A|1),A^=A+Math.imul(A^A>>>7,A|61),((A^A>>>14)>>>0)/4294967296)}var Mg={north:[9,1,.3,.7,.5],mixed:[6,1.5,.8,2,2],south:[4,5,.4,.4,.3],turkic:[2.5,7,.4,0,0],arab:[.6,5,3.5,.7,.2],latin:[2,5,2.5,1.2,.5],brazil:[2,3,3,2.4,1.4],carib:[.2,.8,2,4,3.5],africa:[0,.1,.6,4,6],east:[5,4,0,0,0]},bg={north:[4,12,13,17,23,24,25,35,36,37,40,42,43,44,46,49,50],mixed:[7,14,18,21,34,47,70,95,195],south:[1,8,9,10,20,22,26,27,38,39,45,51,219],turkic:[48,191],arab:[97,111,129,145,161,162,164,171,183],latin:[52,53,55,57,58,59,60,61,72,81,83,56],brazil:[54],carib:[80,82,85,87],east:[155,163,166,167]},zh={};for(let[n,A]of Object.entries(bg))for(let e of A)zh[e]=n;var Eg={turkiye:48,england:14,brazil:54,france:18,germany:21,spain:45,italy:27,argentina:52,portugal:38,netherlands:34},Sg=[["skin_light",1.03,.98,.95],["skin_light",1.02,.95,.9],["skin_light",.99,.9,.81],["skin_light",.92,.8,.69],["skin_light",.82,.67,.54],["skin_light",.68,.52,.4],["skin_dark",1.75,1.72,1.68],["skin_dark",1.36,1.32,1.28],["skin_dark",1.02,.98,.96],["skin_dark",.8,.77,.76]],Lh={k:"#17120f",d:"#2a1c14",m:"#4a3020",l:"#7a5636",b:"#b99459",r:"#a2562a",w:"#d9c08a",g:"#8b8782"},Pg=["#f5f5f2","#16181c","#ff5a36","#d7ff3e","#23c4ff","#ff3d8b","#f3c64b","#f5f5f2"];function ms({name:n="",id:A=n,nationalityId:e,teamKey:t,age:i=26,role:s="mid"}={}){let r=xi("look"+(A??n)),a=B=>B[Math.floor(r()*B.length)],o=wg(n),l=e||Eg[t]||0,c=zh[l]||(l>=96&&l<=149?"africa":"south"),h,f,p,m,g,d;if(o)[h,f,p,m]=o,h=+h,m=+m,g=+o.slice(4,7),d=o.slice(7);else{let B=Mg[c],I=r()*B.reduce((V,N)=>V+N),z=0;for(;z<4&&(I-=B[z])>0;)z++;h=[a([1,1,2,2]),a([2,3,3]),a([4,5]),a([6,7]),a([8,8,9])][z],f=a(h>5?"zzffffqqaab":h>4?"ssnczfq":c==="east"?"nnnss":"sssssccnnnzt"),i>33&&r()<.3&&(f=a("zb")),p=h>3||c==="east"?"k":a(c==="north"?"dmlllbbr":c==="mixed"?"ddmmlb":"kkddm"),m=i<21?a([0,0,0,1]):a([0,0,1,2,3,4,5,7]),g=Math.round((s==="gk"?190:s==="def"?185:s==="fw"?182:179)+(r()+r()+r()-1.5)*9),d=(c==="east"?"e":"")+a(["","","L","R","J","N"])+a(["","","","M","S"])}let u=B=>d.includes(B)?1:0,_=(B,I=0)=>I+(r()*2-1)*B,y=h>5?.75+r()*.35:h===5?.35:0,x=u("e")?1.1:0,E={african:y,asian:x,caucasian:y||x?0:.5+r()*.3,old:Math.max(0,Math.min(.55,(i-27)*.035))+u("O")*.3,muscle:u("M")*.9+_(.15),slim:u("S")*.8,heavy:u("H")*.8,headWide:_(.22,u("R")*.3-u("L")*.2),headLong:_(.2,u("L")*.45-u("R")*.1),square:u("J")*.55+r()*.15,oval:r()*.3,round:u("R")*.5+r()*.12,diamond:r()*.25,faceFat:_(.18,u("R")*.25+u("H")*.4-u("S")*.25),noseWide:_(.45),noseLong:_(.4,u("N")*.5),noseHump:Math.max(0,_(.4,u("N")*.4)),noseOut:_(.3,u("N")*.3),noseUp:_(.25),nostrils:_(.25),jaw:_(.4,u("J")*.5),chinLong:_(.25,u("L")*.2),chinOut:_(.3,u("J")*.3),jawBones:_(.25,u("J")*.4),cheekBones:_(.5),cheekIn:r()*.35+u("S")*.2,eyesBig:_(.15,u("G")*.7),eyesApart:_(.2),eyesNarrow:.25+r()*.35,browDown:_(.35,.1),browAngle:_(.3),mouthWide:_(.4),lipsFull:_(.35),earsOut:r()*.5,earsBig:_(.25),forehead:_(.2,-.35),smile:.25+r()*.35};for(let B in E)Math.abs(E[B])<.02&&delete E[B];let P={b:[null,0,.1],z:[null,0,.92],f:["afro01",.16,1],q:["afro01",.42,1],a:["afro01",.68,1],A:["afro01",1,.9],s:["short01",.85+r()*.2,.6],n:["short02",.9,.5],c:["short04",1,.6],t:["ponytail01",1,.7]},[C,R,M]=P[f]||P.s,[v,...S]=Sg[h];return{known:!!o,dark:v==="skin_dark",tint:S,hair:C,volume:R,buzz:M,hairColor:Lh[p]||Lh.d,beard:m/9*.95,eye:h>3||"kd".includes(p)?0:a([0,1,1,2,3]),morphs:E,height:g/100,boots:a(Pg)}}var Tg=`
arsenal: sleeves e01a22 fff fff e01a22 fff|aston villa: sleeves 6b1238 95bfe5 fff 95bfe5 95bfe5|afc bournemouth: stripes d7141a 111 111 111 111|brentford: stripes e30613 fff 111 111 111|brighton & hove albion: stripes 0057b8 fff 0057b8 fff fff|chelsea: plain 034694 fff 034694 fff fff|coventry city: plain 6ab5e6 fff 6ab5e6 6ab5e6 fff|crystal palace: halves 1b458f c4122e 1b458f 1b458f f5c84b|everton: plain 00369c fff fff fff fff|fulham: plain fff 111 111 fff 111|hull city: stripes f5971d 111 111 f5971d 111|ipswich town: sleeves 3764a4 fff fff 3764a4 fff|leeds united: plain fff 1d428a fff fff ffcd00|liverpool: plain c8102e f6eb61 c8102e c8102e f6eb61|manchester city: plain 6cabdd fff fff 6cabdd fff|manchester united: plain da291c fbe122 fff 111 111|newcastle united: stripes 111 fff 111 111 fff|nottingham forest: plain dd0000 fff fff dd0000 fff|sunderland: stripes eb172b fff 111 111 fff|tottenham hotspur: plain fff 132257 132257 fff 132257
athletic club: stripes ee2523 fff 111 111 fff|atletico de madrid: stripes cb3524 fff 1b3d8f cb3524 1b3d8f|ca osasuna: plain c8102e 0a2342 0a2342 0a2342 0a2342|deportivo alaves: stripes 0a49a5 fff 0a49a5 0a49a5 fff|elche cf: chestband fff 05642c fff fff 05642c|fc barcelona: stripes 1d3a8a a50044 1d3a8a 1d3a8a edbb00|getafe cf: plain 005999 fff 005999 005999 fff|levante ud: stripes 2a4b9b b4053f 2a4b9b 2a4b9b fff|malaga cf: stripes 5fa8dc fff fff 5fa8dc fff|r. racing club: plain fff 0a8a42 111 fff 0a8a42|rayo vallecano: sash fff e53027 fff fff e53027|rc celta: plain 8ac3ee fff fff 8ac3ee fff|rc deportivo: stripes 2a6db5 fff 2a6db5 2a6db5 fff|rcd espanyol: stripes 1a7fd0 fff 1a7fd0 1a7fd0 fff|real betis: stripes 0bb363 fff fff 0bb363 fff|real madrid: plain fff c9a227 fff fff c9a227|real sociedad: stripes 0067b1 fff fff 0067b1 fff|sevilla fc: plain fff d4021d fff 111 d4021d|valencia cf: plain fff 111 111 fff ee7f1d|villarreal cf: plain ffe667 005187 ffe667 ffe667 005187
atalanta: stripes 1e71b8 111 111 111 fff|bologna: stripes a21c26 1a2f48 fff 1a2f48 fff|como: plain 1d4f9c fff 1d4f9c 1d4f9c fff|fiorentina: plain 5a2d91 fff 5a2d91 5a2d91 fff|frosinone: plain ffd800 004292 004292 ffd800 004292|genoa: halves a51e2c 14284b 14284b 14284b fff|inter milan: stripes 0068a8 111 111 111 fff|juventus: stripes fff 111 fff fff 111|lazio: plain 8bbfe6 fff fff fff 0b2a4a|ac milan: stripes d1121f 111 fff 111 fff|napoli: plain 12a0d7 fff fff 12a0d7 fff|parma: plain fff ffd200 fff fff 1b4094|roma: plain 8e1f2f f0bc42 8e1f2f 111 f0bc42|sassuolo: stripes 00a752 111 111 111 fff|torino: plain 8a1e03 fff fff 8a1e03 fff|udinese: stripes fff 111 111 fff 111|venezia: plain 111 f28c28 111 111 0a7a3b|cagliari: halves a5162b 0b2348 0b2348 0b2348 fff|lecce: stripes ffd100 d8232a 1f3f8f 1f3f8f fff|hellas verona: plain 003c80 ffe500 003c80 003c80 ffe500
bayern munich: plain dc052d fff dc052d dc052d fff|borussia dortmund: plain fde100 111 111 fde100 111|bayer leverkusen: plain e32221 111 e32221 e32221 111|rb leipzig: plain fff dd0741 dd0741 fff dd0741|vfb stuttgart: chestband fff e32219 fff fff e32219|eintracht frankfurt: plain 141414 e1000f 141414 141414 fff|tsg hoffenheim: plain 1c63b7 fff 1c63b7 1c63b7 fff|sc freiburg: plain d0111b 111 111 d0111b fff|mainz 05: plain c3141e fff fff c3141e fff|fc augsburg: plain fff ba3733 fff fff 46714d|werder bremen: plain 1d9053 fff fff 1d9053 fff|borussia monchengladbach: plain fff 111 fff fff 00a24f|1. fc koln: plain fff ed1c24 ed1c24 fff ed1c24|union berlin: plain d4011d ffe600 fff d4011d ffe600|hamburger sv: plain fff 0a3f86 dc1f26 0a3f86 0a3f86|schalke 04: plain 004d9d fff fff 004d9d fff|sv elversberg: plain fff 111 111 fff 111|sc paderborn 07: plain 005ca8 111 111 005ca8 fff
paris saint-germain: band 0a1f44 da291c 0a1f44 0a1f44 fff|olympique marseille: plain fff 2faee0 fff fff 2faee0|olympique lyonnais: plain fff 14387f fff fff da291c|as monaco: sash e63031 fff e63031 e63031 fff|losc lille: plain e01e13 fff 20325f e01e13 20325f|ogc nice: stripes e00a16 111 111 111 fff|stade rennais: plain e13327 111 111 111 111|rc lens: stripes fff200 e2001a 111 e2001a 111|rc strasbourg: plain 009fe3 fff fff 009fe3 fff|fc nantes: plain fcd405 00854a fcd405 fcd405 00854a|montpellier hsc: plain 1c3f7d ee7623 1c3f7d 1c3f7d ee7623|toulouse fc: plain 5d2e8c fff 5d2e8c 5d2e8c fff|stade brestois: plain ed1c24 fff fff ed1c24 fff|stade de reims: sleeves ed1c24 fff fff ed1c24 fff|fc lorient: plain f58113 111 111 f58113 111|fc metz: plain 6e0f12 fff fff 6e0f12 fff|angers sco: stripes fff 111 111 111 111|aj auxerre: plain fff 0056a5 fff fff 0056a5
galatasaray: halves a90432 fdb912 a90432 a90432 fdb912|fenerbahce: stripes 002d72 ffed00 fff 002d72 ffed00|besiktas: stripes fff 111 111 fff 111|trabzonspor: stripes 811a3c 4aa7de 811a3c 811a3c 4aa7de|basaksehir: plain f26a21 14305d f26a21 f26a21 14305d|goztepe: stripes fcd20f e2231a e2231a fcd20f e2231a|samsunspor: plain e4032e fff e4032e e4032e fff|konyaspor: plain 0a8f3c fff 0a8f3c 0a8f3c fff|caykur rizespor: stripes 0a7a3b 1277c4 0a7a3b 0a7a3b fff|kocaelispor: stripes 0b7f3a 111 111 0b7f3a fff|gaziantep fk: stripes d8141c 111 111 111 fff|alanyaspor: halves f47b20 00853f f47b20 f47b20 00853f|kasimpasa: plain 0f3e8c fff 0f3e8c 0f3e8c fff|eyupspor: stripes 5a2a82 ffdd00 5a2a82 5a2a82 ffdd00|genclerbirligi: halves d6001c 111 111 d6001c 111|erzurumspor fk: plain 1f5fae fff fff 1f5fae fff|amed sk: stripes d3161e 0c8b3f d3161e d3161e fff|corum fk: stripes d5121c 111 111 d5121c fff
canada: plain d80621 fff d80621 d80621 fff|mexico: plain 006847 ce1126 fff ce1126 fff|usa: plain fff b22234 1f2f5c fff 1f2f5c|argentina: stripes fff 75aadb 111 fff 111|bolivia: plain 0a7a36 fff fff 0a7a36 fde100|brazil: plain fedd00 009b3a 0a4da2 fff 009b3a|colombia: plain fcd116 003087 003087 ce1126 003087|ecuador: plain ffdd00 0b3a8d 0b3a8d d52b1e 0b3a8d|paraguay: stripes d52b1e fff 0038a8 0038a8 0038a8|uruguay: plain 5cbfeb 111 111 111 fff|australia: plain ffcd00 00843d 00843d fff 00843d|iran: plain fff da0000 fff fff 239f40|iraq: plain 0b8a43 fff 0b8a43 0b8a43 fff|japan: plain 0b1f6b fff 0b1f6b 0b1f6b e60012|jordan: plain fff ce1126 fff fff ce1126|qatar: plain 7a1537 fff 7a1537 7a1537 fff|saudi: plain 006c35 fff 006c35 006c35 fff|southkorea: plain e2231a 111 111 e2231a 111|uzbekistan: plain fff 0099b5 fff fff 0099b5|algeria: plain fff 006233 fff fff 006233|capeverde: plain 003893 cf2027 003893 003893 fff|egypt: plain ce1126 111 111 ce1126 fff|ghana: plain fff 111 fff fff fcd116|ivorycoast: plain ff8200 009a44 ff8200 ff8200 fff|morocco: plain c1272d 006233 006233 c1272d 006233|nigeria: plain 078a45 fff fff 078a45 fff|senegal: plain fff 00853f fff fff fdef42|southafrica: plain ffb81c 007749 007749 ffb81c 007749|tunisia: plain e70013 fff e70013 e70013 fff|cameroon: plain 007a5e ce1126 ce1126 fcd116 fcd116|costarica: plain ce1126 fff 002b7f fff 002b7f|curacao: plain 002b7f f9e814 002b7f 002b7f f9e814|haiti: plain 00209f d21034 00209f 00209f fff|honduras: plain fff 0073cf fff fff 0073cf|jamaica: plain fed100 009b3a 111 fed100 111|panama: plain da121a fff da121a da121a fff|england: plain fff 0a1f44 0a1f44 fff cf081f|france: plain 1a2a5e fff fff ed2939 ed2939|germany: plain fff 111 111 fff dd0000|netherlands: plain f36c21 111 fff f36c21 111|norway: plain ba0c2f 00205b fff 00205b 00205b|portugal: plain c4142b 046a38 046a38 c4142b 046a38|scotland: plain 0b1f4b fff fff 0b1f4b fff|spain: plain c60b1e ffc400 1a2c57 1a2c57 ffc400|sweden: plain fecc02 006aa7 006aa7 fecc02 006aa7|switzerland: plain d52b1e fff fff d52b1e fff|turkiye: plain e30a17 fff e30a17 e30a17 fff|belgium: plain c8102e 111 c8102e c8102e fdda24|italy: plain 0f52a5 fff fff 0f52a5 fff
`,gs=n=>"#"+(n.length===3?[...n].map(A=>A+A).join(""):n),ml=new Map;for(let n of Tg.trim().split(/[|\n]/)){let[A,e]=n.split(/: /),[t,i,s,r,a,o]=e.split(" ");ml.set(A,{pattern:t,main:gs(i),trim:gs(s),shorts:gs(r),socks:gs(a),accent:gs(o||s)})}function Nt(n,A){let e=new pA(n).convertLinearToSRGB(),t=new pA(A).convertLinearToSRGB();return Math.hypot((e.r-t.r)*1,(e.g-t.g)*1.2,(e.b-t.b)*.8)}function kn(n,A){return ml.get(pl(n.name))||ml.get(n.key)||{pattern:"plain",main:A.main,trim:A.trim,shorts:A.main,socks:A.main,accent:A.trim}}var Cg=(n,A,e)=>"#"+new pA(n).lerp(new pA(A),e).getHexString();function Rg(n){let A=gi(n.main)>.45,e=vi(n.trim,A?"#1b2437":"#fff")>1.6?n.trim:n.main;return A?{pattern:"plain",main:"#1b2437",trim:e,shorts:"#1b2437",socks:"#1b2437",accent:e}:{pattern:"plain",main:"#f4f5f2",trim:n.main,shorts:"#f4f5f2",socks:"#f4f5f2",accent:n.main}}var _a=n=>["stripes","halves","hoops","checks"].includes(n.pattern)?Cg(n.main,n.trim,.5):n.main;function wa(n,A){let e=(l,c)=>Nt(_a(l),_a(c))<.42||Nt(l.main,c.main)<.3,t=A;e(n,t)&&(t=Rg(A),e(n,t)&&(t={pattern:"plain",main:"#ffe14d",trim:"#1b2437",shorts:"#1b2437",socks:"#ffe14d",accent:"#1b2437"}));let i=[_a(n),n.main,_a(t),t.main,"#3f8f45"],s=["#c7f23c","#ff8a1f","#23c7d9","#8a4fd8","#2b2e35","#ff5fa2"],r=l=>Math.min(...i.map(c=>Nt(l,c))),a=s.sort((l,c)=>r(c)-r(l)),o=l=>({pattern:"plain",main:l,trim:gi(l)>.25?"#14181f":"#f2f4ee",shorts:l,socks:l,accent:l,keeper:!0});return{blue:n,red:t,blueGk:o(a[0]),redGk:o(a[1])}}function Nh(n){let[A,e,t,i]=[n.trim,n.accent,"#ffffff","#11151b"].map(s=>[vi(s,n.main),s]);return(A[0]>3?A:e[0]>3?e:t[0]>2.6?t:i)[1]}function Ma(n){let A=n.pattern==="halves",e=A?[n.main,n.trim]:[n.main],t=[n.accent,n.trim,"#ffffff","#10131a"].map(r=>[Math.min(...e.map(a=>vi(a,r))),r]),[i,s]=t.find(([r])=>r>(A?2.6:3.4))||t.sort((r,a)=>a[0]-r[0])[0];return{color:s,outline:["plain","sleeves","fade"].includes(n.pattern)&&i>3?"":gi(s)>.3?"#10131a":"#ffffff"}}var Ce=.1,Ta=.085,sn=n=>(n-Sa.x)*Ce,Ln=n=>(n-Sa.y)*Ce,Sa={x:500,y:310},Fn={box:{d:14.2,h:12.2},six:{d:5.8,h:6.8},spot:9.5,circle:7.4},xA={x:43,z:25,spot:33.5};function Hh(n){xA.x=n.w/2,xA.z=n.h/2,xA.spot=xA.x-n.spot*Ce,Sa.x=n.W/2,Sa.y=n.H/2,Fn={box:{d:n.box.d*Ce,h:n.box.h*Ce},six:{d:n.six.d*Ce,h:n.six.h*Ce},spot:n.spot*Ce,circle:n.circle*Ce}}var xs=()=>xA.x-43,Ca=()=>xA.z-25,yi={half:6.5,height:3.42,depth:3.4},gl=`
float sh1(float n){return fract(sin(n*127.1)*43758.5453);}
float sh2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float sn2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(sh2(i),sh2(i+vec2(1,0)),f.x),mix(sh2(i+vec2(0,1)),sh2(i+vec2(1,1)),f.x),f.y);}`,Oh={night:{sky:["#04070f","#101b30"],hemi:["#dfe8ff","#3c5236",.95],sun:["#fffaf0",2.35,[-16,42,26]],fill:["#dbe6ff",1.25,[22,30,-26]],env:.5,grass:1,crowd:.78,lamps:1,exposure:1.02,stars:.3,clouds:0},day:{sky:["#2c6cc0","#c4dcee"],hemi:["#e6f1ff","#56704a",1.05],sun:["#fff0d2",3.7,[-24,40,18]],fill:["#dbe8ff",.45,[20,26,-20]],env:.6,grass:1.02,crowd:1.15,lamps:0,exposure:.95,stars:0,clouds:1},dusk:{sky:["#2b4270","#eba673"],hemi:["#ffe2cc","#465838",.95],sun:["#ffd6a0",2.7,[-30,26,14]],fill:["#c5d4ff",1.05,[22,28,-24]],env:.5,grass:1,crowd:.9,lamps:.8,exposure:1,stars:0,clouds:.8}};function Bg(){let A=document.createElement("canvas");A.width=A.height=512;let e=A.getContext("2d");e.fillStyle="rgb(128,128,128)",e.fillRect(0,0,512,512),e.lineCap="round";let t=7,i=()=>(t=t*16807%2147483647)/2147483647;for(let r=0;r<15e3;r++){let a=i()*512,o=i()*512,l=5+i()*10,c=-Math.PI/2+(i()-.5)*1.5,h=Math.round(70+i()*125),f=Math.cos(c)*l,p=Math.sin(c)*l;e.strokeStyle=`rgba(${h},${h},${h},.55)`,e.lineWidth=.8+i()*1.1;for(let m of a<16?[0,512]:a>496?[0,-512]:[0])for(let g of o<16?[0,512]:o>496?[0,-512]:[0])e.beginPath(),e.moveTo(a+m,o+g),e.lineTo(a+m+f,o+g+p),e.stroke()}let s=new Qe(A);return s.wrapS=s.wrapT=kt,s.anisotropy=8,s}function Ig(){let n=new ye({color:"#fff",roughness:1,metalness:0}),A=n.userData.uniforms={uGrass:{value:1},uBlades:{value:Bg()},uHalf:{value:new RA(xA.x,xA.z)},uBox:{value:new te(Fn.box.d/2,Fn.box.h,Fn.six.d/2,Fn.six.h)},uSpot:{value:new RA(Fn.spot,Fn.circle)},uMow:{value:new RA(2*xA.x/(Math.round(xA.x/9.5)*2-1),2*xA.z/(Math.round(xA.z/8.3)*2))}};n.onBeforeCompile=t=>{Object.assign(t.uniforms,A),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=(modelMatrix*vec4(position,1.)).xz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vP;uniform float uGrass;uniform sampler2D uBlades;uniform vec2 uHalf,uSpot,uMow;uniform vec4 uBox;`+gl+`
      float ln(float d,float w,float a){return 1.-smoothstep(w-a,w+a,abs(d));}
      float box(vec2 p,vec2 c,vec2 h,float w,float a){vec2 q=abs(p-c)-h;return 1.-smoothstep(w-a,w+a,abs(max(q.x,q.y)+0.*length(max(q,0.))));}`).replace("#include <map_fragment>",`
        vec2 p=vP;float dist=length(vViewPosition);
        float a=max(fwidth(p.x),fwidth(p.y))*.75+.006,w=.064;
        bool inside=abs(p.x)<uHalf.x+.8&&abs(p.y)<uHalf.y+.8;
        // Mown stripes are the same grass bent towards or away from the viewer.
        vec2 look=normalize(cameraPosition.xz-p+vec2(.001));
        float band=smoothstep(-.05,.05,sin((p.x+uHalf.x)/uMow.x*3.14159))*2.-1.,row_=smoothstep(-.05,.05,sin((p.y+uHalf.y)/uMow.y*3.14159))*2.-1.;
        float bent=inside?.5+.5*(band*look.y*.80+row_*look.x*.45+band*.12):.42;
        float n=sn2(p*.42)*.5+sn2(p*1.9)*.3+sn2(p*vec2(7.,6.))*.2;
        float fine=texture2D(uBlades,p*.46).r,mid=texture2D(uBlades,p.yx*.117+.31).r,blades=(fine-.5)*1.5+(mid-.5)*1.1;
        vec3 g=mix(vec3(.046,.118,.026),vec3(.092,.196,.043),bent);
        g*=(.84+.30*n)*(1.+blades);g*=mix(vec3(1.),vec3(1.12,1.,.82),smoothstep(.45,.8,sn2(p*.19+4.)));
        // Worn turf: goal mouths, centre spot, the assistants' line.
        vec2 gm=vec2(abs(p.x)-uHalf.x+1.8,p.y);float worn=.75*exp(-dot(gm*vec2(.55,.24),gm*vec2(.55,.24)))+.32*exp(-dot(p,p)*.12)+.30*exp(-pow((abs(p.y)-uHalf.y-1.3)*1.7,2.));
        worn+=.22*exp(-dot((abs(p)-vec2(uHalf.x-uSpot.x,0.))*.8,(abs(p)-vec2(uHalf.x-uSpot.x,0.))*.8));g=mix(g,vec3(.150,.128,.062)*(.8+.5*mid),clamp(worn*smoothstep(.25,.72,n+.35*(mid-.4)),0.,.75));
        float l=0.;vec2 q=vec2(abs(p.x),p.y);
        l=max(l,box(p,vec2(0.),uHalf,w,a));
        l=max(l,ln(p.x,w,a)*step(abs(p.y),uHalf.y));
        l=max(l,ln(length(p)-uSpot.y,w,a));
        l=max(l,1.-smoothstep(.2-a,.2+a,length(p)));
        l=max(l,box(q,vec2(uHalf.x-uBox.x,0.),uBox.xy,w,a)*step(q.x,uHalf.x+.05));
        l=max(l,box(q,vec2(uHalf.x-uBox.z,0.),uBox.zw,w,a)*step(q.x,uHalf.x+.05));
        l=max(l,1.-smoothstep(.18-a,.18+a,length(q-vec2(uHalf.x-uSpot.x,0.))));
        l=max(l,ln(length(q-vec2(uHalf.x-uSpot.x,0.))-uSpot.y,w,a)*step(q.x,uHalf.x-uBox.x*2.));
        l=max(l,ln(length(vec2(q.x,abs(q.y))-uHalf)-1.1,w,a)*step(q.x,uHalf.x)*step(abs(q.y),uHalf.y));
        g=mix(g,vec3(.80,.83,.79)*(.80+.34*fine),clamp(l,0.,1.)*(.80+.17*smoothstep(.3,.5,fine+.12)));
        // Hard apron beyond the grass.
        float out_=max(abs(p.x)-uHalf.x-8.,abs(p.y)-uHalf.y-5.5);g=mix(g,vec3(.050,.052,.056)*(.8+.3*n),smoothstep(-.05,.05,out_));
        diffuseColor.rgb=g*uGrass;`)};let e=new NA(new ze(190+xs()*2,150+Ca()*2).rotateX(-Math.PI/2),n);return e.receiveShadow=!0,e}function Dg(){let n=document.createElement("canvas");n.width=n.height=64;let A=n.getContext("2d");A.strokeStyle="#fff",A.lineWidth=5,A.strokeRect(0,0,64,64);let e=new Qe(n);return e.wrapS=e.wrapT=kt,e.anisotropy=4,e}var Pa=class{constructor(A,e){this.side=A,this.group=new Me,this.hit={value:new te(0,1.5,0,0)};let t=new ye({color:"#f7f7f5",roughness:.35}),i=.13,s=yi.height,r=yi.half,a=yi.depth,o=(p,m,g,d,u,_=i)=>{let y=new NA(new Jt(_,_,p,14),t);y.position.set(m,g,d),u&&y.rotation.set(...u),y.castShadow=!0,this.group.add(y)};o(s,0,s/2,-r),o(s,0,s/2,r),o(r*2+i*2,0,s,0,[Math.PI/2,0,0]);for(let p of[-1,1])o(a,a/2,.05,p*r,[0,0,Math.PI/2],.05),o(1.25,.62,s,p*r,[0,0,Math.PI/2],.05),o(Math.hypot(a-1.25,s),1.25+(a-1.25)/2,s/2,p*r,[0,0,Math.atan2(a-1.25,s)],.05);o(r*2,a,.05,0,[Math.PI/2,0,0],.05),o(r*2,1.25,s,0,[Math.PI/2,0,0],.05);let l=new Se({map:e,transparent:!0,opacity:.62,side:fe,depthWrite:!1,alphaTest:.02,color:"#eef3f0"});l.onBeforeCompile=p=>{p.uniforms.uHit=this.hit,p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
uniform vec4 uHit;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float hd=distance(position,uHit.xyz);transformed.x+=uHit.w*exp(-hd*hd*.35);transformed.y-=.02*sin(position.z*4.);`)};let c=(p,m,g,d,u,_)=>{let y=[],x=[],E=[],P=p.clone(),C=p.distanceTo(m)/.24,R=p.distanceTo(d)/.24;for(let S=0;S<=_;S++)for(let B=0;B<=u;B++){let I=B/u,z=S/_;P.copy(p).lerp(m,I).lerp(d.clone().lerp(g,I),z),y.push(P.x,P.y,P.z),x.push(I*C,z*R)}for(let S=0;S<_;S++)for(let B=0;B<u;B++){let I=S*(u+1)+B;E.push(I,I+1,I+u+1,I+1,I+u+2,I+u+1)}let M=new he;M.setAttribute("position",new se(y,3)),M.setAttribute("uv",new se(x,2)),M.setIndex(E);let v=new NA(M,l);v.frustumCulled=!1,v.renderOrder=2,this.group.add(v)},h=(p,m,g)=>new k(p,m,g),f=1.25;c(h(a,0,-r),h(a,0,r),h(f,s,r),h(f,s,-r),26,9),c(h(0,s,-r),h(0,s,r),h(f,s,r),h(f,s,-r),12,2);for(let p of[-1,1])c(h(0,0,p*r),h(a,0,p*r),h(f,s,p*r),h(0,s,p*r),6,8);this.group.position.x=A*xA.x,A<0&&(this.group.rotation.y=Math.PI),this.k=0,this.t=9}strike(A,e,t){this.hit.value.set(2.2,A,this.side<0?-e:e,0),this.k=Math.min(1.3,t),this.t=0}update(A){this.t+=A,this.hit.value.w=this.t>3?0:this.k*Math.exp(-this.t*2.2)*(this.t<.12?this.t/.12:Math.cos((this.t-.12)*9)*.6+.4)}},kg=.8,ba=[1.45,1.93],Ea=2.55;function Fg(n){let A=[],e=[],t=[],i=[],s=[],r=xs(),a=Ca(),o=0,l=(m,g,d,u,_,y,x)=>{let E=A.length/3;A.push(m,_,g,d,_,u,d,_+Ea,u,m,_+Ea,g),e.push(0,0,y,0,y,Ea,0,Ea),t.push(o,o,o,o),i.push(x,x,x,x),s.push(E,E+1,E+2,E,E+2,E+3),o++},c=(m,g,d,u,_,y)=>{for(let x=0;x<g;x++){let E=d+x*_+(m==="far"||m==="near"?a:r),P=u+x*y,C=47+r+x*.3,R=26+a+x*.3;if(m==="far")l(-C,-E,C,-E,P,2*C,0);else if(m==="near")l(C,E,-C,E,P,2*C,0);else{let M=m==="left"?-1:1;l(M*E,M<0?R:-R,M*E,M<0?-R:R,P,2*R,M)}}},h=new Xe({uniforms:n,vertexShader:`
      attribute float row,side;varying vec2 vU;varying float vRow,vSide,vX,vFog;
      void main(){vU=uv;vRow=row;vSide=side;vX=position.x;vec4 mv=modelViewMatrix*vec4(position,1.);vFog=-mv.z;gl_Position=projectionMatrix*mv;}`,fragmentShader:`
      varying vec2 vU;varying float vRow,vSide,vX,vFog;uniform float uTime,uBlue,uRed,uLight,uReady,uMist,uAway;uniform vec3 uC[4],uHaze;uniform sampler2D uPeople;`+gl+`
      const float SEAT=${kg.toFixed(2)};
      vec3 cloth(float t,float h,float away){
        vec3 m=mix(uC[0],uC[2],away),k=mix(uC[1],uC[3],away);
        if(t<.44)return m;if(t<.58)return k;if(t<.70)return vec3(.028,.030,.036);if(t<.78)return vec3(.035,.055,.11);if(t<.85)return vec3(.20,.21,.22);if(t<.91)return vec3(.62,.62,.60);return mix(vec3(.10,.17,.28),vec3(.26,.18,.10),step(.5,h));
      }
      // One seat: colour and coverage of whoever sits or stands there.
      vec4 person(float cell,float row,vec2 at,vec2 dx,vec2 dy){
        float h=sh2(vec2(cell,row)),h2=sh2(vec2(cell+31.,row*1.7)),h3=sh2(vec2(row+5.,cell*.7));if(h>.955||vSide>1.5&&h>.8)return vec4(0.);
        float away=vSide>.5||(vSide<.5&&vX>uAway+(h3-.5)*8.)?1.:0.;if(vSide>1.5)away=0.;
        float mood=vSide>1.5?0.:mix(uBlue,uRed,away),up=smoothstep(.0,.16,mood-.16-.42*h2),beat=uTime*(4.6+h*2.4)+h2*6.283;
        float party=step(.5,up)*step(.35,fract(h3*7.3+floor(uTime*.33+h*3.)*.37)),pose=up<.5?(h3<.10+mood*.3?1.:0.):party>.5?2.:1.;
        float y=at.y-.52*up-party*.16*abs(sin(beat))-.012*sin(uTime*1.4+h*20.),x=(at.x-(h-.5)*.13)/${ba[0]}+(pose>1.5?.03*sin(beat*.5):0.);
        vec2 q=vec2((h3>.5?x:-x)+.5,y/${ba[1]});vec3 legs=vec3(.02,.024,.034);
        if(q.y<0.)return vec4(legs,up*step(abs(x),.17));
        q=clamp(q,vec2(.015,.012),vec2(.985,.988));float who=floor(h2*12.);
        vec2 t=vec2((who+q.x)/12.,1.-(pose+1.-q.y)/6.),k=vec2(1./(12.*${ba[0]}),1./(6.*${ba[1]}));
        vec4 body=textureGrad(uPeople,t,dx*k,dy*k);float shirt=textureGrad(uPeople,t-vec2(0.,.5),dx*k,dy*k).r;
        vec3 c=body.rgb*body.rgb*vec3(1.02,.94,.88)+shirt*shirt*1.2*(vSide>1.5?vec3(.03,.035,.045):cloth(sh2(vec2(cell*1.9,row+2.)),h,away));
        return vec4(c*(.72+.5*h3),body.a);
      }
      void main(){
        float row=floor(vRow+.5),u=vU.x/SEAT,cell=floor(u);vec2 at=vec2((fract(u)-.5)*SEAT,vU.y),dx=dFdx(vU),dy=dFdy(vU);
        float along=vSide<1.5?mod(vU.x+6.5,13.):6.,stair=1.-step(1.45,along),side_=at.x<0.?-1.:1.;
        vec3 seat=mix(uC[0],uC[2],vSide>.5?1.:0.)*.30+.012;vec4 c=vec4(0.);
        if(stair>.5){ // steps with a painted edge and a hand rail
          float rail=step(abs(along-.72),.035)*step(vU.y,1.35);c=vec4(mix(vec3(.10,.105,.11)*(.6+.5*step(vU.y,.33)),vec3(.5,.5,.48),max(rail,step(.36,vU.y)*step(vU.y,.42))),step(vU.y,.42)+rail);
        }else{
          float back=step(abs(at.x),.31)*step(vU.y,.56+.05*(1.-pow(abs(at.x)/.31,4.)));if(vSide<1.5)c=vec4(seat*(.35+.9*vU.y),back);if(vU.y<.2&&vSide<1.5)c=vec4(vec3(.018),1.);
          if(uReady>.5){
            vec4 b=person(cell+side_,row,vec2(at.x-side_*SEAT,at.y),dx,dy);float other=mod(vU.x+6.5-side_*-SEAT,13.);if(other>1.45+SEAT*.5||vSide>1.5)c=mix(c,vec4(b.rgb,1.),smoothstep(.35,.6,b.a));
            b=person(cell,row,at,dx,dy);if(along>1.45+SEAT*.3||vSide>1.5)c=mix(c,vec4(b.rgb,1.),smoothstep(.35,.6,b.a));
          }
        }
        if(c.a<.5)discard;
        float tier=vRow<0.?0.:mod(row,30.),shade=vSide>1.5?1.:tier<15.?mix(1.08,.62,tier/15.):mix(.80,.42,(tier-15.)/15.);shade*=.62+.38*smoothstep(0.,1.1,vU.y);
        float flash=step(.99965,sh2(vec2(cell*1.3,row+floor(uTime*5.)*.37)))*step(.25,max(uBlue,uRed));
        gl_FragColor=vec4(mix(c.rgb*shade*uLight,uHaze,smoothstep(50.,190.,vFog)*uMist)+flash*vec3(1.6,1.7,2.),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),f=new Me,p=()=>{let m=new he,g=(u,_,y)=>m.setAttribute(u,new se(_.splice(0),y));g("position",A,3),g("uv",e,2),g("row",t,1),g("side",i,1),m.setIndex(s.splice(0)),o=0;let d=new NA(m,h);return d.frustumCulled=!1,f.add(d),d};c("far",15,33.5,1.45,1.05,.66),c("far",15,50.5,14.05,1,.82),p(),c("left",15,54.5,1.45,1.05,.66),c("left",13,71.5,14.05,1,.82),p(),c("right",15,54.5,1.45,1.05,.66),c("right",13,71.5,14.05,1,.82),p();for(let m of[-1,1])for(let g of[-1,1])l(m*(48.4+r),g*(m<0?15:9.4),m*(48.4+r),g*(m<0?9.4:15),-.35,5.6,2);for(let m of[-10,10])l(m-4.6,-31.3-a,m+4.6,-31.3-a,.1,9.2,2);return p(),c("near",15,33.5,1.45,1.05,.66),c("near",15,50.5,14.05,1,.82),f.near=p(),f.near.visible=!1,f}function Lg(){let n=document.createElement("canvas");n.width=512,n.height=256;let A=new Qe(n);A.colorSpace=me,A.anisotropy=4;let e=null,t=null,i="";return{material:new Se({map:A}),dress(s,r){e=s,t=r,i=""},show(s){let r=[s.teams.blue.short,s.teams.red.short,s.score.blue,s.score.red,s.clock].join();if(r===i||!e)return;i=r;let a=n.getContext("2d");a.textAlign="center",a.textBaseline="middle",["blue","red"].forEach((o,l)=>{a.fillStyle=e[o].main,a.fillRect(l*256,0,256,188),a.fillStyle=t[l],a.font="800 62px Anybody,Arial,sans-serif",a.fillText(s.teams[o].short,128+l*256,40,220),a.font="800 124px Anybody,Arial,sans-serif",a.fillText(s.score[o],128+l*256,132)}),a.fillStyle="#fff",a.fillRect(254,0,4,188),a.fillStyle="#0c0f14",a.fillRect(0,188,512,68),a.fillStyle="#fff",a.font="700 42px Anybody,Arial,sans-serif",a.fillText(s.clock,256,225,480),a.fillStyle="rgba(0,0,0,.16)";for(let o=0;o<256;o+=4)a.fillRect(0,o,512,1);A.needsUpdate=!0}}}function Ug(n,A,e){let t=xs(),i=Ca(),s=new Me,r=new Me,a=new ye({color:"#3b4046",roughness:.95}),o=new ye({color:"#14171b",roughness:.8,side:fe}),l=new ye({color:"#5b6167",roughness:.6,metalness:.2,side:fe}),c=(y,x,E,P,C,R,M,v,S=s)=>{let B=new NA(new xt(y,E,x),v);return B.position.set(P,C,R),B.rotation.y=M||0,S.add(B),B},h=(y,x,E,P,C,R,M)=>{let v=new he,S=[[-y,E,x],[y,E,x],[y,C,P],[-y,C,P]].flatMap(B=>R(...B));v.setAttribute("position",new se(S,3)),v.setIndex([0,1,2,0,2,3]),v.computeVertexNormals(),M.add(new NA(v,o))},f=l.clone();f.color.set("#8b9197");let p=[],m=new ye({color:"#9aa1a8",roughness:.4,metalness:.5}),g=new ye({color:"#bcd0da",roughness:.15,transparent:!0,opacity:.3,side:fe,depthWrite:!1});for(let y of[-10,10]){let x=new NA(new Jt(2.1,2.1,9.6,16,1,!0,Math.PI*.5,Math.PI*.62).rotateZ(Math.PI/2),g);x.position.set(y,.6,-31.2-i),x.rotation.x=-1.1,s.add(x);for(let E of[-4.8,4.8])c(.08,2,2.3,y+E,1.15,-31.7-i,0,g);c(9.6,.5,.5,y,.3,-31.9-i,0,o),c(9.7,.1,.1,y,2.65,-31-i,0,m)}let d=new NA(new ze(4.6,1.75),new Se({color:"#050608"}));d.position.set(0,.87,-32.6-i),s.add(d),c(5,.16,.5,0,1.8,-32.4-i,0,a);for(let y of[-2.4,2.4])c(.2,1.75,.5,y,.87,-32.4-i,0,a);for(let[y,x,E,P]of[["far",56+t,i,s],["near",56+t,i,r],["left",34+i,21+t,s],["right",34+i,21+t,s]]){let C=y==="left"||y==="right",R=(I,z,V)=>y==="far"?[I,z,-V-E]:y==="near"?[I,z,V+E]:[y==="left"?-V-E:V+E,z,I],M=C?Math.PI/2:0,v=(I,z,V,N,K,Q,eA)=>{let tA=R(N,K,Q);return c(I,z,V,tA[0],tA[1],tA[2],M,eA,P)};h(x,33.2,.9,49.2,11.2,R,P),h(x,50.2,13.6,66,26.4,R,P),v(x*2,.4,1.7,0,.85,32.9,a),v(x*2,.5,2.1,0,12.7,49.9,a),v(x*2,.5,34,0,16,67,o);let S=(I,z,V,N,K,Q)=>{let eA=new ze(I,z),tA=eA.attributes.uv;for(let HA=0;HA<tA.count;HA++)tA.setX(HA,tA.getX(HA)*I/Q);let nA=new NA(eA,K),CA=R(0,V,N);nA.position.set(...CA),nA.rotation.y=y==="far"?0:y==="near"?Math.PI:y==="left"?Math.PI/2:-Math.PI/2,P.add(nA)};S(x*2,1.25,12.75,49.62,n,44),S(x*2,1.35,.92,32.68,A,48);for(let I=-x;I<=x;I+=2.4)v(.05,.05,.8,I,2.05,32.8,m);v(x*2,.06,.06,0,2.45,32.8,m),v(x*2,.06,.06,0,14.4,49.8,m);let B=v(x*2+8,25,.5,0,32.4,55.5,l);y==="far"&&(B.rotation.x=.06),y==="near"&&(B.rotation.x=-.06),C&&(B.rotation.z=y==="left"?-.06:.06),v(x*2+8,.5,1.6,0,31.6,43.2,l);for(let I=-x+4;I<=x;I+=8.5)v(.3,23,1.1,I,31.3,55,f);for(let I of[48,55,62])v(x*2+6,.3,.3,0,31,I,f);for(let I=-x+6;I<=x-6;I+=8.2)p.push([...R(I,30.7,42.8),M,y]);for(let I=-x+4;I<=x;I+=17)v(.35,.35,20,I,22,60,l)}let u=new ye({color:"#4a5056",roughness:.9}),_=new Se({color:"#c9b68c"});for(let y of[-1,1])for(let x of[-1,1]){let E=x>0?r:s,P=new Me;P.position.set(y*(67.5+t),0,x*(45.5+i)),P.lookAt(y*t,0,x*i),E.add(P);let C=(R,M,v,S,B,I,z)=>c(R,M,v,S,B,I,0,z,P);C(34,1,27,0,13.5,0,u),C(34,1.6,.8,0,27.3,.2,l);for(let R=-16;R<=16;R+=4)C(.22,.3,27,R,13.5,.6,o);for(let R of[5,9.5,14])C(5.5,.1,.5,x<0?-11:0,R,.56,_);if(x<0){C(16,.6,8.4,0,20,.9,o);let R=new NA(new ze(15.2,7.6),e);R.position.set(0,20,1.25),P.add(R)}}return{group:s,near:r,lamps:p,glowing:[l,f,u]}}function zg(){let n=document.createElement("canvas");n.width=n.height=128;let A=n.getContext("2d"),e=A.createRadialGradient(64,64,2,64,64,64);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.12,"rgba(236,244,255,.75)"),e.addColorStop(.4,"rgba(190,215,255,.16)"),e.addColorStop(1,"rgba(180,205,255,0)"),A.fillStyle=e,A.fillRect(0,0,128,128),new Qe(n)}function Ng(){let n=document.createElement("canvas");n.width=2048,n.height=64;let A=new Qe(n);A.wrapS=kt,A.colorSpace=me,A.anisotropy=8;let e=new Se({map:A,toneMapped:!1}),t=new ye({color:"#15191f"}),i=new Me,s=xs(),r=Ca(),a=(f,p,m,g)=>{let u=new ze(f,1.15),_=u.attributes.uv;for(let E=0;E<_.count;E++)_.setX(E,_.getX(E)*f/36);let y=new NA(u,e);y.position.set(p,1.15/2+.05,m),y.rotation.y=g,i.add(y);let x=new NA(new xt(f,1.15+.1,.2),t);x.position.set(p-Math.sin(g)*.12,1.15/2,m-Math.cos(g)*.12),x.rotation.y=g,x.castShadow=!0,i.add(x)};a(90+s*2,0,-29.2-r,0);for(let f of[-1,1])for(let p of[-1,0,1])a(p?20+r:12,f*(49.4+s),p*(17.6+r/2),-f*Math.PI/2);let o=(f,p)=>{let m=n.getContext("2d"),g=[["Mini Saha","#11151b","#ffffff"],[f[0],...p[0]],["Mini Saha","#ffffff","#11151b"],[f[1],...p[1]]],d=2048/g.length;g.forEach(([u,_,y],x)=>{m.fillStyle=_,m.fillRect(x*d,0,d,64),m.fillStyle=y,m.font="800 48px Anybody,Arial,sans-serif",m.textAlign="center",m.textBaseline="middle",m.fillText(u,x*d+d/2,35,d-40)}),m.fillStyle="rgba(0,0,0,.16)";for(let u=0;u<64;u+=4)m.fillRect(0,u,2048,1);A.needsUpdate=!0},l=document.createElement("canvas");l.width=2048,l.height=58;let c=new Qe(l);return c.wrapS=kt,c.colorSpace=me,c.anisotropy=4,{group:i,write:o,hang:(f,p)=>{let m=l.getContext("2d");m.fillStyle="#33383d",m.fillRect(0,0,2048,58);let g=20;[[f[0],0,520],["",0,150],["Mini Saha",-1,300],[f[0],1,420],["",1,120],[f[0].slice(0,1),0,90],["",0,240]].forEach(([d,u,_])=>{let[y,x]=u<0?["#e9e9e4","#16191d"]:u?[p[0][2],p[0][3]]:p[0];if(m.save(),m.translate(g,3),m.rotate((g%7-3)*.0012),m.fillStyle=y,m.fillRect(0,0,_,50),m.fillStyle=x,d)m.font="800 40px Anybody,Arial,sans-serif",m.textAlign="center",m.textBaseline="middle",m.fillText(d,_/2,27,_-24);else for(let E=0;E<_;E+=40)m.fillRect(E,0,20,50);m.fillStyle="rgba(0,0,0,.10)";for(let E=0;E<_;E+=57)m.fillRect(E,0,12,50);m.restore(),g+=_+24}),c.needsUpdate=!0},texture:A,material:e,cloth:new ye({map:c,roughness:.95})}}function Og(n,A){let e=new Lt,t=(r,a,o,l,c,h,f=fe)=>{let p=new NA(r,new Se({color:new pA(a).multiplyScalar(o),side:f}));return p.position.set(l,c,h),e.add(p),p};if(t(new yn(60,16,10),A.lamps?"#28344a":A.sky[1],A.lamps?1:1.5,0,0,0,Ie),t(new xn(50,24).rotateX(-Math.PI/2),"#3f6b36",.8,0,-1,0),t(new Jt(40,32,16,20,1,!0),"#3a3f46",1,0,7,0),A.lamps)for(let[r,a]of[[0,-34],[0,34],[-34,0],[34,0]])t(new xt(r?1:44,2.2,r?44:1),"#fff8ec",11*A.lamps,r,21,a);let i=new ui(n),s=i.fromScene(e,.02,.1,100);return i.dispose(),e.traverse(r=>{r.geometry?.dispose(),r.material?.dispose()}),s}function Hg(){let n=new ye({color:"#fff",roughness:.38});n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=normalize(position);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <map_fragment>",`
        vec3 o=normalize(vO);float b1=-1.,b2=-1.;vec3 v1=vec3(0.);
        for(int i=0;i<12;i++){float s1=mod(float(i),2.)<.5?1.:-1.,s2=mod(floor(float(i)/2.),2.)<.5?1.:-1.;vec3 v=vec3(0.,s1,s2*1.618034);int ax=i/4;v=ax==0?v:ax==1?v.zxy:v.yzx;v=normalize(v);float d=dot(o,v);if(d>b1){b2=b1;b1=d;v1=v;}else if(d>b2)b2=d;}
        vec3 t=normalize(cross(v1,abs(v1.y)<.9?vec3(0,1,0):vec3(1,0,0))),e=o-v1*b1;float an=atan(dot(e,cross(v1,t)),dot(e,t));
        float edge=.927+.012*cos(an*5.);float pent=smoothstep(edge-.006,edge+.006,b1);
        float seam=(1.-smoothstep(.0,.014,abs(b1-b2)))*(1.-pent)*.55;
        diffuseColor.rgb=mix(mix(vec3(.93,.94,.92),vec3(.30,.32,.33),seam),vec3(.035,.045,.07),pent);`)};let A=new NA(new yn(1,28,20),n);return A.castShadow=!0,A}var vs=class{constructor(A){this.world=A;let e=this.root=new Me;A.add(e),this.time=0,this.crowdUniforms={uTime:{value:0},uBlue:{value:.1},uRed:{value:.1},uLight:{value:.6},uReady:{value:0},uPeople:{value:null},uHaze:{value:new pA("#1a2333")},uMist:{value:.5},uAway:{value:27+xs()},uC:{value:[0,1,2,3].map(()=>new pA("#fff"))}},this.ground=Ig(),e.add(this.ground);let t=Dg();this.goals={"-1":new Pa(-1,t),1:new Pa(1,t)},e.add(this.goals[-1].group,this.goals[1].group),this.crowd=Fg(this.crowdUniforms),e.add(this.crowd),this.boards=Ng(),e.add(this.boards.group),this.screen=Lg();let i=Ug(this.boards.material,this.boards.cloth,this.screen.material);this.glowing=i.glowing,e.add(i.group,i.near),this.near=i.near,i.near.visible=!1;let s=new jt(new ze(4.6,1.1),new Se({color:"#fff",side:fe,toneMapped:!1}),i.lamps.length),r=new xe,a=this.nearLamps=new jt(s.geometry,s.material,i.lamps.length),o=0,l=0,c=new ii({map:zg(),transparent:!0,depthWrite:!1,blending:es,toneMapped:!1});this.halos=new Me,this.nearHalos=new Me,i.lamps.forEach(([f,p,m,g,d],u)=>{if(r.position.set(f,p,m),r.lookAt(0,6,0),r.updateMatrix(),d==="near"?a.setMatrixAt(l++,r.matrix):s.setMatrixAt(o++,r.matrix),u%2===0){let _=new Vi(c);_.position.set(f*.995,p,m*.995),_.scale.setScalar(15),(d==="near"?this.nearHalos:this.halos).add(_)}}),s.count=o,a.count=l,a.visible=!1,s.frustumCulled=a.frustumCulled=!1,this.lamps=s,this.halo=c,e.add(s,a,this.halos,this.nearHalos),this.flags=[];let h=new ye({color:"#f2e54a"});this.flagMat=new ye({color:"#e5283c",side:fe});for(let f of[-1,1])for(let p of[-1,1]){let m=new NA(new Jt(.045,.045,2.3,8),h);m.position.set(f*xA.x,1.15,p*xA.z),m.castShadow=!0;let g=new NA(new ze(.8,.52,8,1).translate(.4,0,0),this.flagMat);g.position.set(f*xA.x,2,p*xA.z),g.castShadow=!0,e.add(m,g),this.flags.push(g)}this.sky=new NA(new yn(300,24,16),new Xe({side:Ie,depthWrite:!1,uniforms:{a:{value:new pA},b:{value:new pA},stars:{value:0},clouds:{value:0}},vertexShader:"varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 v;uniform vec3 a,b;uniform float stars,clouds;"+gl+`void main(){float h=clamp(v.y*1.5,0.,1.);vec3 c=mix(b,a,pow(h,.55));vec2 g=vec2(atan(v.z,v.x)*70.,v.y*90.);c+=stars*step(.9965,sh2(floor(g)))*(1.-smoothstep(.1,.45,length(fract(g)-.5)))*.8*h;if(clouds>0.&&v.y>.02){vec2 k=v.xz/(v.y+.18)*1.7;float f=sn2(k)*.5+sn2(k*2.1+3.)*.27+sn2(k*4.3+7.)*.15+sn2(k*9.1)*.08;c=mix(c,mix(b,vec3(1.),.72),smoothstep(.48,.78,f)*clouds*smoothstep(.02,.25,v.y)*.85);}gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`})),e.add(this.sky),this.hemi=new wn,this.sun=new $t,this.fill=new $t,e.add(this.hemi,this.sun,this.sun.target,this.fill),this.sun.castShadow=!0,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.04,this.ball=Hg(),e.add(this.ball),this.setTime("night")}setTime(A){let e=this.preset=Oh[A]||Oh.night,t=this.sky.material.uniforms;t.a.value.set(e.sky[0]),t.b.value.set(e.sky[1]),t.stars.value=e.stars,t.clouds.value=e.clouds,this.crowdUniforms.uHaze.value.set(e.sky[1]).multiplyScalar(e.lamps===1?1.1:.5),this.crowdUniforms.uMist.value=e.lamps===1?.5:.26,this.hemi.color.set(e.hemi[0]),this.hemi.groundColor.set(e.hemi[1]),this.hemi.intensity=e.hemi[2],this.sun.color.set(e.sun[0]),this.sun.intensity=e.sun[1],this.fill.color.set(e.fill[0]),this.fill.intensity=e.fill[1],this.fill.position.set(...e.fill[2]),this.ground.material.userData.uniforms.uGrass.value=e.grass,this.crowdUniforms.uLight.value=e.crowd;for(let[i,s]of this.glowing.entries())s.emissive.copy(s.color).multiply(new pA(e.lamps?"#dfe6ee":"#cfe0d0")),s.emissiveIntensity=(e.lamps?.1:.2)*(i===1?1.5:1);this.halo.opacity=.75*e.lamps,this.lamps.material.color.setScalar(e.lamps?1:.55)}setTeams(A,e,t){let i=this.crowdUniforms.uC.value;i[0].set(A.blue.main),i[1].set(A.blue.trim),i[2].set(A.red.main),i[3].set(A.red.trim);for(let r of i).2126*r.r+.7152*r.g+.0722*r.b<.012&&r.addScalar(.02);let s=[[A.blue.main,t[0],A.blue.trim,A.blue.main],[A.red.main,t[1]]];this.boards.write(e,s),this.boards.hang(e,s),this.screen.dress(A,t),this.flagMat.color.set(A.blue.main)}showNear(A){this.near.visible=this.crowd.near.visible=this.nearHalos.visible=this.nearLamps.visible=A}setPeople(A){this.crowdUniforms.uPeople.value=A,this.crowdUniforms.uReady.value=1}reflect(A,e){let t=e?this.preset:null;this.mirror!==t&&(this.mirror=t,this.env?.dispose(),this.env=e?Og(A,this.preset):null,this.world.environment=this.env?.texture||null,this.world.environmentIntensity=this.preset.env,this.hemi.intensity=this.preset.hemi[2]*(e?1:1.6))}focus(A,e,t){let i=this.sun,s=this.preset.sun[2],r=i.shadow.camera,a=t/64;A=Math.round(A/a)*a,e=Math.round(e/a)*a,i.target.position.set(A,0,e),i.position.set(A+s[0],s[1],e+s[2]),r.right!==t&&(r.left=-t,r.right=t,r.top=t*.8,r.bottom=-t*.8,r.near=5,r.far=110,r.updateProjectionMatrix())}update(A){this.time+=A;let e=this.crowdUniforms;e.uTime.value=this.time,this.boards.texture.offset.x=(this.boards.texture.offset.x+A*.02)%1;for(let[t,i]of this.flags.entries()){let s=i.geometry.attributes.position;for(let r=0;r<s.count;r++){let a=s.getX(r);s.setZ(r,Math.sin(a*7-this.time*7+t)*.09*a)}s.needsUpdate=!0,i.rotation.y=.5+Math.sin(this.time*.6+t)*.25}this.goals[-1].update(A),this.goals[1].update(A)}};var Ms=Math.PI*2,SA=(n,A,e)=>n<A?A:n>e?e:n,KA=(n,A,e)=>n+(A-n)*e,Ra=n=>(n=(n+Math.PI)%Ms,n<0?n+Math.PI:n-Math.PI),ys=n=>(n=SA(n,0,1),n*n*(3-2*n)),wi=(n,A)=>1-Math.exp(-n*A),vl=n=>n==="blue"?"red":"blue",_s={low:{ratio:1,shadow:0,lod:[2,2,1],referee:!1,crowd:!0,aa:!1},medium:{ratio:1.5,shadow:1024,lod:[2,1,1],referee:!0,crowd:!0,aa:!0},high:{ratio:2,shadow:2048,lod:[1,1,0],referee:!0,crowd:!0,aa:!0}},Gh={tv:{reach:19.5,up:28,fov:26,follow:.62},close:{reach:14.5,up:20,fov:30,follow:.8},wide:{reach:28.5,up:36,fov:27,follow:.45}},xl=(n,A,e,t,i)=>{let s=2/t,r=s*i,a=1/(1+r+.48*r*r+.235*r*r*r),o=n["v"+A]||0,l=n[A]-e,c=(o+s*l)*i;n["v"+A]=(o-s*c)*a,n[A]=e+(l+c)*a},ws=12,_i=170,Ba=1/30,yl=72,Ia=yl+4,ge=new k,ka=new k,Da=new Ye,Fa=class{constructor(A,e,t,i,s,r,a){this.key=e,this.team=t,this.role=i,this.look=s,this.seed=xi("move"+e)(),this.index=a,this.human=new pi(A.assets,A.align,s,r),this.anim=new mi(this.seed),this.group=this.human.group,this.group.visible=!1,A.scene.add(this.group),this.x=this.z=0,this.vx=this.vz=0,this.fresh=!0,this.left=this.seed<.24,this.decal=r.decal,this.lockT=0,this.lockYaw=0,this.ring=null,this.temp=new Float32Array(yl),this.setback=0,this.known=s.known}place(A,e,t){this.x=A,this.z=e,this.vx=this.vz=0,t!==void 0&&(this.anim.yaw=t,this.lockT=0),this.fresh=!1}play(A,e={}){this.anim.play(A,e)}face(A,e){this.lockYaw=A,this.lockT=e}step(A,e,t,i,s){this.fresh&&this.place(t,i,s.yaw);let r=Math.hypot(t-this.x,i-this.z)>2.4+A*26,a=0;if(r&&!s.free&&(this.place(t,i,s.yaw),this.anim.action=null,a=1),A>0){let p=s.free?1:wi(30,A),m=KA(this.x,t,p),g=KA(this.z,i,p),d=wi(16,A);this.vx=KA(this.vx,(m-this.x)/A,d),this.vz=KA(this.vz,(g-this.z)/A,d),this.x=m,this.z=g}this.lockT=Math.max(0,this.lockT-A);let o=this.lockT>0?this.lockYaw:s.yaw,l=s.ball,c=o,h=0;if(l){let p=l.x-this.x,m=l.z-this.z,g=Math.hypot(p,m);g>.3&&(c=Math.atan2(p,m)),h=SA(Math.atan2(1.6*e-l.y,g+.4)*.75,-.5,.6)}let f=this.anim.update(A,{vx:this.vx/e,vz:this.vz/e,face:o,turnRate:this.lockT>0?20:s.turnRate||12,lookYaw:c,lookPitch:h,crouch:s.crouch,poses:s.poses,mirrorPose:s.mirrorPose});return this.human.apply(f),this.sync(e),a}sync(A){this.group.position.set(this.x-Math.sin(this.anim.yaw)*this.setback,0,this.z-Math.cos(this.anim.yaw)*this.setback),this.group.rotation.y=this.anim.yaw,this.group.scale.setScalar(A)}hands(A){return this.group.updateWorldMatrix(!0,!0),this.human.bones[lA.handL].getWorldPosition(A),this.human.bones[lA.handR].getWorldPosition(ka),A.add(ka).multiplyScalar(.5)}dispose(A){A.remove(this.group),this.human.dispose(),this.decal?.dispose()}},La=class{constructor(A,e={}){this.host=A,this.options={quality:"auto",camera:"tv",cinema:!0,...e},this.canvas=document.createElement("canvas"),this.canvas.id="game3d",this.canvas.setAttribute("aria-hidden","true"),this.overlay=document.createElement("canvas"),this.overlay.id="game3dInfo",this.overlay.setAttribute("aria-label","\xDC\xE7 boyutlu futbol sahas\u0131"),A.append(this.canvas,this.overlay),this.g=this.overlay.getContext("2d");let t=matchMedia("(pointer:coarse)").matches;this.level=this.options.quality==="auto"?t||(navigator.hardwareConcurrency||4)<6?"medium":"high":this.options.quality,this.renderer=new ma({canvas:this.canvas,antialias:_s[this.level].aa,powerPreference:"high-performance"}),this.renderer.toneMapping=Rr,this.renderer.shadowMap.type=wr,this.renderer.info.autoReset=!0,this.lost=!1,this.canvas.addEventListener("webglcontextlost",i=>{i.preventDefault(),this.lost=!0}),this.canvas.addEventListener("webglcontextrestored",()=>{this.lost=!1}),this.scene=new Lt,this.camera=new Be(26,16/9,.3,700),this.stadiums={},this.stadium=this.stadiums["86x50"]=new vs(this.scene),this.ground="86x50",this.actors=new Map,this.queue=[],this.S=1.45,this.last=0,this.prev={},this.cam={x:0,z:0,reach:20,shake:0},this.fade=0,this.ratio=1,this.slow=0,this.samples=[],this.ball={x:0,y:0,z:0,spin:0},this.history=[],this.lag=0,this.excite={blue:.12,red:.12},this.cine=null,this.mood=null,this.ring={head:0,size:0,t:0,actors:[],ball:new Float32Array(_i*7)},this.marks(),this.applyLevel(),this.eye=new k(0,22,42),this.aim=new k}async load(){return await Promise.all(["800 condensed 20px Anybody","600 16px Archivo"].map(A=>document.fonts?.load(A,"\u015E\u011F 0\u20139").catch(()=>0))),this.assets=await Ch(window.MINISAHA_PLAYERS3D),this.align=Rh(this.assets),this.stadium.setPeople(this.assets.textures.crowd),this}settle(A){var s;let e=A.w+"x"+A.h;if(e===this.ground)return;this.ground=e,Hh(A);let t=this.stadium,i=t.sun.shadow;i.map?.dispose(),i.map=null,this.stadium=(s=this.stadiums)[e]||(s[e]=new vs(this.scene));for(let r of Object.values(this.stadiums))r.root.visible=r===this.stadium;t.env?.dispose(),t.env=null,t.mirror=void 0,this.assets&&this.stadium.setPeople(this.assets.textures.crowd),this.offside.scale.z=xA.z/25,this.matchup="",this.path.length=0,this.applyLevel()}applyLevel(){let A=_s[this.level];this.renderer.shadowMap.enabled=!!A.shadow,this.ratio=1,this.samples=[];let e=this.stadium.sun.shadow;A.shadow&&e.mapSize.x!==A.shadow&&(e.mapSize.set(A.shadow,A.shadow),e.map?.dispose(),e.map=null),this.stadium.sun.castShadow=!!A.shadow,this.scene.traverse(t=>{if(t.material)for(let i of[].concat(t.material))i.needsUpdate=!0})}setOptions(A){if(Object.assign(this.options,A),A.quality){let e=A.quality==="auto"?this.level:A.quality;e!==this.level&&(this.level=e,this.applyLevel())}}marks(){let A=(a,o,l,c)=>{let h=new NA(new Ki(a,o,48).rotateX(-Math.PI/2),new Se({color:l,transparent:!0,opacity:c,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return h.position.y=.03,h.visible=!1,h.renderOrder=1,this.scene.add(h),h};this.selectRing=A(.78,.95,"#ffffff",1),this.pressRing=A(.7,.84,"#ffffff",.55),this.targetRing=A(.95,1.2,"#ffd400",1),this.dropRing=A(.62,.8,"#ffd400",1),this.dropDot=A(0,.16,"#ffd400",1),this.ballShade=new NA(new xn(1,24).rotateX(-Math.PI/2),new Se({color:"#000",transparent:!0,opacity:.4,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),this.ballShade.renderOrder=1,this.scene.add(this.ballShade);let e=new he,t=[];for(let a=0;a<ws-1;a++){let o=a*2;t.push(o,o+1,o+2,o+1,o+3,o+2)}e.setAttribute("position",new ie(new Float32Array(ws*6),3)),e.setAttribute("color",new ie(new Float32Array(ws*8),4)),e.setIndex(t),this.streak=new NA(e,new Se({color:"#ffffff",vertexColors:!0,transparent:!0,depthWrite:!1,side:fe,toneMapped:!1})),this.streak.frustumCulled=!1,this.streak.visible=!1,this.streak.renderOrder=2,this.scene.add(this.streak),this.path=[],this.offside=new NA(new ze(.35,50).rotateX(-Math.PI/2),new Se({color:"#ffd34d",transparent:!0,depthWrite:!1,toneMapped:!1})),this.offside.position.y=.04,this.offside.visible=!1,this.scene.add(this.offside);let i=a=>{let l=document.createElement("canvas");l.width=l.height=256;let c=l.getContext("2d");if(a)for(let f of[.5,2.2,3.7,5.3]){c.save(),c.translate(256/2,256/2),c.rotate(f);let p=c.createLinearGradient(0,0,256*.47,0);p.addColorStop(0,"rgba(0,0,0,.34)"),p.addColorStop(.7,"rgba(0,0,0,.18)"),p.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=p,c.filter="blur(3px)",c.beginPath(),c.moveTo(0,-5),c.quadraticCurveTo(256*.2,-15,256*.36,-9),c.arc(256*.42,0,8,-1.6,1.6),c.quadraticCurveTo(256*.2,15,0,5),c.fill(),c.restore()}let h=c.createRadialGradient(256/2,256/2,1,256/2,256/2,256*.13);return h.addColorStop(0,"rgba(0,0,0,.6)"),h.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=h,c.fillRect(0,0,256,256),new Qe(l)};this.shades=[i(!1),i(!0)],this.blobs=new jt(new ze(1,1).rotateX(-Math.PI/2),new Se({map:this.shades[1],transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),26),this.blobs.renderOrder=1,this.blobs.frustumCulled=!1,this.scene.add(this.blobs);let s=420,r=new he;this.paper={n:s,p:new Float32Array(s*3),v:new Float32Array(s*3),life:0},r.setAttribute("position",new ie(this.paper.p,3)),this.paper.color=new ie(new Float32Array(s*3),3),r.setAttribute("color",this.paper.color),this.paper.mesh=new ji(r,new ai({size:.2,vertexColors:!0,toneMapped:!1})),this.paper.mesh.frustumCulled=!1,this.paper.mesh.visible=!1,this.scene.add(this.paper.mesh)}burst(A,e,t){let i=this.paper,s=new pA(this.kits[t].main),r=new pA(this.kits[t].trim),a=new pA("#fff");i.life=6,i.mesh.visible=!0;for(let o=0;o<i.n;o++){i.p.set([A+(Math.random()-.5)*26,5+Math.random()*12,e+(Math.random()-.5)*26],o*3),i.v.set([(Math.random()-.5)*3,1+Math.random()*3,(Math.random()-.5)*3],o*3);let l=o%3?o%3>1?s:r:a;i.color.setXYZ(o,l.r,l.g,l.b)}i.color.needsUpdate=!0}keyOf(A){return A.team+":"+(A.roster?.id??A.num)}sync(A){this.settle(A.pitch);let e=[A.teams.blue.key,A.teams.red.key].join("|");if(e!==this.matchup){this.matchup=e,this.kits=wa(kn(A.teams.blue,A.teams.blue.kit),kn(A.teams.red,A.teams.red.kit));for(let r of Object.values(this.textures||{}))r.dispose();this.textures={},this.inks={},this.labels={};let i=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());for(let r of["blue","red","blueGk","redGk"])this.textures[r]=ds(this.kits[r],this.assets.trims,i),this.inks[r]=Ma(this.kits[r]),this.labels[r]=Nh(this.kits[r]);this.stadium.setTeams(this.kits,[A.teams.blue.name,A.teams.red.name],[this.labels.blue,this.labels.red]);let s=xi("sky"+e)();this.stadium.setTime(this.options.time||(s<.62?"night":s<.84?"day":"dusk")),this.renderer.toneMappingExposure=this.stadium.preset.exposure,this.clear()}this.S=A.matchSize===5?1.6:1.45;let t=new Set;for(let i of A.players){let s=this.keyOf(i);t.add(s);let r=this.actors.get(s);r?r.p=i:this.queue.some(a=>a.key===s)||this.queue.push({key:s,p:i})}for(let[i,s]of this.actors)!t.has(i)&&i!=="referee"&&(s.dispose(this.scene),this.actors.delete(i),this.ring.size=0);this.queue=this.queue.filter(i=>t.has(i.key)),_s[this.level].referee&&!this.referee&&!this.queue.length&&this.buildReferee()}clear(){for(let A of this.actors.values())A.dispose(this.scene);this.actors.clear(),this.queue=[],this.referee=null,this.ring.size=0}build(A){let e=performance.now()+A;do{let t=this.queue.shift();if(!t)return;let i=t.p,s=i.roster||{},r=i.role==="gk",a=i.team+(r?"Gk":""),o=this.kits[a],l=this.inks[a],c=s.dateOfBirth?(Date.now()-Date.parse(s.dateOfBirth))/315576e5:27;c>42&&(c=28);let h=ms({name:s.name,id:s.id??i.num,nationalityId:s.nationalityId,teamKey:s.nation||this.teamKey(i.team),age:c,role:i.role}),f=ps(ya(s.name||String(i.num)),s.jersey||i.num,l.color,l.outline),p=new Fa(this,t.key,i.team,i.role,h,{texture:this.textures[a],decal:f,main:o.main,sleeve:r,gloves:r?Nt(o.main,"#f4f6ee")>.5?"#f4f6ee":"#1f2937":""},this.actors.size);p.p=i,p.number=s.jersey||i.num,p.name=s.name||"#"+i.num,this.actors.set(t.key,p)}while(performance.now()<e)}teamKey(A){return this.matchup.split("|")[A==="blue"?0:1]}buildReferee(){let A=[this.kits.blue.main,this.kits.red.main,this.kits.blueGk.main,this.kits.redGk.main],e=["#101216","#ffe14d","#19c4d8","#ff7a2f"].sort((r,a)=>Math.min(...A.map(o=>Nt(a,o)))-Math.min(...A.map(o=>Nt(r,o))))[0],t={pattern:"plain",main:e,trim:"#101216",shorts:"#101216",socks:"#101216",accent:"#101216"},i=ms({name:"hakem",id:"ref"+this.matchup,nationalityId:45,age:36});this.textures.referee=ds(t,this.assets.trims);let s=new Fa(this,"referee","referee","ref",{...i,boots:"#101216"},{texture:this.textures.referee,decal:ps("","","#fff",""),main:e},99);s.place(3,6,0),this.referee=s,this.actors.set("referee",s)}get ready(){return!!this.assets&&this.actors.size>0&&!this.queue.length}holding(){return this.building||!!this.cine}matchStart(A){this.wantIntro=A&&this.options.cinema,this.cine=null,this.mood=null,this.prev={},this.ring.size=0,this.excite={blue:.2,red:.2};for(let e of this.actors.values())e.fresh=!0,e.anim.action=null}skip(){this.building?this.wantIntro=!1:this.cine&&(this.cine.skip=!0)}endCine(){let A=this.cine;if(this.cine=null,!!A){this.fade=1,this.stadium.showNear(!1),this.camSnap=!0,A.kind==="goal"&&(this.mood={team:A.team,t:0,scorer:A.scorer});for(let e of this.actors.values())e.anim.action=null,e.fresh=!0}}pick(A,e,t){let i=this.overlay.getBoundingClientRect(),s=null,r=Math.max(44,i.width*.06);for(let a of t){let o=this.actors.get(this.keyOf(a));if(o)for(let l of[.3,1.1,1.8]){let c=this.project(o.group.position.x,l*this.S,o.group.position.z);if(!c)continue;let h=Math.hypot(c.x-(A-i.left),c.y-(e-i.top));h<r&&(r=h,s=a)}}return s}project(A,e,t){return ge.set(A,e,t).project(this.camera),ge.z>1?null:{x:(ge.x*.5+.5)*this.w,y:(-ge.y*.5+.5)*this.h}}resize(){let A=this.host.clientWidth&&this.canvas.clientWidth,e=this.canvas.clientHeight;if(!A||!e)return!1;let t=Math.min(window.devicePixelRatio||1,_s[this.level].ratio)*this.ratio,i=Math.min(window.devicePixelRatio||1,2),s=[A,e,t,i].join();return s!==this.sized&&(this.sized=s,this.w=A,this.h=e,this.renderer.setPixelRatio(t),this.renderer.setSize(A,e,!1),this.overlay.width=Math.round(A*i),this.overlay.height=Math.round(e*i),this.dpr=i,this.camera.aspect=A/e,this.camera.updateProjectionMatrix()),!0}render(A,e){let t=SA((A-(this.last||A))/1e3,0,.1);if(this.last=A,this.s=e,!this.resize())return;if(this.sync(e),this.building=this.queue.length>0,this.building)return this.build(document.hidden?60:14),this.fade=1,this.camSnap=!0,this.loading(e);this.wantIntro&&(this.wantIntro=!1,this.startIntro(e)),this.stadium.reflect(this.renderer,this.level!=="low");let i=e.paused?0:t;this.adapt(t,e),this.cine?this.runCine(i,e):e.penalties?this.runPenalties(i,e):this.runLive(i,e),this.stadium.update(i),this.stadium.screen.show(e),this.updateMood(i,e),this.fly(i),this.fade=Math.max(0,this.fade-t*3.2),this.lods(),this.renderer.render(this.scene,this.camera),this.info(e)}adapt(A,e){if(this.options.quality!=="auto"||e.paused||document.hidden||A<=0||(this.samples.push(A),this.samples.length<75))return;let t=this.samples.sort((i,s)=>i-s)[37];this.samples=[],t>.0245&&(this.ratio>.72?this.ratio*=.84:this.level!=="low"&&(this.level=this.level==="high"?"medium":"low",this.applyLevel()))}lods(){let A=_s[this.level].lod,e=this.h*Math.min(window.devicePixelRatio||1,2)/(2*Math.tan(this.camera.fov*Math.PI/360)),t=0,i=this.mat||(this.mat=new LA),s=this.stadium.preset.lamps>0;this.blobs.material.map=this.shades[s?1:0];for(let r of this.actors.values()){if(r.group.visible=!r.hidden,r.hidden)continue;let a=1.85*this.S/this.camera.position.distanceTo(r.group.position)*e;if(r.human.setLod(a>330?A[2]:a>150?A[1]:A[0]),t<26){let o=Math.max(0,r.anim.pose[67]),l=this.S*3.9*(1+o*.5);i.makeScale(l,1,l).setPosition(r.group.position.x,.02,r.group.position.z),this.blobs.setMatrixAt(t++,i)}}this.blobs.count=t,this.blobs.instanceMatrix.needsUpdate=!0}kitOf(A){return this.kits[A.team+(A.role==="gk"?"Gk":"")]}actor(A){return A?this.actors.get(this.keyOf(A)):null}runLive(A,e){let t=this.S,i=e.ball,s=this.prev,r=e.setPiece,a=this.actor(i.owner),o=.2*t/1.45;(A>0||!s.seen)&&this.events(e,a);let l={x:this.ball.x,y:this.ball.y,z:this.ball.z},c=0,h=r&&this.actor(r.taker),f=r&&!["kickoff","throw"].includes(r.kind);for(let S of this.actors.values()){if(S===this.referee)continue;S.hidden=!1;let B=S.p,I=S.role==="gk",z=sn(B.x),V=Ln(B.y),N={ball:l,poses:{},crouch:0,yaw:Math.atan2(B.faceX||0,B.faceY||(B.faceX?0:1))},K=Math.hypot(S.vx,S.vz)/t,Q=Math.hypot(l.x-z,l.z-V),eA=Math.atan2(l.x-z,l.z-V);if(I){if(i.owner===B&&i.held)N.poses.hold=1;else if(i.owner!==B){N.yaw=eA;let nA=SA(1.5-Q/26,0,1);N.crouch=nA,N.poses.ready=nA*SA(1.4-K/3,0,1),N.turnRate=9}}else if(!i.owner||i.owner!==B){if(K<1.1)N.yaw=eA;else if(K>1.4){let nA=Math.atan2(S.vx,S.vz),CA=Ra(eA-nA);N.yaw=K<3.4&&Math.abs(CA)<2.4?nA+CA*.55:nA}i.owner&&i.owner.team!==B.team&&Q<5.5&&(N.crouch=.55)}if(r&&S===h){let tA=r.previewTarget||r.target||r.defaultTarget,nA=tA?Math.atan2(sn(tA.x)-z,Ln(tA.y)-V):N.yaw;N.yaw=r.kind==="throw"&&!tA?V>0?Math.PI:0:r.kind==="penalty"||!tA?N.yaw:nA,r.kind==="throw"?N.poses.overhead=1:f&&(N.poses.hips=SA((r.age??1.7)-.7,0,1))}S.setback=KA(S.setback,S===h&&f?1.05*t:0,wi(f?30:9,A||.016)),(e.goalPause>0||this.mood)&&this.react(S,N,e),B.slideTime>0&&(N.yaw=Math.atan2(B.tackleX,B.tackleY),S.face(N.yaw,.3)),c+=S.step(A,t,z,V,N)}c>3&&!this.camSnap&&(this.fade=.92,this.camSnap=!0,this.ring.size=0),this.moveReferee(A,e,l);let p={x:sn(i.x),y:i.z*Ta+o,z:Ln(i.y)},m=0,g=p.x,d=o,u=p.z;if(a&&!f){m=1;let S=a.anim.yaw,B=Math.hypot(a.vx,a.vz)/t;if(i.held||r?.kind==="throw"){a.hands(ge);let I=r?.02:.12;g=ge.x+Math.sin(S)*I*t,d=Math.max(o,ge.y+(r?.12:.02)*t),u=ge.z+Math.cos(S)*I*t}else{let I=B>1?.16*SA(B/4,0,1)*(1+Math.sin(a.anim.phase*Ms*2+1)):0,z=(r?.34:.4+.05*B)+I,V=a.left?.1:-.1;g=a.x+(Math.sin(S)*z+Math.cos(S)*V)*t,u=a.z+(Math.cos(S)*z-Math.sin(S)*V)*t}}let _=this.history;if(this.camSnap||a||f)_.length=0,this.lag=0;else{for(this.clock=(this.clock||0)+A,_.push([this.clock,p.x,p.y,p.z]);_.length>40;)_.shift();if(this.strike||(this.lag=Math.max(0,this.lag-A*.28)),this.lag>0){let S=this.clock-this.lag,B=_.length-1;for(;B>0&&_[B][0]>S;)B--;let I=_[B],z=_[Math.min(B+1,_.length-1)],V=z[0]>I[0]?SA((S-I[0])/(z[0]-I[0]),0,1):0;p.x=KA(I[1],z[1],V),p.y=KA(I[2],z[2],V),p.z=KA(I[3],z[3],V)}}let y=this.strike;if(y){this.lag=Math.min(.14,this.lag+A),y.t-=A;let S=y.a,B=S.anim.yaw;if(y.t<=0||a||Math.hypot(p.x-S.x,p.z-S.z)>9)this.strike=null;else{m=1;let I=(S.anim.action?.mirror?.12:-.12)*t;g=S.x+(Math.sin(B)*.46+0)*t+Math.cos(B)*I,d=o,u=S.z+Math.cos(B)*.46*t-Math.sin(B)*I}}let x=this.ball,E=this.gap||(this.gap={x:0,y:0,z:0,key:""}),P=m?g:p.x,C=m?d:p.y,R=m?u:p.z,M=[m,i.held?1:0,this.strike?1:0,m&&a?a.key:""].join();this.camSnap||f?E.x=E.y=E.z=0:M!==E.key&&(E.x=x.x-P,E.y=x.y-C,E.z=x.z-R,Math.hypot(E.x,E.z)>12&&(E.x=E.y=E.z=0)),E.key=M;let v=Math.exp(-(m?i.held?16:11:9)*A);E.x*=v,E.y*=v,E.z*=v,this.moveBall(A,P+E.x,Math.max(o,C+E.y),R+E.z,o),this.trace(A,e),this.record(A),this.track(A,e),Object.assign(s,{seen:!0,owner:i.owner,held:i.held,z:i.z,kicker:i.kicker,shotTeam:i.shotTeam,sp:r?r.kind:null,spTaker:r?.taker,vx:i.vx,vy:i.vy,goalPause:e.goalPause,blue:e.score.blue,red:e.score.red,cards:e.cards})}events(A,e){let t=A.ball,i=this.prev,s=Math.hypot(t.vx,t.vy),r=this.last;for(let o of this.actors.values()){let l=o.p;if(!l)continue;let c=o.mem||(o.mem={});if(l.slideTime>0&&!(c.slide>0)?o.play("slide",{mirror:o.left,at:.03}):l.tackleTime>0&&!(c.tackle>0)&&!(l.slideTime>0)&&o.play("poke",{mirror:o.left}),l.diveTime>0&&!(c.dive>0)&&o.role==="gk"){let h=Math.sign(l.diveY||t.vy||1),f=l.team==="blue"?1:-1,p=Math.abs(Ln(t.y+t.vy*.25)-o.z);o.face(f*Math.PI/2,1.2),Math.abs(l.diveY)>.2&&p>.55*this.S?o.play("dive",{mirror:h*f<0,at:.02,rate:1.1}):o.play("block",{})}c.slide=l.slideTime,c.tackle=l.tackleTime,c.dive=l.diveTime}if(!i.seen)return;let a=null;if(i.owner&&!t.owner&&s>50)if(t.lastPlayer&&t.lastPlayer!==i.owner&&t.lastPlayer.team!==i.owner.team){let o=this.actor(i.owner),l=this.actor(t.lastPlayer);o&&l?.anim.acting==="slide"&&o.play("stumble",{mirror:o.left})}else a=i.owner;else t.kicker&&t.kicker!==i.kicker&&t.kicker!==i.owner&&s>50&&(a=t.kicker);a&&this.kick(a,A,s),A.setPiece&&!i.sp&&["free-kick","penalty"].includes(A.setPiece.kind)&&(this.refAct={pose:A.cards>(i.cards||0)?"card":"whistle",t:1.6}),A.goalPause>0&&!(i.goalPause>0)&&this.goal(A)}kick(A,e,t){let i=this.actor(A),s=e.ball,r=this.prev;if(!i)return;let a=Math.atan2(s.vx,s.vy),o=Ra(a-i.anim.yaw),l=r.held&&r.owner===A,c=s.shotTeam===void 0,h=Math.abs(sn(s.x))>15&&Math.sign(s.vx)===(A.team==="blue"?1:-1),f="pass";r.sp==="throw"?f="throwIn":l?f=s.vz>130&&t>300?"drive":"throwBall":r.z>17&&!r.owner?f="header":s.shotTeam===A.team||c&&t>395&&h?f=t>520?"drive":"shoot":s.vz>95?f="cross":t>430&&(f="shoot");let p=f==="throwBall"||o>.5?!1:o<-.5?!0:i.left,m=["pass","cross","shoot","drive"].includes(f),g=m?f==="pass"?.07:.1:.035;i.play(f,{mirror:p,at:Math.max(0,(dl(f).contact||.06)-g)}),m&&!l&&r.owner===A&&(this.strike={a:i,t:g}),m&&!l&&i.face(f==="pass"?i.anim.yaw+SA(o,-1.2,1.2):a,.28),(f==="shoot"||f==="drive")&&t>330&&(this.cam.shake=.3,this.excite[A.team]=Math.max(this.excite[A.team],.55))}moveBall(A,e,t,i,s){let r=this.ball,a=this.stadium.ball,o=e-r.x,l=i-r.z,c=Math.hypot(o,l);A>0&&c>5e-4&&c<4&&(ge.set(l/c,0,-o/c),Da.setFromAxisAngle(ge,Math.min(c/s,1.1)),a.quaternion.premultiply(Da)),A>0&&(r.vx=o/A,r.vz=l/A,r.vy=(t-r.y)/A),r.x=e,r.y=t,r.z=i;let h=this.ballScale(e,t,i,s);a.position.set(e,t+s*(h-1),i),a.scale.setScalar(s*h)}ballScale(A,e,t,i){let s=Math.hypot(this.eye.x-A,this.eye.y-e,this.eye.z-t),r=2*i*this.h/(2*Math.tan(this.camera.fov*Math.PI/360)*Math.max(1,s));return SA(SA(7+this.w*.0075,10,17)/Math.max(1,r),1.12,1.75)}trace(A,e){let t=e.ball,i=this.ball,s=this.path,r=Math.hypot(t.vx,t.vy)*Ce,a=this.stadium.ball.scale.x,o=SA(t.z*Ta/4,0,1);if(this.ballShade.visible=!0,this.ballShade.position.set(i.x,.035,i.z),this.ballShade.scale.setScalar(a*(1.05+o*.8)),this.ballShade.material.opacity=.42-o*.2,this.strike)s.length=0;else if(this.camSnap||t.owner||t.held)s.length&&s.shift();else if(A>0){let p=s[s.length-1];p&&Math.hypot(i.x-p[0],i.z-p[2])>3&&(s.length=0),s.push([i.x,this.stadium.ball.position.y,i.z]),s.length>ws&&s.shift()}let l=this.streak.visible=s.length>2,c=SA((r-12)/24,0,1);if(l){let p=this.streak.geometry.attributes.position,m=this.streak.geometry.attributes.color,g=s.length;for(let d=0;d<ws;d++){let u=Math.min(d,g-1),_=s[u],y=s[Math.min(u+1,g-1)],x=s[Math.max(0,u-1)],E=u/(g-1);ge.set(y[0]-x[0],y[1]-x[1],y[2]-x[2]),ka.set(this.eye.x-_[0],this.eye.y-_[1],this.eye.z-_[2]),ge.cross(ka),ge.lengthSq()<1e-8?ge.set(0,0,0):ge.setLength(a*.85*E),p.setXYZ(d*2,_[0]+ge.x,_[1]+ge.y,_[2]+ge.z),p.setXYZ(d*2+1,_[0]-ge.x,_[1]-ge.y,_[2]-ge.z);let P=E*E*.5*c;m.setXYZW(d*2,1,1,1,P),m.setXYZW(d*2+1,1,1,1,P)}p.needsUpdate=m.needsUpdate=!0}let h=280,f=!t.owner&&!e.setPiece&&t.z>0&&(t.vz*t.vz/(2*h)+t.z>22||this.dropRing.visible)&&!t.shotTeam;if(this.dropRing.visible=this.dropDot.visible=f&&t.shotTeam!==void 0,this.dropRing.visible){let p=(t.vz+Math.sqrt(Math.max(0,t.vz*t.vz+2*h*t.z)))/h,m=(1-Math.exp(-.12*p))/.12,g=SA(sn(t.x+t.vx*m),-xA.x,xA.x),d=SA(Ln(t.y+t.vy*m),-xA.z,xA.z);this.dropRing.position.x=this.dropDot.position.x=g,this.dropRing.position.z=this.dropDot.position.z=d,this.dropRing.scale.setScalar(this.S/1.45*(1+SA(p,0,1.5)*.7)),this.dropDot.scale.setScalar(this.S/1.45)}}moveReferee(A,e,t){let i=this.referee;if(!i)return;i.hidden=!!e.penalties;let s=this.S,r=SA(t.x*.86-Math.sign(t.x||1)*5,-xA.x+7,xA.x-7),a=SA(t.z*.55+8.5,-xA.z+8,xA.z-5),o=r-i.x,l=a-i.z,c=Math.hypot(o,l),h=c>3?Math.min(6.6,c*.9)*s*.8:0,f=this.refAct;f&&(f.t-=A)<=0&&(this.refAct=null),i.step(A,s,c?i.x+o/c*Math.min(h*A,c):i.x,c?i.z+l/c*Math.min(h*A,c):i.z,{free:!0,ball:t,poses:this.refAct?{[this.refAct.pose]:1}:{},crouch:0,yaw:h>2?Math.atan2(o,l):Math.atan2(t.x-i.x,t.z-i.z)})}react(A,e,t){let i=this.mood;if(!i)return;let s=A.team===i.team;s&&A!==i.scorer&&A.role!=="gk"?e.poses.armsUp=A.seed>.4?1:0:s?e.poses[A===i.scorer?"point":"armsUp"]=1:e.poses[A.role==="gk"||A.seed<.35?"headHands":"hips"]=1}goal(A){let e=A.score.blue>(this.prev.blue??0)?"blue":A.score.red>(this.prev.red??0)?"red":sn(A.ball.x)>0?"blue":"red",t=e==="blue"?1:-1,i=A.scorer||A.ball.lastPlayer,s=i&&i.team===e?this.actor(i):null;this.excite[e]=1.15,this.excite[vl(e)]=0,this.stadium.goals[t].strike(SA(A.ball.z*Ta+.3,.4,2.6),SA(Ln(A.ball.y),-5.8,5.8),1.1),this.burst(t*(xA.x-9),0,e),this.mood={team:e,t:0,scorer:s},this.options.cinema&&A.local&&s?this.startGoal(e,t,s,A):s&&s.play("fistPump")}updateMood(A,e){let t=e.penalties?.45:SA((Math.abs(this.ball.x)-xA.x+21)/18,0,1)*.4,i=this.ball.x>0?"blue":"red";for(let r of["blue","red"]){let a=e.ended?e.score[r]>=e.score[vl(r)]?.95:.04:r===i?.1+t:.1;this.excite[r]+=(a-this.excite[r])*wi(this.excite[r]>a?.35:1.4,A)}if(this.stadium.crowdUniforms.uBlue.value=this.excite.blue,this.stadium.crowdUniforms.uRed.value=this.excite.red,this.mood&&(this.mood.t+=A,this.mood.t>1.6&&!(e.goalPause>0)&&(this.mood=null)),e.ended&&!this.over){this.over=!0;let r=e.winner;for(let a of this.actors.values())a.team===r&&a.play(a.seed<.5?"fistPump":"jumpTurn",{mirror:a.left});r&&this.kits[r]&&this.burst(this.cam.x,0,r)}else e.ended||(this.over=!1);let s=this.paper;if(s.life>0){s.life-=A;for(let r=0;r<s.n;r++){let a=r*3;s.v[a+1]=Math.max(-1.6,s.v[a+1]-5*A),s.p[a]+=(s.v[a]+Math.sin(s.life*5+r)*.9)*A,s.p[a+1]=Math.max(.04,s.p[a+1]+s.v[a+1]*A),s.p[a+2]+=s.v[a+2]*A}s.mesh.geometry.attributes.position.needsUpdate=!0,s.life<=0&&(s.mesh.visible=!1)}}shot(A,e,t,i,s=6){let r=this.camSnap?1:wi(s,i);this.eye.lerp(A,r),this.aim.lerp(e,r),this.camera.fov=this.camSnap?t:KA(this.camera.fov,t,r),this.camSnap=!1}fly(A){let e=this.camera;if(e.position.copy(this.eye),this.cam.shake>0){this.cam.shake=Math.max(0,this.cam.shake-A*2.4);let s=this.cam.shake*.05;e.position.x+=Math.sin(this.last*.05)*s,e.position.y+=Math.cos(this.last*.061)*s}e.lookAt(this.aim),e.updateProjectionMatrix(),e.updateMatrixWorld();let t=this.eye.distanceTo(this.aim),i=SA(t*Math.tan(e.fov*Math.PI/360)*Math.max(1,e.aspect)*1.55,7,46);this.stadium.focus(this.aim.x,SA(this.aim.z,11-xA.z,xA.z-11),Math.ceil(i/4)*4)}track(A,e){let t=Gh[this.options.camera]||Gh.tv,i=this.w/this.h,s=i<1.25,r=this.ball,a=this.actor(e.selected),o=this.cam,l=e.ball,c=!l.owner&&!e.setPiece,h=t.reach*(s?.76:i>2?1.08:1)*(e.matchSize===5?.94:1),f=(l.owner?l.owner.vx:l.vx)*Ce||0,p=(l.owner?l.owner.vy:l.vy)*Ce||0,m=SA(Math.hypot(f,p)/60,0,1),g=r.x+SA(f*(c?.3:.26),-7,7),d=(r.z+SA(p*.2,-4,4))*t.follow;a&&(g=KA(g,SA(a.x,r.x-h,r.x+h),.2),d=KA(d,a.z*t.follow,.22)),c&&(h*=1+m*.14),Math.abs(r.x)>xA.x-16&&(h*=.95);let u=l.owner?.team||l.lastTouch,_=u==="red"?-1:1,y=!l.owner&&l.shotTeam?1:0;o.goal=KA(o.goal||0,Math.max(ys((r.x*_-xA.x+37)/14),y)*_,this.camSnap?1:wi(3,A));let x=Math.abs(o.goal),E=Math.sign(o.goal)||1;x>.01&&!e.setPiece&&(g=KA(g,E*(Math.max(r.x*E,0)+xA.x+3)/2,x),d=KA(d,d*.7,x)),g=SA(g,r.x-h*.62,r.x+h*.62);let P=Math.max(0,xA.x+5-h);g=SA(g,-P,P);let C=(t.up+(s?9:0))*Math.PI/180,R=h/i/Math.sin(C);if(d=SA(d,r.z-R*.52,r.z+R*.8),d=SA(d,10-xA.z,xA.z-10),this.camSnap||!(A>0))this.camSnap&&(o.x=g,o.z=d,o.reach=h,o.vx=o.vz=o.vreach=0);else{let I=1+Math.max(0,Math.abs(r.x-o.x)/h-.55)*5;xl(o,"x",g,(y?.34:.46)/I,A),xl(o,"z",d,.5,A),xl(o,"reach",h,.8,A)}let M=C,v=o.reach/(Math.tan(t.fov*Math.PI/360)*i),S=ge.set(o.x*.93,Math.sin(M)*v,o.z+Math.cos(M)*v).clone(),B=new k(o.x,s?.2:1.1,o.z-(s?.5:1.2));this.stadium.showNear(!1),this.shot(S,B,t.fov,A,30)}record(A){let e=this.ring;for(e.t=Math.min(e.t+A,Ba*6);e.t>=Ba;)e.t-=Ba,this.snapshot(e)}snapshot(A){let e=[...this.actors.values()],t=A.head,i=this.ball,s=this.stadium.ball.quaternion;for(let r of e){r.ring||(r.ring=new Float32Array(_i*Ia));let a=t*Ia;r.ring.set(r.anim.pose,a),r.ring[a+72]=r.group.position.x,r.ring[a+73]=r.group.position.z,r.ring[a+74]=r.anim.yaw,r.ring[a+75]=r.hidden?0:1}A.ball.set([i.x,i.y,i.z,s.x,s.y,s.z,s.w],t*7),A.head=(t+1)%_i,A.size=Math.min(_i,A.size+1)}playback(A){let e=this.ring,t=h=>(e.head-e.size+h+_i*2)%_i,i=SA(Math.floor(A),0,e.size-1),s=Math.min(i+1,e.size-1),r=SA(A-i,0,1),a=t(i),o=t(s);for(let h of this.actors.values()){if(!h.ring)continue;let f=h.temp,p=a*Ia,m=o*Ia,g=h.ring;for(let d=0;d<yl;d++){let u=Ra(g[m+d]-g[p+d]);f[d]=d>65&&d<69?KA(g[p+d],g[m+d],r):g[p+d]+u*r}h.human.apply(f),h.group.position.set(KA(g[p+72],g[m+72],r),0,KA(g[p+73],g[m+73],r)),h.group.rotation.y=g[p+74]+Ra(g[m+74]-g[p+74])*r,h.hidden=!g[p+75]}let l=e.ball,c=this.stadium.ball;return c.position.set(KA(l[a*7],l[o*7],r),KA(l[a*7+1],l[o*7+1],r),KA(l[a*7+2],l[o*7+2],r)),c.quaternion.set(...l.subarray(a*7+3,a*7+7)),Da.set(...l.subarray(o*7+3,o*7+7)),c.quaternion.slerp(Da,r),c.position}startIntro(A){let e=[...this.actors.values()].filter(s=>s!==this.referee),t=this.S,i=new Map;for(let s of["blue","red"])e.filter(a=>a.team===s).sort((a,o)=>(o.role==="gk")-(a.role==="gk")||a.index-o.index).forEach((a,o)=>i.set(a,[(s==="blue"?-1:1)*(1.25+o*.82)*t,1.5]));this.referee&&i.set(this.referee,[0,1.5]);for(let[s,[r,a]]of i)s.place(r,a,0),s.anim.action=null;this.cine={kind:"intro",t:0,spots:i,span:(1.25+(Math.max(...["blue","red"].map(s=>e.filter(r=>r.team===s).length))-1)*.82)*t,names:A.teams},this.camSnap=!0,this.fade=1,this.excite={blue:.7,red:.7}}startGoal(A,e,t,i){let s=this.cine={kind:"goal",team:A,side:e,scorer:t,t:0,name:t.name,number:t.number,minute:i.clock,runs:new Map,ball:{x:this.ball.x,y:this.ball.y,z:this.ball.z,vx:SA(i.ball.vx*Ce||this.prev.vx*Ce,-30,30)*.4,vy:1,vz:SA((i.ball.vy||this.prev.vy)*Ce,-14,14)*.3},dance:["kneeSlide","jumpTurn","fistPump","airplane"][Math.floor(Math.random()*4)],replayFrom:0};s.ball.vx||(s.ball.vx=e*7);let r=Math.abs(t.z)>5?Math.sign(t.z):1,a=[e*(xA.x-9),r*(xA.z-8)];s.runs.set(t,{x:a[0],z:a[1],v:7.2}),[...this.actors.values()].filter(l=>l.team===A&&l!==t&&l.role!=="gk").sort((l,c)=>Math.hypot(l.x-t.x,l.z-t.z)-Math.hypot(c.x-t.x,c.z-t.z)).slice(0,5).forEach((l,c)=>{let h=(c-2)*.75+Math.PI*(e>0?1:0);s.runs.set(l,{x:a[0]+Math.cos(h)*2.1*this.S-e*1.2,z:a[1]-r*(1.1+c%2*.7)*this.S,v:6.7})})}runCine(A,e){let t=this.cine,i=this.S;if(t.t+=A,t.skip&&t.t>.35)return this.endCine();if(t.kind==="intro")return this.runIntro(A,t,i);if(t.t<4.3){let h=t.scorer;for(let g of this.actors.values()){let d=t.runs.get(g),u=g.team!==t.team&&g!==this.referee,_={free:!0,poses:{},crouch:0,yaw:g.anim.yaw,ball:g===h?null:{x:h.x,y:1.5*i,z:h.z}},y=g.x,x=g.z;if(d){let E=d.x-g.x,P=d.z-g.z,C=Math.hypot(E,P),R=g===h?0:.35,M=t.t>R&&C>.5&&!(g===h&&d.done);if(M){let v=Math.min(d.v*i*SA((t.t-R)*2.2+.35,0,1),C*3.2+1);y+=E/C*v*A,x+=P/C*v*A,_.yaw=Math.atan2(E,P)}if(g===h){if(_.poses[t.dance==="airplane"?"airplane":t.t<1?"point":"airplane"]=M?1:0,!d.done&&(C<3.4*i||t.t>2.1)&&(d.done=!0,d.vx=Math.sin(g.anim.yaw)*6*i,d.vz=Math.cos(g.anim.yaw)*6*i,t.dance!=="airplane"?g.play(t.dance):g.play("fistPump")),d.done){let v=g.anim.action;(!v||v.clip.dur-v.t<.4)&&(_.poses.armsUp=1);let S=Math.exp(-(d.age=(d.age||0)+A)*(t.dance==="kneeSlide"?2:6));y+=d.vx*S*A,x+=d.vz*S*A,d.age>.9&&t.dance!=="kneeSlide"&&g.anim.acting!=="jumpTurn"&&(_.yaw=0)}}else _.poses.armsUp=M?.9:1,M||(_.yaw=Math.atan2(h.x-g.x,h.z-g.z))}else if(u)_.poses[g.role==="gk"||g.seed<.4?"headHands":"hips"]=1;else if(g!==this.referee){_.poses.armsUp=1;let E=Math.hypot(h.x-g.x,h.z-g.z),P=3.2*i;g.role!=="gk"&&E>9&&(y+=(h.x-g.x)/E*P*A,x+=(h.z-g.z)/E*P*A),_.yaw=Math.atan2(h.x-g.x,h.z-g.z)}g.step(A,i,SA(y,-xA.x-4,xA.x+4),SA(x,-xA.z-3,xA.z+3),_)}let f=t.ball,p=.2*i/1.45,m=xA.x+yi.depth*.72;if(f.vy-=9.8*A,f.x+=f.vx*A,f.y+=f.vy*A,f.z+=f.vz*A,f.y<p&&(f.y=p,f.vy=Math.abs(f.vy)*.45,f.vx*=.94,f.vz*=.94),Math.abs(f.x)>m&&(f.x=Math.sign(f.x)*m,f.vx*=-.08,f.vz*=.4),f.vx*=Math.exp(-A*1.1),f.vz=Math.abs(f.z)>yi.half-.4?-f.vz*.3:f.vz*Math.exp(-A*1.1),this.moveBall(A,f.x,f.y,f.z,p),t.t<.75&&this.record(A),t.t<.5)this.track(A,e);else{let g=Math.sin(t.t*.5)*.25,d=this.w<this.h*1.2,u=(d?7.4:5.6)*i,_=new k(h.x-t.side*(2.4+g),1.25*i,h.z+u),y=new k(h.x,1.08*i,h.z);t.cut||(t.cut=!0,this.camSnap=!0,this.fade=.5),this.shot(_,y,30,A,5)}return}let r=this.ring;if(r.size<45)return this.endCine();t.replay||(t.replay=!0,t.f=Math.max(0,r.size-105),t.angle=0,this.camSnap=!0,this.fade=1,this.stadium.goals[t.side].t=9);let a=r.size-24,o=t.angle?.5:.62;t.f+=A/Ba*o;let l=this.playback(t.f);this.ball.x=l.x,this.ball.y=l.y,this.ball.z=l.z,Math.abs(l.x)>xA.x+1.2&&!t.struck&&(t.struck=!0,this.stadium.goals[t.side].strike(SA(l.y,.4,2.6),SA(l.z,-5.8,5.8),1.1)),t.angle===0?this.shot(new k(t.side*(xA.x+8.5),5.4,SA(l.z*.3,-4,4)+5.5),new k(l.x*.92,.8,l.z),33,A,5):this.shot(new k(l.x*.9-t.side*6,2.4,SA(l.z+13,4,xA.z+4)),new k(l.x+t.side*2.2,1.5,l.z),30,A,5),t.f>=r.size-1&&(t.angle===0?(t.angle=1,t.f=Math.max(0,a-44),t.struck=!1,this.camSnap=!0,this.fade=.8):this.endCine())}runIntro(A,e,t){for(let[c,[h,f]]of e.spots){c.hidden=!1;let p=e.t>2.6+.2&&c.seed>.82;c.step(A,t,h,f,{free:!0,yaw:0,crouch:0,poses:p?{armsUp:0}:{},ball:{x:this.eye.x,y:this.eye.y,z:this.eye.z}})}if(this.moveBall(A,0,.2,0,.2*t/1.45),e.t<2.6){let c=ys(e.t/2.6);this.stadium.showNear(!0),this.shot(new k(KA(-xA.x-9,-16,c),KA(27,5,c),KA(-20,17,c)),new k(KA(8,-3,c),KA(5,1.8,c),KA(2,1.5,c)),44,A,30);return}e.cut||(e.cut=!0,this.camSnap=!0,this.fade=.6);let r=(e.t-2.6)/5.4,a=this.w<this.h*1.2,o=KA(-e.span+.6,e.span-.6,SA(r,0,1));this.stadium.showNear(!0),this.shot(new k(o+.5,1.52*t,1.5+(a?3.5:2.7)*t),new k(o,1.38*t,1.5),a?36:30,A,9);let l=null;for(let[c,[h]]of e.spots)c!==this.referee&&(!l||Math.abs(h-o)<Math.abs(l.x-o))&&(l=c);e.focus=l,r>=1&&this.endCine()}runPenalties(A,e){let t=e.penalty,i=this.S,s=t?.scene;if(!t||!s)return;let r=t.stage==="shoot"?"blue":"red",a=vl(r),o=t.stage==="shoot"?t.blueKicks||0:t.redKicks||0,l=e.players.filter(B=>B.team===r&&B.role!=="gk").sort((B,I)=>(I.roster?.shot||0)-(B.roster?.shot||0)),c=this.actor(l[o%Math.max(1,l.length)]),h=this.actor(e.players.find(B=>B.team===a&&B.role==="gk")||e.players.find(B=>B.team===a));if(!c||!h)return;let f=xA.spot,p=xA.x-.15,m=.2*i/1.45,g=t.stage+o,d=this.pen||(this.pen={});if(d.id!==g&&(d.id=g,d.t=0,d.shot=null,this.camSnap=!0,this.fade=1,c.place(f-1.9*i,.55*i,Math.PI/2),h.place(p,0,-Math.PI/2),h.anim.action=c.anim.action=null,d.ball=null),d.t+=A,s.phase==="anim"&&d.shot!==s){d.shot=s,d.st=0,d.moved=!1;let B=s.keeperDive;c.play("shoot",{at:dl("shoot").contact-.1}),B==="center"?h.play("block"):h.play("dive",{mirror:B==="right",at:.02})}for(let B of this.actors.values())B.hidden=B!==c&&B!==h,B.hidden&&(B.fresh=!0);let u=this.ball,_={left:-1,center:0,right:1},y=!!d.shot&&d.shot===s;y&&(d.st+=A);let x=y?ys(d.st/.16):0;c.step(A,i,KA(f-1.9*i,f-.35*i,x),KA(.55*i,.16*i,x),{free:!0,yaw:Math.PI/2,crouch:0,poses:y?{}:{hips:1},ball:u});let E=y?_[s.keeperDive]:0,P=y?ys((d.st-.02)/.45):0,C=y?0:Math.sin(d.t*2.3)*.5;h.step(A,i,p-.2,C+E*2*i*P,{free:!0,yaw:-Math.PI/2,crouch:1,poses:{ready:y?0:1},ball:u});let R=f,M=m,v=0;if(y){let B=s.kind==="save"?s.success:!s.success&&s.keeperDive===s.shotDir,I=s.kind==="shoot"?s.success:!s.success,z=_[s.shotDir],V=SA((d.st-.1)/.42,0,1),N=!I&&!B,K={x:I?xA.x+2.3:N?xA.x+7:p-.5,y:I?z?1.7:2.6:N?z?2.2:5.4:z?1.5:1.1,z:I?z*5:N?z*8.4:z*3*i*.95};if(R=KA(R,K.x,V),v=KA(v,K.z,V),M=KA(m,K.y,V)+Math.sin(V*Math.PI)*.35,V>=1){let Q=d.st-.52;d.moved||(d.moved=!0,I&&this.stadium.goals[1].strike(K.y,K.z,1.1),this.excite[I?r:a]=1.1,c.play(I?"fistPump":"stumble",I?{}:{at:9})),M=Math.max(m,K.y-4.9*Q*Q),B?(R=K.x-Math.min(Q*5,3),v=K.z+z*Q*2.5):N&&(R+=Q*9)}}this.moveBall(A,R,M,v,m),this.stadium.showNear(!1);let S=this.w<this.h*1.2;this.shot(new k(f-(S?13:9.2)*(i/1.45),3.3,S?1.2:2.6),new k(xA.x,1.5,0),S?52:40,A,4)}text(A,e,t,i,s,r="center",a=800,o){let l=this.g;l.font=a>700?`${a-50} condensed ${i}px Anybody,Arial`:`${a} ${i}px Archivo,Arial`,l.textAlign=r,l.textBaseline="middle",l.fillStyle=s,l.fillText(A,e,t,o)}block(A,e,t,i,s){this.g.fillStyle=s,this.g.fillRect(A,e,t,i)}wide(A,e,t=800){return this.g.font=`${t-50} condensed ${e}px Anybody,Arial`,this.g.measureText(A).width}loading(A){let e=this.g,t=this.w,i=this.h,s=A.players.length||22,r=SA(this.actors.size/s,0,1),a=Math.min(34,t*.06);e.setTransform(this.dpr,0,0,this.dpr,0,0),["blue","red"].forEach((o,l)=>{this.block(l*t/2,0,t/2,i,this.kits[o].main),this.text(A.teams[o].name,t*(.25+l/2),i/2,a,this.labels[o],"center",900,t/2-30)}),this.block(t/2-3,0,6,i,"rgba(255,255,255,.35)"),this.block(t/2-3,0,6,i*r,"#ffffff"),this.text("Oyuncular sahaya \xE7\u0131k\u0131yor",t/4,i/2+a*1.1,15,this.labels.blue,"center",600)}info(A){let e=this.g,t=this.w,i=this.h,s=this.S;e.setTransform(this.dpr,0,0,this.dpr,0,0),e.clearRect(0,0,t,i),this.selectRing.visible=this.pressRing.visible=this.targetRing.visible=this.offside.visible=!1,(this.cine||A.penalties||A.ended)&&(this.dropRing.visible=this.dropDot.visible=this.streak.visible=this.ballShade.visible=!1);let r=!this.cine&&!A.penalties,a=SA(t/900,.8,1.25);if(r&&!A.ended){let o=A.setPiece,l=this.actor(A.selected),c=(d,u,_=1)=>{d.visible=!0,d.position.x=u.group.position.x,d.position.z=u.group.position.z,d.scale.setScalar(s/1.45*_)};l&&c(this.selectRing,l);let h=this.actor(A.supportPresser);h&&c(this.pressRing,h);let f=this.actor(o?.team==="blue"?o.previewTarget||o.target||o.defaultTarget:A.ball.held&&A.ball.owner?.team==="blue"?A.keeperPassTarget:null);if(f&&(c(this.targetRing,f,1+Math.sin(this.last*.006)*.08),this.tag(f,f.name,"#ffd400","#11151b",a)),A.offsideLine?.time>0){this.offside.visible=!0,this.offside.position.x=sn(A.offsideLine.x),this.offside.material.opacity=SA(A.offsideLine.time/1.65,0,1);let d=this.project(this.offside.position.x,0,5-xA.z);d&&(this.block(d.x-36,d.y-34,72,24,"#ffd400"),this.text("Ofsayt",d.x,d.y-21,15,"#11151b","center",800))}let p=this.actor(A.ball.owner);p&&p!==l&&p!==f&&this.tag(p,p.name,this.kitOf(p).main,this.labels[p.team+(p.role==="gk"?"Gk":"")],a*.95);let m=this.actor(A.nextSwitch),g=m&&m!==l&&this.head(m,m===p?.8:.22);if(g){let d=7*a;e.beginPath(),e.moveTo(g.x,g.y),e.lineTo(g.x-d,g.y-d*1.25),e.lineTo(g.x+d,g.y-d*1.25),e.closePath(),e.lineJoin="miter",e.strokeStyle="#11151b",e.lineWidth=4.5*a,e.stroke(),e.strokeStyle="#ffffff",e.lineWidth=2.2*a,e.stroke()}this.radar(A,a),l&&this.selected(l,A,a)}A.penalties&&A.penalty&&!A.penalty.locked&&this.meter(A.penalty),this.cine&&this.captions(A,a),A.pausedLabel&&(e.fillStyle="rgba(0,0,0,.45)",e.fillRect(0,0,t,i),this.text("Duraklat\u0131ld\u0131",t/2,i/2,36*a,"#fff","center",850)),this.fade>0&&(e.fillStyle=`rgba(17,21,27,${ys(this.fade)})`,e.fillRect(0,0,t,i))}head(A,e){return this.project(A.group.position.x,(A.look.height+e)*this.S+Math.max(0,A.anim.pose[67])*this.S,A.group.position.z)}tag(A,e,t,i,s){let r=this.head(A,.22);if(!r)return;let a=13*s,o=e.split(" ").slice(-1)[0],l=this.wide(o,a)+12;this.block(r.x-l/2,r.y-a*1.5,l,a*1.5,t),this.text(o,r.x,r.y-a*.7,a,i)}selected(A,e,t){let i=this.g,s=this.head(A,.16);if(!s)return;let r=8*t,a={color:this.labels[A.team+(A.role==="gk"?"Gk":"")]};i.fillStyle="#ffffff",i.beginPath(),i.moveTo(s.x,s.y),i.lineTo(s.x-r,s.y-r*1.2),i.lineTo(s.x+r,s.y-r*1.2),i.closePath(),i.fill();let o=this.project(A.group.position.x,0,A.group.position.z+.95*this.S);if(!o)return;let l=14*t,c=String(A.number),h=this.wide(c,l,900)+12,f=this.wide(A.name,l)+16,p=h+f,m=l*1.55,g=SA(o.x-p/2,4,Math.max(4,this.w-p-4)),d=Math.min(o.y+4,this.h-46),u=d+m;this.block(g,d,h,m,this.kitOf(A).main),this.text(c,g+h/2,d+m*.54,l,a.color,"center",900),this.block(g+h,d,f,m,"#ffffff"),this.text(A.name,g+h+f/2,d+m*.54,l,"#11151b"),this.block(g,u,p,4,"#11151b"),this.block(g,u,p*SA(A.p.stamina??1,0,1),4,A.p.exhausted?"#e0392f":"#ffd400"),e.booked?.(A.p)&&(i.fillStyle="#ffd400",i.fillRect(g+p+4,d+3,9,13));let _=e.charge;if(_){let y=104*t,x=o.x-y/2,E=u+8;this.block(x,E,y,20,"#11151b");let P=_.kind==="shoot",C=_.power>(P?.86:.92);P&&this.block(x+y*.55,E,y*.31,20,"#2e8b45"),this.block(x,E,y*SA(_.power,0,1),20,C?"#e0392f":"#ffffff"),P&&this.block(x+y*.86,E,2,20,"#e0392f"),this.text({pass:"Pas",through:"Ara pas",cross:"Orta",shoot:"\u015Eut"}[_.kind]||"",x+7,E+11,12,_.power>.45&&!C?"#11151b":"#fff","left")}}radar(A,e){let t=this.g,i=A.radar;if(!i)return;let s=i.w,r=s*.58,a=i.y<0?this.h-r+i.y:i.y,o=A.pitch,l=this.project(this.ball.x,this.ball.y,this.ball.z),c=y=>i.x==="center"?(this.w-s)/2:i.x<0!==y?this.w-s-Math.abs(i.x):Math.abs(i.x),h=c(!!this.aside);l&&l.x>h-36&&l.x<h+s+36&&l.y>a-28&&(this.aside=!this.aside,h=c(this.aside));let f=y=>h+(y+xA.x)/(2*xA.x)*s,p=y=>a+(y+xA.z)/(2*xA.z)*r;this.block(h,a,s,r,"rgba(17,21,27,.55)"),t.strokeStyle="rgba(255,255,255,.8)",t.lineWidth=1.25,t.strokeRect(h,a,s,r),t.beginPath(),t.moveTo(h+s/2,a),t.lineTo(h+s/2,a+r);let m=o.circle*Ce/o.w*s,g=o.box.d*Ce/o.w*s,d=o.box.h*Ce/o.h*r;t.moveTo(h+s/2+m,a+r/2),t.arc(h+s/2,a+r/2,m,0,Ms),t.stroke();for(let y of[h,h+s-g])t.strokeRect(y,a+r/2-d,g,d*2);for(let y of this.actors.values()){if(y===this.referee)continue;let x=y.p===A.selected,E=x?4.4:3.2;t.beginPath(),t.arc(f(y.x),p(y.z),E,0,Ms),t.fillStyle=this.kits[y.team].main,t.fill(),t.strokeStyle=x?"#fff":this.kits[y.team].trim,t.lineWidth=x?2:1,t.stroke()}t.fillStyle="#ffd400";let u=f(SA(this.ball.x,-xA.x,xA.x)),_=p(SA(this.ball.z,-xA.z,xA.z));t.beginPath(),t.arc(u,_,2.4,0,Ms),t.fill(),t.strokeStyle="#11151b",t.lineWidth=1,t.stroke()}meter(A){let e=Math.min(this.w-32,560),t=34,i=(this.w-e)/2,s=this.h-58,r=A.stage==="shoot",a=r?[[0,.5,"#d3202a"],[.5,.75,"#ffd400"],[.75,1,"#2f9e44"]]:[[0,.85,"#d3202a"],[.85,.95,"#ffd400"],[.95,1,"#2f9e44"]];for(let[l,c,h]of a)this.block(i+e*l,s,e*(c-l),t,h);let o=i+e*(A.meter||0);this.block(o-5,s-8,10,t+16,"#11151b"),this.block(o-3,s-6,6,t+12,"#ffffff")}captions(A,e){let t=this.cine,i=this.w,s=this.h;this.text(matchMedia("(pointer:coarse)").matches?"Ge\xE7mek i\xE7in dokun":"Ge\xE7mek i\xE7in bir tu\u015Fa bas",i-16,s-18,14,"#fff","right",600);let r=(a,o,l)=>{let c=30*e,h=String(a.number??""),f={color:this.labels[o]},p=Math.max(this.wide(h,c*1.5,900)+26,60*e),m=Math.min(i-32-p,Math.max(this.wide(a.name,c,850),150*e)+34),g=72*e,d=16,u=s-g-44;this.block(d,u,p,g,this.kits[o].main),this.text(h,d+p/2,u+g*.53,c*1.5,f.color,"center",900),this.block(d+p,u,m,g,"#fff"),this.text(a.name,d+p+16,u+g*.38,c,"#11151b","left",850,m-30),this.text(l,d+p+16,u+g*.74,15*e,"#525c67","left",600,m-30)};if(t.kind==="intro"){if(t.focus)r(t.focus,t.focus.team+(t.focus.role==="gk"?"Gk":""),A.teams[t.focus.team].name);else{let a=40*e,o=74*e,l=s-o-52,c=Math.min(i/2-12,Math.max(this.wide(A.teams.blue.name,a,900),this.wide(A.teams.red.name,a,900))+44);["blue","red"].forEach((h,f)=>{this.block(i/2+(f?3:-c-3),l,c,o,this.kits[h].main),this.text(A.teams[h].name,i/2+(f?1:-1)*(c/2+3),l+o*.54,a,this.labels[h],"center",900,c-24)})}return}t.replay&&(this.block(16,16,78,28,"#fff"),this.text("Tekrar",55,31,17,"#11151b","center",800)),(t.replay||t.t>.7)&&r(t,t.team+(t.scorer.role==="gk"?"Gk":""),`${t.minute} gol, ${A.score.blue}\u2013${A.score.red}`)}destroy(){this.clear(),this.renderer.dispose(),this.canvas.remove(),this.overlay.remove()}};function Gg(){let n=new Lt,A=(t,i,s,r,a)=>{let o=new $t(t,i);return o.position.set(s,r,a),n.add(o,o.target),o};n.add(new wn("#f4f7ff","#8b8f96",1.15));let e=A("#fff4e2",3.1,-2.2,3.6,3.4);return A("#dfeaff",1.5,3,2.2,-2.6),A("#ffffff",.55,2.4,1.2,3),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.bias=-5e-4,e.shadow.normalBias=.012,Object.assign(e.shadow.camera,{left:-1.3,right:1.3,top:2.2,bottom:-.6,near:.5,far:9}),{scene:n,camera:new Be(17,1,.5,20),key:e}}function Qh(n,A){let{player:e,kit:t,width:i,height:s}=A,r=n.studio||(n.studio=Gg()),a=n.renderer,o=e.dateOfBirth?(Date.now()-Date.parse(e.dateOfBirth))/315576e5:27;o>42&&(o=28);let l=ms({name:e.name,id:e.id,nationalityId:e.nationalityId,teamKey:e.nation||A.team,age:o,role:"mid"}),c=Ma(t),h=ds(t,n.assets.trims,8),f=ps(ya(e.name),e.jersey||"",c.color,c.outline),p=new pi(n.assets,n.align,l,{texture:h,decal:f,main:t.main,sleeve:A.sleeve}),m=new mi(xi("poster"+e.id)()),g={vx:0,vz:0,face:0,lookYaw:-(A.yaw||0)*.85,lookPitch:0,crouch:0,poses:{[A.pose||"folded"]:1}};for(let v=0;v<90;v++)m.update(1/60,g);p.apply(m.pose),p.setLod(0),p.group.rotation.y=A.yaw||0,r.scene.add(p.group);let d=r.camera,u=Math.max(A.span||.92,1.15*i/s),_=u*s/i,y=l.height+.02,x=y+_*(A.head??.04)-_/2,E=_/2/Math.tan(d.fov*Math.PI/360);d.aspect=i/s,d.position.set(0,x+.12,E),d.lookAt(0,x,0),d.updateProjectionMatrix(),r.key.target.position.set(0,1.1,0),r.key.target.updateMatrixWorld();let P={exposure:a.toneMappingExposure,ratio:a.getPixelRatio(),color:a.getClearColor(new pA),alpha:a.getClearAlpha()};a.setPixelRatio(1),a.setSize(i,s,!1),a.toneMappingExposure=1.02;let C=[0,1].map(v=>{a.setClearColor(v?"#ffffff":"#000000",1),a.render(r.scene,d);let S=document.createElement("canvas");S.width=i,S.height=s;let B=S.getContext("2d",{willReadFrequently:!0});return B.drawImage(a.domElement,0,0),{o:S,g:B,px:B.getImageData(0,0,i,s)}}),R=C[0].px.data,M=C[1].px.data;for(let v=0;v<R.length;v+=4){let S=255-Math.max(0,(M[v]-R[v]+M[v+1]-R[v+1]+M[v+2]-R[v+2])/3);if(S<3){R[v+3]=0;continue}let B=255/S;R[v]*=B,R[v+1]*=B,R[v+2]*=B,R[v+3]=S}return C[0].g.putImageData(C[0].px,0,0),r.scene.remove(p.group),p.dispose(),h.dispose(),f.dispose(),a.setClearColor(P.color,P.alpha),a.toneMappingExposure=P.exposure,a.setPixelRatio(P.ratio),n.sized="",C[0].o}var Oe=null,Vh=null,Ot="",_l={};function Qg(){if(Ot||!window.MINISAHA_PLAYERS3D||typeof DecompressionStream>"u")return!1;try{let n=document.createElement("canvas"),A=n.getContext("webgl2");return A?.getExtension("WEBGL_lose_context")?.loseContext(),A||(Ot="webgl"),!!A}catch{return Ot="webgl",!1}}var Vg,Wh=()=>Vg??(Vg=Qg());window.MINISAHA_3D={supported:Wh,get failed(){return Ot},get active(){return!!Oe?.assets&&!Ot&&!Oe.lost},load(n){return Wh()?(Vh||(Vh=(async()=>{let A=new La(n,_l);return await A.load(),Oe=A,!0})().catch(A=>(Ot=String(A?.message||A),console.error(A),document.getElementById("game3d")?.remove(),document.getElementById("game3dInfo")?.remove(),!1))),Vh):Promise.resolve(!1)},setOptions(n){_l={..._l,...n},Oe?.setOptions(n)},matchStart(n){Oe?.matchStart(n)},holding(){return!!Oe&&!Ot&&Oe.holding()},skip(){Oe?.skip()},pick(n,A,e){return Oe?.pick(n,A,e)||null},render(n,A){try{return Oe.render(n,A),!0}catch(e){return Oe.renderer.getContext().isContextLost()?(Oe.lost=!0,!1):(Ot=String(e?.message||e),console.error(e),!1)}},kit(n){return kn(n,n.kit)},kits(n,A){return wa(kn(n,n.kit),kn(A,A.kit))},distance:Nt,portrait(n){try{return Oe&&!Ot&&!Oe.lost?Qh(Oe,n):null}catch(A){return console.error(A),null}},get view(){return Oe}};})();
