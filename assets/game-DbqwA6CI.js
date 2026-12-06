/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ue="srgb",fi="srgb-linear",xs="linear",oe="srgb";const Er="300 es";class gi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gs=Math.PI/180,vs=180/Math.PI;function Li(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ae[s&255]+Ae[s>>8&255]+Ae[s>>16&255]+Ae[s>>24&255]+"-"+Ae[t&255]+Ae[t>>8&255]+"-"+Ae[t>>16&15|64]+Ae[t>>24&255]+"-"+Ae[e&63|128]+Ae[e>>8&255]+"-"+Ae[e>>16&255]+Ae[e>>24&255]+Ae[n&255]+Ae[n>>8&255]+Ae[n>>16&255]+Ae[n>>24&255]).toLowerCase()}function Yt(s,t,e){return Math.max(t,Math.min(e,s))}function oa(s,t){return(s%t+t)%t}function Rs(s,t,e){return(1-e)*s+e*t}function vi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Fe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class $t{constructor(t=0,e=0){$t.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Gt{constructor(t,e,n,i,r,o,a,l,c){Gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],p=n[5],g=n[8],_=i[0],m=i[3],h=i[6],v=i[1],y=i[4],x=i[7],M=i[2],A=i[5],C=i[8];return r[0]=o*_+a*v+l*M,r[3]=o*m+a*y+l*A,r[6]=o*h+a*x+l*C,r[1]=c*_+u*v+f*M,r[4]=c*m+u*y+f*A,r[7]=c*h+u*x+f*C,r[2]=d*_+p*v+g*M,r[5]=d*m+p*y+g*A,r[8]=d*h+p*x+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,d=a*l-u*r,p=c*r-o*l,g=e*f+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=f*_,t[1]=(i*c-u*n)*_,t[2]=(a*n-i*o)*_,t[3]=d*_,t[4]=(u*e-i*l)*_,t[5]=(i*r-a*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Cs.makeScale(t,e)),this}rotate(t){return this.premultiply(Cs.makeRotation(-t)),this}translate(t,e){return this.premultiply(Cs.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Cs=new Gt;function Lo(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ms(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function aa(){const s=Ms("canvas");return s.style.display="block",s}const wr={};function ii(s){s in wr||(wr[s]=!0,console.warn(s))}function la(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ca(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ha(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ar=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rr=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function da(){const s={enabled:!0,workingColorSpace:fi,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===oe&&(i.r=un(i.r),i.g=un(i.g),i.b=un(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===oe&&(i.r=hi(i.r),i.g=hi(i.g),i.b=hi(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?xs:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[fi]:{primaries:t,whitePoint:n,transfer:xs,toXYZ:Ar,fromXYZ:Rr,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:Ar,fromXYZ:Rr,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),s}const Jt=da();function un(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function hi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Hn;class ua{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Hn===void 0&&(Hn=Ms("canvas")),Hn.width=t.width,Hn.height=t.height;const n=Hn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Hn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ms("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=un(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(un(e[n]/255)*255):e[n]=un(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let fa=0;class Io{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fa++}),this.uuid=Li(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ps(i[o].image)):r.push(Ps(i[o]))}else r=Ps(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ps(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ua.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pa=0;class Ce extends gi{constructor(t=Ce.DEFAULT_IMAGE,e=Ce.DEFAULT_MAPPING,n=1001,i=1001,r=1006,o=1008,a=1023,l=1009,c=Ce.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pa++}),this.uuid=Li(),this.name="",this.source=new Io(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ce.DEFAULT_IMAGE=null;Ce.DEFAULT_MAPPING=300;Ce.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,n=0,i=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],h=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(p+1)/2,M=(h+1)/2,A=(u+d)/4,C=(f+_)/4,D=(g+m)/4;return y>x&&y>M?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=A/n,r=C/n):x>M?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=A/i,r=D/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=C/r,i=D/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-_)/v,this.z=(d-u)/v,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ma extends gi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ce(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new Io(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class On extends ma{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Fo extends Ce{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ga extends Ce{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ii{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],f=n[i+3];const d=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(f!==_||l!==d||c!==p||u!==g){let m=1-a;const h=l*d+c*p+u*g+f*_,v=h>=0?1:-1,y=1-h*h;if(y>Number.EPSILON){const M=Math.sqrt(y),A=Math.atan2(M,h*v);m=Math.sin(m*A)/M,a=Math.sin(a*A)/M}const x=a*v;if(l=l*m+d*x,c=c*m+p*x,u=u*m+g*x,f=f*m+_*x,m===1-a){const M=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=M,c*=M,u*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],f=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+u*f+l*p-c*d,t[e+1]=l*g+u*d+c*f-a*p,t[e+2]=c*g+u*p+a*d-l*f,t[e+3]=u*g-a*f-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),f=a(r/2),d=l(n/2),p=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*f+c*p*g,this._y=c*p*f-d*u*g,this._z=c*u*g+d*p*f,this._w=c*u*f-d*p*g;break;case"YXZ":this._x=d*u*f+c*p*g,this._y=c*p*f-d*u*g,this._z=c*u*g-d*p*f,this._w=c*u*f+d*p*g;break;case"ZXY":this._x=d*u*f-c*p*g,this._y=c*p*f+d*u*g,this._z=c*u*g+d*p*f,this._w=c*u*f-d*p*g;break;case"ZYX":this._x=d*u*f-c*p*g,this._y=c*p*f+d*u*g,this._z=c*u*g-d*p*f,this._w=c*u*f+d*p*g;break;case"YZX":this._x=d*u*f+c*p*g,this._y=c*p*f+d*u*g,this._z=c*u*g-d*p*f,this._w=c*u*f-d*p*g;break;case"XZY":this._x=d*u*f-c*p*g,this._y=c*p*f-d*u*g,this._z=c*u*g+d*p*f,this._w=c*u*f+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=n+a+f;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>f){const p=2*Math.sqrt(1+n-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+f-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cr.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cr.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-r*i),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=i+l*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ds.copy(this).projectOnVector(t),this.sub(Ds)}reflect(t){return this.sub(Ds.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ds=new U,Cr=new Ii;class zn{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ke.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ke.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ke.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ke):Ke.fromBufferAttribute(r,o),Ke.applyMatrix4(t.matrixWorld),this.expandByPoint(Ke);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bi.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bi.copy(n.boundingBox)),Bi.applyMatrix4(t.matrixWorld),this.union(Bi)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ke),Ke.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Mi),Oi.subVectors(this.max,Mi),Vn.subVectors(t.a,Mi),Wn.subVectors(t.b,Mi),Xn.subVectors(t.c,Mi),fn.subVectors(Wn,Vn),pn.subVectors(Xn,Wn),En.subVectors(Vn,Xn);let e=[0,-fn.z,fn.y,0,-pn.z,pn.y,0,-En.z,En.y,fn.z,0,-fn.x,pn.z,0,-pn.x,En.z,0,-En.x,-fn.y,fn.x,0,-pn.y,pn.x,0,-En.y,En.x,0];return!Ls(e,Vn,Wn,Xn,Oi)||(e=[1,0,0,0,1,0,0,0,1],!Ls(e,Vn,Wn,Xn,Oi))?!1:(zi.crossVectors(fn,pn),e=[zi.x,zi.y,zi.z],Ls(e,Vn,Wn,Xn,Oi))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ke).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ke).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(on[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),on[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),on[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),on[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),on[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),on[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),on[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),on[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(on),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const on=[new U,new U,new U,new U,new U,new U,new U,new U],Ke=new U,Bi=new zn,Vn=new U,Wn=new U,Xn=new U,fn=new U,pn=new U,En=new U,Mi=new U,Oi=new U,zi=new U,wn=new U;function Ls(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){wn.fromArray(s,r);const a=i.x*Math.abs(wn.x)+i.y*Math.abs(wn.y)+i.z*Math.abs(wn.z),l=t.dot(wn),c=e.dot(wn),u=n.dot(wn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const _a=new zn,yi=new U,Is=new U;class Gn{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):_a.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yi.subVectors(t,this.center);const e=yi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(yi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Is.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yi.copy(t.center).add(Is)),this.expandByPoint(yi.copy(t.center).sub(Is))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const an=new U,Fs=new U,Gi=new U,mn=new U,Us=new U,ki=new U,Ns=new U;class cr{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,an)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=an.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(an.copy(this.origin).addScaledVector(this.direction,e),an.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Fs.copy(t).add(e).multiplyScalar(.5),Gi.copy(e).sub(t).normalize(),mn.copy(this.origin).sub(Fs);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Gi),a=mn.dot(this.direction),l=-mn.dot(Gi),c=mn.lengthSq(),u=Math.abs(1-o*o);let f,d,p,g;if(u>0)if(f=o*l-a,d=o*a-l,g=r*u,f>=0)if(d>=-g)if(d<=g){const _=1/u;f*=_,d*=_,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Fs).addScaledVector(Gi,d),p}intersectSphere(t,e){an.subVectors(t.center,this.origin);const n=an.dot(this.direction),i=an.dot(an)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,an)!==null}intersectTriangle(t,e,n,i,r){Us.subVectors(e,t),ki.subVectors(n,t),Ns.crossVectors(Us,ki);let o=this.direction.dot(Ns),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;mn.subVectors(this.origin,t);const l=a*this.direction.dot(ki.crossVectors(mn,ki));if(l<0)return null;const c=a*this.direction.dot(Us.cross(mn));if(c<0||l+c>o)return null;const u=-a*mn.dot(Ns);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ae{constructor(t,e,n,i,r,o,a,l,c,u,f,d,p,g,_,m){ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,u,f,d,p,g,_,m)}set(t,e,n,i,r,o,a,l,c,u,f,d,p,g,_,m){const h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=i,h[1]=r,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=d,h[3]=p,h[7]=g,h[11]=_,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ae().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/qn.setFromMatrixColumn(t,0).length(),r=1/qn.setFromMatrixColumn(t,1).length(),o=1/qn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const d=o*u,p=o*f,g=a*u,_=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=p+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*u,p=l*f,g=c*u,_=c*f;e[0]=d+_*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=p*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*u,p=l*f,g=c*u,_=c*f;e[0]=d-_*a,e[4]=-o*f,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*u,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*u,p=o*f,g=a*u,_=a*f;e[0]=l*u,e[4]=g*c-p,e[8]=d*c+_,e[1]=l*f,e[5]=_*c+d,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=_-d*f,e[8]=g*f+p,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*f+g,e[10]=d-_*f}else if(t.order==="XZY"){const d=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+_,e[5]=o*u,e[9]=p*f-g,e[2]=g*f-p,e[6]=a*u,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xa,t,va)}lookAt(t,e,n){const i=this.elements;return ze.subVectors(t,e),ze.lengthSq()===0&&(ze.z=1),ze.normalize(),gn.crossVectors(n,ze),gn.lengthSq()===0&&(Math.abs(n.z)===1?ze.x+=1e-4:ze.z+=1e-4,ze.normalize(),gn.crossVectors(n,ze)),gn.normalize(),Hi.crossVectors(ze,gn),i[0]=gn.x,i[4]=Hi.x,i[8]=ze.x,i[1]=gn.y,i[5]=Hi.y,i[9]=ze.y,i[2]=gn.z,i[6]=Hi.z,i[10]=ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],h=n[14],v=n[3],y=n[7],x=n[11],M=n[15],A=i[0],C=i[4],D=i[8],T=i[12],S=i[1],L=i[5],N=i[9],F=i[13],Y=i[2],P=i[6],$=i[10],st=i[14],W=i[3],rt=i[7],mt=i[11],St=i[15];return r[0]=o*A+a*S+l*Y+c*W,r[4]=o*C+a*L+l*P+c*rt,r[8]=o*D+a*N+l*$+c*mt,r[12]=o*T+a*F+l*st+c*St,r[1]=u*A+f*S+d*Y+p*W,r[5]=u*C+f*L+d*P+p*rt,r[9]=u*D+f*N+d*$+p*mt,r[13]=u*T+f*F+d*st+p*St,r[2]=g*A+_*S+m*Y+h*W,r[6]=g*C+_*L+m*P+h*rt,r[10]=g*D+_*N+m*$+h*mt,r[14]=g*T+_*F+m*st+h*St,r[3]=v*A+y*S+x*Y+M*W,r[7]=v*C+y*L+x*P+M*rt,r[11]=v*D+y*N+x*$+M*mt,r[15]=v*T+y*F+x*st+M*St,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],p=t[14],g=t[3],_=t[7],m=t[11],h=t[15];return g*(+r*l*f-i*c*f-r*a*d+n*c*d+i*a*p-n*l*p)+_*(+e*l*p-e*c*d+r*o*d-i*o*p+i*c*u-r*l*u)+m*(+e*c*f-e*a*p-r*o*f+n*o*p+r*a*u-n*c*u)+h*(-i*a*u-e*l*f+e*a*d+i*o*f-n*o*d+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],p=t[11],g=t[12],_=t[13],m=t[14],h=t[15],v=f*m*c-_*d*c+_*l*p-a*m*p-f*l*h+a*d*h,y=g*d*c-u*m*c-g*l*p+o*m*p+u*l*h-o*d*h,x=u*_*c-g*f*c+g*a*p-o*_*p-u*a*h+o*f*h,M=g*f*l-u*_*l-g*a*d+o*_*d+u*a*m-o*f*m,A=e*v+n*y+i*x+r*M;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=v*C,t[1]=(_*d*r-f*m*r-_*i*p+n*m*p+f*i*h-n*d*h)*C,t[2]=(a*m*r-_*l*r+_*i*c-n*m*c-a*i*h+n*l*h)*C,t[3]=(f*l*r-a*d*r-f*i*c+n*d*c+a*i*p-n*l*p)*C,t[4]=y*C,t[5]=(u*m*r-g*d*r+g*i*p-e*m*p-u*i*h+e*d*h)*C,t[6]=(g*l*r-o*m*r-g*i*c+e*m*c+o*i*h-e*l*h)*C,t[7]=(o*d*r-u*l*r+u*i*c-e*d*c-o*i*p+e*l*p)*C,t[8]=x*C,t[9]=(g*f*r-u*_*r-g*n*p+e*_*p+u*n*h-e*f*h)*C,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*h+e*a*h)*C,t[11]=(u*a*r-o*f*r-u*n*c+e*f*c+o*n*p-e*a*p)*C,t[12]=M*C,t[13]=(u*_*i-g*f*i+g*n*d-e*_*d-u*n*m+e*f*m)*C,t[14]=(g*a*i-o*_*i-g*n*l+e*_*l+o*n*m-e*a*m)*C,t[15]=(o*f*i-u*a*i+u*n*l-e*f*l-o*n*d+e*a*d)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,f=a+a,d=r*c,p=r*u,g=r*f,_=o*u,m=o*f,h=a*f,v=l*c,y=l*u,x=l*f,M=n.x,A=n.y,C=n.z;return i[0]=(1-(_+h))*M,i[1]=(p+x)*M,i[2]=(g-y)*M,i[3]=0,i[4]=(p-x)*A,i[5]=(1-(d+h))*A,i[6]=(m+v)*A,i[7]=0,i[8]=(g+y)*C,i[9]=(m-v)*C,i[10]=(1-(d+_))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=qn.set(i[0],i[1],i[2]).length();const o=qn.set(i[4],i[5],i[6]).length(),a=qn.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Ze.copy(this);const c=1/r,u=1/o,f=1/a;return Ze.elements[0]*=c,Ze.elements[1]*=c,Ze.elements[2]*=c,Ze.elements[4]*=u,Ze.elements[5]*=u,Ze.elements[6]*=u,Ze.elements[8]*=f,Ze.elements[9]*=f,Ze.elements[10]*=f,e.setFromRotationMatrix(Ze),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=2e3){const l=this.elements,c=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let p,g;if(a===2e3)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===2001)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=2e3){const l=this.elements,c=1/(e-t),u=1/(n-i),f=1/(o-r),d=(e+t)*c,p=(n+i)*u;let g,_;if(a===2e3)g=(o+r)*f,_=-2*f;else if(a===2001)g=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const qn=new U,Ze=new ae,xa=new U(0,0,0),va=new U(1,1,1),gn=new U,Hi=new U,ze=new U,Pr=new ae,Dr=new Ii;class en{constructor(t=0,e=0,n=0,i=en.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],f=i[2],d=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Pr.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pr,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dr.setFromEuler(this),this.setFromQuaternion(Dr,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}en.DEFAULT_ORDER="XYZ";class Uo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ma=0;const Lr=new U,$n=new Ii,ln=new ae,Vi=new U,Si=new U,ya=new U,Sa=new Ii,Ir=new U(1,0,0),Fr=new U(0,1,0),Ur=new U(0,0,1),Nr={type:"added"},ba={type:"removed"},Yn={type:"childadded",child:null},Bs={type:"childremoved",child:null};class le extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ma++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=le.DEFAULT_UP.clone();const t=new U,e=new en,n=new Ii,i=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ae},normalMatrix:{value:new Gt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=le.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $n.setFromAxisAngle(t,e),this.quaternion.multiply($n),this}rotateOnWorldAxis(t,e){return $n.setFromAxisAngle(t,e),this.quaternion.premultiply($n),this}rotateX(t){return this.rotateOnAxis(Ir,t)}rotateY(t){return this.rotateOnAxis(Fr,t)}rotateZ(t){return this.rotateOnAxis(Ur,t)}translateOnAxis(t,e){return Lr.copy(t).applyQuaternion(this.quaternion),this.position.add(Lr.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ir,t)}translateY(t){return this.translateOnAxis(Fr,t)}translateZ(t){return this.translateOnAxis(Ur,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vi.copy(t):Vi.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Si.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ln.lookAt(Si,Vi,this.up):ln.lookAt(Vi,Si,this.up),this.quaternion.setFromRotationMatrix(ln),i&&(ln.extractRotation(i.matrixWorld),$n.setFromRotationMatrix(ln),this.quaternion.premultiply($n.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nr),Yn.child=t,this.dispatchEvent(Yn),Yn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ba),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nr),Yn.child=t,this.dispatchEvent(Yn),Yn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Si,t,ya),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Si,Sa,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}le.DEFAULT_UP=new U(0,1,0);le.DEFAULT_MATRIX_AUTO_UPDATE=!0;le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Je=new U,cn=new U,Os=new U,hn=new U,jn=new U,Kn=new U,Br=new U,zs=new U,Gs=new U,ks=new U,Hs=new fe,Vs=new fe,Ws=new fe;class $e{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Je.subVectors(t,e),i.cross(Je);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Je.subVectors(i,e),cn.subVectors(n,e),Os.subVectors(t,e);const o=Je.dot(Je),a=Je.dot(cn),l=Je.dot(Os),c=cn.dot(cn),u=cn.dot(Os),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const d=1/f,p=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,hn)===null?!1:hn.x>=0&&hn.y>=0&&hn.x+hn.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hn.x),l.addScaledVector(o,hn.y),l.addScaledVector(a,hn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Hs.setScalar(0),Vs.setScalar(0),Ws.setScalar(0),Hs.fromBufferAttribute(t,e),Vs.fromBufferAttribute(t,n),Ws.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Hs,r.x),o.addScaledVector(Vs,r.y),o.addScaledVector(Ws,r.z),o}static isFrontFacing(t,e,n,i){return Je.subVectors(n,e),cn.subVectors(t,e),Je.cross(cn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Je.subVectors(this.c,this.b),cn.subVectors(this.a,this.b),Je.cross(cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return $e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return $e.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return $e.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return $e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return $e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;jn.subVectors(i,n),Kn.subVectors(r,n),zs.subVectors(t,n);const l=jn.dot(zs),c=Kn.dot(zs);if(l<=0&&c<=0)return e.copy(n);Gs.subVectors(t,i);const u=jn.dot(Gs),f=Kn.dot(Gs);if(u>=0&&f<=u)return e.copy(i);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(jn,o);ks.subVectors(t,r);const p=jn.dot(ks),g=Kn.dot(ks);if(g>=0&&p<=g)return e.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Kn,a);const m=u*g-p*f;if(m<=0&&f-u>=0&&p-g>=0)return Br.subVectors(r,i),a=(f-u)/(f-u+(p-g)),e.copy(i).addScaledVector(Br,a);const h=1/(m+_+d);return o=_*h,a=d*h,e.copy(n).addScaledVector(jn,o).addScaledVector(Kn,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const No={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_n={h:0,s:0,l:0},Wi={h:0,s:0,l:0};function Xs(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Jt.workingColorSpace){if(t=oa(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Xs(o,r,t+1/3),this.g=Xs(o,r,t),this.b=Xs(o,r,t-1/3)}return Jt.toWorkingColorSpace(this,i),this}setStyle(t,e=Ue){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){const n=No[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=un(t.r),this.g=un(t.g),this.b=un(t.b),this}copyLinearToSRGB(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return Jt.fromWorkingColorSpace(Re.copy(this),t),Math.round(Yt(Re.r*255,0,255))*65536+Math.round(Yt(Re.g*255,0,255))*256+Math.round(Yt(Re.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(Re.copy(this),e);const n=Re.r,i=Re.g,r=Re.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(Re.copy(this),e),t.r=Re.r,t.g=Re.g,t.b=Re.b,t}getStyle(t=Ue){Jt.fromWorkingColorSpace(Re.copy(this),t);const e=Re.r,n=Re.g,i=Re.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(_n),this.setHSL(_n.h+t,_n.s+e,_n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_n),t.getHSL(Wi);const n=Rs(_n.h,Wi.h,e),i=Rs(_n.s,Wi.s,e),r=Rs(_n.l,Wi.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Re=new kt;kt.NAMES=No;let Ta=0;class Sn extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ta++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Le extends Sn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const me=new U,Xi=new $t;class Ne{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xi.fromBufferAttribute(this,e),Xi.applyMatrix3(t),this.setXY(e,Xi.x,Xi.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),i=Fe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),i=Fe(i,this.array),r=Fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==35044&&(t.usage=this.usage),t}}class Bo extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Oo extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ne extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ea=0;const We=new ae,qs=new le,Zn=new U,Ge=new zn,bi=new zn,ye=new U;class Se extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ea++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lo(t)?Oo:Bo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return We.makeRotationFromQuaternion(t),this.applyMatrix4(We),this}rotateX(t){return We.makeRotationX(t),this.applyMatrix4(We),this}rotateY(t){return We.makeRotationY(t),this.applyMatrix4(We),this}rotateZ(t){return We.makeRotationZ(t),this.applyMatrix4(We),this}translate(t,e,n){return We.makeTranslation(t,e,n),this.applyMatrix4(We),this}scale(t,e,n){return We.makeScale(t,e,n),this.applyMatrix4(We),this}lookAt(t){return qs.lookAt(t),qs.updateMatrix(),this.applyMatrix4(qs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zn).negate(),this.translate(Zn.x,Zn.y,Zn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Ge.setFromBufferAttribute(r),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,Ge.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,Ge.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(Ge.min),this.boundingBox.expandByPoint(Ge.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(Ge.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];bi.setFromBufferAttribute(a),this.morphTargetsRelative?(ye.addVectors(Ge.min,bi.min),Ge.expandByPoint(ye),ye.addVectors(Ge.max,bi.max),Ge.expandByPoint(ye)):(Ge.expandByPoint(bi.min),Ge.expandByPoint(bi.max))}Ge.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)ye.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ye));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ye.fromBufferAttribute(a,c),l&&(Zn.fromBufferAttribute(t,c),ye.add(Zn)),i=Math.max(i,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ne(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new U,l[D]=new U;const c=new U,u=new U,f=new U,d=new $t,p=new $t,g=new $t,_=new U,m=new U;function h(D,T,S){c.fromBufferAttribute(n,D),u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,S),d.fromBufferAttribute(r,D),p.fromBufferAttribute(r,T),g.fromBufferAttribute(r,S),u.sub(c),f.sub(c),p.sub(d),g.sub(d);const L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(L),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(L),a[D].add(_),a[T].add(_),a[S].add(_),l[D].add(m),l[T].add(m),l[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let D=0,T=v.length;D<T;++D){const S=v[D],L=S.start,N=S.count;for(let F=L,Y=L+N;F<Y;F+=3)h(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const y=new U,x=new U,M=new U,A=new U;function C(D){M.fromBufferAttribute(i,D),A.copy(M);const T=a[D];y.copy(T),y.sub(M.multiplyScalar(M.dot(T))).normalize(),x.crossVectors(A,T);const L=x.dot(l[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,L)}for(let D=0,T=v.length;D<T;++D){const S=v[D],L=S.start,N=S.count;for(let F=L,Y=L+N;F<Y;F+=3)C(t.getX(F+0)),C(t.getX(F+1)),C(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const i=new U,r=new U,o=new U,a=new U,l=new U,c=new U,u=new U,f=new U;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*u;for(let h=0;h<u;h++)d[g++]=c[p++]}return new Ne(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Se,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){const d=c[u],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const p=c[f];u.push(p.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],f=r[c];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Or=new ae,An=new cr,qi=new Gn,zr=new U,$i=new U,Yi=new U,ji=new U,$s=new U,Ki=new U,Gr=new U,Zi=new U;class Dt extends le{constructor(t=new Se,e=new Le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Ki.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],f=r[l];u!==0&&($s.fromBufferAttribute(f,t),o?Ki.addScaledVector($s,u):Ki.addScaledVector($s.sub(e),u))}e.add(Ki)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qi.copy(n.boundingSphere),qi.applyMatrix4(r),An.copy(t.ray).recast(t.near),!(qi.containsPoint(An.origin)===!1&&(An.intersectSphere(qi,zr)===null||An.origin.distanceToSquared(zr)>(t.far-t.near)**2))&&(Or.copy(r).invert(),An.copy(t.ray).applyMatrix4(Or),!(n.boundingBox!==null&&An.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,An)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],h=o[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,M=y;x<M;x+=3){const A=a.getX(x),C=a.getX(x+1),D=a.getX(x+2);i=Ji(this,h,t,n,c,u,f,A,C,D),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,h=_;m<h;m+=3){const v=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);i=Ji(this,o,t,n,c,u,f,v,y,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],h=o[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,M=y;x<M;x+=3){const A=x,C=x+1,D=x+2;i=Ji(this,h,t,n,c,u,f,A,C,D),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,h=_;m<h;m+=3){const v=m,y=m+1,x=m+2;i=Ji(this,o,t,n,c,u,f,v,y,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function wa(s,t,e,n,i,r,o,a){let l;if(t.side===1?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===0,a),l===null)return null;Zi.copy(a),Zi.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Zi);return c<e.near||c>e.far?null:{distance:c,point:Zi.clone(),object:s}}function Ji(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,$i),s.getVertexPosition(l,Yi),s.getVertexPosition(c,ji);const u=wa(s,t,e,n,$i,Yi,ji,Gr);if(u){const f=new U;$e.getBarycoord(Gr,$i,Yi,ji,f),i&&(u.uv=$e.getInterpolatedAttribute(i,a,l,c,f,new $t)),r&&(u.uv1=$e.getInterpolatedAttribute(r,a,l,c,f,new $t)),o&&(u.normal=$e.getInterpolatedAttribute(o,a,l,c,f,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new U,materialIndex:0};$e.getNormal($i,Yi,ji,d.normal),u.face=d,u.barycoord=f}return u}class Be extends Se{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],f=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(f,2));function g(_,m,h,v,y,x,M,A,C,D,T){const S=x/C,L=M/D,N=x/2,F=M/2,Y=A/2,P=C+1,$=D+1;let st=0,W=0;const rt=new U;for(let mt=0;mt<$;mt++){const St=mt*L-F;for(let Pt=0;Pt<P;Pt++){const Vt=Pt*S-N;rt[_]=Vt*v,rt[m]=St*y,rt[h]=Y,c.push(rt.x,rt.y,rt.z),rt[_]=0,rt[m]=0,rt[h]=A>0?1:-1,u.push(rt.x,rt.y,rt.z),f.push(Pt/C),f.push(1-mt/D),st+=1}}for(let mt=0;mt<D;mt++)for(let St=0;St<C;St++){const Pt=d+St+P*mt,Vt=d+St+P*(mt+1),G=d+(St+1)+P*(mt+1),Z=d+(St+1)+P*mt;l.push(Pt,Vt,Z),l.push(Vt,G,Z),W+=6}a.addGroup(p,W,T),p+=W,d+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function pi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function De(s){const t={};for(let e=0;e<s.length;e++){const n=pi(s[e]);for(const i in n)t[i]=n[i]}return t}function Aa(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function zo(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const Ra={clone:pi,merge:De};var Ca=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pa=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yn extends Sn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ca,this.fragmentShader=Pa,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=pi(t.uniforms),this.uniformsGroups=Aa(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Go extends le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=2e3}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const xn=new U,kr=new $t,Hr=new $t;class ke extends Go{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(gs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xn.x,xn.y).multiplyScalar(-t/xn.z),xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xn.x,xn.y).multiplyScalar(-t/xn.z)}getViewSize(t,e){return this.getViewBounds(t,kr,Hr),e.subVectors(Hr,kr)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(gs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Jn=-90,Qn=1;class Da extends le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new ke(Jn,Qn,t,e);i.layers=this.layers,this.add(i);const r=new ke(Jn,Qn,t,e);r.layers=this.layers,this.add(r);const o=new ke(Jn,Qn,t,e);o.layers=this.layers,this.add(o);const a=new ke(Jn,Qn,t,e);a.layers=this.layers,this.add(a);const l=new ke(Jn,Qn,t,e);l.layers=this.layers,this.add(l);const c=new ke(Jn,Qn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(f,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ko extends Ce{constructor(t,e,n,i,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:301,super(t,e,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class La extends On{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ko(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:1006}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Be(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:pi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=e;const o=new Dt(i,r),a=e.minFilter;return e.minFilter===1008&&(e.minFilter=1006),new Da(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class hr{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new kt(t),this.near=e,this.far=n}clone(){return new hr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ia extends le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ho extends Ce{constructor(t=null,e=1,n=1,i,r,o,a,l,c=1003,u=1003,f,d){super(null,o,a,l,c,u,i,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vr extends Ne{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ti=new ae,Wr=new ae,Qi=[],Xr=new zn,Fa=new ae,Ti=new Dt,Ei=new Gn;class rr extends Dt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Fa)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ti),Xr.copy(t.boundingBox).applyMatrix4(ti),this.boundingBox.union(Xr)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ti),Ei.copy(t.boundingSphere).applyMatrix4(ti),this.boundingSphere.union(Ei)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Ti.geometry=this.geometry,Ti.material=this.material,Ti.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ei.copy(this.boundingSphere),Ei.applyMatrix4(n),t.ray.intersectsSphere(Ei)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ti),Wr.multiplyMatrices(n,ti),Ti.matrixWorld=Wr,Ti.raycast(t,Qi);for(let o=0,a=Qi.length;o<a;o++){const l=Qi[o];l.instanceId=r,l.object=this,e.push(l)}Qi.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ho(new Float32Array(i*this.count),i,this.count,1028,1015));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Ys=new U,Ua=new U,Na=new Gt;class In{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Ys.subVectors(n,e).cross(Ua.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ys),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Na.getNormalMatrix(t),i=this.coplanarPoint(Ys).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Rn=new Gn,ts=new U;class dr{constructor(t=new In,e=new In,n=new In,i=new In,r=new In,o=new In){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],f=i[6],d=i[7],p=i[8],g=i[9],_=i[10],m=i[11],h=i[12],v=i[13],y=i[14],x=i[15];if(n[0].setComponents(l-r,d-c,m-p,x-h).normalize(),n[1].setComponents(l+r,d+c,m+p,x+h).normalize(),n[2].setComponents(l+o,d+u,m+g,x+v).normalize(),n[3].setComponents(l-o,d-u,m-g,x-v).normalize(),n[4].setComponents(l-a,d-f,m-_,x-y).normalize(),e===2e3)n[5].setComponents(l+a,d+f,m+_,x+y).normalize();else if(e===2001)n[5].setComponents(a,f,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rn)}intersectsSprite(t){return Rn.center.set(0,0,0),Rn.radius=.7071067811865476,Rn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(ts.x=i.normal.x>0?t.max.x:t.min.x,ts.y=i.normal.y>0?t.max.y:t.min.y,ts.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ts)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Vo extends Sn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ys=new U,Ss=new U,qr=new ae,wi=new cr,es=new Gn,js=new U,$r=new U;class Ba extends le{constructor(t=new Se,e=new Vo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)ys.fromBufferAttribute(e,i-1),Ss.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ys.distanceTo(Ss);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),es.copy(n.boundingSphere),es.applyMatrix4(i),es.radius+=r,t.ray.intersectsSphere(es)===!1)return;qr.copy(i).invert(),wi.copy(t.ray).applyMatrix4(qr);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){const h=u.getX(_),v=u.getX(_+1),y=ns(this,t,wi,l,h,v);y&&e.push(y)}if(this.isLineLoop){const _=u.getX(g-1),m=u.getX(p),h=ns(this,t,wi,l,_,m);h&&e.push(h)}}else{const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){const h=ns(this,t,wi,l,_,_+1);h&&e.push(h)}if(this.isLineLoop){const _=ns(this,t,wi,l,g-1,p);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ns(s,t,e,n,i,r){const o=s.geometry.attributes.position;if(ys.fromBufferAttribute(o,i),Ss.fromBufferAttribute(o,r),e.distanceSqToSegment(ys,Ss,js,$r)>n)return;js.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(js);if(!(l<t.near||l>t.far))return{distance:l,point:$r.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Yr=new U,jr=new U;class Oa extends Ba{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Yr.fromBufferAttribute(e,i),jr.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Yr.distanceTo(jr);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Wo extends Sn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Kr=new ae,or=new cr,is=new Gn,ss=new U;class za extends le{constructor(t=new Se,e=new Wo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),is.copy(n.boundingSphere),is.applyMatrix4(i),is.radius+=r,t.ray.intersectsSphere(is)===!1)return;Kr.copy(i).invert(),or.copy(t.ray).applyMatrix4(Kr);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,_=p;g<_;g++){const m=c.getX(g);ss.fromBufferAttribute(f,m),Zr(ss,m,l,i,t,e,this)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let g=d,_=p;g<_;g++)ss.fromBufferAttribute(f,g),Zr(ss,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Zr(s,t,e,n,i,r,o){const a=or.distanceSqToPoint(s);if(a<e){const l=new U;or.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Kt extends le{constructor(){super(),this.isGroup=!0,this.type="Group"}}class si extends Ce{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xo extends Ce{constructor(t,e,n,i,r,o,a,l,c,u=1026){if(u!==1026&&u!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===1026&&(n=1014),n===void 0&&u===1027&&(n=1020),super(null,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:1003,this.minFilter=l!==void 0?l:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ur extends Se{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new U,u=new $t;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){const p=n+f/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ur(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Bn extends Se{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const u=[],f=[],d=[],p=[];let g=0;const _=[],m=n/2;let h=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(p,2));function v(){const x=new U,M=new U;let A=0;const C=(e-t)/n;for(let D=0;D<=r;D++){const T=[],S=D/r,L=S*(e-t)+t;for(let N=0;N<=i;N++){const F=N/i,Y=F*l+a,P=Math.sin(Y),$=Math.cos(Y);M.x=L*P,M.y=-S*n+m,M.z=L*$,f.push(M.x,M.y,M.z),x.set(P,C,$).normalize(),d.push(x.x,x.y,x.z),p.push(F,1-S),T.push(g++)}_.push(T)}for(let D=0;D<i;D++)for(let T=0;T<r;T++){const S=_[T][D],L=_[T+1][D],N=_[T+1][D+1],F=_[T][D+1];(t>0||T!==0)&&(u.push(S,L,F),A+=3),(e>0||T!==r-1)&&(u.push(L,N,F),A+=3)}c.addGroup(h,A,0),h+=A}function y(x){const M=g,A=new $t,C=new U;let D=0;const T=x===!0?t:e,S=x===!0?1:-1;for(let N=1;N<=i;N++)f.push(0,m*S,0),d.push(0,S,0),p.push(.5,.5),g++;const L=g;for(let N=0;N<=i;N++){const Y=N/i*l+a,P=Math.cos(Y),$=Math.sin(Y);C.x=T*$,C.y=m*S,C.z=T*P,f.push(C.x,C.y,C.z),d.push(0,S,0),A.x=P*.5+.5,A.y=$*.5*S+.5,p.push(A.x,A.y),g++}for(let N=0;N<i;N++){const F=M+N,Y=L+N;x===!0?u.push(Y,Y+1,F):u.push(Y+1,Y,F),D+=3}c.addGroup(h,D,x===!0?1:2),h+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class di extends Bn{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new di(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fi extends Se{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),c(n),u(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new U,x=new U,M=new U;for(let A=0;A<e.length;A+=3)p(e[A+0],y),p(e[A+1],x),p(e[A+2],M),l(y,x,M,v)}function l(v,y,x,M){const A=M+1,C=[];for(let D=0;D<=A;D++){C[D]=[];const T=v.clone().lerp(x,D/A),S=y.clone().lerp(x,D/A),L=A-D;for(let N=0;N<=L;N++)N===0&&D===A?C[D][N]=T:C[D][N]=T.clone().lerp(S,N/L)}for(let D=0;D<A;D++)for(let T=0;T<2*(A-D)-1;T++){const S=Math.floor(T/2);T%2===0?(d(C[D][S+1]),d(C[D+1][S]),d(C[D][S])):(d(C[D][S+1]),d(C[D+1][S+1]),d(C[D+1][S]))}}function c(v){const y=new U;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(v),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function u(){const v=new U;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];const x=m(v)/2/Math.PI+.5,M=h(v)/Math.PI+.5;o.push(x,1-M)}g(),f()}function f(){for(let v=0;v<o.length;v+=6){const y=o[v+0],x=o[v+2],M=o[v+4],A=Math.max(y,x,M),C=Math.min(y,x,M);A>.9&&C<.1&&(y<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),M<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function p(v,y){const x=v*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function g(){const v=new U,y=new U,x=new U,M=new U,A=new $t,C=new $t,D=new $t;for(let T=0,S=0;T<r.length;T+=9,S+=6){v.set(r[T+0],r[T+1],r[T+2]),y.set(r[T+3],r[T+4],r[T+5]),x.set(r[T+6],r[T+7],r[T+8]),A.set(o[S+0],o[S+1]),C.set(o[S+2],o[S+3]),D.set(o[S+4],o[S+5]),M.copy(v).add(y).add(x).divideScalar(3);const L=m(M);_(A,S+0,v,L),_(C,S+2,y,L),_(D,S+4,x,L)}}function _(v,y,x,M){M<0&&v.x===1&&(o[y]=v.x-1),x.x===0&&x.z===0&&(o[y]=M/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function h(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fi(t.vertices,t.indices,t.radius,t.details)}}class sn extends Fi{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new sn(t.radius,t.detail)}}const rs=new U,os=new U,Ks=new U,as=new $e;class Ga extends Se{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const i=Math.pow(10,4),r=Math.cos(gs*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],f=new Array(3),d={},p=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:_,b:m,c:h}=as;if(_.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),h.fromBufferAttribute(a,c[2]),as.getNormal(Ks),f[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,f[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,f[2]=`${Math.round(h.x*i)},${Math.round(h.y*i)},${Math.round(h.z*i)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let v=0;v<3;v++){const y=(v+1)%3,x=f[v],M=f[y],A=as[u[v]],C=as[u[y]],D=`${x}_${M}`,T=`${M}_${x}`;T in d&&d[T]?(Ks.dot(d[T].normal)<=r&&(p.push(A.x,A.y,A.z),p.push(C.x,C.y,C.z)),d[T]=null):D in d||(d[D]={index0:c[v],index1:c[y],normal:Ks.clone()})}}for(const g in d)if(d[g]){const{index0:_,index1:m}=d[g];rs.fromBufferAttribute(a,_),os.fromBufferAttribute(a,m),p.push(rs.x,rs.y,rs.z),p.push(os.x,os.y,os.z)}this.setAttribute("position",new ne(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class fr extends Fi{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fr(t.radius,t.detail)}}class bs extends Fi{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new bs(t.radius,t.detail)}}class mi extends Se{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,f=t/a,d=e/l,p=[],g=[],_=[],m=[];for(let h=0;h<u;h++){const v=h*d-o;for(let y=0;y<c;y++){const x=y*f-r;g.push(x,-v,0),_.push(0,0,1),m.push(y/a),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let v=0;v<a;v++){const y=v+c*h,x=v+c*(h+1),M=v+1+c*(h+1),A=v+1+c*h;p.push(y,x,A),p.push(x,M,A)}this.setIndex(p),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mi(t.width,t.height,t.widthSegments,t.heightSegments)}}class oi extends Se{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],u=[];let f=t;const d=(e-t)/i,p=new U,g=new $t;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const h=r+m/n*o;p.x=f*Math.cos(h),p.y=f*Math.sin(h),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,u.push(g.x,g.y)}f+=d}for(let _=0;_<i;_++){const m=_*(n+1);for(let h=0;h<n;h++){const v=h+m,y=v,x=v+n+1,M=v+n+2,A=v+1;a.push(y,x,A),a.push(x,M,A)}}this.setIndex(a),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oi(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class pr extends Se{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new U,d=new U,p=[],g=[],_=[],m=[];for(let h=0;h<=n;h++){const v=[],y=h/n;let x=0;h===0&&o===0?x=.5/e:h===n&&l===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){const A=M/e;f.x=-t*Math.cos(i+A*r)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(i+A*r)*Math.sin(o+y*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),m.push(A+x,1-y),v.push(c++)}u.push(v)}for(let h=0;h<n;h++)for(let v=0;v<e;v++){const y=u[h][v+1],x=u[h][v],M=u[h+1][v],A=u[h+1][v+1];(h!==0||o>0)&&p.push(y,x,A),(h!==n-1||l<Math.PI)&&p.push(x,M,A)}this.setIndex(p),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class mr extends Se{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],u=new U,f=new U,d=new U;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){const _=g/i*r,m=p/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),d.subVectors(f,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){const _=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,h=(i+1)*(p-1)+g,v=(i+1)*p+g;o.push(_,m,v),o.push(m,h,v)}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ri extends Sn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new kt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class Di extends Sn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ka extends Sn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ha extends Sn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class gr extends le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Va extends gr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Zs=new ae,Jr=new U,Qr=new U;class qo{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Jr.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jr),Qr.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qr),e.updateMatrixWorld(),Zs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zs),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zs)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Wa extends qo{constructor(){super(new ke(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=vs*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Xa extends gr{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(le.DEFAULT_UP),this.updateMatrix(),this.target=new le,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Wa}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class $o extends Go{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class qa extends qo{constructor(){super(new $o(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $a extends gr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(le.DEFAULT_UP),this.updateMatrix(),this.target=new le,this.shadow=new qa}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ya extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ja{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=to(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=to();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function to(){return performance.now()}function eo(s,t,e,n){const i=Ka(n);switch(e){case 1021:return s*t;case 1024:return s*t;case 1025:return s*t*2;case 1028:return s*t/i.components*i.byteLength;case 1029:return s*t/i.components*i.byteLength;case 1030:return s*t*2/i.components*i.byteLength;case 1031:return s*t*2/i.components*i.byteLength;case 1022:return s*t*3/i.components*i.byteLength;case 1023:return s*t*4/i.components*i.byteLength;case 1033:return s*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(s,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(s,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(s/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(s/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ka(s){switch(s){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Yo(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Za(s){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,f=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){const u=l.array,f=l.updateRanges;if(s.bindBuffer(c,a),f.length===0)s.bufferSubData(c,0,u);else{f.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<f.length;p++){const g=f[d],_=f[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,f[d]=_)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){const _=f[p];s.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Ja=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qa=`#ifdef USE_ALPHAHASH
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
#endif`,tl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,el=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,il=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sl=`#ifdef USE_AOMAP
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
#endif`,rl=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ol=`#ifdef USE_BATCHING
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
#endif`,al=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ll=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hl=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dl=`#ifdef USE_IRIDESCENCE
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
#endif`,ul=`#ifdef USE_BUMPMAP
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
#endif`,fl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ml=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gl=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_l=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ml=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yl=`#define PI 3.141592653589793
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
} // validated`,Sl=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bl=`vec3 transformedNormal = objectNormal;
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
#endif`,Tl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,El=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wl=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Al=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rl="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cl=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pl=`#ifdef USE_ENVMAP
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
#endif`,Dl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ll=`#ifdef USE_ENVMAP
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
#endif`,Il=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fl=`#ifdef USE_ENVMAP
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
#endif`,Ul=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ol=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zl=`#ifdef USE_GRADIENTMAP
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
}`,Gl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vl=`uniform bool receiveShadow;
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
#endif`,Wl=`#ifdef USE_ENVMAP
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
#endif`,Xl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ql=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$l=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jl=`PhysicalMaterial material;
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
#endif`,Kl=`struct PhysicalMaterial {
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
}`,Zl=`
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
#endif`,Jl=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ql=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tc=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ec=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nc=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ic=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,oc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ac=`#if defined( USE_POINTS_UV )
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
#endif`,lc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dc=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fc=`#ifdef USE_MORPHTARGETS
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
#endif`,pc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_c=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mc=`#ifdef USE_NORMALMAP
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
#endif`,yc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ec=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ac=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ic=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nc=`float getShadowMask() {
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
}`,Bc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Oc=`#ifdef USE_SKINNING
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
#endif`,zc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gc=`#ifdef USE_SKINNING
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
#endif`,kc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xc=`#ifdef USE_TRANSMISSION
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
#endif`,qc=`#ifdef USE_TRANSMISSION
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
#endif`,$c=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Zc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jc=`uniform sampler2D t2D;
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
}`,Qc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,th=`#ifdef ENVMAP_TYPE_CUBE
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
}`,eh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ih=`#include <common>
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
}`,sh=`#if DEPTH_PACKING == 3200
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
}`,rh=`#define DISTANCE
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
}`,oh=`#define DISTANCE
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
}`,ah=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ch=`uniform float scale;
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
}`,hh=`uniform vec3 diffuse;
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
}`,dh=`#include <common>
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
}`,uh=`uniform vec3 diffuse;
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
}`,fh=`#define LAMBERT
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
}`,ph=`#define LAMBERT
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
}`,mh=`#define MATCAP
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
}`,gh=`#define MATCAP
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
}`,_h=`#define NORMAL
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
}`,xh=`#define NORMAL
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
}`,vh=`#define PHONG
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
}`,Mh=`#define PHONG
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
}`,yh=`#define STANDARD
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
}`,Sh=`#define STANDARD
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
}`,bh=`#define TOON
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
}`,Th=`#define TOON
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
}`,Eh=`uniform float size;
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
}`,wh=`uniform vec3 diffuse;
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
}`,Ah=`#include <common>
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
}`,Rh=`uniform vec3 color;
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
}`,Ch=`uniform float rotation;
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
}`,Ph=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:Ja,alphahash_pars_fragment:Qa,alphamap_fragment:tl,alphamap_pars_fragment:el,alphatest_fragment:nl,alphatest_pars_fragment:il,aomap_fragment:sl,aomap_pars_fragment:rl,batching_pars_vertex:ol,batching_vertex:al,begin_vertex:ll,beginnormal_vertex:cl,bsdfs:hl,iridescence_fragment:dl,bumpmap_pars_fragment:ul,clipping_planes_fragment:fl,clipping_planes_pars_fragment:pl,clipping_planes_pars_vertex:ml,clipping_planes_vertex:gl,color_fragment:_l,color_pars_fragment:xl,color_pars_vertex:vl,color_vertex:Ml,common:yl,cube_uv_reflection_fragment:Sl,defaultnormal_vertex:bl,displacementmap_pars_vertex:Tl,displacementmap_vertex:El,emissivemap_fragment:wl,emissivemap_pars_fragment:Al,colorspace_fragment:Rl,colorspace_pars_fragment:Cl,envmap_fragment:Pl,envmap_common_pars_fragment:Dl,envmap_pars_fragment:Ll,envmap_pars_vertex:Il,envmap_physical_pars_fragment:Wl,envmap_vertex:Fl,fog_vertex:Ul,fog_pars_vertex:Nl,fog_fragment:Bl,fog_pars_fragment:Ol,gradientmap_pars_fragment:zl,lightmap_pars_fragment:Gl,lights_lambert_fragment:kl,lights_lambert_pars_fragment:Hl,lights_pars_begin:Vl,lights_toon_fragment:Xl,lights_toon_pars_fragment:ql,lights_phong_fragment:$l,lights_phong_pars_fragment:Yl,lights_physical_fragment:jl,lights_physical_pars_fragment:Kl,lights_fragment_begin:Zl,lights_fragment_maps:Jl,lights_fragment_end:Ql,logdepthbuf_fragment:tc,logdepthbuf_pars_fragment:ec,logdepthbuf_pars_vertex:nc,logdepthbuf_vertex:ic,map_fragment:sc,map_pars_fragment:rc,map_particle_fragment:oc,map_particle_pars_fragment:ac,metalnessmap_fragment:lc,metalnessmap_pars_fragment:cc,morphinstance_vertex:hc,morphcolor_vertex:dc,morphnormal_vertex:uc,morphtarget_pars_vertex:fc,morphtarget_vertex:pc,normal_fragment_begin:mc,normal_fragment_maps:gc,normal_pars_fragment:_c,normal_pars_vertex:xc,normal_vertex:vc,normalmap_pars_fragment:Mc,clearcoat_normal_fragment_begin:yc,clearcoat_normal_fragment_maps:Sc,clearcoat_pars_fragment:bc,iridescence_pars_fragment:Tc,opaque_fragment:Ec,packing:wc,premultiplied_alpha_fragment:Ac,project_vertex:Rc,dithering_fragment:Cc,dithering_pars_fragment:Pc,roughnessmap_fragment:Dc,roughnessmap_pars_fragment:Lc,shadowmap_pars_fragment:Ic,shadowmap_pars_vertex:Fc,shadowmap_vertex:Uc,shadowmask_pars_fragment:Nc,skinbase_vertex:Bc,skinning_pars_vertex:Oc,skinning_vertex:zc,skinnormal_vertex:Gc,specularmap_fragment:kc,specularmap_pars_fragment:Hc,tonemapping_fragment:Vc,tonemapping_pars_fragment:Wc,transmission_fragment:Xc,transmission_pars_fragment:qc,uv_pars_fragment:$c,uv_pars_vertex:Yc,uv_vertex:jc,worldpos_vertex:Kc,background_vert:Zc,background_frag:Jc,backgroundCube_vert:Qc,backgroundCube_frag:th,cube_vert:eh,cube_frag:nh,depth_vert:ih,depth_frag:sh,distanceRGBA_vert:rh,distanceRGBA_frag:oh,equirect_vert:ah,equirect_frag:lh,linedashed_vert:ch,linedashed_frag:hh,meshbasic_vert:dh,meshbasic_frag:uh,meshlambert_vert:fh,meshlambert_frag:ph,meshmatcap_vert:mh,meshmatcap_frag:gh,meshnormal_vert:_h,meshnormal_frag:xh,meshphong_vert:vh,meshphong_frag:Mh,meshphysical_vert:yh,meshphysical_frag:Sh,meshtoon_vert:bh,meshtoon_frag:Th,points_vert:Eh,points_frag:wh,shadow_vert:Ah,shadow_frag:Rh,sprite_vert:Ch,sprite_frag:Ph},pt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},nn={basic:{uniforms:De([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:De([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new kt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:De([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:De([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:De([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new kt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:De([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:De([pt.points,pt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:De([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:De([pt.common,pt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:De([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:De([pt.sprite,pt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:De([pt.common,pt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:De([pt.lights,pt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};nn.physical={uniforms:De([nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};const ls={r:0,b:0,g:0},Cn=new en,Dh=new ae;function Lh(s,t,e,n,i,r,o){const a=new kt(0);let l=r===!0?0:1,c,u,f=null,d=0,p=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1;const M=g(y);M===null?h(a,l):M&&M.isColor&&(h(M,1),x=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,x){const M=g(x);M&&(M.isCubeTexture||M.mapping===306)?(u===void 0&&(u=new Dt(new Be(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:pi(nn.backgroundCube.uniforms),vertexShader:nn.backgroundCube.vertexShader,fragmentShader:nn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Cn.copy(x.backgroundRotation),Cn.x*=-1,Cn.y*=-1,Cn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Cn.y*=-1,Cn.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Dh.makeRotationFromEuler(Cn)),u.material.toneMapped=Jt.getTransfer(M.colorSpace)!==oe,(f!==M||d!==M.version||p!==s.toneMapping)&&(u.material.needsUpdate=!0,f=M,d=M.version,p=s.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Dt(new mi(2,2),new yn({name:"BackgroundMaterial",uniforms:pi(nn.background.uniforms),vertexShader:nn.background.vertexShader,fragmentShader:nn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Jt.getTransfer(M.colorSpace)!==oe,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,f=M,d=M.version,p=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function h(y,x){y.getRGB(ls,zo(s)),n.buffers.color.setClear(ls.r,ls.g,ls.b,x,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,h(a,l)},render:_,addToRenderList:m,dispose:v}}function Ih(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(S,L,N,F,Y){let P=!1;const $=f(F,N,L);r!==$&&(r=$,c(r.object)),P=p(S,F,N,Y),P&&g(S,F,N,Y),Y!==null&&t.update(Y,s.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,x(S,L,N,F),Y!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function u(S){return s.deleteVertexArray(S)}function f(S,L,N){const F=N.wireframe===!0;let Y=n[S.id];Y===void 0&&(Y={},n[S.id]=Y);let P=Y[L.id];P===void 0&&(P={},Y[L.id]=P);let $=P[F];return $===void 0&&($=d(l()),P[F]=$),$}function d(S){const L=[],N=[],F=[];for(let Y=0;Y<e;Y++)L[Y]=0,N[Y]=0,F[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:F,object:S,attributes:{},index:null}}function p(S,L,N,F){const Y=r.attributes,P=L.attributes;let $=0;const st=N.getAttributes();for(const W in st)if(st[W].location>=0){const mt=Y[W];let St=P[W];if(St===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(St=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(St=S.instanceColor)),mt===void 0||mt.attribute!==St||St&&mt.data!==St.data)return!0;$++}return r.attributesNum!==$||r.index!==F}function g(S,L,N,F){const Y={},P=L.attributes;let $=0;const st=N.getAttributes();for(const W in st)if(st[W].location>=0){let mt=P[W];mt===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(mt=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(mt=S.instanceColor));const St={};St.attribute=mt,mt&&mt.data&&(St.data=mt.data),Y[W]=St,$++}r.attributes=Y,r.attributesNum=$,r.index=F}function _(){const S=r.newAttributes;for(let L=0,N=S.length;L<N;L++)S[L]=0}function m(S){h(S,0)}function h(S,L){const N=r.newAttributes,F=r.enabledAttributes,Y=r.attributeDivisors;N[S]=1,F[S]===0&&(s.enableVertexAttribArray(S),F[S]=1),Y[S]!==L&&(s.vertexAttribDivisor(S,L),Y[S]=L)}function v(){const S=r.newAttributes,L=r.enabledAttributes;for(let N=0,F=L.length;N<F;N++)L[N]!==S[N]&&(s.disableVertexAttribArray(N),L[N]=0)}function y(S,L,N,F,Y,P,$){$===!0?s.vertexAttribIPointer(S,L,N,Y,P):s.vertexAttribPointer(S,L,N,F,Y,P)}function x(S,L,N,F){_();const Y=F.attributes,P=N.getAttributes(),$=L.defaultAttributeValues;for(const st in P){const W=P[st];if(W.location>=0){let rt=Y[st];if(rt===void 0&&(st==="instanceMatrix"&&S.instanceMatrix&&(rt=S.instanceMatrix),st==="instanceColor"&&S.instanceColor&&(rt=S.instanceColor)),rt!==void 0){const mt=rt.normalized,St=rt.itemSize,Pt=t.get(rt);if(Pt===void 0)continue;const Vt=Pt.buffer,G=Pt.type,Z=Pt.bytesPerElement,at=G===s.INT||G===s.UNSIGNED_INT||rt.gpuType===1013;if(rt.isInterleavedBufferAttribute){const it=rt.data,xt=it.stride,Et=rt.offset;if(it.isInstancedInterleavedBuffer){for(let It=0;It<W.locationSize;It++)h(W.location+It,it.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let It=0;It<W.locationSize;It++)m(W.location+It);s.bindBuffer(s.ARRAY_BUFFER,Vt);for(let It=0;It<W.locationSize;It++)y(W.location+It,St/W.locationSize,G,mt,xt*Z,(Et+St/W.locationSize*It)*Z,at)}else{if(rt.isInstancedBufferAttribute){for(let it=0;it<W.locationSize;it++)h(W.location+it,rt.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let it=0;it<W.locationSize;it++)m(W.location+it);s.bindBuffer(s.ARRAY_BUFFER,Vt);for(let it=0;it<W.locationSize;it++)y(W.location+it,St/W.locationSize,G,mt,St*Z,St/W.locationSize*it*Z,at)}}else if($!==void 0){const mt=$[st];if(mt!==void 0)switch(mt.length){case 2:s.vertexAttrib2fv(W.location,mt);break;case 3:s.vertexAttrib3fv(W.location,mt);break;case 4:s.vertexAttrib4fv(W.location,mt);break;default:s.vertexAttrib1fv(W.location,mt)}}}}v()}function M(){D();for(const S in n){const L=n[S];for(const N in L){const F=L[N];for(const Y in F)u(F[Y].object),delete F[Y];delete L[N]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;const L=n[S.id];for(const N in L){const F=L[N];for(const Y in F)u(F[Y].object),delete F[Y];delete L[N]}delete n[S.id]}function C(S){for(const L in n){const N=n[L];if(N[S.id]===void 0)continue;const F=N[S.id];for(const Y in F)u(F[Y].object),delete F[Y];delete N[S.id]}}function D(){T(),o=!0,r!==i&&(r=i,c(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:D,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function Fh(s,t,e){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,f){f!==0&&(s.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function a(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=u[g];e.update(p,n,1)}function l(c,u,f,d){if(f===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_]*d[_];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Uh(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==1023&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const D=C===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==1009&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==1015&&!D)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),h=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:M,maxSamples:A}}function Nh(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new In,a=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const p=f.length!==0||d||n!==0||i;return i=d,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,p){const g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,h=s.get(f);if(!i||g===null||g.length===0||r&&!m)r?u(null):c();else{const v=r?0:n,y=v*4;let x=h.clippingState||null;l.value=x,x=u(g,d,y,p);for(let M=0;M!==y;++M)x[M]=e[M];h.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,p,g){const _=f!==null?f.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const h=p+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<h)&&(m=new Float32Array(h));for(let y=0,x=p;y!==_;++y,x+=4)o.copy(f[y]).applyMatrix4(v,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Bh(s){let t=new WeakMap;function e(o,a){return a===303?o.mapping=301:a===304&&(o.mapping=302),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===303||a===304)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new La(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const ai=4,no=[.125,.215,.35,.446,.526,.582],Nn=20,Js=new $o,io=new kt;let Qs=null,tr=0,er=0,nr=!1;const Fn=(1+Math.sqrt(5))/2,ei=1/Fn,so=[new U(-Fn,ei,0),new U(Fn,ei,0),new U(-ei,0,Fn),new U(ei,0,Fn),new U(0,Fn,-ei),new U(0,Fn,ei),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class ro{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Qs=this._renderer.getRenderTarget(),tr=this._renderer.getActiveCubeFace(),er=this._renderer.getActiveMipmapLevel(),nr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ao(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qs,tr,er),this._renderer.xr.enabled=nr,t.scissorTest=!1,cs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qs=this._renderer.getRenderTarget(),tr=this._renderer.getActiveCubeFace(),er=this._renderer.getActiveMipmapLevel(),nr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:fi,depthBuffer:!1},i=oo(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=oo(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Oh(r)),this._blurMaterial=zh(r,t,e)}return i}_compileMaterial(t){const e=new Dt(this._lodPlanes[0],t);this._renderer.compile(e,Js)}_sceneToCubeUV(t,e,n,i){const a=new ke(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(io),u.toneMapping=0,u.autoClear=!1;const p=new Le({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),g=new Dt(new Be,p);let _=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(io),_=!0);for(let h=0;h<6;h++){const v=h%3;v===0?(a.up.set(0,l[h],0),a.lookAt(c[h],0,0)):v===1?(a.up.set(0,0,l[h]),a.lookAt(0,c[h],0)):(a.up.set(0,l[h],0),a.lookAt(0,0,c[h]));const y=this._cubeSize;cs(i,v*y,h>2?y:0,y,y),u.setRenderTarget(i),_&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===301||t.mapping===302;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=lo()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ao());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Dt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;cs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Js)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=so[(i-r-1)%so.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new Dt(this._lodPlanes[i],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Nn-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):Nn;m>Nn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Nn}`);const h=[];let v=0;for(let C=0;C<Nn;++C){const D=C/_,T=Math.exp(-D*D/2);h.push(T),C===0?v+=T:C<m&&(v+=2*T)}for(let C=0;C<h.length;C++)h[C]=h[C]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=h,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;const x=this._sizeLods[i],M=3*x*(i>y-ai?i-y+ai:0),A=4*(this._cubeSize-x);cs(e,M,A,3*x,2*x),l.setRenderTarget(e),l.render(f,Js)}}function Oh(s){const t=[],e=[],n=[];let i=s;const r=s-ai+1+no.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-ai?l=no[o-s+ai-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,g=6,_=3,m=2,h=1,v=new Float32Array(_*g*p),y=new Float32Array(m*g*p),x=new Float32Array(h*g*p);for(let A=0;A<p;A++){const C=A%3*2/3-1,D=A>2?0:-1,T=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];v.set(T,_*g*A),y.set(d,m*g*A);const S=[A,A,A,A,A,A];x.set(S,h*g*A)}const M=new Se;M.setAttribute("position",new Ne(v,_)),M.setAttribute("uv",new Ne(y,m)),M.setAttribute("faceIndex",new Ne(x,h)),t.push(M),i>ai&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function oo(s,t,e){const n=new On(s,t,e);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function cs(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function zh(s,t,e){const n=new Float32Array(Nn),i=new U(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:Nn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:_r(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ao(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_r(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function lo(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_r(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function _r(){return`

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
	`}function Gh(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===303||l===304,u=l===301||l===302;if(c||u){let f=t.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ro(s)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return c&&p&&p.height>0||u&&p&&i(p)?(e===null&&(e=new ro(s)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function i(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function kh(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&ii("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Hh(s,t,e,n){const i={},r=new WeakMap;function o(f){const d=f.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];const p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(f){const d=f.attributes;for(const p in d)t.update(d[p],s.ARRAY_BUFFER)}function c(f){const d=[],p=f.index,g=f.attributes.position;let _=0;if(p!==null){const v=p.array;_=p.version;for(let y=0,x=v.length;y<x;y+=3){const M=v[y+0],A=v[y+1],C=v[y+2];d.push(M,A,A,C,C,M)}}else if(g!==void 0){const v=g.array;_=g.version;for(let y=0,x=v.length/3-1;y<x;y+=3){const M=y+0,A=y+1,C=y+2;d.push(M,A,A,C,C,M)}}else return;const m=new(Lo(d)?Oo:Bo)(d,1);m.version=_;const h=r.get(f);h&&t.remove(h),r.set(f,m)}function u(f){const d=r.get(f);if(d){const p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function Vh(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){s.drawElements(n,p,r,d*o),e.update(p,n,1)}function c(d,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,d*o,g),e.update(p,n,g))}function u(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];e.update(m,n,1)}function f(d,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<d.length;h++)c(d[h]/o,p[h],_[h]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,_,0,g);let h=0;for(let v=0;v<g;v++)h+=p[v]*_[v];e.update(h,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Wh(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Xh(s,t,e){const n=new WeakMap,i=new fe;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==f){let T=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let y=0;p===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let x=a.attributes.position.count*y,M=1;x>t.maxTextureSize&&(M=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const A=new Float32Array(x*M*4*f),C=new Fo(A,x,M,f);C.type=1015,C.needsUpdate=!0;const D=y*4;for(let S=0;S<f;S++){const L=m[S],N=h[S],F=v[S],Y=x*M*4*S;for(let P=0;P<L.count;P++){const $=P*D;p===!0&&(i.fromBufferAttribute(L,P),A[Y+$+0]=i.x,A[Y+$+1]=i.y,A[Y+$+2]=i.z,A[Y+$+3]=0),g===!0&&(i.fromBufferAttribute(N,P),A[Y+$+4]=i.x,A[Y+$+5]=i.y,A[Y+$+6]=i.z,A[Y+$+7]=0),_===!0&&(i.fromBufferAttribute(F,P),A[Y+$+8]=i.x,A[Y+$+9]=i.y,A[Y+$+10]=i.z,A[Y+$+11]=F.itemSize===4?i.w:1)}}d={count:f,texture:C,size:new $t(x,M)},n.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];const g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function qh(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,f=t.get(l,u);if(i.get(f)!==c&&(t.update(f),i.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return f}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const jo=new Ce,co=new Xo(1,1),Ko=new Fo,Zo=new ga,Jo=new ko,ho=[],uo=[],fo=new Float32Array(16),po=new Float32Array(9),mo=new Float32Array(4);function _i(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=ho[i];if(r===void 0&&(r=new Float32Array(i),ho[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function ve(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Me(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ts(s,t){let e=uo[t];e===void 0&&(e=new Int32Array(t),uo[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function $h(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Yh(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;s.uniform2fv(this.addr,t),Me(e,t)}}function jh(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ve(e,t))return;s.uniform3fv(this.addr,t),Me(e,t)}}function Kh(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;s.uniform4fv(this.addr,t),Me(e,t)}}function Zh(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Me(e,t)}else{if(ve(e,n))return;mo.set(n),s.uniformMatrix2fv(this.addr,!1,mo),Me(e,n)}}function Jh(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Me(e,t)}else{if(ve(e,n))return;po.set(n),s.uniformMatrix3fv(this.addr,!1,po),Me(e,n)}}function Qh(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ve(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Me(e,t)}else{if(ve(e,n))return;fo.set(n),s.uniformMatrix4fv(this.addr,!1,fo),Me(e,n)}}function td(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function ed(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;s.uniform2iv(this.addr,t),Me(e,t)}}function nd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;s.uniform3iv(this.addr,t),Me(e,t)}}function id(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;s.uniform4iv(this.addr,t),Me(e,t)}}function sd(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function rd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;s.uniform2uiv(this.addr,t),Me(e,t)}}function od(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;s.uniform3uiv(this.addr,t),Me(e,t)}}function ad(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;s.uniform4uiv(this.addr,t),Me(e,t)}}function ld(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(co.compareFunction=515,r=co):r=jo,e.setTexture2D(t||r,i)}function cd(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Zo,i)}function hd(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Jo,i)}function dd(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Ko,i)}function ud(s){switch(s){case 5126:return $h;case 35664:return Yh;case 35665:return jh;case 35666:return Kh;case 35674:return Zh;case 35675:return Jh;case 35676:return Qh;case 5124:case 35670:return td;case 35667:case 35671:return ed;case 35668:case 35672:return nd;case 35669:case 35673:return id;case 5125:return sd;case 36294:return rd;case 36295:return od;case 36296:return ad;case 35678:case 36198:case 36298:case 36306:case 35682:return ld;case 35679:case 36299:case 36307:return cd;case 35680:case 36300:case 36308:case 36293:return hd;case 36289:case 36303:case 36311:case 36292:return dd}}function fd(s,t){s.uniform1fv(this.addr,t)}function pd(s,t){const e=_i(t,this.size,2);s.uniform2fv(this.addr,e)}function md(s,t){const e=_i(t,this.size,3);s.uniform3fv(this.addr,e)}function gd(s,t){const e=_i(t,this.size,4);s.uniform4fv(this.addr,e)}function _d(s,t){const e=_i(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function xd(s,t){const e=_i(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function vd(s,t){const e=_i(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Md(s,t){s.uniform1iv(this.addr,t)}function yd(s,t){s.uniform2iv(this.addr,t)}function Sd(s,t){s.uniform3iv(this.addr,t)}function bd(s,t){s.uniform4iv(this.addr,t)}function Td(s,t){s.uniform1uiv(this.addr,t)}function Ed(s,t){s.uniform2uiv(this.addr,t)}function wd(s,t){s.uniform3uiv(this.addr,t)}function Ad(s,t){s.uniform4uiv(this.addr,t)}function Rd(s,t,e){const n=this.cache,i=t.length,r=Ts(e,i);ve(n,r)||(s.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||jo,r[o])}function Cd(s,t,e){const n=this.cache,i=t.length,r=Ts(e,i);ve(n,r)||(s.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Zo,r[o])}function Pd(s,t,e){const n=this.cache,i=t.length,r=Ts(e,i);ve(n,r)||(s.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Jo,r[o])}function Dd(s,t,e){const n=this.cache,i=t.length,r=Ts(e,i);ve(n,r)||(s.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Ko,r[o])}function Ld(s){switch(s){case 5126:return fd;case 35664:return pd;case 35665:return md;case 35666:return gd;case 35674:return _d;case 35675:return xd;case 35676:return vd;case 5124:case 35670:return Md;case 35667:case 35671:return yd;case 35668:case 35672:return Sd;case 35669:case 35673:return bd;case 5125:return Td;case 36294:return Ed;case 36295:return wd;case 36296:return Ad;case 35678:case 36198:case 36298:case 36306:case 35682:return Rd;case 35679:case 36299:case 36307:return Cd;case 35680:case 36300:case 36308:case 36293:return Pd;case 36289:case 36303:case 36311:case 36292:return Dd}}class Id{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ud(e.type)}}class Fd{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ld(e.type)}}class Ud{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const ir=/(\w+)(\])?(\[|\.)?/g;function go(s,t){s.seq.push(t),s.map[t.id]=t}function Nd(s,t,e){const n=s.name,i=n.length;for(ir.lastIndex=0;;){const r=ir.exec(n),o=ir.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){go(e,c===void 0?new Id(a,s,t):new Fd(a,s,t));break}else{let f=e.map[a];f===void 0&&(f=new Ud(a),go(e,f)),e=f}}}class _s{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Nd(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function _o(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Bd=37297;let Od=0;function zd(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const xo=new Gt;function Gd(s){Jt._getMatrix(xo,Jt.workingColorSpace,s);const t=`mat3( ${xo.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(s)){case xs:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function vo(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+zd(s.getShaderSource(t),o)}else return i}function kd(s,t){const e=Gd(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Hd(s,t){let e;switch(t){case 1:e="Linear";break;case 2:e="Reinhard";break;case 3:e="Cineon";break;case 4:e="ACESFilmic";break;case 6:e="AgX";break;case 7:e="Neutral";break;case 5:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const hs=new U;function Vd(){Jt.getLuminanceCoefficients(hs);const s=hs.x.toFixed(4),t=hs.y.toFixed(4),e=hs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wd(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pi).join(`
`)}function Xd(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function qd(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Pi(s){return s!==""}function Mo(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yo(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const $d=/^[ \t]*#include +<([\w\d./]+)>/gm;function ar(s){return s.replace($d,jd)}const Yd=new Map;function jd(s,t){let e=Ht[t];if(e===void 0){const n=Yd.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ar(e)}const Kd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function So(s){return s.replace(Kd,Zd)}function Zd(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function bo(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Jd(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===1?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===2?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===3&&(t="SHADOWMAP_TYPE_VSM"),t}function Qd(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case 301:case 302:t="ENVMAP_TYPE_CUBE";break;case 306:t="ENVMAP_TYPE_CUBE_UV";break}return t}function tu(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case 302:t="ENVMAP_MODE_REFRACTION";break}return t}function eu(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case 0:t="ENVMAP_BLENDING_MULTIPLY";break;case 1:t="ENVMAP_BLENDING_MIX";break;case 2:t="ENVMAP_BLENDING_ADD";break}return t}function nu(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function iu(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Jd(e),c=Qd(e),u=tu(e),f=eu(e),d=nu(e),p=Wd(e),g=Xd(r),_=i.createProgram();let m,h,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Pi).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Pi).join(`
`),h.length>0&&(h+=`
`)):(m=[bo(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pi).join(`
`),h=[bo(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?Ht.tonemapping_pars_fragment:"",e.toneMapping!==0?Hd("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,kd("linearToOutputTexel",e.outputColorSpace),Vd(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pi).join(`
`)),o=ar(o),o=Mo(o,e),o=yo(o,e),a=ar(a),a=Mo(a,e),a=yo(a,e),o=So(o),a=So(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",e.glslVersion===Er?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Er?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const y=v+m+o,x=v+h+a,M=_o(i,i.VERTEX_SHADER,y),A=_o(i,i.FRAGMENT_SHADER,x);i.attachShader(_,M),i.attachShader(_,A),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function C(L){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(_).trim(),F=i.getShaderInfoLog(M).trim(),Y=i.getShaderInfoLog(A).trim();let P=!0,$=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(P=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,M,A);else{const st=vo(i,M,"vertex"),W=vo(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+N+`
`+st+`
`+W)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(F===""||Y==="")&&($=!1);$&&(L.diagnostics={runnable:P,programLog:N,vertexShader:{log:F,prefix:m},fragmentShader:{log:Y,prefix:h}})}i.deleteShader(M),i.deleteShader(A),D=new _s(i,_),T=qd(i,_)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(_,Bd)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Od++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=A,this}let su=0;class ru{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ou(t),e.set(t,n)),n}}class ou{constructor(t){this.id=su++,this.code=t,this.usedTimes=0}}function au(s,t,e,n,i,r,o){const a=new Uo,l=new ru,c=new Set,u=[],f=i.logarithmicDepthBuffer,d=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,S,L,N,F){const Y=N.fog,P=F.geometry,$=T.isMeshStandardMaterial?N.environment:null,st=(T.isMeshStandardMaterial?e:t).get(T.envMap||$),W=st&&st.mapping===306?st.image.height:null,rt=g[T.type];T.precision!==null&&(p=i.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));const mt=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,St=mt!==void 0?mt.length:0;let Pt=0;P.morphAttributes.position!==void 0&&(Pt=1),P.morphAttributes.normal!==void 0&&(Pt=2),P.morphAttributes.color!==void 0&&(Pt=3);let Vt,G,Z,at;if(rt){const ie=nn[rt];Vt=ie.vertexShader,G=ie.fragmentShader}else Vt=T.vertexShader,G=T.fragmentShader,l.update(T),Z=l.getVertexShaderID(T),at=l.getFragmentShaderID(T);const it=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),Et=F.isInstancedMesh===!0,It=F.isBatchedMesh===!0,Qt=!!T.map,Ot=!!T.matcap,se=!!st,B=!!T.aoMap,be=!!T.lightMap,Ft=!!T.bumpMap,qt=!!T.normalMap,At=!!T.displacementMap,re=!!T.emissiveMap,wt=!!T.metalnessMap,E=!!T.roughnessMap,b=T.anisotropy>0,X=T.clearcoat>0,tt=T.dispersion>0,nt=T.iridescence>0,J=T.sheen>0,Tt=T.transmission>0,ut=b&&!!T.anisotropyMap,Mt=X&&!!T.clearcoatMap,R=X&&!!T.clearcoatNormalMap,z=X&&!!T.clearcoatRoughnessMap,V=nt&&!!T.iridescenceMap,Q=nt&&!!T.iridescenceThicknessMap,ft=J&&!!T.sheenColorMap,ct=J&&!!T.sheenRoughnessMap,Ut=!!T.specularMap,Bt=!!T.specularColorMap,Wt=!!T.specularIntensityMap,O=Tt&&!!T.transmissionMap,ht=Tt&&!!T.thicknessMap,K=!!T.gradientMap,et=!!T.alphaMap,vt=T.alphaTest>0,_t=!!T.alphaHash,zt=!!T.extensions;let he=0;T.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(he=s.toneMapping);const we={shaderID:rt,shaderType:T.type,shaderName:T.name,vertexShader:Vt,fragmentShader:G,defines:T.defines,customVertexShaderID:Z,customFragmentShaderID:at,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:It,batchingColor:It&&F._colorsTexture!==null,instancing:Et,instancingColor:Et&&F.instanceColor!==null,instancingMorph:Et&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:it===null?s.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:fi,alphaToCoverage:!!T.alphaToCoverage,map:Qt,matcap:Ot,envMap:se,envMapMode:se&&st.mapping,envMapCubeUVHeight:W,aoMap:B,lightMap:be,bumpMap:Ft,normalMap:qt,displacementMap:d&&At,emissiveMap:re,normalMapObjectSpace:qt&&T.normalMapType===1,normalMapTangentSpace:qt&&T.normalMapType===0,metalnessMap:wt,roughnessMap:E,anisotropy:b,anisotropyMap:ut,clearcoat:X,clearcoatMap:Mt,clearcoatNormalMap:R,clearcoatRoughnessMap:z,dispersion:tt,iridescence:nt,iridescenceMap:V,iridescenceThicknessMap:Q,sheen:J,sheenColorMap:ft,sheenRoughnessMap:ct,specularMap:Ut,specularColorMap:Bt,specularIntensityMap:Wt,transmission:Tt,transmissionMap:O,thicknessMap:ht,gradientMap:K,opaque:T.transparent===!1&&T.blending===1&&T.alphaToCoverage===!1,alphaMap:et,alphaTest:vt,alphaHash:_t,combine:T.combine,mapUv:Qt&&_(T.map.channel),aoMapUv:B&&_(T.aoMap.channel),lightMapUv:be&&_(T.lightMap.channel),bumpMapUv:Ft&&_(T.bumpMap.channel),normalMapUv:qt&&_(T.normalMap.channel),displacementMapUv:At&&_(T.displacementMap.channel),emissiveMapUv:re&&_(T.emissiveMap.channel),metalnessMapUv:wt&&_(T.metalnessMap.channel),roughnessMapUv:E&&_(T.roughnessMap.channel),anisotropyMapUv:ut&&_(T.anisotropyMap.channel),clearcoatMapUv:Mt&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:R&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:V&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:ct&&_(T.sheenRoughnessMap.channel),specularMapUv:Ut&&_(T.specularMap.channel),specularColorMapUv:Bt&&_(T.specularColorMap.channel),specularIntensityMapUv:Wt&&_(T.specularIntensityMap.channel),transmissionMapUv:O&&_(T.transmissionMap.channel),thicknessMapUv:ht&&_(T.thicknessMap.channel),alphaMapUv:et&&_(T.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(qt||b),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!P.attributes.uv&&(Qt||et),fog:!!Y,useFog:T.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:xt,skinning:F.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Pt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:he,decodeVideoTexture:Qt&&T.map.isVideoTexture===!0&&Jt.getTransfer(T.map.colorSpace)===oe,decodeVideoTextureEmissive:re&&T.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(T.emissiveMap.colorSpace)===oe,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===2,flipSided:T.side===1,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:zt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&T.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return we.vertexUv1s=c.has(1),we.vertexUv2s=c.has(2),we.vertexUv3s=c.has(3),c.clear(),we}function h(T){const S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(const L in T.defines)S.push(L),S.push(T.defines[L]);return T.isRawShaderMaterial===!1&&(v(S,T),y(S,T),S.push(s.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function v(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function y(T,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),T.push(a.mask)}function x(T){const S=g[T.type];let L;if(S){const N=nn[S];L=Ra.clone(N.uniforms)}else L=T.uniforms;return L}function M(T,S){let L;for(let N=0,F=u.length;N<F;N++){const Y=u[N];if(Y.cacheKey===S){L=Y,++L.usedTimes;break}}return L===void 0&&(L=new iu(s,S,T,r),u.push(L)),L}function A(T){if(--T.usedTimes===0){const S=u.indexOf(T);u[S]=u[u.length-1],u.pop(),T.destroy()}}function C(T){l.remove(T)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:x,acquireProgram:M,releaseProgram:A,releaseShaderCache:C,programs:u,dispose:D}}function lu(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function cu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function To(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Eo(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(f,d,p,g,_,m){let h=s[t];return h===void 0?(h={id:f.id,object:f,geometry:d,material:p,groupOrder:g,renderOrder:f.renderOrder,z:_,group:m},s[t]=h):(h.id=f.id,h.object=f,h.geometry=d,h.material=p,h.groupOrder=g,h.renderOrder=f.renderOrder,h.z=_,h.group=m),t++,h}function a(f,d,p,g,_,m){const h=o(f,d,p,g,_,m);p.transmission>0?n.push(h):p.transparent===!0?i.push(h):e.push(h)}function l(f,d,p,g,_,m){const h=o(f,d,p,g,_,m);p.transmission>0?n.unshift(h):p.transparent===!0?i.unshift(h):e.unshift(h)}function c(f,d){e.length>1&&e.sort(f||cu),n.length>1&&n.sort(d||To),i.length>1&&i.sort(d||To)}function u(){for(let f=t,d=s.length;f<d;f++){const p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function hu(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new Eo,s.set(n,[o])):i>=r.length?(o=new Eo,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function du(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new kt};break;case"SpotLight":e={position:new U,direction:new U,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function uu(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let fu=0;function pu(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function mu(s){const t=new du,e=uu(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const i=new U,r=new ae,o=new ae;function a(c){let u=0,f=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,g=0,_=0,m=0,h=0,v=0,y=0,x=0,M=0,A=0,C=0;c.sort(pu);for(let T=0,S=c.length;T<S;T++){const L=c[T],N=L.color,F=L.intensity,Y=L.distance,P=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=N.r*F,f+=N.g*F,d+=N.b*F;else if(L.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(L.sh.coefficients[$],F);C++}else if(L.isDirectionalLight){const $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const st=L.shadow,W=e.get(L);W.shadowIntensity=st.intensity,W.shadowBias=st.bias,W.shadowNormalBias=st.normalBias,W.shadowRadius=st.radius,W.shadowMapSize=st.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=P,n.directionalShadowMatrix[p]=L.shadow.matrix,v++}n.directional[p]=$,p++}else if(L.isSpotLight){const $=t.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(N).multiplyScalar(F),$.distance=Y,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,n.spot[_]=$;const st=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,st.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[_]=st.matrix,L.castShadow){const W=e.get(L);W.shadowIntensity=st.intensity,W.shadowBias=st.bias,W.shadowNormalBias=st.normalBias,W.shadowRadius=st.radius,W.shadowMapSize=st.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=P,x++}_++}else if(L.isRectAreaLight){const $=t.get(L);$.color.copy(N).multiplyScalar(F),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=$,m++}else if(L.isPointLight){const $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){const st=L.shadow,W=e.get(L);W.shadowIntensity=st.intensity,W.shadowBias=st.bias,W.shadowNormalBias=st.normalBias,W.shadowRadius=st.radius,W.shadowMapSize=st.mapSize,W.shadowCameraNear=st.camera.near,W.shadowCameraFar=st.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=P,n.pointShadowMatrix[g]=L.shadow.matrix,y++}n.point[g]=$,g++}else if(L.isHemisphereLight){const $=t.get(L);$.skyColor.copy(L.color).multiplyScalar(F),$.groundColor.copy(L.groundColor).multiplyScalar(F),n.hemi[h]=$,h++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;const D=n.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==h||D.numDirectionalShadows!==v||D.numPointShadows!==y||D.numSpotShadows!==x||D.numSpotMaps!==M||D.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+M-A,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,D.directionalLength=p,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=h,D.numDirectionalShadows=v,D.numPointShadows=y,D.numSpotShadows=x,D.numSpotMaps=M,D.numLightProbes=C,n.version=fu++)}function l(c,u){let f=0,d=0,p=0,g=0,_=0;const m=u.matrixWorldInverse;for(let h=0,v=c.length;h<v;h++){const y=c[h];if(y.isDirectionalLight){const x=n.directional[f];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(y.isSpotLight){const x=n.spot[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function wo(s){const t=new mu(s),e=[],n=[];function i(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function gu(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new wo(s),t.set(i,[a])):r>=o.length?(a=new wo(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const _u=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xu=`uniform sampler2D shadow_pass;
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
}`;function vu(s,t,e){let n=new dr;const i=new $t,r=new $t,o=new fe,a=new ka({depthPacking:3201}),l=new Ha,c={},u=e.maxTextureSize,f={0:1,1:0,2:2},d=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:_u,fragmentShader:xu}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Se;g.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Dt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let h=this.type;this.render=function(A,C,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const T=s.getRenderTarget(),S=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),N=s.state;N.setBlending(0),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const F=h!==3&&this.type===3,Y=h===3&&this.type!==3;for(let P=0,$=A.length;P<$;P++){const st=A[P],W=st.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const rt=W.getFrameExtents();if(i.multiply(rt),r.copy(W.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/rt.x),i.x=r.x*rt.x,W.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/rt.y),i.y=r.y*rt.y,W.mapSize.y=r.y)),W.map===null||F===!0||Y===!0){const St=this.type!==3?{minFilter:1003,magFilter:1003}:{};W.map!==null&&W.map.dispose(),W.map=new On(i.x,i.y,St),W.map.texture.name=st.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const mt=W.getViewportCount();for(let St=0;St<mt;St++){const Pt=W.getViewport(St);o.set(r.x*Pt.x,r.y*Pt.y,r.x*Pt.z,r.y*Pt.w),N.viewport(o),W.updateMatrices(st,St),n=W.getFrustum(),x(C,D,W.camera,st,this.type)}W.isPointLightShadow!==!0&&this.type===3&&v(W,D),W.needsUpdate=!1}h=this.type,m.needsUpdate=!1,s.setRenderTarget(T,S,L)};function v(A,C){const D=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new On(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(C,null,D,d,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(C,null,D,p,_,null)}function y(A,C,D,T){let S=null;const L=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)S=L;else if(S=D.isPointLight===!0?l:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const N=S.uuid,F=C.uuid;let Y=c[N];Y===void 0&&(Y={},c[N]=Y);let P=Y[F];P===void 0&&(P=S.clone(),Y[F]=P,C.addEventListener("dispose",M)),S=P}if(S.visible=C.visible,S.wireframe=C.wireframe,T===3?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:f[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const N=s.properties.get(S);N.light=D}return S}function x(A,C,D,T,S){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===3)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);const F=t.update(A),Y=A.material;if(Array.isArray(Y)){const P=F.groups;for(let $=0,st=P.length;$<st;$++){const W=P[$],rt=Y[W.materialIndex];if(rt&&rt.visible){const mt=y(A,rt,T,S);A.onBeforeShadow(s,A,C,D,F,mt,W),s.renderBufferDirect(D,null,F,mt,A,W),A.onAfterShadow(s,A,C,D,F,mt,W)}}}else if(Y.visible){const P=y(A,Y,T,S);A.onBeforeShadow(s,A,C,D,F,P,null),s.renderBufferDirect(D,null,F,P,A,null),A.onAfterShadow(s,A,C,D,F,P,null)}}const N=A.children;for(let F=0,Y=N.length;F<Y;F++)x(N[F],C,D,T,S)}function M(A){A.target.removeEventListener("dispose",M);for(const D in c){const T=c[D],S=A.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}const Mu={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function yu(s,t){function e(){let O=!1;const ht=new fe;let K=null;const et=new fe(0,0,0,0);return{setMask:function(vt){K!==vt&&!O&&(s.colorMask(vt,vt,vt,vt),K=vt)},setLocked:function(vt){O=vt},setClear:function(vt,_t,zt,he,we){we===!0&&(vt*=he,_t*=he,zt*=he),ht.set(vt,_t,zt,he),et.equals(ht)===!1&&(s.clearColor(vt,_t,zt,he),et.copy(ht))},reset:function(){O=!1,K=null,et.set(-1,0,0,0)}}}function n(){let O=!1,ht=!1,K=null,et=null,vt=null;return{setReversed:function(_t){if(ht!==_t){const zt=t.get("EXT_clip_control");ht?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);const he=vt;vt=null,this.setClear(he)}ht=_t},getReversed:function(){return ht},setTest:function(_t){_t?it(s.DEPTH_TEST):xt(s.DEPTH_TEST)},setMask:function(_t){K!==_t&&!O&&(s.depthMask(_t),K=_t)},setFunc:function(_t){if(ht&&(_t=Mu[_t]),et!==_t){switch(_t){case 0:s.depthFunc(s.NEVER);break;case 1:s.depthFunc(s.ALWAYS);break;case 2:s.depthFunc(s.LESS);break;case 3:s.depthFunc(s.LEQUAL);break;case 4:s.depthFunc(s.EQUAL);break;case 5:s.depthFunc(s.GEQUAL);break;case 6:s.depthFunc(s.GREATER);break;case 7:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}et=_t}},setLocked:function(_t){O=_t},setClear:function(_t){vt!==_t&&(ht&&(_t=1-_t),s.clearDepth(_t),vt=_t)},reset:function(){O=!1,K=null,et=null,vt=null,ht=!1}}}function i(){let O=!1,ht=null,K=null,et=null,vt=null,_t=null,zt=null,he=null,we=null;return{setTest:function(ie){O||(ie?it(s.STENCIL_TEST):xt(s.STENCIL_TEST))},setMask:function(ie){ht!==ie&&!O&&(s.stencilMask(ie),ht=ie)},setFunc:function(ie,Ye,rn){(K!==ie||et!==Ye||vt!==rn)&&(s.stencilFunc(ie,Ye,rn),K=ie,et=Ye,vt=rn)},setOp:function(ie,Ye,rn){(_t!==ie||zt!==Ye||he!==rn)&&(s.stencilOp(ie,Ye,rn),_t=ie,zt=Ye,he=rn)},setLocked:function(ie){O=ie},setClear:function(ie){we!==ie&&(s.clearStencil(ie),we=ie)},reset:function(){O=!1,ht=null,K=null,et=null,vt=null,_t=null,zt=null,he=null,we=null}}}const r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let u={},f={},d=new WeakMap,p=[],g=null,_=!1,m=null,h=null,v=null,y=null,x=null,M=null,A=null,C=new kt(0,0,0),D=0,T=!1,S=null,L=null,N=null,F=null,Y=null;const P=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,st=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(W)[1]),$=st>=1):W.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),$=st>=2);let rt=null,mt={};const St=s.getParameter(s.SCISSOR_BOX),Pt=s.getParameter(s.VIEWPORT),Vt=new fe().fromArray(St),G=new fe().fromArray(Pt);function Z(O,ht,K,et){const vt=new Uint8Array(4),_t=s.createTexture();s.bindTexture(O,_t),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let zt=0;zt<K;zt++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(ht,0,s.RGBA,1,1,et,0,s.RGBA,s.UNSIGNED_BYTE,vt):s.texImage2D(ht+zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,vt);return _t}const at={};at[s.TEXTURE_2D]=Z(s.TEXTURE_2D,s.TEXTURE_2D,1),at[s.TEXTURE_CUBE_MAP]=Z(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[s.TEXTURE_2D_ARRAY]=Z(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),at[s.TEXTURE_3D]=Z(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(s.DEPTH_TEST),o.setFunc(3),Ft(!1),qt(1),it(s.CULL_FACE),B(0);function it(O){u[O]!==!0&&(s.enable(O),u[O]=!0)}function xt(O){u[O]!==!1&&(s.disable(O),u[O]=!1)}function Et(O,ht){return f[O]!==ht?(s.bindFramebuffer(O,ht),f[O]=ht,O===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=ht),O===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=ht),!0):!1}function It(O,ht){let K=p,et=!1;if(O){K=d.get(ht),K===void 0&&(K=[],d.set(ht,K));const vt=O.textures;if(K.length!==vt.length||K[0]!==s.COLOR_ATTACHMENT0){for(let _t=0,zt=vt.length;_t<zt;_t++)K[_t]=s.COLOR_ATTACHMENT0+_t;K.length=vt.length,et=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,et=!0);et&&s.drawBuffers(K)}function Qt(O){return g!==O?(s.useProgram(O),g=O,!0):!1}const Ot={100:s.FUNC_ADD,101:s.FUNC_SUBTRACT,102:s.FUNC_REVERSE_SUBTRACT};Ot[103]=s.MIN,Ot[104]=s.MAX;const se={200:s.ZERO,201:s.ONE,202:s.SRC_COLOR,204:s.SRC_ALPHA,210:s.SRC_ALPHA_SATURATE,208:s.DST_COLOR,206:s.DST_ALPHA,203:s.ONE_MINUS_SRC_COLOR,205:s.ONE_MINUS_SRC_ALPHA,209:s.ONE_MINUS_DST_COLOR,207:s.ONE_MINUS_DST_ALPHA,211:s.CONSTANT_COLOR,212:s.ONE_MINUS_CONSTANT_COLOR,213:s.CONSTANT_ALPHA,214:s.ONE_MINUS_CONSTANT_ALPHA};function B(O,ht,K,et,vt,_t,zt,he,we,ie){if(O===0){_===!0&&(xt(s.BLEND),_=!1);return}if(_===!1&&(it(s.BLEND),_=!0),O!==5){if(O!==m||ie!==T){if((h!==100||x!==100)&&(s.blendEquation(s.FUNC_ADD),h=100,x=100),ie)switch(O){case 1:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.ONE,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case 1:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}v=null,y=null,M=null,A=null,C.set(0,0,0),D=0,m=O,T=ie}return}vt=vt||ht,_t=_t||K,zt=zt||et,(ht!==h||vt!==x)&&(s.blendEquationSeparate(Ot[ht],Ot[vt]),h=ht,x=vt),(K!==v||et!==y||_t!==M||zt!==A)&&(s.blendFuncSeparate(se[K],se[et],se[_t],se[zt]),v=K,y=et,M=_t,A=zt),(he.equals(C)===!1||we!==D)&&(s.blendColor(he.r,he.g,he.b,we),C.copy(he),D=we),m=O,T=!1}function be(O,ht){O.side===2?xt(s.CULL_FACE):it(s.CULL_FACE);let K=O.side===1;ht&&(K=!K),Ft(K),O.blending===1&&O.transparent===!1?B(0):B(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const et=O.stencilWrite;a.setTest(et),et&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),re(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?it(s.SAMPLE_ALPHA_TO_COVERAGE):xt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(O){S!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),S=O)}function qt(O){O!==0?(it(s.CULL_FACE),O!==L&&(O===1?s.cullFace(s.BACK):O===2?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):xt(s.CULL_FACE),L=O}function At(O){O!==N&&($&&s.lineWidth(O),N=O)}function re(O,ht,K){O?(it(s.POLYGON_OFFSET_FILL),(F!==ht||Y!==K)&&(s.polygonOffset(ht,K),F=ht,Y=K)):xt(s.POLYGON_OFFSET_FILL)}function wt(O){O?it(s.SCISSOR_TEST):xt(s.SCISSOR_TEST)}function E(O){O===void 0&&(O=s.TEXTURE0+P-1),rt!==O&&(s.activeTexture(O),rt=O)}function b(O,ht,K){K===void 0&&(rt===null?K=s.TEXTURE0+P-1:K=rt);let et=mt[K];et===void 0&&(et={type:void 0,texture:void 0},mt[K]=et),(et.type!==O||et.texture!==ht)&&(rt!==K&&(s.activeTexture(K),rt=K),s.bindTexture(O,ht||at[O]),et.type=O,et.texture=ht)}function X(){const O=mt[rt];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function tt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{s.texSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Tt(){try{s.texSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Mt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function R(){try{s.texStorage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function z(){try{s.texStorage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function V(){try{s.texImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{s.texImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ft(O){Vt.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),Vt.copy(O))}function ct(O){G.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),G.copy(O))}function Ut(O,ht){let K=c.get(ht);K===void 0&&(K=new WeakMap,c.set(ht,K));let et=K.get(O);et===void 0&&(et=s.getUniformBlockIndex(ht,O.name),K.set(O,et))}function Bt(O,ht){const et=c.get(ht).get(O);l.get(ht)!==et&&(s.uniformBlockBinding(ht,et,O.__bindingPointIndex),l.set(ht,et))}function Wt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},rt=null,mt={},f={},d=new WeakMap,p=[],g=null,_=!1,m=null,h=null,v=null,y=null,x=null,M=null,A=null,C=new kt(0,0,0),D=0,T=!1,S=null,L=null,N=null,F=null,Y=null,Vt.set(0,0,s.canvas.width,s.canvas.height),G.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:xt,bindFramebuffer:Et,drawBuffers:It,useProgram:Qt,setBlending:B,setMaterial:be,setFlipSided:Ft,setCullFace:qt,setLineWidth:At,setPolygonOffset:re,setScissorTest:wt,activeTexture:E,bindTexture:b,unbindTexture:X,compressedTexImage2D:tt,compressedTexImage3D:nt,texImage2D:V,texImage3D:Q,updateUBOMapping:Ut,uniformBlockBinding:Bt,texStorage2D:R,texStorage3D:z,texSubImage2D:J,texSubImage3D:Tt,compressedTexSubImage2D:ut,compressedTexSubImage3D:Mt,scissor:ft,viewport:ct,reset:Wt}}function Su(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $t,u=new WeakMap;let f;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,b){return p?new OffscreenCanvas(E,b):Ms("canvas")}function _(E,b,X){let tt=1;const nt=wt(E);if((nt.width>X||nt.height>X)&&(tt=X/Math.max(nt.width,nt.height)),tt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const J=Math.floor(tt*nt.width),Tt=Math.floor(tt*nt.height);f===void 0&&(f=g(J,Tt));const ut=b?g(J,Tt):f;return ut.width=J,ut.height=Tt,ut.getContext("2d").drawImage(E,0,0,J,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+J+"x"+Tt+")."),ut}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),E;return E}function m(E){return E.generateMipmaps}function h(E){s.generateMipmap(E)}function v(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(E,b,X,tt,nt=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let J=b;if(b===s.RED&&(X===s.FLOAT&&(J=s.R32F),X===s.HALF_FLOAT&&(J=s.R16F),X===s.UNSIGNED_BYTE&&(J=s.R8)),b===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(J=s.R8UI),X===s.UNSIGNED_SHORT&&(J=s.R16UI),X===s.UNSIGNED_INT&&(J=s.R32UI),X===s.BYTE&&(J=s.R8I),X===s.SHORT&&(J=s.R16I),X===s.INT&&(J=s.R32I)),b===s.RG&&(X===s.FLOAT&&(J=s.RG32F),X===s.HALF_FLOAT&&(J=s.RG16F),X===s.UNSIGNED_BYTE&&(J=s.RG8)),b===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(J=s.RG8UI),X===s.UNSIGNED_SHORT&&(J=s.RG16UI),X===s.UNSIGNED_INT&&(J=s.RG32UI),X===s.BYTE&&(J=s.RG8I),X===s.SHORT&&(J=s.RG16I),X===s.INT&&(J=s.RG32I)),b===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(J=s.RGB8UI),X===s.UNSIGNED_SHORT&&(J=s.RGB16UI),X===s.UNSIGNED_INT&&(J=s.RGB32UI),X===s.BYTE&&(J=s.RGB8I),X===s.SHORT&&(J=s.RGB16I),X===s.INT&&(J=s.RGB32I)),b===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),X===s.UNSIGNED_INT&&(J=s.RGBA32UI),X===s.BYTE&&(J=s.RGBA8I),X===s.SHORT&&(J=s.RGBA16I),X===s.INT&&(J=s.RGBA32I)),b===s.RGB&&X===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),b===s.RGBA){const Tt=nt?xs:Jt.getTransfer(tt);X===s.FLOAT&&(J=s.RGBA32F),X===s.HALF_FLOAT&&(J=s.RGBA16F),X===s.UNSIGNED_BYTE&&(J=Tt===oe?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(E,b){let X;return E?b===null||b===1014||b===1020?X=s.DEPTH24_STENCIL8:b===1015?X=s.DEPTH32F_STENCIL8:b===1012&&(X=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===1014||b===1020?X=s.DEPTH_COMPONENT24:b===1015?X=s.DEPTH_COMPONENT32F:b===1012&&(X=s.DEPTH_COMPONENT16),X}function M(E,b){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==1003&&E.minFilter!==1006?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function A(E){const b=E.target;b.removeEventListener("dispose",A),D(b),b.isVideoTexture&&u.delete(b)}function C(E){const b=E.target;b.removeEventListener("dispose",C),S(b)}function D(E){const b=n.get(E);if(b.__webglInit===void 0)return;const X=E.source,tt=d.get(X);if(tt){const nt=tt[b.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&T(E),Object.keys(tt).length===0&&d.delete(X)}n.remove(E)}function T(E){const b=n.get(E);s.deleteTexture(b.__webglTexture);const X=E.source,tt=d.get(X);delete tt[b.__cacheKey],o.memory.textures--}function S(E){const b=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(b.__webglFramebuffer[tt]))for(let nt=0;nt<b.__webglFramebuffer[tt].length;nt++)s.deleteFramebuffer(b.__webglFramebuffer[tt][nt]);else s.deleteFramebuffer(b.__webglFramebuffer[tt]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[tt])}else{if(Array.isArray(b.__webglFramebuffer))for(let tt=0;tt<b.__webglFramebuffer.length;tt++)s.deleteFramebuffer(b.__webglFramebuffer[tt]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let tt=0;tt<b.__webglColorRenderbuffer.length;tt++)b.__webglColorRenderbuffer[tt]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[tt]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const X=E.textures;for(let tt=0,nt=X.length;tt<nt;tt++){const J=n.get(X[tt]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(X[tt])}n.remove(E)}let L=0;function N(){L=0}function F(){const E=L;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),L+=1,E}function Y(E){const b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function P(E,b){const X=n.get(E);if(E.isVideoTexture&&At(E),E.isRenderTargetTexture===!1&&E.version>0&&X.__version!==E.version){const tt=E.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(X,E,b);return}}e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+b)}function $(E,b){const X=n.get(E);if(E.version>0&&X.__version!==E.version){G(X,E,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+b)}function st(E,b){const X=n.get(E);if(E.version>0&&X.__version!==E.version){G(X,E,b);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+b)}function W(E,b){const X=n.get(E);if(E.version>0&&X.__version!==E.version){Z(X,E,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+b)}const rt={1e3:s.REPEAT,1001:s.CLAMP_TO_EDGE,1002:s.MIRRORED_REPEAT},mt={1003:s.NEAREST,1004:s.NEAREST_MIPMAP_NEAREST,1005:s.NEAREST_MIPMAP_LINEAR,1006:s.LINEAR,1007:s.LINEAR_MIPMAP_NEAREST,1008:s.LINEAR_MIPMAP_LINEAR},St={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function Pt(E,b){if(b.type===1015&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===1006||b.magFilter===1007||b.magFilter===1005||b.magFilter===1008||b.minFilter===1006||b.minFilter===1007||b.minFilter===1005||b.minFilter===1008)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,rt[b.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,rt[b.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,rt[b.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,mt[b.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,mt[b.minFilter]),b.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,St[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===1003||b.minFilter!==1005&&b.minFilter!==1008||b.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");s.texParameterf(E,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Vt(E,b){let X=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",A));const tt=b.source;let nt=d.get(tt);nt===void 0&&(nt={},d.set(tt,nt));const J=Y(b);if(J!==E.__cacheKey){nt[J]===void 0&&(nt[J]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,X=!0),nt[J].usedTimes++;const Tt=nt[E.__cacheKey];Tt!==void 0&&(nt[E.__cacheKey].usedTimes--,Tt.usedTimes===0&&T(b)),E.__cacheKey=J,E.__webglTexture=nt[J].texture}return X}function G(E,b,X){let tt=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(tt=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(tt=s.TEXTURE_3D);const nt=Vt(E,b),J=b.source;e.bindTexture(tt,E.__webglTexture,s.TEXTURE0+X);const Tt=n.get(J);if(J.version!==Tt.__version||nt===!0){e.activeTexture(s.TEXTURE0+X);const ut=Jt.getPrimaries(Jt.workingColorSpace),Mt=b.colorSpace===""?null:Jt.getPrimaries(b.colorSpace),R=b.colorSpace===""||ut===Mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,R);let z=_(b.image,!1,i.maxTextureSize);z=re(b,z);const V=r.convert(b.format,b.colorSpace),Q=r.convert(b.type);let ft=y(b.internalFormat,V,Q,b.colorSpace,b.isVideoTexture);Pt(tt,b);let ct;const Ut=b.mipmaps,Bt=b.isVideoTexture!==!0,Wt=Tt.__version===void 0||nt===!0,O=J.dataReady,ht=M(b,z);if(b.isDepthTexture)ft=x(b.format===1027,b.type),Wt&&(Bt?e.texStorage2D(s.TEXTURE_2D,1,ft,z.width,z.height):e.texImage2D(s.TEXTURE_2D,0,ft,z.width,z.height,0,V,Q,null));else if(b.isDataTexture)if(Ut.length>0){Bt&&Wt&&e.texStorage2D(s.TEXTURE_2D,ht,ft,Ut[0].width,Ut[0].height);for(let K=0,et=Ut.length;K<et;K++)ct=Ut[K],Bt?O&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,ct.width,ct.height,V,Q,ct.data):e.texImage2D(s.TEXTURE_2D,K,ft,ct.width,ct.height,0,V,Q,ct.data);b.generateMipmaps=!1}else Bt?(Wt&&e.texStorage2D(s.TEXTURE_2D,ht,ft,z.width,z.height),O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,z.width,z.height,V,Q,z.data)):e.texImage2D(s.TEXTURE_2D,0,ft,z.width,z.height,0,V,Q,z.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Bt&&Wt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ht,ft,Ut[0].width,Ut[0].height,z.depth);for(let K=0,et=Ut.length;K<et;K++)if(ct=Ut[K],b.format!==1023)if(V!==null)if(Bt){if(O)if(b.layerUpdates.size>0){const vt=eo(ct.width,ct.height,b.format,b.type);for(const _t of b.layerUpdates){const zt=ct.data.subarray(_t*vt/ct.data.BYTES_PER_ELEMENT,(_t+1)*vt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,_t,ct.width,ct.height,1,V,zt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,ct.width,ct.height,z.depth,V,ct.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,ft,ct.width,ct.height,z.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?O&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,ct.width,ct.height,z.depth,V,Q,ct.data):e.texImage3D(s.TEXTURE_2D_ARRAY,K,ft,ct.width,ct.height,z.depth,0,V,Q,ct.data)}else{Bt&&Wt&&e.texStorage2D(s.TEXTURE_2D,ht,ft,Ut[0].width,Ut[0].height);for(let K=0,et=Ut.length;K<et;K++)ct=Ut[K],b.format!==1023?V!==null?Bt?O&&e.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,ct.width,ct.height,V,ct.data):e.compressedTexImage2D(s.TEXTURE_2D,K,ft,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?O&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,ct.width,ct.height,V,Q,ct.data):e.texImage2D(s.TEXTURE_2D,K,ft,ct.width,ct.height,0,V,Q,ct.data)}else if(b.isDataArrayTexture)if(Bt){if(Wt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ht,ft,z.width,z.height,z.depth),O)if(b.layerUpdates.size>0){const K=eo(z.width,z.height,b.format,b.type);for(const et of b.layerUpdates){const vt=z.data.subarray(et*K/z.data.BYTES_PER_ELEMENT,(et+1)*K/z.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,et,z.width,z.height,1,V,Q,vt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,V,Q,z.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ft,z.width,z.height,z.depth,0,V,Q,z.data);else if(b.isData3DTexture)Bt?(Wt&&e.texStorage3D(s.TEXTURE_3D,ht,ft,z.width,z.height,z.depth),O&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,V,Q,z.data)):e.texImage3D(s.TEXTURE_3D,0,ft,z.width,z.height,z.depth,0,V,Q,z.data);else if(b.isFramebufferTexture){if(Wt)if(Bt)e.texStorage2D(s.TEXTURE_2D,ht,ft,z.width,z.height);else{let K=z.width,et=z.height;for(let vt=0;vt<ht;vt++)e.texImage2D(s.TEXTURE_2D,vt,ft,K,et,0,V,Q,null),K>>=1,et>>=1}}else if(Ut.length>0){if(Bt&&Wt){const K=wt(Ut[0]);e.texStorage2D(s.TEXTURE_2D,ht,ft,K.width,K.height)}for(let K=0,et=Ut.length;K<et;K++)ct=Ut[K],Bt?O&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,V,Q,ct):e.texImage2D(s.TEXTURE_2D,K,ft,V,Q,ct);b.generateMipmaps=!1}else if(Bt){if(Wt){const K=wt(z);e.texStorage2D(s.TEXTURE_2D,ht,ft,K.width,K.height)}O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,V,Q,z)}else e.texImage2D(s.TEXTURE_2D,0,ft,V,Q,z);m(b)&&h(tt),Tt.__version=J.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Z(E,b,X){if(b.image.length!==6)return;const tt=Vt(E,b),nt=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+X);const J=n.get(nt);if(nt.version!==J.__version||tt===!0){e.activeTexture(s.TEXTURE0+X);const Tt=Jt.getPrimaries(Jt.workingColorSpace),ut=b.colorSpace===""?null:Jt.getPrimaries(b.colorSpace),Mt=b.colorSpace===""||Tt===ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const R=b.isCompressedTexture||b.image[0].isCompressedTexture,z=b.image[0]&&b.image[0].isDataTexture,V=[];for(let et=0;et<6;et++)!R&&!z?V[et]=_(b.image[et],!0,i.maxCubemapSize):V[et]=z?b.image[et].image:b.image[et],V[et]=re(b,V[et]);const Q=V[0],ft=r.convert(b.format,b.colorSpace),ct=r.convert(b.type),Ut=y(b.internalFormat,ft,ct,b.colorSpace),Bt=b.isVideoTexture!==!0,Wt=J.__version===void 0||tt===!0,O=nt.dataReady;let ht=M(b,Q);Pt(s.TEXTURE_CUBE_MAP,b);let K;if(R){Bt&&Wt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ht,Ut,Q.width,Q.height);for(let et=0;et<6;et++){K=V[et].mipmaps;for(let vt=0;vt<K.length;vt++){const _t=K[vt];b.format!==1023?ft!==null?Bt?O&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,0,0,_t.width,_t.height,ft,_t.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,Ut,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,0,0,_t.width,_t.height,ft,ct,_t.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,Ut,_t.width,_t.height,0,ft,ct,_t.data)}}}else{if(K=b.mipmaps,Bt&&Wt){K.length>0&&ht++;const et=wt(V[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ht,Ut,et.width,et.height)}for(let et=0;et<6;et++)if(z){Bt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,V[et].width,V[et].height,ft,ct,V[et].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Ut,V[et].width,V[et].height,0,ft,ct,V[et].data);for(let vt=0;vt<K.length;vt++){const zt=K[vt].image[et].image;Bt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,0,0,zt.width,zt.height,ft,ct,zt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,Ut,zt.width,zt.height,0,ft,ct,zt.data)}}else{Bt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,ft,ct,V[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Ut,ft,ct,V[et]);for(let vt=0;vt<K.length;vt++){const _t=K[vt];Bt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,0,0,ft,ct,_t.image[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,Ut,ft,ct,_t.image[et])}}}m(b)&&h(s.TEXTURE_CUBE_MAP),J.__version=nt.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function at(E,b,X,tt,nt,J){const Tt=r.convert(X.format,X.colorSpace),ut=r.convert(X.type),Mt=y(X.internalFormat,Tt,ut,X.colorSpace),R=n.get(b),z=n.get(X);if(z.__renderTarget=b,!R.__hasExternalTextures){const V=Math.max(1,b.width>>J),Q=Math.max(1,b.height>>J);nt===s.TEXTURE_3D||nt===s.TEXTURE_2D_ARRAY?e.texImage3D(nt,J,Mt,V,Q,b.depth,0,Tt,ut,null):e.texImage2D(nt,J,Mt,V,Q,0,Tt,ut,null)}e.bindFramebuffer(s.FRAMEBUFFER,E),qt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,nt,z.__webglTexture,0,Ft(b)):(nt===s.TEXTURE_2D||nt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,tt,nt,z.__webglTexture,J),e.bindFramebuffer(s.FRAMEBUFFER,null)}function it(E,b,X){if(s.bindRenderbuffer(s.RENDERBUFFER,E),b.depthBuffer){const tt=b.depthTexture,nt=tt&&tt.isDepthTexture?tt.type:null,J=x(b.stencilBuffer,nt),Tt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=Ft(b);qt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ut,J,b.width,b.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,ut,J,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,J,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Tt,s.RENDERBUFFER,E)}else{const tt=b.textures;for(let nt=0;nt<tt.length;nt++){const J=tt[nt],Tt=r.convert(J.format,J.colorSpace),ut=r.convert(J.type),Mt=y(J.internalFormat,Tt,ut,J.colorSpace),R=Ft(b);X&&qt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,R,Mt,b.width,b.height):qt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,R,Mt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Mt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function xt(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(b.depthTexture);tt.__renderTarget=b,(!tt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),P(b.depthTexture,0);const nt=tt.__webglTexture,J=Ft(b);if(b.depthTexture.format===1026)qt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0);else if(b.depthTexture.format===1027)qt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Et(E){const b=n.get(E),X=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){const tt=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),tt){const nt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,tt.removeEventListener("dispose",nt)};tt.addEventListener("dispose",nt),b.__depthDisposeCallback=nt}b.__boundDepthTexture=tt}if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");xt(b.__webglFramebuffer,E)}else if(X){b.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[tt]),b.__webglDepthbuffer[tt]===void 0)b.__webglDepthbuffer[tt]=s.createRenderbuffer(),it(b.__webglDepthbuffer[tt],E,!1);else{const nt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer[tt];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,J)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),it(b.__webglDepthbuffer,E,!1);else{const tt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,nt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function It(E,b,X){const tt=n.get(E);b!==void 0&&at(tt.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&Et(E)}function Qt(E){const b=E.texture,X=n.get(E),tt=n.get(b);E.addEventListener("dispose",C);const nt=E.textures,J=E.isWebGLCubeRenderTarget===!0,Tt=nt.length>1;if(Tt||(tt.__webglTexture===void 0&&(tt.__webglTexture=s.createTexture()),tt.__version=b.version,o.memory.textures++),J){X.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer[ut]=[];for(let Mt=0;Mt<b.mipmaps.length;Mt++)X.__webglFramebuffer[ut][Mt]=s.createFramebuffer()}else X.__webglFramebuffer[ut]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer=[];for(let ut=0;ut<b.mipmaps.length;ut++)X.__webglFramebuffer[ut]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(Tt)for(let ut=0,Mt=nt.length;ut<Mt;ut++){const R=n.get(nt[ut]);R.__webglTexture===void 0&&(R.__webglTexture=s.createTexture(),o.memory.textures++)}if(E.samples>0&&qt(E)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ut=0;ut<nt.length;ut++){const Mt=nt[ut];X.__webglColorRenderbuffer[ut]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[ut]);const R=r.convert(Mt.format,Mt.colorSpace),z=r.convert(Mt.type),V=y(Mt.internalFormat,R,z,Mt.colorSpace,E.isXRRenderTarget===!0),Q=Ft(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Q,V,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,X.__webglColorRenderbuffer[ut])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),it(X.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){e.bindTexture(s.TEXTURE_CUBE_MAP,tt.__webglTexture),Pt(s.TEXTURE_CUBE_MAP,b);for(let ut=0;ut<6;ut++)if(b.mipmaps&&b.mipmaps.length>0)for(let Mt=0;Mt<b.mipmaps.length;Mt++)at(X.__webglFramebuffer[ut][Mt],E,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Mt);else at(X.__webglFramebuffer[ut],E,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(b)&&h(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let ut=0,Mt=nt.length;ut<Mt;ut++){const R=nt[ut],z=n.get(R);e.bindTexture(s.TEXTURE_2D,z.__webglTexture),Pt(s.TEXTURE_2D,R),at(X.__webglFramebuffer,E,R,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,0),m(R)&&h(s.TEXTURE_2D)}e.unbindTexture()}else{let ut=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ut=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ut,tt.__webglTexture),Pt(ut,b),b.mipmaps&&b.mipmaps.length>0)for(let Mt=0;Mt<b.mipmaps.length;Mt++)at(X.__webglFramebuffer[Mt],E,b,s.COLOR_ATTACHMENT0,ut,Mt);else at(X.__webglFramebuffer,E,b,s.COLOR_ATTACHMENT0,ut,0);m(b)&&h(ut),e.unbindTexture()}E.depthBuffer&&Et(E)}function Ot(E){const b=E.textures;for(let X=0,tt=b.length;X<tt;X++){const nt=b[X];if(m(nt)){const J=v(E),Tt=n.get(nt).__webglTexture;e.bindTexture(J,Tt),h(J),e.unbindTexture()}}}const se=[],B=[];function be(E){if(E.samples>0){if(qt(E)===!1){const b=E.textures,X=E.width,tt=E.height;let nt=s.COLOR_BUFFER_BIT;const J=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Tt=n.get(E),ut=b.length>1;if(ut)for(let Mt=0;Mt<b.length;Mt++)e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Mt=0;Mt<b.length;Mt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(nt|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(nt|=s.STENCIL_BUFFER_BIT)),ut){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[Mt]);const R=n.get(b[Mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,R,0)}s.blitFramebuffer(0,0,X,tt,0,0,X,tt,nt,s.NEAREST),l===!0&&(se.length=0,B.length=0,se.push(s.COLOR_ATTACHMENT0+Mt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(se.push(J),B.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,B)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,se))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ut)for(let Mt=0;Mt<b.length;Mt++){e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[Mt]);const R=n.get(b[Mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,R,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const b=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Ft(E){return Math.min(i.maxSamples,E.samples)}function qt(E){const b=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function At(E){const b=o.render.frame;u.get(E)!==b&&(u.set(E,b),E.update())}function re(E,b){const X=E.colorSpace,tt=E.format,nt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||X!==fi&&X!==""&&(Jt.getTransfer(X)===oe?(tt!==1023||nt!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),b}function wt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=N,this.setTexture2D=P,this.setTexture2DArray=$,this.setTexture3D=st,this.setTextureCube=W,this.rebindTextures=It,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=Ot,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=at,this.useMultisampledRTT=qt}function bu(s,t){function e(n,i=""){let r;const o=Jt.getTransfer(i);if(n===1009)return s.UNSIGNED_BYTE;if(n===1017)return s.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return s.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===1010)return s.BYTE;if(n===1011)return s.SHORT;if(n===1012)return s.UNSIGNED_SHORT;if(n===1013)return s.INT;if(n===1014)return s.UNSIGNED_INT;if(n===1015)return s.FLOAT;if(n===1016)return s.HALF_FLOAT;if(n===1021)return s.ALPHA;if(n===1022)return s.RGB;if(n===1023)return s.RGBA;if(n===1024)return s.LUMINANCE;if(n===1025)return s.LUMINANCE_ALPHA;if(n===1026)return s.DEPTH_COMPONENT;if(n===1027)return s.DEPTH_STENCIL;if(n===1028)return s.RED;if(n===1029)return s.RED_INTEGER;if(n===1030)return s.RG;if(n===1031)return s.RG_INTEGER;if(n===1033)return s.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(o===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===36196||n===37492)return o===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===37496)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===37808)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===36492)return o===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===36492)return r.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Tu={type:"move"};class sr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),h=this._getHandJoint(c,_);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Tu)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Kt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Eu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wu=`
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

}`;class Au{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ce,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new yn({vertexShader:Eu,fragmentShader:wu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Dt(new mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ru extends gi{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,p=null,g=null;const _=new Au,m=e.getContextAttributes();let h=null,v=null;const y=[],x=[],M=new $t;let A=null;const C=new ke;C.viewport=new fe;const D=new ke;D.viewport=new fe;const T=[C,D],S=new Ya;let L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Z=y[G];return Z===void 0&&(Z=new sr,y[G]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(G){let Z=y[G];return Z===void 0&&(Z=new sr,y[G]=Z),Z.getGripSpace()},this.getHand=function(G){let Z=y[G];return Z===void 0&&(Z=new sr,y[G]=Z),Z.getHandSpace()};function F(G){const Z=x.indexOf(G.inputSource);if(Z===-1)return;const at=y[Z];at!==void 0&&(at.update(G.inputSource,G.frame,c||o),at.dispatchEvent({type:G.type,data:G.inputSource}))}function Y(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",P);for(let G=0;G<y.length;G++){const Z=x[G];Z!==null&&(x[G]=null,y[G].disconnect(Z))}L=null,N=null,_.reset(),t.setRenderTarget(h),p=null,d=null,f=null,i=null,v=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(h=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",P),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(M),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let at=null,it=null,xt=null;m.depth&&(xt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=m.stencil?1027:1026,it=m.stencil?1020:1014);const Et={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};f=new XRWebGLBinding(i,e),d=f.createProjectionLayer(Et),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new On(d.textureWidth,d.textureHeight,{format:1023,type:1009,depthTexture:new Xo(d.textureWidth,d.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const at={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,at),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new On(p.framebufferWidth,p.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Vt.setContext(i),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function P(G){for(let Z=0;Z<G.removed.length;Z++){const at=G.removed[Z],it=x.indexOf(at);it>=0&&(x[it]=null,y[it].disconnect(at))}for(let Z=0;Z<G.added.length;Z++){const at=G.added[Z];let it=x.indexOf(at);if(it===-1){for(let Et=0;Et<y.length;Et++)if(Et>=x.length){x.push(at),it=Et;break}else if(x[Et]===null){x[Et]=at,it=Et;break}if(it===-1)break}const xt=y[it];xt&&xt.connect(at)}}const $=new U,st=new U;function W(G,Z,at){$.setFromMatrixPosition(Z.matrixWorld),st.setFromMatrixPosition(at.matrixWorld);const it=$.distanceTo(st),xt=Z.projectionMatrix.elements,Et=at.projectionMatrix.elements,It=xt[14]/(xt[10]-1),Qt=xt[14]/(xt[10]+1),Ot=(xt[9]+1)/xt[5],se=(xt[9]-1)/xt[5],B=(xt[8]-1)/xt[0],be=(Et[8]+1)/Et[0],Ft=It*B,qt=It*be,At=it/(-B+be),re=At*-B;if(Z.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(re),G.translateZ(At),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),xt[10]===-1)G.projectionMatrix.copy(Z.projectionMatrix),G.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const wt=It+At,E=Qt+At,b=Ft-re,X=qt+(it-re),tt=Ot*Qt/E*wt,nt=se*Qt/E*wt;G.projectionMatrix.makePerspective(b,X,tt,nt,wt,E),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function rt(G,Z){Z===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Z.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let Z=G.near,at=G.far;_.texture!==null&&(_.depthNear>0&&(Z=_.depthNear),_.depthFar>0&&(at=_.depthFar)),S.near=D.near=C.near=Z,S.far=D.far=C.far=at,(L!==S.near||N!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,N=S.far),C.layers.mask=G.layers.mask|2,D.layers.mask=G.layers.mask|4,S.layers.mask=C.layers.mask|D.layers.mask;const it=G.parent,xt=S.cameras;rt(S,it);for(let Et=0;Et<xt.length;Et++)rt(xt[Et],it);xt.length===2?W(S,C,D):S.projectionMatrix.copy(C.projectionMatrix),mt(G,S,it)};function mt(G,Z,at){at===null?G.matrix.copy(Z.matrixWorld):(G.matrix.copy(at.matrixWorld),G.matrix.invert(),G.matrix.multiply(Z.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Z.projectionMatrix),G.projectionMatrixInverse.copy(Z.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=vs*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let St=null;function Pt(G,Z){if(u=Z.getViewerPose(c||o),g=Z,u!==null){const at=u.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let it=!1;at.length!==S.cameras.length&&(S.cameras.length=0,it=!0);for(let Et=0;Et<at.length;Et++){const It=at[Et];let Qt=null;if(p!==null)Qt=p.getViewport(It);else{const se=f.getViewSubImage(d,It);Qt=se.viewport,Et===0&&(t.setRenderTargetTextures(v,se.colorTexture,d.ignoreDepthValues?void 0:se.depthStencilTexture),t.setRenderTarget(v))}let Ot=T[Et];Ot===void 0&&(Ot=new ke,Ot.layers.enable(Et),Ot.viewport=new fe,T[Et]=Ot),Ot.matrix.fromArray(It.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(It.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),Et===0&&(S.matrix.copy(Ot.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),it===!0&&S.cameras.push(Ot)}const xt=i.enabledFeatures;if(xt&&xt.includes("depth-sensing")){const Et=f.getDepthInformation(at[0]);Et&&Et.isValid&&Et.texture&&_.init(t,Et,i.renderState)}}for(let at=0;at<y.length;at++){const it=x[at],xt=y[at];it!==null&&xt!==void 0&&xt.update(it,Z,c||o)}St&&St(G,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}const Vt=new Yo;Vt.setAnimationLoop(Pt),this.setAnimationLoop=function(G){St=G},this.dispose=function(){}}}const Pn=new en,Cu=new ae;function Pu(s,t){function e(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,zo(s)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function i(m,h,v,y,x){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(m,h):h.isMeshToonMaterial?(r(m,h),f(m,h)):h.isMeshPhongMaterial?(r(m,h),u(m,h)):h.isMeshStandardMaterial?(r(m,h),d(m,h),h.isMeshPhysicalMaterial&&p(m,h,x)):h.isMeshMatcapMaterial?(r(m,h),g(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),_(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?l(m,h,v,y):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,e(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===1&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,e(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===1&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,e(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,e(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const v=t.get(h),y=v.envMap,x=v.envMapRotation;y&&(m.envMap.value=y,Pn.copy(x),Pn.x*=-1,Pn.y*=-1,Pn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Pn.y*=-1,Pn.z*=-1),m.envMapRotation.value.setFromMatrix4(Cu.makeRotationFromEuler(Pn)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,v,y){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*v,m.scale.value=y*.5,h.map&&(m.map.value=h.map,e(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function f(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function d(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,v){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function _(m,h){const v=t.get(h).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Du(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){const x=y.program;n.uniformBlockBinding(v,x)}function c(v,y){let x=i[v.id];x===void 0&&(g(v),x=u(v),i[v.id]=x,v.addEventListener("dispose",m));const M=y.program;n.updateUBOMapping(v,M);const A=t.render.frame;r[v.id]!==A&&(d(v),r[v.id]=A)}function u(v){const y=f();v.__bindingPointIndex=y;const x=s.createBuffer(),M=v.__size,A=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,M,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,x),x}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const y=i[v.id],x=v.uniforms,M=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let A=0,C=x.length;A<C;A++){const D=Array.isArray(x[A])?x[A]:[x[A]];for(let T=0,S=D.length;T<S;T++){const L=D[T];if(p(L,A,T,M)===!0){const N=L.__offset,F=Array.isArray(L.value)?L.value:[L.value];let Y=0;for(let P=0;P<F.length;P++){const $=F[P],st=_($);typeof $=="number"||typeof $=="boolean"?(L.__data[0]=$,s.bufferSubData(s.UNIFORM_BUFFER,N+Y,L.__data)):$.isMatrix3?(L.__data[0]=$.elements[0],L.__data[1]=$.elements[1],L.__data[2]=$.elements[2],L.__data[3]=0,L.__data[4]=$.elements[3],L.__data[5]=$.elements[4],L.__data[6]=$.elements[5],L.__data[7]=0,L.__data[8]=$.elements[6],L.__data[9]=$.elements[7],L.__data[10]=$.elements[8],L.__data[11]=0):($.toArray(L.__data,Y),Y+=st.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(v,y,x,M){const A=v.value,C=y+"_"+x;if(M[C]===void 0)return typeof A=="number"||typeof A=="boolean"?M[C]=A:M[C]=A.clone(),!0;{const D=M[C];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return M[C]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function g(v){const y=v.uniforms;let x=0;const M=16;for(let C=0,D=y.length;C<D;C++){const T=Array.isArray(y[C])?y[C]:[y[C]];for(let S=0,L=T.length;S<L;S++){const N=T[S],F=Array.isArray(N.value)?N.value:[N.value];for(let Y=0,P=F.length;Y<P;Y++){const $=F[Y],st=_($),W=x%M,rt=W%st.boundary,mt=W+rt;x+=rt,mt!==0&&M-mt<st.storage&&(x+=M-mt),N.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=st.storage}}}const A=x%M;return A>0&&(x+=M-A),v.__size=x,v.__cache={},this}function _(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){const y=v.target;y.removeEventListener("dispose",m);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function h(){for(const v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:l,update:c,dispose:h}}class Lu{constructor(t={}){const{canvas:e=aa(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,h=null;const v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ue,this.toneMapping=0,this.toneMappingExposure=1;const x=this;let M=!1,A=0,C=0,D=null,T=-1,S=null;const L=new fe,N=new fe;let F=null;const Y=new kt(0);let P=0,$=e.width,st=e.height,W=1,rt=null,mt=null;const St=new fe(0,0,$,st),Pt=new fe(0,0,$,st);let Vt=!1;const G=new dr;let Z=!1,at=!1;this.transmissionResolutionScale=1;const it=new ae,xt=new ae,Et=new U,It=new fe,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ot=!1;function se(){return D===null?W:1}let B=n;function be(w,k){return e.getContext(w,k)}try{const w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r172"),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),B===null){const k="webgl2";if(B=be(k,w),B===null)throw be(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ft,qt,At,re,wt,E,b,X,tt,nt,J,Tt,ut,Mt,R,z,V,Q,ft,ct,Ut,Bt,Wt,O;function ht(){Ft=new kh(B),Ft.init(),Bt=new bu(B,Ft),qt=new Uh(B,Ft,t,Bt),At=new yu(B,Ft),qt.reverseDepthBuffer&&d&&At.buffers.depth.setReversed(!0),re=new Wh(B),wt=new lu,E=new Su(B,Ft,At,wt,qt,Bt,re),b=new Bh(x),X=new Gh(x),tt=new Za(B),Wt=new Ih(B,tt),nt=new Hh(B,tt,re,Wt),J=new qh(B,nt,tt,re),ft=new Xh(B,qt,E),z=new Nh(wt),Tt=new au(x,b,X,Ft,qt,Wt,z),ut=new Pu(x,wt),Mt=new hu,R=new gu(Ft),Q=new Lh(x,b,X,At,J,p,l),V=new vu(x,J,qt),O=new Du(B,re,qt,At),ct=new Fh(B,Ft,re),Ut=new Vh(B,Ft,re),re.programs=Tt.programs,x.capabilities=qt,x.extensions=Ft,x.properties=wt,x.renderLists=Mt,x.shadowMap=V,x.state=At,x.info=re}ht();const K=new Ru(x,B);this.xr=K,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const w=Ft.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Ft.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize($,st,!1))},this.getSize=function(w){return w.set($,st)},this.setSize=function(w,k,q=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=w,st=k,e.width=Math.floor(w*W),e.height=Math.floor(k*W),q===!0&&(e.style.width=w+"px",e.style.height=k+"px"),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set($*W,st*W).floor()},this.setDrawingBufferSize=function(w,k,q){$=w,st=k,W=q,e.width=Math.floor(w*q),e.height=Math.floor(k*q),this.setViewport(0,0,w,k)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(St)},this.setViewport=function(w,k,q,j){w.isVector4?St.set(w.x,w.y,w.z,w.w):St.set(w,k,q,j),At.viewport(L.copy(St).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(Pt)},this.setScissor=function(w,k,q,j){w.isVector4?Pt.set(w.x,w.y,w.z,w.w):Pt.set(w,k,q,j),At.scissor(N.copy(Pt).multiplyScalar(W).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(w){At.setScissorTest(Vt=w)},this.setOpaqueSort=function(w){rt=w},this.setTransparentSort=function(w){mt=w},this.getClearColor=function(w){return w.copy(Q.getClearColor())},this.setClearColor=function(){Q.setClearColor.apply(Q,arguments)},this.getClearAlpha=function(){return Q.getClearAlpha()},this.setClearAlpha=function(){Q.setClearAlpha.apply(Q,arguments)},this.clear=function(w=!0,k=!0,q=!0){let j=0;if(w){let H=!1;if(D!==null){const ot=D.texture.format;H=ot===1033||ot===1031||ot===1029}if(H){const ot=D.texture.type,gt=ot===1009||ot===1014||ot===1012||ot===1020||ot===1017||ot===1018,yt=Q.getClearColor(),bt=Q.getClearAlpha(),Lt=yt.r,Nt=yt.g,Rt=yt.b;gt?(g[0]=Lt,g[1]=Nt,g[2]=Rt,g[3]=bt,B.clearBufferuiv(B.COLOR,0,g)):(_[0]=Lt,_[1]=Nt,_[2]=Rt,_[3]=bt,B.clearBufferiv(B.COLOR,0,_))}else j|=B.COLOR_BUFFER_BIT}k&&(j|=B.DEPTH_BUFFER_BIT),q&&(j|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Q.dispose(),Mt.dispose(),R.dispose(),wt.dispose(),b.dispose(),X.dispose(),J.dispose(),Wt.dispose(),O.dispose(),Tt.dispose(),K.dispose(),K.removeEventListener("sessionstart",xr),K.removeEventListener("sessionend",vr),bn.stop()};function et(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const w=re.autoReset,k=V.enabled,q=V.autoUpdate,j=V.needsUpdate,H=V.type;ht(),re.autoReset=w,V.enabled=k,V.autoUpdate=q,V.needsUpdate=j,V.type=H}function _t(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function zt(w){const k=w.target;k.removeEventListener("dispose",zt),he(k)}function he(w){we(w),wt.remove(w)}function we(w){const k=wt.get(w).programs;k!==void 0&&(k.forEach(function(q){Tt.releaseProgram(q)}),w.isShaderMaterial&&Tt.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,q,j,H,ot){k===null&&(k=Qt);const gt=H.isMesh&&H.matrixWorld.determinant()<0,yt=ta(w,k,q,j,H);At.setMaterial(j,gt);let bt=q.index,Lt=1;if(j.wireframe===!0){if(bt=nt.getWireframeAttribute(q),bt===void 0)return;Lt=2}const Nt=q.drawRange,Rt=q.attributes.position;let jt=Nt.start*Lt,te=(Nt.start+Nt.count)*Lt;ot!==null&&(jt=Math.max(jt,ot.start*Lt),te=Math.min(te,(ot.start+ot.count)*Lt)),bt!==null?(jt=Math.max(jt,0),te=Math.min(te,bt.count)):Rt!=null&&(jt=Math.max(jt,0),te=Math.min(te,Rt.count));const pe=te-jt;if(pe<0||pe===1/0)return;Wt.setup(H,j,yt,q,bt);let de,Zt=ct;if(bt!==null&&(de=tt.get(bt),Zt=Ut,Zt.setIndex(de)),H.isMesh)j.wireframe===!0?(At.setLineWidth(j.wireframeLinewidth*se()),Zt.setMode(B.LINES)):Zt.setMode(B.TRIANGLES);else if(H.isLine){let Ct=j.linewidth;Ct===void 0&&(Ct=1),At.setLineWidth(Ct*se()),H.isLineSegments?Zt.setMode(B.LINES):H.isLineLoop?Zt.setMode(B.LINE_LOOP):Zt.setMode(B.LINE_STRIP)}else H.isPoints?Zt.setMode(B.POINTS):H.isSprite&&Zt.setMode(B.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Zt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Ft.get("WEBGL_multi_draw"))Zt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ct=H._multiDrawStarts,Te=H._multiDrawCounts,ee=H._multiDrawCount,je=bt?tt.get(bt).bytesPerElement:1,kn=wt.get(j).currentProgram.getUniforms();for(let Oe=0;Oe<ee;Oe++)kn.setValue(B,"_gl_DrawID",Oe),Zt.render(Ct[Oe]/je,Te[Oe])}else if(H.isInstancedMesh)Zt.renderInstances(jt,pe,H.count);else if(q.isInstancedBufferGeometry){const Ct=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Te=Math.min(q.instanceCount,Ct);Zt.renderInstances(jt,pe,Te)}else Zt.render(jt,pe)};function ie(w,k,q){w.transparent===!0&&w.side===2&&w.forceSinglePass===!1?(w.side=1,w.needsUpdate=!0,Ni(w,k,q),w.side=0,w.needsUpdate=!0,Ni(w,k,q),w.side=2):Ni(w,k,q)}this.compile=function(w,k,q=null){q===null&&(q=w),h=R.get(q),h.init(k),y.push(h),q.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(h.pushLight(H),H.castShadow&&h.pushShadow(H))}),w!==q&&w.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(h.pushLight(H),H.castShadow&&h.pushShadow(H))}),h.setupLights();const j=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ot=H.material;if(ot)if(Array.isArray(ot))for(let gt=0;gt<ot.length;gt++){const yt=ot[gt];ie(yt,q,H),j.add(yt)}else ie(ot,q,H),j.add(ot)}),y.pop(),h=null,j},this.compileAsync=function(w,k,q=null){const j=this.compile(w,k,q);return new Promise(H=>{function ot(){if(j.forEach(function(gt){wt.get(gt).currentProgram.isReady()&&j.delete(gt)}),j.size===0){H(w);return}setTimeout(ot,10)}Ft.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Ye=null;function rn(w){Ye&&Ye(w)}function xr(){bn.stop()}function vr(){bn.start()}const bn=new Yo;bn.setAnimationLoop(rn),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(w){Ye=w,K.setAnimationLoop(w),w===null?bn.stop():bn.start()},K.addEventListener("sessionstart",xr),K.addEventListener("sessionend",vr),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(k),k=K.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,k,D),h=R.get(w,y.length),h.init(k),y.push(h),xt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),G.setFromProjectionMatrix(xt),at=this.localClippingEnabled,Z=z.init(this.clippingPlanes,at),m=Mt.get(w,v.length),m.init(),v.push(m),K.enabled===!0&&K.isPresenting===!0){const ot=x.xr.getDepthSensingMesh();ot!==null&&ws(ot,k,-1/0,x.sortObjects)}ws(w,k,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(rt,mt),Ot=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Ot&&Q.addToRenderList(m,w),this.info.render.frame++,Z===!0&&z.beginShadows();const q=h.state.shadowsArray;V.render(q,w,k),Z===!0&&z.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,H=m.transmissive;if(h.setupLights(),k.isArrayCamera){const ot=k.cameras;if(H.length>0)for(let gt=0,yt=ot.length;gt<yt;gt++){const bt=ot[gt];yr(j,H,w,bt)}Ot&&Q.render(w);for(let gt=0,yt=ot.length;gt<yt;gt++){const bt=ot[gt];Mr(m,w,bt,bt.viewport)}}else H.length>0&&yr(j,H,w,k),Ot&&Q.render(w),Mr(m,w,k);D!==null&&C===0&&(E.updateMultisampleRenderTarget(D),E.updateRenderTargetMipmap(D)),w.isScene===!0&&w.onAfterRender(x,w,k),Wt.resetDefaultState(),T=-1,S=null,y.pop(),y.length>0?(h=y[y.length-1],Z===!0&&z.setGlobalState(x.clippingPlanes,h.state.camera)):h=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function ws(w,k,q,j){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)h.pushLight(w),w.castShadow&&h.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||G.intersectsSprite(w)){j&&It.setFromMatrixPosition(w.matrixWorld).applyMatrix4(xt);const gt=J.update(w),yt=w.material;yt.visible&&m.push(w,gt,yt,q,It.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||G.intersectsObject(w))){const gt=J.update(w),yt=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),It.copy(w.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),It.copy(gt.boundingSphere.center)),It.applyMatrix4(w.matrixWorld).applyMatrix4(xt)),Array.isArray(yt)){const bt=gt.groups;for(let Lt=0,Nt=bt.length;Lt<Nt;Lt++){const Rt=bt[Lt],jt=yt[Rt.materialIndex];jt&&jt.visible&&m.push(w,gt,jt,q,It.z,Rt)}}else yt.visible&&m.push(w,gt,yt,q,It.z,null)}}const ot=w.children;for(let gt=0,yt=ot.length;gt<yt;gt++)ws(ot[gt],k,q,j)}function Mr(w,k,q,j){const H=w.opaque,ot=w.transmissive,gt=w.transparent;h.setupLightsView(q),Z===!0&&z.setGlobalState(x.clippingPlanes,q),j&&At.viewport(L.copy(j)),H.length>0&&Ui(H,k,q),ot.length>0&&Ui(ot,k,q),gt.length>0&&Ui(gt,k,q),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function yr(w,k,q,j){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[j.id]===void 0&&(h.state.transmissionRenderTarget[j.id]=new On(1,1,{generateMipmaps:!0,type:Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const ot=h.state.transmissionRenderTarget[j.id],gt=j.viewport||L;ot.setSize(gt.z*x.transmissionResolutionScale,gt.w*x.transmissionResolutionScale);const yt=x.getRenderTarget();x.setRenderTarget(ot),x.getClearColor(Y),P=x.getClearAlpha(),P<1&&x.setClearColor(16777215,.5),x.clear(),Ot&&Q.render(q);const bt=x.toneMapping;x.toneMapping=0;const Lt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),h.setupLightsView(j),Z===!0&&z.setGlobalState(x.clippingPlanes,j),Ui(w,q,j),E.updateMultisampleRenderTarget(ot),E.updateRenderTargetMipmap(ot),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let Rt=0,jt=k.length;Rt<jt;Rt++){const te=k[Rt],pe=te.object,de=te.geometry,Zt=te.material,Ct=te.group;if(Zt.side===2&&pe.layers.test(j.layers)){const Te=Zt.side;Zt.side=1,Zt.needsUpdate=!0,Sr(pe,q,j,de,Zt,Ct),Zt.side=Te,Zt.needsUpdate=!0,Nt=!0}}Nt===!0&&(E.updateMultisampleRenderTarget(ot),E.updateRenderTargetMipmap(ot))}x.setRenderTarget(yt),x.setClearColor(Y,P),Lt!==void 0&&(j.viewport=Lt),x.toneMapping=bt}function Ui(w,k,q){const j=k.isScene===!0?k.overrideMaterial:null;for(let H=0,ot=w.length;H<ot;H++){const gt=w[H],yt=gt.object,bt=gt.geometry,Lt=j===null?gt.material:j,Nt=gt.group;yt.layers.test(q.layers)&&Sr(yt,k,q,bt,Lt,Nt)}}function Sr(w,k,q,j,H,ot){w.onBeforeRender(x,k,q,j,H,ot),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(x,k,q,j,w,ot),H.transparent===!0&&H.side===2&&H.forceSinglePass===!1?(H.side=1,H.needsUpdate=!0,x.renderBufferDirect(q,k,j,H,w,ot),H.side=0,H.needsUpdate=!0,x.renderBufferDirect(q,k,j,H,w,ot),H.side=2):x.renderBufferDirect(q,k,j,H,w,ot),w.onAfterRender(x,k,q,j,H,ot)}function Ni(w,k,q){k.isScene!==!0&&(k=Qt);const j=wt.get(w),H=h.state.lights,ot=h.state.shadowsArray,gt=H.state.version,yt=Tt.getParameters(w,H.state,ot,k,q),bt=Tt.getProgramCacheKey(yt);let Lt=j.programs;j.environment=w.isMeshStandardMaterial?k.environment:null,j.fog=k.fog,j.envMap=(w.isMeshStandardMaterial?X:b).get(w.envMap||j.environment),j.envMapRotation=j.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Lt===void 0&&(w.addEventListener("dispose",zt),Lt=new Map,j.programs=Lt);let Nt=Lt.get(bt);if(Nt!==void 0){if(j.currentProgram===Nt&&j.lightsStateVersion===gt)return Tr(w,yt),Nt}else yt.uniforms=Tt.getUniforms(w),w.onBeforeCompile(yt,x),Nt=Tt.acquireProgram(yt,bt),Lt.set(bt,Nt),j.uniforms=yt.uniforms;const Rt=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Rt.clippingPlanes=z.uniform),Tr(w,yt),j.needsLights=na(w),j.lightsStateVersion=gt,j.needsLights&&(Rt.ambientLightColor.value=H.state.ambient,Rt.lightProbe.value=H.state.probe,Rt.directionalLights.value=H.state.directional,Rt.directionalLightShadows.value=H.state.directionalShadow,Rt.spotLights.value=H.state.spot,Rt.spotLightShadows.value=H.state.spotShadow,Rt.rectAreaLights.value=H.state.rectArea,Rt.ltc_1.value=H.state.rectAreaLTC1,Rt.ltc_2.value=H.state.rectAreaLTC2,Rt.pointLights.value=H.state.point,Rt.pointLightShadows.value=H.state.pointShadow,Rt.hemisphereLights.value=H.state.hemi,Rt.directionalShadowMap.value=H.state.directionalShadowMap,Rt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Rt.spotShadowMap.value=H.state.spotShadowMap,Rt.spotLightMatrix.value=H.state.spotLightMatrix,Rt.spotLightMap.value=H.state.spotLightMap,Rt.pointShadowMap.value=H.state.pointShadowMap,Rt.pointShadowMatrix.value=H.state.pointShadowMatrix),j.currentProgram=Nt,j.uniformsList=null,Nt}function br(w){if(w.uniformsList===null){const k=w.currentProgram.getUniforms();w.uniformsList=_s.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function Tr(w,k){const q=wt.get(w);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function ta(w,k,q,j,H){k.isScene!==!0&&(k=Qt),E.resetTextureUnits();const ot=k.fog,gt=j.isMeshStandardMaterial?k.environment:null,yt=D===null?x.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:fi,bt=(j.isMeshStandardMaterial?X:b).get(j.envMap||gt),Lt=j.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Nt=!!q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Rt=!!q.morphAttributes.position,jt=!!q.morphAttributes.normal,te=!!q.morphAttributes.color;let pe=0;j.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(pe=x.toneMapping);const de=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Zt=de!==void 0?de.length:0,Ct=wt.get(j),Te=h.state.lights;if(Z===!0&&(at===!0||w!==S)){const Pe=w===S&&j.id===T;z.setState(j,w,Pe)}let ee=!1;j.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Te.state.version||Ct.outputColorSpace!==yt||H.isBatchedMesh&&Ct.batching===!1||!H.isBatchedMesh&&Ct.batching===!0||H.isBatchedMesh&&Ct.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ct.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ct.instancing===!1||!H.isInstancedMesh&&Ct.instancing===!0||H.isSkinnedMesh&&Ct.skinning===!1||!H.isSkinnedMesh&&Ct.skinning===!0||H.isInstancedMesh&&Ct.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ct.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ct.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ct.instancingMorph===!1&&H.morphTexture!==null||Ct.envMap!==bt||j.fog===!0&&Ct.fog!==ot||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==z.numPlanes||Ct.numIntersection!==z.numIntersection)||Ct.vertexAlphas!==Lt||Ct.vertexTangents!==Nt||Ct.morphTargets!==Rt||Ct.morphNormals!==jt||Ct.morphColors!==te||Ct.toneMapping!==pe||Ct.morphTargetsCount!==Zt)&&(ee=!0):(ee=!0,Ct.__version=j.version);let je=Ct.currentProgram;ee===!0&&(je=Ni(j,k,H));let kn=!1,Oe=!1,xi=!1;const ce=je.getUniforms(),He=Ct.uniforms;if(At.useProgram(je.program)&&(kn=!0,Oe=!0,xi=!0),j.id!==T&&(T=j.id,Oe=!0),kn||S!==w){At.buffers.depth.getReversed()?(it.copy(w.projectionMatrix),ca(it),ha(it),ce.setValue(B,"projectionMatrix",it)):ce.setValue(B,"projectionMatrix",w.projectionMatrix),ce.setValue(B,"viewMatrix",w.matrixWorldInverse);const Ie=ce.map.cameraPosition;Ie!==void 0&&Ie.setValue(B,Et.setFromMatrixPosition(w.matrixWorld)),qt.logarithmicDepthBuffer&&ce.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ce.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,Oe=!0,xi=!0)}if(H.isSkinnedMesh){ce.setOptional(B,H,"bindMatrix"),ce.setOptional(B,H,"bindMatrixInverse");const Pe=H.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),ce.setValue(B,"boneTexture",Pe.boneTexture,E))}H.isBatchedMesh&&(ce.setOptional(B,H,"batchingTexture"),ce.setValue(B,"batchingTexture",H._matricesTexture,E),ce.setOptional(B,H,"batchingIdTexture"),ce.setValue(B,"batchingIdTexture",H._indirectTexture,E),ce.setOptional(B,H,"batchingColorTexture"),H._colorsTexture!==null&&ce.setValue(B,"batchingColorTexture",H._colorsTexture,E));const Ve=q.morphAttributes;if((Ve.position!==void 0||Ve.normal!==void 0||Ve.color!==void 0)&&ft.update(H,q,je),(Oe||Ct.receiveShadow!==H.receiveShadow)&&(Ct.receiveShadow=H.receiveShadow,ce.setValue(B,"receiveShadow",H.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(He.envMap.value=bt,He.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&k.environment!==null&&(He.envMapIntensity.value=k.environmentIntensity),Oe&&(ce.setValue(B,"toneMappingExposure",x.toneMappingExposure),Ct.needsLights&&ea(He,xi),ot&&j.fog===!0&&ut.refreshFogUniforms(He,ot),ut.refreshMaterialUniforms(He,j,W,st,h.state.transmissionRenderTarget[w.id]),_s.upload(B,br(Ct),He,E)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(_s.upload(B,br(Ct),He,E),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ce.setValue(B,"center",H.center),ce.setValue(B,"modelViewMatrix",H.modelViewMatrix),ce.setValue(B,"normalMatrix",H.normalMatrix),ce.setValue(B,"modelMatrix",H.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const Pe=j.uniformsGroups;for(let Ie=0,As=Pe.length;Ie<As;Ie++){const Tn=Pe[Ie];O.update(Tn,je),O.bind(Tn,je)}}return je}function ea(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function na(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(w,k,q){wt.get(w.texture).__webglTexture=k,wt.get(w.depthTexture).__webglTexture=q;const j=wt.get(w);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=q===void 0,j.__autoAllocateDepthBuffer||Ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,k){const q=wt.get(w);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0};const ia=B.createFramebuffer();this.setRenderTarget=function(w,k=0,q=0){D=w,A=k,C=q;let j=!0,H=null,ot=!1,gt=!1;if(w){const bt=wt.get(w);if(bt.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(B.FRAMEBUFFER,null),j=!1;else if(bt.__webglFramebuffer===void 0)E.setupRenderTarget(w);else if(bt.__hasExternalTextures)E.rebindTextures(w,wt.get(w.texture).__webglTexture,wt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Rt=w.depthTexture;if(bt.__boundDepthTexture!==Rt){if(Rt!==null&&wt.has(Rt)&&(w.width!==Rt.image.width||w.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(w)}}const Lt=w.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(gt=!0);const Nt=wt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Nt[k])?H=Nt[k][q]:H=Nt[k],ot=!0):w.samples>0&&E.useMultisampledRTT(w)===!1?H=wt.get(w).__webglMultisampledFramebuffer:Array.isArray(Nt)?H=Nt[q]:H=Nt,L.copy(w.viewport),N.copy(w.scissor),F=w.scissorTest}else L.copy(St).multiplyScalar(W).floor(),N.copy(Pt).multiplyScalar(W).floor(),F=Vt;if(q!==0&&(H=ia),At.bindFramebuffer(B.FRAMEBUFFER,H)&&j&&At.drawBuffers(w,H),At.viewport(L),At.scissor(N),At.setScissorTest(F),ot){const bt=wt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,bt.__webglTexture,q)}else if(gt){const bt=wt.get(w.texture),Lt=k;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,bt.__webglTexture,q,Lt)}else if(w!==null&&q!==0){const bt=wt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,bt.__webglTexture,q)}T=-1},this.readRenderTargetPixels=function(w,k,q,j,H,ot,gt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&gt!==void 0&&(yt=yt[gt]),yt){At.bindFramebuffer(B.FRAMEBUFFER,yt);try{const bt=w.texture,Lt=bt.format,Nt=bt.type;if(!qt.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-j&&q>=0&&q<=w.height-H&&B.readPixels(k,q,j,H,Bt.convert(Lt),Bt.convert(Nt),ot)}finally{const bt=D!==null?wt.get(D).__webglFramebuffer:null;At.bindFramebuffer(B.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(w,k,q,j,H,ot,gt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&gt!==void 0&&(yt=yt[gt]),yt){const bt=w.texture,Lt=bt.format,Nt=bt.type;if(!qt.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=w.width-j&&q>=0&&q<=w.height-H){At.bindFramebuffer(B.FRAMEBUFFER,yt);const Rt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Rt),B.bufferData(B.PIXEL_PACK_BUFFER,ot.byteLength,B.STREAM_READ),B.readPixels(k,q,j,H,Bt.convert(Lt),Bt.convert(Nt),0);const jt=D!==null?wt.get(D).__webglFramebuffer:null;At.bindFramebuffer(B.FRAMEBUFFER,jt);const te=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await la(B,te,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Rt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ot),B.deleteBuffer(Rt),B.deleteSync(te),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,k=null,q=0){w.isTexture!==!0&&(ii("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,w=arguments[1]);const j=Math.pow(2,-q),H=Math.floor(w.image.width*j),ot=Math.floor(w.image.height*j),gt=k!==null?k.x:0,yt=k!==null?k.y:0;E.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,q,0,0,gt,yt,H,ot),At.unbindTexture()};const sa=B.createFramebuffer(),ra=B.createFramebuffer();this.copyTextureToTexture=function(w,k,q=null,j=null,H=0,ot=null){w.isTexture!==!0&&(ii("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,w=arguments[1],k=arguments[2],ot=arguments[3]||0,q=null),ot===null&&(H!==0?(ii("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=H,H=0):ot=0);let gt,yt,bt,Lt,Nt,Rt,jt,te,pe;const de=w.isCompressedTexture?w.mipmaps[ot]:w.image;if(q!==null)gt=q.max.x-q.min.x,yt=q.max.y-q.min.y,bt=q.isBox3?q.max.z-q.min.z:1,Lt=q.min.x,Nt=q.min.y,Rt=q.isBox3?q.min.z:0;else{const Ve=Math.pow(2,-H);gt=Math.floor(de.width*Ve),yt=Math.floor(de.height*Ve),w.isDataArrayTexture?bt=de.depth:w.isData3DTexture?bt=Math.floor(de.depth*Ve):bt=1,Lt=0,Nt=0,Rt=0}j!==null?(jt=j.x,te=j.y,pe=j.z):(jt=0,te=0,pe=0);const Zt=Bt.convert(k.format),Ct=Bt.convert(k.type);let Te;k.isData3DTexture?(E.setTexture3D(k,0),Te=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(E.setTexture2DArray(k,0),Te=B.TEXTURE_2D_ARRAY):(E.setTexture2D(k,0),Te=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);const ee=B.getParameter(B.UNPACK_ROW_LENGTH),je=B.getParameter(B.UNPACK_IMAGE_HEIGHT),kn=B.getParameter(B.UNPACK_SKIP_PIXELS),Oe=B.getParameter(B.UNPACK_SKIP_ROWS),xi=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,de.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,de.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Lt),B.pixelStorei(B.UNPACK_SKIP_ROWS,Nt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Rt);const ce=w.isDataArrayTexture||w.isData3DTexture,He=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){const Ve=wt.get(w),Pe=wt.get(k),Ie=wt.get(Ve.__renderTarget),As=wt.get(Pe.__renderTarget);At.bindFramebuffer(B.READ_FRAMEBUFFER,Ie.__webglFramebuffer),At.bindFramebuffer(B.DRAW_FRAMEBUFFER,As.__webglFramebuffer);for(let Tn=0;Tn<bt;Tn++)ce&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,wt.get(w).__webglTexture,H,Rt+Tn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,wt.get(k).__webglTexture,ot,pe+Tn)),B.blitFramebuffer(Lt,Nt,gt,yt,jt,te,gt,yt,B.DEPTH_BUFFER_BIT,B.NEAREST);At.bindFramebuffer(B.READ_FRAMEBUFFER,null),At.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||wt.has(w)){const Ve=wt.get(w),Pe=wt.get(k);At.bindFramebuffer(B.READ_FRAMEBUFFER,sa),At.bindFramebuffer(B.DRAW_FRAMEBUFFER,ra);for(let Ie=0;Ie<bt;Ie++)ce?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ve.__webglTexture,H,Rt+Ie):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ve.__webglTexture,H),He?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pe.__webglTexture,ot,pe+Ie):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Pe.__webglTexture,ot),H!==0?B.blitFramebuffer(Lt,Nt,gt,yt,jt,te,gt,yt,B.COLOR_BUFFER_BIT,B.NEAREST):He?B.copyTexSubImage3D(Te,ot,jt,te,pe+Ie,Lt,Nt,gt,yt):B.copyTexSubImage2D(Te,ot,jt,te,Lt,Nt,gt,yt);At.bindFramebuffer(B.READ_FRAMEBUFFER,null),At.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else He?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Te,ot,jt,te,pe,gt,yt,bt,Zt,Ct,de.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(Te,ot,jt,te,pe,gt,yt,bt,Zt,de.data):B.texSubImage3D(Te,ot,jt,te,pe,gt,yt,bt,Zt,Ct,de):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ot,jt,te,gt,yt,Zt,Ct,de.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ot,jt,te,de.width,de.height,Zt,de.data):B.texSubImage2D(B.TEXTURE_2D,ot,jt,te,gt,yt,Zt,Ct,de);B.pixelStorei(B.UNPACK_ROW_LENGTH,ee),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,je),B.pixelStorei(B.UNPACK_SKIP_PIXELS,kn),B.pixelStorei(B.UNPACK_SKIP_ROWS,Oe),B.pixelStorei(B.UNPACK_SKIP_IMAGES,xi),ot===0&&k.generateMipmaps&&B.generateMipmap(Te),At.unbindTexture()},this.copyTextureToTexture3D=function(w,k,q=null,j=null,H=0){return w.isTexture!==!0&&(ii("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,j=arguments[1]||null,w=arguments[2],k=arguments[3],H=arguments[4]||0),ii('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,k,q,j,H)},this.initRenderTarget=function(w){wt.get(w).__webglFramebuffer===void 0&&E.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?E.setTextureCube(w,0):w.isData3DTexture?E.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?E.setTexture2DArray(w,0):E.setTexture2D(w,0),At.unbindTexture()},this.resetState=function(){A=0,C=0,D=null,At.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}const Qe=280,Xe=192,Iu=Qe/(Xe-1),qe=0,Un=1.45,lt={GRASS:0,DIRT:1,MUD:2,SAND:3,GRAVEL:4,ROCK:5,AZURITE:6,COMPACTED:7},ue={[lt.GRASS]:{name:"Topsoil",color:[.46,.72,.23],grip:.92,repose:.55,pricePerTonne:4,digResistance:.9},[lt.DIRT]:{name:"Dirt",color:[.76,.43,.21],grip:.85,repose:.52,pricePerTonne:10,digResistance:.85},[lt.MUD]:{name:"Wet Mud",color:[.34,.2,.11],grip:.4,repose:.3,pricePerTonne:5,digResistance:.7},[lt.SAND]:{name:"Sand",color:[.94,.79,.42],grip:.72,repose:.36,pricePerTonne:10.02,digResistance:.65},[lt.GRAVEL]:{name:"Gravel",color:[.64,.66,.69],grip:1.1,repose:.58,pricePerTonne:20,digResistance:.95},[lt.ROCK]:{name:"Bedrock",color:[.56,.58,.6],grip:.95,repose:1.4,pricePerTonne:15,digResistance:3},[lt.AZURITE]:{name:"Azurite Ore",color:[.14,.44,.99],grip:.88,repose:.62,pricePerTonne:60,digResistance:1},[lt.COMPACTED]:{name:"Packed Road",color:[.31,.33,.36],grip:1.28,repose:.72,pricePerTonne:12,digResistance:1.45}};function Mn(s){return Math.sin(s*.026)*22+Math.cos(s*.011)*8-4}function li(s){const t=Math.exp(-((s-16)**2)/260)*1.8,e=Math.exp(-((s+36)**2)/220)*1.4;return 8.6-t-e+Math.sin(s*.05)*.9}const I={yard:{x:-58,z:22,label:"Work Yard"},sandBay:{x:-72,z:-4,radius:9.5,label:"Sand Bay"},gravelQuarry:{x:-74,z:54,radius:16,label:"Gravel Quarry"},azuriteVein:{x:-82,z:-66,radius:15,label:"Azurite Cliff"},ford:{x:10,z:16,radius:12,label:"River Ford"},jumpZone:{x:-12,z:-36,radius:12,label:"River Jump"},sandPit:{x:64,z:26,radius:20,label:"Sand Pit"},sandConveyor:{x:49,z:20,radius:6.2,label:"Auto Conveyor"},hiddenTruck:{x:84,z:-58,label:"Hidden Pickup Hill"},swampBasin:{x:62,z:82,radius:15,label:"Mire Swamp"},swampChannel:{x:42,z:82,label:"Swamp Berm"},boulderStart:{x:-24,z:68},boulderHillTop:{x:-42,z:96,radius:9.2,label:"Boulder Summit"}},ui=[{id:0,x:-12,z:-36,yOffset:3.4,rotY:Math.PI*.5,label:"River Leap"},{id:1,x:42,z:-12,yOffset:3.2,rotY:.3,label:"East Ridge"},{id:2,x:-34,z:-26,yOffset:3.2,rotY:-.5,label:"Canyon Crest"},{id:3,x:34,z:56,yOffset:3.2,rotY:.8,label:"South Dune"},{id:4,x:-56,z:76,yOffset:3.6,rotY:-.2,label:"Quarry Rim"}],Qo=[{id:"excavator",kind:"vehicle",name:"Excavator",price:600,desc:"360° slewing boom digger — excavates deep trenches & loads Haulers fast"},{id:"dirtbike",kind:"vehicle",name:"Dirt Bike",price:800,desc:"Ultra-agile motocross bike with turbo boost for stunt rings & custom tracks"},{id:"auto_conveyor",kind:"structure",name:"Auto Sand Conveyor",price:700,desc:"Installs an industrial conveyor at the Sand Pit that auto-loads parked Haulers at 2× speed"},{id:"road_compactor",kind:"upgrade",name:"Road Compactor Mode",price:450,desc:"Unlocks [K] Compactor Roller on Dozer & Loader — packs dirt & mud into high-grip paved road"},{id:"engine_upgrade",kind:"upgrade",name:"Turbo Diesel Kit",price:400,desc:"+30% speed & hill-climbing torque across your entire heavy fleet"},{id:"mega_bed",kind:"upgrade",name:"Mega Dump Bed (30t)",price:500,desc:"Upgrades Hauler capacity from 18t to 30t & Loader bucket to 8t"}],ci=[{id:"stage1",num:1,title:"Pioneer Road",reward:250,steps:[{id:"s1_doze",text:"Lower Dozer blade [Q] & push dirt east",target:()=>({x:-34,z:20}),vehicleHint:"dozer",check:s=>s.dirtMoved>=6,progress:s=>`${Math.min(6,s.dirtMoved).toFixed(1)} / 6 m³`},{id:"s1_trees",text:"Fell 3 pine trees blocking the ford road",target:()=>({x:-16,z:18}),vehicleHint:"dozer",check:s=>s.treesFelled>=3,progress:s=>`${Math.min(3,s.treesFelled)} / 3`},{id:"s1_cross",text:"Cross the River Ford onto the East Bank",target:()=>({x:I.ford.x+12,z:I.ford.z}),vehicleHint:"dozer",check:s=>s.crossedEastBank,progress:s=>s.crossedEastBank?"Done":"Cross River"}]},{id:"stage2",num:2,title:"Gravel Crossing",reward:350,steps:[{id:"s2_scoop",text:"Load Gravel at the SW Gravel Quarry (Loader [R] or Hauler [G])",target:()=>I.gravelQuarry,vehicleHint:"hauler",check:s=>s.gravelLoaded>=5,progress:s=>`${Math.min(5,s.gravelLoaded).toFixed(1)} / 5 t`},{id:"s2_lay",text:"Dump Gravel onto the muddy River Ford ([R]/[T])",target:()=>I.ford,vehicleHint:"hauler",check:s=>s.gravelLaidAtFord>=4,progress:s=>`${Math.min(4,s.gravelLaidAtFord).toFixed(1)} / 4 t`}]},{id:"stage3",num:3,title:"Sand to the Bay (40t)",reward:1e3,steps:[{id:"s3_reach",text:"Drive Hauler/Loader to East Golden Sand Pit & load Sand",target:()=>I.sandPit,vehicleHint:"hauler",check:s=>s.sandLoaded>=10||s.sandHauled>=40,progress:s=>`${Math.min(10,s.sandLoaded).toFixed(1)} / 10 t`},{id:"s3_deliver",text:"Deliver 40 t of Sand into Sand Bay (hold [R] to tip bed)",target:()=>I.sandBay,vehicleHint:"hauler",check:s=>s.sandHauled>=40,progress:s=>`${Math.min(40,s.sandHauled).toFixed(1)} / 40.0 t`}]},{id:"stage4",num:4,title:"Hidden Truck & River Jump",reward:800,steps:[{id:"s4_find",text:"Scout NE Wooded Hilltop & enter Hidden Red Pickup [F]",target:()=>I.hiddenTruck,vehicleHint:"dozer",check:s=>s.foundTruck,progress:s=>s.foundTruck?"Found!":"NE Hilltop"},{id:"s4_jump",text:"Hit Range [4] + [Shift] Boost & fly Red Pickup across the river!",target:()=>I.jumpZone,vehicleHint:"pickup",check:s=>s.riverJumped,progress:s=>s.riverJumped?"Cleared!":"Launch!"}]},{id:"stage5",num:5,title:"Boulder Summit",reward:600,steps:[{id:"s5_push",text:"Use Dozer Range [1-2] to push Giant Boulder onto Boulder Summit",target:()=>I.boulderHillTop,vehicleHint:"dozer",check:s=>s.boulderSummit,progress:s=>s.boulderSummit?"Summit!":"Push Up"}]},{id:"stage6",num:6,title:"Azurite Baron & Stunt King",reward:1200,steps:[{id:"s6_shop",text:"Buy Excavator ($600) or Dirt Bike ($800) in Shop",target:()=>I.yard,vehicleHint:"hauler",check:s=>s.boughtMachine,progress:s=>s.boughtMachine?"Owned":"Open Shop"},{id:"s6_azurite",text:"Mine & deliver 20 t of Cobalt Azurite Ore ($60/t) from NW Cliff",target:()=>I.azuriteVein,vehicleHint:"hauler",check:s=>s.azuriteHauled>=20,progress:s=>`${Math.min(20,s.azuriteHauled).toFixed(1)} / 20 t`},{id:"s6_rings",text:"Jump through all 5 Golden Stunt Rings (Pickup / Dirt Bike)",target:s=>{const t=ui.find(e=>!s.stuntRings.includes(e.id));return t?{x:t.x,z:t.z}:I.yard},vehicleHint:"pickup",check:s=>s.stuntRings.length>=ui.length,progress:s=>`${s.stuntRings.length} / ${ui.length}`}]},{id:"stage7",num:7,title:"Drain Mire Swamp",reward:750,steps:[{id:"s7_drain",text:"Dig a west trench from SE Mire Swamp to the river to drain the bog & expose Sunken Azurite!",target:()=>I.swampChannel,vehicleHint:"dozer",check:s=>s.swampDrained,progress:s=>s.swampDrained?"Drained!":s.swampDrainPct>2?`${Math.round(s.swampDrainPct)}% drained`:"Cut Berm"}]}];function ds(s,t=""){var o;const e=[{kind:"haul_sand",build:()=>{const a=18+Math.floor(Math.random()*18);return{kind:"haul_sand",title:`Haul ${a}t Sand`,desc:`Deliver ${a} t of Sand into Sand Bay`,reward:Math.round(360+a*12),metric:"sandHauled",start:s.sandHauled,target:a,unit:"t",vehicleHint:"hauler",targetLandmark:"sandPit"}}},{kind:"mine_azurite",build:()=>{const a=10+Math.floor(Math.random()*11);return{kind:"mine_azurite",title:`Mine ${a}t Azurite`,desc:`Deliver ${a} t of Azurite Ore to Sand Bay`,reward:Math.round(520+a*18),metric:"azuriteHauled",start:s.azuriteHauled,target:a,unit:"t",vehicleHint:"hauler",targetLandmark:"azuriteVein"}}},{kind:"big_jump",build:()=>{const a=22+Math.floor(Math.random()*15);return{kind:"big_jump",title:`Land a ${a}m+ Jump`,desc:`Launch Red Pickup or Dirt Bike at least ${a}m`,reward:Math.round(350+(a-18)*16),metric:"contractJumpBest",start:0,target:a,unit:"m",vehicleHint:"pickup",targetLandmark:"jumpZone"}}},{kind:"fell_pines",build:()=>{const a=4+Math.floor(Math.random()*4);return{kind:"fell_pines",title:`Fell ${a} Pines`,desc:`Clear ${a} standing Nordic pines with Dozer`,reward:Math.round(350+a*35),metric:"treesFelled",start:s.treesFelled,target:a,unit:"trees",vehicleHint:"dozer",targetLandmark:"ford"}}},{kind:"move_dirt",build:()=>{const a=16+Math.floor(Math.random()*20);return{kind:"move_dirt",title:`Grade ${a} m³ Earth`,desc:`Push & reshape ${a} m³ of terrain with Dozer`,reward:Math.round(360+a*9),metric:"dirtMoved",start:s.dirtMoved,target:a,unit:"m³",vehicleHint:"dozer",targetLandmark:"yard"}}}];(o=s.upgrades)!=null&&o.road_compactor&&e.push({kind:"compact_road",build:()=>{const a=18+Math.floor(Math.random()*18);return{kind:"compact_road",title:`Pave ${a}m Road`,desc:`Use [K] Road Compactor to pack ${a}m of road`,reward:Math.round(420+a*11),metric:"roadCompacted",start:s.roadCompacted||0,target:a,unit:"m",vehicleHint:"dozer",targetLandmark:"ford"}}});const n=e.filter(a=>a.kind!==t),r=(n[Math.floor(Math.random()*n.length)]||e[0]).build();return r.id=`ctr_${Date.now().toString(36)}_${Math.floor(Math.random()*999)}`,r.reward=Math.max(350,Math.min(900,r.reward)),r}function lr(s,t){if(!s)return{current:0,target:1,done:!1};if(s.metric==="contractJumpBest"){const n=t.contractJumpBest||0;return{current:n,target:s.target,done:n>=s.target}}const e=Math.max(0,(t[s.metric]||0)-(s.start||0));return{current:e,target:s.target,done:e>=s.target}}let us=null;function Fu(){if(us)return us;const s=new Uint8Array([115,115,115,255,200,200,200,255,255,255,255,255]),t=new Ho(s,3,1,1023);return t.minFilter=1003,t.magFilter=1003,t.needsUpdate=!0,us=t,us}const Uu=new Le({color:1382170,side:1}),Nu=new Vo({color:1382170,transparent:!0,opacity:.78});function ge(s,t={}){return new ri({color:s,gradientMap:Fu(),...t})}function Ee(s,{hull:t=0,edgeThreshold:e=26}={}){if(e>0){const n=new Ga(s.geometry,e),i=new Oa(n,Nu);i.renderOrder=1,s.add(i)}if(t>0){const n=new Dt(s.geometry,Uu);n.scale.setScalar(1+t),n.castShadow=!1,n.receiveShadow=!1,s.add(n)}return s}function dt(s,t,e,n,i={}){const r=new Be(s,t,e),o=new Dt(r,ge(n,i));return o.castShadow=!0,o.receiveShadow=!0,Ee(o,{edgeThreshold:22}),o}function tn(s,t,e,n,i,r={}){const o=new Bn(s,t,e,n),a=new Dt(o,ge(i,r));return a.castShadow=!0,a.receiveShadow=!0,Ee(a,{edgeThreshold:28}),a}function Xt(s,t){const e=Math.sin(s*127.1+t*311.7)*43758.5453123;return e-Math.floor(e)}function Bu(s,t){const e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n,o=i*i*(3-2*i),a=r*r*(3-2*r),l=Xt(e,n),c=Xt(e+1,n),u=Xt(e,n+1),f=Xt(e+1,n+1);return l+(c-l)*o+(u-l)*a+(l-c-u+f)*o*a}function Ou(s,t,e=4){let n=0,i=.5,r=1;for(let o=0;o<e;o++)n+=Bu(s*r,t*r)*i,r*=2.02,i*=.48;return n}class zu{constructor(t){this.scene=t,this.res=Xe,this.size=Qe,this.half=Qe*.5,this.cell=Iu;const e=this.res*this.res;this.heights=new Float32Array(e),this.baseRock=new Float32Array(e),this.materials=new Uint8Array(e),this.rutWear=new Float32Array(e),this.colorJitter=new Float32Array(e),this.dirty=!1,this.dirtyMinI=0,this.dirtyMaxI=this.res-1,this.dirtyMinJ=0,this.dirtyMaxJ=this.res-1,this.trees=[],this.stuntRingMeshes=[],this.boulder=null,this.waterMesh=null,this.waterTex=null,this.bayRing=null,this.waypointBeacon=null,this.grassUniforms={uTime:{value:0}},this.swampWaterLevel=Un,this.swampDrained=!1,this.swampDrainBreach=null,this.swampCheckTimer=0,this.swampWaterMesh=null,this.swampWaterTex=null,this.swampDepositGroup=null,this.conveyorBuilt=!1,this.conveyorGroup=null,this.conveyorBeltTex=null,this.conveyorChutePos=new U(I.sandConveyor.x,0,I.sandConveyor.z),this._initTerrainData(),this._buildTerrainMesh(),this._buildWater(),this._buildSwamp(),this._buildLandmarks(),this._buildConveyor(),this._buildStuntRings(),this._buildWaypointBeacon(),this._buildTrees(),this._buildGrassTufts(),this._buildWildflowers(),this._buildBoulder()}idx(t,e){return e*this.res+t}worldToGrid(t,e){return[(t+this.half)/this.cell,(e+this.half)/this.cell]}gridToWorld(t,e){return[t*this.cell-this.half,e*this.cell-this.half]}_initTerrainData(){for(let t=0;t<this.res;t++)for(let e=0;e<this.res;e++){const n=this.idx(e,t),[i,r]=this.gridToWorld(e,t);this.colorJitter[n]=(Xt(e*1.7,t*2.3)-.5)*.09,this.rutWear[n]=0;let o=3.2+(Ou(i*.015+3.1,r*.015+7.4,4)-.5)*11.5;const a=Math.max(Math.abs(i),Math.abs(r));if(a>114){const N=(a-114)/26;o+=N*N*22}const l=Math.hypot(i-I.yard.x,r-I.yard.z);if(l<28){const N=Math.max(0,1-l/28),F=N*N*(3-2*N);o=o*(1-F)+2.6*F}const c=Math.hypot(i-I.sandBay.x,r-I.sandBay.z);if(c<18){const N=Math.max(0,1-c/18),F=N*N*(3-2*N);o=o*(1-F)+2.6*F}const u=Math.hypot(i-I.boulderHillTop.x,r-I.boulderHillTop.z);let f=!1;if(u<32){const N=Math.max(0,1-u/32),F=Math.min(1,Math.max(0,1-u/11)),Y=10.2*(N*N*(3-2*N))+F*2;o=Math.max(o,2.5+Y),u<9.5?o=11.4:u<23&&r<I.boulderHillTop.z+4&&i>I.boulderHillTop.x-6&&(u>15.5&&u<19.2&&(o=Math.min(o,6.2)),u>10.2&&u<13.8&&(o=Math.min(o,8.8)),f=!0)}const d=Math.hypot(i-I.boulderStart.x,r-I.boulderStart.z);if(d<11){const N=Math.max(0,1-d/11);o=o*(1-N*.85)+2.6*(N*.85)}const p=Math.hypot(i-I.hiddenTruck.x,r-I.hiddenTruck.z);if(p<26){const N=Math.max(0,1-p/26),F=N*N*(3-2*N);o=Math.max(o,3+F*8.5),p<8.5&&(o=11.2)}const g=Math.hypot(i-I.azuriteVein.x,r-I.azuriteVein.z);if(g<22){const N=Math.max(0,1-g/22);o+=N*5.2}const _=Math.hypot(i-I.sandPit.x,r-I.sandPit.z);if(_<I.sandPit.radius+7){const N=Math.max(0,1-_/(I.sandPit.radius+7)),F=2.6+Math.sin(i*.16)*1.1+Math.cos(r*.14)*.8;o=o*(1-N*.78)+F*(N*.78)}const m=Math.hypot(i-I.sandConveyor.x,r-I.sandConveyor.z);if(m<8.5){const N=Math.max(0,1-m/8.5),F=N*N*(3-2*N);o=o*(1-F)+2.3*F}const h=Math.hypot(i-I.gravelQuarry.x,r-I.gravelQuarry.z);if(h<I.gravelQuarry.radius+5){const N=Math.max(0,1-h/(I.gravelQuarry.radius+5));o=o*(1-N*.75)+2.8*(N*.75)}const v=Math.hypot(i-I.swampBasin.x,r-I.swampBasin.z);if(v<I.swampBasin.radius+11)if(v<I.swampBasin.radius-1.5)o=.25-Math.max(0,1-v/(I.swampBasin.radius-1.5))*.65;else{const N=1-Math.abs(v-(I.swampBasin.radius+2.5))/8.5,F=Math.max(0,Math.min(1,N)),Y=F*F*(3-2*F);o=o*(1-Y*.85)+2.25*(Y*.85)}const y=this._distToSegment(i,r,I.swampBasin.x-14,I.swampBasin.z,29,I.swampBasin.z);if(y<6.5&&v>=I.swampBasin.radius-1.5){const N=Math.max(0,1-y/6.5),F=N*N*(3-2*N);o=o*(1-F*.82)+1.92*(F*.82)}const x=Mn(I.jumpZone.z),M=li(I.jumpZone.z),A=x+M+4.5,C=Math.hypot((i-A)*.7,r-I.jumpZone.z);if(C<8.5){const N=Math.max(0,1-C/8.5),F=Math.max(0,Math.min(1,(A+6-i)/9));o=Math.max(o,1.8+N*F*3.4)}const D=Mn(r),T=li(r),S=Math.abs(i-D);if(S<T+10){const N=Math.max(0,1-S/(T+10)),F=N*N*(3-2*N),P=-2.1+Math.exp(-((r-I.ford.z)**2)/190)*1.55;if(S<T){const $=1-(S/T)**2;o=Math.min(o,1*(1-$)+P*$)}else{const $=2.4*(1-F)+.65*F;o=o*(1-F*.82)+$*(F*.82)}}let L=lt.GRASS;S<T+3.8&&o<1.5||v<I.swampBasin.radius+1?L=lt.MUD:_<I.sandPit.radius?L=lt.SAND:h<I.gravelQuarry.radius?L=lt.GRAVEL:g<I.azuriteVein.radius?L=g<8.2?lt.AZURITE:lt.ROCK:c<11.5||l<13?L=lt.GRAVEL:f||C<7.5||y<4.5?L=lt.DIRT:a>122?L=lt.ROCK:this._distToSegment(i,r,I.yard.x,I.yard.z,I.ford.x-10,I.ford.z)<4.4&&(L=lt.DIRT,o=o*.6+2.4*.4),this.heights[n]=o,this.baseRock[n]=o-5.2,this.materials[n]=L}}_distToSegment(t,e,n,i,r,o){const a=r-n,l=o-i,c=a*a+l*l;if(c===0)return Math.hypot(t-n,e-i);const u=Math.max(0,Math.min(1,((t-n)*a+(e-i)*l)/c));return Math.hypot(t-(n+u*a),e-(i+u*l))}_buildTerrainMesh(){const t=new mi(this.size,this.size,this.res-1,this.res-1);t.rotateX(-Math.PI/2);const e=t.attributes.position,n=new Float32Array(e.count*3);t.setAttribute("color",new Ne(n,3)),this.geometry=t,this._syncAllVertices();const i=document.createElement("canvas");i.width=128,i.height=128;const r=i.getContext("2d");r.fillStyle="#e8e8e8",r.fillRect(0,0,128,128);for(let l=0;l<900;l++){const c=Xt(l,3.1)*128,u=Xt(l,9.7)*128,f=1+Xt(l,5.2)*3.2,d=Math.floor(205+Xt(l,7.9)*50);r.fillStyle=`rgb(${d},${d},${d})`,r.fillRect(c,u,f,f)}const o=new si(i);o.wrapS=1e3,o.wrapT=1e3,o.repeat.set(64,64);const a=new Di({vertexColors:!0,map:o});this.mesh=new Dt(t,a),this.mesh.receiveShadow=!0,this.mesh.castShadow=!1,this.scene.add(this.mesh)}_computeNormalY(t,e){const n=Math.max(0,t-1),i=Math.min(this.res-1,t+1),r=Math.max(0,e-1),o=Math.min(this.res-1,e+1),a=this.heights[this.idx(n,e)]-this.heights[this.idx(i,e)],l=this.cell*2,c=this.heights[this.idx(t,r)]-this.heights[this.idx(t,o)];return l/Math.hypot(a,l,c)}_computeVertexColor(t,e,n,i,r,o=null){const a=this.materials[t],l=ue[a]||ue[lt.DIRT],c=this.colorJitter[t],u=this.rutWear[t],f=this.heights[t];let d=l.color[0]+c,p=l.color[1]+c*.9,g=l.color[2]+c*.7;const _=o!==null?o:this._computeNormalY(e,n);if(_<.78&&a!==lt.AZURITE&&a!==lt.ROCK&&a!==lt.COMPACTED){const m=Math.min(1,(.78-_)/.24),h=.51+c*.5,v=.53+c*.5,y=.56+c*.5;d=d*(1-m)+h*m,p=p*(1-m)+v*m,g=g*(1-m)+y*m}if(f<qe+.55){const m=Math.max(0,Math.min(1,(qe+.55-f)/1.1));d*=1-m*.28,p*=1-m*.28,g*=1-m*.22}if(u>.01&&a!==lt.COMPACTED){const m=Math.min(1,u);d=d*(1-m*.35)+.38*(m*.35),p=p*(1-m*.35)+.22*(m*.35),g=g*(1-m*.35)+.12*(m*.35)}if(a===lt.GRASS&&f>5.5&&_>=.78){const m=Math.min(.11,(f-5.5)*.011);d+=m,p+=m*.9}i[r]=Math.max(0,Math.min(1,d)),i[r+1]=Math.max(0,Math.min(1,p)),i[r+2]=Math.max(0,Math.min(1,g))}_syncAllVertices(){const t=this.geometry.attributes.position.array,e=this.geometry.attributes.color.array;for(let n=0;n<this.res;n++)for(let i=0;i<this.res;i++){const r=this.idx(i,n);t[r*3+1]=this.heights[r],this._computeVertexColor(r,i,n,e,r*3)}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.color.needsUpdate=!0,this.geometry.computeVertexNormals()}_markDirty(t,e,n,i){const r=Math.max(0,t),o=Math.min(this.res-1,n),a=Math.max(0,e),l=Math.min(this.res-1,i);this.dirty?(this.dirtyMinI=Math.min(this.dirtyMinI,r),this.dirtyMaxI=Math.max(this.dirtyMaxI,o),this.dirtyMinJ=Math.min(this.dirtyMinJ,a),this.dirtyMaxJ=Math.max(this.dirtyMaxJ,l)):(this.dirty=!0,this.dirtyMinI=r,this.dirtyMaxI=o,this.dirtyMinJ=a,this.dirtyMaxJ=l)}flushUpdates(){if(!this.dirty)return;const t=this.geometry.attributes.position.array,e=this.geometry.attributes.color.array,n=this.geometry.attributes.normal.array,i=Math.max(0,this.dirtyMinI-1),r=Math.min(this.res-1,this.dirtyMaxI+1),o=Math.max(0,this.dirtyMinJ-1),a=Math.min(this.res-1,this.dirtyMaxJ+1),l=this.cell*2;for(let c=o;c<=a;c++){const u=Math.max(0,c-1),f=Math.min(this.res-1,c+1);for(let d=i;d<=r;d++){const p=Math.max(0,d-1),g=Math.min(this.res-1,d+1),_=this.idx(d,c);t[_*3+1]=this.heights[_];const m=this.heights[this.idx(p,c)],h=this.heights[this.idx(g,c)],v=this.heights[this.idx(d,u)],y=this.heights[this.idx(d,f)],x=m-h,M=l,A=v-y,C=1/Math.hypot(x,M,A),D=_*3;n[D]=x*C,n[D+1]=M*C,n[D+2]=A*C,this._computeVertexColor(_,d,c,e,D,M*C)}}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.color.needsUpdate=!0,this.geometry.attributes.normal.needsUpdate=!0,this.dirty=!1}getHeight(t,e){const[n,i]=this.worldToGrid(t,e),r=Math.max(0,Math.min(this.res-2,Math.floor(n))),o=Math.max(0,Math.min(this.res-2,Math.floor(i))),a=Math.max(0,Math.min(1,n-r)),l=Math.max(0,Math.min(1,i-o)),c=this.heights[this.idx(r,o)],u=this.heights[this.idx(r+1,o)],f=this.heights[this.idx(r,o+1)],d=this.heights[this.idx(r+1,o+1)],p=c+(u-c)*a,g=f+(d-f)*a;return p+(g-p)*l}getNormal(t,e,n=new U){const i=this.cell*.75,r=this.getHeight(t-i,e),o=this.getHeight(t+i,e),a=this.getHeight(t,e-i),l=this.getHeight(t,e+i);return n.set(r-o,2*i,a-l).normalize(),n}getMaterialAt(t,e){const[n,i]=this.worldToGrid(t,e),r=Math.max(0,Math.min(this.res-1,Math.round(n))),o=Math.max(0,Math.min(this.res-1,Math.round(i)));return this.materials[this.idx(r,o)]}isInWater(t,e){const n=this.getHeight(t,e);return n<qe-.08||!this.swampDrained&&this.swampWaterLevel>.05&&Math.hypot(t-I.swampBasin.x,e-I.swampBasin.z)<I.swampBasin.radius&&n<this.swampWaterLevel-.06}pushDirt(t,e,n,i,r,o,a=1){var h;const l=-i,c=n;let u=0,f=lt.DIRT,d=this.res,p=0,g=this.res,_=0;const m=5;for(let v=0;v<m;v++){const y=v/(m-1)*2-1,x=t+l*y*r,M=e+c*y*r,[A,C]=this.worldToGrid(x,M),D=Math.round(A),T=Math.round(C);if(D<2||D>=this.res-2||T<2||T>=this.res-2)continue;const S=this.idx(D,T),L=this.heights[S],N=L-o;if(N>.02){const F=((h=ue[this.materials[S]])==null?void 0:h.digResistance)||1,Y=Math.min(N,.32*a/F),P=Math.max(this.baseRock[S],L-Y),$=L-P;if($>.005){this.heights[S]=P,this.materials[S]===lt.GRASS&&(this.materials[S]=lt.DIRT),f=this.materials[S],this.rutWear[S]=Math.min(1,this.rutWear[S]+.35),u+=$;const st=1.95,W=y*.3,rt=x+n*st+l*W,mt=M+i*st+c*W,[St,Pt]=this.worldToGrid(rt,mt),Vt=Math.max(2,Math.min(this.res-3,Math.round(St))),G=Math.max(2,Math.min(this.res-3,Math.round(Pt))),Z=this.idx(Vt,G);this.heights[Z]+=$*.94,(this.materials[Z]===lt.GRASS||this.materials[Z]===lt.MUD)&&(this.materials[Z]=f===lt.GRASS?lt.DIRT:f),d=Math.min(d,D,Vt),p=Math.max(p,D,Vt),g=Math.min(g,T,G),_=Math.max(_,T,G)}}}return u>.005&&(this._relaxArea(d-2,g-2,p+2,_+2,1),this._markDirty(d-3,g-3,p+3,_+3)),{movedVolume:u,material:f}}compactRoad(t,e,n=2.6){const[i,r]=this.worldToGrid(t,e),o=Math.ceil(n/this.cell),a=Math.max(2,Math.floor(i)-o),l=Math.min(this.res-3,Math.ceil(i)+o),c=Math.max(2,Math.floor(r)-o),u=Math.min(this.res-3,Math.ceil(r)+o);let f=0,d=0;for(let _=c;_<=u;_++)for(let m=a;m<=l;m++){const[h,v]=this.gridToWorld(m,_);Math.hypot(h-t,v-e)<=n&&(f+=this.heights[this.idx(m,_)],d++)}const p=d>0?f/d:this.getHeight(t,e);let g=0;for(let _=c;_<=u;_++)for(let m=a;m<=l;m++){const[h,v]=this.gridToWorld(m,_),y=Math.hypot(h-t,v-e);if(y>n)continue;const x=this.idx(m,_),M=this.materials[x];if(M===lt.ROCK||M===lt.AZURITE)continue;const A=1-y/n;this.heights[x]=this.heights[x]*(1-A*.25)+p*(A*.25),this.rutWear[x]=0,M!==lt.COMPACTED&&(this.materials[x]=lt.COMPACTED,g++)}return this._markDirty(a-2,c-2,l+2,u+2),g}scoopDirt(t,e,n=2.4,i=.72){var m;const[r,o]=this.worldToGrid(t,e),a=Math.ceil(n/this.cell),l=Math.max(2,Math.floor(r)-a),c=Math.min(this.res-3,Math.ceil(r)+a),u=Math.max(2,Math.floor(o)-a),f=Math.min(this.res-3,Math.ceil(o)+a);let d=0;const p={};for(let h=u;h<=f;h++)for(let v=l;v<=c;v++){const[y,x]=this.gridToWorld(v,h),M=Math.hypot(y-t,x-e);if(M>n)continue;const A=1-(M/n)**2,C=this.idx(v,h),D=this.materials[C],T=((m=ue[D])==null?void 0:m.digResistance)||1,S=i*A*.26/T,L=Math.max(this.baseRock[C],this.heights[C]-S),N=this.heights[C]-L;if(N>.001){this.heights[C]=L,D===lt.GRASS&&(this.materials[C]=lt.DIRT);const F=D===lt.GRASS?lt.DIRT:D;p[F]=(p[F]||0)+N,d+=N}}let g=lt.DIRT,_=-1;for(const[h,v]of Object.entries(p))v>_&&(_=v,g=Number(h));return d>.005&&(this._relaxArea(l-1,u-1,c+1,f+1,2),this._markDirty(l-2,u-2,c+2,f+2)),{volume:d,material:g}}dumpDirt(t,e,n=2.8,i=.9,r=lt.DIRT){const[o,a]=this.worldToGrid(t,e),l=Math.ceil(n/this.cell),c=Math.max(2,Math.floor(o)-l),u=Math.min(this.res-3,Math.ceil(o)+l),f=Math.max(2,Math.floor(a)-l),d=Math.min(this.res-3,Math.ceil(a)+l);for(let p=f;p<=d;p++)for(let g=c;g<=u;g++){const[_,m]=this.gridToWorld(g,p),h=Math.hypot(_-t,m-e);if(h>n)continue;const v=1-(h/n)**2,y=this.idx(g,p);this.heights[y]+=i*v*.28,v>.22&&(this.materials[y]=r,this.rutWear[y]=0)}this._relaxArea(c-2,f-2,u+2,d+2,2),this._markDirty(c-3,f-3,u+3,d+3)}stampRut(t,e,n=1){const[i,r]=this.worldToGrid(t,e),o=Math.round(i),a=Math.round(r);if(o<2||o>=this.res-2||a<2||a>=this.res-2)return;const l=this.idx(o,a),c=this.materials[l];if(c===lt.COMPACTED)return;const u=(c===lt.MUD?.022:c===lt.SAND?.012:.005)*n;this.rutWear[l]<.95&&(this.rutWear[l]=Math.min(1,this.rutWear[l]+.14*n),c===lt.GRASS&&this.rutWear[l]>.45&&(this.materials[l]=lt.DIRT),this.heights[l]=Math.max(this.baseRock[l],this.heights[l]-u),this._markDirty(o-1,a-1,o+1,a+1))}_relaxArea(t,e,n,i,r=1){var f;const o=Math.max(2,t),a=Math.min(this.res-3,n),l=Math.max(2,e),c=Math.min(this.res-3,i),u=[[1,0],[-1,0],[0,1],[0,-1]];for(let d=0;d<r;d++)for(let p=l;p<=c;p++)for(let g=o;g<=a;g++){const _=this.idx(g,p),m=this.materials[_];if(m===lt.ROCK)continue;const h=(((f=ue[m])==null?void 0:f.repose)||.52)*this.cell,v=this.heights[_];for(const[y,x]of u){const M=this.idx(g+y,p+x),A=v-this.heights[M];if(A>h){const C=(A-h)*.22;this.heights[_]-=C,this.heights[M]+=C,C>.04&&this.materials[M]===lt.GRASS&&(this.materials[M]=m===lt.GRASS?lt.DIRT:m)}}}}_buildWater(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.fillStyle="#3c9ee8",e.fillRect(0,0,256,256);for(let l=0;l<28;l++){const c=Xt(l,1.3)*256,u=Xt(l,4.7)*256,f=8+Xt(l,7.1)*18,d=36+Xt(l,9.2)*58;e.fillStyle=l%3===0?"rgba(205, 240, 255, 0.34)":"rgba(95, 190, 248, 0.32)",e.beginPath(),e.roundRect(c,u,f,d,8),e.fill(),u+d>256&&(e.beginPath(),e.roundRect(c,u-256,f,d,8),e.fill())}e.strokeStyle="rgba(240, 251, 255, 0.55)",e.lineWidth=2.5;for(let l=0;l<22;l++){const c=Xt(l,12.1)*256,u=Xt(l,18.4)*256,f=18+Xt(l,22.7)*28;e.beginPath(),e.moveTo(c,u),e.quadraticCurveTo(c+4,u+f*.5,c-2,u+f),e.stroke()}const n=new si(t);n.wrapS=1e3,n.wrapT=1e3,n.repeat.set(16,16),this.waterTex=n;const i=new mi(this.size,this.size,64,64);i.rotateX(-Math.PI/2);const r=i.attributes.position,o=new Float32Array(r.count*3);for(let l=0;l<r.count;l++){const c=r.getX(l),u=r.getZ(l),f=this.getHeight(c,u),d=Math.max(0,1-Math.abs(f-qe)/.85),p=d*d;o[l*3]=.78+p*.22,o[l*3+1]=.9+p*.1,o[l*3+2]=.98+p*.02}i.setAttribute("color",new Ne(o,3));const a=new ri({color:16777215,map:n,vertexColors:!0,transparent:!0,opacity:.82});this.waterMesh=new Dt(i,a),this.waterMesh.position.y=qe,this.waterMesh.receiveShadow=!0,this.scene.add(this.waterMesh)}_buildSwamp(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#3b5c43",e.fillRect(0,0,128,128);for(let g=0;g<40;g++){const _=Xt(g,3.3)*128,m=Xt(g,8.8)*128,h=4+Xt(g,12.2)*11;e.fillStyle=g%2===0?"rgba(92, 134, 72, 0.35)":"rgba(34, 52, 38, 0.35)",e.beginPath(),e.arc(_,m,h,0,Math.PI*2),e.fill()}const n=new si(t);n.wrapS=1e3,n.wrapT=1e3,n.repeat.set(3,3),this.swampWaterTex=n;const i=new ur(I.swampBasin.radius+1.8,32);i.rotateX(-Math.PI/2);const r=new ri({color:7117938,map:n,transparent:!0,opacity:.9});this.swampWaterMesh=new Dt(i,r),this.swampWaterMesh.position.set(I.swampBasin.x,this.swampWaterLevel,I.swampBasin.z),this.scene.add(this.swampWaterMesh),this.swampDepositGroup=new Kt;const o=I.swampBasin.x,a=I.swampBasin.z,l=this.getHeight(o,a);this.swampDepositGroup.position.set(o,l,a);const c=new ri({color:2450411,emissive:1059442}),u=new ri({color:16436245,emissive:7030528}),f=new bs(.95,0),d=new sn(.55,0);for(let g=0;g<12;g++){const _=g/12*Math.PI*2,m=1.5+g%3*2.1,h=g%3===0,v=new Dt(h?d:f,h?u:c);v.position.set(Math.cos(_)*m,h?.35:.72,Math.sin(_)*m),v.scale.set(.8+g%3*.25,h?.75:1.35+g%2*.45,.8+g%2*.25),v.rotation.set(.15*(g%3),_,.1*(g%2)),v.castShadow=!0,Ee(v,{edgeThreshold:22}),this.swampDepositGroup.add(v)}const p=new oi(4.2,5.1,28);p.rotateX(-Math.PI/2),this.swampGleamRing=new Dt(p,new Le({color:6333946,transparent:!0,opacity:.75,side:2})),this.swampGleamRing.position.y=.22,this.swampGleamRing.visible=!1,this.swampDepositGroup.add(this.swampGleamRing),this.scene.add(this.swampDepositGroup)}_exposeSwampDeposit(){const t=I.swampBasin.x,e=I.swampBasin.z,[n,i]=this.worldToGrid(t,e),r=Math.ceil(9.5/this.cell),o=Math.max(2,Math.floor(n)-r),a=Math.min(this.res-3,Math.ceil(n)+r),l=Math.max(2,Math.floor(i)-r),c=Math.min(this.res-3,Math.ceil(i)+r);for(let u=l;u<=c;u++)for(let f=o;f<=a;f++){const[d,p]=this.gridToWorld(f,u);Math.hypot(d-t,p-e)<8.5&&(this.materials[this.idx(f,u)]=lt.AZURITE)}this._markDirty(o-1,l-1,a+1,c+1),this.swampGleamRing&&(this.swampGleamRing.visible=!0)}setSwampState(t,e){if(this.swampWaterLevel=t,this.swampDrained=!!e,this.swampWaterMesh){this.swampWaterMesh.position.y=this.swampWaterLevel,this.swampWaterMesh.visible=this.swampWaterLevel>-.32;const n=Math.max(.25,Math.min(1,(this.swampWaterLevel+.35)/(Un+.35)));this.swampWaterMesh.scale.set(n,1,n)}this.swampGleamRing&&(this.swampGleamRing.visible=this.swampDrained)}getSwampDrainPct(){const t=Un-.08,e=Math.max(0,Un-this.swampWaterLevel);return Math.min(100,e/t*100)}checkSwampDrainage(t,e){if(this.swampDrained&&this.swampWaterLevel<=-.35)return{justDrained:!1,draining:!1};this.swampCheckTimer+=t,this.swampCheckTimer>=.25&&(this.swampCheckTimer=0,this.swampDrainBreach=this._findSwampDrainPath());let n=!1;const i=!!this.swampDrainBreach;if(i&&this.swampWaterLevel>-.36){if(this.swampWaterLevel=Math.max(-.36,this.swampWaterLevel-t*.45),this.swampWaterMesh){this.swampWaterMesh.position.y=this.swampWaterLevel;const r=Math.max(.2,Math.min(1,(this.swampWaterLevel+.36)/(Un+.36)));this.swampWaterMesh.scale.set(r,1,r),this.swampWaterLevel<=-.33&&(this.swampWaterMesh.visible=!1)}if(e&&Math.random()<.7){const r=this.swampDrainBreach.x+(Math.random()-.5)*2.5,o=this.swampDrainBreach.z+(Math.random()-.5)*2.5;e.spawnSplash(r,this.getHeight(r,o)+.25,o,[.48,.72,.62])}!this.swampDrained&&this.swampWaterLevel<=.08&&(this.swampDrained=!0,this._exposeSwampDeposit(),n=!0)}return{justDrained:n,draining:i}}_findSwampDrainPath(){const t=I.swampBasin.x,e=I.swampBasin.z,[n,i]=this.worldToGrid(t,e),r=Math.round(n),o=Math.round(i),[a,l]=this.worldToGrid(16,58),[c,u]=this.worldToGrid(84,106),f=Math.max(2,Math.floor(a)),d=Math.min(this.res-3,Math.ceil(c)),p=Math.max(2,Math.floor(l)),g=Math.min(this.res-3,Math.ceil(u)),_=d-f+1,m=g-p+1,h=new Uint8Array(_*m),v=[];((A,C)=>{const D=A-f,T=C-p;if(D<0||D>=_||T<0||T>=m)return;const S=T*_+D;h[S]||(h[S]=1,v.push(A,C))})(r,o);const x=Math.max(.25,this.swampWaterLevel+.14);let M=0;for(;M<v.length;){const A=v[M++],C=v[M++],[D,T]=this.gridToWorld(A,C),S=Math.hypot(D-t,T-e),L=Mn(T),N=li(T);if(S>I.swampBasin.radius+3.5&&(Math.abs(D-L)<N+4.5||this.heights[this.idx(A,C)]<.45))return{x:(D+t)*.5,z:(T+e)*.5};const F=[[A-1,C],[A+1,C],[A,C-1],[A,C+1]];for(const[Y,P]of F){if(Y<f||Y>d||P<p||P>g)continue;const $=(P-p)*_+(Y-f);if(h[$])continue;this.heights[this.idx(Y,P)]<=x&&(h[$]=1,v.push(Y,P))}}return null}_buildConveyor(){const t=new Kt,e=I.sandConveyor.x,n=I.sandConveyor.z,i=this.getHeight(e,n);t.position.set(e,i,n),this.conveyorChutePos.set(e,i,n);const r=dt(6.8,.2,6.2,3883080);r.position.set(0,.06,0),t.add(r);for(const v of[-2.4,0,2.4]){const y=dt(.7,.24,5.4,16039446);y.position.set(v,.08,0),t.add(y)}for(const v of[-3.1,3.1]){const y=dt(.45,5.6,.45,3093562);y.position.set(0,2.8,v),t.add(y)}const o=dt(.7,.5,6.8,16039446);o.position.set(0,5.5,0),t.add(o);const a=dt(1.8,1.3,1.8,16039446);a.position.set(.3,4.7,0),t.add(a);const l=tn(.7,.45,.9,8,3093562);l.position.set(.3,3.7,0),t.add(l);const c=new Kt;c.position.set(4.5,3,0),c.rotation.z=-.34;const u=dt(9.2,.55,1.5,4936541);c.add(u);const f=document.createElement("canvas");f.width=64,f.height=64;const d=f.getContext("2d");d.fillStyle="#25282c",d.fillRect(0,0,64,64),d.fillStyle="#e8c468";for(let v=0;v<64;v+=16)d.fillRect(8,v+3,48,8);const p=new si(f);p.wrapS=1e3,p.wrapT=1e3,p.repeat.set(6,1),this.conveyorBeltTex=p;const g=new Dt(new Be(9,.14,1.15),new Di({map:p}));g.position.y=.32,c.add(g),t.add(c);const _=dt(2.6,1.8,2.4,16039446);_.position.set(8.6,1.1,0),t.add(_);const m=new Dt(new sn(1.05,1),ge(15123061));m.scale.set(1.1,.55,1),m.position.set(8.6,2,0),t.add(m);const h=dt(.42,3.1,1.4,3093562);h.position.set(4.8,1.5,0),t.add(h),t.add(this._makeSignpost(-3.4,0,-3.4,"AUTO CONVEYOR","#4ADE80")),t.visible=!1,this.conveyorGroup=t,this.scene.add(t)}setConveyorBuilt(t){this.conveyorBuilt=!!t,this.conveyorGroup&&(this.conveyorGroup.visible=this.conveyorBuilt)}_buildLandmarks(){const t=new Kt,e=I.sandBay.x,n=I.sandBay.z,i=this.getHeight(e,n);t.position.set(e,i,n);const r=dt(16,.36,16,12107458);r.position.y=.08,t.add(r);const o=dt(.8,2.4,16,9344411);o.position.set(-7.6,1.2,0),t.add(o);const a=dt(15.5,2.1,.8,9344411);a.position.set(0,1.05,-7.6),t.add(a);const l=dt(15.5,2.1,.8,9344411);l.position.set(0,1.05,7.6),t.add(l);for(let D=-5.5;D<=5.5;D+=2.2){const T=dt(.9,.14,1.1,16039192);T.position.set(7.5,.25,D),t.add(T)}const c=new oi(5.2,6,32);c.rotateX(-Math.PI/2),this.bayRing=new Dt(c,new Le({color:16765488,transparent:!0,opacity:.72,side:2})),this.bayRing.position.set(.3,.34,0),t.add(this.bayRing),t.add(this._makeSignpost(-7.6,2.4,-6.4,"SAND BAY","#F5C018")),this.scene.add(t);const u=new Kt,f=I.yard.x-15,d=I.yard.z+12;u.position.set(f,this.getHeight(f,d),d);const p=dt(7.2,3.6,5.4,13058870);p.position.y=1.8,u.add(p);const g=dt(8,.55,6.2,3093562);g.position.y=3.85,u.add(g);const _=dt(2.4,2.6,.16,16039446);_.position.set(0,1.3,2.72),u.add(_),this.scene.add(u);const m=I.hiddenTruck.x+5.5,h=I.hiddenTruck.z-4.5,v=new Kt;v.position.set(m,this.getHeight(m,h),h);const y=tn(.14,.36,13.5,6,14673130);y.position.y=6.75,v.add(y),this.towerLight=new Dt(new pr(.55,8,8),new Le({color:16726832})),this.towerLight.position.y=13.7,v.add(this.towerLight),this.scene.add(v),this._placeWorldSign(I.sandPit.x-16,I.sandPit.z-8,"SAND PIT","#E6C275"),this._placeWorldSign(I.gravelQuarry.x+12,I.gravelQuarry.z-8,"GRAVEL","#AEB4B8"),this._placeWorldSign(I.azuriteVein.x+12,I.azuriteVein.z+8,"AZURITE","#3B82F6"),this._placeWorldSign(I.boulderHillTop.x,I.boulderHillTop.z,"BOULDER GOAL","#4ADE80"),this._placeWorldSign(I.ford.x-11,I.ford.z-6,"RIVER FORD","#60A5FA"),this._placeWorldSign(I.jumpZone.x+16,I.jumpZone.z-6,"RIVER JUMP","#FB923C"),this._placeWorldSign(I.swampChannel.x+2,I.swampChannel.z-8,"DRAIN SWAMP","#34D399");const x=this.getHeight(I.boulderHillTop.x,I.boulderHillTop.z),M=new oi(5.6,6.4,32);M.rotateX(-Math.PI/2),this.boulderGoalRing=new Dt(M,new Le({color:4906624,transparent:!0,opacity:.65,side:2})),this.boulderGoalRing.position.set(I.boulderHillTop.x,x+.16,I.boulderHillTop.z),this.scene.add(this.boulderGoalRing);const A=new sn(1.9,0),C=ge(10133668);for(let D=0;D<20;D++){const T=D/20*Math.PI*2,S=8+Xt(D,9.1)*9,L=I.azuriteVein.x+Math.cos(T)*S,N=I.azuriteVein.z+Math.sin(T)*S,F=new Dt(A,C);F.scale.set(.8+Xt(D,1)*1.6,.5+Xt(D,2)*1.1,.8+Xt(D,3)*1.4),F.position.set(L,this.getHeight(L,N)+.4,N),F.rotation.set(Xt(D,4)*2,Xt(D,5)*6,Xt(D,6)),F.castShadow=!0,F.receiveShadow=!0,Ee(F,{edgeThreshold:22}),this.scene.add(F)}}_buildStuntRings(){const t=new mr(3.8,.34,10,24);for(const e of ui){const n=Math.max(qe,this.getHeight(e.x,e.z))+e.yOffset,i=new ri({color:16762906,emissive:6044672}),r=new Dt(t,i);r.position.set(e.x,n,e.z),r.rotation.y=e.rotY,Ee(r,{edgeThreshold:30}),this.scene.add(r),this.stuntRingMeshes.push({...e,y:n,mesh:r,collected:!1})}}setStuntRingCollected(t,e){const n=this.stuntRingMeshes.find(i=>i.id===t);n&&(n.collected=e,n.mesh.material.color.setHex(e?2278750:16762906),n.mesh.material.emissive.setHex(e?739874:6044672),n.mesh.material.transparent=e,n.mesh.material.opacity=e?.38:1)}_buildWaypointBeacon(){const t=new Kt,e=new Bn(.45,1.6,36,12,1,!0),n=new Le({color:16765488,transparent:!0,opacity:.28,side:2,depthWrite:!1}),i=new Dt(e,n);i.position.y=18,t.add(i);const r=new oi(2.6,3.3,24);r.rotateX(-Math.PI/2);const o=new Dt(r,new Le({color:16765488,transparent:!0,opacity:.85,side:2}));o.position.y=.35,t.add(o);const a=new Dt(new bs(1.1,0),new Le({color:16765488}));a.position.y=7.5,Ee(a,{edgeThreshold:20}),t.add(a),this.waypointBeacon=t,this.waypointDiamond=a,this.scene.add(t)}setWaypoint(t,e,n=!0){if(this.waypointBeacon&&(this.waypointBeacon.visible=n,n)){const i=Math.max(qe,this.getHeight(t,e));this.waypointBeacon.position.set(t,i,e)}}_makeSignpost(t,e,n,i,r){const o=new Kt;o.position.set(t,e,n);const a=dt(.28,2.45,.28,7029795);a.position.y=1.22,o.add(a);const l=document.createElement("canvas");l.width=256,l.height=96;const c=l.getContext("2d");c.fillStyle="#15171A",c.fillRect(0,0,256,96),c.fillStyle=r,c.fillRect(8,8,240,80),c.fillStyle="#15171A",c.font="900 28px system-ui, -apple-system, sans-serif",c.textAlign="center",c.textBaseline="middle",c.fillText(i,128,50);const u=new si(l),f=new Dt(new Be(3.4,1.25,.18),[ge(1382170),ge(1382170),ge(1382170),ge(1382170),new Le({map:u}),new Le({map:u})]);return f.position.y=3,f.castShadow=!0,Ee(f,{edgeThreshold:25}),o.add(f),o}_placeWorldSign(t,e,n,i){const r=this.getHeight(t,e);this.scene.add(this._makeSignpost(t,r,e,n,i))}_buildTrees(){const t=new Bn(.22,.36,2.4,7),e=ge(7028254),n=new di(2.15,4.1,7),i=new di(1.65,3.6,7),r=new di(1.15,2.9,7),o=ge(1333551),a=ge(1732410),l=new Bn(.32,.42,.65,7),c=(d,p,g)=>{const _=this.getHeight(d,p),m=new Kt;m.position.set(d,_,p);const h=new Dt(l,e);h.position.y=.3,h.castShadow=!0,Ee(h,{edgeThreshold:28}),m.add(h);const v=new Kt;v.position.y=.55,v.scale.setScalar(g);const y=new Dt(t,e);y.position.y=1.2,y.castShadow=!0,Ee(y,{edgeThreshold:30}),v.add(y);const x=new Dt(n,o);x.position.y=3.5,x.castShadow=!0,Ee(x,{edgeThreshold:26}),v.add(x);const M=new Dt(i,a);M.position.y=5.6,M.castShadow=!0,Ee(M,{edgeThreshold:26}),v.add(M);const A=new Dt(r,o);A.position.y=7.4,A.castShadow=!0,Ee(A,{edgeThreshold:26}),v.add(A),m.add(v),this.scene.add(m),this.trees.push({id:this.trees.length,x:d,z:p,root:m,upper:v,radius:.8*g,felled:!1,fallAngle:0,fallVel:0,fallDirX:1,fallDirZ:0,settled:!1})},u=[[-32,19,1],[-26,22,1.15],[-20,17,.95],[-14,21,1.1],[-23,14,1.05],[-10,15,.95]];for(const[d,p,g]of u)c(d,p,g);let f=1;for(;this.trees.length<152&&f<1800;){f++;const d=(Xt(f,11.3)-.5)*(this.size-26),p=(Xt(f,29.7)-.5)*(this.size-26),g=Mn(p),_=li(p);if(Math.abs(d-g)<_+4.5||Math.hypot(d-I.yard.x,p-I.yard.z)<20||Math.hypot(d-I.sandBay.x,p-I.sandBay.z)<16||Math.hypot(d-I.sandPit.x,p-I.sandPit.z)<18||Math.hypot(d-I.sandConveyor.x,p-I.sandConveyor.z)<10||Math.hypot(d-I.gravelQuarry.x,p-I.gravelQuarry.z)<14||Math.hypot(d-I.azuriteVein.x,p-I.azuriteVein.z)<16||Math.hypot(d-I.boulderHillTop.x,p-I.boulderHillTop.z)<13||Math.hypot(d-I.boulderStart.x,p-I.boulderStart.z)<8||Math.hypot(d-I.hiddenTruck.x,p-I.hiddenTruck.z)<5.5||Math.hypot(d-I.swampBasin.x,p-I.swampBasin.z)<18||Math.hypot(d-I.swampChannel.x,p-I.swampChannel.z)<10)continue;let m=!1;for(const h of this.trees)if(Math.hypot(h.x-d,h.z-p)<6.4){m=!0;break}m||c(d,p,.85+Xt(f,53.1)*.6)}}_buildGrassTufts(){const t=[],e=[],n=[{ang:0,tilt:.14,h:.62,w:.16,ox:0,oz:0},{ang:2.1,tilt:.22,h:.52,w:.14,ox:.09,oz:-.05},{ang:4.2,tilt:.19,h:.56,w:.15,ox:-.08,oz:.07}];for(const d of n){const p=Math.cos(d.ang),g=Math.sin(d.ang),_=d.ox-p*d.w,m=d.oz-g*d.w,h=d.ox+p*d.w,v=d.oz+g*d.w,y=d.ox-g*d.tilt,x=d.oz+p*d.tilt;t.push(_,0,m,h,0,v,y,d.h,x),e.push(0,1,0,0,1,0,0,1,0)}const i=new Se;i.setAttribute("position",new ne(t,3)),i.setAttribute("normal",new ne(e,3));const r=new Di({color:16777215,emissive:2377234,side:2});r.onBeforeCompile=d=>{d.uniforms.uTime=this.grassUniforms.uTime,d.vertexShader=`uniform float uTime;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
          float sway = sin(uTime * 2.1 + instanceMatrix[3][0] * 0.22 + instanceMatrix[3][2] * 0.19) * 0.14;
          transformed.x += sway * max(0.0, position.y);`)};const o=1650,a=new rr(i,r,o);a.castShadow=!1,a.receiveShadow=!0;const l=new le,c=new kt,u=new U;let f=0;for(let d=1;d<9500&&f<o;d++){const p=(Xt(d,37.3)-.5)*(this.size-22),g=(Xt(d,61.9)-.5)*(this.size-22);if(this.getMaterialAt(p,g)!==lt.GRASS)continue;const _=this.getHeight(p,g);if(_<1.15||(this.getNormal(p,g,u),u.y<.82))continue;l.position.set(p,_-.03,g),l.rotation.set(0,Xt(d,14.5)*Math.PI*2,0);const m=.8+Xt(d,83.2)*.85;l.scale.set(m,m*(.85+Xt(d,41.7)*.4),m),l.updateMatrix(),a.setMatrixAt(f,l.matrix);const h=.9+Xt(d,19.6)*.22;c.setRGB(.42*h,.76*h,.22*h),a.setColorAt(f,c),f++}a.count=f,a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0),this.grassTuftMesh=a,this.scene.add(a)}_buildWildflowers(){const e=new sn(.15,0),n=new Le({color:16776690}),i=new rr(e,n,420),r=new le;let o=0;for(let a=1;a<2e3&&o<420;a++){const l=(Xt(a,71.1)-.5)*(this.size-24),c=(Xt(a,93.4)-.5)*(this.size-24);if(this.getMaterialAt(l,c)!==lt.GRASS)continue;const u=this.getHeight(l,c);u<1.2||(r.position.set(l,u+.16,c),r.scale.setScalar(.75+Xt(a,17.2)*.75),r.updateMatrix(),i.setMatrixAt(o,r.matrix),o++)}i.count=o,i.instanceMatrix.needsUpdate=!0,this.scene.add(i)}_buildBoulder(){const t=new fr(1.9,1),e=t.attributes.position;for(let a=0;a<e.count;a++){const l=e.getX(a),c=e.getY(a),u=e.getZ(a),f=.86+Xt(Math.round(l*10),Math.round(u*10+c*7))*.28;e.setXYZ(a,l*f,c*f*.88,u*f)}t.computeVertexNormals();const n=new Dt(t,ge(10265256));n.castShadow=!0,n.receiveShadow=!0,Ee(n,{edgeThreshold:18,hull:.03}),this.scene.add(n);const i=I.boulderStart.x,r=I.boulderStart.z,o=this.getHeight(i,r)+1.55;n.position.set(i,o,r),this.boulder={mesh:n,pos:new U(i,o,r),vel:new U,radius:1.8,onSummit:!1}}fellTree(t,e,n,i=!1){if(t.felled&&!i)return!1;t.felled=!0;const r=Math.hypot(e,n)||1;if(t.fallDirX=e/r,t.fallDirZ=n/r,i){t.fallAngle=Math.PI*.48,t.settled=!0;const o=new U(t.fallDirZ,0,-t.fallDirX).normalize();t.upper.setRotationFromAxisAngle(o,t.fallAngle)}else t.fallVel=.85;return!0}update(t,e){var n,i;if(this.grassUniforms.uTime.value=e,this.waterMesh&&(this.waterMesh.position.y=qe+Math.sin(e*1.8)*.04),this.waterTex&&(this.waterTex.offset.y-=t*.16,this.waterTex.offset.x=Math.sin(e*.45)*.05),this.swampWaterTex&&((n=this.swampWaterMesh)!=null&&n.visible)&&(this.swampWaterTex.offset.x+=t*.025,this.swampWaterTex.offset.y+=t*.018),(i=this.swampGleamRing)!=null&&i.visible){const r=1+Math.sin(e*3.2)*.07;this.swampGleamRing.scale.set(r,r,1)}if(this.conveyorBuilt&&this.conveyorBeltTex&&(this.conveyorBeltTex.offset.x+=t*1.6),this.bayRing){const r=1+Math.sin(e*3)*.04;this.bayRing.scale.set(r,r,1)}if(this.boulderGoalRing){const r=1+Math.sin(e*2.5)*.04;this.boulderGoalRing.scale.set(r,r,1)}this.towerLight&&(this.towerLight.visible=Math.sin(e*4.5)>-.2),this.waypointDiamond&&(this.waypointDiamond.rotation.y=e*2.4,this.waypointDiamond.position.y=7.5+Math.sin(e*3.5)*1.1);for(const r of this.stuntRingMeshes)r.collected||(r.mesh.position.y=r.y+Math.sin(e*2.2+r.id)*.35);for(const r of this.trees){if(!r.felled||r.settled)continue;r.fallVel+=4.2*t,r.fallAngle+=r.fallVel*t,r.fallAngle>=Math.PI*.48&&(r.fallAngle=Math.PI*.48,r.settled=!0);const o=new U(r.fallDirZ,0,-r.fallDirX).normalize();r.upper.setRotationFromAxisAngle(o,r.fallAngle)}if(this.boulder){const r=this.boulder,o=this.getNormal(r.pos.x,r.pos.z);r.vel.x+=o.x*6.8*t,r.vel.z+=o.z*6.8*t;const a=Math.exp(-3.5*t);r.vel.x*=a,r.vel.z*=a,Math.hypot(r.vel.x,r.vel.z)<.08&&(r.vel.x=0,r.vel.z=0),r.pos.x=Math.max(-this.half+8,Math.min(this.half-8,r.pos.x+r.vel.x*t)),r.pos.z=Math.max(-this.half+8,Math.min(this.half-8,r.pos.z+r.vel.z*t));const l=this.getHeight(r.pos.x,r.pos.z)+r.radius*.85;r.pos.y+=(l-r.pos.y)*Math.min(1,t*14),r.mesh.position.copy(r.pos);const c=Math.hypot(r.vel.x,r.vel.z);if(c>.05){const f=new U(r.vel.z,0,-r.vel.x).normalize();r.mesh.rotateOnWorldAxis(f,c*t/r.radius)}const u=Math.hypot(r.pos.x-I.boulderHillTop.x,r.pos.z-I.boulderHillTop.z);r.onSummit=u<I.boulderHillTop.radius&&r.pos.y>9.8}this.flushUpdates()}resetTerrain(){this._initTerrainData(),this._syncAllVertices(),this.setSwampState(Un,!1),this.swampDrainBreach=null,this.setConveyorBuilt(!1);for(const t of this.trees)t.felled=!1,t.settled=!1,t.fallAngle=0,t.fallVel=0,t.upper.rotation.set(0,0,0),t.root.position.y=this.getHeight(t.x,t.z);for(const t of this.stuntRingMeshes)this.setStuntRingCollected(t.id,!1);if(this.boulder){const t=I.boulderStart.x,e=I.boulderStart.z;this.boulder.pos.set(t,this.getHeight(t,e)+1.55,e),this.boulder.vel.set(0,0,0),this.boulder.onSummit=!1,this.boulder.mesh.position.copy(this.boulder.pos)}}}const vn=240;class Gu{constructor(t){this.scene=t;const e=new sn(.24,0),n=new Di({color:16777215});this.mesh=new rr(e,n,vn),this.mesh.instanceMatrix.setUsage(35048),this.mesh.castShadow=!1,this.mesh.receiveShadow=!0,this.particles=[];const i=new le;i.scale.setScalar(0),i.updateMatrix();const r=new kt(16777215);for(let o=0;o<vn;o++)this.particles.push({alive:!1,pos:new U,vel:new U,rot:new en,rotVel:new U,scale:1,life:0,maxLife:1,gravity:14}),this.mesh.setMatrixAt(o,i.matrix),this.mesh.setColorAt(o,r);this.cursor=0,this.dummy=new le,this.tmpColor=new kt,this.scene.add(this.mesh)}spawnClod(t,e,n,i,r,o,a=lt.DIRT,l=1,c=.9){const u=this.particles[this.cursor];this.cursor=(this.cursor+1)%vn,u.alive=!0,u.pos.set(t,e,n),u.vel.set(i,r,o),u.rot.set(Math.random()*6,Math.random()*6,Math.random()*6),u.rotVel.set((Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8),u.scale=l*(.75+Math.random()*.55),u.life=c,u.maxLife=c,u.gravity=15;const f=ue[a]||ue[lt.DIRT],d=(Math.random()-.5)*.1;this.tmpColor.setRGB(Math.max(0,Math.min(1,f.color[0]+d)),Math.max(0,Math.min(1,f.color[1]+d)),Math.max(0,Math.min(1,f.color[2]+d))),this.mesh.setColorAt(this.cursor===0?vn-1:this.cursor-1,this.tmpColor),this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}spawnExhaust(t,e,n,i=!1){const r=this.cursor,o=this.particles[r];this.cursor=(this.cursor+1)%vn,o.alive=!0,o.pos.set(t,e,n),o.vel.set((Math.random()-.5)*(i?.95:.6),(i?2.4:1.8)+Math.random()*.9,(Math.random()-.5)*(i?.95:.6)),o.rot.set(0,0,0),o.rotVel.set(1.4,1.4,1.4),o.scale=(i?.95:.55)+Math.random()*(i?.55:.4),o.life=i?.9:.65,o.maxLife=o.life,o.gravity=i?-1.5:-1.2,i?this.tmpColor.setRGB(.11,.12,.14):this.tmpColor.setRGB(.28,.29,.31),this.mesh.setColorAt(r,this.tmpColor),this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}spawnSplash(t,e,n,i=null){const r=this.cursor,o=this.particles[r];this.cursor=(this.cursor+1)%vn,o.alive=!0,o.pos.set(t,e,n),o.vel.set((Math.random()-.5)*3.5,2.2+Math.random()*2.2,(Math.random()-.5)*3.5),o.rot.set(0,0,0),o.rotVel.set(4,4,4),o.scale=.65,o.life=.55,o.maxLife=.55,o.gravity=12,i?this.tmpColor.setRGB(i[0],i[1],i[2]):this.tmpColor.setRGB(.75,.91,1),this.mesh.setColorAt(r,this.tmpColor),this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}spawnSpark(t,e,n,i=16758531,r=5){const o=this.cursor,a=this.particles[o];this.cursor=(this.cursor+1)%vn,a.alive=!0,a.pos.set(t,e,n),a.vel.set((Math.random()-.5)*r,1.8+Math.random()*r*.7,(Math.random()-.5)*r),a.rot.set(0,0,0),a.rotVel.set(8,8,8),a.scale=.72,a.life=.65,a.maxLife=.65,a.gravity=9.5,this.tmpColor.setHex(i),this.mesh.setColorAt(o,this.tmpColor),this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}spawnCelebrationBurst(t,e,n){const i=[16765488,4906624,3718648,16347926,16007006];for(let r=0;r<24;r++)this.spawnSpark(t,e+1.4,n,i[r%i.length],10.5)}update(t,e){let n=!1;for(let i=0;i<vn;i++){const r=this.particles[i];if(!r.alive)continue;if(n=!0,r.life-=t,r.life<=0){r.alive=!1,this.dummy.scale.setScalar(0),this.dummy.updateMatrix(),this.mesh.setMatrixAt(i,this.dummy.matrix);continue}if(r.vel.y-=r.gravity*t,r.pos.addScaledVector(r.vel,t),r.rot.x+=r.rotVel.x*t,r.rot.y+=r.rotVel.y*t,r.rot.z+=r.rotVel.z*t,r.gravity>0&&e){const a=e.getHeight(r.pos.x,r.pos.z);r.pos.y<a+.12&&(r.pos.y=a+.12,r.vel.y*=-.25,r.vel.x*=.65,r.vel.z*=.65)}const o=Math.min(1,r.life/(r.maxLife*.35));this.dummy.position.copy(r.pos),this.dummy.rotation.copy(r.rot),this.dummy.scale.setScalar(r.scale*o),this.dummy.updateMatrix(),this.mesh.setMatrixAt(i,this.dummy.matrix)}n&&(this.mesh.instanceMatrix.needsUpdate=!0)}}const _e=16039446,dn=14394124,xe=3093562,Dn=5857384,Ai=1978954,ku=2435116,Hu=16739866,Ao=14036262;function Ri(s,t,e=_e){const n=new Kt,i=tn(s,s,t,12,ku);i.rotation.z=Math.PI/2,n.add(i);const r=tn(s*.52,s*.52,t+.06,8,e);r.rotation.z=Math.PI/2,n.add(r);const o=dt(t+.09,s*.85,s*.22,xe);return n.add(o),n}function Vu(){const s=document.createElement("canvas");s.width=64,s.height=128;const t=s.getContext("2d");t.fillStyle="#25292e",t.fillRect(0,0,64,128);for(let n=0;n<128;n+=16)t.fillStyle="#474f59",t.fillRect(4,n+2,56,7),t.fillStyle="#14171a",t.fillRect(4,n+9,56,4);const e=new si(s);return e.wrapS=1e3,e.wrapT=1e3,e.repeat.set(1,3.2),e}function Ro(s,t,e){const n=new Kt,i=Vu(),r=ge(xe),o=new Di({map:i}),a=new Dt(new Be(s,t,e),[r,r,o,o,o,o]);a.castShadow=!0,a.receiveShadow=!0,Ee(a,{edgeThreshold:24}),n.add(a);const l=[],c=new Be(s+.05,.07,.14),u=ge(1645600),f=7;for(let d=0;d<f;d++){const p=new Dt(c,u);p.position.set(0,t*.5+.02,0),n.add(p),l.push({mesh:p,idx:d,total:f,length:e*.92})}return{group:n,tex:i,cleats:l,phase:0}}function ni(s,t,e,n){const i=[];for(const a of[-1,1]){const l=new Dt(new Be(.28,.22,.14),new Le({color:16774338}));l.position.set(a*n,t,e),s.add(l),i.push(l)}const r=new Xa(16773572,0,32,Math.PI/4,.5,1.2);r.position.set(0,t+.2,e+.2);const o=new le;return o.position.set(0,t-1.4,e+14),s.add(r),s.add(o),r.target=o,{lamps:i,spot:r}}function fs(s,t,e,n){const i=tn(.14,.16,.28,8,Hu);return i.position.set(t,e,n),s.add(i),i}function Co(s=2.65,t=-2.45){const e=new Kt;e.position.set(0,.62,t);const n=dt(.18,.22,1.15,dn);n.position.set(-s*.5-.12,.15,t<0?.55:-.55),e.add(n);const i=dt(.18,.22,1.15,dn);i.position.set(s*.5+.12,.15,t<0?.55:-.55),e.add(i);const r=tn(.56,.56,s,14,4937059);r.rotation.z=Math.PI/2,e.add(r);const o=tn(.58,.58,.34,14,_e);return o.rotation.z=Math.PI/2,r.add(o),e.visible=!1,{group:e,drum:r}}class Wu{constructor(t,e){this.id=t.id,this.type=t.type,this.label=t.label,this.unlocked=t.unlocked!==!1,this.discovered=t.discovered!==!1,this.pos=new U(t.x,3,t.z),this.vel=new U,this.yaw=t.yaw||0,this.speed=0,this.steerAngle=0,this.verticalVel=0,this.grounded=!0,this.airTime=0,this.ranges=t.ranges||[3.8,6.8,10.2,14],this.rangeIndex=t.defaultRange??2,this.accel=t.accel||13,this.turnRate=t.turnRate||1.75,this.weight=t.weight||1.2,this.radius=t.radius||2.1,this.wheelBase=t.wheelBase||2.6,this.lightsOn=!1,this.brakeSet=!1,this.toolName=t.toolName||"none",this.bladeOffset=0,this.autoLevel=!1,this.autoLevelHeight=2.4,this.floatMode=!1,this.dozerLoad=0,this.boomLift=.25,this.bucketTilt=0,this.turretYaw=0,this.stickAngle=0,this.bucketCurl=0,this.digPhase=0,this.bedTilt=0,this.loadTonnes=0,this.maxLoadTonnes=t.maxLoadTonnes||0,this.loadMaterial=lt.SAND,this.compactorOwned=!1,this.compactorActive=!1,this.compactorRoller=null,this.jumpStartedSide=0,this.jumpStartX=0,this.jumpStartZ=0,this.crossedRiverAirborne=!1,this.boostEnergy=1,this.baseMaxLoadTonnes=t.maxLoadTonnes||0,this.speedMultiplier=1,this.root=new Kt,this.tiltGroup=new Kt,this.root.add(this.tiltGroup),this.wheels=[],this.frontWheelPivots=[],this.tracks=[],this.headlights=null,this.beacon=null,this.loadMesh=null,this.bladeGroup=null,this.boomGroup=null,this.stickGroup=null,this.bucketGroup=null,this.bedGroup=null,this.turretGroup=null,this._buildMesh(),this.root.position.copy(this.pos),this.root.rotation.y=this.yaw,e.add(this.root),this.spawnPos=new U(t.x,3,t.z),this.spawnYaw=t.yaw||0}_buildMesh(){const t=this.tiltGroup;this.type==="dozer"?this._buildDozer(t):this.type==="loader"?this._buildLoader(t):this.type==="hauler"?this._buildHauler(t):this.type==="excavator"?this._buildExcavator(t):this.type==="pickup"?this._buildPickup(t):this.type==="dirtbike"?this._buildDirtBike(t):this.type==="onfoot"&&this._buildOperator(t)}_buildDozer(t){for(const g of[-1,1]){const _=Ro(.75,.95,3.8);_.group.position.set(g*1.15,.48,0),_.side=g,t.add(_.group),this.tracks.push(_);const m=dt(.82,.32,3.2,dn);m.position.set(g*1.15,.5,0),t.add(m)}const e=dt(1.55,1.35,2.2,_e);e.position.set(0,1.32,.65),t.add(e);const n=dt(1.32,1.1,.14,xe);n.position.set(0,1.32,1.76),t.add(n);const i=tn(.09,.11,1.1,7,xe);i.position.set(-.52,2.3,1.15),t.add(i);const r=dt(1.75,.85,1.55,_e);r.position.set(0,1.35,-.85),t.add(r);const o=dt(1.62,.95,1.42,Ai);o.position.set(0,2.2,-.85),t.add(o);const a=dt(1.82,.18,1.65,_e);a.position.set(0,2.74,-.85),t.add(a),this.beacon=fs(t,.55,2.95,-.85),this.headlights=ni(t,1.7,1.76,.58),this.compactorRoller=Co(2.75,-2.55),t.add(this.compactorRoller.group),this.bladeGroup=new Kt,this.bladeGroup.position.set(0,.55,1.9);const l=dt(.24,.24,2.1,dn);l.position.set(-1.35,0,-.75),this.bladeGroup.add(l);const c=dt(.24,.24,2.1,dn);c.position.set(1.35,0,-.75),this.bladeGroup.add(c);const u=dt(3.6,1.15,.34,_e);u.position.set(0,.3,.55),u.rotation.x=.18,this.bladeGroup.add(u);const f=dt(3.66,.24,.38,xe);f.position.set(0,-.22,.62),this.bladeGroup.add(f);const d=new sn(.95,1),p=ge(11889210);this.bladeDirtWave=new Dt(d,p),this.bladeDirtWave.scale.set(1.7,.01,.7),this.bladeDirtWave.position.set(0,.05,1.15),this.bladeDirtWave.visible=!1,this.bladeGroup.add(this.bladeDirtWave),t.add(this.bladeGroup)}_buildLoader(t){const e=[[-1.3,.85,1.35,!0],[1.3,.85,1.35,!0],[-1.3,.85,-1.45,!1],[1.3,.85,-1.45,!1]];for(const[g,_,m,h]of e){const v=Ri(.85,.62,dn);if(h){const y=new Kt;y.position.set(g,_,m),y.add(v),t.add(y),this.frontWheelPivots.push(y)}else v.position.set(g,_,m),t.add(v);this.wheels.push(v)}const n=dt(1.85,1.35,2.6,_e);n.position.set(0,1.48,-1.15),t.add(n);const i=dt(2,.55,.6,dn);i.position.set(0,1.05,-2.55),t.add(i);const r=tn(.08,.09,.9,7,xe);r.position.set(-.55,2.4,-1.6),t.add(r);const o=dt(1.45,.85,1.75,xe);o.position.set(0,1.15,.9),t.add(o);const a=dt(1.48,1.05,1.35,Ai);a.position.set(0,2.6,.05),t.add(a);const l=dt(1.62,.16,1.5,_e);l.position.set(0,3.18,.05),t.add(l),this.beacon=fs(t,0,3.38,.05),this.headlights=ni(t,1.6,1.7,.6),this.compactorRoller=Co(2.5,-3.1),t.add(this.compactorRoller.group),this.boomGroup=new Kt,this.boomGroup.position.set(0,1.65,1.15);for(const g of[-.72,.72]){const _=dt(.22,.26,2.35,xe);_.position.set(g,-.25,1.1),_.rotation.x=.25,this.boomGroup.add(_)}this.bucketGroup=new Kt,this.bucketGroup.position.set(0,-.58,2.25);const c=dt(2.85,1.1,.22,Dn);c.position.set(0,.35,0),this.bucketGroup.add(c);const u=dt(2.85,.18,1.25,Dn);u.position.set(0,-.15,.56),this.bucketGroup.add(u);const f=dt(.16,.95,1.15,xe);f.position.set(-1.38,.3,.5),this.bucketGroup.add(f);const d=dt(.16,.95,1.15,xe);d.position.set(1.38,.3,.5),this.bucketGroup.add(d);const p=new sn(.72,1);this.loadMesh=new Dt(p,ge(15123061)),this.loadMesh.scale.set(1.75,.75,.85),this.loadMesh.position.set(0,.35,.55),this.loadMesh.visible=!1,this.bucketGroup.add(this.loadMesh),this.boomGroup.add(this.bucketGroup),t.add(this.boomGroup)}_buildHauler(t){const e=[[-1.35,.82,2.2,!0],[1.35,.82,2.2,!0],[-1.35,.82,-.55,!1],[1.35,.82,-.55,!1],[-1.35,.82,-2.35,!1],[1.35,.82,-2.35,!1]];for(const[m,h,v,y]of e){const x=Ri(.82,.56,Dn);if(y){const M=new Kt;M.position.set(m,h,v),M.add(x),t.add(M),this.frontWheelPivots.push(M)}else x.position.set(m,h,v),t.add(x);this.wheels.push(x)}const n=dt(1.5,.55,6.1,xe);n.position.set(0,.95,-.15),t.add(n);const i=dt(1.8,1.1,1.45,_e);i.position.set(0,1.65,2.75),t.add(i);const r=dt(1.55,.85,.12,xe);r.position.set(0,1.65,3.48),t.add(r);const o=dt(1.85,.75,1.4,_e);o.position.set(0,1.7,1.45),t.add(o);const a=dt(1.72,.92,1.25,Ai);a.position.set(0,2.5,1.45),t.add(a);const l=dt(1.9,.16,1.42,_e);l.position.set(0,3.02,1.45),t.add(l),this.beacon=fs(t,.6,3.22,1.45),this.headlights=ni(t,1.45,3.48,.65),this.bedGroup=new Kt,this.bedGroup.position.set(0,1.28,-2.9);const c=dt(2.75,.25,4.15,dn);c.position.set(0,.12,1.85),this.bedGroup.add(c);const u=dt(.22,1.25,4.2,_e);u.position.set(-1.32,.78,1.85),this.bedGroup.add(u);const f=dt(.22,1.25,4.2,_e);f.position.set(1.32,.78,1.85),this.bedGroup.add(f);const d=dt(2.8,1.42,.25,_e);d.position.set(0,.88,3.85),this.bedGroup.add(d);const p=dt(2.7,.75,.18,dn);p.position.set(0,.55,-.18),this.bedGroup.add(p);const g=new Be(2.35,.95,3.65,6,3,8),_=g.attributes.position;for(let m=0;m<_.count;m++){const h=_.getX(m),v=_.getY(m),y=_.getZ(m);if(v>0){const x=1-Math.pow(Math.abs(h)/1.18,2),M=1-Math.pow(Math.abs(y)/1.83,2),A=Math.max(.15,x*M)*.55,C=Math.sin(h*5.2+y*3.7)*.12+Math.cos(y*4.5-h*3.1)*.1;_.setY(m,.25+A+C)}else _.setY(m,-.2)}g.computeVertexNormals(),this.loadMesh=new Dt(g,ge(15123061)),this.loadMesh.position.set(0,.55,1.85),this.loadMesh.visible=!1,Ee(this.loadMesh,{edgeThreshold:22}),this.bedGroup.add(this.loadMesh),t.add(this.bedGroup)}_buildExcavator(t){for(const m of[-1,1]){const h=Ro(.72,.85,3.7);h.group.position.set(m*1.15,.44,0),h.side=m,t.add(h.group),this.tracks.push(h)}const e=dt(1.8,.42,2.2,Dn);e.position.set(0,.85,0),t.add(e),this.turretGroup=new Kt,this.turretGroup.position.set(0,1.06,0);const n=dt(2.2,1.15,2.7,xe);n.position.set(0,.58,-.45),this.turretGroup.add(n);const i=dt(2.26,.55,2.1,_e);i.position.set(0,.42,-.35),this.turretGroup.add(i);const r=dt(1.05,1.45,1.45,_e);r.position.set(-.68,.92,.42),this.turretGroup.add(r);const o=dt(.95,.92,1.32,Ai);o.position.set(-.68,1.1,.5),this.turretGroup.add(o),this.beacon=fs(this.turretGroup,-.68,1.78,.35),this.headlights=ni(this.turretGroup,.85,1.2,.45),this.boomGroup=new Kt,this.boomGroup.position.set(.38,.95,.72);const a=dt(.42,.5,3.15,_e);a.position.set(0,.85,1.32),a.rotation.x=-.56,this.boomGroup.add(a);const l=tn(.09,.09,1.65,6,13751771);l.position.set(0,.35,.95),l.rotation.x=.85,this.boomGroup.add(l),this.stickGroup=new Kt,this.stickGroup.position.set(0,1.68,2.62);const c=dt(.32,2.45,.36,Dn);c.position.set(0,-1.05,.48),c.rotation.x=-.38,this.stickGroup.add(c);const u=tn(.075,.075,1.3,6,13751771);u.position.set(0,.3,-.55),u.rotation.x=1.2,this.stickGroup.add(u),this.bucketGroup=new Kt,this.bucketGroup.position.set(0,-2.08,.95);const f=dt(1.48,.82,.22,xe);f.position.set(0,-.35,.25),this.bucketGroup.add(f);const d=dt(1.48,.2,.95,xe);d.position.set(0,-.72,-.15),this.bucketGroup.add(d);const p=dt(.16,.78,.9,Dn);p.position.set(-.68,-.38,-.12),this.bucketGroup.add(p);const g=dt(.16,.78,.9,Dn);g.position.set(.68,-.38,-.12),this.bucketGroup.add(g);for(const m of[-.46,0,.46]){const h=dt(.14,.14,.34,15067115);h.position.set(m,-.74,-.72),this.bucketGroup.add(h)}const _=new sn(.56,1);this.loadMesh=new Dt(_,ge(15123061)),this.loadMesh.scale.set(1.15,.7,.85),this.loadMesh.position.set(0,-.32,-.18),this.loadMesh.visible=!1,this.bucketGroup.add(this.loadMesh),this.stickGroup.add(this.bucketGroup),this.boomGroup.add(this.stickGroup),this.turretGroup.add(this.boomGroup),t.add(this.turretGroup)}_buildPickup(t){const e=[[-1.02,.48,1.45,!0],[1.02,.48,1.45,!0],[-1.02,.48,-1.4,!1],[1.02,.48,-1.4,!1]];for(const[l,c,u,f]of e){const d=Ri(.48,.34,13949664);if(f){const p=new Kt;p.position.set(l,c,u),p.add(d),t.add(p),this.frontWheelPivots.push(p)}else d.position.set(l,c,u),t.add(d);this.wheels.push(d)}const n=dt(1.92,.72,4.4,Ao);n.position.set(0,.96,.05),t.add(n);const i=dt(1.66,.2,1.85,xe);i.position.set(0,1.26,-1.12),t.add(i);const r=dt(1.78,.78,1.55,Ao);r.position.set(0,1.66,.32),t.add(r);const o=dt(1.68,.62,1.38,Ai);o.position.set(0,1.68,.38),t.add(o);const a=dt(1.98,.28,.24,xe);a.position.set(0,.7,2.28),t.add(a),this.headlights=ni(t,1.05,2.25,.68)}_buildDirtBike(t){const e=new Kt;e.position.set(0,.42,.82);const n=Ri(.42,.16,13949664);e.add(n),this.wheels.push(n);const i=dt(.14,.92,.12,13949664);i.position.set(0,.48,-.14),i.rotation.x=-.26,e.add(i);const r=dt(.94,.08,.08,xe);r.position.set(0,.92,-.24),e.add(r),t.add(e),this.frontWheelPivots.push(e);const o=Ri(.42,.18,13949664);o.position.set(0,.42,-.82),t.add(o),this.wheels.push(o);const a=dt(.32,.55,1.5,xe);a.position.set(0,.72,0),t.add(a);const l=dt(.42,.34,1.2,_e);l.position.set(0,1,.12),t.add(l);const c=dt(.46,.68,.32,2845872);c.position.set(0,1.55,-.1),c.rotation.x=.24,t.add(c);const u=dt(.34,.34,.36,15922423);u.position.set(0,2.04,.05),t.add(u),this.headlights=ni(t,1.15,.75,0)}_buildOperator(t){const e=dt(.44,.85,.28,2769765);e.position.set(0,.44,0),t.add(e);const n=dt(.56,.76,.34,14239775);n.position.set(0,1.24,0),t.add(n);const i=dt(.34,.34,.34,15911328);i.position.set(0,1.82,0),t.add(i);const r=dt(.42,.18,.44,_e);r.position.set(0,2.02,.02),t.add(r)}getCabCameraPose(){return this.type==="dozer"?{node:this.tiltGroup,eye:new U(0,2.48,-.02),look:new U(0,1.75,11)}:this.type==="loader"?{node:this.tiltGroup,eye:new U(0,2.86,.82),look:new U(0,1.85,11.5)}:this.type==="hauler"?{node:this.tiltGroup,eye:new U(0,2.74,2.18),look:new U(0,2,14)}:this.type==="excavator"?{node:this.turretGroup||this.tiltGroup,eye:new U(-.62,1.48,1.24),look:new U(.25,.85,10)}:this.type==="pickup"?{node:this.tiltGroup,eye:new U(0,1.82,1.15),look:new U(0,1.45,14)}:this.type==="dirtbike"?{node:this.tiltGroup,eye:new U(0,2.12,.35),look:new U(0,1.65,12)}:{node:this.tiltGroup,eye:new U(0,1.92,.25),look:new U(0,1.78,10)}}getMaxSpeed(){return(this.ranges[this.rangeIndex]||10)*this.speedMultiplier}applyUpgrades(t){this.speedMultiplier=t!=null&&t.engine_upgrade?1.3:1,this.compactorOwned=!!(t!=null&&t.road_compactor),this.compactorOwned||(this.compactorActive=!1),this.compactorRoller&&(this.compactorRoller.group.visible=this.compactorOwned&&this.compactorActive),this.type==="hauler"?this.maxLoadTonnes=t!=null&&t.mega_bed?30:this.baseMaxLoadTonnes:this.type==="loader"?this.maxLoadTonnes=t!=null&&t.mega_bed?8:this.baseMaxLoadTonnes:this.type==="excavator"&&(this.maxLoadTonnes=t!=null&&t.mega_bed?11:this.baseMaxLoadTonnes),this._syncLoadVisual()}toggleCompactor(){return!this.compactorOwned||!this.compactorRoller?!1:(this.compactorActive=!this.compactorActive,this.compactorRoller.group.visible=this.compactorActive,this.compactorActive)}setRange(t){this.rangeIndex=Math.max(0,Math.min(this.ranges.length-1,t))}toggleLights(){this.lightsOn=!this.lightsOn,this.headlights&&(this.headlights.spot.intensity=this.lightsOn?8:0)}toggleBrake(){this.brakeSet=!this.brakeSet}getForward(t=new U){return t.set(Math.sin(this.yaw),0,Math.cos(this.yaw))}getAttachmentWorldPos(){const t=this.getForward();if(this.type==="dozer")return new U(this.pos.x+t.x*2.55,this.pos.y,this.pos.z+t.z*2.55);if(this.type==="loader")return new U(this.pos.x+t.x*3.4,this.pos.y,this.pos.z+t.z*3.4);if(this.type==="excavator"){const e=this.yaw+this.turretYaw;return new U(this.pos.x+Math.sin(e)*4.7,this.pos.y,this.pos.z+Math.cos(e)*4.7)}return this.type==="hauler"?new U(this.pos.x-t.x*3.5,this.pos.y,this.pos.z-t.z*3.5):this.pos.clone()}addCargo(t,e){if(this.maxLoadTonnes<=0)return 0;const n=this.maxLoadTonnes-this.loadTonnes,i=Math.min(n,t);return i>.01&&(this.loadTonnes+=i,this.loadMaterial=e,this._syncLoadVisual()),i}_syncLoadVisual(){if(!this.loadMesh)return;const t=this.maxLoadTonnes>0?this.loadTonnes/this.maxLoadTonnes:0;if(t<.03){this.loadMesh.visible=!1;return}this.loadMesh.visible=!0;const e=ue[this.loadMaterial]||ue[lt.SAND];this.loadMesh.material.color.setRGB(e.color[0],e.color[1],e.color[2]),this.type==="hauler"?(this.loadMesh.scale.set(1,.35+t*.85,1),this.loadMesh.position.y=.42+t*.36):this.type==="loader"?this.loadMesh.scale.set(1.6,.25+t*.65,.8):this.type==="excavator"&&this.loadMesh.scale.set(1.1,.25+t*.6,.85)}resetPosition(t){this.pos.copy(this.spawnPos),this.pos.y=t.getHeight(this.pos.x,this.pos.z),this.yaw=this.spawnYaw,this.speed=0,this.vel.set(0,0,0),this.verticalVel=0,this.grounded=!0,this.root.position.copy(this.pos),this.root.rotation.y=this.yaw}update(t,e,n,i,r,o,a,l,c="sunny"){var W,rt,mt,St,Pt,Vt;const u=this.getForward();let f=0,d=0,p=0,g=!1;n&&(e.forward&&(f+=1),e.backward&&(f-=1),e.left&&(d+=1),e.right&&(d-=1),Math.abs(e.joyThrottle||0)>.04&&(f=e.joyThrottle),Math.abs(e.joySteer||0)>.04&&(d=e.joySteer),e.boost&&f>.1&&this.boostEnergy>.05&&this.type!=="onfoot"?(g=!0,this.boostEnergy=Math.max(0,this.boostEnergy-t*.42)):this.boostEnergy=Math.min(1,this.boostEnergy+t*.24));const _=this.type==="dirtbike"?.52:.42,m=n?d*_:0;this.steerAngle+=(m-this.steerAngle)*Math.min(1,t*11);for(const G of this.frontWheelPivots)G.rotation.y=this.steerAngle;const h=i.getMaterialAt(this.pos.x,this.pos.z),v=ue[h]||ue[lt.DIRT],y=i.isInWater(this.pos.x,this.pos.z);let x=v.grip;c==="rain"&&(h===lt.MUD||h===lt.DIRT)&&(x*=.84),(this.type==="dozer"||this.type==="excavator")&&(x=Math.max(.84,x)),y&&(x*=this.type==="dozer"?.84:.65);const M=g?this.type==="pickup"||this.type==="dirtbike"?1.48:1.25:1,A=this.type==="dozer"?1-this.dozerLoad*.28:1,C=this.getMaxSpeed()*x*M*A;if(this.brakeSet||!n)this.speed*=Math.exp(-7*t),Math.abs(this.speed)<.05&&(this.speed=0);else if(this.type==="onfoot"){const G=f*9;this.speed+=(G-this.speed)*Math.min(1,t*12),this.yaw+=d*2.8*t}else{const G=i.getNormal(this.pos.x,this.pos.z),Z=G.x*u.x+G.z*u.z,at=(1+(3-this.rangeIndex)*.38)*this.speedMultiplier*(g?1.45:1);if(Math.abs(f)>.01){const it=f>0?C*f:C*.58*f;this.speed+=(it-this.speed)*Math.min(1,t*(this.accel/Math.max(3,C))*at)}else this.speed*=Math.exp(-3.4*t);if(this.grounded&&(this.speed+=Z*6.2*t),this.type==="dozer"||this.type==="excavator")this.yaw+=d*this.turnRate*t;else{const it=Math.min(1,Math.abs(this.speed)/2.2),xt=this.speed>=-.1?1:-1;this.yaw+=d*this.turnRate*it*xt*t}}if(this.tracks.length>0)for(const G of this.tracks){const Z=this.speed-G.side*d*(n?2.4:0);if(Math.abs(Z)>.05){G.tex.offset.y-=Z*t*.65,G.phase=(G.phase+Z*t*.65)%1,G.phase<0&&(G.phase+=1);for(const at of G.cleats){const it=(at.idx/at.total+G.phase)%1;at.mesh.position.z=(it-.5)*at.length}}}g&&Math.random()<.7&&r.spawnSpark(this.pos.x-u.x*2,this.pos.y+.85,this.pos.z-u.z*2,Math.random()<.5?16739072:16765488,3.2);const D=this.pos.x,T=this.pos.z,S=132;this.pos.x=Math.max(-S,Math.min(S,this.pos.x+Math.sin(this.yaw)*this.speed*t)),this.pos.z=Math.max(-S,Math.min(S,this.pos.z+Math.cos(this.yaw)*this.speed*t)),n&&this.pos.x>Mn(this.pos.z)+li(this.pos.z)+4&&((W=l.onCrossedEastBank)==null||W.call(l));const L=i.getHeight(this.pos.x,this.pos.z);if(this.grounded){const G=i.getHeight(D,T),Z=(L-G)/Math.max(.008,t);if((this.type==="pickup"||this.type==="dirtbike")&&this.speed>11&&this.verticalVel>2.8&&Z<this.verticalVel-2){this.grounded=!1,this.airTime=0,this.jumpStartX=this.pos.x,this.jumpStartZ=this.pos.z;const at=Mn(this.pos.z);this.jumpStartedSide=Math.sign(this.pos.x-at)||1,this.crossedRiverAirborne=!1,this.verticalVel=Math.max(this.verticalVel*1.18,8.2)}else this.pos.y=L,this.verticalVel=Math.max(0,Math.min(14,Z))}else{this.airTime+=t,this.verticalVel-=18*t,this.pos.y+=this.verticalVel*t;const G=Mn(this.pos.z),Z=li(this.pos.z);if(Math.abs(this.pos.x-G)<Z*.95&&this.pos.y>qe+.6&&(this.crossedRiverAirborne=!0),this.pos.y<=L){this.pos.y=L,this.grounded=!0,this.verticalVel=0;const at=Math.hypot(this.pos.x-this.jumpStartX,this.pos.z-this.jumpStartZ);if(at>=10&&this.airTime>.55&&((rt=l.onBigJump)==null||rt.call(l,at,this.airTime)),this.type==="pickup"&&this.crossedRiverAirborne){const it=Math.sign(this.pos.x-Mn(this.pos.z));it!==0&&it!==this.jumpStartedSide&&!i.isInWater(this.pos.x,this.pos.z)&&((mt=l.onRiverJump)==null||mt.call(l,at))}this.crossedRiverAirborne=!1}}if(n&&(this.type==="pickup"||this.type==="dirtbike"))for(const G of i.stuntRingMeshes){if(G.collected)continue;Math.hypot(this.pos.x-G.x,this.pos.y+1-G.y,this.pos.z-G.z)<5.2&&((St=l.onStuntRingHit)==null||St.call(l,G))}if(this.compactorOwned&&this.compactorActive&&this.compactorRoller&&this.grounded&&Math.abs(this.speed)>.35){this.compactorRoller.drum.rotation.x+=this.speed*t/.56;const G=this.pos.x-u.x*2.6,Z=this.pos.z-u.z*2.6,at=i.compactRoad(G,Z,2.75);at>0&&((Pt=l.onRoadCompacted)==null||Pt.call(l,at)),p=Math.max(p,.35),Math.random()<.35&&r.spawnClod(G,i.getHeight(G,Z)+.25,Z,(Math.random()-.5)*1.4,.8,(Math.random()-.5)*1.4,lt.COMPACTED,.65,.45)}if(Math.abs(this.speed)>.35&&this.grounded&&this.type!=="onfoot"){for(const G of this.wheels)G.rotation.x+=this.speed*t/.6;if(Math.random()<.45&&!(this.compactorOwned&&this.compactorActive)&&i.stampRut(this.pos.x,this.pos.z,this.weight*.65),y&&Math.random()<.35&&(r.spawnSplash(this.pos.x,Math.max(qe,i.getHeight(this.pos.x,this.pos.z))+.15,this.pos.z),Math.random()<.12&&o.playSplash()),this.type==="dozer"||this.type==="loader"||this.type==="hauler"||this.type==="excavator"){const G=this.type==="dozer"&&this.dozerLoad>.18,Z=G?.52:.14;if(Math.random()<Z){const at=this.pos.x+u.x*(this.type==="dozer"?1.1:-1),it=this.pos.z+u.z*(this.type==="dozer"?1.1:-1);r.spawnExhaust(at,this.pos.y+2.9,it,G)}}}for(const G of i.trees){if(G.felled)continue;const Z=Math.hypot(this.pos.x-G.x,this.pos.z-G.z),at=this.radius+G.radius;if(Z<at)if(this.type==="dozer"||this.type==="loader"&&Math.abs(this.speed)>3.5)i.fellTree(G,u.x,u.z)&&(o.playTreeCrack(),this.speed*=.72,(Vt=l.onTreeFelled)==null||Vt.call(l,G));else{const it=(this.pos.x-G.x)/(Z||1),xt=(this.pos.z-G.z)/(Z||1);this.pos.x=G.x+it*at,this.pos.z=G.z+xt*at,this.speed*=.35}}if(i.boulder&&this.type!=="onfoot"){const G=i.boulder,Z=this.type==="dozer"?this.getAttachmentWorldPos():this.pos,at=this.type==="dozer"?2.15:this.radius,it=G.pos.x-Z.x,xt=G.pos.z-Z.z,Et=Math.hypot(it,xt),It=at+G.radius;if(Et<It&&Et>.01){const Qt=it/Et,Ot=xt/Et,se=It-Et;if(this.type==="dozer"){const B=this.rangeIndex<=1?1.55:.95;G.pos.x+=Qt*se*.88,G.pos.z+=Ot*se*.88;const be=Math.max(2,Math.abs(this.speed)*1.15)*B;G.vel.x+=Qt*be*t*11,G.vel.z+=Ot*be*t*11,this.speed*=.92,this.dozerLoad=Math.min(1,this.dozerLoad+t*2.2),p=Math.max(p,.7)}else this.pos.x-=Qt*se,this.pos.z-=Ot*se,this.speed*=.3}}for(const G of a){if(G===this||!G.unlocked||G.type==="onfoot"||this.type==="onfoot")continue;const Z=this.pos.x-G.pos.x,at=this.pos.z-G.pos.z,it=Math.hypot(Z,at),xt=(this.radius+G.radius)*.85;if(it<xt&&it>.01){const Et=(xt-it)*.5;this.pos.x+=Z/it*Et,this.pos.z+=at/it*Et}}this.type==="dozer"?p=Math.max(p,this._updateDozer(t,e,n,i,r,o,l)):this.type==="loader"?p=Math.max(p,this._updateLoader(t,e,n,i,r,o,a,l)):this.type==="hauler"?p=Math.max(p,this._updateHauler(t,e,n,i,r,o,l)):this.type==="excavator"&&(p=Math.max(p,this._updateExcavator(t,e,n,i,r,o,a,l))),this.root.position.copy(this.pos),this.root.rotation.y=this.yaw;const N=i.getNormal(this.pos.x,this.pos.z),F=Math.cos(this.yaw),Y=-Math.sin(this.yaw),P=Math.asin(Math.max(-.55,Math.min(.55,-(N.x*u.x+N.z*u.z))));let $=Math.asin(Math.max(-.55,Math.min(.55,N.x*F+N.z*Y)));this.type==="dirtbike"&&($+=d*Math.min(.45,Math.abs(this.speed)*.03));const st=Math.min(1,t*10);this.tiltGroup.rotation.x+=(P-this.tiltGroup.rotation.x)*st,this.tiltGroup.rotation.z+=($-this.tiltGroup.rotation.z)*st,this.beacon&&n&&(this.beacon.rotation.y+=t*6),n&&o.updateEngine(Math.abs(this.speed),Math.abs(f),this.type,p)}_updateDozer(t,e,n,i,r,o,a){var g;let l=0;n&&(e.toolDown&&(this.autoLevel=!1,this.floatMode=!1,this.bladeOffset=Math.max(-.55,this.bladeOffset-1.15*t)),e.toolUp&&(this.autoLevel=!1,this.floatMode=!1,this.bladeOffset=Math.min(1.2,this.bladeOffset+1.15*t)));const c=this.getForward(),u=this.pos.x+c.x*2.55,f=this.pos.z+c.z*2.55,d=i.getHeight(u,f);let p;if(this.autoLevel?(p=this.autoLevelHeight,this.bladeOffset=Math.max(-.5,Math.min(1.1,p-this.pos.y))):this.floatMode?(p=d-.08,this.bladeOffset=Math.max(-.35,Math.min(.8,p-this.pos.y))):p=this.pos.y+this.bladeOffset,this.bladeGroup&&(this.bladeGroup.position.y=.55+this.bladeOffset*.85),this.speed>.35&&p<d+.08){const _=Math.min(1.6,this.speed*.25),m=i.pushDirt(u,f,c.x,c.z,2,p,_);if(m.movedVolume>.01){if((g=a==null?void 0:a.onDirtMoved)==null||g.call(a,m.movedVolume),l=Math.min(1,m.movedVolume*1.8),this.dozerLoad=Math.min(1,this.dozerLoad+m.movedVolume*2),this.bladeDirtWave){this.bladeDirtWave.visible=!0;const h=ue[m.material]||ue[lt.DIRT];this.bladeDirtWave.material.color.setRGB(h.color[0],h.color[1],h.color[2]);const v=Math.min(.95,.25+m.movedVolume*1.3);this.bladeDirtWave.scale.set(1.75,v,.72)}if(Math.random()<.7){const h=(Math.random()-.5)*3.1;r.spawnClod(u-c.z*h+c.x*.6,d+.35,f+c.x*h+c.z*.6,c.x*(this.speed*.6+1.2)+(Math.random()-.5)*2,1.6+Math.random()*1.6,c.z*(this.speed*.6+1.2)+(Math.random()-.5)*2,m.material,1.15)}}else this.dozerLoad*=Math.exp(-4*t),this.bladeDirtWave&&(this.bladeDirtWave.visible=!1)}else this.dozerLoad*=Math.exp(-4*t),this.bladeDirtWave&&(this.bladeDirtWave.visible=!1);return l}_updateLoader(t,e,n,i,r,o,a,l){var u,f,d;let c=0;if(n)if(e.toolUp&&(this.boomLift=Math.min(1,this.boomLift+.9*t)),e.toolDown&&(this.boomLift=Math.max(0,this.boomLift-.9*t)),e.actionPrimary){if(this.bucketTilt=Math.max(-.8,this.bucketTilt-2.6*t),this.boomLift=Math.max(0,this.boomLift-.6*t),this.boomLift<.38&&this.loadTonnes<this.maxLoadTonnes){const p=this.getAttachmentWorldPos(),g=i.scoopDirt(p.x,p.z,2.2,.95*t*8);if(g.volume>.002){const _=g.volume*3.8,m=this.addCargo(_,g.material);m>0&&((u=l.onMaterialLoaded)==null||u.call(l,m,g.material,p)),c=.85,Math.random()<.65&&r.spawnClod(p.x+(Math.random()-.5)*1.6,i.getHeight(p.x,p.z)+.5,p.z+(Math.random()-.5)*1.6,(Math.random()-.5)*2,2.4,(Math.random()-.5)*2,g.material)}}}else if(e.actionSecondary){if(this.bucketTilt=Math.min(1,this.bucketTilt+2.8*t),this.loadTonnes>.05){const p=Math.min(this.loadTonnes,5.2*t),g=this.getAttachmentWorldPos();this.loadTonnes-=p,this._syncLoadVisual(),c=.65;const _=a.find(m=>m.type==="hauler");_&&Math.hypot(g.x-_.pos.x,g.z-_.pos.z)<6.5?_.addCargo(p,this.loadMaterial):Math.hypot(g.x-I.sandBay.x,g.z-I.sandBay.z)<I.sandBay.radius?(f=l.onMaterialDelivered)==null||f.call(l,p,this.loadMaterial,g):(i.dumpDirt(g.x,g.z,2.6,p*.25,this.loadMaterial),this.loadMaterial===lt.GRAVEL&&Math.hypot(g.x-I.ford.x,g.z-I.ford.z)<22&&((d=l.onGravelDumpedAtFord)==null||d.call(l,p))),Math.random()<.75&&r.spawnClod(g.x+(Math.random()-.5)*1.1,this.pos.y+1+this.boomLift*2.2,g.z+(Math.random()-.5)*1.1,(Math.random()-.5)*1.5,-.5,(Math.random()-.5)*1.5,this.loadMaterial,1.05)}}else this.bucketTilt*=Math.exp(-4*t);return this.boomGroup&&(this.boomGroup.rotation.x=.24-this.boomLift*1.05),this.bucketGroup&&(this.bucketGroup.rotation.x=this.bucketTilt*.85+this.boomLift*.45),c}_updateHauler(t,e,n,i,r,o,a){var c,u,f,d;let l=0;if(i.conveyorBuilt&&this.loadTonnes<this.maxLoadTonnes-.05&&Math.abs(this.speed)<2.4&&Math.hypot(this.pos.x-I.sandConveyor.x,this.pos.z-I.sandConveyor.z)<I.sandConveyor.radius){const g=this.addCargo(11.5*t,lt.SAND);g>0&&((c=a.onMaterialLoaded)==null||c.call(a,g,lt.SAND,this.pos),l=Math.max(l,.55),Math.random()<.85&&r.spawnClod(I.sandConveyor.x+(Math.random()-.5)*.9,this.pos.y+3.6,I.sandConveyor.z+(Math.random()-.5)*.9,(Math.random()-.5)*.7,-3.2,(Math.random()-.5)*.7,lt.SAND,1.15))}if(n){if(e.actionPrimary?this.bedTilt=Math.min(1,this.bedTilt+1.1*t):this.bedTilt=Math.max(0,this.bedTilt-1.3*t),e.quickLoad&&this.loadTonnes<this.maxLoadTonnes&&Math.abs(this.speed)<1.5){const p=i.getMaterialAt(this.pos.x,this.pos.z);if(p===lt.SAND||p===lt.GRAVEL||p===lt.AZURITE||p===lt.DIRT){const g=i.scoopDirt(this.pos.x,this.pos.z,3.2,.8*t*6),_=this.addCargo(Math.max(g.volume*3.2,5.5*t),p);_>0&&((u=a.onMaterialLoaded)==null||u.call(a,_,p,this.pos)),l=.7,Math.random()<.65&&r.spawnClod(this.pos.x+(Math.random()-.5)*1.8,this.pos.y+3.2,this.pos.z+(Math.random()-.5)*2.2,0,-2.5,0,p,1.1)}}}else this.bedTilt=Math.max(0,this.bedTilt-1.2*t);if(this.bedGroup&&(this.bedGroup.rotation.x=-this.bedTilt*.88),this.bedTilt>.35&&this.loadTonnes>.05){const p=Math.min(this.loadTonnes,7.5*t);this.loadTonnes-=p,this._syncLoadVisual(),l=.8;const g=this.getAttachmentWorldPos();Math.hypot(g.x-I.sandBay.x,g.z-I.sandBay.z)<I.sandBay.radius+1.5||Math.hypot(this.pos.x-I.sandBay.x,this.pos.z-I.sandBay.z)<I.sandBay.radius+1.2?(f=a.onMaterialDelivered)==null||f.call(a,p,this.loadMaterial,g):(i.dumpDirt(g.x,g.z,3,p*.22,this.loadMaterial),this.loadMaterial===lt.GRAVEL&&Math.hypot(g.x-I.ford.x,g.z-I.ford.z)<24&&((d=a.onGravelDumpedAtFord)==null||d.call(a,p))),Math.random()<.85&&r.spawnClod(g.x+(Math.random()-.5)*1.6,this.pos.y+1.5,g.z+(Math.random()-.5)*1.6,(Math.random()-.5)*2.2,.6,(Math.random()-.5)*2.2,this.loadMaterial,1.25)}return l}_updateExcavator(t,e,n,i,r,o,a,l){var d,p;let c=0,u=.05,f=.1;if(n)if(e.toolUp&&(this.boomLift=Math.min(1,this.boomLift+.9*t)),e.toolDown&&(this.boomLift=Math.max(0,this.boomLift-.9*t)),e.turretLeft&&(this.turretYaw+=1.65*t),e.turretRight&&(this.turretYaw-=1.65*t),e.actionPrimary&&this.loadTonnes<this.maxLoadTonnes){this.digPhase+=t*4.2;const g=Math.sin(this.digPhase);this.boomLift=Math.max(.02,this.boomLift-.55*t),u=.35+g*.28,f=.85+Math.max(0,-g)*.45;const _=this.getAttachmentWorldPos(),m=i.scoopDirt(_.x,_.z,2.5,1.35*t*8);if(m.volume>.002){const h=this.addCargo(m.volume*4.8,m.material);h>0&&((d=l.onMaterialLoaded)==null||d.call(l,h,m.material,_)),c=.9,Math.random()<.7&&r.spawnClod(_.x,i.getHeight(_.x,_.z)+.6,_.z,(Math.random()-.5)*2,2.8,(Math.random()-.5)*2,m.material,1.15)}}else if(e.actionSecondary&&this.loadTonnes>.05){u=-.35,f=-.95;const g=Math.min(this.loadTonnes,6.8*t),_=this.getAttachmentWorldPos();this.loadTonnes-=g,this._syncLoadVisual(),c=.7;const m=a.find(h=>h.type==="hauler");m&&Math.hypot(_.x-m.pos.x,_.z-m.pos.z)<7.2?m.addCargo(g,this.loadMaterial):Math.hypot(_.x-I.sandBay.x,_.z-I.sandBay.z)<I.sandBay.radius?(p=l.onMaterialDelivered)==null||p.call(l,g,this.loadMaterial,_):i.dumpDirt(_.x,_.z,2.4,g*.25,this.loadMaterial),Math.random()<.75&&r.spawnClod(_.x,this.pos.y+2.4,_.z,(Math.random()-.5)*1.5,-.5,(Math.random()-.5)*1.5,this.loadMaterial,1.15)}else this.loadTonnes>.2&&(f=.65,u=.12);return this.stickAngle+=(u-this.stickAngle)*Math.min(1,t*8),this.bucketCurl+=(f-this.bucketCurl)*Math.min(1,t*9),this.turretGroup&&(this.turretGroup.rotation.y=this.turretYaw),this.boomGroup&&(this.boomGroup.rotation.x=.3-this.boomLift*.85),this.stickGroup&&(this.stickGroup.rotation.x=this.stickAngle+this.boomLift*.28),this.bucketGroup&&(this.bucketGroup.rotation.x=this.bucketCurl),c}}function Xu(s,t){return[{id:"dozer",type:"dozer",label:"DOZER",toolName:"blade",x:I.yard.x+4,z:I.yard.z-2,yaw:Math.PI*.45,ranges:[5,9,13.5,17.5],defaultRange:2,accel:15,turnRate:1.9,weight:2.2,radius:2.2,unlocked:!0},{id:"loader",type:"loader",label:"LOADER",toolName:"bucket",x:I.yard.x-4,z:I.yard.z+8,yaw:Math.PI*.4,ranges:[5.5,10,14.5,19],defaultRange:2,accel:17,turnRate:1.95,weight:1.7,radius:2.1,maxLoadTonnes:5.5,unlocked:!0},{id:"hauler",type:"hauler",label:"HAULER",toolName:"dump bed",x:I.yard.x-10,z:I.yard.z-5,yaw:Math.PI*.48,ranges:[6,11,16,21.5],defaultRange:2,accel:14,turnRate:1.5,weight:2.4,radius:2.5,maxLoadTonnes:18,unlocked:!0},{id:"pickup",type:"pickup",label:"RED PICKUP",toolName:"4x4 turbo",x:I.hiddenTruck.x,z:I.hiddenTruck.z,yaw:-Math.PI*.55,ranges:[10,17.5,24.5,32],defaultRange:3,accel:28,turnRate:2.25,weight:.9,radius:1.8,unlocked:!0,discovered:!1},{id:"excavator",type:"excavator",label:"EXCAVATOR",toolName:"dig boom",x:I.yard.x+2,z:I.yard.z+15,yaw:Math.PI*.35,ranges:[4.5,7.5,11,14],defaultRange:1,accel:13,turnRate:1.65,weight:2.3,radius:2.2,maxLoadTonnes:8,unlocked:!1},{id:"dirtbike",type:"dirtbike",label:"DIRT BIKE",toolName:"moto turbo",x:I.yard.x-12,z:I.yard.z+6,yaw:Math.PI*.5,ranges:[11,19,27,35],defaultRange:3,accel:34,turnRate:2.9,weight:.4,radius:1.1,unlocked:!1},{id:"onfoot",type:"onfoot",label:"ON FOOT",toolName:"scout",x:I.yard.x+1,z:I.yard.z,yaw:0,ranges:[7.2],defaultRange:0,radius:.65,unlocked:!0}].map(i=>{const r=new Wu(i,s);return r.pos.y=t.getHeight(r.pos.x,r.pos.z),r.spawnPos.y=r.pos.y,r.root.position.copy(r.pos),r.root.visible=r.unlocked&&r.type!=="onfoot",r})}class qu{constructor(){this.ctx=null,this.muted=!1,this.started=!1,this.engineOsc=null,this.engineSub=null,this.engineGain=null,this.noiseBuffer=null,this.scrapeGain=null}init(){if(this.started){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.started=!0,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.32,this.master.connect(this.ctx.destination);const e=this.ctx.sampleRate,n=e*2;this.noiseBuffer=this.ctx.createBuffer(1,n,e);const i=this.noiseBuffer.getChannelData(0);for(let l=0;l<n;l++)i[l]=Math.random()*2-1;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=180,this.engineFilter=r,this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=0,this.engineOsc=this.ctx.createOscillator(),this.engineOsc.type="sawtooth",this.engineOsc.frequency.value=46,this.engineSub=this.ctx.createOscillator(),this.engineSub.type="triangle",this.engineSub.frequency.value=23,this.engineOsc.connect(r),this.engineSub.connect(r),r.connect(this.engineGain),this.engineGain.connect(this.master),this.engineOsc.start(),this.engineSub.start();const o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer,o.loop=!0;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=420,a.Q.value=1.2,this.scrapeGain=this.ctx.createGain(),this.scrapeGain.gain.value=0,o.connect(a),a.connect(this.scrapeGain),this.scrapeGain.connect(this.master),o.start()}setMuted(t){this.muted=t,this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?0:.32,this.ctx.currentTime,.04)}updateEngine(t,e,n,i=0){if(!this.started||!this.ctx||this.ctx.state!=="running")return;const r=this.ctx.currentTime;if(n==="onfoot"){this.engineGain.gain.setTargetAtTime(0,r,.08),this.scrapeGain.gain.setTargetAtTime(0,r,.08);return}const o=n==="dirtbike",a=n==="pickup",l=o?76:a?58:38,c=Math.min(1.8,e*.65+t*.065),u=l+c*(o?88:a?52:34);this.engineOsc.frequency.setTargetAtTime(u,r,.06),this.engineSub.frequency.setTargetAtTime(u*.5,r,.06),this.engineFilter.frequency.setTargetAtTime(140+c*(o?450:210),r,.08),this.engineGain.gain.setTargetAtTime(.14+Math.min(.16,c*.1),r,.06);const f=Math.min(.28,i*.3);this.scrapeGain.gain.setTargetAtTime(f,r,.05)}playHydraulic(){if(!this.started||this.muted||!this.ctx)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(240,t),e.frequency.exponentialRampToValueAtTime(340,t+.14),n.gain.setValueAtTime(.08,t),n.gain.exponentialRampToValueAtTime(.001,t+.16),e.connect(n),n.connect(this.master),e.start(t),e.stop(t+.17)}playTreeCrack(){if(!this.started||this.muted||!this.ctx||!this.noiseBuffer)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(900,t),n.frequency.exponentialRampToValueAtTime(160,t+.25);const i=this.ctx.createGain();i.gain.setValueAtTime(.35,t),i.gain.exponentialRampToValueAtTime(.001,t+.28),e.connect(n),n.connect(i),i.connect(this.master),e.start(t),e.stop(t+.3)}playCashChime(){if(!this.started||this.muted||!this.ctx)return;const t=this.ctx.currentTime;[587.33,880,1174.66].forEach((n,i)=>{const r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="triangle";const a=t+i*.075;r.frequency.setValueAtTime(n,a),o.gain.setValueAtTime(.22,a),o.gain.exponentialRampToValueAtTime(.001,a+.35),r.connect(o),o.connect(this.master),r.start(a),r.stop(a+.36)})}playSplash(){if(!this.started||this.muted||!this.ctx||!this.noiseBuffer)return;const t=this.ctx.currentTime,e=this.ctx.createBufferSource();e.buffer=this.noiseBuffer;const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(1200,t),n.frequency.exponentialRampToValueAtTime(300,t+.22);const i=this.ctx.createGain();i.gain.setValueAtTime(.22,t),i.gain.exponentialRampToValueAtTime(.001,t+.24),e.connect(n),n.connect(i),i.connect(this.master),e.start(t),e.stop(t+.25)}}class $u{constructor(t){this.handlers=t,this.activeTab="jobs",this.collapsed=!1,this.touchEnabled=!1,this.joyPointerId=null,this.fullMapOpen=!1,this._fullMapVehicleHits=[],this.floatingPopups=[],this._projVec=new U,this.elTitle=document.getElementById("title-overlay"),this.elHud=document.getElementById("hud"),this.elFleetBar=document.getElementById("fleet-bar"),this.elMcHeader=document.getElementById("mc-header"),this.elMcBody=document.getElementById("mc-body"),this.elJobsBody=document.getElementById("jc-jobs-body"),this.elShopBody=document.getElementById("jc-shop-body"),this.elProgressLabel=document.getElementById("jc-progress-label"),this.elEarned=document.getElementById("jc-earned"),this.elPrompt=document.getElementById("context-prompt"),this.elToasts=document.getElementById("toast-stack"),this.elFloatingPopups=document.getElementById("floating-popups"),this.elGbStage=document.getElementById("gb-stage"),this.elGbDist=document.getElementById("gb-dist"),this.elGbText=document.getElementById("gb-text"),this.elGbSwitch=document.getElementById("gb-switch-btn"),this.elCoachPill=document.getElementById("coach-pill"),this.elCoachText=document.getElementById("coach-text"),this.elTouchActions=document.getElementById("touch-actions"),this.elJoyZone=document.getElementById("joystick-zone"),this.elJoyKnob=document.getElementById("joystick-knob"),this.elHelpModal=document.getElementById("help-modal"),this.elFullMapModal=document.getElementById("fullmap-modal"),this.elFullMapCanvas=document.getElementById("fullmap-canvas"),this.fullMapCtx=this.elFullMapCanvas.getContext("2d"),this.minimapCanvas=document.getElementById("minimap"),this.minimapCtx=this.minimapCanvas.getContext("2d"),this.minimapFrame=0,this._bindStaticControls(),this._bindVirtualJoystick(),this._detectTouchAutoEnable(),this._initHelpContent()}setSaveAvailable(t){const e=document.getElementById("continue-btn"),n=document.getElementById("play-btn");t?(e.style.display="inline-block",n.classList.add("secondary"),n.textContent="New Site",e.textContent="Continue Save"):(e.style.display="none",n.classList.remove("secondary"),n.textContent="Play Flower Hill")}_initHelpContent(){document.getElementById("help-title").textContent="How to Play Dirt Town",document.getElementById("help-content").innerHTML=`
      <div><b>1. Follow the Waypoint:</b> Watch the <b>top-center step banner</b>, the 3D <b>floating directional arrow</b> above your machine, and the pulsing <b>golden sky beam</b>! Click any stage in the right card to track it.</div>
      <div><b>2. Bulldozer &amp; Road Compactor:</b> Hold <b>[Q]</b> to lower blade and drive forward to grade roads, dig drainage channels &amp; fell pine trees. Press <b>[J]</b> for Auto-Level, gear <b>[1-2]</b> for boulder pushing, or buy the <b>Road Compactor ($450)</b> and press <b>[K]</b> to pave high-grip dark packed roads!</div>
      <div><b>3. Hauling &amp; Auto Sand Conveyor:</b> Load the <b>Hauler</b> with the <b>Loader</b> (<b>[R]</b> scoop, <b>[T]</b> dump), hold <b>[G]</b> at a pit, OR buy the <b>Auto Sand Conveyor ($700)</b> in Shop to auto-load Haulers parked under its Sand Pit chute at 2× speed! Tip in <b>SAND BAY</b> with <b>[R]</b>.</div>
      <div><b>4. Mire Swamp Drainage (Stage 7):</b> Cut a west drainage trench from SE <b>Mire Swamp</b> through the berm toward the river. The murky bog drains dynamically, exposing a rich <b>Sunken Azurite &amp; Gold Deposit</b>!</div>
      <div><b>5. Camera Modes &amp; Tactical Map:</b> Press <b>[C]</b> to cycle <b>Chase</b>, <b>Cab</b> (1st-person operator view), and <b>Overhead</b> construction view. Press <b>[M]</b> or click the minimap to open the <b>Full Tactical Map</b> — click any unlocked vehicle icon to switch into it instantly!</div>
    `}_bindStaticControls(){document.getElementById("btn-camera").addEventListener("click",()=>{const l=this.handlers.onCycleCamera();this.updateCameraButton(l)});const t=()=>this.handlers.onToggleFullMap();document.getElementById("minimap-wrap").addEventListener("click",t),document.getElementById("btn-map").addEventListener("click",t),document.getElementById("fullmap-close").addEventListener("click",()=>this.toggleFullMap(!1)),this.elFullMapModal.addEventListener("click",l=>{l.target===this.elFullMapModal&&this.toggleFullMap(!1)}),this.elFullMapCanvas.addEventListener("click",l=>{const c=this.elFullMapCanvas.getBoundingClientRect(),u=(l.clientX-c.left)/c.width*this.elFullMapCanvas.width,f=(l.clientY-c.top)/c.height*this.elFullMapCanvas.height;let d=null,p=28;for(const g of this._fullMapVehicleHits){const _=Math.hypot(u-g.px,f-g.py);_<p&&(p=_,d=g)}d&&(this.handlers.onSelectVehicle(d.id),this.toggleFullMap(!1),this.toast(`Switched to ${d.label}`))}),document.getElementById("btn-help").addEventListener("click",()=>{this.elHelpModal.classList.add("open")}),document.getElementById("help-close").addEventListener("click",()=>{this.elHelpModal.classList.remove("open")}),this.elHelpModal.addEventListener("click",l=>{l.target===this.elHelpModal&&this.elHelpModal.classList.remove("open")}),document.getElementById("coach-close").addEventListener("click",()=>{var l,c;(c=(l=this.handlers).onDismissCoach)==null||c.call(l)}),document.getElementById("rotate-tip-close").addEventListener("click",()=>{document.getElementById("rotate-tip").classList.add("dismissed")}),document.getElementById("btn-save").addEventListener("click",()=>this.handlers.onManualSave()),document.getElementById("btn-weather").addEventListener("click",()=>{const l=this.handlers.onCycleWeather();this.updateWeatherButton(l)}),document.getElementById("btn-touch").addEventListener("click",()=>{this.setTouchEnabled(!this.touchEnabled)});const i=document.getElementById("btn-mute");i.addEventListener("click",()=>{const l=this.handlers.onToggleMute();i.textContent=l?"Muted":"Audio"}),document.getElementById("btn-reset-veh").addEventListener("click",()=>this.handlers.onResetVehicle()),document.getElementById("btn-reset-site").addEventListener("click",()=>this.handlers.onResetSite()),document.getElementById("btn-fullscreen").addEventListener("click",()=>{var c,u;const l=document.getElementById("game-container");document.fullscreenElement?(u=document.exitFullscreen)==null||u.call(document).catch(()=>{}):(c=l.requestFullscreen)==null||c.call(l).catch(()=>{})});const r=document.getElementById("tab-jobs"),o=document.getElementById("tab-shop"),a=document.getElementById("tab-collapse");r.addEventListener("click",()=>{this.activeTab="jobs",this.collapsed=!1,this._syncCardTabs()}),o.addEventListener("click",()=>{this.activeTab="shop",this.collapsed=!1,this._syncCardTabs()}),a.addEventListener("click",()=>{this.collapsed=!this.collapsed,a.textContent=this.collapsed?"+":"–",this._syncCardTabs()})}updateCameraButton(t){const e=document.getElementById("btn-camera");e&&(e.textContent=t==="cab"?"Cam: Cab":t==="overhead"?"Cam: Over":"Cam: Chase",e.classList.toggle("active-toggle",t!=="chase"))}updateWeatherButton(t){const e=document.getElementById("btn-weather");e.textContent=t==="sunny"?"Sun":t==="sunset"?"Sunset":"Rain"}toggleFullMap(t){var e;return this.fullMapOpen=typeof t=="boolean"?t:!this.fullMapOpen,this.elFullMapModal.classList.toggle("open",this.fullMapOpen),(e=document.getElementById("btn-map"))==null||e.classList.toggle("active-toggle",this.fullMapOpen),this.fullMapOpen}updateCoach(t){if(t<0){this.elCoachPill.classList.remove("show","done");return}this.elCoachPill.classList.add("show"),t===0?(this.elCoachPill.classList.remove("done"),this.elCoachText.textContent=this.touchEnabled?"Step 1: Hold [Blade ▼] to lower Dozer blade":"Step 1: Hold [Q] to lower Dozer blade"):t===1?(this.elCoachPill.classList.remove("done"),this.elCoachText.textContent=this.touchEnabled?"Now push the Joystick forward to push dirt & fell pine trees!":"Now hold [W] to push dirt & fell pine trees!"):t===2&&(this.elCoachPill.classList.add("done"),this.elCoachText.textContent="Awesome! Follow the golden sky beam to complete Stage 1")}spawnFloatingPopup(t,e,n="money"){const i=document.createElement("div");i.className=`float-pop ${n}`,i.textContent=t,this.elFloatingPopups.appendChild(i),this.floatingPopups.push({el:i,worldPos:e.clone().add(new U(0,2.8,0)),age:0,maxAge:1.5}),this.floatingPopups.length>18&&this.floatingPopups.shift().el.remove()}updateFloatingPopups(t,e,n,i){for(let r=this.floatingPopups.length-1;r>=0;r--){const o=this.floatingPopups[r];if(o.age+=t,o.age>=o.maxAge){o.el.remove(),this.floatingPopups.splice(r,1);continue}if(this._projVec.copy(o.worldPos),this._projVec.y+=o.age*2.4,this._projVec.project(e),this._projVec.z>1){o.el.style.opacity="0";continue}const a=(this._projVec.x*.5+.5)*n,l=(-this._projVec.y*.5+.5)*i,c=o.age>o.maxAge*.65?Math.max(0,1-(o.age-o.maxAge*.65)/(o.maxAge*.35)):1,u=o.age<.16?.78+o.age/.16*.28:1;o.el.style.opacity=c.toFixed(2),o.el.style.transform=`translate(${a.toFixed(1)}px, ${l.toFixed(1)}px) translate(-50%, -50%) scale(${u.toFixed(2)})`}}_detectTouchAutoEnable(){var e;(((e=window.matchMedia)==null?void 0:e.call(window,"(pointer: coarse)").matches)||"ontouchstart"in window)&&window.innerWidth<=1024&&this.setTouchEnabled(!0),window.addEventListener("touchstart",()=>{this.touchEnabled||this.setTouchEnabled(!0)},{once:!0,passive:!0})}setTouchEnabled(t){this.touchEnabled=t,document.body.classList.toggle("touch-active",t),document.getElementById("btn-touch").classList.toggle("active-toggle",t)}_bindVirtualJoystick(){const t=this.elJoyZone,e=this.elJoyKnob,n=44,i=(o,a)=>{const l=t.getBoundingClientRect(),c=l.left+l.width/2,u=l.top+l.height/2;let f=o-c,d=a-u;const p=Math.hypot(f,d);p>n&&(f=f/p*n,d=d/p*n),e.style.transform=`translate(${f.toFixed(1)}px, ${d.toFixed(1)}px)`;const g=-d/n,_=-f/n;this.handlers.onJoystick(g,_)},r=()=>{this.joyPointerId=null,e.style.transform="translate(0px, 0px)",this.handlers.onJoystick(0,0)};t.addEventListener("pointerdown",o=>{var a;o.preventDefault(),o.stopPropagation(),this.joyPointerId=o.pointerId,(a=t.setPointerCapture)==null||a.call(t,o.pointerId),i(o.clientX,o.clientY)}),t.addEventListener("pointermove",o=>{o.pointerId===this.joyPointerId&&(o.preventDefault(),o.stopPropagation(),i(o.clientX,o.clientY))}),t.addEventListener("pointerup",o=>{o.pointerId===this.joyPointerId&&r()}),t.addEventListener("pointercancel",o=>{o.pointerId===this.joyPointerId&&r()})}renderTouchActions(t){const e=`${t.type}:${t.compactorOwned?1:0}:${t.compactorActive?1:0}`;if(this._lastTouchSig===e)return;this._lastTouchSig=e;let n=[];t.type==="dozer"?n=[{label:"Blade ▲",hold:"toolUp"},{label:"Blade ▼",hold:"toolDown",primary:!0},{label:"Auto-Lvl",click:"autolevel"},t.compactorOwned?{label:t.compactorActive?"Roller ON":"Roller",click:"compactor",primary:t.compactorActive}:{label:"Gear +",click:"nextRange"},{label:"Boost",hold:"boost"},{label:"Brake",click:"brake"}]:t.type==="loader"?n=[{label:"Boom ▲",hold:"toolUp"},{label:"Boom ▼",hold:"toolDown"},{label:"Scoop R",hold:"actionPrimary",primary:!0},{label:"Dump T",hold:"actionSecondary",primary:!0},t.compactorOwned?{label:t.compactorActive?"Roller ON":"Roller",click:"compactor",primary:t.compactorActive}:{label:"Gear +",click:"nextRange"},{label:"Brake",click:"brake"}]:t.type==="hauler"?n=[{label:"Tip Bed",hold:"actionPrimary",primary:!0},{label:"Pit Load",hold:"quickLoad",primary:!0},{label:"Boost",hold:"boost"},{label:"Gear +",click:"nextRange"},{label:"Brake",click:"brake"},{label:"Exit F",click:"enterExit"}]:t.type==="excavator"?n=[{label:"Swing ◀",hold:"turretLeft"},{label:"Swing ▶",hold:"turretRight"},{label:"Dig R",hold:"actionPrimary",primary:!0},{label:"Dump T",hold:"actionSecondary",primary:!0},{label:"Boom ▲",hold:"toolUp"},{label:"Boom ▼",hold:"toolDown"}]:t.type==="pickup"||t.type==="dirtbike"?n=[{label:"Turbo",hold:"boost",primary:!0},{label:"Brake",click:"brake"},{label:"Gear +",click:"nextRange"},{label:"Exit F",click:"enterExit"}]:n=[{label:"Enter F",click:"enterExit",primary:!0}],this.elTouchActions.innerHTML="";for(const i of n){const r=document.createElement("button");if(r.className="t-btn"+(i.primary?" primary":""),r.textContent=i.label,i.hold){const o=l=>{l.preventDefault(),l.stopPropagation(),r.classList.add("pressed"),this.handlers.onTouchHold(i.hold,!0)},a=l=>{l.preventDefault(),r.classList.remove("pressed"),this.handlers.onTouchHold(i.hold,!1)};r.addEventListener("pointerdown",o),r.addEventListener("pointerup",a),r.addEventListener("pointercancel",a),r.addEventListener("pointerleave",a)}else i.click&&r.addEventListener("pointerdown",o=>{o.preventDefault(),o.stopPropagation(),this.handlers.onMachineAction(i.click)});this.elTouchActions.appendChild(r)}}_syncCardTabs(){const t=document.getElementById("tab-jobs"),e=document.getElementById("tab-shop");t.classList.toggle("active",this.activeTab==="jobs"&&!this.collapsed),e.classList.toggle("active",this.activeTab==="shop"&&!this.collapsed),this.elJobsBody.style.display=!this.collapsed&&this.activeTab==="jobs"?"flex":"none",this.elShopBody.style.display=!this.collapsed&&this.activeTab==="shop"?"flex":"none"}hideTitle(){this.elTitle.classList.add("hidden"),this.elHud.classList.remove("hidden")}toast(t,e="info"){const n=document.createElement("div");n.className=`toast ${e}`,n.textContent=t,this.elToasts.appendChild(n),setTimeout(()=>{n.style.opacity="0",n.style.transition="opacity 0.3s",setTimeout(()=>n.remove(),320)},3200)}setPrompt(t){t?(this.elPrompt.textContent=t,this.elPrompt.classList.add("show")):this.elPrompt.classList.remove("show")}renderGuideBanner(t,e,n,i,r,o=null,a=null){if(!t||!e){if(o&&a){this.elGbStage.textContent=`ENDLESS CONTRACT · ${o.title} (+$${o.reward})`,this.elGbDist.textContent=`${Math.round(n)}m →`,this.elGbText.textContent=`${o.desc} (${a.current.toFixed(1)} / ${a.target} ${o.unit})`;const c=o.vehicleHint?r.find(u=>u.id===o.vehicleHint):null;c&&c.unlocked&&(c.discovered||c.type!=="pickup")&&i!==c?(this.elGbSwitch.style.display="inline-block",this.elGbSwitch.textContent=`Switch to ${c.label}`,this.elGbSwitch.onclick=()=>this.handlers.onSelectVehicle(c.id)):this.elGbSwitch.style.display="none";return}this.elGbStage.textContent="ALL 7 STAGES COMPLETE · SANDBOX MODE",this.elGbDist.textContent="★ 100%",this.elGbText.textContent="Master of Flower Hill! Complete endless contracts, pave roads, or beat your jump record!",this.elGbSwitch.style.display="none";return}this.elGbStage.textContent=`STAGE ${t.num} · ${t.title}`,this.elGbDist.textContent=`${Math.round(n)}m →`,this.elGbText.textContent=e.text;const l=e.vehicleHint?r.find(c=>c.id===e.vehicleHint):null;l&&l.unlocked&&(l.discovered||l.type!=="pickup")&&i!==l?(this.elGbSwitch.style.display="inline-block",this.elGbSwitch.textContent=`Switch to ${l.label}`,this.elGbSwitch.onclick=()=>this.handlers.onSelectVehicle(l.id)):this.elGbSwitch.style.display="none"}renderFleetBar(t,e){const n=t.map(r=>`${r.id}:${r.unlocked?1:0}:${r.discovered?1:0}:${r===e?1:0}`).join("|");if(this._lastFleetSig===n)return;this._lastFleetSig=n;const i=this.elFleetBar.querySelector(".mini-brand");this.elFleetBar.innerHTML="",this.elFleetBar.appendChild(i);for(const r of t){if(!r.unlocked||!r.discovered&&r.type==="pickup")continue;const o=document.createElement("button");o.className="veh-btn"+(r===e?" active":""),o.textContent=r.label,o.addEventListener("click",()=>this.handlers.onSelectVehicle(r.id)),this.elFleetBar.appendChild(o)}}renderMachineCard(t){const e=t.label.split("").join(" ");this.elMcHeader.textContent!==e&&(this.elMcHeader.textContent=e);const n=Math.abs(t.speed).toFixed(1),i=t.getMaxSpeed().toFixed(1);let r=t.toolName;if(t.type==="dozer")r=`blade (${t.compactorActive?"COMPACTOR":t.autoLevel?"AUTO-LVL":t.floatMode?"FLOAT":`${t.bladeOffset>=0?"+":""}${t.bladeOffset.toFixed(2)}m`})`;else if(t.type==="loader"||t.type==="excavator"||t.type==="hauler"){const c=ue[t.loadMaterial],u=t.loadTonnes>.05?c==null?void 0:c.name:"empty";r=`${t.loadTonnes.toFixed(1)}/${t.maxLoadTonnes}t ${u}`}const o=t.ranges.length>1?t.ranges.map((c,u)=>`<span class="keycap ${t.rangeIndex===u?"active-cap":""}" data-range="${u}">${u+1}</span>`).join(""):'<span class="keycap active-cap">1</span>',a=t.compactorOwned&&(t.type==="dozer"||t.type==="loader")?`<button class="mc-act-btn ${t.compactorActive?"on":""}" data-act="compactor">K Compact</button>`:"";let l="";t.type==="dozer"?l=`
        <div class="mc-actions">
          <button class="mc-act-btn ${t.autoLevel?"on":""}" data-act="autolevel">J Auto-Lvl</button>
          <button class="mc-act-btn ${t.floatMode?"on":""}" data-act="float">N Float</button>
          ${a}
          <span class="mc-right"><span class="keycap">Q</span><span class="keycap">E</span> blade</span>
        </div>`:t.type==="loader"?l=`
        <div class="mc-actions">
          ${a}
          <span class="mc-right"><span class="keycap">Q</span><span class="keycap">E</span> boom</span>
          <span class="mc-right"><span class="keycap">R</span> scoop</span>
          <span class="mc-right"><span class="keycap">T</span> dump</span>
        </div>`:t.type==="hauler"?l=`
        <div class="mc-actions">
          <span class="mc-right"><span class="keycap">R</span> tip bed</span>
          <span class="mc-right"><span class="keycap">G</span> pit-load</span>
        </div>`:t.type==="excavator"?l=`
        <div class="mc-actions">
          <span class="mc-right"><span class="keycap">Z</span><span class="keycap">X</span> swing</span>
          <span class="mc-right"><span class="keycap">R</span> dig</span>
          <span class="mc-right"><span class="keycap">T</span> dump</span>
        </div>`:t.type==="pickup"||t.type==="dirtbike"?l=`
        <div class="mc-actions">
          <span class="mc-right"><span class="keycap">Shift</span> Turbo boost over river &amp; rings!</span>
        </div>`:l=`
        <div class="mc-actions">
          <span class="mc-right">Near vehicle press <span class="keycap">F</span></span>
        </div>`,this.elMcBody.innerHTML=`
      <div class="mc-row">
        <div class="mc-left">
          <span class="mc-tag">RANGE</span>
          <span class="mc-range-num">${t.rangeIndex+1}</span>
          <span class="mc-speed">${n} / ${i} m/s</span>
        </div>
        <div class="mc-right">${o}</div>
      </div>
      <div class="mc-row">
        <div class="mc-left">
          <span class="mc-tag">TOOL</span>
          <span class="mc-val">${r}</span>
        </div>
        <div class="mc-right"><span class="keycap" data-act="enterExit">F</span> exit</div>
      </div>
      <div class="mc-row">
        <div class="mc-left">
          <span class="mc-tag">TURBO</span>
          <div class="boost-bar"><div class="boost-fill" style="width:${Math.round(t.boostEnergy*100)}%"></div></div>
        </div>
        <div class="mc-right">
          <span class="keycap" data-act="light">L</span>
          <span class="keycap ${t.brakeSet?"active-cap":""}" data-act="brake">Space</span>
        </div>
      </div>
      ${l}
    `,this.elMcBody.querySelectorAll("[data-range]").forEach(c=>{c.addEventListener("click",()=>this.handlers.onSetRange(Number(c.dataset.range)))}),this.elMcBody.querySelectorAll("[data-act]").forEach(c=>{c.addEventListener("click",()=>this.handlers.onMachineAction(c.dataset.act))})}renderCampaignCard(t,e,n){const i=t.completedStages.length;this.elProgressLabel.textContent=`${i}/${ci.length} stages · ${t.contractsDone||0} contracts`,this.elEarned.textContent=`$${t.money.toFixed(2)}`;const r=t.activeContract,o=r?lr(r,t):null,a=[n,i,t.money.toFixed(0),t.dirtMoved.toFixed(1),t.treesFelled,t.crossedEastBank?1:0,t.gravelLoaded.toFixed(1),t.gravelLaidAtFord.toFixed(1),t.sandLoaded.toFixed(1),t.sandHauled.toFixed(1),t.azuriteHauled.toFixed(1),(t.roadCompacted||0).toFixed(0),t.foundTruck?1:0,t.riverJumped?1:0,t.boulderSummit?1:0,t.boughtMachine?1:0,t.swampDrained?1:0,Math.round(t.swampDrainPct||0),t.stuntRings.length,t.contractsDone||0,r?`${r.id}:${o.current.toFixed(1)}`:"none",JSON.stringify(t.upgrades),e.map(f=>f.unlocked).join("")].join("|");if(this._lastJobSig===a)return;this._lastJobSig=a;const l=ci.map(f=>{const d=t.completedStages.includes(f.id),p=f.id===n,g=p?`<div class="step-list">${f.steps.map(_=>{const m=_.check(t);return`
                <div class="step-row ${m?"done":""}">
                  <span>${m?"✓":"▸"} ${_.text}</span>
                  <span class="step-prog">${_.progress(t)}</span>
                </div>`}).join("")}</div>`:"";return`
        <div class="stage-block ${p?"active-stage":""} ${d?"done-stage":""}" data-stage="${f.id}">
          <div class="stage-head">
            <span>${d?"✓ ":`${f.num}. `}${f.title}</span>
            <span class="stage-pay">+$${f.reward}</span>
          </div>
          ${g}
        </div>
      `}).join("");let c="";if(r&&o){const f=Math.min(100,Math.round(o.current/Math.max(1,o.target)*100));c=`
        <div class="contract-section">
          <div class="contract-box">
            <div class="contract-top">
              <span>CONTRACT #${(t.contractsDone||0)+1}: ${r.title}</span>
              <span class="stage-pay">+$${r.reward}</span>
            </div>
            <div class="contract-desc">${r.desc}</div>
            <div class="contract-bar"><div class="contract-fill" style="width:${f}%"></div></div>
            <div class="contract-meta">
              <span>${o.current.toFixed(r.unit==="trees"?0:1)} / ${o.target} ${r.unit}</span>
              <button class="contract-skip-btn" id="btn-reroll-contract">New Contract</button>
            </div>
          </div>
        </div>
      `}this.elJobsBody.innerHTML=l+c,this.elJobsBody.querySelectorAll("[data-stage]").forEach(f=>{f.addEventListener("click",()=>this.handlers.onSelectStage(f.dataset.stage))});const u=document.getElementById("btn-reroll-contract");u&&u.addEventListener("click",f=>{var d,p;f.stopPropagation(),(p=(d=this.handlers).onRerollContract)==null||p.call(d)}),this.elShopBody.innerHTML=Qo.map(f=>{var g;const d=f.kind==="vehicle"?!!((g=e.find(_=>_.id===f.id))!=null&&g.unlocked):!!t.upgrades[f.id],p=!d&&t.money>=f.price;return`
        <div class="shop-item">
          <div class="shop-top">
            <span>${f.name}</span>
            <span>$${f.price}</span>
          </div>
          <div class="shop-desc">${f.desc}</div>
          <button class="shop-buy ${d?"owned":""}" data-buy="${f.id}" ${d||!p?"disabled":""}>
            ${d?"Owned ✓":p?`Buy ($${f.price})`:`Need $${(f.price-t.money).toFixed(0)} more`}
          </button>
        </div>
      `}).join(""),this.elShopBody.querySelectorAll("[data-buy]").forEach(f=>{f.addEventListener("click",()=>this.handlers.onBuyItem(f.dataset.buy))})}renderMinimap(t,e,n,i,r){var p;if(this.minimapFrame++,this.minimapFrame%4!==0)return;const o=this.minimapCtx,a=this.minimapCanvas.width,l=this.minimapCanvas.height,c=4,u=a/(Xe/c);for(let g=0;g<Xe;g+=c)for(let _=0;_<Xe;_+=c){const m=t.idx(_,g),h=t.heights[m],[v,y]=t.gridToWorld(_,g),x=!t.swampDrained&&t.swampWaterLevel>.05&&Math.hypot(v-I.swampBasin.x,y-I.swampBasin.z)<I.swampBasin.radius&&h<t.swampWaterLevel;if(h<qe-.05)o.fillStyle="#3b9be8";else if(x)o.fillStyle="#4e7a56";else{const M=((p=ue[t.materials[m]])==null?void 0:p.color)||[.5,.5,.5];o.fillStyle=`rgb(${Math.round(M[0]*255)},${Math.round(M[1]*255)},${Math.round(M[2]*255)})`}o.fillRect(_/Xe*a,g/Xe*l,u+1,u+1)}const f=(g,_)=>[(g+Qe*.5)/Qe*a,(_+Qe*.5)/Qe*l],d=(g,_,m,h=4)=>{const[v,y]=f(g,_);o.fillStyle="#15171a",o.fillRect(v-h/2-1,y-h/2-1,h+2,h+2),o.fillStyle=m,o.fillRect(v-h/2,y-h/2,h,h)};d(I.sandBay.x,I.sandBay.z,"#f4be16",6),d(I.sandPit.x,I.sandPit.z,"#f9e08d",5),d(I.azuriteVein.x,I.azuriteVein.z,"#3b82f6",5),d(I.boulderHillTop.x,I.boulderHillTop.z,"#4ade80",5),d(I.swampBasin.x,I.swampBasin.z,t.swampDrained?"#60a5fa":"#34d399",5);for(const g of ui){if(r.includes(g.id))continue;const[_,m]=f(g.x,g.z);o.beginPath(),o.arc(_,m,2.4,0,Math.PI*2),o.strokeStyle="#facc15",o.lineWidth=1.4,o.stroke()}if(i){const[g,_]=f(i.x,i.z);o.beginPath(),o.arc(g,_,5.5+Math.sin(Date.now()*.008)*1.6,0,Math.PI*2),o.strokeStyle="#ffef5c",o.lineWidth=2,o.stroke()}for(const g of e){if(!g.unlocked||g.type==="onfoot"||g.type==="pickup"&&!g.discovered)continue;const[_,m]=f(g.pos.x,g.pos.z);o.beginPath(),o.arc(_,m,g===n?4.2:2.6,0,Math.PI*2),o.fillStyle=g===n?"#ffffff":g.type==="pickup"?"#ef4444":"#f4be16",o.fill(),o.lineWidth=1.4,o.strokeStyle="#15171a",o.stroke()}if(n){const[g,_]=f(n.pos.x,n.pos.z);o.beginPath(),o.moveTo(g,_),o.lineTo(g+Math.sin(n.yaw)*8,_+Math.cos(n.yaw)*8),o.strokeStyle="#ffffff",o.lineWidth=2,o.stroke()}}renderFullMap(t,e,n,i,r){var p;if(!this.fullMapOpen)return;const o=this.fullMapCtx,a=this.elFullMapCanvas.width,l=this.elFullMapCanvas.height,c=2,u=a/(Xe/c);for(let g=0;g<Xe;g+=c)for(let _=0;_<Xe;_+=c){const m=t.idx(_,g),h=t.heights[m],[v,y]=t.gridToWorld(_,g),x=!t.swampDrained&&t.swampWaterLevel>.05&&Math.hypot(v-I.swampBasin.x,y-I.swampBasin.z)<I.swampBasin.radius&&h<t.swampWaterLevel;if(h<qe-.05)o.fillStyle="#3b9be8";else if(x)o.fillStyle="#4e7a56";else{const M=((p=ue[t.materials[m]])==null?void 0:p.color)||[.5,.5,.5],A=Math.max(.75,Math.min(1.2,.88+h*.02));o.fillStyle=`rgb(${Math.min(255,Math.round(M[0]*255*A))},${Math.min(255,Math.round(M[1]*255*A))},${Math.min(255,Math.round(M[2]*255*A))})`}o.fillRect(_/Xe*a,g/Xe*l,u+.8,u+.8)}o.strokeStyle="rgba(21, 23, 26, 0.16)",o.lineWidth=1;for(let g=1;g<7;g++){const _=g/7*a;o.beginPath(),o.moveTo(_,0),o.lineTo(_,l),o.moveTo(0,_),o.lineTo(a,_),o.stroke()}const f=(g,_)=>[(g+Qe*.5)/Qe*a,(_+Qe*.5)/Qe*l],d=(g,_,m,h)=>{const[v,y]=f(g,_);o.font="800 11px Inter, system-ui, sans-serif";const x=o.measureText(m).width+10;o.fillStyle="rgba(21, 23, 26, 0.88)",o.fillRect(v-x/2,y-9,x,18),o.strokeStyle=h,o.lineWidth=1.6,o.strokeRect(v-x/2,y-9,x,18),o.fillStyle="#ffffff",o.textAlign="center",o.textBaseline="middle",o.fillText(m,v,y)};d(I.yard.x,I.yard.z-8,"WORK YARD","#e5e7eb"),d(I.sandBay.x,I.sandBay.z,"SAND BAY","#f4be16"),d(I.gravelQuarry.x,I.gravelQuarry.z,"GRAVEL QUARRY","#aeb4b8"),d(I.azuriteVein.x,I.azuriteVein.z,"AZURITE CLIFF","#3b82f6"),d(I.ford.x,I.ford.z,"RIVER FORD","#60a5fa"),d(I.jumpZone.x,I.jumpZone.z-8,"RIVER JUMP","#fb923c"),d(I.sandPit.x,I.sandPit.z,"SAND PIT","#facc15"),t.conveyorBuilt&&d(I.sandConveyor.x,I.sandConveyor.z-9,"CONVEYOR 2×","#4ade80"),d(I.swampBasin.x,I.swampBasin.z,t.swampDrained?"SUNKEN AZURITE":"MIRE SWAMP",t.swampDrained?"#60a5fa":"#34d399"),d(I.boulderHillTop.x,I.boulderHillTop.z,"BOULDER SUMMIT","#4ade80"),d(I.hiddenTruck.x,I.hiddenTruck.z-8,"RADIO HILL","#ef4444");for(const g of ui){const _=r.includes(g.id),[m,h]=f(g.x,g.z);o.beginPath(),o.arc(m,h,7,0,Math.PI*2),o.strokeStyle=_?"#22c55e":"#facc15",o.lineWidth=3,o.stroke()}if(t.boulder){const[g,_]=f(t.boulder.pos.x,t.boulder.pos.z);o.beginPath(),o.arc(g,_,7,0,Math.PI*2),o.fillStyle="#9ca3af",o.fill(),o.strokeStyle="#15171a",o.lineWidth=2,o.stroke()}if(i){const[g,_]=f(i.x,i.z),m=13+Math.sin(Date.now()*.008)*3;o.beginPath(),o.arc(g,_,m,0,Math.PI*2),o.strokeStyle="#ffef5c",o.lineWidth=3,o.stroke()}this._fullMapVehicleHits=[];for(const g of e){if(!g.unlocked||g.type==="onfoot"||g.type==="pickup"&&!g.discovered)continue;const[_,m]=f(g.pos.x,g.pos.z),h=g===n;this._fullMapVehicleHits.push({id:g.id,label:g.label,px:_,py:m}),o.beginPath(),o.moveTo(_,m),o.lineTo(_+Math.sin(g.yaw)*18,m+Math.cos(g.yaw)*18),o.strokeStyle=h?"#ffffff":"#15171a",o.lineWidth=3,o.stroke(),o.beginPath(),o.arc(_,m,h?10:8,0,Math.PI*2),o.fillStyle=h?"#ffffff":g.type==="pickup"?"#ef4444":"#f4be16",o.fill(),o.strokeStyle="#15171a",o.lineWidth=2.5,o.stroke(),o.font="900 10px Inter, system-ui, sans-serif";const v=o.measureText(g.label).width+8;o.fillStyle=h?"#15171a":"rgba(21, 23, 26, 0.85)",o.fillRect(_-v/2,m+11,v,15),o.fillStyle=h?"#f4be16":"#ffffff",o.textAlign="center",o.textBaseline="middle",o.fillText(g.label,_,m+18.5)}}}const Es="dirt-town-web-save-v3";function Po(s){let t="";for(let n=0;n<s.length;n+=32768)t+=String.fromCharCode(...s.subarray(n,n+32768));return btoa(t)}function Do(s){const t=atob(s),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}function ps(){try{return!!localStorage.getItem(Es)}catch{return!1}}function Yu(){try{localStorage.removeItem(Es)}catch{}}function Ln(s,t,e,n){try{const i=s.heights.length,r=new Int16Array(i);for(let l=0;l<i;l++)r[l]=Math.max(-32e3,Math.min(32e3,Math.round(s.heights[l]*200)));const o=new Uint8Array(r.buffer),a={v:3,ts:Date.now(),res:s.res,heightsB64:Po(o),matsB64:Po(s.materials),swampWaterLevel:+s.swampWaterLevel.toFixed(3),swampDrained:!!s.swampDrained,conveyorBuilt:!!s.conveyorBuilt,felledTrees:s.trees.filter(l=>l.felled).map(l=>[l.id,+l.fallDirX.toFixed(2),+l.fallDirZ.toFixed(2)]),boulder:s.boulder?{x:+s.boulder.pos.x.toFixed(2),z:+s.boulder.pos.z.toFixed(2)}:null,activeVehicleId:e.id,fleet:t.map(l=>({id:l.id,x:+l.pos.x.toFixed(2),z:+l.pos.z.toFixed(2),yaw:+l.yaw.toFixed(3),unlocked:l.unlocked,discovered:l.discovered,loadTonnes:+l.loadTonnes.toFixed(2),loadMaterial:l.loadMaterial,rangeIndex:l.rangeIndex,compactorActive:!!l.compactorActive})),gameState:{money:+n.money.toFixed(2),dirtMoved:+n.dirtMoved.toFixed(2),treesFelled:n.treesFelled,crossedEastBank:n.crossedEastBank,gravelLoaded:+n.gravelLoaded.toFixed(2),gravelLaidAtFord:+n.gravelLaidAtFord.toFixed(2),sandLoaded:+n.sandLoaded.toFixed(2),sandHauled:+n.sandHauled.toFixed(2),azuriteHauled:+n.azuriteHauled.toFixed(2),roadCompacted:+(n.roadCompacted||0).toFixed(1),foundTruck:n.foundTruck,riverJumped:n.riverJumped,boulderSummit:n.boulderSummit,boughtMachine:n.boughtMachine,swampDrained:!!n.swampDrained,swampDrainPct:+(n.swampDrainPct||0).toFixed(1),stuntRings:[...n.stuntRings],completedStages:[...n.completedStages],upgrades:{...n.upgrades},bestJumpMeters:+n.bestJumpMeters.toFixed(1),weather:n.weather,contractsDone:n.contractsDone||0,contractJumpBest:+(n.contractJumpBest||0).toFixed(1),activeContract:n.activeContract?{...n.activeContract}:null,onboardingDone:!!n.onboardingDone}};return localStorage.setItem(Es,JSON.stringify(a)),!0}catch(i){return console.warn("Dirt Town save failed:",i),!1}}function ju(s,t,e){try{const n=localStorage.getItem(Es);if(!n)return null;const i=JSON.parse(n);if(!i||i.v!==3||i.res!==s.res)return null;const r=Do(i.heightsB64),o=new Int16Array(r.buffer);for(let l=0;l<s.heights.length&&l<o.length;l++)s.heights[l]=o[l]/200;const a=Do(i.matsB64);s.materials.set(a.subarray(0,s.materials.length)),s._syncAllVertices(),s.setSwampState(i.swampWaterLevel??Un,!!i.swampDrained),s.setConveyorBuilt(!!i.conveyorBuilt);for(const[l,c,u]of i.felledTrees||[]){const f=s.trees[l];f&&s.fellTree(f,c,u,!0)}i.boulder&&s.boulder&&(s.boulder.pos.x=i.boulder.x,s.boulder.pos.z=i.boulder.z,s.boulder.pos.y=s.getHeight(i.boulder.x,i.boulder.z)+s.boulder.radius*.85,s.boulder.mesh.position.copy(s.boulder.pos)),Object.assign(e,i.gameState),Array.isArray(e.stuntRings)||(e.stuntRings=[]),Array.isArray(e.completedStages)||(e.completedStages=[]),e.upgrades={engine_upgrade:!1,mega_bed:!1,road_compactor:!1,auto_conveyor:!1,...e.upgrades||{}},e.upgrades.auto_conveyor&&s.setConveyorBuilt(!0);for(const l of e.stuntRings)s.setStuntRingCollected(l,!0);for(const l of i.fleet||[]){const c=t.find(u=>u.id===l.id);c&&(c.unlocked=l.unlocked,c.discovered=l.discovered,c.pos.x=l.x,c.pos.z=l.z,c.pos.y=s.getHeight(l.x,l.z),c.yaw=l.yaw,c.rangeIndex=l.rangeIndex??c.rangeIndex,c.loadTonnes=l.loadTonnes||0,c.loadMaterial=l.loadMaterial??c.loadMaterial,c.compactorActive=!!l.compactorActive,c.root.position.copy(c.pos),c.root.rotation.y=c.yaw,c.root.visible=c.unlocked&&c.type!=="onfoot",c._syncLoadVisual())}return i}catch(n){return console.warn("Dirt Town load failed:",n),null}}function Ci(s,t={}){try{window.parent&&window.parent!==window&&window.parent.postMessage({source:"dirt-town-web",event:s,...t},"*")}catch{}}let ms=null;function Ku({autoload:s=!0}={}){if(ms)return ms;const t=document.getElementById("game-container"),e=document.getElementById("game-canvas"),n=new Lu({canvas:e,antialias:!0,powerPreference:"high-performance"});n.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),n.shadowMap.enabled=!0,n.shadowMap.type=2,"outputColorSpace"in n&&Ue&&(n.outputColorSpace=Ue),n.toneMapping=4,n.toneMappingExposure=1.06;const i=new Ia;i.background=new kt(8045554),i.fog=new hr(10212085,115,295);const r=new ke(55,16/9,.25,480),o=new Va(14283007,6058552,.9);i.add(o);const a=new $a(16774619,1.55);a.position.set(60,88,42),a.castShadow=!0,a.shadow.mapSize.width=2048,a.shadow.mapSize.height=2048,a.shadow.camera.near=10,a.shadow.camera.far=260;const l=90;a.shadow.camera.left=-l,a.shadow.camera.right=l,a.shadow.camera.top=l,a.shadow.camera.bottom=-l,a.shadow.bias=-8e-4,i.add(a);const c=new Le({color:16317439,transparent:!0,opacity:.88});for(let R=0;R<18;R++){const z=new Kt,V=R/18*Math.PI*2,Q=135+R%3*28;z.position.set(Math.cos(V)*Q,46+R%4*6,Math.sin(V)*Q);for(let ft=0;ft<3;ft++){const ct=new Dt(new Be(10+ft*2.5,3,6+ft%2*2.5),c);ct.position.set((ft-1)*6,ft%2*1.2,0),z.add(ct)}i.add(z)}const u=260,f=new Se,d=new Float32Array(u*3);for(let R=0;R<u;R++)d[R*3]=(Math.random()-.5)*70,d[R*3+1]=Math.random()*26,d[R*3+2]=(Math.random()-.5)*70;f.setAttribute("position",new Ne(d,3));const p=new za(f,new Wo({color:13363455,size:.35,transparent:!0,opacity:.65}));p.visible=!1,i.add(p);const g=new Kt,_=new Dt(new di(.42,1.15,6),ge(16765488));_.rotation.x=Math.PI/2,_.position.z=.45,Ee(_,{edgeThreshold:25});const m=new Dt(new Be(.24,.24,.9),ge(16765488));m.position.z=-.35,Ee(m,{edgeThreshold:25}),g.add(_,m),g.visible=!1,i.add(g);const h=new zu(i),v=new Gu(i),y=new qu,x=Xu(i,h);let M=x.find(R=>R.id==="dozer"),A=!1,C=null,D=0,T=0,S=0,L=-1,N=0;const F={loadTonnes:0,loadMat:lt.SAND,loadPos:new U,loadTimer:0,deliverTonnes:0,deliverCash:0,deliverMat:lt.SAND,deliverPos:new U,deliverTimer:0};function Y(){const R={money:0,dirtMoved:0,treesFelled:0,crossedEastBank:!1,gravelLoaded:0,gravelLaidAtFord:0,sandLoaded:0,sandHauled:0,azuriteHauled:0,roadCompacted:0,foundTruck:!1,riverJumped:!1,boulderSummit:!1,boughtMachine:!1,swampDrained:!1,swampDrainPct:0,stuntRings:[],completedStages:[],upgrades:{engine_upgrade:!1,mega_bed:!1,road_compactor:!1,auto_conveyor:!1},bestJumpMeters:0,weather:"sunny",contractsDone:0,contractJumpBest:0,activeContract:null,onboardingDone:!1};return R.activeContract=ds(R),R}const P=Y();function $(){Ci("stats-update",{money:+P.money.toFixed(2),stagesDone:P.completedStages.length,totalStages:ci.length,contractsDone:P.contractsDone||0,bestJumpMeters:+P.bestJumpMeters.toFixed(1),sandHauled:+P.sandHauled.toFixed(1),azuriteHauled:+P.azuriteHauled.toFixed(1),swampDrained:!!P.swampDrained,stuntRings:P.stuntRings.length})}function st(R){P.weather=R,R==="sunny"?(i.background.setHex(8045554),i.fog.color.setHex(10212085),a.color.setHex(16774619),a.intensity=1.55,o.intensity=.9,p.visible=!1):R==="sunset"?(i.background.setHex(15242330),i.fog.color.setHex(15444085),a.color.setHex(16753755),a.intensity=1.35,o.intensity=.68,p.visible=!1):(i.background.setHex(6519700),i.fog.color.setHex(7638179),a.color.setHex(13951728),a.intensity=.85,o.intensity=.72,p.visible=!0)}const W={forward:!1,backward:!1,left:!1,right:!1,toolUp:!1,toolDown:!1,actionPrimary:!1,actionSecondary:!1,quickLoad:!1,turretLeft:!1,turretRight:!1,boost:!1,joyThrottle:0,joySteer:0};let rt="chase",mt=.28,St=.44,Pt=14.5,Vt=54,G=!1,Z=null,at=0,it=0;const xt=new U,Et=new U,It=new U;function Qt(){const R=["chase","cab","overhead"];rt=R[(R.indexOf(rt)+1)%R.length],E.updateCameraButton(rt);const z=rt==="cab"?"Cab View (1st Person)":rt==="overhead"?"Overhead Construction View":"Chase Camera";return E.toast(`Camera: ${z}`),rt}function Ot(){let R=null;if(C){const V=ci.find(Q=>Q.id===C);V&&!P.completedStages.includes(V.id)?R=V:C=null}if(R||(R=ci.find(V=>!P.completedStages.includes(V.id))||null),!R)return{stage:null,step:null};const z=R.steps.find(V=>!V.check(P))||R.steps[R.steps.length-1];return{stage:R,step:z}}function se(){let R=!1;for(const Q of ci){if(P.completedStages.includes(Q.id))continue;Q.steps.every(ct=>ct.check(P))&&(P.completedStages.push(Q.id),P.money+=Q.reward,y.playCashChime(),v.spawnCelebrationBurst(M.pos.x,M.pos.y,M.pos.z),E.spawnFloatingPopup(`+$${Q.reward} STAGE ${Q.num}!`,M.pos,"money"),E.toast(`STAGE COMPLETE: Stage ${Q.num} — ${Q.title} (+$${Q.reward})`,"money"),Ci("stage-complete",{stage:Q.id,stageNum:Q.num,title:Q.title,reward:Q.reward,stagesDone:P.completedStages.length,totalMoney:+P.money.toFixed(2)}),R=!0)}P.activeContract||(P.activeContract=ds(P));const z=P.activeContract;lr(z,P).done&&(P.money+=z.reward,P.contractsDone=(P.contractsDone||0)+1,P.contractJumpBest=0,y.playCashChime(),v.spawnCelebrationBurst(M.pos.x,M.pos.y,M.pos.z),E.spawnFloatingPopup(`+$${z.reward} CONTRACT!`,M.pos,"money"),E.toast(`CONTRACT COMPLETE: ${z.title} (+$${z.reward})`,"money"),Ci("contract-complete",{contractId:z.id,title:z.title,reward:z.reward,contractsDone:P.contractsDone,totalMoney:+P.money.toFixed(2)}),P.activeContract=ds(P,z.kind),R=!0),R&&($(),Ln(h,x,M,P))}function B(R){var z,V;if(F.loadTonnes>.01&&(F.loadTimer+=R,F.loadTimer>=.55||F.loadTonnes>=2.8)){const Q=(((z=ue[F.loadMat])==null?void 0:z.name)||"DIRT").toUpperCase(),ft=F.loadMat===lt.AZURITE?"ore":"sand";E.spawnFloatingPopup(`+${F.loadTonnes.toFixed(1)}t ${Q}`,F.loadPos,ft),F.loadTonnes=0,F.loadTimer=0}if(F.deliverCash>.01&&(F.deliverTimer+=R,F.deliverTimer>=.45||F.deliverCash>=35)){const Q=(((V=ue[F.deliverMat])==null?void 0:V.name)||"LOAD").toUpperCase(),ft=F.deliverMat===lt.AZURITE?"ore":"money";E.spawnFloatingPopup(`+$${Math.round(F.deliverCash)} ${Q} (${F.deliverTonnes.toFixed(1)}t)`,F.deliverPos,ft),F.deliverTonnes=0,F.deliverCash=0,F.deliverTimer=0}}const be={onDirtMoved(R){P.dirtMoved+=R*2.2},onTreeFelled(R){P.treesFelled++,R&&E.spawnFloatingPopup("PINE FELLED!",new U(R.x,h.getHeight(R.x,R.z),R.z),"sand"),P.treesFelled===1&&E.toast("Pine felled! Keep clearing a path to the River Ford!")},onCrossedEastBank(){P.crossedEastBank||(P.crossedEastBank=!0,E.toast("Reached the East Bank! Explore the Sand Pit, Mire Swamp & hidden truck!"))},onRoadCompacted(R){P.roadCompacted=(P.roadCompacted||0)+R*.45},onMaterialLoaded(R,z,V){z===lt.GRAVEL&&(P.gravelLoaded+=R),z===lt.SAND&&(P.sandLoaded+=R),V&&(F.loadTonnes+=R,F.loadMat=z,F.loadPos.copy(V))},onGravelDumpedAtFord(R){P.gravelLaidAtFord+=R},onMaterialDelivered(R,z,V){var ft;if(R<=.001)return;let Q=0;if(z===lt.SAND)P.sandHauled+=R,Q=R*(P.sandHauled>40?ue[lt.SAND].pricePerTonne:3.5);else if(z===lt.AZURITE)P.azuriteHauled+=R,Q=R*ue[lt.AZURITE].pricePerTonne;else{const ct=((ft=ue[z])==null?void 0:ft.pricePerTonne)||8;Q=R*ct}P.money+=Q,V&&(F.deliverTonnes+=R,F.deliverCash+=Q,F.deliverMat=z,F.deliverPos.copy(V))},onRiverJump(R){P.riverJumped||(P.riverJumped=!0,v.spawnCelebrationBurst(M.pos.x,M.pos.y,M.pos.z),y.playCashChime(),E.spawnFloatingPopup(`RIVER CLEARED! ${R.toFixed(1)}m`,M.pos,"money"),E.toast(`RIVER JUMP CLEARED! ${R.toFixed(1)}m!`,"money"),$())},onBigJump(R,z){const V=Math.round(R*2.5);P.money+=V,R>P.bestJumpMeters&&(P.bestJumpMeters=R),R>(P.contractJumpBest||0)&&(P.contractJumpBest=R),y.playCashChime(),E.spawnFloatingPopup(`+${R.toFixed(0)}m JUMP · +$${V}`,M.pos,"money"),E.toast(`BIG AIR ${R.toFixed(1)}m (${z.toFixed(1)}s) · +$${V}`,"money"),$()},onStuntRingHit(R){P.stuntRings.includes(R.id)||(P.stuntRings.push(R.id),h.setStuntRingCollected(R.id,!0),P.money+=150,y.playCashChime(),v.spawnCelebrationBurst(R.x,R.y,R.z),E.spawnFloatingPopup("+$150 RING!",new U(R.x,R.y,R.z),"money"),E.toast(`STUNT RING ${R.label} (${P.stuntRings.length}/5) · +$150`,"money"),$(),Ln(h,x,M,P))}};function Ft(R){const z=x.find(Q=>Q.id===R);if(!z||!z.unlocked)return;const V=x.find(Q=>Q.type==="onfoot");if(M.type!=="onfoot"&&z.type==="onfoot"){const Q=Math.cos(M.yaw)*3,ft=-Math.sin(M.yaw)*3;V.pos.set(M.pos.x+Q,0,M.pos.z+ft),V.pos.y=h.getHeight(V.pos.x,V.pos.z),V.yaw=M.yaw,V.root.visible=!0}else z.type!=="onfoot"&&(V.root.visible=!1);M=z,z.type==="pickup"&&!z.discovered&&(z.discovered=!0,P.foundTruck=!0,P.money+=300,y.playCashChime(),v.spawnCelebrationBurst(z.pos.x,z.pos.y,z.pos.z),E.spawnFloatingPopup("+$300 RED PICKUP!",z.pos,"money"),E.toast("HIDDEN RED PICKUP FOUND! +$300","money"),Ln(h,x,M,P)),mt=.28,Pt=z.type==="hauler"?16.5:z.type==="dirtbike"||z.type==="onfoot"?10:14.5}function qt(){if(M.type==="onfoot"){let R=null,z=8.5;for(const V of x){if(V.type==="onfoot"||!V.unlocked)continue;const Q=Math.hypot(V.pos.x-M.pos.x,V.pos.z-M.pos.z);Q<z&&(z=Q,R=V)}R?Ft(R.id):E.toast("Walk closer to a vehicle & press [F]")}else{const R=x.find(z=>z.type==="pickup");if(R&&!R.discovered&&Math.hypot(M.pos.x-R.pos.x,M.pos.z-R.pos.z)<11){Ft("pickup");return}Ft("onfoot")}}function At(){const R=x.filter(Q=>Q.unlocked&&Q.type!=="onfoot"&&(Q.discovered||Q.type!=="pickup")),z=R.indexOf(M),V=R[(z+1)%R.length];V&&Ft(V.id)}function re(){if(!P.upgrades.road_compactor)return;if(M.type!=="dozer"&&M.type!=="loader"){E.toast("Road Compactor fits Dozer & Loader");return}const R=M.toggleCompactor();y.playHydraulic(),E.toast(R?"Road Compactor ON — drive over dirt/mud to pave high-grip road!":"Road Compactor OFF")}function wt(R){if(A=!0,document.body.classList.remove("poster-mode"),y.init(),R){const z=ju(h,x,P);if(z){for(const Q of x)Q.applyUpgrades(P.upgrades);st(P.weather||"sunny"),E.updateWeatherButton(P.weather);const V=x.find(Q=>Q.id===z.activeVehicleId)||x[0];Ft(V.id),L=P.onboardingDone?-1:0,E.updateCoach(L),E.toast("Loaded saved site!")}}else L=0,E.updateCoach(L),E.toast("Welcome to Flower Hill 280m! Follow the golden beam for Stage 1!");E.hideTitle(),t.focus(),Ci("play-started",{continued:!!R,autoload:s}),$()}const E=new $u({hasSave:()=>ps(),onCycleCamera(){const R=Qt();return t.focus(),R},onToggleFullMap(){if(E.toggleFullMap()){const{step:z}=Ot(),V=tt(z);E.renderFullMap(h,x,M,V,P.stuntRings)}t.focus()},onDismissCoach(){L=-1,P.onboardingDone=!0,E.updateCoach(-1)},onManualSave(){const R=Ln(h,x,M,P);E.toast(R?"Site & terrain saved!":"Save failed"),t.focus()},onCycleWeather(){const R=["sunny","sunset","rain"],z=R[(R.indexOf(P.weather)+1)%R.length];return st(z),t.focus(),z},onToggleMute(){return y.init(),y.setMuted(!y.muted),y.muted},onSelectVehicle(R){y.init(),Ft(R),t.focus()},onSelectStage(R){C=R,t.focus()},onRerollContract(){var z;const R=((z=P.activeContract)==null?void 0:z.kind)||"";P.contractJumpBest=0,P.activeContract=ds(P,R),E.toast(`New Contract: ${P.activeContract.title} (+$${P.activeContract.reward})`),t.focus()},onSetRange(R){M.setRange(R),y.playHydraulic(),t.focus()},onJoystick(R,z){y.init(),W.joyThrottle=R,W.joySteer=z},onTouchHold(R,z){y.init(),W[R]=z},onMachineAction(R){y.init(),R==="light"?M.toggleLights():R==="brake"?M.toggleBrake():R==="enterExit"?qt():R==="compactor"?re():R==="nextRange"?(M.setRange((M.rangeIndex+1)%M.ranges.length),y.playHydraulic()):R==="autolevel"&&M.type==="dozer"?(M.autoLevel=!M.autoLevel,M.floatMode=!1,M.autoLevelHeight=M.pos.y+M.bladeOffset,y.playHydraulic()):R==="float"&&M.type==="dozer"&&(M.floatMode=!M.floatMode,M.autoLevel=!1,y.playHydraulic()),t.focus()},onResetVehicle(){M.resetPosition(h),E.toast(`${M.label} reset to Yard`),t.focus()},onResetSite(){Yu(),h.resetTerrain(),Object.assign(P,Y()),st("sunny"),E.updateWeatherButton("sunny");for(const R of x)R.unlocked=R.id!=="excavator"&&R.id!=="dirtbike",R.discovered=R.id!=="pickup",R.compactorActive=!1,R.applyUpgrades(P.upgrades),R.resetPosition(h),R.loadTonnes=0,R._syncLoadVisual(),R.root.visible=R.unlocked&&R.type!=="onfoot";C=null,L=0,E.updateCoach(0),Ft("dozer"),E.toast("Site & campaign reset!"),t.focus()},onBuyItem(R){const z=Qo.find(V=>V.id===R);if(!(!z||P.money<z.price)){if(z.kind==="vehicle"){const V=x.find(Q=>Q.id===R);if(!V||V.unlocked)return;P.money-=z.price,P.boughtMachine=!0,V.unlocked=!0,V.root.visible=!0,V.applyUpgrades(P.upgrades),V.resetPosition(h),y.playCashChime(),v.spawnCelebrationBurst(V.pos.x,V.pos.y,V.pos.z),E.spawnFloatingPopup(`OWNED: ${z.name.toUpperCase()}`,V.pos,"money"),E.toast(`Purchased ${z.name}! Delivered to Yard`,"money"),Ft(V.id)}else if(z.kind==="structure"&&R==="auto_conveyor"){if(P.upgrades.auto_conveyor)return;P.money-=z.price,P.upgrades.auto_conveyor=!0,h.setConveyorBuilt(!0),y.playCashChime(),v.spawnCelebrationBurst(I.sandConveyor.x,h.getHeight(I.sandConveyor.x,I.sandConveyor.z)+2,I.sandConveyor.z),E.toast("Auto Sand Conveyor built at Sand Pit! Park Hauler under chute for 2× auto-load!","money")}else{if(P.upgrades[R])return;P.money-=z.price,P.upgrades[R]=!0;for(const V of x)V.applyUpgrades(P.upgrades);R==="road_compactor"&&(M.type==="dozer"||M.type==="loader")&&M.toggleCompactor(),y.playCashChime(),E.toast(`Installed Upgrade: ${z.name}!`,"money")}$(),Ln(h,x,M,P),t.focus()}}});E.setSaveAvailable(ps()),E.updateWeatherButton(P.weather),E.updateCameraButton(rt);const b=new Set(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Tab"]);window.addEventListener("keydown",R=>{if(!A){(R.code==="Enter"||R.code==="Space")&&(R.preventDefault(),wt(ps()));return}if(b.has(R.code)&&R.preventDefault(),y.init(),R.code==="Escape"&&E.fullMapOpen){E.toggleFullMap(!1);return}switch(R.code){case"KeyW":case"ArrowUp":W.forward=!0;break;case"KeyS":case"ArrowDown":W.backward=!0;break;case"KeyA":case"ArrowLeft":W.left=!0;break;case"KeyD":case"ArrowRight":W.right=!0;break;case"KeyE":W.toolUp=!0;break;case"KeyQ":W.toolDown=!0;break;case"KeyR":W.actionPrimary=!0;break;case"KeyT":W.actionSecondary=!0;break;case"KeyG":W.quickLoad=!0;break;case"KeyZ":W.turretLeft=!0;break;case"KeyX":W.turretRight=!0;break;case"ShiftLeft":case"ShiftRight":W.boost=!0;break;case"Digit1":M.setRange(0),y.playHydraulic();break;case"Digit2":M.setRange(1),y.playHydraulic();break;case"Digit3":M.setRange(2),y.playHydraulic();break;case"Digit4":M.setRange(3),y.playHydraulic();break;case"KeyC":Qt();break;case"KeyM":{if(E.toggleFullMap()){const{step:V}=Ot();E.renderFullMap(h,x,M,tt(V),P.stuntRings)}break}case"KeyK":re();break;case"KeyL":M.toggleLights();break;case"Space":M.toggleBrake();break;case"KeyJ":M.type==="dozer"&&(M.autoLevel=!M.autoLevel,M.floatMode=!1,M.autoLevelHeight=M.pos.y+M.bladeOffset,y.playHydraulic());break;case"KeyN":M.type==="dozer"&&(M.floatMode=!M.floatMode,M.autoLevel=!1,y.playHydraulic());break;case"KeyF":qt();break;case"Tab":At();break;case"Backspace":M.resetPosition(h),E.toast(`${M.label} reset!`);break}}),window.addEventListener("keyup",R=>{switch(R.code){case"KeyW":case"ArrowUp":W.forward=!1;break;case"KeyS":case"ArrowDown":W.backward=!1;break;case"KeyA":case"ArrowLeft":W.left=!1;break;case"KeyD":case"ArrowRight":W.right=!1;break;case"KeyE":W.toolUp=!1;break;case"KeyQ":W.toolDown=!1;break;case"KeyR":W.actionPrimary=!1;break;case"KeyT":W.actionSecondary=!1;break;case"KeyG":W.quickLoad=!1;break;case"KeyZ":W.turretLeft=!1;break;case"KeyX":W.turretRight=!1;break;case"ShiftLeft":case"ShiftRight":W.boost=!1;break}}),window.addEventListener("blur",()=>{for(const R of Object.keys(W))W[R]=typeof W[R]=="number"?0:!1}),e.addEventListener("pointerdown",R=>{t.focus(),Z===null&&(Z=R.pointerId,G=!0,at=R.clientX,it=R.clientY)}),window.addEventListener("pointerup",R=>{R.pointerId===Z&&(G=!1,Z=null)}),window.addEventListener("pointermove",R=>{if(!G||R.pointerId!==Z||!A)return;const z=R.clientX-at,V=R.clientY-it;at=R.clientX,it=R.clientY,mt-=z*.006,St=Math.max(.14,Math.min(1.15,St+V*.005))}),e.addEventListener("wheel",R=>{A&&(R.preventDefault(),rt==="overhead"?Vt=Math.max(26,Math.min(95,Vt+R.deltaY*.04)):Pt=Math.max(7,Math.min(42,Pt+R.deltaY*.014)))},{passive:!1});function X(){const R=t.clientWidth||window.innerWidth,z=t.clientHeight||window.innerHeight;r.aspect=R/z,r.updateProjectionMatrix(),n.setSize(R,z,!1)}new ResizeObserver(X).observe(t),window.addEventListener("resize",X),X();function tt(R){var z;return R?R.target(P):(z=P.activeContract)!=null&&z.targetLandmark&&I[P.activeContract.targetLandmark]?I[P.activeContract.targetLandmark]:null}function nt(){var z;const R=x.find(V=>V.type==="pickup");if(R&&!R.discovered&&Math.hypot(M.pos.x-R.pos.x,M.pos.z-R.pos.z)<12){E.setPrompt("Hidden Red Pickup! Press [F] to enter (+$300)");return}if(M.type==="onfoot"){for(const V of x)if(!(V.type==="onfoot"||!V.unlocked)&&Math.hypot(V.pos.x-M.pos.x,V.pos.z-M.pos.z)<8.5){E.setPrompt(`Press [F] to enter ${V.label}`);return}}if(M.type==="hauler"){if(Math.hypot(M.pos.x-I.sandBay.x,M.pos.z-I.sandBay.z)<I.sandBay.radius+2&&M.loadTonnes>.2){E.setPrompt("Inside Sand Bay! Hold [R] to tip bed & get paid");return}if(h.conveyorBuilt&&Math.hypot(M.pos.x-I.sandConveyor.x,M.pos.z-I.sandConveyor.z)<I.sandConveyor.radius&&M.loadTonnes<M.maxLoadTonnes-.3){E.setPrompt("Auto Sand Conveyor loading at 2× speed...");return}const Q=h.getMaterialAt(M.pos.x,M.pos.z);if((Q===lt.SAND||Q===lt.GRAVEL||Q===lt.AZURITE)&&M.loadTonnes<M.maxLoadTonnes-.5){E.setPrompt(`At ${ue[Q].name} pit — use Loader or hold [G] to quick-load`);return}}if(M.type==="loader"&&M.loadTonnes>.2){const V=x.find(Q=>Q.type==="hauler");if(V&&Math.hypot(M.pos.x-V.pos.x,M.pos.z-V.pos.z)<9){E.setPrompt("Near Hauler — hold [T] to dump into Hauler bed");return}}(z=h.boulder)!=null&&z.onSummit&&!P.boulderSummit&&(P.boulderSummit=!0,v.spawnCelebrationBurst(h.boulder.pos.x,h.boulder.pos.y,h.boulder.pos.z)),E.setPrompt("")}function J(R){L<0||(L===0?(M.type==="dozer"&&M.bladeOffset<-.15||P.dirtMoved>.25)&&(L=1,E.updateCoach(1)):L===1?(P.dirtMoved>=2.2||P.treesFelled>=1)&&(L=2,N=2.6,P.onboardingDone=!0,E.updateCoach(2)):L===2&&(N-=R,N<=0&&(L=-1,E.updateCoach(-1))))}window.__DIRT_TOWN__={isWebGLInitialized:()=>!0,autoload:s,getState:()=>{var R;return{playing:A,activeVehicle:M.id,cameraMode:rt,fullMapOpen:E.fullMapOpen,gridRes:h.res,grassTufts:((R=h.grassTuftMesh)==null?void 0:R.count)||0,worldSize:h.size,money:P.money,sandHauled:P.sandHauled,dirtMoved:P.dirtMoved,treesFelled:P.treesFelled,swampWaterLevel:+h.swampWaterLevel.toFixed(2),swampDrained:P.swampDrained,conveyorBuilt:h.conveyorBuilt,completedStages:[...P.completedStages],contractsDone:P.contractsDone,activeContract:P.activeContract,stuntRings:[...P.stuntRings],upgrades:{...P.upgrades},coachStep:L,hasSave:ps(),touchEnabled:E.touchEnabled,pos:{x:+M.pos.x.toFixed(2),y:+M.pos.y.toFixed(2),z:+M.pos.z.toFixed(2)}}},selectVehicle:Ft,cycleCameraMode:Qt,toggleFullMap:R=>{const z=E.toggleFullMap(R);if(z){const{step:V}=Ot();E.renderFullMap(h,x,M,tt(V),P.stuntRings)}return z},setTouch:R=>E.setTouchEnabled(R),saveNow:()=>Ln(h,x,M,P),terrain:h,fleet:x,gameState:P};const Tt=new ja;let ut=0;function Mt(){requestAnimationFrame(Mt);const R=Math.min(.05,Tt.getDelta());ut+=R;for(const V of x)V.unlocked&&V.update(R,W,A&&V===M&&!E.fullMapOpen,h,v,y,x,be,P.weather);h.update(R,ut),v.update(R,h);const z=h.checkSwampDrainage(R,v);if(P.swampDrainPct=h.getSwampDrainPct(),z.justDrained){P.swampDrained=!0,y.playCashChime();const V=I.swampBasin.x,Q=I.swampBasin.z,ft=h.getHeight(V,Q)+1.2;v.spawnCelebrationBurst(V,ft,Q),E.spawnFloatingPopup("SWAMP DRAINED! AZURITE EXPOSED!",new U(V,ft,Q),"ore"),E.toast("MIRE SWAMP DRAINED! Sunken Azurite & Gold Deposit exposed!","money"),$()}if(p.visible){const V=f.attributes.position.array,Q=A?M.pos.x:I.yard.x,ft=A?M.pos.z:I.yard.z;for(let ct=0;ct<u;ct++)V[ct*3+1]-=28*R,V[ct*3+1]<0&&(V[ct*3]=Q+(Math.random()-.5)*70,V[ct*3+1]=22+Math.random()*8,V[ct*3+2]=ft+(Math.random()-.5)*70);f.attributes.position.needsUpdate=!0}if(A){se(),B(R),J(R),D+=R,D>=12&&(D=0,Ln(h,x,M,P)),T+=R,T>=5&&(T=0,$());const{stage:V,step:Q}=Ot(),ft=tt(Q),ct=P.activeContract?lr(P.activeContract,P):null;if(ft){h.setWaypoint(ft.x,ft.z,!0);const Wt=Math.hypot(ft.x-M.pos.x,ft.z-M.pos.z);g.visible=Wt>6.5&&rt!=="cab",g.position.set(M.pos.x,M.pos.y+4.8+Math.sin(ut*4)*.22,M.pos.z),g.rotation.y=Math.atan2(ft.x-M.pos.x,ft.z-M.pos.z),E.renderGuideBanner(V,Q,Wt,M,x,P.activeContract,ct)}else h.setWaypoint(0,0,!1),g.visible=!1,E.renderGuideBanner(null,null,0,M,x,P.activeContract,ct);const Ut=M.pos,Bt=rt==="cab"?66:rt==="overhead"?48:55;if(Math.abs(r.fov-Bt)>.2&&(r.fov+=(Bt-r.fov)*Math.min(1,R*8),r.updateProjectionMatrix()),rt==="cab"){M.root.updateMatrixWorld(!0);const Wt=M.getCabCameraPose();Et.copy(Wt.eye),It.copy(Wt.look),Wt.node.localToWorld(Et),Wt.node.localToWorld(It),r.position.copy(Et),r.lookAt(It)}else if(rt==="overhead"){xt.lerp(new U(Ut.x,Ut.y+1,Ut.z),Math.min(1,R*7));const Wt=new U(xt.x,xt.y+Vt,xt.z+Vt*.22);r.position.lerp(Wt,Math.min(1,R*8)),r.lookAt(xt)}else{const Wt=M.yaw+Math.PI+mt;xt.lerp(new U(Ut.x,Ut.y+2.3,Ut.z),Math.min(1,R*8));const O=Math.cos(St)*Pt,ht=new U(xt.x+Math.sin(Wt)*O,xt.y+Math.sin(St)*Pt+1.5,xt.z+Math.cos(Wt)*O),K=h.getHeight(ht.x,ht.z)+1.2;ht.y<K&&(ht.y=K),r.position.lerp(ht,Math.min(1,R*9)),r.lookAt(xt)}a.position.set(Ut.x+48,78,Ut.z+36),a.target.position.copy(Ut),a.target.updateMatrixWorld(),E.renderFleetBar(x,M),E.renderMachineCard(M),E.renderCampaignCard(P,x,(V==null?void 0:V.id)||null),E.renderTouchActions(M),E.renderMinimap(h,x,M,ft,P.stuntRings),E.fullMapOpen&&(S++,S%5===0&&E.renderFullMap(h,x,M,ft,P.stuntRings)),E.updateFloatingPopups(R,r,t.clientWidth||window.innerWidth,t.clientHeight||window.innerHeight),nt()}else{const V=ut*.12;r.position.set(I.yard.x+Math.cos(V)*52,26+Math.sin(ut*.3)*3,I.yard.z+Math.sin(V)*52),r.lookAt(I.yard.x+18,3.5,I.yard.z-4),g.visible=!1,h.setWaypoint(0,0,!1)}n.render(i,r)}return s&&Ci("ready",{autoload:!0,webglInitialized:!0}),Mt(),ms={startPlay:wt},ms}export{Ku as bootGame,Ci as emitIframeEvent};
