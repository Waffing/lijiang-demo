const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./expedition-5l1FwosG.js","./three-webgl-BjvUc4ad.js","./three-core-CIPvS1nK.js","./react-ByZNCTxf.js"])))=>i.map(i=>d[i]);
import{R as io,j as M,r as ht,c as _n}from"./react-ByZNCTxf.js";import{P as Tn,W as zn}from"./three-webgl-BjvUc4ad.js";import{c6 as kn,e as q,c7 as St,c8 as Mt,c9 as Et,ca as ko,g as fe,cb as Cn,al as Xo,cc as de,cd as pe,ar as Qe,C as he,s as we,P as Zo,M as _e,V as Pe,a as ft,H as xt,aq as Fe,bD as Gt,as as Je,u as Ko,ce as Ee,cf as Yt,cg as An,ch as mo,ci as Qo,cj as Tt,ck as $o,a7 as jt,cl as go,S as Nt,v as Jo,a9 as Lt,L as vo,cm as vt,D as et,cn as Pn,co as uo,cp as _t,cq as en,a6 as tn,cr as ho,cs as dt,ct as bt,aA as Kt,n as xo,m as on,ah as Dn,O as nn,cu as yo,t as sn,cv as an,B as Rn,cw as rn,F as ln,bO as En,d as jn,i as Nn,cx as cn,aK as Ln,an as un,ao as hn,cy as Ut,cz as Fn,cA as Un,cB as Bn,cC as Co,cD as Ao,cE as In,cF as Po,cG as Wn,cH as dn,by as fn,cI as On,b as Hn,aT as Vn,bY as qn,bX as Gn,bW as Yn,bV as Xn,bU as pn,bT as Zn,bS as Kn,bB as Qn,cJ as $n,bR as Jn,cK as es,cL as ts,cM as os,cN as ns,cO as ss}from"./three-core-CIPvS1nK.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&a(i)}).observe(document,{childList:!0,subtree:!0});function n(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function a(o){if(o.ep)return;o.ep=!0;const s=n(o);fetch(o.href,s)}})();const Do=t=>{let e;const n=new Set,a=(c,h)=>{const u=typeof c=="function"?c(e):c;if(!Object.is(u,e)){const g=e;e=h??(typeof u!="object"||u===null)?u:Object.assign({},e,u),n.forEach(p=>p(e,g))}},o=()=>e,l={setState:a,getState:o,getInitialState:()=>r,subscribe:c=>(n.add(c),()=>n.delete(c))},r=e=t(a,o,l);return l},is=(t=>t?Do(t):Do),as=t=>t;function Oe(t,e=as){const n=io.useSyncExternalStore(t.subscribe,io.useCallback(()=>e(t.getState()),[t,e]),()=>e(t.getInitialState()));return io.useDebugValue(n),n}const Ro={type:"change"},bo={type:"start"},mn={type:"end"},Bt=new Cn,Eo=new Xo,rs=Math.cos(70*de.DEG2RAD),Se=new q,Ie=2*Math.PI,ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ao=1e-6;class ls extends kn{constructor(e,n=null){super(e,n),this.state=ce.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:St.ROTATE,MIDDLE:St.DOLLY,RIGHT:St.PAN},this.touches={ONE:Mt.ROTATE,TWO:Mt.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new Et,this._lastTargetPosition=new q,this._quat=new Et().setFromUnitVectors(e.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ko,this._sphericalDelta=new ko,this._scale=1,this._panOffset=new q,this._rotateStart=new fe,this._rotateEnd=new fe,this._rotateDelta=new fe,this._panStart=new fe,this._panEnd=new fe,this._panDelta=new fe,this._dollyStart=new fe,this._dollyEnd=new fe,this._dollyDelta=new fe,this._dollyDirection=new q,this._mouse=new fe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=us.bind(this),this._onPointerDown=cs.bind(this),this._onPointerUp=hs.bind(this),this._onContextMenu=xs.bind(this),this._onMouseWheel=ps.bind(this),this._onKeyDown=ms.bind(this),this._onTouchStart=gs.bind(this),this._onTouchMove=vs.bind(this),this._onMouseDown=ds.bind(this),this._onMouseMove=fs.bind(this),this._interceptControlDown=ys.bind(this),this._interceptControlUp=bs.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ro),this.update(),this.state=ce.NONE}update(e=null){const n=this.object.position;Se.copy(n).sub(this.target),Se.applyQuaternion(this._quat),this._spherical.setFromVector3(Se),this.autoRotate&&this.state===ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let a=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(a)&&isFinite(o)&&(a<-Math.PI?a+=Ie:a>Math.PI&&(a-=Ie),o<-Math.PI?o+=Ie:o>Math.PI&&(o-=Ie),a<=o?this._spherical.theta=Math.max(a,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(a+o)/2?Math.max(a,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const i=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=i!=this._spherical.radius}if(Se.setFromSpherical(this._spherical),Se.applyQuaternion(this._quatInverse),n.copy(this.target).add(Se),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let i=null;if(this.object.isPerspectiveCamera){const l=Se.length();i=this._clampDistance(l*this._scale);const r=l-i;this.object.position.addScaledVector(this._dollyDirection,r),this.object.updateMatrixWorld(),s=!!r}else if(this.object.isOrthographicCamera){const l=new q(this._mouse.x,this._mouse.y,0);l.unproject(this.object);const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=r!==this.object.zoom;const c=new q(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),i=Se.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;i!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(i).add(this.object.position):(Bt.origin.copy(this.object.position),Bt.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Bt.direction))<rs?this.object.lookAt(this.target):(Eo.setFromNormalAndCoplanarPoint(this.object.up,this.target),Bt.intersectPlane(Eo,this.target))))}else if(this.object.isOrthographicCamera){const i=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),i!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>ao||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ao||this._lastTargetPosition.distanceToSquared(this.target)>ao?(this.dispatchEvent(Ro),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ie/60*this.autoRotateSpeed*e:Ie/60/60*this.autoRotateSpeed}_getZoomScale(e){const n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){Se.setFromMatrixColumn(n,0),Se.multiplyScalar(-e),this._panOffset.add(Se)}_panUp(e,n){this.screenSpacePanning===!0?Se.setFromMatrixColumn(n,1):(Se.setFromMatrixColumn(n,0),Se.crossVectors(this.object.up,Se)),Se.multiplyScalar(e),this._panOffset.add(Se)}_pan(e,n){const a=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;Se.copy(o).sub(this.target);let s=Se.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/a.clientHeight,this.object.matrix),this._panUp(2*n*s/a.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/a.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/a.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const a=this.domElement.getBoundingClientRect(),o=e-a.left,s=n-a.top,i=a.width,l=a.height;this._mouse.x=o/i*2-1,this._mouse.y=-(s/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Ie*this._rotateDelta.x/n.clientHeight),this._rotateUp(Ie*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ie*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ie*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ie*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ie*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),a=.5*(e.pageX+n.x),o=.5*(e.pageY+n.y);this._rotateStart.set(a,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),a=.5*(e.pageX+n.x),o=.5*(e.pageY+n.y);this._panStart.set(a,o)}}_handleTouchStartDolly(e){const n=this._getSecondPointerPosition(e),a=e.pageX-n.x,o=e.pageY-n.y,s=Math.sqrt(a*a+o*o);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const a=this._getSecondPointerPosition(e),o=.5*(e.pageX+a.x),s=.5*(e.pageY+a.y);this._rotateEnd.set(o,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Ie*this._rotateDelta.x/n.clientHeight),this._rotateUp(Ie*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),a=.5*(e.pageX+n.x),o=.5*(e.pageY+n.y);this._panEnd.set(a,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const n=this._getSecondPointerPosition(e),a=e.pageX-n.x,o=e.pageY-n.y,s=Math.sqrt(a*a+o*o);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const i=(e.pageX+n.x)*.5,l=(e.pageY+n.y)*.5;this._updateZoomParameters(i,l)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new fe,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){const n=e.deltaMode,a={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:a.deltaY*=16;break;case 2:a.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(a.deltaY*=10),a}}function cs(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t)))}function us(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function hs(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(mn),this.state=ce.NONE;break;case 1:const e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function ds(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case St.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=ce.DOLLY;break;case St.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=ce.ROTATE}break;case St.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=ce.PAN}break;default:this.state=ce.NONE}this.state!==ce.NONE&&this.dispatchEvent(bo)}function fs(t){switch(this.state){case ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function ps(t){this.enabled===!1||this.enableZoom===!1||this.state!==ce.NONE||(t.preventDefault(),this.dispatchEvent(bo),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(mn))}function ms(t){this.enabled!==!1&&this._handleKeyDown(t)}function gs(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case Mt.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(t),this.state=ce.TOUCH_ROTATE;break;case Mt.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(t),this.state=ce.TOUCH_PAN;break;default:this.state=ce.NONE}break;case 2:switch(this.touches.TWO){case Mt.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=ce.TOUCH_DOLLY_PAN;break;case Mt.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=ce.TOUCH_DOLLY_ROTATE;break;default:this.state=ce.NONE}break;default:this.state=ce.NONE}this.state!==ce.NONE&&this.dispatchEvent(bo)}function vs(t){switch(this._trackPointer(t),this.state){case ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=ce.NONE}}function xs(t){this.enabled!==!1&&t.preventDefault()}function ys(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function bs(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const $e=-1740,nt=1250,ws=0,yt=(t,e=0,n=1)=>Math.min(n,Math.max(e,t));function xe(t,e,n){const a=yt((n-t)/(e-t));return a*a*(3-2*a)}function qe(t){return()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)}const Ms=qe(201998),It=Float32Array.from({length:65536},Ms);function ie(t,e){const n=Math.floor(t),a=Math.floor(e);let o=t-n,s=e-a;o*=o*(3-2*o),s*=s*(3-2*s);const i=(a&255)<<8,l=(a+1&255)<<8,r=It[i+(n&255)],c=It[l+(n&255)];return(r+(It[i+(n+1&255)]-r)*o)*(1-s)+(c+(It[l+(n+1&255)]-c)*o)*s}const De=t=>64*Math.sin(t*.0059+.45)+38*Math.sin(t*.011-.55)+465*xe(-970,-1630,t),Dt=t=>86+14*Math.sin(t*.0081+1.1)+7*Math.sin(t*.015-.4)+5*(ie(t*.037,17)-.5)+2*(ie(t*.104,9)-.5)+xe(5,28,Math.abs(t-185))*(6.8*(ie(t*.083,21)-.5)+2.7*(ie(t*.184,37)-.5)),ve=(t,e)=>De(t)+e*Dt(t),gn=(t,e)=>Math.abs(t-De(e))-Dt(e);function Xt(t,e,n){const a=Math.abs(n-185)<10&&t>-19&&e<De(n)?.34*xe(0,1.8,-t)*(1-xe(9,19,-t))*(1-xe(3,10,Math.abs(n-185))):0;return-6.4*Math.pow(xe(0,64,-t),.72)-Math.min(1,-t/5)*(.14+.7*ie(e*.08,n*.055))-a}const vn=[],ke=qe(1947);function Ot(t,e,n,a,o){const s=(ke()-.5)*.73,i=ke()*18;vn.push({x:t,z:e,h:n,rx:a,rz:o,lean:s,phase:i,core:.33+ke()*.24,steep:3+ke()*2.95,axisX:Math.cos(i),axisZ:Math.sin(i)})}for(const t of[[-168,-94,132,99,98],[-221,-153,167,116,114],[-240,-234,144,103,101],[-158,-305,119,82,102],[-140,-443,156,92,94],[-85,-580,130,83,88],[103,-188,177,103,106],[147,-248,212,108,121],[203,-296,183,111,109],[92,-367,126,86,111],[108,-512,149,104,126],[-205,167,168,122,157],[286,89,179,123,143],[269,169,130,93,109],[-174,356,137,131,141],[33,-748,138,76,94],[-28,-834,165,90,105]])Ot(t[0],t[1],t[2],t[3],t[4]);for(const t of[-1,1]){for(let e=$e-100;e<nt+150;e+=76+ke()*101){const n=145+ke()*365;Ot(ve(e,t)+t*n,e,92+ke()*170,92+ke()*96,102+ke()*106),(e<-820||e>445)&&Ot(ve(e,t)+t*(65+ke()*43),e+32,74+ke()*105,83+ke()*73,77+ke()*75)}for(let e=$e-60;e<nt+90;e+=142+ke()*139)Ot(t*(590+ke()*420),e,150+ke()*235,160+ke()*145,160+ke()*123)}const Ht=new Map;for(const t of vn){const e=t.rz*1.55+65;for(let n=Math.floor((t.z-e)/100);n<=Math.floor((t.z+e)/100);n++)Ht.has(n)||Ht.set(n,[]),Ht.get(n).push(t)}function Ve(t,e){const n=gn(t,e);if(n<0)return Xt(n,t,e);const a=xe(0,78,n),o=ie(t*.012+4,e*.011),s=ie(t*.082,e*.087),i=11+31*ie(e*.014,Math.sign(t-De(e))*57)+19*ie(t*.025+24,e*.021),l=xe(0,2.6,n)*(1-xe(4,12,n))*(.15+.82*ie(t*.23,e*.18)),r=(1-Math.exp(-n*.055))*(.52+1.75*o)+a*(3+12*o+1.4*s)+l;if(n<3)return r;const c=t+33*(ie(t*.018,e*.014)-.5)+11*(ie(t*.041,e*.034)-.5),h=e+28*(ie(t*.015+13,e*.019)-.5)+9*(ie(t*.053,e*.045)-.5);let u=0;for(const b of Ht.get(Math.floor(e/100))??[]){if(Math.abs(c-b.x)>b.rx*1.65)continue;const S=(h-b.z)/b.rz,D=(c-b.x)/b.rx+S*b.lean;let F=Math.sqrt(D*D+S*S);if(F>1.4)continue;const _=Math.atan2(S,D);F*=1+.1*Math.sin(3*_+b.phase)+.057*Math.sin(5*_-b.phase);const A=D*b.axisX+S*b.axisZ,k=S*b.axisX-D*b.axisZ,R=Math.hypot(A*1.08,k*.91),P=1/(1+Math.pow(F/b.core,b.steep)),y=1-.17*xe(.045,.59,R)+.048*A-.038*xe(.11,.39,Math.abs(k+.06)),E=Math.hypot((A-.39)*1.07,(k+.12)*1.31),B=(.48+.26*Math.abs(b.axisZ))/(1+Math.pow(E/(b.core*.72),4.6)),W=Math.max(0,1-Math.abs(P*y-B)/.15),K=b.h*(Math.max(P*y,B)+.038*W*W+.075*(1-xe(.08,.87,F)))*(1-xe(.97,1.4,F)),se=Math.max(0,1-Math.abs(K-u)/9);u=Math.max(u,K)+se*se*2.25}const g=(1-Math.abs(2*ie(t*.051,e*.045)-1))*.65+(1-Math.abs(2*s-1))*.35,p=(u+t*.083-e*.056)*.29+3*o,m=Math.tanh(2.5*Math.sin(p))+.38*Math.sin(p*.48+.8),f=xe(i*.6,i+23,n),v=1-.52*xe(.82,.99,u/(u+12));return r+f*(u+v*((g-.5)*Math.min(19,u*.2)+(o-.5)*Math.min(21,u*.17))+m*Math.min(2.35,u*.016))}function Ss(){const s=new Float32Array(77741);for(let l=0;l<269;l++)for(let r=0;r<289;r++)s[l*289+r]=Ve(-1728+r*12,-1848+l*12);function i(l,r){const c=yt((l- -1728)/12,0,287.99),h=yt((r- -1848)/12,0,269-1.01),u=Math.floor(c),g=Math.floor(h),p=c-u,m=h-g,f=g*289+u;return(s[f]*(1-p)+s[f+1]*p)*(1-m)+(s[f+289]*(1-p)+s[f+289+1]*p)*m}return l=>{const r=l.getAttribute("position"),c=new Float32Array(r.count*2);for(let h=0;h<r.count;h++){const u=r.getX(h),g=r.getZ(h),p=r.getY(h);for(const[m,f]of[[0,-1],[1,1]]){let v=-.35;for(const b of[16,36,72,137,239])v=Math.max(v,(i(u+f*b*.62,g-b*.785)-p-1.8)/b);c[h*2+m]=yt(v,-.35,3)}}l.setAttribute("horizon",new pe(c,2))}}function Pt(t,e,n,a=!1){const o=new Float32Array(t*e*3),s=[];for(let l=0;l<t;l++)for(let r=0;r<e;r++){const c=l*e+r;if(o.set(n(r,l),c*3),l&&r){const h=c-e-1,u=c-e,g=c-1;a?s.push(h,u,g,u,c,g):s.push(h,g,u,u,g,c)}}const i=new Qe;return i.setAttribute("position",new pe(o,3)),i.setIndex(s),i.computeVertexNormals(),i.computeBoundingSphere(),i}const jo=[{id:"classic",name:"黄布倒影"},{id:"low",name:"浅滩镜影"},{id:"pass",name:"群峰落照"},{id:"aerial",name:"峰林航拍"},{id:"portrait",name:"渔筏近景"}],wo={mode:"classic",shot:"classic",bow:!1};function _s(t,e,n){const a=new ls(t,e);a.enabled=!1,a.enableDamping=!0,a.dampingFactor=.085,a.minDistance=3,a.maxDistance=560,a.maxPolarAngle=Math.PI*.496,a.zoomSpeed=.78,a.panSpeed=.72;const o=new q,s=new q,i=new q,l=new q,r={...wo};let c=43;function h(){const m=t.aspect<.9,f=m?12:0;if(r.mode==="ride"){r.bow?(o.set(.04,1.43,3.71),s.set(0,3.85,48)):(o.set(-6.3,4.45,-11.4),s.set(.1,1.7,3.7)),n.localToWorld(o),n.localToWorld(s),c=(r.bow?55:45)+f;return}switch(r.shot){case"classic":o.set(De(270)-17+(m?7.8:0),6.4,270),s.set(-10+(m?17.5:0),35,-265),c=52+f;break;case"low":o.set(ve(185,-1)+3.1,2.45,185),s.set(1.9670913525,.78,145),c=63+f;break;case"pass":o.set(De(326)-31,12,326),s.set(25,47,-285),c=41+f;break;case"aerial":o.set(De(557)+15,445,557),s.set(De(-65),12,-65),c=64+f;break;case"portrait":o.set(-9.8,3.55,3.35),s.set(0,1.03,-.2),n.localToWorld(o),n.localToWorld(s),c=45+f;break}}function u(m,f){m.z=yt(m.z,-1080,890),m.x=yt(m.x,De(m.z)-520,De(m.z)+520),m.y=Math.max(f,m.y,Ve(m.x,m.z)+f)}function g(m,f=!1){if(r.mode==="orbit"){a.update(),u(a.target,.38),u(t.position,1.05),t.lookAt(a.target),i.copy(a.target);return}h();const v=f?1:1-Math.exp(-m*2.6);t.position.lerp(o,v),u(t.position,.72),i.lerp(s,v),t.lookAt(i);const b=de.lerp(t.fov,c,v);Math.abs(b-t.fov)>1e-4&&(t.fov=b,t.updateProjectionMatrix())}function p(m){if(m.mode==="orbit"&&r.mode!=="orbit"){t.getWorldDirection(l);const f=Math.min(115,Math.max(19,t.position.distanceTo(i)));a.target.copy(t.position).addScaledVector(l,f),u(a.target,.4)}Object.assign(r,m),a.enabled=m.mode==="orbit"}return g(1,!0),{update:g,change:p,dispose:()=>a.dispose()}}const Vt=[{id:"mist",label:"烟雨",name:"烟雨漓江",hour:6.3,fog:1},{id:"clear",label:"晴空",name:"晴空碧水",hour:10,fog:.3},{id:"sunset",label:"晚霞",name:"漓江晚霞",hour:17.85,fog:.7},{id:"night",label:"渔火",name:"月夜渔火",hour:21.5,fog:.85}],rt=[{hour:6.3,top:8493474,low:14340024,haze:11584193,key:16769723,light:1.38,air:.00153,night:0,dusk:.1},{hour:10,top:2588110,low:12968686,haze:9943499,key:16774628,light:3.32,air:.00158,night:0,dusk:0},{hour:14,top:4558288,low:13230574,haze:10403282,key:16771792,light:3.14,air:.00172,night:0,dusk:0},{hour:17.85,top:7699347,low:15647123,haze:10528946,key:16759936,light:1.73,air:.00126,night:0,dusk:1},{hour:19.45,top:3753572,low:12943482,haze:7829892,key:15707027,light:.62,air:.00125,night:.55,dusk:.58},{hour:21.5,top:1320257,low:6519697,haze:5269627,key:12573434,light:.29,air:.00132,night:1,dusk:0},{hour:29,top:3360605,low:12034967,haze:8689051,key:13746099,light:.48,air:.00155,night:.65,dusk:.1}];function Ts(){return{uTime:{value:0},uSkyTop:{value:new he},uHorizon:{value:new he},uHaze:{value:new he},uSunColor:{value:new he},uSun:{value:new q},uLight:{value:1},uDensity:{value:.001},uNight:{value:0},uDusk:{value:0},uRain:{value:1},uWind:{value:1},uWave:{value:1}}}const zs=new he;function No(t,e,n,a){let o=e;o<5&&(o+=24);let s=rt[0],i=rt[0];if(o<6.3)s={...rt.at(-1),hour:5},i=rt[0];else for(let m=1;m<rt.length;m++)if(o<=rt[m].hour){s=rt[m-1],i=rt[m];break}const l=xe(0,1,yt((o-s.hour)/(i.hour-s.hour||1))),r=(m,f)=>m+(f-m)*l,c=(m,f,v)=>m.setHex(f).lerp(zs.setHex(v),l);c(t.uSkyTop.value,s.top,i.top),c(t.uHorizon.value,s.low,i.low),c(t.uHaze.value,s.haze,i.haze),c(t.uSunColor.value,s.key,i.key),t.uNight.value=r(s.night,i.night),t.uDusk.value=r(s.dusk,i.dusk),t.uRain.value=n,t.uLight.value=r(s.light,i.light),t.uDensity.value=r(s.air,i.air)*a;const h=Math.max(0,Math.sin((e-5.7)*Math.PI/13)),u=t.uNight.value,g=xe(6.3,9.5,e)*(1-xe(13,17.85,e)),p=-.29*Math.cos((e-6)*.18)+.74*Math.sin((e-6)*.25)+1.19*g;t.uSun.value.set(p*(1-u)+.19*u,.105+h*.64+.16*u+.56*g,-1).normalize()}const ks={gravel:{hz:1010,q:.77,time:.14,gain:.19},wet:{hz:735,q:.93,time:.24,gain:.22},rock:{hz:338,q:.72,time:.135,gain:.19},stroke:{hz:920,q:.79,time:.29,gain:.21},splash:{hz:1420,q:.52,time:.58,gain:.32},gear:{hz:2750,q:2.5,time:.16,gain:.13},cloth:{hz:1530,q:.91,time:.19,gain:.095},grip:{hz:1870,q:.86,time:.12,gain:.22},shoe:{hz:264,q:.82,time:.115,gain:.32},piton:{hz:2380,q:2.4,time:.11,gain:.23},pebble:{hz:1120,q:1.75,time:.105,gain:.23},chalk:{hz:2350,q:.55,time:.2,gain:.24},breath:{hz:690,q:.77,time:.59,gain:.44},summit:{hz:460,q:.54,time:.6,gain:.06},rope:{hz:430,q:.82,time:.42,gain:.32}};class Lo{constructor(e,n,a){this.ctx=e,this.output=n,this.noise=a,this.motor=e.createOscillator(),this.harmonics=e.createOscillator(),this.filter=e.createBiquadFilter(),this.motorGain=e.createGain(),this.motor.type="triangle",this.harmonics.type="sawtooth",this.motor.frequency.value=42,this.harmonics.frequency.value=83,this.filter.type="lowpass",this.filter.frequency.value=96,this.filter.Q.value=.8,this.motorGain.gain.value=0,this.motor.connect(this.filter),this.harmonics.connect(this.filter),this.filter.connect(this.motorGain).connect(n),this.motor.start(),this.harmonics.start(),this.jet=this.wash(670,.61),this.skid=this.wash(1470,.79),this.foliage=this.wash(2260,1.1),this.wind=this.wash(690,.63)}ctx;output;noise;motor;harmonics;motorGain;filter;jet;skid;foliage;wind;wash(e,n){const a=this.ctx.createBufferSource(),o=this.ctx.createBiquadFilter(),s=this.ctx.createGain();return a.buffer=this.noise,a.loop=!0,o.type="bandpass",o.frequency.value=e,o.Q.value=n,s.gain.value=0,a.connect(o).connect(s).connect(this.output),a.start(e%2.7),s}frame(e){const n=this.ctx.currentTime,a=e.engine;this.motorGain.gain.setTargetAtTime(a*.105,n,.12),this.motor.frequency.setTargetAtTime(40+115*a,n,.12),this.harmonics.frequency.setTargetAtTime(80+228*a,n,.12),this.filter.frequency.setTargetAtTime(104+a*715,n,.15),this.jet.gain.setTargetAtTime(e.jet*.32,n,.14),this.skid.gain.setTargetAtTime(e.skid*.33,n,.084),this.foliage.gain.setTargetAtTime(e.foliage*.19,n,.095),this.wind.gain.setTargetAtTime((e.wind??0)*.65,n,.46)}sound(e,n){if(this.ctx.state!=="running"||n<=0)return;const{ctx:a}=this,o=a.currentTime,s=ks[e],i=a.createBufferSource(),l=a.createBiquadFilter(),r=a.createGain(),c=s.time*(.8+Math.random()*.32);if(i.buffer=this.noise,i.playbackRate.value=.93+Math.random()*.15,l.type="bandpass",l.Q.value=s.q,l.frequency.setValueAtTime(s.hz*(.92+.16*Math.random()),o),l.frequency.exponentialRampToValueAtTime(s.hz*.56,o+c),r.gain.setValueAtTime(1e-5,o),r.gain.linearRampToValueAtTime(s.gain*n,o+.014),r.gain.exponentialRampToValueAtTime(1e-5,o+c),i.connect(l).connect(r).connect(this.output),i.start(o,Math.random()*Math.max(0,this.noise.duration-c-.05),c),i.onended=()=>{i.disconnect(),l.disconnect(),r.disconnect()},e==="gear"||e==="piton"||e==="summit"||e==="pebble"){const h=e==="summit"?[293.66,440,587.33,659.25]:e==="piton"?[1648,2918,4495,1648]:e==="pebble"?[771,1152]:[1468,2093,3140];for(const[u,g]of h.entries()){const p=a.createOscillator(),m=a.createGain(),f=o+(e==="summit"?u*.14:e==="piton"&&u===3?.16:u*.014),v=e==="summit"?2.9:e==="piton"?.48:.1+u*.04;p.frequency.value=g*(.92+.16*Math.random()),p.type="sine",m.gain.setValueAtTime((e==="summit"?.103:e==="piton"?.13:.045)*n/(1+u*.9),f),m.gain.exponentialRampToValueAtTime(1e-5,f+v),p.connect(m).connect(this.output),p.start(f),p.stop(f+v+.02),p.onended=()=>{p.disconnect(),m.disconnect()}}}}}class Cs{ctx=new AudioContext;volume=this.ctx.createGain();rain=this.ctx.createGain();wind=this.ctx.createGain();water=this.ctx.createGain();noise;expedition;timer=0;night=!1;constructor(){const e=this.ctx,n=e.createBuffer(1,e.sampleRate*4,e.sampleRate),a=n.getChannelData(0);this.noise=n;let o=0;for(let l=0;l<a.length;l++)o=(o+Math.random()*.09-.045)/1.034,a[l]=o*3.1;this.volume.gain.value=.47,this.volume.connect(e.destination);const s=(l,r,c,h,u)=>{const g=e.createBufferSource(),p=e.createBiquadFilter(),m=e.createOscillator(),f=e.createGain();g.buffer=n,g.loop=!0,p.type=r,p.frequency.value=l,p.Q.value=.58,m.frequency.value=u,f.gain.value=h,m.connect(f).connect(p.frequency),g.connect(p).connect(c).connect(this.volume),g.start(Math.random()*.15),m.start()};this.water.gain.value=.33,this.wind.gain.value=.18,this.rain.gain.value=.16,s(740,"bandpass",this.water,270,.17),s(430,"lowpass",this.wind,105,.075),s(1400,"highpass",this.rain,180,.32);const i=()=>{if(this.ctx.state==="running"&&!this.night){const l=e.currentTime;for(let r=0;r<2;r++){const c=e.createOscillator(),h=e.createGain(),u=l+r*.19;c.type="sine",c.frequency.setValueAtTime(1900+r*360,u),c.frequency.exponentialRampToValueAtTime(2870+r*140,u+.068),c.frequency.exponentialRampToValueAtTime(2010,u+.15),h.gain.setValueAtTime(1e-5,u),h.gain.exponentialRampToValueAtTime(.042,u+.035),h.gain.exponentialRampToValueAtTime(1e-5,u+.16),c.connect(h).connect(this.volume),c.start(u),c.stop(u+.17),c.onended=()=>{c.disconnect(),h.disconnect()}}}this.timer=window.setTimeout(i,6800+Math.random()*8200)};this.timer=window.setTimeout(i,1800)}async enable(e){e?await this.ctx.resume():await this.ctx.suspend()}weather(e,n){this.night=n,this.rain.gain.setTargetAtTime(e?.32:.004,this.ctx.currentTime,.6)}gameplay(e){this.expedition??=new Lo(this.ctx,this.volume,this.noise),this.expedition.frame(e)}gameplaySound(e,n){this.ctx.state==="running"&&(this.expedition??=new Lo(this.ctx,this.volume,this.noise),this.expedition.sound(e,n))}dispose(){clearTimeout(this.timer),this.ctx.close()}}const As={mist:"M3 12c.5-2.3 2-3.5 4.1-3.5C8 5.8 9.7 4.6 12 4.6c3 0 5 2 5.3 4.4 2.1 0 3.5 1.1 3.8 3M3 15h12m2 0h4M6 18.5h12",clear:"M12 3v2.2m0 13.6V21M3 12h2.3m13.4 0H21M5.7 5.7l1.6 1.6m9.4 9.4 1.6 1.6m0-12.6-1.6 1.6m-9.4 9.4-1.6 1.6M16.4 12a4.4 4.4 0 1 1-8.8 0 4.4 4.4 0 0 1 8.8 0",sunset:"M3 15h18M6.5 14.8a5.5 5.5 0 0 1 11 0M12 4.2v2.5M4 8l2 1.5m14-1.5-2 1.5M5 18.5h14",night:"M18.9 14.7A7.4 7.4 0 0 1 9.4 5a7.9 7.9 0 1 0 9.5 9.7ZM17.1 3.8v4.4m-2.2-2.2h4.4",sound:"M4 10h3.1L12 6v12l-4.9-4H4zM15.5 8.8a4.5 4.5 0 0 1 0 6.4m2.8-9.1a8.4 8.4 0 0 1 0 11.8",mute:"M4 10h3.1L12 6v12l-4.9-4H4zM16 9l5 6m0-6-5 6",sliders:"M4 7h5m4 0h7M4 17h9m4 0h3M11 4.7a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 0 1 0-4.6Zm4 10a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 0 1 0-4.6Z",focus:"M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4",camera:"M3.5 7.5h4l1.3-2.4h6.3l1.4 2.4h4v11h-17zM15.4 12.6a3.4 3.4 0 1 1-6.8 0 3.4 3.4 0 0 1 6.8 0",boat:"M3 14h18l-3.9 4.3H7.4zM7 14V8.7h9.7l1.5 5.3M4.5 8.6l5.9-3.2 7.3 3.2M3 20c2 1 4.1 1 6.2 0 2.2 1 4.3 1 6.5 0 1.8.9 3.3 1 5.3 0",orbit:"M20.8 9.6c1 2.4-2.3 6.3-7.3 8.8S3.3 21 2.7 18.7s2.2-6.3 7.2-8.7 9.8-2.7 10.9-.4ZM14.2 6.5c-1-2-2.2-3.1-3.5-2.8C8 4.3 7.5 10.3 9.2 16.1c.7 2.2 1.6 3.9 2.6 5",down:"m6.5 9 5.5 5.5L17.5 9",check:"m5 12 4.2 4.2L19 6.5",time:"M12 5v7l4 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0",close:"m6 6 12 12M18 6 6 18",explore:"m14.8 14.8-7.1 1.5 1.5-7.1 7.1-1.5-1.5 7.1ZM21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0",return:"m9 6-5 5 5 5m-5-5h11a4 4 0 0 1 4 4v3"};function We({name:t,size:e=20}){return M.jsx("svg",{"aria-hidden":"true",width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.55",strokeLinecap:"round",strokeLinejoin:"round",children:M.jsx("path",{d:As[t]})})}const Ps="modulepreload",Ds=function(t,e){return new URL(t,e).href},Fo={},Rs=function(e,n,a){let o=Promise.resolve();if(n&&n.length>0){let c=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(g=>({status:"fulfilled",value:g}),g=>({status:"rejected",reason:g}))))};const i=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),r=l?.nonce||l?.getAttribute("nonce");o=c(n.map(h=>{if(h=Ds(h,a),h in Fo)return;Fo[h]=!0;const u=h.endsWith(".css"),g=u?'[rel="stylesheet"]':"";if(a)for(let m=i.length-1;m>=0;m--){const f=i[m];if(f.href===h&&(!u||f.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${g}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":Ps,u||(p.as="script"),p.crossOrigin="",p.href=h,r&&p.setAttribute("nonce",r),document.head.appendChild(p),u)return new Promise((m,f)=>{p.addEventListener("load",m),p.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${h}`)))})}))}function s(i){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=i,window.dispatchEvent(l),!l.defaultPrevented)throw i}return o.then(i=>{for(const l of i||[])l.status==="rejected"&&s(l.reason);return e().catch(s)})};class Qt extends we{constructor(e,n={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Zo;const a=this,o=n.color!==void 0?new he(n.color):new he(8355711),s=n.textureWidth||512,i=n.textureHeight||512,l=n.clipBias||0,r=n.shader||Qt.ReflectorShader,c=n.multisample!==void 0?n.multisample:4,h=new Xo,u=new q,g=new q,p=new q,m=new _e,f=new q(0,0,-1),v=new Pe,b=new q,S=new q,D=new Pe,F=new _e,_=this.camera,A=new ft(s,i,{samples:c,type:xt}),k=new Fe({name:r.name!==void 0?r.name:"unspecified",uniforms:Gt.clone(r.uniforms),fragmentShader:r.fragmentShader,vertexShader:r.vertexShader});k.uniforms.tDiffuse.value=A.texture,k.uniforms.color.value=o,k.uniforms.textureMatrix.value=F,this.material=k,this.onBeforeRender=function(R,P,y){if(g.setFromMatrixPosition(a.matrixWorld),p.setFromMatrixPosition(y.matrixWorld),m.extractRotation(a.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),b.subVectors(g,p),b.dot(u)>0===!0&&this.forceUpdate===!1)return;b.reflect(u).negate(),b.add(g),m.extractRotation(y.matrixWorld),f.set(0,0,-1),f.applyMatrix4(m),f.add(p),S.subVectors(g,f),S.reflect(u).negate(),S.add(g),_.position.copy(b),_.up.set(0,1,0),_.up.applyMatrix4(m),_.up.reflect(u),_.lookAt(S),_.far=y.far,_.updateMatrixWorld(),_.projectionMatrix.copy(y.projectionMatrix),F.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),F.multiply(_.projectionMatrix),F.multiply(_.matrixWorldInverse),F.multiply(a.matrixWorld),h.setFromNormalAndCoplanarPoint(u,g),h.applyMatrix4(_.matrixWorldInverse),v.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const B=_.projectionMatrix;D.x=(Math.sign(v.x)+B.elements[8])/B.elements[0],D.y=(Math.sign(v.y)+B.elements[9])/B.elements[5],D.z=-1,D.w=(1+B.elements[10])/B.elements[14],v.multiplyScalar(2/v.dot(D)),B.elements[2]=v.x,B.elements[6]=v.y,B.elements[10]=v.z+1-l,B.elements[14]=v.w,a.visible=!1;const W=R.getRenderTarget(),K=R.xr.enabled,se=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(A),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(P,_),R.xr.enabled=K,R.shadowMap.autoUpdate=se,R.setRenderTarget(W);const T=y.viewport;T!==void 0&&R.state.viewport(T),a.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=function(){A.dispose(),a.material.dispose()}}}Qt.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function fo(t,e,n,a,o=xn(t,e)){return ws+a*.026*Math.sin(t*.16+e*.12+n*.86)*xe(0,.8,o)}function xn(t,e){if(e<$e||e>nt)return 0;const n=gn(t,e);return n<0?-Xt(n,t,e):0}function Di(t,e,n,a,o){const s=xn(t,e);return o.surface=fo(t,e,n,a,s),o.depth=s,o.river=s>0,o}function kt(t,e=!1){const n=t[0].index!==null,a=new Set(Object.keys(t[0].attributes)),o=new Set(Object.keys(t[0].morphAttributes)),s={},i={},l=t[0].morphTargetsRelative,r=new Qe;let c=0;for(let h=0;h<t.length;++h){const u=t[h];let g=0;if(n!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!a.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),g++}if(g!==a.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!o.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;i[p]===void 0&&(i[p]=[]),i[p].push(u.morphAttributes[p])}if(e){let p;if(n)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;r.addGroup(c,p,h),c+=p}}if(n){let h=0;const u=[];for(let g=0;g<t.length;++g){const p=t[g].index;for(let m=0;m<p.count;++m)u.push(p.getX(m)+h);h+=t[g].attributes.position.count}r.setIndex(u)}for(const h in s){const u=Uo(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;r.setAttribute(h,u)}for(const h in i){const u=i[h][0].length;if(u===0)break;r.morphAttributes=r.morphAttributes||{},r.morphAttributes[h]=[];for(let g=0;g<u;++g){const p=[];for(let f=0;f<i[h].length;++f)p.push(i[h][f][g]);const m=Uo(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;r.morphAttributes[h].push(m)}}return r}function Uo(t){let e,n,a,o=-1,s=0;for(let c=0;c<t.length;++c){const h=t[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=h.itemSize),n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(a===void 0&&(a=h.normalized),a!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=h.gpuType),o!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*n}const i=new e(s),l=new Je(i,n,a);let r=0;for(let c=0;c<t.length;++c){const h=t[c];if(h.isInterleavedBufferAttribute){const u=r/n;for(let g=0,p=h.count;g<p;g++)for(let m=0;m<n;m++){const f=h.getComponent(g,m);l.setComponent(g+u,m,f)}}else i.set(h.array,r);r+=h.count*n}return o!==void 0&&(l.gpuType=o),l}function Zt(t,e=1e-4){e=Math.max(e,Number.EPSILON);const n={},a=t.getIndex(),o=t.getAttribute("position"),s=a?a.count:o.count;let i=0;const l=Object.keys(t.attributes),r={},c={},h=[],u=["getX","getY","getZ","getW"],g=["setX","setY","setZ","setW"];for(let S=0,D=l.length;S<D;S++){const F=l[S],_=t.attributes[F];r[F]=new _.constructor(new _.array.constructor(_.count*_.itemSize),_.itemSize,_.normalized);const A=t.morphAttributes[F];A&&(c[F]||(c[F]=[]),A.forEach((k,R)=>{const P=new k.array.constructor(k.count*k.itemSize);c[F][R]=new k.constructor(P,k.itemSize,k.normalized)}))}const p=e*.5,m=Math.log10(1/e),f=Math.pow(10,m),v=p*f;for(let S=0;S<s;S++){const D=a?a.getX(S):S;let F="";for(let _=0,A=l.length;_<A;_++){const k=l[_],R=t.getAttribute(k),P=R.itemSize;for(let y=0;y<P;y++)F+=`${~~(R[u[y]](D)*f+v)},`}if(F in n)h.push(n[F]);else{for(let _=0,A=l.length;_<A;_++){const k=l[_],R=t.getAttribute(k),P=t.morphAttributes[k],y=R.itemSize,E=r[k],B=c[k];for(let W=0;W<y;W++){const K=u[W],se=g[W];if(E[se](i,R[K](D)),P)for(let T=0,Q=P.length;T<Q;T++)B[T][se](i,P[T][K](D))}}n[F]=i,h.push(i),i++}}const b=t.clone();for(const S in t.attributes){const D=r[S];if(b.setAttribute(S,new D.constructor(D.array.slice(0,i*D.itemSize),D.itemSize,D.normalized)),S in c)for(let F=0;F<c[S].length;F++){const _=c[S][F];b.morphAttributes[S][F]=new _.constructor(_.array.slice(0,i*_.itemSize),_.itemSize,_.normalized)}}return b.setIndex(h),b}const Ct=new q;function Ke(t,e,n,a,o,s){const i=2*Math.PI*o/4,l=Math.max(s-2*o,0),r=Math.PI/4;Ct.copy(e),Ct[a]=0,Ct.normalize();const c=.5*i/(i+l),h=1-Ct.angleTo(t)/r;return Math.sign(Ct[n])===1?h*c:l/(i+l)+c+c*(1-h)}class Mo extends Ko{constructor(e=1,n=1,a=1,o=2,s=.1){const i=o*2+1;if(s=Math.min(e/2,n/2,a/2,s),super(1,1,1,i,i,i),this.type="RoundedBoxGeometry",this.parameters={width:e,height:n,depth:a,segments:o,radius:s},i===1)return;const l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;const r=new q,c=new q,h=new q(e,n,a).divideScalar(2).subScalar(s),u=this.attributes.position.array,g=this.attributes.normal.array,p=this.attributes.uv.array,m=u.length/6,f=new q,v=.5/i;for(let b=0,S=0;b<u.length;b+=3,S+=2)switch(r.fromArray(u,b),c.copy(r),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),u[b+0]=h.x*Math.sign(r.x)+c.x*s,u[b+1]=h.y*Math.sign(r.y)+c.y*s,u[b+2]=h.z*Math.sign(r.z)+c.z*s,g[b+0]=c.x,g[b+1]=c.y,g[b+2]=c.z,Math.floor(b/m)){case 0:f.set(1,0,0),p[S+0]=Ke(f,c,"z","y",s,a),p[S+1]=1-Ke(f,c,"y","z",s,n);break;case 1:f.set(-1,0,0),p[S+0]=1-Ke(f,c,"z","y",s,a),p[S+1]=1-Ke(f,c,"y","z",s,n);break;case 2:f.set(0,1,0),p[S+0]=1-Ke(f,c,"x","z",s,e),p[S+1]=Ke(f,c,"z","x",s,a);break;case 3:f.set(0,-1,0),p[S+0]=1-Ke(f,c,"x","z",s,e),p[S+1]=1-Ke(f,c,"z","x",s,a);break;case 4:f.set(0,0,1),p[S+0]=1-Ke(f,c,"x","y",s,e),p[S+1]=1-Ke(f,c,"y","x",s,n);break;case 5:f.set(0,0,-1),p[S+0]=Ke(f,c,"x","y",s,e),p[S+1]=1-Ke(f,c,"y","x",s,n);break}}static fromJSON(e){return new Mo(e.width,e.height,e.depth,e.segments,e.radius)}}const N=(t,e,n)=>new q(t,e,n),Es=N(0,1,0);function He(t,e=.68,n=0){return new Ee({color:t,roughness:e,metalness:n})}class js{batches=new Map;add(e,n,a){const o=this.batches.get(e)??new Map;this.batches.set(e,o);const s=o.get(n)??[];o.set(n,s),a.index?(s.push(a.toNonIndexed()),a.dispose()):s.push(a)}pad(e,n,a,o,s,i,l=.02,r=0,c=0,h=0){const u=new Mo(o,s,i,2,l);u.rotateX(r).rotateY(c).rotateZ(h).translate(a.x,a.y,a.z),this.add(e,n,u)}oval(e,n,a,o,s,i,l=0,r=0,c=0,h=16){const u=new Yt(1,h,Math.max(7,h/2));u.scale(o,s,i).rotateX(l).rotateY(r).rotateZ(c).translate(a.x,a.y,a.z),this.add(e,n,u)}pipe(e,n,a,o,s=!1,i=Math.max(10,a.length*3),l=7){const r=a.length===2?new An(a[0],a[1]):new mo(a,s);this.add(e,n,new Qo(r,i,o,l,s))}cylinder(e,n,a,o,s,i=s,l=14){const r=o.clone().sub(a),c=a.clone().lerp(o,.5),h=new Tt(i,s,r.length(),l);h.applyQuaternion(new Et().setFromUnitVectors(Es,r.normalize())).translate(c.x,c.y,c.z),this.add(e,n,h)}flush(e=!0){for(const[n,a]of this.batches)for(const[o,s]of a){const i=s.length===1?s[0]:kt(s);s.length>1&&s.forEach(r=>r.dispose()),i.computeBoundingSphere();const l=new we(i,o);l.castShadow=e&&!o.transparent,l.receiveShadow=!0,n.add(l)}this.batches.clear()}}function yn(t,e){const n=t.getAttribute("position").count,a=t.getAttribute("color"),o=new Float32Array(n*3);for(let s=0;s<n;s++)o[s*3]=e.r*(a?.getX(s)??1),o[s*3+1]=e.g*(a?.getY(s)??1),o[s*3+2]=e.b*(a?.getZ(s)??1);t.setAttribute("color",new Je(o,3))}function Bo(t,e){const n=new Map;for(const a of t.children){if(!(a instanceof we)||!(a.material instanceof Ee))continue;const o=a.material;if(o.transparent||o.map||o.emissive.getHex()!==0)continue;const s=o.metalness>.32?2:o.roughness<.57?1:0,i=n.get(s)??[];i.push(a),n.set(s,i)}for(const[a,o]of n){if(o.length<2)continue;const s=He(16777215,[.81,.46,.35][a],[0,.09,.65][a]);s.vertexColors=!0;const i=kt(o.map(r=>(yn(r.geometry,r.material.color),r.geometry)));o.forEach(r=>{r.removeFromParent(),r.geometry.dispose()});const l=new we(Zt(i,1e-6),s);i.dispose(),l.castShadow=e,l.receiveShadow=!0,t.add(l)}}function lt(t,e=!1){const n=[],a=[],o=[],s=t[0].length;for(let l=0;l<t.length;l++)for(let r=0;r<s;r++)if(n.push(...t[l][r].toArray()),a.push(r/(s-1),l/(t.length-1)),l&&r){const c=l*s+r,h=c-s,u=c-1,g=h-1;o.push(...e?[g,u,h,h,u,c]:[g,h,u,h,c,u])}const i=new Qe;return i.setAttribute("position",new pe(n,3)),i.setAttribute("uv",new pe(a,2)),i.setIndex(o),i.computeVertexNormals(),i}function po(t,e,n,a=!1){const o=new go(t,e,n);return o.colorSpace=a?Nt:Jo,o.magFilter=Lt,o.minFilter=vo,o.anisotropy=4,o.generateMipmaps=!0,o.needsUpdate=!0,o}function Ri(){const e=new Uint8Array(262144);for(let a=0;a<256;a++)for(let o=0;o<256;o++){const s=(a*256+o)*4,i=Math.cos(o*Math.PI/2)*Math.cos(a*Math.PI/3.2),l=Math.sin(a*.18+3*Math.sin(o*.046)+.45*Math.sin(a*.067));e[s]=123+32*l+22*i,e[s+1]=192+19*l+17*i,e[s+3]=255}const n=po(e,256,256);return n.wrapS=n.wrapT=jt,n}function Ns(t,e){const i=new Uint8Array(2097152),l=new Uint8Array(i.length);for(let f=0;f<6;f++)for(let v=0;v<256;v++)for(let b=0;b<256;b++){const S=Math.max(0,Math.min(247,b-4)),D=Math.max(0,Math.min(247,v-4)),F=S/248,_=D/248,A=((Math.floor(f/4)*256+v)*1024+f%4*256+b)*4,k=ie(S*.87+f*7,D*1.17)-.5,R=Math.cos(S*1.57)*Math.sin(D*1.57);let P=246+k*9,y=.5+k*.055,E=.3+k*.12;if(f===1){const B=Math.max(Math.cos((F+_)*Math.PI*22),Math.cos((F-_)*Math.PI*22)),W=de.smoothstep(B,.45,.94);y=.22+.52*W+.18*k,P=196+45*W+18*k,E=.77-.22*W+.12*k}else if(f===2){const B=Math.cos(D*.6+.46*Math.sin(S*.09));y=.49+.13*B+.15*k,P=225+15*B+12*k,E=.69+.18*k}else if(f===3){const B=ie(S*.022,D*1.1);P=228+26*B,y=.41+.16*B,E=.18+.18*B}else if(f===4||f===5){const B=S%20<2||D%20<2?1:0;y=.47+.13*R+.15*k+(f===5?.1*B:0),P=227+16*R+18*k+(f===5?9*B:0),E=.73+.13*k+.07*R}i[A]=i[A+1]=i[A+2]=de.clamp(P,0,255),i[A+3]=255,l[A]=255*y,l[A+1]=255*E,l[A+2]=l[A+3]=255}const r=po(i,1024,512,!0),c=po(l,1024,512),h={map:r,bumpMap:c,roughnessMap:c,roughness:1,vertexColors:!0},u=new $o({...h,clearcoat:.66,clearcoatRoughness:.18,bumpScale:9e-4}),g=new Ee({...h,bumpScale:.0035}),p=new Ee({...h,metalness:.94,bumpScale:45e-5}),m=new Map;for(const f of[...t.children]){if(!(f instanceof we))continue;const v=e.findIndex(k=>k.includes(f.material));if(v<0)continue;const b=f.geometry,S=b.getAttribute("position"),D=b.getAttribute("uv");yn(b,f.material.color);const F=b.getAttribute("color");for(let k=0;k<S.count;k++){const R=S.getX(k),P=S.getY(k),y=S.getZ(k),B=(1-de.smoothstep(Math.abs(R),.61,.82))*(1-de.smoothstep(y,.14,.57))*(1-de.smoothstep(P,.23,.58))*(.52+.48*de.smoothstep(Math.abs(R),.24,.7)),W=v===0?.21*Math.exp(-Math.abs(P-.07-.045*ie(y*2,R*3))*14):0,K=1-.49*B-W;F.setXYZ(k,F.getX(k)*K,F.getY(k)*K,F.getZ(k)*K),D.setXY(k,(v%4+(4+248*D.getX(k))/256)/4,(Math.floor(v/4)+(4+248*D.getY(k))/256)/2)}const _=v===0?u:v===3?p:g,A=m.get(_)??[];A.push(b),m.set(_,A),f.removeFromParent()}for(const[f,v]of m){const b=kt(v),S=new we(Zt(b,1e-6),f);S.castShadow=S.receiveShadow=!0,t.add(S),v.forEach(D=>D.dispose()),b.dispose()}return[r,c]}const Io={length:4.8,beam:1.95},ct=[[-2.4,.79,.44,-.15,-.36],[-2.28,.875,.45,-.215,-.47],[-1.91,.91,.455,-.225,-.49],[-1.43,.91,.46,-.23,-.505],[-.85,.91,.47,-.23,-.51],[-.25,.903,.48,-.23,-.51],[.36,.878,.495,-.21,-.485],[.93,.83,.52,-.16,-.435],[1.43,.725,.555,-.09,-.34],[1.84,.563,.586,.005,-.214],[2.14,.365,.613,.15,-.044],[2.33,.151,.638,.32,.22],[2.4,.025,.647,.49,.453]],Ei=Float32Array.from(ct.flatMap(([t,e,n,a,o])=>[0,o,t,-e*.78,a,t,e*.78,a,t,-e,n,t,e,n,t]));function ji(){const t=new vt;t.name="穿梭快艇";const e=new js,n=He(14671316,.4,.08),a=He(11578017,.55,.15),o=He(11036747,.47,.14),s=He(2895924,.8),i=He(11122361,.27,.73),l=He(2567730,.48,.34),r=He(3357501,.9),c=He(1910312,.88),h=He(6843488,.67),u=He(9142640,.74),g=new $o({color:11982551,roughness:.075,metalness:0,ior:1.5,clearcoat:1,clearcoatRoughness:.065,envMapIntensity:1.3,opacity:.28,transparent:!0,depthWrite:!1,side:et,forceSinglePass:!0}),p=He(5463368,.89),m=He(4207915,.9),f=He(10182977,.94),v=new Ee({color:12334631,emissive:16264221,emissiveIntensity:.8}),b=new Ee({color:2460002,emissive:1492867,emissiveIntensity:.8}),S=new Ee({color:13821412,emissive:12707327,emissiveIntensity:.08});for(const T of[1,-1]){e.add(t,a,lt(ct.map(([V,te,,ne,me])=>[N(0,me,V),N(T*te*.37,me*.48+ne*.52,V),N(T*te*.78,ne,V)]),T<0)),e.add(t,n,lt(ct.map(([V,te,ne,me])=>[N(T*te*.78,me,V),N(T*te,ne,V)]),T<0)),e.add(t,o,lt(ct.map(([V,te,ne,me])=>{const Te=V<-1.4?.136:V<-.9?.095:.062,ye=ze=>N(T*(te*(1-.22*ze/(ne-me))+.004),ne-ze,V);return[ye(Te),ye(.014)]}),T<0)),e.add(t,n,lt(ct.map(([V,te,ne])=>[N(T*te,ne,V),N(T*te*.81,ne+.022,V)]),T<0)),e.add(t,n,lt(ct.map(([V,te,ne])=>[N(T*te*.812,ne+.019,V),N(T*te*.71,.191,V)]),T<0));for(const[V,te,ne]of[[.84,1.66,.66],[-2.18,-1.5,.73]]){const me=ne-(te>0?.13:0);e.pipe(t,i,[N(T*ne,.52,V),N(T*ne,.68,V+.13),N(T*me,.7,te-.12),N(T*me,.56,te)],.021)}for(const[V,te,ne]of[[.38,1.94,.59],[.74,-1.39,.47],[.68,-2.14,.465]])e.pad(t,i,N(T*V,ne+.024,te),.105,.019,.046,.009),e.cylinder(t,l,N(T*V,ne,te),N(T*V,ne+.03,te),.013);e.pad(t,l,N(T*.501,.475,1.94),.087,.035,.06,.007,0,-T*.35),e.pad(t,T>0?v:b,N(T*.544,.477,1.94),.019,.024,.049,.007);const Q=T*.45;e.pad(t,l,N(Q,.272,-.49),.32,.18,.31,.03),e.pad(t,h,N(Q,.434,-.55),.508,.172,.505,.07),e.pad(t,c,N(Q,.514,-.5),.324,.027,.422,.012),e.pad(t,h,N(Q,.714,-.79),.463,.55,.133,.061,-.16),e.pad(t,c,N(Q,.725,-.718),.311,.414,.025,.011,-.16),e.pad(t,u,N(Q,.957,-.799),.292,.131,.132,.055);for(const V of[-1,1])e.pad(t,u,N(Q+V*.211,.518,-.538),.1,.113,.463,.046),e.pad(t,u,N(Q+V*.187,.72,-.733),.09,.426,.094,.037,-.14,V*.2)}const D=ct.map(([T,Q,V])=>N(Q,V,T));e.pipe(t,s,[...D,...D.slice().reverse().map(T=>N(-T.x,T.y,T.z))],.064,!0,80,10),e.add(t,n,lt([[N(-.79,.441,-2.4),N(0,.443,-2.4),N(.79,.441,-2.4)],[N(-.63,-.15,-2.4),N(0,-.36,-2.4),N(.63,-.15,-2.4)]])),e.pad(t,r,N(0,.211,-1.02),1.42,.06,2.47,.026);for(let T=0;T<11;T++)e.pad(t,c,N((T-5)*.12,.247,-.62),.011,.012,1.3,.004);const F=ct.filter(([T])=>T>=.36);e.add(t,n,lt(F.map(([T,Q,V])=>[N(-Q*.91,V+.01,T),N(0,V+.031,T),N(Q*.91,V+.01,T)]),!0)),e.pad(t,r,N(0,.562,1.18),.7,.025,.76,.012,-.063);for(const T of[-1,1]){e.pad(t,r,N(T*.478,.553,1.104),.219,.025,.61,.012,-.063,-T*.16);for(let Q=0;Q<5;Q++){const V=.87+Q*.095;e.pad(t,c,N(T*(.477-Q*.012),.57+(V-1.1)*.062,V),.154,.011,.01,.004,0,T*.28)}}for(let T=0;T<6;T++)e.pad(t,c,N(0,.574+(T-2.5)*.007,.93+T*.094),.57-T*.025,.009,.013,.004);e.pad(t,n,N(0,.631,1.84),.47,.055,.32,.027,-.12),e.pad(t,l,N(0,.692,2.08),.167,.101,.171,.024),e.pad(t,S,N(0,.701,2.17),.132,.064,.012,.006);const _=new Pn(13756927,0,72,.26,.6,1.55);_.position.set(0,.701,2.2),_.target.position.set(0,.1,23),t.add(_,_.target);const A=[N(-.803,.576,.23),N(-.73,.657,.5),N(-.35,.675,.67),N(0,.68,.7),N(.35,.675,.67),N(.73,.657,.5),N(.803,.576,.23)],k=[N(-.71,.93,.04),N(-.695,1.2,.272),N(-.332,1.325,.41),N(0,1.334,.45),N(.332,1.325,.41),N(.695,1.2,.272),N(.71,.93,.04)];e.add(t,g,lt([A,k])),e.pipe(t,l,A,.028,!1,32),e.pipe(t,l,k,.016,!1,32);for(const T of[0,2,4,6])e.pipe(t,l,[A[T],k[T]],.012);e.pad(t,n,N(0,.493,.421),1.56,.27,.347,.063,-.2),e.pad(t,l,N(-.473,.662,.304),.43,.176,.18,.039,-.49);for(const T of[-.59,-.473,-.357])e.cylinder(t,i,N(T,.736,.254),N(T,.744,.243),.033,.033),e.cylinder(t,c,N(T,.744,.243),N(T,.748,.239),.026,.026),e.pad(t,S,N(T,.752,.237),.005,.018,.006,.002,-.65,0,.41);const R=new vt;R.position.set(-.45,.818,.178),R.rotation.x=-.3,t.add(R);const P=new vt;R.add(P),e.add(P,l,new uo(.149,.018,10,42)),e.cylinder(P,i,N(0,0,-.018),N(0,0,.026),.04,.044);for(let T=0;T<3;T++){const Q=T*Math.PI*2/3+.52;e.pipe(P,i,[N(Math.cos(Q)*.036,Math.sin(Q)*.036,.006),N(Math.cos(Q)*.138,Math.sin(Q)*.138,0)],.011)}const y=new _t;y.position.set(.145,.034,-.032),P.add(y);const E=new vt;E.position.set(-.766,.519,-.171),t.add(E);const B=new _t;B.position.set(.018,.185,-.011),E.add(B),e.pad(t,l,N(-.765,.487,-.175),.13,.07,.234,.023),e.cylinder(E,i,N(0,0,0),N(0,.163,.005),.014),e.pad(E,c,N(.014,.172,0),.071,.046,.041,.019),e.pad(t,s,N(0,.568,-1.391),1.25,.235,.15,.054,-.1),e.pad(t,h,N(0,.633,-1.37),1.13,.15,.098,.035,-.13),e.pad(t,c,N(0,.325,-1.93),1.38,.079,.69,.027),e.pad(t,p,N(-.2,.555,-1.99),.51,.45,.408,.095,-.18),e.pad(t,m,N(-.19,.553,-2.19),.365,.28,.075,.035,-.16),e.cylinder(t,r,N(-.49,.781,-2),N(.095,.781,-2),.1,.105);for(const T of[-.42,.05])e.pipe(t,m,[N(T,.362,-2.237),N(T,.811,-2.171),N(T,.865,-1.99),N(T,.789,-1.84),N(T,.346,-1.683)],.017),e.pad(t,i,N(T,.556,-2.214),.047,.066,.014,.004);for(let T=0;T<6;T++){const Q=.142+T*.008;e.pipe(t,f,[N(.405-Q,.39+T*.012,-2.043),N(.405,.423+T*.012,-2.171),N(.405+Q,.39+T*.012,-2.043),N(.405,.423+T*.012,-1.914)],.01,!0,24)}e.pipe(t,m,[N(.42,.357,-2.22),N(.42,.504,-2),N(.42,.359,-1.86)],.014),e.pad(t,n,N(0,.23,-2.44),.92,.065,.24,.028);for(const T of[-.43,.43])e.pipe(t,i,[N(T,.253,-2.51),N(T,.62,-2.49),N(T,.63,-2.35),N(T,.41,-2.293)],.024);const W=new vt;W.position.set(0,-.155,-2.418),t.add(W),e.cylinder(W,l,N(0,0,.111),N(0,0,-.207),.18,.118),e.cylinder(W,i,N(0,0,-.201),N(0,0,-.226),.13,.136),e.cylinder(W,c,N(0,0,-.229),N(0,0,-.239),.11,.107);const K=new _t;K.position.set(0,0,-.253),W.add(K),e.flush(!1);const se=Ns(t,[[n,a,o],[r,c],[s],[i],[h,u],[p,m]]);Bo(t,!0);for(const T of[P,E,W])Bo(T,!1);return{root:t,steering:P,wheelGrip:y,throttle:E,throttleGrip:B,nozzle:W,jet:K,spotlight:_,led:S,red:v,green:b,maps:se}}function Ls(){const e=document.createElement("canvas");e.width=384,e.height=128;const n=e.getContext("2d"),a=qe(30912);for(let s=0;s<3;s++){n.save(),n.translate((s+.5)*128,128*.5);for(let i=0;i<(s===1?125:64);i++){const l=a()*Math.PI*2,r=Math.sqrt(a())*.7,c=Math.cos(l)*r*.46*128,h=Math.sin(l)*r*.52*128,u=s===0?8+11*a():s===1?1+4.7*a():2+5*a();n.save(),n.translate(c,h),n.rotate((a()-.5)*.85),n.scale(s===2?.65:1,s===2?2.25:1);const g=n.createRadialGradient(0,0,0,0,0,u),p=(1-r)*[.17,.71,.44][s];g.addColorStop(0,`rgba(255,255,255,${p})`),g.addColorStop(.44,`rgba(255,255,255,${p*.62})`),g.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=g,n.fillRect(-u,-u,u*2,u*2),n.restore()}n.restore()}const o=new en(e);return o.wrapS=o.wrapT=tn,o.magFilter=Lt,o}const ut=24;function Fs(){return{uScoutWakeCount:{value:0},uScoutWake:{value:Array.from({length:ut},()=>new Pe)},uScoutBounds:{value:new Pe},uContactRipples:{value:Array.from({length:4},()=>new Pe)},uWader:{value:new Pe},uHullPose:{value:new Pe},uHullSize:{value:new Pe(Io.beam*.5,Io.length*.5,0,0)}}}class Ni{constructor(e){this.uniforms=e}uniforms;history=Array.from({length:ut},()=>new Pe);ages=new Float32Array(ut);cursor=0;size=0;elapsed=0;since=0;nozzle=new q;rippleIndex=0;ripple(e,n,a){this.uniforms.uContactRipples.value[this.rippleIndex].set(e.x,e.z,n,a),this.rippleIndex=(this.rippleIndex+1)%this.uniforms.uContactRipples.value.length}update(e,n){this.elapsed+=e,this.since+=e;const a=n.speed>.55&&n.immersion>.2,o=Math.min(1.16,.16+n.speed*.053+(n.turbo?.22:0));a&&n.model.jet.getWorldPosition(this.nozzle),this.since>.108&&a&&(this.since%=.108,this.cursor=(this.cursor+ut-1)%ut,this.history[this.cursor].set(this.nozzle.x,this.nozzle.z,o,Number(n.drifting)),this.ages[this.cursor]=this.elapsed,this.size=Math.min(ut,this.size+1));const s=this.uniforms,i=n.model.root,l=this.nozzleDirection.set(0,0,1).applyQuaternion(i.quaternion);s.uHullPose.value.set(i.position.x,i.position.z,l.x,l.z),s.uHullSize.value.z=n.speed,s.uHullSize.value.w=n.immersion;let r=1/0,c=1/0,h=-1/0,u=-1/0,g=0;if(a){const p=.34+(n.drifting?.8:0);s.uScoutWake.value[g++].set(this.nozzle.x,this.nozzle.z,o,p),r=this.nozzle.x-p-2,h=this.nozzle.x+p+2,c=this.nozzle.z-p-2,u=this.nozzle.z+p+2}for(let p=0;p<this.size&&g<ut;p++){const m=(this.cursor+p)%ut,f=this.history[m],v=this.elapsed-this.ages[m];if(v>3.6)break;const b=f.z*(1-de.smoothstep(v,.32,3.55)),S=.34+Math.min(9.5,v*(1.28+3.26*f.z))+f.w*.8;s.uScoutWake.value[g].set(f.x,f.y,b,S),r=Math.min(r,f.x-S-2),h=Math.max(h,f.x+S+2),c=Math.min(c,f.y-S-2),u=Math.max(u,f.y+S+2),g++}s.uScoutWakeCount.value=g,g&&s.uScoutBounds.value.set(r,c,h,u)}reset(){this.size=this.since=0,this.uniforms.uScoutWakeCount.value=0,this.uniforms.uHullSize.value.w=0,this.uniforms.uContactRipples.value.forEach(e=>{e.w=0})}nozzleDirection=new q}const gt=132,Us=`
  attribute float particleFade;
  attribute vec2 particleSprite;
  varying vec3 vColor;
  varying float vFade,vTile,vEyeDepth;
  varying vec2 vParticle;
  void main(){
    vColor=instanceColor;
    vFade=particleFade;
    vTile=particleSprite.x;
    vParticle=position.xy;
    vec4 center=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
    vec3 longAxis=(modelViewMatrix*instanceMatrix*vec4(0.,1.,0.,0.)).xyz;
    vec2 tangent=normalize(longAxis.xy+vec2(.0001,.0001));
    float a=particleSprite.y;
    tangent=mat2(cos(a),sin(a),-sin(a),cos(a))*tangent;
    vec2 normal=vec2(tangent.y,-tangent.x);vEyeDepth=-center.z;
    vec2 offset=normal*position.x*length(instanceMatrix[0].xyz)+tangent*position.y*length(longAxis);
    gl_Position=projectionMatrix*(center+vec4(offset,0.,0.));
  }`,Bs=`
  varying vec3 vColor;
  varying float vFade,vTile,vEyeDepth;
  varying vec2 vParticle;
  uniform sampler2D uAtlas,uSceneDepth;
  uniform vec4 uSoftDepth;
  void main(){
    float l=dot(vParticle,vParticle);
    float soft=exp(-2.85*l)*(1.-smoothstep(.58,1.,l));
    float alpha=vFade*soft;
    if(vTile>=0.)alpha=vFade*texture2D(uAtlas,vec2((vTile+.5+.49*vParticle.x)/3.,.5+.49*vParticle.y)).a;
    if(uSoftDepth.z>0.){
      float depth=texture2D(uSceneDepth,gl_FragCoord.xy*uSoftDepth.xy).r;
      float z=uSoftDepth.z*uSoftDepth.w/(uSoftDepth.w-depth*(uSoftDepth.w-uSoftDepth.z));
      alpha*=smoothstep(-.005,vTile>=0.?.28:.07,z-vEyeDepth);
    }
    if(alpha<.001)discard;
    gl_FragColor=vec4(vColor,alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;class Li{random=qe(91819);pool=Array.from({length:gt},()=>({p:new q,velocity:new q,age:1,duration:0,size:0,spin:0,tile:-1,kind:"spray"}));fades=new ho(new Float32Array(gt),1).setUsage(dt);sprites=new ho(new Float32Array(gt*2),2).setUsage(dt);dummy=new _t;tint=new he;cursor=0;reserve=0;gravityDir=N(0,1,0);offset=new q;position=new q;velocity=new q;side=new q;occupied=!1;mesh=new bt(new Kt(2,2),new Fe({uniforms:{uAtlas:{value:Ls()},uSceneDepth:{value:null},uSoftDepth:{value:new Pe}},vertexShader:Us,fragmentShader:Bs,transparent:!0,depthWrite:!1}),gt);constructor(){this.mesh.geometry.setAttribute("particleFade",this.fades),this.mesh.geometry.setAttribute("particleSprite",this.sprites),this.mesh.layers.set(2),this.mesh.instanceMatrix.setUsage(dt),this.mesh.setColorAt(0,new he(16777215)),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.count=0}emit(e,n,a,o){const s=this.pool[this.cursor];return this.cursor=(this.cursor+1)%gt,this.occupied=!0,s.p.copy(e).add(this.offset.set((this.random()-.5)*.2,(this.random()-.5)*.06,(this.random()-.5)*.18)),s.velocity.copy(n).add(this.offset.set((this.random()-.5)*o,a==="bubble"?.34+this.random()*.31:this.random()*o,(this.random()-.5)*o)),s.age=0,s.duration=a==="bubble"?.84+this.random()*.79:.36+this.random()*.6,s.size=(.014+this.random()*.042)*(o>3?1.28:1)*(a==="dust"?1.66:1),s.kind=a,s.spin=(this.random()-.5)*2.2,s.tile=a==="spray"?Math.floor(this.random()*3):-1,s}plungeCrown(e,n){const a=Math.round(58*n);for(let o=0;o<a;o++){const s=(o+this.random())*Math.PI*2/a,i=2.1+2.2*n+this.random()*1.8,l=this.emit(e,this.velocity.set(i*Math.cos(s),2.2+3*n+this.random()*1.6,i*Math.sin(s)),"spray",.72);l.p.x+=Math.cos(s)*.23,l.p.z+=Math.sin(s)*.23,l.size=(.068+.083*this.random())*(.55+.72*n),l.duration=.55+.26*n+.33*this.random()}}powder(e,n=!1,a){for(let o=0;o<(n?9:22);o++){this.emit(e,this.velocity.set(0,n?.46:.12,0),n?"spark":"chalk",n?.72:.38);const s=this.pool[(this.cursor+gt-1)%gt];s.p.lerp(e,.72),a&&s.velocity.addScaledVector(a,.28+.25*this.random()),s.duration=n?.09+this.random()*.17:.63+this.random()*.74,s.size*=n?.27:1.16}}splash(e,n,a=!0,o=!1){const s=Math.min(35,Math.round(3+6*n));for(let i=0;i<s;i++)this.emit(e,this.velocity.set(0,a?.36:.07,0),a?"spray":"dust",n);if(o)for(let i=0;i<19;i++)this.emit(this.position.copy(e).add(this.offset.set((this.random()-.5)*.52,-.3-this.random()*.8,0)),this.velocity.set(0,0,0),"bubble",1.28)}boat(e,n,a,o){if(n.speed<1.15||n.immersion<.16)return;const s=de.smoothstep(n.speed,1.1,17);this.reserve+=e*(10+s*(n.drifting?155:104));const i=n.model.root,l=this.side.set(1,0,0).applyQuaternion(i.quaternion);for(;this.reserve>=1;){this.reserve--;const r=n.drifting,c=r?Math.sign(n.sideways)||Math.sign(n.steer)||1:this.random()>.5?1:-1,h=r?-1.3+this.random()*2.6:.71+this.random()*1.09,u=i.localToWorld(this.position.set(c*(.82-.28*Math.max(0,h-.83)),.12,h));u.y=fo(u.x,u.z,a,o)+.055;const g=this.velocity.copy(n.velocity).multiplyScalar(.44).addScaledVector(l,c*(1.05+s*(r?4.4:2.5)));g.y=.55+this.random()*s*(r?3.7:2.4);const p=this.emit(u,g,"spray",.65+.92*s);p.size=(.075+.15*this.random())*(.62+.58*s)*(p.tile===0?1.12:.87)}}update(e,n,a,o){if(!this.occupied)return;let s=0;for(const i of this.pool){if(i.age>=i.duration||(i.age+=e,i.age>=i.duration))continue;const l=i.age/i.duration;i.p.addScaledVector(i.velocity,e),i.kind!=="bubble"&&(i.velocity.y-=e*(i.kind==="spray"||i.kind==="spark"?8:i.kind==="chalk"?.2:1.55));const r=fo(i.p.x,i.p.z,a,o);if(i.kind==="bubble"&&i.p.y>=r){i.age=i.duration;continue}if(i.kind==="spray"&&i.p.y<r&&i.velocity.y<0){i.age=i.duration;continue}this.dummy.position.copy(i.p),this.dummy.quaternion.identity();const c=i.size*(1+l*(i.kind==="chalk"?4.1:i.kind==="dust"?1.95:i.kind==="spray"?1.6:.36));i.kind==="spray"&&i.velocity.lengthSq()>.03?(this.dummy.quaternion.setFromUnitVectors(this.gravityDir,this.offset.copy(i.velocity).normalize()),this.dummy.scale.set(c*.91,c*(1+Math.min(.62,i.velocity.length()*.06)),c)):this.dummy.scale.setScalar(c),this.dummy.updateMatrix(),this.mesh.setMatrixAt(s,this.dummy.matrix),this.tint.setHex(i.kind==="spark"?16759665:i.kind==="dust"?12887678:i.kind==="bubble"?10934218:15922153).multiplyScalar(i.kind==="spark"?2.6:1-.63*n),this.mesh.setColorAt(s,this.tint),this.sprites.setXY(s,i.tile,i.spin*(.76+l*.67));const h=i.kind==="spray"?de.smoothstep(l,0,.09)*(1-de.smoothstep(l,.16,1))*(i.tile===0?.63:.84):1-l;this.fades.setX(s++,h*(i.kind==="dust"?.28:i.kind==="bubble"?.39:i.kind==="chalk"?.43:1))}this.mesh.count=s,this.occupied=s>0,s&&(this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0,this.fades.needsUpdate=!0,this.sprites.needsUpdate=!0)}}function Is(){return[[-1,163,15,8,13],[1,-226,111,21,38]].map(([t,e,n,a,o])=>{const s=ve(e,t)+t*a*.35,i=[[0,.85],[.1,.88],[.24,1.03],[.35,.99],[.38,1.065],[.55,1.03],[.72,.97],[.77,1.004],[.89,.95],[.981,.88],[1,.68],[1.006,.36],[1.007,1e-4]],l=44,r=Pt(i.length,l+1,(c,h)=>{const u=c%l/l*Math.PI*2,[g,p]=i[h],m=1+.05*Math.sin(5*u+.6)+.075*Math.cos(3*u-.36)+.026*Math.sin(11*u+2*g),f=s+a*p*m*Math.cos(u)+t*a*.15*g,v=e+o*p*m*Math.sin(u),b=-3+(n+3)*g+(ie(f*.15,v*.15)-.5)*Math.min(n*.035,1.4)*p;return[f,b,v]});return r.setAttribute("horizon",new Je(new Float32Array(r.getAttribute("position").count*2),2)),r})}function Ws(t,e,n,a){const s=new ft(1536,1536,{depthTexture:new xo(1536,1536,on)});s.depthTexture.compareFunction=Dn,s.depthTexture.magFilter=s.depthTexture.minFilter=Lt;const i=new nn(-1510,1510,1280,-1280,15,3900),l=new yo,r=new sn({colorWrite:!1,side:et});e.forEach(f=>l.add(new we(f,r)));const c=new _e,h=new q,u=new q(0,74,-130),g=new _e().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);let p=!1;function m(f){if(h.distanceToSquared(a.uSun.value)<32e-5&&f===p)return;for(let b=n;b<l.children.length;b++)l.children[b].visible=f;p=f,h.copy(a.uSun.value),i.position.copy(u).addScaledVector(h,2050),i.lookAt(u),i.updateMatrixWorld(),c.copy(g).multiply(i.projectionMatrix).multiply(i.matrixWorldInverse);const v=t.getRenderTarget();t.setRenderTarget(s),t.render(l,i),t.setRenderTarget(v)}return m(!1),{uniforms:{uValleyDepth:{value:s.depthTexture},uValleyMatrix:{value:c}},update:m,dispose(){s.dispose(),r.dispose(),l.clear()}}}const qt=`uniform highp sampler2DShadow uValleyDepth;
uniform mat4 uValleyMatrix;
float valleySun(vec3 world){
  vec3 q=(uValleyMatrix*vec4(world,1.)).xyz;
  if(any(lessThan(q,vec3(0.)))||any(greaterThan(q,vec3(1.))))return 1.;
  float bias=.00055+min(.0006,.8*fwidth(q.z));
  return texture(uValleyDepth,vec3(q.xy,q.z-bias));
}
`,Os=`#include <packing>
uniform sampler2D uNearShadow;
uniform mat4 uNearMatrix;
float localSun(vec3 p){
  vec3 q=(uNearMatrix*vec4(p+vec3(0.,.023,0.),1.)).xyz;
  vec2 margin=min(q.xy,1.-q.xy);
  float border=min(margin.x,margin.y);
  if(border<=0.||q.z<=0.||q.z>=1.)return 1.;
  vec2 texel=1./vec2(textureSize(uNearShadow,0));
  vec2 base=floor(q.xy/texel-.5)*texel+.5*texel,f=fract(q.xy/texel-.5);
  vec4 depth=vec4(unpackRGBAToDepth(texture(uNearShadow,base)),
    unpackRGBAToDepth(texture(uNearShadow,base+vec2(texel.x,0.))),
    unpackRGBAToDepth(texture(uNearShadow,base+vec2(0.,texel.y))),
    unpackRGBAToDepth(texture(uNearShadow,base+texel)));
  vec4 visible=step(vec4(q.z-.00035),depth);
  return mix(1.,mix(mix(visible.x,visible.y,f.x),mix(visible.z,visible.w,f.x),f.y),smoothstep(0.,.055,border));
}
`,Rt=`uniform sampler2D uNoise;
float n2(vec2 p){return texture(uNoise,p/128.).r;}
float fb(vec2 p){return texture(uNoise,p/128.).g;}
uniform float uTime,uNight,uDusk,uRain,uWind,uWave,uLight,uDensity;
uniform vec3 uSun,uSunColor,uSkyTop,uHorizon,uHaze;
float bedCaustics(vec2 p,float depth){
  vec2 drift=vec2(.018,-.012)*uTime*uWave;
  vec2 warp=vec2(fb(p*.65+drift),fb(p*.71-drift+41.))-.5;
  vec2 uv=p*.092+warp*.128;
  float a=texture(uNoise,uv+drift*.31).b;
  float b=texture(uNoise,mat2(.86,.51,-.51,.86)*uv*1.43-drift*.44).b;
  float net=.67*exp(-22.*a)+.48*exp(-27.*b)+.77*exp(-18.*(a+b));
  float focus=.30+.70*smoothstep(-.18,.22,warp.x+.61*warp.y);
  return net*focus*smoothstep(.035,.31,depth)*(1.-smoothstep(1.15,3.8,depth))*uLight*(1.-.96*uRain)*(1.-uNight);
}
vec3 valleyLight(vec3 col,vec3 eye,vec3 ray,float distanceToSurface){
  if(uRain<.01||uDensity<.00001)return col;
  // Integrate a soft ellipsoid along the *visible* ray. A cliff truncates the light continuously.
  vec3 axis=normalize(uSun+vec3(-.24,.34,.12)),origin=eye-vec3(55.,56.,-161.);
  vec3 e=origin/12.+axis*dot(origin,axis)*(1./109.-1./12.);
  vec3 d=ray/12.+axis*dot(ray,axis)*(1./109.-1./12.);
  float k=dot(d,d),closest=-dot(e,d)/k;
  vec3 off=e+d*closest;
  float density=1.-dot(off,off);
  if(density<=0.)return col;
  float span=sqrt(density/k),a=clamp(-closest,-span,span),b=clamp(distanceToSurface-closest,-span,span);
  float column=(b-a)*(density-k*(a*a+a*b+b*b)/3.);
  vec3 at=eye+ray*clamp(closest,0.,distanceToSurface);
  float drift=fb(at.xy*.083+vec2(-uTime*.034*uWind,at.z*.019));
  float scatter=1.-exp(-max(0.,column)*uDensity*2.25*uRain*(.58+.67*drift));
  return mix(col,mix(uHorizon,uSunColor,.48)*1.22,scatter);
}
vec3 aerial(vec3 col, vec3 p, vec3 eye){
  float d=length(eye-p);
  // Only the part of the path inside the valley's inversion carries dense mist.
  float lowAltitude=exp(-max(0.,p.y)*.019);
  float lowEye=exp(-abs(eye.y)*.008);
  float layer=.49+(.23+.45*uRain)*lowAltitude*(.55+.45*lowEye);
  float column=uDensity*d*layer*mix(.47,1.04,smoothstep(85.,940.,d));
  float fog=1.-exp(-column*mix(.74,1.18,smoothstep(250.,1800.,d)));
  vec3 fogColor=mix(uHaze,uSkyTop,.12+.14*smoothstep(55.,380.,p.y));
  fogColor=mix(fogColor,uHorizon,.43*smoothstep(900.,2800.,d));
  float towardsSun=max(0.,dot(normalize(p-eye),uSun));
  fogColor=mix(fogColor,uHorizon,uDusk*.38*towardsSun*towardsSun);
  return valleyLight(mix(col,fogColor,min(fog,.992)),eye,(p-eye)/max(d,.001),d);
}
`,Wo=`varying vec3 vWorld,vNormal;
attribute vec2 horizon;
varying vec2 vHorizon;
void main(){
  vWorld=(modelMatrix*vec4(position,1.)).xyz;
  vNormal=normalize(mat3(modelMatrix)*normal);
  vHorizon=horizon;
  gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
}
`,Oo=`varying vec3 vWorld,vNormal;
varying vec2 vHorizon;
uniform sampler2D uRelief,uForest,uGravel,uCanopy,uBankShade,uLimestone;
uniform vec4 uBankRegion;
uniform float uBed;
uniform vec4 uHeadlamp;
uniform vec3 uHeadlampDir;
uniform float uClimbing;
uniform sampler2D uSkyEnv;
// The 64 px sky faces share a CubeUV atlas with the extra roughness levels.
#define ENVMAP_TYPE_CUBE_UV
#define CUBEUV_MAX_MIP 6.0
#define CUBEUV_TEXEL_WIDTH (1./336.)
#define CUBEUV_TEXEL_HEIGHT (1./256.)
#include <cube_uv_reflection_fragment>
void main(){
  vec3 p=vWorld,N=normalize(vNormal);
  vec3 w=pow(abs(N),vec3(4.)); w/=max(.001,w.x+w.y+w.z);
  float broad=fb(p.xz*.039+vec2(.006,-.009)*p.y);
  float grain=fb(p.xz*.81+vec2(.16,.13)*p.y);
  vec3 sunDir=uSun;
  float sunMask=valleySun(p+N*.42);
  float clear=(1.-uRain)*(1.-uNight);
  float key=max(0.,dot(N,sunDir));
  float sky=.5+.5*N.y;
  vec3 col;
  float tideline=.58+1.03*broad+.37*grain;
  float shore=1.-smoothstep(tideline-.47,tideline+1.18,p.y);
  vec3 bank=vec3(0.);
  if(uBed>.5 || shore>.0){
    vec3 gravel=texture2D(uGravel,p.xz*.27+vec2(broad,-broad)*.035).rgb;
    float pebble=dot(gravel,vec3(.28,.55,.17));
    vec3 sand=mix(vec3(.12,.108,.081),vec3(.27,.24,.185),broad);
    bank=mix(sand,mix(vec3(pebble),gravel,.54),.87);
    if(uBed<.5){
      float wrack=smoothstep(.41,.67,fb(p.xz*.125)+.29*(broad-.5))*(1.-smoothstep(.25,2.1,p.y));
      bank*=mix(vec3(1.),vec3(.47,.53,.39),wrack);
    }
    float moist=1.-smoothstep(-.035,.38+.30*broad+.15*grain,p.y);
    float local=uBed>.5?1.:localSun(p);
    bank*=mix(vec3(.95,.96,.92),vec3(.55,.60,.61),moist)*(.26+sky*.21+key*.49*uLight*sunMask*local);
    vec3 halfDir=normalize(normalize(cameraPosition-p)+sunDir);
    float sheen=moist*smoothstep(.12,.45,pebble)*(.15+.85*pow(1.-abs(halfDir.y),3.));
    bank+=mix(uHaze,uSunColor,key)*sheen*.043;
    vec2 bankUv=(p.xz-uBankRegion.xy)/uBankRegion.zw;
    float canopy=texture2D(uBankShade,bankUv).r;
    float shade=texture2D(uBankShade,bankUv+sunDir.xz*2.6/uBankRegion.zw).r;
    bank*=1.-.28*canopy-.37*shade*(.42+.58*smoothstep(.28,.73,grain));
    bank*=mix(vec3(1.),vec3(.16,.25,.40),uNight);
    if(uBed>.5&&cameraPosition.y<0.)bank*=1.+1.6*uSunColor*bedCaustics(p.xz,max(0.,-p.y))*sunMask;
  }
  col=bank;
  if(uBed<.5 && (shore<.999 || N.y<.77)){
    vec3 uvRock=p*.046+vec3(.27*broad,.16*broad,-.21*broad);
    vec4 rx=texture2D(uRelief,uvRock.zy),ry=texture2D(uRelief,uvRock.xz),rz=texture2D(uRelief,uvRock.xy);
    vec3 perturb=w.x*vec3(0.,rx.g-.5,rx.r-.5)+w.y*vec3(ry.r-.5,0.,ry.g-.5)+w.z*vec3(rz.r-.5,rz.g-.5,0.);
    float cavity=dot(w,vec3(rx.a,ry.a,rz.a));
    float micro=1.-smoothstep(100.,430.,distance(p,cameraPosition));
    vec3 rockNormal=normalize(N+1.95*(perturb-N*dot(perturb,N)));
    float fracture=.5;
    if(micro>.001 && N.y<.83){
      vec3 q=p*.61+vec3(broad*.68,grain*.09,-broad*.52);
      vec4 fine=texture2D(uRelief,q.zy)*w.x+texture2D(uRelief,q.xz)*w.y+texture2D(uRelief,q.xy)*w.z;
      vec3 grit=vec3(fine.r-.5,fine.g-.5,fine.r+fine.g-1.);
      rockNormal=normalize(rockNormal+micro*1.36*(grit-rockNormal*dot(rockNormal,grit)));
      fracture=mix(.5,fine.a*.56+fine.b*.44,micro);
    }
    vec3 forestTex=texture2D(uForest,p.xz*.12).rgb;
    float rockL=pow(dot(w,vec3(rx.b,ry.b,rz.b)),2.2);
    float forestL=dot(forestTex,vec3(.3,.55,.15));
    float crosswall=dot(p.xz,vec2(.74,.67));
    vec2 cliff=vec2(crosswall+.29*p.y,p.y-.21*p.x);
    float face=fb(cliff*.076+vec2(broad,-broad)*.84);
    float breakup=fb(cliff*.47+1.7*face);
    float runoff=fb(vec2(crosswall*.24+face*.97,p.y*.027+.19*breakup));
    float groove=smoothstep(.49,.79,runoff)*(.38+.62*smoothstep(.23,.69,face));
    float bedding=p.y*.41+p.x*.037-p.z*.013+3.7*face+.9*breakup;
    float seam=smoothstep(.90,.997,cos(bedding))*smoothstep(.53,.70,breakup);
    float chalk=clamp(rockL*2.15+.67*face+.36*(breakup-.5)-.48*groove,0.,1.);
    vec3 rock=mix(vec3(.065,.075,.064),vec3(.50,.456,.378),chalk);
    rock*=(1.-.48*groove-.32*seam)*mix(.40,1.,cavity)*(.65+.70*fracture);
    if(uClimbing>.5){
      float detail=1.-smoothstep(2.,9.,distance(p,cameraPosition));
      if(detail>.0){
        vec3 micro=p*.62;
        vec4 grains=texture2D(uRelief,micro.zy)*w.x+texture2D(uRelief,micro.xz)*w.y+texture2D(uRelief,micro.xy)*w.z;
        vec2 faceUv=vec2(dot(p.xz,vec2(.74,.67)),p.y-.14*p.x);
        float cleft=fb(faceUv*vec2(5.8,19.)+grains.rg*2.4);
        float pockets=smoothstep(.57,.79,cleft);
        rock*=1.+detail*(.49*(grains.b-.5)-.33*(1.-grains.a)-.19*pockets);
        rockNormal=normalize(rockNormal+detail*(.61*(grains.g-.5)+.22*(cleft-.5))*vec3(0.,1.,0.));
      }
    }
    rock=mix(rock,vec3(.236,.193,.143),seam*.19);
    // Rooted shelves and dark, damp pockets interrupt the large exposed scarps.
    float exposure=fb(p.xz*.016+vec2(.012,-.006)*p.y);
    float pockets=(face-.49)*.64+(breakup-.50)*.38+(runoff-.49)*.25+.87*(exposure-.5);
    float cover=smoothstep(.10,.49,N.y+pockets+(broad-.48)*.31);
    cover=max(cover,.46*smoothstep(.42,.70,runoff)*smoothstep(.34,.69,breakup));
    cover=max(cover,(1.-smoothstep(4.,23.,p.y))*.91*smoothstep(.12,.69,N.y));
    if(cover<.97){
      vec3 q=p*.094+vec3(.15*broad,.038*face,-.13*broad);
      vec3 sampleColor=texture2D(uLimestone,q.zy).rgb*w.x+texture2D(uLimestone,q.xz).rgb*w.y+texture2D(uLimestone,q.xy).rgb*w.z;
      float mineral=dot(sampleColor,vec3(.30,.54,.16));
      rock*=clamp(.49+1.94*sqrt(mineral),.56,1.42)*mix(vec3(1.),sampleColor/max(.035,mineral),.12);
    }
    float crown=dot(texture2D(uCanopy,p.xz*.058+vec2(.031,-.047)*p.y+face*.038).rgb,vec3(.25,.58,.17));
    float leaves=clamp(.01+5.2*crown+.25*face+.22*breakup+.15*forestL,0.,1.);
    vec3 plant=mix(vec3(.009,.020,.014),vec3(.085,.130,.052),leaves);
    plant*=.67+.43*breakup+.23*smoothstep(.2,.68,grain);
    col=mix(rock,plant,cover);
    vec3 surfaceNormal=normalize(mix(rockNormal,N,cover*.72));
    key=max(0.,dot(surfaceNormal,sunDir));
    float skylight=clamp(.43+.57*dot(surfaceNormal,normalize(vec3(-.44,.82,.38))),.08,1.);
    vec3 ambient=mix(vec3(.205,.28,.31),vec3(.56,.65,.64),skylight);
    vec3 irradiance=textureCubeUV(uSkyEnv,surfaceNormal,1.).rgb;
    ambient=mix(ambient,vec3(.096,.145,.183)+irradiance*.28,clear*.88);
    float ridge=mix(vHorizon.x,vHorizon.y,smoothstep(-.58,.58,sunDir.x));
    float sunSlope=sunDir.y/max(.25,length(sunDir.xz));
    float direct=mix(smoothstep(ridge-.13,ridge+.16,sunSlope),sunMask,.52+.48*clear);
    float openSky=1.-.34*smoothstep(.16,1.8,.5*(vHorizon.x+vHorizon.y));
    col*=ambient*(.77+.09*uRain)*openSky + uSunColor*vec3(1.04,1.,.93)*(.018+key*mix(.045,1.,direct))*uLight*(1.-.34*uRain);
    col+=rock*uSunColor*pow(max(0.,dot(surfaceNormal,normalize(sunDir+vec3(-.49,.18,.19)))),2.)*(.32*uDusk+.115*uRain)*(1.-cover);
    col*=mix(vec3(1.),vec3(.26,.42,.62),uNight);
    if(uHeadlamp.w>.001){
      vec3 beam=p-uHeadlamp.xyz;
      float r=length(beam);
      if(r<9.){
        vec3 ray=beam/max(.01,r);
        float cone=smoothstep(.69,.968,dot(ray,uHeadlampDir));
        col+=rock*vec3(1.,.84,.63)*cone*uHeadlamp.w*(.22+.78*max(0.,dot(surfaceNormal,-ray)))
          *(1.-smoothstep(6.,9.,r))/(1.+.064*r*r);
      }
    }
    float wet=(1.-smoothstep(1.14,1.54,p.y+.18*(grain-.5)))*(1.-cover);
    if(wet>.001){
      float roughness=mix(.66+.24*fracture,.15+.10*fracture,wet);
      vec3 eye=normalize(cameraPosition-p);
      float fresnel=.035+.40*pow(1.-max(0.,dot(eye,surfaceNormal)),5.);
      col=col*(1.-.40*wet)+textureCubeUV(uSkyEnv,reflect(-eye,surfaceNormal),roughness).rgb*fresnel*wet*.84;
    }
    col=mix(col,bank,shore*smoothstep(.36,.86,N.y));
  }
  gl_FragColor=vec4(uBed>.5 ? col : aerial(col*(1.-.20*uRain),p,cameraPosition),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Hs=`varying vec3 vRay;
void main(){
  vRay=position;
  vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
  gl_Position=clip.xyww;
}
`,Vs=`varying vec3 vRay;
uniform sampler2D uCloudMask;
void main(){
  vec3 ray=normalize(vRay);
  float y=max(ray.y,0.),mu=dot(ray,uSun);
  float rayleigh=.75*(1.+mu*mu);
  float g=.78;
  float mie=(1.-g*g)/pow(max(.055,1.+g*g-2.*g*mu),1.5);
  vec3 sky=mix(uHorizon,uSkyTop,pow(smoothstep(-.085,.70,y),.57));
  sky*=.88+.09*rayleigh;
  sky+=uSunColor*min(1.25,mie*.023)*(.40+.60*uDusk);
  vec2 plane=ray.xz/(.10+y)*5.6+vec2(uTime*.012*uWind,20.);
  float wisps=fb(plane*vec2(.58,1.65));
  float cl=fb(plane*.73+vec2(wisps*1.6,-wisps*1.1));
  vec2 cloudUv=vec2(atan(ray.z,ray.x)*.15915494+.62+uTime*.00013*uWind,asin(clamp(y,0.,1.))*.63661977);
  cloudUv+=vec2(wisps-.5,cl-.5)*.009;
  float billow=texture2D(uCloudMask,cloudUv).r;
  float density=clamp(smoothstep(.31,.83,cl)*.22+smoothstep(.09,.82,billow)*.93,0.,1.)*smoothstep(.001,.07,y);
  float lightEdge=smoothstep(.39,.60,fb(plane*.93+vec2(wisps*3.6+.9,-wisps*1.6+.6)));
  vec3 cloud=mix(uSkyTop*(.64+.10*cl),uHorizon*(1.07+.32*lightEdge),.24+billow*.54+.22*lightEdge);
  float clear=(1.-uRain)*(1.-uDusk)*(1.-uNight);
  sky=mix(sky,cloud,density*(.76+.18*uRain-.43*clear));
  sky+=vec3(.16,.038,.019)*uDusk*(1.-uNight)*density*lightEdge;
  sky=mix(sky,uHorizon*(.99+.06*wisps),smoothstep(.53,.79,wisps)*(.13+.13*uRain));
  float overcast=uRain*(.29+.31*smoothstep(.22,.74,wisps));
  sky=mix(sky,mix(uHaze,uHorizon,.27),overcast);
  sky=mix(sky,mix(uHaze,uHorizon,.65),.49*(1.-smoothstep(.0,.092,y)));
  float disc=smoothstep(cos(.011+.004*uRain),cos(.008-.003*uRain),mu);
  sky+=uSunColor*(disc*(3.0+uNight*1.1)+pow(max(mu,0.),165.)*(.34+.29*uDusk))*(1.-density*.74)*(1.-.77*uRain);
  vec2 sp=ray.xz/max(.10,ray.y+.42)*510.;
  float star=n2(floor(sp)*3.17);
  sky+=vec3(.68,.80,.98)*smoothstep(.976,1.,star)*(1.-smoothstep(.04,.34,length(fract(sp)-.5)))*uNight*smoothstep(.04,.30,y);
  sky=mix(sky,mix(vec3(.075,.093,.061),vec3(.009,.018,.025),uNight),smoothstep(.02,.40,-ray.y));
  gl_FragColor=vec4(valleyLight(sky,cameraPosition,ray,4000.),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,qs=`attribute vec4 ribbon;
uniform float uTime,uWind;
varying vec2 vUv;
varying float vSeed,vVeil;
void main(){
  vUv=uv; vSeed=ribbon.w;vVeil=ribbon.z;
  vec3 center=instanceMatrix[3].xyz;
  vec3 right=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));
  center.x+=sin(uTime*.035+ribbon.w)*uWind*4.;
  vec3 world=center+right*position.x*ribbon.x+vec3(0.,position.y*ribbon.y,0.);
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}
`,Gs=`varying vec2 vUv;
varying float vSeed,vVeil;
void main(){
  vec2 q=vUv*2.-1.;
  float edge=(1.-smoothstep(.50,.99,abs(q.x)))*(1.-smoothstep(.55,.99,abs(q.y)));
  float drift=uTime*(.032+.018*fract(vSeed))*uWind;
  vec2 uv=vec2(vUv.x*6.+vSeed-drift,vUv.y*2.3+vSeed*.71);
  float fold=fb(uv*.87);
  float air=fb(uv*vec2(2.7,1.35)+vec2(.17*drift,fold*2.4));
  float filaments=fb(uv*vec2(5.8,2.8)+air*1.6);
  float h=q.y+(fold-.5)*1.06+(.12-.36*fract(vSeed))*q.x;
  float body=exp(-4.4*h*h)*smoothstep(.24,.81,.71*air+.29*filaments);
  float wisp=exp(-14.*(h-.32)*(h-.32))*smoothstep(.47,.81,fold)*filaments;
  float opacity=(body+.32*wisp)*(.007+(.24+.31*vVeil)*uRain+.032*uDusk);
  vec3 light=mix(uHaze,uHorizon,.24+.29*air)*(.92+.23*air);
  gl_FragColor=vec4(light,clamp(edge*opacity*min(uDensity/.0015,1.7),0.,.84));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Ys=`uniform mat4 textureMatrix;
uniform float uTime,uWave;
in float riverDepth;
out vec4 vMirror,vScreen;
out vec3 vWorld;
out float vDepth;
void main(){
  vec4 local=vec4(position,1.);
  vMirror=textureMatrix*local;
  vWorld=(modelMatrix*local).xyz;
  vWorld.y+=uWave*.026*sin(vWorld.x*.16+vWorld.z*.12+uTime*.86)*smoothstep(0.,.8,riverDepth);
  vDepth=riverDepth;
  vScreen=projectionMatrix*viewMatrix*vec4(vWorld,1.);
  gl_Position=vScreen;
}
`,Xs=`uniform sampler2D tDiffuse,uBottom;
uniform vec2 uRaft,uHeading;
uniform vec3 uLamp;
#ifdef RIVER_SCOUT_WAKE
uniform int uScoutWakeCount;
uniform vec4 uScoutWake[24],uScoutBounds;
uniform vec4 uContactRipples[4];
uniform vec4 uWader;
uniform vec4 uHullPose,uHullSize;
uniform sampler2D uBedDepth;
uniform mat4 projectionMatrix;
#endif
in vec4 vMirror,vScreen;
in vec3 vWorld;
in float vDepth;
out vec4 outColor;
vec2 wave(vec2 p,vec2 dir,float freq,float weight,float speed,float t){
  return weight*dir*cos(dot(p,dir)*freq+t*speed);
}
#ifdef RIVER_SCOUT_WAKE
vec2 scoutWake(vec2 p,float t,out float foam){
  vec2 gradient=vec2(0.);
  foam=0.;
  if(uScoutWakeCount<2 || any(lessThan(p,uScoutBounds.xy)) || any(greaterThan(p,uScoutBounds.zw)))return gradient;
  float closest=1e6,width=.34,strength=0.,side=0.;
  vec2 crossWave=vec2(0.);
  for(int i=1;i<24;i++){
    if(i>=uScoutWakeCount)break;
    vec4 a=uScoutWake[i-1],b=uScoutWake[i];
    vec2 along=b.xy-a.xy;
    float len2=dot(along,along);
    if(len2<.004)continue;
    float u=clamp(dot(p-a.xy,along)/len2,0.,1.);
    vec2 d=p-mix(a.xy,b.xy,u);
    float d2=dot(d,d);
    if(d2>=closest)continue;
    closest=d2;crossWave=vec2(-along.y,along.x)*inversesqrt(len2);side=sign(dot(d,crossWave));
    width=mix(a.w,b.w,u);strength=mix(a.z,b.z,u);
  }
  float offset=sqrt(closest);
  if(offset>width+1.38)return gradient;
  vec2 advect=p+vec2(.26,-.17)*t;
  vec2 eddy=vec2(fb(advect*1.3),fb(advect*1.9+37.))-.5;
  float churn=fb(advect*4.6+eddy*2.7);
  float flecks=fb(advect*21.+eddy*7.6);
  float swirls=fb(advect*.91+eddy*2.);
  vec2 bubbles=advect*.28+eddy*.24+crossWave*(.06*churn);
  float pores=texture(uNoise,bubbles).b;
  float cells=texture(uNoise,bubbles*1.91+eddy.yx*.17).b;
  float edge=offset-width+eddy.x*(.72+.42*width);
  float ridge=exp(-abs(edge)*2.7);
  float jet=exp(-offset*offset/max(.10,width*.54));
  float core=(1.-smoothstep(-.29,.48,edge))*exp(-.20*width);
  float lace=exp(-11.*min(pores,cells+.023));
  float islands=smoothstep(.33,.67,swirls+.49*(churn-.5));
  float froth=mix(.09+.76*lace,.28+.68*churn+.35*flecks,islands);
  float aerated=smoothstep(.28,.63,flecks+.24*(churn-.5));
  foam=strength*(core*(.24+.65*islands)*froth+jet*froth*(.50+.45*islands)+.59*ridge*(.22+.78*islands)*lace)*(.45+.68*aerated);
  return crossWave*side*(.12*ridge*cos(edge*7.4-t)+.027*core*(swirls-.5))*strength;
}
#endif
void main(){
  vec2 p=vWorld.xz;
  vec3 V=normalize(cameraPosition-vWorld);
  float dist=length(cameraPosition-vWorld);
  float t=uTime*(.72+.28*uWind),f=fb(p*.12);
  float daylight=(1.-uRain)*(1.-uNight),sunMask=valleySun(vWorld+vec3(0.,.32,0.));
  float tangent=.378*cos(p.y*.0059+.45)+.418*cos(p.y*.011-.55);
  vec2 flow=normalize(vec2(tangent,1.));
  float windField=fb(p*.036+flow*t*.027);
  vec2 q=p+flow*t*.11+vec2(f*3.8+windField,windField*3.4);
  float micro=1.-smoothstep(55.,420.,dist);
  vec2 slope=wave(q,normalize(vec2(.89,.42)),1.37,.014,.85,t)+wave(q,normalize(vec2(-.52,.86)),2.17,.010,1.23,t);
  slope+=micro*(wave(q,normalize(vec2(.26,.97)),3.71,.010,1.58,t)+wave(q,normalize(vec2(.99,-.17)),5.85,.008,1.91,t));
  slope+=.010*vec2(n2(q*1.66)-.5,n2(q*2.37+28.)-.5);
  slope+=daylight*micro*(wave(q,normalize(vec2(.76,.65)),10.2,.019,2.18,t)
    +wave(q+windField,normalize(vec2(-.42,.91)),15.7,.014,2.82,t));
  slope*=uWave*(.69+.26*uRain)*(.48+.61*uWind)*(.45+.91*windField);
  if(uRain>.005 && micro>.001){
    vec2 cell=floor(p*1.75),drop=fract(p*1.75)-.15-.69*vec2(n2(cell*3.9),n2(cell*4.8+83.));
    float radius=length(drop),age=fract(t*.72+n2(cell*7.2)*8.);
    float ring=sin((radius-age*.56)*56.)*exp(-58.*abs(radius-age*.56))*(1.-age);
    slope+=uRain*micro*.040*ring*drop/max(.08,radius);
    #ifdef RIVER_SCOUT_WAKE
    vec2 fine=p*3.7+vec2(17.,31.),tile=floor(fine);
    float seed=fb(tile*.87),phase=fract(t*(.97+.45*seed)+7.*seed);
    vec2 offset=fract(fine)-.21-.56*vec2(seed,n2(tile+37.));
    float r=length(offset),front=r-phase*.45;
    slope+=uRain*micro*.025*offset/max(.07,r)*cos(front*76.)*exp(-54.*abs(front))*(1.-phase);
    #endif
  }
  vec2 rel=p-uRaft;float behind=-dot(rel,uHeading);
  float lateral=dot(rel,vec2(uHeading.y,-uHeading.x));
  float spread=max(0.,behind);
  float meander=(fb(p*.43-flow*t*.11)-.5)*(.34+.068*spread);
  float wakeD=abs(lateral+meander)-(.20*spread+.61+.083*sin(spread*.77-t*.64));
  float wake=exp(-abs(wakeD)*1.39)*smoothstep(-3.7,1.4,behind)*(1.-smoothstep(4.,23.,behind))*(.43+.72*f);
  slope+=vec2(uHeading.y,-uHeading.x)*sign(lateral)*.060*wake*cos(wakeD*6.2+1.7*f-t*.85);
  #ifdef RIVER_SCOUT_WAKE
  float scoutFoam;
  slope+=scoutWake(p,t,scoutFoam);
  for(int i=0;i<4;i++){
    vec4 hit=uContactRipples[i];
    float age=uTime-hit.z;
    if(hit.w<=0. || age<0. || age>1.5)continue;
    vec2 delta=p-hit.xy;
    float d2=dot(delta,delta);
    float spread=max(1.,hit.w);
    if(d2>4.*spread*spread)continue;
    float r=sqrt(d2),ring=r/spread-.11-age*.88;
    float energy=hit.w*exp(-11.*abs(ring))*(1.-smoothstep(.2,1.5,age));
    slope+=delta/max(.025,r)*(.15*sin(27.*ring)*energy);
    scoutFoam=max(scoutFoam,.17*energy);
  }
  #endif
  vec3 N=normalize(vec3(-slope.x,1.,-slope.y));
  float incidence=max(.006,dot(N,V)),fresnel=.021+.979*pow(1.-incidence,5.);
  vec2 reflected=vMirror.xy/vMirror.w;
  float distortion=(.35+.65*micro)/max(1.,dist*.016);
  reflected+=vec2(slope.x*.25,slope.y*.34)*distortion;
  vec3 reflection=texture(tDiffuse,clamp(reflected,.001,.999)).rgb;
  vec2 screen=vScreen.xy/vScreen.w*.5+.5;
  vec2 refracted=clamp(screen+slope*.053*min(1.5,vDepth),.001,.999);
  vec3 bottom=texture(uBottom,refracted).rgb;
  float thickness=max(0.,vDepth)/max(.55,incidence);
  #ifdef RIVER_SCOUT_WAKE
  if(uWader.z>.5 && distance(p,uWader.xy)<2.2){
    float z=texture(uBedDepth,refracted).r*2.-1.;
    float behind=projectionMatrix[3][2]/(z+projectionMatrix[2][2]);
    thickness=clamp((behind-vScreen.w)*dist/max(.01,vScreen.w),0.,thickness);
  }
  #endif
  vec3 transmission=exp(-vec3(.57,.25,.23)*thickness);
  vec3 jade=mix(vec3(.056,.121,.099),vec3(.019,.070,.067),smoothstep(.55,6.2,vDepth));
  jade*=(.79+.26*windField)*(1.-.24*uDusk);
  jade*=mix(vec3(1.),vec3(.15,.31,.48),uNight);
  jade*=mix(vec3(.57,.72,.82),vec3(1.08,1.14,1.07),sunMask*daylight+.45*(1.-daylight));
  if(vDepth<3.8&&dist<190.){
    vec2 floorPoint=p-V.xz*max(0.,vDepth)/max(.67,V.y);
    float caustic=bedCaustics(floorPoint+slope*.34,vDepth)*sunMask*(1.-smoothstep(75.,190.,dist));
    bottom*=1.+1.55*uSunColor*caustic;
    if(cameraPosition.y>0.)bottom*=mix(.53,1.,localSun(vec3(floorPoint.x,-vDepth,floorPoint.y)));
  }
  vec3 body=mix(jade,bottom,transmission);
  body=aerial(body,vWorld,cameraPosition);
  float wetEdge=smoothstep(.001,.21,vDepth);
  float reflectance=clamp(fresnel+.073*smoothstep(.35,4.,vDepth),.02,.98)*wetEdge;
  reflectance*=1.-daylight*.47*(1.-smoothstep(.58,2.3,vDepth));
  reflection*=1.+uRain*.052*smoothstep(.16,.57,dot(reflection,vec3(.21,.72,.07)));
  vec3 col=mix(body,reflection,reflectance);
  if(vDepth<.38){
    float wash=fb(vec2(p.y*.67-t*.13,p.x*.53));
    float lip=.049+.079*wash+.023*sin(p.y*1.17-t*1.16);
    float lace=exp(-abs(vDepth-lip)/.047)*smoothstep(.40,.76,windField*.36+wash*.64);
    col=mix(col,mix(uHaze,vec3(.52,.54,.49),.34),.39*lace*(1.-uNight*.83));
  }
  vec3 H=normalize(V+uSun);
  float sparkle=pow(max(0.,dot(N,H)),mix(480.,1360.,micro));
  col+=uSunColor*sparkle*(.83+3.85*daylight+3.6*uDusk)*(.24+.76*f)*(.18+.82*wetEdge)*(1.-.79*uRain)*sunMask;
  vec3 toLamp=uLamp-vWorld;
  float lampGlint=pow(max(0.,dot(normalize(normalize(toLamp)+V),N)),92.);
  col+=vec3(1.,.32,.061)*lampGlint*(.008+.98*uNight+.18*uDusk)/(1.+.29*dot(toLamp,toLamp));
  col+=vec3(.040,.048,.043)*wake*(.40+.60*f)*(1.-uNight*.8);
  #ifdef RIVER_SCOUT_WAKE
  vec2 relative=p-uHullPose.xy;
  if(dot(relative,relative)<16.&&uHullSize.w>.01){
    vec2 heading=normalize(uHullPose.zw);
    float z=dot(relative,heading)/uHullSize.y,x=abs(dot(relative,vec2(heading.y,-heading.x)));
    float beam=uHullSize.x*(1.-.93*pow(clamp((z+.03)/1.03,0.,1.),2.15))*.92;
    float edge=max(x-beam,(abs(z)-1.)*uHullSize.y);
    float occlusion=exp(-max(edge,0.)*6.3)*(1.-smoothstep(.92,1.09,abs(z)));
    col*=1.-occlusion*uHullSize.w*.57;
    float bow=exp(-abs(edge-.095-.049*sin(z*27.-t*2.8))/.105)*smoothstep(-.51,.47,z)*(1.-smoothstep(.93,1.06,z));
    scoutFoam=max(scoutFoam,bow*smoothstep(1.5,12.,uHullSize.z)*(.54+.40*f)*uHullSize.w);
  }
  if(scoutFoam>.001)col=mix(col,aerial(mix(vec3(.51,.66,.70),vec3(.88,.94,.91),sunMask)*(1.-.77*uNight),vWorld,cameraPosition),min(.94,scoutFoam)*wetEdge);
  #endif
  col=mix(col,mix(uHaze,uHorizon,.28),smoothstep(420.,2000.,dist)*.19);
  outColor=vec4(col,1.);
  #define gl_FragColor outColor
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function Zs(){const a=qe(315),o=Float32Array.from({length:16384},a),s=new Uint8Array(512*512*4),i=Float32Array.from({length:256*2},()=>.16+.68*a());function l(c,h){const u=Math.floor(c),g=Math.floor(h);let p=c-u,m=h-g;p*=p*(3-2*p),m*=m*(3-2*m);const f=o[(g&127)*128+(u&127)],v=o[(g&127)*128+(u+1&127)],b=o[(g+1&127)*128+(u&127)],S=o[(g+1&127)*128+(u+1&127)];return(f+(v-f)*p)*(1-m)+(b+(S-b)*p)*m}for(let c=0;c<512;c++)for(let h=0;h<512;h++){const u=(h+.5)*128/512,g=(c+.5)*128/512,p=4*(c*512+h),m=l(u,g);s[p]=Math.round(255*m),s[p+1]=Math.round(255*(.56*m+.28*l(u*2+29,g*2+13)+.16*l(u*4-7,g*4+43)));const f=u/8,v=g/8,b=Math.floor(f),S=Math.floor(v);let D=9,F=9;for(let _=-1;_<=1;_++)for(let A=-1;A<=1;A++){const k=2*((S+_&15)*16+(b+A&15)),R=(b+A+i[k]-f)**2+(S+_+i[k+1]-v)**2;R<D?(F=D,D=R):R<F&&(F=R)}s[p+2]=Math.round(255*Math.min(1,Math.sqrt(F)-Math.sqrt(D))),s[p+3]=255}const r=new go(s,512,512,Nn);return r.wrapS=r.wrapT=jt,r.magFilter=Lt,r.minFilter=vo,r.generateMipmaps=!0,r.needsUpdate=!0,r}async function Ks(t,e,n){const a=Zs(),o=new an,[s,i,l,r,c,h]=await Promise.all(["understory","gravel","canopy","clouds","limestone-relief","limestone"].map(async I=>{const d=await o.loadAsync("./materials/"+I+".webp");return d.wrapS=jt,d.wrapT=I==="clouds"?tn:jt,d.colorSpace=I==="clouds"||I==="limestone-relief"?Jo:Nt,d.anisotropy=4,d})),u={...e,uNoise:{value:a},uBankShade:{value:null},uBankRegion:{value:new Pe(-320,-800,640,1600)},uSkyEnv:{value:null},uNearShadow:{value:null},uNearMatrix:{value:new _e},uRelief:{value:c},uGravel:{value:i},uCanopy:{value:l}},g=new Fe({vertexShader:Hs,fragmentShader:Rt+Vs,uniforms:{...u,uCloudMask:{value:r}},depthWrite:!1,side:Rn}),p=new we(new Yt(1,24,12),g);p.name="大气散射天空",p.renderOrder=2,p.frustumCulled=!1,t.add(p);const m={uHeadlamp:{value:new Pe},uHeadlampDir:{value:new q},uClimbing:{value:0}},f={...u,...m,uForest:{value:s},uLimestone:{value:h},uBed:{value:0}},v=Rt+qt+Os,b=new Fe({uniforms:f,vertexShader:Wo,fragmentShader:v+Oo}),S=new Fe({uniforms:{...f,uBed:{value:1}},vertexShader:Wo,fragmentShader:v+Oo}),D=[0,1,2.7,5,8,12];for(let I=16;I<310;I+=3.9)D.push(I);for(let I=312;I<575;I+=8.3)D.push(I);for(let I=580;I<1410;I+=15)D.push(I);for(let I=1430;I<=3e3;I+=60)D.push(I);const F=149.5,_=Ss(),A=[],k=[[],[]];for(let I=$e;I<nt-.01;I+=F){const d=Math.min(nt,I+F),x=d<-810||I>650?23:44;for(let w=0;w<x;w++)A.push(I+(d-I)*w/x);for(const w of[-1,1]){const L=Pt(x+1,D.length,(j,z)=>{const U=I+(d-I)*z/x,G=ve(U,w)+w*D[j];return[G,Ve(G,U),U]},w<0);_(L),k[w<0?0:1].push(L)}}A.push(nt);function R(I,d){const x=I<De(d)?-1:1,w=k[x<0?0:1],L=de.clamp(Math.floor((d-$e)/F),0,w.length-1),j=w[L].getAttribute("position"),z=D.length,U=j.count/z-1,G=de.clamp((d-$e-L*F)*U/F,0,U-1e-5),J=Math.floor(G),O=G-J,ee=J*z,ue=j.getX(ee),Be=j.getX(ee+z),pt=x*(I-de.lerp(ue,Be,O));let Le=0,ot=z-1;for(;ot-Le>1;){const so=ot+Le>>1;D[so]<=pt?Le=so:ot=so}const mt=D[ot]-D[Le],$t=de.clamp((pt-D[Le])/mt,0,1),Ft=ee+Le,Jt=j.getY(Ft),_o=j.getY(Ft+1),To=j.getY(Ft+z),eo=j.getY(Ft+z+1),to=$t+O<=1,oo=to?_o-Jt:eo-To,no=to?To-Jt:eo-_o,Mn=to?Jt+oo*$t+no*O:eo-oo*(1-$t)-no*(1-O),zo=x*oo/mt,Sn=(no-zo*(Be-ue))*U/F;return{height:Mn,up:1/Math.hypot(1,zo,Sn)}}const P=k.flat();for(const I of[-1,1]){const d=I<0?$e:nt,x=Pt(53,151,(w,L)=>{const j=(w-75)*46,z=d+I*(L*29-25),U=L*29-25,G=Ve(j,d)*(1-xe(0,190,U)),J=ie(j*.006,z*.003)*173+ie(j*.016,z*.007)*74,O=.24+.76*Math.pow(.5+.5*Math.cos(U*.019+j*.0013+ie(j*.007,5)*3.6),2);return[j,G+xe(-24,210,U)*(49+J*O)-3,z]},I<0);x.setAttribute("horizon",new Je(new Float32Array(x.getAttribute("position").count*2),2)),P.push(x)}const y=P.length;P.push(...Is());const E=P.length,B=Ws(n,P,y,e);for(const I of[u,b.uniforms,S.uniforms])Object.assign(I,B.uniforms);const W=new rn(E,P.reduce((I,d)=>I+d.getAttribute("position").count,0),P.reduce((I,d)=>I+d.index.count,0),b);W.name="峰林、远岫与临水岩壁";const K=[],se=new Map,T=new ln,Q=new _e;for(const[I,d]of P.entries()){const x=W.addGeometry(d),w=W.addInstance(x);d.computeBoundingBox(),se.set(W.getGeometryRangeAt(x).start,d.boundingBox),I>=y&&(K.push(w),W.setVisibleAt(w,!1))}W.perObjectFrustumCulled=!1,W.setCustomSort((I,d)=>{T.setFromProjectionMatrix(Q.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse));let x=0;for(const w of I)T.intersectsBox(se.get(w.start))&&(I[x++]=w);I.length=x,I.sort((w,L)=>w.z-L.z)}),W.computeBoundingSphere(),t.add(W);const V=[.16,.34,.52,.67,.79,.88,.935,.968,.986,.995,1,1.035],te=[...V.map(I=>-I).reverse(),0,...V],ne=Pt(A.length,te.length,(I,d)=>{const x=A[d],w=te[I],L=Dt(x),j=De(x)+w*L,z=(Math.abs(w)-1)*L;return[j,(z>=0?Ve(j,x):Xt(z,j,x))-.008,x]});ne.setAttribute("horizon",new Je(new Float32Array(ne.getAttribute("position").count*2),2));const me=new we(ne,S);me.layers.set(1),t.add(me),P.push(ne);const Te=Pt(A.length,te.length,(I,d)=>{const x=A[d];return[De(x)+te[I]*Dt(x),-x,0]}),ye=Te.getAttribute("position"),ze=new Float32Array(ye.count);for(let I=0;I<ye.count;I++){const d=ye.getX(I),x=-ye.getY(I),w=Math.abs(d-De(x))-Dt(x);ze[I]=w>=0?0:-Xt(w,d,x)}Te.setAttribute("riverDepth",new Je(ze,1));const ge=new Qt(Te,{textureWidth:768,textureHeight:512,clipBias:.001,multisample:0,shader:{name:"漓江水面 GLSL 300 es",uniforms:{tDiffuse:{value:null},textureMatrix:{value:new _e},color:{value:new he}},vertexShader:Ys,fragmentShader:v+Xs}});let be=!1,Ce=!0,Ge=!1;function C(I,d,x,w){x.position.y>220?be=!0:x.position.y<150&&(be=!1);const L=be?.4:Ge?w==="high"?.64:.5:.72,j=ge.getRenderTarget(),z=Math.max(1,Math.round(I*L/8)*8),U=Math.max(1,Math.round(d*L/8)*8);(j.width!==z||j.height!==U)&&(j.setSize(z,U),Ce=!0);const G=x.matrixWorld.elements,J=.5+.5*x.projectionMatrix.elements[5]*G[9]/Math.max(.001,Math.hypot(G[8],G[10])),O=Math.ceil(U*de.clamp(J+.065,0,1));j.scissor.set(0,0,z,Math.max(1,O)),j.scissorTest=O<U}const H=ge.onBeforeRender.bind(ge),X=new _e,ae=new _e,$=new q;let le=-1/0,Ue=-1,st=-1,it=-1;ge.onBeforeRender=(...I)=>{const d=I[2],x=e.uTime.value-le,w=X.equals(d.matrixWorld),L=ae.equals(d.projectionMatrix),j=Ge?$.distanceToSquared(e.uSun.value)<1e-6&&Math.abs(Ue-e.uDensity.value)<1e-6&&Math.abs(st-e.uRain.value)<.004:$.distanceToSquared(e.uSun.value)<1e-12&&Ue===e.uDensity.value&&st===e.uRain.value;!Ce&&x>=0&&x<1/24&&w&&L&&j&&it===e.uWind.value||(H(...I),X.copy(d.matrixWorld),ae.copy(d.projectionMatrix),$.copy(e.uSun.value),le=e.uTime.value,Ue=e.uDensity.value,st=e.uRain.value,it=e.uWind.value,Ce=!1)},ge.rotation.x=-Math.PI/2,ge.frustumCulled=!1,ge.name="黄布倒影";const je=new ft(512,384,{type:xt,depthBuffer:!0});let Ye=null;const Re=ge.material;Re.glslVersion=En,Re.side=jn;const Xe={uRaft:{value:new fe(0,5e3)},uHeading:{value:new fe(0,-1)},uLamp:{value:new q(0,1.4,5e3)}},tt=Fs();Object.assign(Re.uniforms,u,Xe,tt,{uBottom:{value:je.texture},uBedDepth:{value:null}});function at(I){for(const d of K)W.setVisibleAt(d,I);I||(m.uHeadlamp.value.w=0,m.uClimbing.value=0),Ge=I,I&&(Ye??=new xo(je.width,je.height)),je.dispose(),je.depthTexture=I?Ye:null,Re.uniforms.uBedDepth.value=je.depthTexture,I?Re.defines.RIVER_SCOUT_WAKE=1:delete Re.defines.RIVER_SCOUT_WAKE,Re.needsUpdate=!0,Ce=!0}t.add(ge);const Y=[[-119,27,-78,158,23],[-137,54,-175,142,41],[107,28,-141,176,37],[102,74,-226,176,44],[-90,38,-355,164,27],[75,47,-442,203,41],[8,15,-555,161,25]],re=qe(104),oe=76+Y.length,Me=new Kt(1,1),Ze=[],Ne=new bt(Me,new Fe({uniforms:u,vertexShader:qs,fragmentShader:Rt+Gs,transparent:!0,depthWrite:!1,side:et,forceSinglePass:!0}),oe),Ae=new _e;for(let I=0;I<oe-Y.length;I++){const d=$e+re()*(nt-$e),x=I%2===0?1:-1;Ae.makeTranslation(ve(d,x)+x*(30+re()*220),12+re()*55,d),Ne.setMatrixAt(I,Ae),Ze.push(95+re()*230,9+re()*24,0,re()*219)}return Y.forEach(([I,d,x,w,L],j)=>{Ne.setMatrixAt(76+j,Ae.makeTranslation(I,d,x)),Ze.push(w,L,1,re()*219)}),Me.setAttribute("ribbon",new ho(new Float32Array(Ze),4)),Ne.frustumCulled=!1,Ne.renderOrder=3,t.add(Ne),{sky:p,shared:u,boat:Xe,wake:tt,terrain:P,rockCount:E,headlamp:m,reflection:ge,refraction:je,bankSurface:R,fitReflection:C,setExploring:at,farShadow:B,dispose(){B.dispose(),ge.getRenderTarget().dispose(),je.dispose(),Ye?.dispose(),P.forEach(I=>I.dispose())},textures:[a,s,i,l,r,c,h]}}function Qs(){return{uPlayerPush:{value:new Pe},uBoatPush:{value:new Pe},uBrushTrail:{value:new Pe},uBrushFade:{value:0}}}const Ho=`
uniform vec4 uPlayerPush,uBoatPush,uBrushTrail;
uniform float uBrushFade;
vec2 bendAround(vec3 p, vec4 actor) {
  if(actor.z<=0.)return vec2(0.);
  vec2 delta=p.xz-actor.xy;
  float d2=dot(delta,delta);
  if(d2>=actor.z*actor.z)return vec2(0.);
  float d=sqrt(d2);
  float near=1.-smoothstep(.10,actor.z,d);
  return delta/max(d,.09)*near*actor.w;
}
`,$s=`
  if(uBrushFade>.5){
    float fade=smoothstep(.90,1.42,length(cameraPosition-vPlantPos));
    float dither=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    if(fade<dither)discard;
  }
`,Js=`attribute vec4 originWidth;
attribute vec3 heightTileTint;
varying vec2 vAtlas;
varying vec3 vTree,vTint;
varying float vCrownLight;
uniform vec3 uSun;
void main(){
  vec3 o=originWidth.xyz;
  float tile=heightTileTint.y;
  vec3 right=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));
  vec3 world=o+right*position.x*originWidth.w+vec3(0.,(position.y+.5)*heightTileTint.x,0.);
  #ifdef RIVER_SCOUT_PLANTS
  vec2 bend=bendAround(world,uPlayerPush)+bendAround(world,uBoatPush)+bendAround(world,uBrushTrail);
  world.xz+=bend*smoothstep(.03,1.4,world.y-o.y);
  #endif
  float lod=tile<4.?1.:smoothstep(640.,810.,distance(cameraPosition,o));
  world=mix(o,world,lod);
  vTree=world;vTint=heightTileTint.z*vec3(.97,1.,.97);vAtlas=vec2((mod(tile,4.)+uv.x)*.25,uv.y);
  float sideLight=dot(right,uSun)*position.x;
  vCrownLight=clamp(.40+.39*uv.y+.27*sideLight,0.,1.);
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}
`,ei=`uniform sampler2D uAtlas;
varying vec2 vAtlas;
varying vec3 vTree,vTint;
varying float vCrownLight;
uniform float uBrushFade;
void main(){
  #ifdef RIVER_SCOUT_PLANTS
  if(uBrushFade>.5){
    float alpha=smoothstep(1.18,1.62,length(vTree-cameraPosition));
    if(alpha<fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
  }
  #endif
  vec4 leaf=texture2D(uAtlas,vAtlas);
  if(leaf.a<.42) discard;
  float l=dot(leaf.rgb,vec3(.24,.64,.12));
  float crown=clamp(1.47*sqrt(l),0.,1.);
  vec3 col=mix(vec3(.010,.021,.020),vec3(.12,.17,.114),crown)*vTint;
  col*=vec3(.48,.59,.65)+uSunColor*uLight*(.05+.66*vCrownLight*vCrownLight)*(1.-.33*uRain)*valleySun(vTree+vec3(0.,1.2,0.));
  col*=mix(vec3(1.),vec3(.19,.33,.49),uNight);
  gl_FragColor=vec4(aerial(col,vTree,cameraPosition),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function Vo(t,e=!1){const n=qe(981+17*t),a=[],o=new q(0,1,0),s=new he(5721145),i=new he(2178345),l=new he(5532998);function r(g,p,m=0,f=!1){const v=g.getAttribute("position"),b=new he,S=new Float32Array(v.count*3);for(let D=0;D<v.count;D++){const F=v.getX(D),_=v.getY(D),A=v.getZ(D),k=de.clamp((_-.16)*1.08+m+.29*(ie(13*F,15*A)-.5),0,1);b.copy(p?s:i).lerp(p?s:l,k).multiplyScalar(p?.79:.78+.24*k),b.toArray(S,D*3)}if(g.setAttribute("color",new Je(S,3)),!f){const D=new Float32Array(v.count*2);D.fill(-1),g.setAttribute("uv",new Je(D,2))}a.push(g.index?g.toNonIndexed():g),g.index&&g.dispose()}function c(g,p,m){const f=p.clone().sub(g),v=g.clone().lerp(p,.5),b=new Tt(m*.43,m,f.length(),3,1,!0);b.applyQuaternion(new Et().setFromUnitVectors(o,f.normalize())).translate(v.x,v.y,v.z),r(b,!0)}const h=new q(.015,.35,0);e||c(new q(0,-.1,0),h,.052);for(let g=0;g<(e?2:4+t);g++){const p=g*2.399+n()*.6,m=g===0?.04:.18+n()*.19,f=g===0?.8:.5+n()*.26,v=new q(m*Math.cos(p),f,m*Math.sin(p));e||c(h,v,.024);const b=new cn(1,e?0:1),S=b.getAttribute("position"),D=b.getAttribute("normal"),F=(e?.37:.24)+n()*.1,_=(.22+n()*.11)*(t===1?1.21:1);for(let A=0;A<S.count;A++){const k=S.getX(A),R=S.getY(A),P=S.getZ(A),y=.78+.4*ie(k*7+g,P*6+R*3);S.setXYZ(A,v.x+k*F*y,v.y+R*_*y,v.z+P*F*y),D.setXYZ(A,k,R*.86,P)}if(r(b,!1,(n()-.5)*.16),!e){const A=new Kt(F*1.35,_*1.29),k=A.getAttribute("uv");for(let R=0;R<k.count;R++)k.setXY(R,(g%2+.08+k.getX(R)*.84)/4,.4+.59*k.getY(R));A.rotateX(-.36).rotateY(Math.PI*.5-p),A.translate(v.x+Math.cos(p)*F*.72,v.y+.37*_,v.z+Math.sin(p)*F*.72),r(A,!1,.07,!0)}}const u=kt(a);return a.forEach(g=>g.dispose()),u}function ti(t){const e=qe(518+t*71),n=[],a=[],o=[],s=5+t%3,i=e()*2,l=Array.from({length:s},(g,p)=>({a:p*2*Math.PI/s+(e()-.5)*.34+i,r:.73+.34*e(),y:e()*.27}));for(let g=0;g<3;g++)o.push(l.map(({a:p,r:m,y:f})=>{const v=[.7,1,.72][g];return new q(m*Math.cos(p)*v+g*.085,[-.6,-.03,.46][g]+f+.17*Math.cos(p+.9),m*Math.sin(p)*v)}));const r=new he,c=new he(6648387);function h(g,p,m){const f=.81+.19*e();for(const v of[g,p,m])n.push(v.x,v.y,v.z),r.setHex(t%2?9869451:10657685).lerp(c,de.smoothstep(v.y,.25,.77)*(.19+.5*ie(v.x*4+t,v.z*6))),r.multiplyScalar(f*(.72+.28*de.smoothstep(v.y,-.3,.34))),a.push(r.r,r.g,r.b)}for(let g=0;g<s;g++){const p=(g+1)%s;for(let m=0;m<2;m++)h(o[m][g],o[m+1][g],o[m][p]),h(o[m][p],o[m+1][g],o[m+1][p]);h(o[2][g],new q(.12,.67,.02),o[2][p])}const u=new Qe;return u.setAttribute("position",new pe(n,3)),u.setAttribute("color",new pe(a,3)),u.computeVertexNormals(),u}const oi=new q(0,1,0);function At(t,e,n){const a=new bt(t,e,n.length),o=new _t,s=new he;return n.forEach(([i,l,r,c,h,u,g,p],m)=>{o.position.set(i,l,r),o.scale.set(c,h,u),o.rotation.y=g,o.updateMatrix(),a.setMatrixAt(m,o.matrix),a.setColorAt(m,s.setRGB(p*.97,p,p*.97))}),a.computeBoundingSphere(),a}function ni(t,e,n){const a=new Map;e.forEach(([p,,m],f)=>{const v=`${Math.floor(p/128)},${Math.floor(m/128)}`,b=a.get(v);b?b.push(f):a.set(v,[f])});const o=7,s=new Float32Array(e.length*o),i=new q;let l=0;const r=Array.from(a.values(),p=>{const m=l,f=new Fn;for(const b of p){const[S,D,F,_,A,,,k]=e[b],R=_*.5+2;f.expandByPoint(i.set(S-R,D,F-R)),f.expandByPoint(i.set(S+R,D+A,F+R)),s.set([S,D,F,_,A,n[b],k],l),l+=o}const v=f.clone();return v.min.y=-f.max.y,v.max.y=-f.min.y,{start:m,end:l,bounds:f,mirror:v,visible:!1}}),c=new Un(new Float32Array(s.length),o,1).setUsage(dt),h=new Kt(1,1),u=new Bn;u.setIndex(h.index),u.setAttribute("position",h.getAttribute("position")),u.setAttribute("uv",h.getAttribute("uv")),u.setAttribute("originWidth",new Co(c,4,0)),u.setAttribute("heightTileTint",new Co(c,3,4)),u.instanceCount=0;const g=new we(u,t);return g.name="常绿山林",g.frustumCulled=!1,{mesh:g,update(p){let m=!1;for(const v of r){const b=p.intersectsBox(v.bounds)||p.intersectsBox(v.mirror);b!==v.visible&&(v.visible=b,m=!0)}if(!m)return;let f=0;for(const v of r)v.visible&&(c.array.set(s.subarray(v.start,v.end),f),f+=v.end-v.start);u.instanceCount=f/o,f&&(c.clearUpdateRanges(),c.addUpdateRange(0,f),c.needsUpdate=!0)}}}function qo(t,e=!1){const n=qe(t?5620:5380),a=[],o=[],s=[],i=[],l=[],r=(p,m,f=0,v=0,b=0)=>(a.push(p.x,p.y,p.z),o.push(m.r,m.g,m.b),i.push(f),l.push(v,b),a.length/3-1),c=new he;function h(p,m,f,v,b){const S=m.clone().sub(p).normalize(),D=new q().crossVectors(S,Math.abs(S.y)<.95?oi:new q(1,0,0)).normalize(),F=new q().crossVectors(S,D),_=a.length/3,A=e?3:5;for(const[k,R]of[[p,f],[m,v]])for(let P=0;P<A;P++){const y=P*Math.PI*2/A;r(k.clone().addScaledVector(D,R*Math.cos(y)).addScaledVector(F,R*Math.sin(y)),c.setHex(b))}for(let k=0;k<A;k++){const R=(k+1)%A;s.push(_+k,_+R,_+k+A,_+R,_+R+A,_+k+A)}}function u(p,m,f,v,b){const S=new q(-m.z,.08,m.x).normalize().multiplyScalar(v),D=p.clone().addScaledVector(m,f*.48);D.y+=f*.12;const F=p.clone().addScaledVector(m,f);F.y-=f*.31;const _=r(p,b,1);if(r(D.clone().add(S),b,1,.45,1),r(D.clone().sub(S),b,1,.45,-1),r(F,b,1,1),e){s.push(_,_+1,_+2,_+1,_+3,_+2);return}const A=D.clone();A.y+=v*.44,r(A,b.clone().multiplyScalar(1.09),1,.45),s.push(_,_+1,_+4,_,_+4,_+2,_+1,_+3,_+4,_+4,_+3,_+2)}for(let p=0;p<(e?4:t?9:14);p++){let m=function(A){return S.clone().add(new q(Math.cos(v)*A*A*F,D*(A-_*A*A*A),Math.sin(v)*A*A*F))};const f=t&&p%3===0,v=f?(n()-.5)*1.35:n()*Math.PI*2,b=t?1.25:1,S=new q((n()-.5)*b,0,(n()-.5)*b),D=t?4.7+n()*3.3:1+n()*1.7,F=(t?1.55:.67)+n()*(t?2.3:1)+(f?2.6:0),_=f?.86:t?.36:.25;for(let A=0;A<5;A++)h(m(A/5),m((A+1)/5),(t?.041:.021)*(1-A*.13),(t?.037:.015)*(1-A*.15),t?6714464:7961443);for(let A=0;A<(e?4:t?9:4);A++){const k=.3+n()*.68,R=v+(n()-.5)*3.5,P=m(k),y=new q(Math.cos(R),.17+n()*.39-(f?.44:0)*k,Math.sin(R)).normalize(),E=t?.58+n()*1.05:.2+n()*.32,B=P.clone().addScaledVector(y,E);B.y-=.14*E,t&&!e&&h(P,B,.014,.004,6913129);const W=e?5:t?8:4;for(let K=0;K<W;K++){const se=(K+1)/(W+1),T=R+(K%2?1:-1)*(.36+.48*n()),Q=new q(Math.cos(T),.12-se*.6+n()*.32,Math.sin(T)).normalize(),V=P.clone().lerp(B,se);c.setHex(t?K%3?5535047:8687950:K%3?7700570:8949353).multiplyScalar(.69+n()*.53),u(V,Q,t?.29+n()*.35:.43+n()*.44,t?.025+n()*.024:.033,c)}}if(f&&!e){const A=m(1);for(let k=0;k<5;k++){const R=v+(k-2)*.32,P=new q(Math.cos(R),-.63-Math.abs(k-2)*.11,Math.sin(R)).normalize();u(A,P,.36+.19*Math.cos(k),.035,c.setHex(k%2?6454376:7899762))}}}const g=new Qe;return g.setAttribute("position",new pe(a,3)),g.setAttribute("color",new pe(o,3)),g.setAttribute("blade",new pe(i,1)),g.setAttribute("vein",new pe(l,2)),g.setIndex(s),g.computeVertexNormals(),g}async function si(t,e,n,a){const o=qe(20842),s=await new an().loadAsync("./materials/crowns.webp");s.colorSpace=Nt,s.anisotropy=4;const i=[],l=[],r=[],c=[],h=[],u=[];for(let d=0;d<66500;d++){const x=$e+o()*(nt-$e),w=o()<.5?-1:1,L=4+Math.pow(o(),1.78)*720,j=ve(x,w)+L*w,{height:z,up:U}=a(j,x),G=ie(j*.043,x*.042);if(U<.35+G*.25||G<.29&&L>9||L<14&&o()<.78)continue;const J=(2.2+o()*5.2)*(z>90?.72:1)*(L<35?1.12:1),O=o()<.71;i.push([j,z-J*(.18+.61*(1-U)),x,J*(O?1.36:1.03),J*(O?.83:1.15),J,0,.86+o()*.34]),u.push((O&&o()<.16?2:0)+Math.floor(o()*2))}for(let d=0;d<12600;d++){const x=-1260+o()*2200,w=o()<.5?1:-1,L=3.1+o()*28,j=ve(x,w)+L*w;if(ie(x*.023,L*.05+w*21)<.33)continue;const z=a(j,x).height,U=1.6+Math.pow(o(),.9)*5.7;i.push([j,z-U*.2,x,U*(1.14+o()*.38),U*(.82+o()*.34),U,0,.8+o()*.68]),u.push(Math.floor(o()*2))}const g=Qs();for(let d=i.length-1;d>=0;d--){const[x,,w]=i[d];w>141&&w<204&&Math.abs(x-ve(w,-1))<12&&(i.splice(d,1),u.splice(d,1))}const p=new Fe({uniforms:{...n,...g,uAtlas:{value:s}},vertexShader:Ho+Js,fragmentShader:Rt+qt+ei,side:et}),m=qe(10073),f=[[],[],[]];for(let d=0;d<i.length;d++){const[x,w,L,j,z,U,,G]=i[d];Math.abs(L)>1110||m()>.125||(f[d%3].push([x,w,L,j,z,U,m()*6.28,G]),u[d]+=4)}for(let d=0;d<5500;d++){const x=-900+m()*1680,w=d%2?1:-1,L=ve(x,w)+w*(12+m()*360),{height:j,up:z}=a(L,x);if(z<.19||z>.61||ie(L*.08+j*.12,x*.1)<.48)continue;const U=1.7+m()*3.3;f[d%3].push([L,j-U*.21,x,U*1.25,U*.88,U,m()*6.28,.8+.35*m()])}const v=new Fe({vertexColors:!0,uniforms:{...n,uTwigs:{value:s}},vertexShader:`
    varying vec3 vWorld,vTint,vN,vLocal;varying vec2 vTwig;varying float vLod;
    void main(){
      vWorld=(instanceMatrix*vec4(position,1.)).xyz;
      vec3 scale2=vec3(dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz),dot(instanceMatrix[1].xyz,instanceMatrix[1].xyz),dot(instanceMatrix[2].xyz,instanceMatrix[2].xyz));
      vN=normalize(mat3(instanceMatrix)*(normal/scale2));vTint=color*instanceColor;vLocal=position+fract(instanceMatrix[3].xyz*.091);vTwig=uv;
      vTint.rb*=vec2(.86+.22*instanceColor.g,1.13-.19*instanceColor.g);
      vLod=1.-smoothstep(640.,810.,distance(cameraPosition,instanceMatrix[3].xyz));
      gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
    }`,fragmentShader:Rt+qt+`
    uniform sampler2D uCanopy,uTwigs;varying vec3 vWorld,vTint,vN,vLocal;varying vec2 vTwig;varying float vLod;
    void main(){
      if(vLod<fract(dot(gl_FragCoord.xy,vec2(.75488,.56984))))discard;
      vec3 n=normalize(vN);float sun=valleySun(vWorld+vec3(0.,1.1,0.));
      vec2 uv=vLocal.xz*.82+vLocal.y*vec2(.39,.71);
      float foliage=texture2D(uCanopy,uv).g;
      if(vTwig.x>=0.){
        vec4 twig=texture2D(uTwigs,vTwig);
        if(twig.a<.33)discard;
        foliage=.045+twig.g*.94;
      }
      float fringe=abs(dot(n,normalize(cameraPosition-vWorld)));
      float gaps=fb(vLocal.xy*16.+vLocal.zy*11.);
      if(foliage<.007+(.019+.085*gaps)*(1.-smoothstep(.12,.79,fringe)))discard;
      vec3 c=vTint*(.59+clamp(foliage*8.,0.,.89))*(vec3(.30,.41,.40)+uSunColor*(.09+.51*max(0.,dot(n,uSun)))*sun*uLight);
      gl_FragColor=vec4(aerial(c*(1.-.68*uNight),vWorld,cameraPosition),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),b=f.map((d,x)=>{const w=At(Vo(x),v,d),L=[w.geometry,Vo(x,!0)].map(j=>{const z=new bt(j,v,d.length);return z.count=0,z.name="峰林立体树冠",z.frustumCulled=!1,z.setColorAt(0,new he),z.instanceMatrix.setUsage(dt),z.instanceColor.setUsage(dt),t.add(z),z});return{source:w,draws:L,group:d}}),S=ni(p,i,u);t.add(S.mesh);for(let d=0;d<185;d++){const x=-610+o()*1220,w=d%2?1:-1,L=o()*18+2;if(!(ie(x*.014,w*3.5)<.32))for(let j=0;j<2+Math.floor(o()*4);j++){const z=x+(o()-.5)*13,U=ve(z,w)+(L+o()*5)*w,G=Ve(U,z),J=.67+o()*.76;G>21||l.push([U,G-.17,z,J,J*(.95+o()*.65),J,o()*6.28,.73+o()*.36])}}for(let d=0;d<550;d++){const x=-530+o()*1e3,w=o()<.5?-1:1,L=ve(x,w)+w*(o()*5.4-.38),j=Ve(L,x),z=.56+o()*.72;ie(x*.044,w*6)<.42||r.push([L,j-.09,x,z,z,z,o()*6.28,.7+o()*.5])}for(const[d,x]of[[169,-1],[220,-1],[263,1],[101,1],[-76,-1]])for(let w=0;w<12;w++){const L=d+(o()-.5)*15,j=ve(L,x)+(.67+o()*3.9)*x,z=.83+o()*.58,U=(x>0?Math.PI:0)+(o()-.5)*.77;l.push([j,Ve(j,L)-.1,L,z,z*(.96+o()*.28),z,U,.82+o()*.36])}for(const d of l){const x=Math.hypot(d[0]-ve(185,-1),d[2]-185);x<13&&(d[0]-=8*(1-de.smoothstep(x,4,13)),d[1]=a(d[0],d[2]).height-.14)}const D=n.uBankRegion.value,F=512,_=1024,A=new Uint8Array(F*_);function k(d,x,w,L){const j=(d-D.x)*F/D.z,z=(x-D.y)*_/D.w,U=w*F/D.z,G=w*_/D.w;for(let J=Math.max(0,Math.floor(z-G));J<=Math.min(_-1,z+G);J++)for(let O=Math.max(0,Math.floor(j-U));O<=Math.min(F-1,j+U);O++){const ee=Math.max(0,1-((O-j)/U)**2-((J-z)/G)**2),ue=J*F+O;A[ue]=Math.max(A[ue],Math.round(255*L*ee*ee))}}for(const[d,x,w,L]of i)x<8&&k(d,w,L*.68,.84);for(const[d,,x,w]of l)k(d,x,4.1*w,.96);const R=new go(A,F,_,Ln);R.magFilter=Lt,R.minFilter=vo,R.generateMipmaps=!0,R.needsUpdate=!0,n.uBankShade.value=R;const P=new Ee({vertexColors:!0,side:et,roughness:.83}),y=new un({depthPacking:hn,side:et}),E=d=>{d.uniforms.uBreeze=e.uWind,d.uniforms.uTick=e.uTime,Object.assign(d.uniforms,g),d.vertexShader=`uniform float uTick,uBreeze;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float sway=transformed.y*transformed.y*.010*uBreeze; transformed.x+=sway*sin(uTick*.97+instanceMatrix[3].z*.17+transformed.y*.37); transformed.z+=sway*.44*cos(uTick*.61+instanceMatrix[3].x*.23);`),d.vertexShader=Ho+`
 varying vec3 vPlantPos;
`+d.vertexShader.replace("#include <project_vertex>",`
    #ifdef RIVER_SCOUT_PLANTS
      vec3 world=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
      vec2 bend=bendAround(world,uPlayerPush)+bendAround(world,uBoatPush)+bendAround(world,uBrushTrail);
      bend*=smoothstep(0.,1.12,transformed.y);
      vec3 delta=vec3(bend.x,0.,bend.y);
      vec3 tx=instanceMatrix[0].xyz,tz=instanceMatrix[2].xyz;
      transformed.x+=dot(tx,delta)/max(.01,dot(tx,tx));
      transformed.z+=dot(tz,delta)/max(.01,dot(tz,tz));
      vPlantPos=world+delta;
    #endif
    #include <project_vertex>`)};y.onBeforeCompile=E,P.onBeforeCompile=(d,x)=>{E.call(P,d,x),Object.assign(d.uniforms,{uLeafSun:e.uSun,uLeafKey:e.uLight,uLeafRain:e.uRain},n),d.vertexShader=`attribute float blade;attribute vec2 vein; varying vec2 vVein;varying vec4 vCulm; varying vec3 vLeafWorld;
`+d.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
      vVein=vein;vCulm=vec4(position,blade);vLeafWorld=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;`),d.fragmentShader=qt+`
uniform float uBrushFade,uLeafKey,uLeafRain;uniform vec3 uLeafSun;varying vec3 vPlantPos,vLeafWorld;varying vec4 vCulm;varying vec2 vVein;
`+d.fragmentShader.replace("#include <clipping_planes_fragment>",`
      #include <clipping_planes_fragment>
      #ifdef RIVER_SCOUT_PLANTS
      ${$s}
      #endif`).replace("#include <color_fragment>",`#include <color_fragment>
      float joint=1.-smoothstep(.021,.065,abs(fract(vCulm.y*2.68+.02*sin(vCulm.x*4.))-.5));
      float fibre=.5+.5*sin(dot(vCulm.xz,vec2(174.,94.))+sin(vCulm.y*2.));
      float midrib=(1.-smoothstep(.0,.11+fwidth(vVein.y),abs(vVein.y)))*sin(3.14159*vVein.x);
      diffuseColor.rgb*=mix(vec3(.82,.88,.70)*(.86+.14*fibre-.36*joint),
        vec3(.91,1.,.82)*(.75+.31*vVein.x+.19*midrib),vCulm.w);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=mix(.62+.20*fibre,.58+.10*abs(vVein.y),vCulm.w);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      float visibleSun=valleySun(vLeafWorld+vec3(0.,.75,0.));
      reflectedLight.directDiffuse*=mix(.20,1.,visibleSun);
      reflectedLight.directSpecular*=visibleSun;
      vec3 eye=normalize(cameraPosition-vLeafWorld);
      float transmit=(.09+.84*pow(max(0.,dot(-eye,uLeafSun)),2.5))*(.68+.32*vVein.x);
      reflectedLight.indirectDiffuse+=vCulm.w*diffuseColor.rgb*vec3(1.30,1.13,.44)*transmit*uLeafKey*visibleSun*(1.-.76*uLeafRain);
      reflectedLight.indirectDiffuse*=mix(.53,1.,smoothstep(0.,1.8,vCulm.y));`)};const B=[];for(const[d,x]of[[l,!0],[r,!1]]){const w=qo(x),L=qo(x,!0),j=new Map;for(const z of d){const G=(x&&z[2]>120&&z[2]<228?"bar"+Math.floor(z[2]/27):Math.floor(z[2]/140))+"/"+Math.sign(z[0]-ve(z[2],1)+75);j.has(G)||j.set(G,[]),j.get(G).push(z)}for(const z of j.values()){const U=At(L,P,z);U.name=x?"凤尾竹":"浅滩芦苇",x&&(U.castShadow=U.receiveShadow=!0,U.customDepthMaterial=y),t.add(U),B.push({mesh:U,near:w,far:L,center:U.boundingSphere.center.clone()})}}for(let d=0;d<7200;d++){const x=-740+o()*1480,w=o()<.5?1:-1,L=-15+o()*22;if(ie(x*.039,L*.1+w*38)<.32)continue;const j=ve(x,w)+L*w,z=Ve(j,x),U=.045+Math.pow(o(),3)*.38;c.push([j,z+U*.16,x,U*(1+o()),U*(.44+o()*.5),U,o()*6.28,.42+o()*.6])}for(let d=0;d<900;d++){const x=151+m()*40,w=1.4+m()*13,L=ve(x,-1)+w,j=Ve(L,x),z=.036+m()**2*.22,U=[L,j+z*.15,x,z*(1.23+m()*.68),z*.44,z,m()*6.28,.54+m()*.71];Math.abs(x-185)>2.5+z&&c.push(U)}const W=new Ee({color:10526355,roughness:.85});W.onBeforeCompile=d=>{d.uniforms.uPebble=n.uNoise,d.vertexShader=`varying vec3 vPebble;varying float vFoot;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPebble=(instanceMatrix*vec4(transformed,1.)).xyz;vFoot=smoothstep(-.40,.71,transformed.y);`),Object.assign(d.uniforms,n),d.fragmentShader=`varying vec3 vPebble;varying float vFoot;uniform sampler2D uPebble,uGravel;
`+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float fleck=texture2D(uPebble,(vPebble.xz*11.+vPebble.y*6.)/128.).g;
      float wet=1.-smoothstep(.01,.50,vPebble.y+.09*(fleck-.5));
      float vein=smoothstep(.71,.85,texture2D(uPebble,(vPebble.xz*35.+vPebble.y*16.)/128.).r);
      vec3 gravel=texture2D(uGravel,vPebble.xz*.78+vPebble.y*.35).rgb;
      diffuseColor.rgb*=mix(vec3(.89,.85,.76),vec3(.67,.65,.60),wet)*(.57+.67*fleck+.17*vein)*(.50+.50*vFoot)*(.53+1.26*gravel);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=mix(.84,.16+.09*fleck,wet)+.31*(1.-smoothstep(-.22,.03,vPebble.y));`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.indirectSpecular*=mix(.22,1.,smoothstep(-.13,.06,vPebble.y));`)};const K=new cn(1,1);K.deleteAttribute("uv");const se=Zt(K,1e-7),T=se.getAttribute("position");K.dispose();for(let d=0;d<T.count;d++){const x=T.getX(d),w=T.getY(d),L=T.getZ(d),j=.87+.22*ie(x*2.3+3,L*2.3+w);T.setXYZ(d,x*j,w*j,L*j)}const Q=[];for(let d=-760;d<760;d+=95)for(const x of[-1,1]){const w=c.filter(j=>j[2]>=d&&j[2]<d+95&&Math.abs(j[0]-ve(j[2],x))<38);if(!w.length)continue;const L=At(se,W,w);Q.push(L)}const V=new bt(se,W,Q.reduce((d,x)=>d+x.count,0));V.instanceMatrix.setUsage(dt),V.setColorAt(0,new he),V.instanceColor.setUsage(dt),V.boundingSphere=new Ut,V.layers.enable(1),V.receiveShadow=!0,V.visible=!1,V.count=0,t.add(V);const te=new Uint8Array(Q.length),ne=new ln,me=new _e,Te=new Ut,ye=new q(1/0,0,0),ze=new q,ge=new _e,be=new q,Ce=new Ut;function Ge(d){d.getWorldDirection(be);let x=d.position.distanceToSquared(ye)>2.5**2||be.dot(ze)<.998||!ge.equals(d.projectionMatrix);for(let z=0;z<Q.length;z++){const U=Q[z],G=U.boundingSphere;let J=U.visible&&ne.intersectsSphere(G);U.visible&&!J&&(Te.copy(G),Te.center.y=-Te.center.y,J=ne.intersectsSphere(Te)),te[z]!==Number(J)&&(te[z]=Number(J),x=!0)}if(!x)return;ye.copy(d.position),ze.copy(be),ge.copy(d.projectionMatrix);const w=V.instanceMatrix,L=V.instanceColor,j=V.boundingSphere;j.makeEmpty(),V.count=0;for(let z=0;z<Q.length;z++){if(!te[z])continue;const U=Q[z],G=U.instanceMatrix.array,J=U.instanceColor.array;j.union(U.boundingSphere);for(let O=0;O<U.count;O++){const ee=O*16;Ce.center.fromArray(G,ee+12);const ue=Ce.center.distanceTo(ye),Be=Math.hypot(G[ee],G[ee+2]);ue>22+Be*320||(Ce.radius=3+Be+ue*.09,!(!ne.intersectsSphere(Ce)&&(Ce.center.y*=-1,!ne.intersectsSphere(Ce)))&&(w.array.set(G.subarray(ee,ee+16),V.count*16),L.array.set(J.subarray(O*3,O*3+3),V.count*3),V.count++))}}if(V.visible=V.count>0,!!V.visible)for(const z of[w,L])z.clearUpdateRanges(),z.addUpdateRange(0,V.count*z.itemSize),z.needsUpdate=!0}for(let d=0;d<17;d++){const x=(o()-.48)*1100,w=o()<.5?-1:1,L=ve(x,w)+w*(o()*6-4);h.push([L,Math.max(-.07,Ve(L,x))+.11,x,.14+o()*.13,1.7+o()*2,.17,o()*6.28,.65+o()*.3])}const C=new Tt(.34,1,2,8,6),H=C.getAttribute("position");for(let d=0;d<H.count;d++){const x=H.getY(d),w=H.getX(d),L=H.getZ(d);H.setXYZ(d,w+.46*x*x,x+.049*ie(w*3,L*3),L+.33*Math.sin(x*2.5))}C.computeVertexNormals(),C.rotateZ(1.54);for(const[d,x]of[[157,4.8],[171,6.4],[180,2.8]]){const w=ve(d,-1)+x;h.push([w,Ve(w,d)+.08,d,.18,1.46,.2,d*.22,.76])}const X=At(C,new Ee({color:6444617,roughness:.86}),h.map(([d,x,w,L,j,z,U,G])=>[d,x-.055,w,j,L,z,U,G]));X.layers.enable(1),t.add(X);const ae=new Ee({vertexColors:!0,roughness:.78});ae.onBeforeCompile=d=>{Object.assign(d.uniforms,n,{uRockNoise:n.uNoise}),d.vertexShader=`varying vec3 vRock,vStoneN;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vRock=(instanceMatrix*vec4(position,1.)).xyz;vStoneN=normalize(mat3(instanceMatrix)*normal);`),d.fragmentShader=`uniform sampler2D uRockNoise,uRelief;varying vec3 vRock,vStoneN;
`+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float grit=texture2D(uRockNoise,(vRock.xz*4.+vRock.y*6.)/128.).g;
      vec3 weights=pow(abs(normalize(vStoneN)),vec3(4.));weights/=max(.001,dot(weights,vec3(1.)));
      vec3 q=vRock*.51+grit*.087;
      vec4 detail=texture2D(uRelief,q.zy)*weights.x+texture2D(uRelief,q.xz)*weights.y+texture2D(uRelief,q.xy)*weights.z;
      float wet=1.-smoothstep(1.08,1.48,vRock.y+.23*(grit-.5));
      float moss=smoothstep(.44,.66,grit+.15*detail.g)*smoothstep(.39,.91,vStoneN.y);
      diffuseColor.rgb*=mix(vec3(.53,.49,.43),vec3(.24,.30,.13),moss)*(.30+2.3*detail.b*detail.b)*(.58+.42*detail.a)*(1.-.40*wet);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=mix(.71+.19*grit,.15+.10*grit,wet);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        vec3 g=mat3(viewMatrix)*vec3(detail.r-.5,detail.g-.5,.6*(detail.r-detail.g));
        normal=normalize(normal+.83*(g-normal*dot(g,normal)));`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.indirectSpecular*=.50;`)};const $=[[],[],[],[],[]];for(let d=0;d<500;d++){const x=-850+m()*1700,w=d%2?1:-1;if(ie(x*.018,w*6)<.36)continue;const L=(.46+m()**2*2.5)*(w<0&&Math.abs(x-174)<24?.52:1);for(let j=0;j<3+Math.floor(L);j++){const z=x+(m()-.5)*9,U=ve(z,w)+w*(m()*6.5-4.8),G=L*(j===0?1:.17+.61*m()),J=Ve(U,z);if(J>2.2)continue;const O=[U,Math.max(-.4,J)-G*.13,z,G*(1.05+m()*.69),G*(.5+.29*m()),G,m()*6.28,.77+.39*m()];w<0&&Math.abs(z-185)<2.5+O[3]||($[(d+j)%5].push(O),j===0&&J>-.14&&k(U,z,G*1.4,.79))}}const le=$.map((d,x)=>{const w=At(ti(x),ae,d);return w.layers.enable(1),w.receiveShadow=!0,t.add(w),w}),Ue=new Map;for(const d of l.concat(r)){const x=Math.floor(d[2]/6),w=Ue.get(x)??[];w.push(d),Ue.set(x,w)}function st(d,x){const w=Math.floor(x/6);let L=0;for(let j=w-1;j<=w+1;j++)for(const z of Ue.get(j)??[])L=Math.max(L,1-Math.hypot(d-z[0],x-z[2])/(.96*z[3]+.68));return L}function it(){const d=new _e,x=h.map((z,U)=>(X.getMatrixAt(U,d),C.clone().applyMatrix4(d))),w=new Map;for(const[z,U]of $.entries())for(let G=0;G<U.length;G++){const[,J,O,ee,ue]=U[G];if(ee<.6||J+ue<.12)continue;const Be=le[z];Be.getMatrixAt(G,d);const pt=Be.geometry.clone().applyMatrix4(d),Le=Math.floor(O/96);w.has(Le)||w.set(Le,[]),w.get(Le).push(pt)}for(const z of w.values()){const U=kt(z);U.deleteAttribute("color"),U.deleteAttribute("normal"),x.push(Zt(U)),U.dispose(),z.forEach(G=>G.dispose())}const L=se.index.array,j=new q;for(const z of Q){const U=new Float32Array(z.count*T.count*3),G=new Uint32Array(z.count*L.length);for(let O=0;O<z.count;O++){z.getMatrixAt(O,d);const ee=O*T.count;for(let ue=0;ue<T.count;ue++)j.fromBufferAttribute(T,ue).applyMatrix4(d).toArray(U,3*(ee+ue));L.forEach((ue,Be)=>{G[O*L.length+Be]=ee+ue})}const J=new Qe;J.setAttribute("position",new Je(U,3)),J.setIndex(new Je(G,1)),x.push(J)}return x}function je(d){for(const x of[p,P,y]){const w=x,L=w.defines??(w.defines={});d?L.RIVER_SCOUT_PLANTS=1:delete L.RIVER_SCOUT_PLANTS,x.needsUpdate=!0}}const Ye=new Map,Re=new Set,Xe=512;for(const d of[...B.map(x=>({...x,rangeSq:490**2})),...Q.map(x=>({mesh:x,center:x.boundingSphere.center,near:se,far:se,rangeSq:155**2}))]){const x=Math.floor(d.center.x/Xe)+","+Math.floor(d.center.z/Xe);Ye.has(x)||Ye.set(x,[]),Ye.get(x).push(d),d.mesh.visible=!1}let tt=NaN,at=NaN,Y=NaN,re=NaN;const oe=new q(1/0,0,0),Me=new q,Ze=new _e,Ne=new q,Ae=new Ut;function I(d,x){for(let w=d-1;w<=d+1;w++)for(let L=x-1;L<=x+1;L++){const j=Ye.get(w+","+L);if(j)for(const z of j)Re.add(z)}}return{foliage:g,plantContact:st,collisionGeometry:it,setExploring:je,update(d,x){const w=d.position;if(d.getWorldDirection(Ne),ne.setFromProjectionMatrix(me.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse)),S.update(ne),w.distanceToSquared(oe)>14**2||Ne.dot(Me)<.998||!Ze.equals(d.projectionMatrix)){oe.copy(w),Me.copy(Ne),Ze.copy(d.projectionMatrix);for(const{source:G,draws:J,group:O}of b){for(const ee of J)ee.count=0;for(let ee=0;ee<O.length;ee++){const[ue,Be,pt]=O[ee];Ae.center.set(ue,Be,pt);const Le=w.distanceToSquared(Ae.center);if(Le>837**2||(Ae.radius=22+.075*Math.sqrt(Le),!ne.intersectsSphere(Ae)&&(Ae.center.y=-Be,!ne.intersectsSphere(Ae))))continue;const ot=J[Le<157**2?0:1],mt=ot.count++;ot.instanceMatrix.array.set(G.instanceMatrix.array.subarray(16*ee,16*ee+16),16*mt),ot.instanceColor.array.set(G.instanceColor.array.subarray(3*ee,3*ee+3),3*mt)}for(const ee of J){ee.visible=ee.count>0;for(const ue of[ee.instanceMatrix,ee.instanceColor])ue.clearUpdateRanges(),ue.addUpdateRange(0,ee.count*ue.itemSize),ue.needsUpdate=!0}}}const L=Math.floor(x.x/Xe),j=Math.floor(x.z/Xe),z=Math.floor(w.x/Xe),U=Math.floor(w.z/Xe);if(L!==tt||j!==at||z!==Y||U!==re){for(const G of Re)G.mesh.visible=!1;Re.clear(),I(L,j),(z!==L||U!==j)&&I(z,U),tt=L,at=j,Y=z,re=U}for(const G of Re){const J=G.center.distanceToSquared(w),O=J<G.rangeSq;G.mesh.geometry=J<80**2?G.near:G.far,G.mesh.visible=O}Ge(d)},dispose(){y.dispose(),b.forEach(d=>d.source.dispose()),new Set(B.flatMap(d=>[d.near,d.far])).forEach(d=>d.dispose()),s.dispose(),R.dispose()}}}const Z=(t,e,n)=>new q(t,e,n),ii=Z(0,1,0);function Go(t,e,n,a=n,o=8){const s=e.clone().sub(t),i=new Tt(a,n,s.length(),o);i.applyQuaternion(new Et().setFromUnitVectors(ii,s.normalize()));const l=t.clone().lerp(e,.5);return i.translate(l.x,l.y,l.z)}function wt(t,e,n=18){return new Qo(new mo(t),n,e,6,!1)}function ai(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),n=qe(331);e.fillStyle="#715136",e.fillRect(0,0,256,256);for(let o=0;o<32;o++)for(let s=0;s<32;s++){const i=(s+o)%4<2,l=100+n()*50+(i?15:0);e.fillStyle="rgb("+[l*1.25,l,l*.67].map(Math.round).join(",")+")",e.fillRect(s*8+(i?0:1),o*8+(i?1:0),i?8:6,i?6:8),e.fillStyle="rgba(246,221,159,.29)",e.fillRect(s*8+1,o*8+1,i?6:1,i?1:6)}const a=new en(t);return a.wrapS=a.wrapT=jt,a.repeat.set(6,5),a.colorSpace=Nt,a.anisotropy=8,a}function ri(t,e,n,a){const o=new Qe,s=[],i=[],l=[],r=[],c=new he,h=13;for(let u=0;u<=h;u++){const g=u/h;u&&r.push(g-.011,g-.004),r.push(g)}return r.forEach((u,g)=>{const p=(u-.5)*e,m=.32*Math.pow(Math.abs(2*u-1),5)+.16*xe(.75,1,u),f=g%3===2,v=n*(1+(f?.092:0)-.11*u);for(let b=0;b<10;b++){const S=b/10*Math.PI*2;if(s.push(t+Math.cos(S)*v,.025+m+Math.sin(S)*v,p),c.setHSL(.102+.009*Math.sin(a),.38,.4+.055*Math.sin(S*2+a)+.023*Math.sin(u*31+a)-(f?.115:0)),i.push(c.r,c.g,c.b),g){const D=g*10+b,F=g*10+(b+1)%10;l.push(D-10,F-10,D,F-10,F,D)}}}),o.setAttribute("position",new pe(s,3)),o.setAttribute("color",new pe(i,3)),o.setIndex(l),o.computeVertexNormals(),o}function li(t,e,n){const a=new vt;a.name="漓江渔筏",t.add(a);const o=qe(6382),s=[],i=new Set([10584144,9924678,9926219,8151869]);function l(C,H){C.deleteAttribute("uv");const X=H===void 0?1:i.has(H)?.65:0;if(C.setAttribute("fibre",new pe(new Float32Array(C.getAttribute("position").count).fill(X),1)),H!==void 0){const ae=new he(H),$=[];for(let le=0;le<C.getAttribute("position").count;le++)$.push(ae.r,ae.g,ae.b);C.setAttribute("color",new pe($,3))}C.index||C.setIndex(Array.from({length:C.getAttribute("position").count},(ae,$)=>$)),s.push(C)}function r(C,H,X,ae,$=X,le=8){l(Go(C,H,X,$,le),ae)}function c(C,H,X,ae,$,le,Ue){l(new Yt(1,12,9).scale(ae,$,le).translate(C,H,X),Ue)}const h=5915184,u=9926219;for(let C=-6;C<=6;C++){const H=C*.178,X=8.85-.38*Math.pow(Math.abs(C/6),2)+o()*.09;l(ri(H,X,.098+o()*.012,C*.77));for(const ae of[-1,1]){const $=X*ae*.5,le=.345+(ae>0?.16:0);l(new Ao(.094,10).translate(H,le,$),9269832),l(new Ao(.063,10).translate(H,le,$+ae*.002),5195060)}}for(const C of[-3.1,-1.62,.18,1.72,3.15]){r(Z(-1.17,.155,C),Z(1.17,.155,C),.068,u);for(const H of[-1.02,-.65,.65,1.02])for(const X of[-.043,.017,.077])l(wt([Z(H-.1,.004,C+X-.043),Z(H-.032,.196,C+X),Z(H+.025,.225,C+X),Z(H+.106,.04,C+X+.06)],.019,7),h)}for(let C=0;C<12;C++){const H=-1.95+C*.285;l(new Ko(1.53,.065,.251).translate(0,.268,H),C%3?10584144:9924678)}for(const C of[-.91,.91]){r(Z(C,.27,-2.28),Z(C,.27,1.37),.064,u);for(const H of[-1.92,1.04])r(Z(C,.21,H),Z(C,1.55,H),.045,8151869)}const g=new Qe,p=[],m=[],f=[];function v(C,H){return Z(Math.sin(C)*1.19,1.43+Math.cos(C)*.68,H)}for(let C=0;C<=12;C++)for(let H=0;H<=30;H++){const X=(H/30-.5)*2.83,ae=-1.76+C/12*2.98,$=v(X,ae);if($.y+=.025*Math.sin(ae*19)+.018*Math.cos(X*27),p.push($.x,$.y,$.z),m.push(H/30,C/12),H&&C){const le=C*31+H;f.push(le-32,le-31,le-1,le-31,le,le-1)}}g.setAttribute("position",new pe(p,3)),g.setAttribute("uv",new pe(m,2)),g.setIndex(f),g.computeVertexNormals();const b=ai(),S=new we(g,new Ee({map:b,color:14861194,side:et,roughness:.92}));S.castShadow=S.receiveShadow=!0,a.add(S);for(const C of[-1.77,-1.12,-.39,.38,1.23]){const H=Array.from({length:15},(X,ae)=>{const $=v((ae/14-.5)*2.86,C);return $.y+=.034,$});l(wt(H,.031,24),C===-1.77||C===1.23?5587753:9007179)}for(const C of[-1,1])r(Z(C*1.17,1.52,-1.78),Z(C*1.17,1.52,1.24),.035,h);const D=.48,F=2.03,_=[[.175,.17],[.25,.25],[.252,.43],[.17,.58],[.136,.65]];l(new In(_.map(([C,H])=>new fe(C,H)),24).translate(D,0,F),9004087);for(let C=0;C<13;C++){const H=C/12,X=.16+.098*Math.sin(H*Math.PI);l(new uo(X,.012,5,24).rotateX(Math.PI/2).translate(D,.19+H*.46,F),C%2?6309421:11502928)}for(let C=0;C<14;C++){const H=C/14*Math.PI*2;l(wt(_.map(([X,ae])=>Z(D+X*Math.cos(H),ae,F+X*Math.sin(H))),.009,9),12687450)}const A=3426118,k=9923661,R=3160888;r(Z(-.28,.29,-2.93),Z(-.18,.72,-2.78),.101,R,.13),r(Z(-.18,.72,-2.78),Z(-.08,1.05,-2.66),.13,R,.155),r(Z(.19,.3,-2.43),Z(.19,.74,-2.52),.09,R,.126),r(Z(.19,.74,-2.52),Z(-.02,1.06,-2.67),.12,R,.15),c(-.28,.25,-2.88,.112,.064,.172,4799533),c(.2,.24,-2.39,.113,.059,.169,4799533),l(new Tt(.241,.18,.49,12).scale(1.05,1,.72).rotateX(-.13).translate(-.045,1.28,-2.69),A),c(-.05,1.65,-2.7,.123,.162,.119,k);for(const[C,H,X]of[[Z(-.22,1.46,-2.7),Z(-.43,1.25,-2.71),Z(-.53,1.31,-2.49)],[Z(.15,1.47,-2.69),Z(.05,1.63,-2.65),Z(-.38,1.67,-2.59)]])r(C,H,.095,A,.073),r(H,X,.065,k,.048),c(X.x,X.y,X.z,.057,.065,.052,k);l(new Po(.38,.205,32).rotateZ(-.09).translate(-.052,1.82,-2.71),11833940),l(new uo(.377,.016,5,34).rotateX(Math.PI/2).rotateZ(-.09).translate(-.052,1.72,-2.71),7427378);for(let C=0;C<18;C++){const H=C/18*Math.PI*2;r(Z(-.052,1.919,-2.71),Z(-.052+.369*Math.cos(H),1.724-.028*Math.cos(H),-2.71+.369*Math.sin(H)),.0055,13741420)}const P=2503983,y=s.length;r(Z(.76,.22,2.57),Z(.73,.39,2.6),.018,6445113),r(Z(.63,.22,2.55),Z(.66,.4,2.6),.018,6445113),c(.7,.48,2.61,.124,.161,.24,P),c(.78,.48,2.57,.065,.123,.207,3425338),l(wt([Z(.7,.56,2.73),Z(.7,.71,2.74),Z(.7,.82,2.7),Z(.7,.89,2.76)],.047,13),P),c(.7,.89,2.79,.062,.058,.093,P),r(Z(.7,.88,2.84),Z(.7,.88,2.97),.032,9928271,.01),r(Z(.7,.88,2.97),Z(.7,.855,2.98),.009,8415296,.003),l(new Po(.076,.31,7).rotateX(-1.31).translate(.7,.42,2.32),P);for(const C of s.slice(y))C.translate(.09,.06,.84);const E=-.73,B=2.83,W=1.16,K=3950402;l(wt([Z(-.96,.18,2.73),Z(-.96,1.47,2.73),Z(-.91,1.55,2.78),Z(E,1.55,B),Z(E,1.47,B)],.027,17),u),l(wt([Z(E-.13,W+.18,B),Z(E-.11,W+.32,B),Z(E,W+.37,B),Z(E+.11,W+.32,B),Z(E+.13,W+.18,B)],.01,12),K);for(const[C,H,X]of[[W-.19,.156,.061],[W+.18,.145,.049],[W+.225,.108,.06]])l(new Tt(H*.91,H,X,16).translate(E,C,B),K);for(let C=0;C<4;C++){const H=C*Math.PI/2;r(Z(E+.13*Math.cos(H),W-.17,B+.13*Math.sin(H)),Z(E+.12*Math.cos(H),W+.17,B+.12*Math.sin(H)),.012,K)}const se=kt(s);for(const C of s)C.dispose();const T=new Ee({vertexColors:!0,side:et,roughness:.76});T.onBeforeCompile=C=>{C.uniforms.uGrain={value:n},C.vertexShader=`attribute float fibre;varying float vFibre;varying vec3 vCulm;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCulm=position;vFibre=fibre;`),C.fragmentShader=`uniform sampler2D uGrain;varying float vFibre;varying vec3 vCulm;
`+C.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float fineFibre=texture2D(uGrain,vec2(vCulm.x*135.+vCulm.y*57.,vCulm.z*3.3)/256.).r;float stain=texture2D(uGrain,(vCulm.xz*vec2(18.,3.3)+43.)/256.).r;diffuseColor.rgb*=mix(1.,.61+.35*fineFibre+.24*stain,vFibre);`)};const Q=new we(se,T);Q.castShadow=Q.receiveShadow=!0,a.add(Q);const V=new Ee({color:16759387,emissive:16751160,emissiveIntensity:.65,roughness:.36}),te=new we(new Yt(1,14,10).scale(.125,.179,.125),V);te.position.set(E,W,B),a.add(te);const ne=new Wn(16753479,5,12,2);ne.position.copy(te.position),a.add(ne);const me=new we(Go(Z(-1.52,-.31,-2.02),Z(.16,3,-3.09),.029,.018),new Ee({color:9072710,roughness:.64}));a.add(me);const Te=[],ye=(C,H)=>Z(De(C)+H*(32+14*Math.sin(C*.011+1))+12*Math.sin((C-224)*.032),0,C);for(let C=224;C>=-1026;C-=50)Te.push(ye(C,-1));for(let C=-1058;C<=890;C+=50)Te.push(ye(C,1));for(let C=874;C>224;C-=50)Te.push(ye(C,-1));const ze=new mo(Te,!0,"centripetal");ze.arcLengthDivisions=1200;const ge=ze.getLength(),be=Z(0,0,-1),Ce=new q;function Ge(C,H){const X=C*.59/ge%1;ze.getPointAt(X,a.position),ze.getTangentAt(X,be),a.rotation.y=Math.atan2(be.x,be.z);const ae=e.uWave.value,$=a.position.x*.16+a.position.z*.12+C*.86,le=H>=1?1:1-Math.exp(-H*4);a.position.y=.015+Math.sin($)*.026*ae,a.rotation.x=de.lerp(a.rotation.x,Math.cos($)*.007*ae,le),a.rotation.z=de.lerp(a.rotation.z,Math.sin($*.68)*.015*ae,le),me.rotation.z=.029*Math.sin(C*.83),me.rotation.x=.016*Math.sin(C*.83);const Ue=e.uNight.value+.22*e.uDusk.value;V.emissiveIntensity=.06+Ue*(3.25+.14*Math.sin(C*5.1)),ne.intensity=.08+Ue*8.2,a.updateMatrixWorld(!0),te.getWorldPosition(Ce)}return Ge(0,1),{raft:a,heading:be,lampWorld:Ce,woven:b,update:Ge,routeLength:ge}}function ci(t,e){const n=qe(9287),a=13,o=new Qe,s=[],i=[],l=[];function r(P){const y=s.length/3;P.forEach(E=>{s.push(...E.slice(0,3)),l.push(E[3]??.87)});for(let E=1;E<P.length-1;E++)i.push(y,y+E,y+E+1)}for(const P of[-1,1]){const y=[[.05,.06,.19,-.12],[.26,.18,.18,-.2],[.53,.23,.14,-.18],[.74,.16,.08,-.14],[.93,.055,-.02,-.12],[1.02,-.015,-.1,-.11]];for(let E=1;E<y.length;E++){const[B,W,K,se]=y[E-1],[T,Q,V,te]=y[E];r([[P*B,W,K,.94],[P*T,Q,V,.89],[P*T,Q+.018,(V+te)*.5,.78],[P*B,W+.018,(K+se)*.5,.82]]),r([[P*B,W+.018,(K+se)*.5,.82],[P*T,Q+.018,(V+te)*.5,.78],[P*T,Q-.025,te,.64],[P*B,W-.025,se,.72]])}r([[0,.08,.43],[.069*P,.06,.31],[.105*P,.01,-.16],[.02*P,-.01,-.43],[0,.07,-.25]]),r([[.03*P,.002,-.22,.23],[.044*P,-.008,-.21,.24],[.093*P,-.051,-.57,.18]])}r([[0,.07,.24],[-.036,.13,.42],[0,.13,.56],[.03,.11,.43]]),r([[-.02,.129,.49,.55],[.022,.128,.49,.55],[.003,.115,.68,.36]]),o.setAttribute("position",new pe(s,3)),o.setAttribute("plumage",new pe(l,1)),o.setIndex(i);const c=new Fe({side:et,uniforms:e,vertexShader:`
    uniform float uTime; attribute float plumage;varying float vWing;
    void main(){vec3 p=position;float ext=abs(p.x),phase=uTime*4.1+float(gl_InstanceID)*2.74;
    p.y+=ext*.25*sin(phase)+pow(ext,2.)*.23*sin(phase-.72);
    vWing=plumage*(.91+.09*cos(phase)*ext);gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(p,1.);}`,fragmentShader:`uniform float uNight;varying float vWing;void main(){gl_FragColor=vec4(mix(vec3(.61,.64,.59),vec3(.12,.18,.22),uNight)*vWing,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}),h=new bt(o,c,a);h.frustumCulled=!1,t.add(h);const u=620,g=[],p=[],m=[],f=[];for(let P=0;P<u;P++){const y=n(),E=n(),B=n();for(let K=0;K<4;K++)g.push(y,E,B),p.push(K>>1),m.push(K%2?1:-1);const W=4*P;f.push(W,W+1,W+2,W+1,W+3,W+2)}const v=new Qe;v.setAttribute("position",new pe(g,3)),v.setAttribute("tip",new pe(p,1)),v.setAttribute("across",new pe(m,1)),v.setIndex(f);const b={value:new q},S=new we(v,new Fe({uniforms:{...e,uEye:b},transparent:!0,depthWrite:!1,side:et,forceSinglePass:!0,vertexShader:`
    uniform float uTime,uWind;uniform vec3 uEye;attribute float tip,across;varying vec2 vDrop;varying float vFade;
    void main(){vec3 p=position*vec3(35.,18.,35.);p.y=mod(p.y-uTime*(7.4+2.*position.x),18.);
    p=p-vec3(17.5,7.,17.5)+uEye;p.x+=sin(position.y*40.)*.25+tip*.037*uWind;p.y+=tip*(.15+.14*position.z);
    vec4 mv=viewMatrix*vec4(p,1.);mv.x+=across*(.0034+.00045*max(0.,-mv.z));
    vDrop=vec2(across,tip);vFade=smoothstep(.0,1.6,p.y)*smoothstep(.55,2.5,-mv.z);gl_Position=projectionMatrix*mv;}`,fragmentShader:`uniform float uRain;varying float vFade;varying vec2 vDrop;void main(){
      float blur=exp(-3.2*vDrop.x*vDrop.x)*smoothstep(0.,.18,vDrop.y)*(1.-smoothstep(.20,1.,vDrop.y));
      gl_FragColor=vec4(.49,.61,.62,vFade*blur*.20*uRain);}`}));S.frustumCulled=!1,S.renderOrder=6,t.add(S);const D=[],F=[];for(let P=0;P<810;P++){const y=-560+n()*1090,E=n()<.5?1:-1,B=P%4===0?De(y)+(n()-.5)*118:ve(y,E)-E*n()*5;D.push(B,P%4===0?.09:Math.max(0,Ve(B,y))+.4+n()*2.6,y),F.push(P%4===0?0:1)}const _=new Qe;_.setAttribute("position",new pe(D,3)),_.setAttribute("fly",new pe(F,1));const A=new dn(_,new Fe({uniforms:e,transparent:!0,depthWrite:!1,blending:fn,vertexShader:`uniform float uTime,uNight;attribute float fly;varying float vAlpha,vFly;
    void main(){vec3 p=position;float phase=p.x*.83+p.z*2.1;p.y+=fly*.22*sin(uTime+phase);p.x+=.22*sin(.7*uTime+phase);
    vec4 mv=viewMatrix*vec4(p,1.);vFly=fly;vAlpha=(.4+.6*sin(uTime*1.4+phase))*mix(.14,uNight,fly);
    gl_Position=projectionMatrix*mv;gl_PointSize=clamp(75./max(1.,-mv.z),1.,4.);}`,fragmentShader:"varying float vAlpha,vFly;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(mix(vec3(.52,.67,.58),vec3(1.,.76,.23),vFly),vAlpha*(1.-smoothstep(.04,.5,d)));}"}));t.add(A);const k=new _t;function R(P,y){b.value.copy(y.position),S.visible=e.uRain.value>.025;for(let E=0;E<a;E++){const B=P*(.047+E%3*.006)+E*.44,W=E<8?1:0,K=(W?-172:153)+Math.cos(B)*(W?42:16)+E%5*6.5;k.position.set(De(K)+Math.sin(B)*(W?52:24)+E%4*4,(W?28:3)+E%5*1.33+2*Math.sin(B*1.8),K),k.rotation.set(0,Math.atan2(Math.cos(B)*38,-Math.sin(B)*31),.14*Math.sin(B)),k.scale.setScalar(W?1.2:1),k.updateMatrix(),h.setMatrixAt(E,k.matrix)}h.instanceMatrix.needsUpdate=!0}return R}class bn{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ui=new nn(-1,1,1,-1,0,1);class hi extends Qe{constructor(){super(),this.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pe([0,2,0,0,2,0],2))}}const di=new hi;class So{constructor(e){this._mesh=new we(di,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ui)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const ro={uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},fi={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new he(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class zt extends bn{constructor(e,n=1,a,o){super(),this.strength=n,this.radius=a,this.threshold=o,this.resolution=e!==void 0?new fe(e.x,e.y):new fe(256,256),this.clearColor=new he(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);this.renderTargetBright=new ft(s,i,{type:xt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new ft(s,i,{type:xt});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const g=new ft(s,i,{type:xt});g.texture.name="UnrealBloomPass.v"+h,g.texture.generateMipmaps=!1,this.renderTargetsVertical.push(g),s=Math.round(s/2),i=Math.round(i/2)}const l=fi;this.highPassUniforms=Gt.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Fe({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];const r=[3,5,7,9,11];s=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(r[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new fe(1/s,1/i),s=Math.round(s/2),i=Math.round(i/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new q(1,1,1),new q(1,1,1),new q(1,1,1),new q(1,1,1),new q(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Gt.clone(ro.uniforms),this.blendMaterial=new Fe({uniforms:this.copyUniforms,vertexShader:ro.vertexShader,fragmentShader:ro.fragmentShader,blending:fn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new he,this._oldClearAlpha=1,this._basic=new sn,this._fsQuad=new So(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let a=Math.round(e/2),o=Math.round(n/2);this.renderTargetBright.setSize(a,o);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(a,o),this.renderTargetsVertical[s].setSize(a,o),this.separableBlurMaterials[s].uniforms.invSize.value=new fe(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2)}render(e,n,a,o,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const i=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=a.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=a.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let r=0;r<this.nMips;r++)this._fsQuad.material=this.separableBlurMaterials[r],this.separableBlurMaterials[r].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[r].uniforms.direction.value=zt.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[r]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[r].uniforms.colorTexture.value=this.renderTargetsHorizontal[r].texture,this.separableBlurMaterials[r].uniforms.direction.value=zt.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[r]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[r];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=i}_getSeparableBlurMaterial(e){const n=[];for(let a=0;a<e;a++)n.push(.39894*Math.exp(-.5*a*a/(e*e))/e);return new Fe({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new fe(.5,.5)},direction:{value:new fe(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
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
				}`})}_getCompositeMaterial(e){return new Fe({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}zt.BlurDirectionX=new fe(1,0);zt.BlurDirectionY=new fe(0,1);const Wt={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class pi extends bn{constructor(){super(),this.uniforms=Gt.clone(Wt.uniforms),this.material=new On({name:Wt.name,uniforms:this.uniforms,vertexShader:Wt.vertexShader,fragmentShader:Wt.fragmentShader}),this._fsQuad=new So(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,a){this.uniforms.tDiffuse.value=a.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Hn.getTransfer(this._outputColorSpace)===Vn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===qn?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Gn?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Yn?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Xn?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===pn?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Zn?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Kn&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const mi=`uniform vec4 uLens;
uniform float uClear,uMist;
float wetRim=0.;
float dropHash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*4375.5453);}
vec2 lensUV(vec2 uv){
  if(uLens.x<.008)return uv;
  vec2 grid=vec2(max(1.,uLens.w)*5.4,5.4);
  vec2 p=uv*grid;
  p.y+=uLens.y*.16;
  vec2 cell=floor(p),local=fract(p),d=vec2(0.);
  float salt=dropHash(cell),life=fract(uLens.y*.085+salt);
  vec2 center=vec2(.22+.56*dropHash(cell+7.),.19+.6*salt);
  center.y-=.12*smoothstep(.68,.96,life);
  vec2 q=(local-center)*vec2(1.,.82);
  float size=.044+.13*salt, dist=length(q)/size;
  if(dist<1.){
    float visible=smoothstep(.03,.23,life)*(1.-smoothstep(.75,.99,life));
    d=q*(1.-smoothstep(.42,1.,dist))*visible;
    wetRim=visible*exp(-23.*abs(dist-.83))*max(0.,dot(q/size,vec2(-.55,.84)));
  }
  return clamp(uv-uLens.x*.16*d/grid,.0001,.9999);
}
vec3 filmGrade(vec3 c,vec2 uv){
  float l=dot(c,vec3(.2126,.7152,.0722));
  c=mix(vec3(l),c,1.025+.12*uClear);
  c*=pow(max(l,.004)/.22,.075+.102*uClear);
  c*=1.15+.09*uClear-.17*uMist;
  c*=mix(vec3(.951,1.008,1.026),vec3(1.027,1.009,.978),smoothstep(.09,.80,l));
  float vignette=smoothstep(.24,.82,length((uv-.5)*vec2(1.,.88)));
  c=mix(c,vec3(.54,.61,.58),uLens.x*.045*vignette*vignette);
  c+=uLens.x*wetRim*vec3(.046,.050,.049);
  return max(c*(1.-(.105+uLens.z*.18)*vignette),0.);
}
`;function gi(t,e,n,a,o,s){const i=new ft(1,1,{type:xt,samples:Math.min(2,t.capabilities.maxSamples),resolveDepthBuffer:!1}),l=new xo(1,1,on),r=new ft(1,1,{depthBuffer:!1}),c=new he,h=new zt(new fe(256,180),.24,.45,1.04);for(const R of[h.renderTargetBright,...h.renderTargetsHorizontal,...h.renderTargetsVertical])R.depthBuffer=!1;const u=new So,g=new pi;g.renderToScreen=!0;const p={value:new Pe},m=Object.assign(g.uniforms,{uLens:p,uClear:{value:0},uMist:o.uRain,uBloom:{value:h.renderTargetsHorizontal[0].texture},uSpray:{value:r.texture},uHasSpray:{value:0}});g.material.fragmentShader=g.material.fragmentShader.replace("void main()",`uniform sampler2D uBloom,uSpray; uniform float uHasSpray;
`+mi+`
void main()`).replace("gl_FragColor = texture2D( tDiffuse, vUv );",`vec2 uv=lensUV(vUv);
      vec4 glow=texture2D(uBloom,uv);
      gl_FragColor=texture2D(tDiffuse,uv);
      if(uHasSpray>.5){vec4 spray=texture2D(uSpray,uv);gl_FragColor.rgb=gl_FragColor.rgb*(1.-spray.a)+spray.rgb;}
      gl_FragColor.rgb+=glow.rgb*glow.a;`).replace("// tone mapping",`gl_FragColor.rgb=filmGrade(gl_FragColor.rgb,vUv);
// tone mapping`).replace("gl_FragColor = sRGBTransferOETF( gl_FragColor );",`gl_FragColor = sRGBTransferOETF( gl_FragColor );
      gl_FragColor.rgb+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;`);function f(R,P){t.setRenderTarget(R),u.material=P,u.render(t)}h.materialHighPassFilter.uniforms.tDiffuse.value=i.texture,h.compositeMaterial.uniforms.bloomRadius.value=h.radius;const v=new yo;v.add(a.clone());const b=new Tn(t),S=new Qn(64,{type:xt,depthBuffer:!1}),D=new $n(.1,100,S);D.update(t,v);const F=b.fromCubemap(S.texture);let _=6.3,A=1,k=1;return e.environment=s.value=F.texture,{mainTarget:i,setExploring(R){i.dispose(),i.depthTexture=R?l:null,i.resolveDepthBuffer=R},updateSky(R,P,y,E){Math.abs((P-R+36)%24-12)>.038||Math.abs(_-R)<.075&&Math.abs(A-y)<.035&&Math.abs(k-E)<.12||(D.update(t,v),b.fromCubemap(S.texture,F),_=R,A=y,k=E)},resize(R,P,y){p.value.w=R/P;const E=y>=1.4?0:Math.min(2,t.capabilities.maxSamples);i.samples!==E&&(i.samples=E,i.dispose()),i.setSize(Math.floor(R*y),Math.floor(P*y)),r.setSize(Math.max(1,Math.ceil(i.width*.5)),Math.max(1,Math.ceil(i.height*.5))),h.setSize(Math.max(1,Math.round(R*y*.52)),Math.max(1,Math.round(P*y*.52)))},render(R,P,y,E){if(p.value.set(P,o.uTime.value,y,p.value.w),m.uClear.value=(1-o.uRain.value)*(1-o.uDusk.value)*(1-o.uNight.value),e.environmentIntensity=(.72+.3*m.uClear.value)*(1-o.uNight.value*.72),t.setRenderTarget(i),t.render(e,n),m.uHasSpray.value=E&&E.count>0?1:0,E&&E.count>0){const W=E.material.uniforms,K=n.layers.mask,se=t.getClearAlpha();t.getClearColor(c),t.setClearColor(0,0),n.layers.set(2),W.uSceneDepth.value=l,W.uSoftDepth.value.set(1/r.width,1/r.height,n.near,n.far),t.setRenderTarget(r),t.render(E,n),n.layers.mask=K,t.setClearColor(c,se),W.uSceneDepth.value=null,W.uSoftDepth.value.z=0}f(h.renderTargetBright,h.materialHighPassFilter);let B=h.renderTargetBright;for(let W=0;W<h.nMips;W++){const K=h.separableBlurMaterials[W],se=h.renderTargetsHorizontal[W];K.uniforms.colorTexture.value=B.texture,K.uniforms.direction.value.set(1,0),f(se,K),B=h.renderTargetsVertical[W],K.uniforms.colorTexture.value=se.texture,K.uniforms.direction.value.set(0,1),f(B,K)}h.compositeMaterial.uniforms.bloomStrength.value=.23+.13*o.uNight.value+.06*o.uDusk.value,f(h.renderTargetsHorizontal[0],h.compositeMaterial),g.render(t,i,i,R,!1)},dispose(){h.materialHighPassFilter.dispose(),h.dispose(),g.dispose(),u.dispose(),i.dispose(),l.dispose(),r.dispose(),F.dispose(),S.dispose(),b.dispose(),v.clear()}}}function vi(t,e){const n=t.onBeforeRender.bind(t),a=t.onAfterRender.bind(t),o=new _e,s=new _e;let i=null,l=!1,r=!1,c=!1,h=!1,u=!0,g=0,p=0,m=0;t.onBeforeRender=(...v)=>{if((!l||u)&&n(...v),!l||r||!i)return;if(!h&&m>0){m--;return}const b=v[2];s.copy(b.matrixWorld),p=b.projectionMatrix.elements[5],e.beginQuery(e.ANY_SAMPLES_PASSED_CONSERVATIVE,i),c=!0},t.onAfterRender=(...v)=>{c&&(e.endQuery(e.ANY_SAMPLES_PASSED_CONSERVATIVE),c=!1,r=!0),a(...v)};function f(){i&&e.deleteQuery(i),i=null,r=h=!1,u=!0,m=0}return{setActive(v){f(),l=v,l&&(i=e.createQuery())},visible(v){if(!l||!i)return!0;r&&e.getQueryParameter(i,e.QUERY_RESULT_AVAILABLE)&&(h=!e.getQueryParameter(i,e.QUERY_RESULT),r=!1,m=h?0:8,o.copy(s),g=p);const b=v.matrixWorld.elements,S=o.elements;return u=!h||Math.abs(g-v.projectionMatrix.elements[5])>.003||(b[12]-S[12])**2+(b[13]-S[13])**2+(b[14]-S[14])**2>.012||b[8]*S[8]+b[9]*S[9]+b[10]*S[10]<.99998,u},dispose:f}}const wn={fog:1,wave:1,wind:1,scale:1,quality:"medium"};async function xi(t,e,n={}){const a=t.getContext("webgl2",{antialias:!0,powerPreference:"high-performance",alpha:!1});if(!a)throw new Error("当前浏览器无法创建 WebGL2 画面，请开启图形加速后重新加载。");const o=new zn({canvas:t,context:a,antialias:!0,alpha:!1});o.toneMapping=pn,o.outputColorSpace=Nt,o.shadowMap.enabled=!0,o.shadowMap.type=Jn,o.info.autoReset=!1;const s=new yo;s.background=new he(2441017);const i=new Zo(43,1,.15,4900),l=Ts();No(l,6.3,1,1);const r=await Ks(s,l,o),c=vi(r.reflection,a),h=await si(s,l,r.shared,r.bankSurface),u=li(s,l,r.shared.uNoise.value),g=ci(s,l),p=_s(i,t,u.raft),m=new es(12173749,.001);s.fog=m;const f=new ts(15003369,6648409,1.25);f.layers.enable(1),s.add(f);const v=new os(16769210,2.2),b=new un({depthPacking:hn});v.castShadow=!0,v.shadow.mapSize.set(1024,1024),Object.assign(v.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:95,far:185}),v.shadow.camera.updateProjectionMatrix(),r.shared.uNearMatrix.value=v.shadow.matrix,v.shadow.bias=-35e-5,v.shadow.normalBias=.042,v.layers.enable(1),s.add(v,v.target);const S=new fe,D=new fe,F=gi(o,s,i,r.sky,l,r.shared.uSkyEnv),_={...wn},A={...wo};let k=6.3,R=6.3,P=1,y=1,E=null,B=!1;const W=new _e,K=new _e;let se=-1/0;const T=new _e().makeTranslation(-1e4,0,0);let Q=-1,V=-1,te=!0,ne=0,me=0,Te=0,ye=0,ze=0,ge=0,be=!1,Ce=!1,Ge=!1;const C=[],H={fps:0,ms:0,calls:0,triangles:0,geometries:0,textures:0,width:0,height:0,frame:0};let X,ae,$=!1,le=!1;async function Ue(){return le=!0,!X&&(ae??=Rs(()=>import("./expedition-5l1FwosG.js"),__vite__mapDeps([0,1,2,3]),import.meta.url).then(async({Expedition:Y})=>{if(be)return;const re=h.collisionGeometry(),oe=await Y.create({scene:s,camera:i,canvas:t,atmosphere:l,terrain:r.terrain.concat(re),ownedTerrain:re,rockCount:r.rockCount,relief:r.textures[5],noise:r.shared.uNoise.value,headlamp:r.headlamp,wake:r.wake,foliage:h.foliage,plantContact:h.plantContact,...n});if(be){oe.dispose();return}Ge=!0;try{r.setExploring(!0),h.setExploring(!0),oe.group.visible=!0,await Xe(oe),X=oe}catch(Me){throw oe.dispose(),Me}finally{oe.group.visible=!1,r.setExploring(!1),h.setExploring(!1),Ge=!1,me=ye=ze=0,be&&at()}}).finally(()=>{ae=void 0}),await ae,be)?!1:!le||$?$:($=!0,p.change({...A,mode:"classic"}),r.setExploring(!0),h.setExploring(!0),c.setActive(!0),F.setExploring(!0),X.setActive(!0),Ye(),!0)}function st(){le=!1,$&&($=!1,X?.setActive(!1),r.setExploring(!1),h.setExploring(!1),c.setActive(!1),F.setExploring(!1),i.near=.15,i.updateProjectionMatrix(),p.change(A),B=!0,Ye())}let it=window.devicePixelRatio;function je(){const Y=Math.max(1,t.clientWidth),re=Math.max(1,t.clientHeight);it=window.devicePixelRatio;const oe=de.clamp(it,1,_.quality==="high"?2:1.5);o.setPixelRatio(Math.min(2,oe*_.scale)),o.setSize(Y,re,!1),i.aspect=Y/re,i.updateProjectionMatrix(),o.getDrawingBufferSize(S);const Me=(_.quality==="medium"?1:1.2)*_.scale;D.set(Math.min(S.x,Y*Me),Math.min(S.y,re*Me)),F.resize(Y,re,o.getPixelRatio()),Ye()}function Ye(){const Y=$?.61:.78;r.refraction.setSize(Math.max(1,Math.round(D.x*Y)),Math.max(1,Math.round(D.y*Y))),r.refraction.scissorTest=!1,te=!0}const Re=new ResizeObserver(je);Re.observe(t),je();async function Xe(Y){const re=performance.now(),oe=i.layers.mask,Me=o.getRenderTarget(),Ze=[],Ne=[],Ae=new vt;s.traverse(O=>{if(!(O instanceof ss)&&!O.visible&&(Ze.push(O),O.visible=!0),O instanceof we&&O.castShadow){O.customDepthMaterial??=b;const ee=O.material;ee instanceof Ee&&ee.map&&!ee.transparent&&!ee.alphaTest&&!ee.alphaHash&&(O.onBeforeShadow=(ue,Be,pt,Le,ot,mt)=>{mt.map=null}),O.frustumCulled&&(Ne.push(O),O.frustumCulled=!1)}O instanceof we&&O.layers.isEnabled(1)&&Ae.children.push(O)}),Y&&(Y.group.traverse(O=>{O instanceof we&&O.frustumCulled&&(Ne.push(O),O.frustumCulled=!1)}),Y.rig.root.traverse(O=>{O instanceof we&&Ae.children.push(O)}),Ae.children.push(Y.particleMesh));const I=Y?[Y.boat.model.spotlight,Y.climbing.lamp]:[],d=I.map(O=>O.visible),x=F.mainTarget,w=x.scissor.clone(),L=x.scissorTest,j=o.getScissor(new Pe),z=o.getScissorTest();try{x.scissor.set(0,0,1,1),x.scissorTest=!0,r.reflection.visible=!1,i.layers.set(0),o.setRenderTarget(x);for(let O=0;O<=I.length;O++)I.forEach((ee,ue)=>{ee.visible=ue<O}),v.shadow.needsUpdate=!0,o.compile(s,i),o.render(s,i);i.layers.set(1),o.setRenderTarget(r.refraction),o.compile(Ae,i,s),o.render(s,i),I.forEach((O,ee)=>{O.visible=d[ee]}),x.scissor.copy(w),x.scissorTest=L,r.reflection.visible=!0,i.layers.set(0),o.setRenderTarget(null),o.setScissor(0,0,0,0),o.setScissorTest(!0),F.render(0,0,0)}finally{for(const O of Ze)O.visible=!1;for(const O of Ne)O.frustumCulled=!0;x.scissor.copy(w),x.scissorTest=L,r.reflection.visible=!0,I.forEach((O,ee)=>{O.visible=d[ee]}),o.setRenderTarget(null),o.setScissor(j),o.setScissorTest(z),o.setRenderTarget(Me),i.layers.mask=oe}const U=o.getContext(),G=U.getExtension("KHR_parallel_shader_compile"),J=o.info.programs??[];if(G)for(U.flush();!be&&!U.isContextLost()&&J.some(O=>!U.getProgramParameter(O.program,G.COMPLETION_STATUS_KHR));)await new Promise(O=>setTimeout(O,10));else for(const O of J)U.getProgramParameter(O.program,U.LINK_STATUS);C.push({mode:Y?"expedition":"classic",ms:performance.now()-re,programs:J.length})}function tt(Y){if(be)return;if(Ce||Ge){me=Y,ge=requestAnimationFrame(tt);return}window.devicePixelRatio!==it&&je();const re=me?(Y-me)/1e3:0,oe=Math.min(.1,re);me=Y,Te+=oe;const Me=E??Te,Ze=B?1:1-Math.exp(-oe*3.4),Ne=(R-k+36)%24-12;k=(k+Ne*Ze+24)%24,P+=(y-P)*Ze,No(l,k,P,_.fog),l.uTime.value=Me,l.uWave.value=_.wave,l.uWind.value=_.wind,m.color.copy(l.uHaze.value),m.density=l.uDensity.value*.88;const Ae=(1-P)*(1-l.uNight.value)*(1-l.uDusk.value);f.intensity=1.13-l.uNight.value*.58-Ae*.53,f.color.copy(l.uHaze.value).lerp(l.uSunColor.value,.14+l.uNight.value*.48),u.update(Me,B?1:oe),$?X.update(oe,Me):p.update(oe,B),B=!1,r.boat.uRaft.value.set(u.raft.position.x,u.raft.position.z),r.boat.uHeading.value.set(u.heading.x,u.heading.z),r.boat.uLamp.value.copy(u.lampWorld),i.updateMatrixWorld(),g(Me,i),h.update(i,$?X.rig.root.position:i.position),$?v.target.position.copy(X.rig.root.position):A.mode==="classic"&&A.shot==="low"?v.target.position.set(i.position.x,1,i.position.z-6):i.position.distanceToSquared(u.raft.position)<15625?v.target.position.copy(u.raft.position):v.target.position.set(i.position.x,1,i.position.z-22),v.position.copy(v.target.position).addScaledVector(l.uSun.value,140),v.color.copy(l.uSunColor.value),v.intensity=l.uLight.value;const I=$||i.position.y<115;v.shadow.autoUpdate=!1,v.shadow.intensity=I?1:0,v.shadow.needsUpdate=I&&($||A.mode!=="classic"||E!==null||Y-se>=32),v.shadow.needsUpdate&&(se=Y),r.shared.uNearMatrix.value=I?v.shadow.matrix:T,o.info.reset(),r.shared.uNearShadow.value=v.shadow.map?.texture??null,r.farShadow.update($),F.updateSky(k,R,P,_.fog),r.fitReflection(D.x,D.y,i,_.quality);const d=i.matrixWorld.elements,x=W.equals(i.matrixWorld),w=$&&X.player.wetness.inWater;if(c.visible(i)&&(w||te||!x||!K.equals(i.projectionMatrix)||Math.abs(Q-k)>.006||V!==_.fog)){const j=r.refraction;if($){const U=.5+.5*i.projectionMatrix.elements[5]*d[9]/Math.max(.001,Math.hypot(d[8],d[10])),G=Math.max(1,Math.ceil(j.height*de.clamp(U+.073,0,1)));j.scissor.set(0,0,j.width,G),j.scissorTest=G<j.height}i.layers.set(1),o.setRenderTarget(j);const z=o.shadowMap.autoUpdate;o.shadowMap.autoUpdate=!1,o.render(s,i),o.shadowMap.autoUpdate=z,W.copy(i.matrixWorld),K.copy(i.projectionMatrix),Q=k,V=_.fog,te=!1}i.layers.set(0),w&&i.position.y<X.player.water.surface&&i.layers.enable(1),o.setRenderTarget(null),F.render(oe,$?Math.max(P*.71,X.lensWet):0,$?X.climbing.fatigue:0,$?X.particleMesh:void 0),ne++,ye?ze++:ye=Y;const L=Y-ye;H.calls=o.info.render.calls,H.triangles=o.info.render.triangles,H.geometries=o.info.memory.geometries,H.textures=o.info.memory.textures,H.width=S.x,H.height=S.y,H.frame=ne,L>=700&&(H.ms=L/Math.max(1,ze),H.fps=1e3/H.ms,ze=0,ye=Y,e(H)),ge=requestAnimationFrame(tt)}try{await Xe()}catch(Y){throw Re.disconnect(),at(),Y}return ge=requestAnimationFrame(tt),{get exploration(){return $?X:void 0},stats:()=>({...H}),diagnostics:(Y=!1)=>({camera:i.position.toArray(),boat:u.raft.position.toArray(),routeLength:u.routeLength,memory:{...o.info.memory},programs:o.info.programs?.length,warmup:C,expedition:$?X?.diagnostics(Y):void 0}),enterExploration:Ue,leaveExploration:st,inspectExploration(Y){$&&X?.inspect(Y)},stageExploration(Y){$&&X?.fixture(Y)},replayClimbRoll(Y){X?.climbing.replayRandom(Y===null?Math.random:()=>de.clamp(Y,0,1))},weather(Y){const re=Vt.find(oe=>oe.id===Y);R=re.hour,y=Y==="mist"?1:0,_.fog=re.fog,te=!0},time(Y){R=Y,y=Math.max(0,1-Math.abs(Y-6.3)/2)},view(Y){st(),Object.assign(A,Y),p.change(A)},configure(Y){const re=Y.scale!==_.scale||Y.quality!==_.quality;Object.assign(_,Y),re&&je()},captureAt(Y){E=Y,B=!0},holdFrame(Y){Ce=Y},dispose(){be||(be=!0,cancelAnimationFrame(ge),Re.disconnect(),Ge||at())}};function at(){p.dispose(),F.dispose(),X?.dispose();const Y=new Set,re=new Set;s.traverse(oe=>{if(oe instanceof we||oe instanceof dn||oe instanceof ns){oe instanceof rn?oe.dispose():Y.add(oe.geometry);for(const Me of Array.isArray(oe.material)?oe.material:[oe.material])re.add(Me);oe instanceof bt&&oe.dispose()}}),Y.forEach(oe=>oe.dispose()),re.forEach(oe=>oe.dispose()),c.dispose(),r.dispose(),r.textures.forEach(oe=>oe.dispose()),h.dispose(),u.woven.dispose(),b.dispose(),v.shadow.dispose(),o.dispose()}}function yi(){return{ui:is(()=>({panel:null,monitor:!1,hidden:!1,touchHint:!1,ready:!1,error:"",launching:!1,exploring:!1,hud:null,sound:!1,settings:{...wn},weather:"mist",hour:6.3,view:{...wo}})),river:null,audio:null,canvas:null,meter:null}}function bi({session:t}){const e=ht.useRef(null),n=ht.useRef(0);return ht.useLayoutEffect(()=>{if(new URLSearchParams(location.search).has("verify")){const a=e.current;a.dataset.reactCommits=String(Number(a.dataset.reactCommits??0)+1)}}),ht.useEffect(()=>{const a=e.current;t.canvas=a;let o=!1;return xi(a,s=>t.meter?.(s),{onHUD:s=>{o||t.ui.setState({hud:s})},onAudio:s=>t.audio?.gameplay(s),onSound:(s,i)=>t.audio?.gameplaySound(s,i)}).then(s=>{if(o){s.dispose();return}t.river=s;const i=t.ui.getState();if(s.configure(i.settings),i.weather?s.weather(i.weather):s.time(i.hour),s.view(i.view),new URLSearchParams(location.search).has("verify")){const{captureAt:l,holdFrame:r,stats:c,diagnostics:h,dispose:u,inspectExploration:g,stageExploration:p,replayClimbRoll:m}=s;window.riverCapture={captureAt:l,holdFrame:r,stats:c,diagnostics:h,dispose:u,inspectExploration:g,stageExploration:p,replayClimbRoll:m}}a.dataset.ready="true",t.ui.setState({ready:!0})}).catch(s=>{o||t.ui.setState({error:s instanceof Error?s.message:String(s)})}),()=>{o=!0,t.river?.dispose(),t.audio?.dispose(),t.river=t.audio=t.canvas=null,clearTimeout(n.current),delete window.riverCapture}},[t]),M.jsx("canvas",{ref:e,tabIndex:-1,"aria-label":"桂林漓江三维景观",onPointerDown:()=>{const a=t.ui.getState();a.panel&&t.ui.setState({panel:null}),a.hidden&&(t.ui.setState({touchHint:!0}),clearTimeout(n.current),n.current=window.setTimeout(()=>t.ui.setState({touchHint:!1}),3200))}})}function wi({session:t}){const e=ht.useRef(null);return ht.useLayoutEffect(()=>{const n=e.current.querySelectorAll("output");function a(o){n[0].textContent=o.fps.toFixed(0),n[1].textContent=String(o.calls),n[2].textContent=o.triangles.toLocaleString("zh-CN"),n[3].textContent=String(o.geometries),n[4].textContent=String(o.textures)}return t.meter=a,t.river&&a(t.river.stats()),()=>{t.meter=null}},[t]),M.jsx("div",{className:"meter glass",ref:e,role:"group","aria-label":"实时性能",children:["FPS","Draw Calls","Triangles","Geometries","Textures"].map(n=>M.jsxs("div",{children:[M.jsx("span",{children:n}),M.jsx("output",{"aria-label":n,children:"—"})]},n))})}function lo(t){const e=Math.round(t*60)%1440;return String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0")}const Mi=[{key:"fog",label:"雾气浓度",min:0,max:2},{key:"wave",label:"水面波纹",min:0,max:2},{key:"wind",label:"风力强度",min:0,max:2},{key:"scale",label:"渲染倍率",min:.5,max:1.5}],Yo=t=>({"--fill":t+"%"}),Si={IDLE:"站立",WALK:"步行",RUN:"奔跑",CROUCH:"蹲下",CROUCH_WALK:"蹲走",JUMP:"跳跃",FALL:"下落",LAND:"落地",WADE:"涉水",SWIM:"游泳",DIVE:"下潜",BOAT:"驾船",CLIMBING:"攀岩",FALLING_WHIPPER:"冲坠",RAPPELING:"下降"},co="M11.65 64.87 A38 38 0 1 1 72.35 64.87";function _i({status:t}){const e=t.state==="BOAT",n=Math.round(t.speed*3.6),a=`${Math.min(84,n)} 84`;if(t.climb){const o=t.climb,s=["左手","右手","左脚","右脚"];return M.jsxs(M.Fragment,{children:[t.summit&&M.jsxs("div",{className:"summit-seal",role:"status",children:[M.jsx("i",{"aria-hidden":"true",children:"山"}),t.summit]}),M.jsxs("aside",{className:"expedition-hud climb-hud","aria-label":"攀岩状态","data-state":t.state,"data-perspective":t.perspective,children:[M.jsxs("div",{className:"climb-alt",children:[M.jsx("b",{children:o.altitude}),M.jsx("small",{children:"m"}),M.jsx("em",{}),o.action,o.wet&&M.jsx("i",{children:"湿岩"})]}),M.jsxs("div",{className:"climb-limbs",children:[s.map((i,l)=>M.jsxs("span",{className:o.selected===l?"limb-chosen":"",title:`${i} · ${Math.round((o.limbs[l]??0)*100)}%`,children:[M.jsx("b",{style:{opacity:.26+.74*(o.limbs[l]??0)}}),i]},i)),M.jsx("span",{children:o.manual?"手动":"自动"})]}),M.jsxs("div",{className:"climb-keys",children:[M.jsxs("span",{children:[M.jsx("kbd",{children:"R"}),"岩钉 ",o.pitons]}),M.jsxs("span",{children:[M.jsx("kbd",{children:"C"}),o.chalk?`镁粉 ${o.chalk}s`:"抹粉"]}),M.jsxs("span",{children:[M.jsx("kbd",{children:"X"}),"休整"]}),M.jsxs("span",{children:[M.jsx("kbd",{children:"Ctrl"}),"速降"]})]})]})]})}return M.jsxs("aside",{className:"expedition-hud","aria-label":"探索状态","data-state":t.state,"data-perspective":t.perspective,children:[e?M.jsxs("div",{className:"boat-gauge"+(t.turbo?" boosted":""),"aria-label":"航速 "+n+" 公里每小时",children:[M.jsxs("svg",{className:"speed-dial",viewBox:"0 0 84 84","aria-hidden":"true",children:[M.jsx("path",{d:co,stroke:"#afc5bd54"}),t.turbo&&M.jsx("path",{d:co,pathLength:"84",strokeDasharray:a,strokeWidth:"6",opacity:".26"}),M.jsx("path",{d:co,pathLength:"84",strokeDasharray:a})]}),M.jsx("b",{children:n}),M.jsx("span",{children:"km/h"})]}):M.jsxs("div",{className:"explorer-state",children:[M.jsx("i",{}),Si[t.state]]}),M.jsxs("div",{className:"expedition-keys",children:[e?M.jsxs("span",{children:[M.jsx("kbd",{children:"F"})," 下船"]}):t.nearBoat?M.jsxs("span",{children:[M.jsx("kbd",{children:"F"})," 登船"]}):t.recalling?M.jsx("span",{children:"快艇正在驶来"}):M.jsxs("span",{children:[M.jsx("kbd",{children:"B"})," 召回快艇"]}),M.jsxs("span",{children:[M.jsx("kbd",{children:"V"})," 视角"]})]}),!e&&M.jsxs("small",{className:"cliff-hint",children:["贴近陡壁按 F 起攀",t.nearBoat?" · 上游左岸有一处临水岩檐":""]})]})}function Ti(){const[t]=ht.useState(yi);return M.jsxs("main",{className:"atlas",children:[M.jsx(bi,{session:t}),M.jsx(ki,{session:t})]})}function zi({session:t}){const e=Oe(t.ui,n=>n.hud);return e?M.jsx(_i,{status:e}):null}function ki({session:t}){const{ui:e}=t,n=Oe(e,y=>y.ready),a=Oe(e,y=>y.error),o=Oe(e,y=>y.panel),s=Oe(e,y=>y.hidden),i=Oe(e,y=>y.touchHint),l=Oe(e,y=>y.monitor),r=Oe(e,y=>y.launching),c=Oe(e,y=>y.exploring),h=y=>e.setState({panel:y}),u=Oe(e,y=>y.sound),g=Oe(e,y=>y.settings),p=Oe(e,y=>y.weather),m=Oe(e,y=>y.hour),f=Oe(e,y=>y.view);ht.useEffect(()=>{const y=E=>{E.repeat||E.ctrlKey||E.metaKey||E.altKey||(E.key.toLowerCase()==="h"&&e.setState(B=>({hidden:!B.hidden,panel:null,touchHint:!1})),E.key==="Escape"&&e.setState({panel:null,hidden:!1}),E.code==="KeyP"&&e.setState(B=>({monitor:!B.monitor})))};return window.addEventListener("keydown",y),()=>window.removeEventListener("keydown",y)},[e]);function v(y){const E=Vt.find(B=>B.id===y);e.setState({weather:y,hour:E.hour,settings:{...g,fog:E.fog}}),t.river?.weather(y),t.audio?.weather(y==="mist",y==="night")}function b(y){t.river?.view(y),e.setState({view:y,exploring:!1,panel:null})}async function S(){const y=t.river;if(!(!y||r)){if(h(null),c){y.leaveExploration(),e.setState({exploring:!1});return}e.setState({error:"",launching:!0});try{e.setState({exploring:await y.enterExploration()}),t.canvas?.focus({preventScroll:!0})}catch(E){e.setState({error:E instanceof Error?E.message:"探索模式未能启动。"})}finally{e.setState({launching:!1})}}}function D(){e.setState(y=>({hidden:!y.hidden,panel:null,touchHint:!1}))}async function F(){try{t.audio??=new Cs,t.audio.weather(p==="mist",m>19.5||m<5),await t.audio.enable(!u),e.setState({sound:!u})}catch{e.setState({error:"此浏览器暂时无法开启环境声。"})}}function _(y,E){const B={...g,[y]:E};e.setState({settings:B}),t.river?.configure(B)}const A=jo.find(y=>y.id===f.shot),k=Vt.find(y=>y.id===p),R=f.mode==="classic"?A.name:f.mode==="ride"?f.bow?"筏头舟行":"竹筏舟行":"自由环绕",P=c?"切换机位":f.mode==="classic"?"经典机位":f.mode==="ride"?"竹筏舟行":"自由环绕";return M.jsxs(M.Fragment,{children:[(!n||a||r)&&M.jsx("div",{className:"scene-message",role:"status",children:a||(r?"正在准备沿江探索…":"正在展开漓江山水…")}),M.jsxs("div",{className:"scene-ui"+(s?" immersive":""),inert:s,children:[M.jsxs("header",{className:"mast",children:[M.jsx("span",{className:"atlas-mark","aria-hidden":"true",children:M.jsx("svg",{viewBox:"0 0 36 36",fill:"none",children:M.jsx("g",{stroke:"currentColor",strokeWidth:"1.3",strokeLinecap:"round",strokeLinejoin:"round",children:M.jsx("path",{d:"M4 22c3-.5 4-9 6-9s3 5 4 5c2 0 2-13 5-13s3 12 5 12 3-8 5-8 2 10 4 11M4 25c5-1 9 2 14 .5s10-2.8 15-.5M9 29c5-.8 9 1.9 15-.3"})})})}),M.jsxs("div",{children:[M.jsx("h1",{children:"漓江山水"}),M.jsx("div",{className:"latin",children:"LI RIVER ATLAS"})]})]}),M.jsxs("div",{className:"utility",children:[M.jsxs("button",{type:"button",className:"explore-toggle"+(c?" on":""),onClick:S,disabled:!n||r,"aria-pressed":c,"data-control":"explore",title:c?"返回观景":"WASD 移动 · 拖动鼠标环视 · Shift 加速 · Space 跳跃 / 手刹 · C 蹲下",children:[M.jsx(We,{name:c?"return":"explore",size:17}),c?"返回观景":"沿江探索"]}),M.jsx("button",{type:"button",className:"round"+(u?" on":""),onClick:F,"aria-label":u?"关闭环境声":"开启环境声","aria-pressed":u,title:u?"关闭环境声":"开启环境声",children:M.jsx(We,{name:u?"sound":"mute"})}),M.jsx("button",{type:"button",className:"round hide-button",onClick:D,"aria-label":"隐藏界面",title:"隐藏界面 · H",children:M.jsx(We,{name:"focus"})}),M.jsx("button",{type:"button",className:"round"+(o==="settings"?" on":""),onClick:()=>h(o==="settings"?null:"settings"),"aria-expanded":o==="settings","aria-controls":o==="settings"?"environment-panel":void 0,"aria-label":"环境设置",title:"环境设置",children:M.jsx(We,{name:"sliders"})})]}),o==="settings"&&M.jsxs("aside",{className:"settings glass",id:"environment-panel","aria-labelledby":"environment-title",children:[M.jsxs("div",{className:"panel-head",children:[M.jsx("h2",{id:"environment-title",children:"环境设置"}),M.jsx("button",{className:"quiet","aria-label":"关闭设置",onClick:()=>h(null),children:M.jsx(We,{name:"close",size:15})})]}),Mi.map(y=>M.jsxs("label",{className:"setting",children:[M.jsxs("span",{children:[y.label,M.jsxs("output",{children:[Math.round(g[y.key]*100),"%"]})]}),M.jsx("input",{type:"range","aria-label":y.label,min:y.min,max:y.max,step:".05",value:g[y.key],style:Yo((g[y.key]-y.min)/(y.max-y.min)*100),onChange:E=>_(y.key,+E.target.value)})]},y.key)),M.jsxs("div",{className:"quality-picker",role:"group","aria-label":"画质档位",children:[M.jsx("span",{children:"画质档位"}),["medium","high"].map(y=>M.jsx("button",{"aria-pressed":g.quality===y,onClick:()=>_("quality",y),children:y==="medium"?"中档":"高档"},y))]}),M.jsxs("label",{className:"monitor",children:[M.jsxs("span",{children:["性能监控 ",M.jsx("kbd",{children:"P"})]}),M.jsx("input",{type:"checkbox","aria-label":"性能监控",checked:l,onChange:y=>e.setState({monitor:y.target.checked})}),M.jsx("span",{className:"switch","aria-hidden":"true"})]})]}),l&&M.jsx(wi,{session:t}),!c&&M.jsxs("div",{className:"caption",children:[M.jsxs("span",{className:"segment",children:[M.jsx("i",{}),"广西 · 桂林 · 兴坪"]}),M.jsx("h2",{children:R}),M.jsxs("span",{className:"caption-sub",children:[k?.name??"手动时刻",M.jsx("i",{})," ",lo(m)]})]}),c&&M.jsx(zi,{session:t}),M.jsxs("div",{className:"dock-wrap",children:[o==="camera"&&M.jsxs("div",{className:"view-menu glass",id:"camera-panel",role:"group","aria-label":"选择视角",children:[M.jsx("div",{className:"menu-label",children:"固定机位"}),jo.map(y=>M.jsxs("button",{"data-shot":y.id,"aria-pressed":!c&&f.mode==="classic"&&y.id===f.shot,onClick:()=>b({...f,mode:"classic",shot:y.id}),children:[M.jsx("span",{children:y.name}),!c&&f.mode==="classic"&&y.id===f.shot&&M.jsx(We,{name:"check",size:16})]},y.id)),M.jsx("div",{className:"menu-label menu-group",children:"移动视角"}),M.jsxs("button",{"data-mode":"ride","aria-pressed":!c&&f.mode==="ride"&&!f.bow,onClick:()=>b({...f,mode:"ride",bow:!1}),children:[M.jsx("span",{children:"竹筏跟拍"}),!c&&f.mode==="ride"&&!f.bow&&M.jsx(We,{name:"check",size:16})]}),M.jsxs("button",{"data-mode":"bow","aria-pressed":!c&&f.mode==="ride"&&f.bow,onClick:()=>b({...f,mode:"ride",bow:!0}),children:[M.jsx("span",{children:"筏头第一人称"}),!c&&f.mode==="ride"&&f.bow&&M.jsx(We,{name:"check",size:16})]}),M.jsxs("button",{"data-mode":"orbit","aria-pressed":!c&&f.mode==="orbit",onClick:()=>b({...f,mode:"orbit"}),children:[M.jsx("span",{children:"自由环绕"}),!c&&f.mode==="orbit"&&M.jsx(We,{name:"check",size:16})]})]}),M.jsxs("nav",{className:"dock glass","aria-label":"场景控制",children:[M.jsx("div",{className:"weathers",children:Vt.map(y=>M.jsxs("button",{type:"button","data-weather":y.id,className:"weather"+(p===y.id?" selected":""),"aria-pressed":p===y.id,onClick:()=>v(y.id),title:y.name,children:[M.jsx(We,{name:y.id,size:17}),M.jsx("span",{children:y.label})]},y.id))}),M.jsx("i",{className:"divider"}),M.jsxs("label",{className:"time",children:[M.jsx(We,{name:"time",size:15}),M.jsx("input",{"aria-label":"场景时间","aria-valuetext":lo(m),type:"range",min:"0",max:"23.9833",step:".0166667",value:m,style:Yo(m/24*100),onChange:y=>{const E=+y.target.value;e.setState({hour:E,weather:null}),t.river?.time(E),t.audio?.weather(Math.abs(E-6.3)<1.7,E>19.5||E<5)}}),M.jsx("output",{children:lo(m)})]}),M.jsx("i",{className:"divider"}),M.jsxs("button",{className:"view-toggle","data-control":"camera","aria-expanded":o==="camera","aria-controls":o==="camera"?"camera-panel":void 0,onClick:()=>h(o==="camera"?null:"camera"),children:[M.jsx(We,{name:c||f.mode==="classic"?"camera":f.mode==="ride"?"boat":"orbit",size:17}),M.jsx("span",{children:P}),M.jsx(We,{name:"down",size:13})]})]})]})]}),s&&i&&M.jsx("button",{className:"restore round","aria-label":"显示界面",onClick:D,children:M.jsx(We,{name:"focus"})})]})}_n.createRoot(document.getElementById("root")).render(M.jsx(Ti,{}));export{js as M,Ni as W,nt as Z,$e as a,Ei as b,De as c,lt as d,Bo as e,He as f,Ri as g,yn as h,kt as i,Zt as j,fo as k,xn as l,ji as m,ve as n,Li as o,Dt as r,Di as s,N as v};
