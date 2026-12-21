function ku(l,d){for(var p=0;p<d.length;p++){const f=d[p];if(typeof f!="string"&&!Array.isArray(f)){for(const y in f)if(y!=="default"&&!(y in l)){const w=Object.getOwnPropertyDescriptor(f,y);w&&Object.defineProperty(l,y,w.get?w:{enumerable:!0,get:()=>f[y]})}}}return Object.freeze(Object.defineProperty(l,Symbol.toStringTag,{value:"Module"}))}(function(){const d=document.createElement("link").relList;if(d&&d.supports&&d.supports("modulepreload"))return;for(const y of document.querySelectorAll('link[rel="modulepreload"]'))f(y);new MutationObserver(y=>{for(const w of y)if(w.type==="childList")for(const k of w.addedNodes)k.tagName==="LINK"&&k.rel==="modulepreload"&&f(k)}).observe(document,{childList:!0,subtree:!0});function p(y){const w={};return y.integrity&&(w.integrity=y.integrity),y.referrerPolicy&&(w.referrerPolicy=y.referrerPolicy),y.crossOrigin==="use-credentials"?w.credentials="include":y.crossOrigin==="anonymous"?w.credentials="omit":w.credentials="same-origin",w}function f(y){if(y.ep)return;y.ep=!0;const w=p(y);fetch(y.href,w)}})();function ju(l){return l&&l.__esModule&&Object.prototype.hasOwnProperty.call(l,"default")?l.default:l}var Ya={exports:{}},Ar={},Ua={exports:{}},Q={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qp;function Eu(){if(qp)return Q;qp=1;var l=Symbol.for("react.element"),d=Symbol.for("react.portal"),p=Symbol.for("react.fragment"),f=Symbol.for("react.strict_mode"),y=Symbol.for("react.profiler"),w=Symbol.for("react.provider"),k=Symbol.for("react.context"),P=Symbol.for("react.forward_ref"),S=Symbol.for("react.suspense"),T=Symbol.for("react.memo"),L=Symbol.for("react.lazy"),z=Symbol.iterator;function B(h){return h===null||typeof h!="object"?null:(h=z&&h[z]||h["@@iterator"],typeof h=="function"?h:null)}var tn={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},X=Object.assign,V={};function O(h,E,$){this.props=h,this.context=E,this.refs=V,this.updater=$||tn}O.prototype.isReactComponent={},O.prototype.setState=function(h,E){if(typeof h!="object"&&typeof h!="function"&&h!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,h,E,"setState")},O.prototype.forceUpdate=function(h){this.updater.enqueueForceUpdate(this,h,"forceUpdate")};function sn(){}sn.prototype=O.prototype;function ln(h,E,$){this.props=h,this.context=E,this.refs=V,this.updater=$||tn}var rn=ln.prototype=new sn;rn.constructor=ln,X(rn,O.prototype),rn.isPureReactComponent=!0;var pn=Array.isArray,Sn=Object.prototype.hasOwnProperty,In={current:null},Yn={key:!0,ref:!0,__self:!0,__source:!0};function ee(h,E,$){var K,Z={},nn=null,cn=null;if(E!=null)for(K in E.ref!==void 0&&(cn=E.ref),E.key!==void 0&&(nn=""+E.key),E)Sn.call(E,K)&&!Yn.hasOwnProperty(K)&&(Z[K]=E[K]);var on=arguments.length-2;if(on===1)Z.children=$;else if(1<on){for(var fn=Array(on),Qn=0;Qn<on;Qn++)fn[Qn]=arguments[Qn+2];Z.children=fn}if(h&&h.defaultProps)for(K in on=h.defaultProps,on)Z[K]===void 0&&(Z[K]=on[K]);return{$$typeof:l,type:h,key:nn,ref:cn,props:Z,_owner:In.current}}function Re(h,E){return{$$typeof:l,type:h.type,key:E,ref:h.ref,props:h.props,_owner:h._owner}}function je(h){return typeof h=="object"&&h!==null&&h.$$typeof===l}function nt(h){var E={"=":"=0",":":"=2"};return"$"+h.replace(/[=:]/g,function($){return E[$]})}var ge=/\/+/g;function $n(h,E){return typeof h=="object"&&h!==null&&h.key!=null?nt(""+h.key):E.toString(36)}function le(h,E,$,K,Z){var nn=typeof h;(nn==="undefined"||nn==="boolean")&&(h=null);var cn=!1;if(h===null)cn=!0;else switch(nn){case"string":case"number":cn=!0;break;case"object":switch(h.$$typeof){case l:case d:cn=!0}}if(cn)return cn=h,Z=Z(cn),h=K===""?"."+$n(cn,0):K,pn(Z)?($="",h!=null&&($=h.replace(ge,"$&/")+"/"),le(Z,E,$,"",function(Qn){return Qn})):Z!=null&&(je(Z)&&(Z=Re(Z,$+(!Z.key||cn&&cn.key===Z.key?"":(""+Z.key).replace(ge,"$&/")+"/")+h)),E.push(Z)),1;if(cn=0,K=K===""?".":K+":",pn(h))for(var on=0;on<h.length;on++){nn=h[on];var fn=K+$n(nn,on);cn+=le(nn,E,$,fn,Z)}else if(fn=B(h),typeof fn=="function")for(h=fn.call(h),on=0;!(nn=h.next()).done;)nn=nn.value,fn=K+$n(nn,on++),cn+=le(nn,E,$,fn,Z);else if(nn==="object")throw E=String(h),Error("Objects are not valid as a React child (found: "+(E==="[object Object]"?"object with keys {"+Object.keys(h).join(", ")+"}":E)+"). If you meant to render a collection of children, use an array instead.");return cn}function xe(h,E,$){if(h==null)return h;var K=[],Z=0;return le(h,K,"","",function(nn){return E.call($,nn,Z++)}),K}function Un(h){if(h._status===-1){var E=h._result;E=E(),E.then(function($){(h._status===0||h._status===-1)&&(h._status=1,h._result=$)},function($){(h._status===0||h._status===-1)&&(h._status=2,h._result=$)}),h._status===-1&&(h._status=0,h._result=E)}if(h._status===1)return h._result.default;throw h._result}var yn={current:null},R={transition:null},q={ReactCurrentDispatcher:yn,ReactCurrentBatchConfig:R,ReactCurrentOwner:In};function I(){throw Error("act(...) is not supported in production builds of React.")}return Q.Children={map:xe,forEach:function(h,E,$){xe(h,function(){E.apply(this,arguments)},$)},count:function(h){var E=0;return xe(h,function(){E++}),E},toArray:function(h){return xe(h,function(E){return E})||[]},only:function(h){if(!je(h))throw Error("React.Children.only expected to receive a single React element child.");return h}},Q.Component=O,Q.Fragment=p,Q.Profiler=y,Q.PureComponent=ln,Q.StrictMode=f,Q.Suspense=S,Q.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=q,Q.act=I,Q.cloneElement=function(h,E,$){if(h==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+h+".");var K=X({},h.props),Z=h.key,nn=h.ref,cn=h._owner;if(E!=null){if(E.ref!==void 0&&(nn=E.ref,cn=In.current),E.key!==void 0&&(Z=""+E.key),h.type&&h.type.defaultProps)var on=h.type.defaultProps;for(fn in E)Sn.call(E,fn)&&!Yn.hasOwnProperty(fn)&&(K[fn]=E[fn]===void 0&&on!==void 0?on[fn]:E[fn])}var fn=arguments.length-2;if(fn===1)K.children=$;else if(1<fn){on=Array(fn);for(var Qn=0;Qn<fn;Qn++)on[Qn]=arguments[Qn+2];K.children=on}return{$$typeof:l,type:h.type,key:Z,ref:nn,props:K,_owner:cn}},Q.createContext=function(h){return h={$$typeof:k,_currentValue:h,_currentValue2:h,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},h.Provider={$$typeof:w,_context:h},h.Consumer=h},Q.createElement=ee,Q.createFactory=function(h){var E=ee.bind(null,h);return E.type=h,E},Q.createRef=function(){return{current:null}},Q.forwardRef=function(h){return{$$typeof:P,render:h}},Q.isValidElement=je,Q.lazy=function(h){return{$$typeof:L,_payload:{_status:-1,_result:h},_init:Un}},Q.memo=function(h,E){return{$$typeof:T,type:h,compare:E===void 0?null:E}},Q.startTransition=function(h){var E=R.transition;R.transition={};try{h()}finally{R.transition=E}},Q.unstable_act=I,Q.useCallback=function(h,E){return yn.current.useCallback(h,E)},Q.useContext=function(h){return yn.current.useContext(h)},Q.useDebugValue=function(){},Q.useDeferredValue=function(h){return yn.current.useDeferredValue(h)},Q.useEffect=function(h,E){return yn.current.useEffect(h,E)},Q.useId=function(){return yn.current.useId()},Q.useImperativeHandle=function(h,E,$){return yn.current.useImperativeHandle(h,E,$)},Q.useInsertionEffect=function(h,E){return yn.current.useInsertionEffect(h,E)},Q.useLayoutEffect=function(h,E){return yn.current.useLayoutEffect(h,E)},Q.useMemo=function(h,E){return yn.current.useMemo(h,E)},Q.useReducer=function(h,E,$){return yn.current.useReducer(h,E,$)},Q.useRef=function(h){return yn.current.useRef(h)},Q.useState=function(h){return yn.current.useState(h)},Q.useSyncExternalStore=function(h,E,$){return yn.current.useSyncExternalStore(h,E,$)},Q.useTransition=function(){return yn.current.useTransition()},Q.version="18.3.1",Q}var Wp;function Qa(){return Wp||(Wp=1,Ua.exports=Eu()),Ua.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $p;function Nu(){if($p)return Ar;$p=1;var l=Qa(),d=Symbol.for("react.element"),p=Symbol.for("react.fragment"),f=Object.prototype.hasOwnProperty,y=l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,w={key:!0,ref:!0,__self:!0,__source:!0};function k(P,S,T){var L,z={},B=null,tn=null;T!==void 0&&(B=""+T),S.key!==void 0&&(B=""+S.key),S.ref!==void 0&&(tn=S.ref);for(L in S)f.call(S,L)&&!w.hasOwnProperty(L)&&(z[L]=S[L]);if(P&&P.defaultProps)for(L in S=P.defaultProps,S)z[L]===void 0&&(z[L]=S[L]);return{$$typeof:d,type:P,key:B,ref:tn,props:z,_owner:y.current}}return Ar.Fragment=p,Ar.jsx=k,Ar.jsxs=k,Ar}var Qp;function Su(){return Qp||(Qp=1,Ya.exports=Nu()),Ya.exports}var o=Su(),Go={},Ba={exports:{}},Wn={},Ha={exports:{}},Ga={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kp;function Cu(){return Kp||(Kp=1,(function(l){function d(R,q){var I=R.length;R.push(q);n:for(;0<I;){var h=I-1>>>1,E=R[h];if(0<y(E,q))R[h]=q,R[I]=E,I=h;else break n}}function p(R){return R.length===0?null:R[0]}function f(R){if(R.length===0)return null;var q=R[0],I=R.pop();if(I!==q){R[0]=I;n:for(var h=0,E=R.length,$=E>>>1;h<$;){var K=2*(h+1)-1,Z=R[K],nn=K+1,cn=R[nn];if(0>y(Z,I))nn<E&&0>y(cn,Z)?(R[h]=cn,R[nn]=I,h=nn):(R[h]=Z,R[K]=I,h=K);else if(nn<E&&0>y(cn,I))R[h]=cn,R[nn]=I,h=nn;else break n}}return q}function y(R,q){var I=R.sortIndex-q.sortIndex;return I!==0?I:R.id-q.id}if(typeof performance=="object"&&typeof performance.now=="function"){var w=performance;l.unstable_now=function(){return w.now()}}else{var k=Date,P=k.now();l.unstable_now=function(){return k.now()-P}}var S=[],T=[],L=1,z=null,B=3,tn=!1,X=!1,V=!1,O=typeof setTimeout=="function"?setTimeout:null,sn=typeof clearTimeout=="function"?clearTimeout:null,ln=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function rn(R){for(var q=p(T);q!==null;){if(q.callback===null)f(T);else if(q.startTime<=R)f(T),q.sortIndex=q.expirationTime,d(S,q);else break;q=p(T)}}function pn(R){if(V=!1,rn(R),!X)if(p(S)!==null)X=!0,Un(Sn);else{var q=p(T);q!==null&&yn(pn,q.startTime-R)}}function Sn(R,q){X=!1,V&&(V=!1,sn(ee),ee=-1),tn=!0;var I=B;try{for(rn(q),z=p(S);z!==null&&(!(z.expirationTime>q)||R&&!nt());){var h=z.callback;if(typeof h=="function"){z.callback=null,B=z.priorityLevel;var E=h(z.expirationTime<=q);q=l.unstable_now(),typeof E=="function"?z.callback=E:z===p(S)&&f(S),rn(q)}else f(S);z=p(S)}if(z!==null)var $=!0;else{var K=p(T);K!==null&&yn(pn,K.startTime-q),$=!1}return $}finally{z=null,B=I,tn=!1}}var In=!1,Yn=null,ee=-1,Re=5,je=-1;function nt(){return!(l.unstable_now()-je<Re)}function ge(){if(Yn!==null){var R=l.unstable_now();je=R;var q=!0;try{q=Yn(!0,R)}finally{q?$n():(In=!1,Yn=null)}}else In=!1}var $n;if(typeof ln=="function")$n=function(){ln(ge)};else if(typeof MessageChannel<"u"){var le=new MessageChannel,xe=le.port2;le.port1.onmessage=ge,$n=function(){xe.postMessage(null)}}else $n=function(){O(ge,0)};function Un(R){Yn=R,In||(In=!0,$n())}function yn(R,q){ee=O(function(){R(l.unstable_now())},q)}l.unstable_IdlePriority=5,l.unstable_ImmediatePriority=1,l.unstable_LowPriority=4,l.unstable_NormalPriority=3,l.unstable_Profiling=null,l.unstable_UserBlockingPriority=2,l.unstable_cancelCallback=function(R){R.callback=null},l.unstable_continueExecution=function(){X||tn||(X=!0,Un(Sn))},l.unstable_forceFrameRate=function(R){0>R||125<R?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Re=0<R?Math.floor(1e3/R):5},l.unstable_getCurrentPriorityLevel=function(){return B},l.unstable_getFirstCallbackNode=function(){return p(S)},l.unstable_next=function(R){switch(B){case 1:case 2:case 3:var q=3;break;default:q=B}var I=B;B=q;try{return R()}finally{B=I}},l.unstable_pauseExecution=function(){},l.unstable_requestPaint=function(){},l.unstable_runWithPriority=function(R,q){switch(R){case 1:case 2:case 3:case 4:case 5:break;default:R=3}var I=B;B=R;try{return q()}finally{B=I}},l.unstable_scheduleCallback=function(R,q,I){var h=l.unstable_now();switch(typeof I=="object"&&I!==null?(I=I.delay,I=typeof I=="number"&&0<I?h+I:h):I=h,R){case 1:var E=-1;break;case 2:E=250;break;case 5:E=1073741823;break;case 4:E=1e4;break;default:E=5e3}return E=I+E,R={id:L++,callback:q,priorityLevel:R,startTime:I,expirationTime:E,sortIndex:-1},I>h?(R.sortIndex=I,d(T,R),p(S)===null&&R===p(T)&&(V?(sn(ee),ee=-1):V=!0,yn(pn,I-h))):(R.sortIndex=E,d(S,R),X||tn||(X=!0,Un(Sn))),R},l.unstable_shouldYield=nt,l.unstable_wrapCallback=function(R){var q=B;return function(){var I=B;B=q;try{return R.apply(this,arguments)}finally{B=I}}}})(Ga)),Ga}var Xp;function Au(){return Xp||(Xp=1,Ha.exports=Cu()),Ha.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jp;function zu(){if(Jp)return Wn;Jp=1;var l=Qa(),d=Au();function p(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var f=new Set,y={};function w(n,e){k(n,e),k(n+"Capture",e)}function k(n,e){for(y[n]=e,n=0;n<e.length;n++)f.add(e[n])}var P=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),S=Object.prototype.hasOwnProperty,T=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,L={},z={};function B(n){return S.call(z,n)?!0:S.call(L,n)?!1:T.test(n)?z[n]=!0:(L[n]=!0,!1)}function tn(n,e,t,r){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function X(n,e,t,r){if(e===null||typeof e>"u"||tn(n,e,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function V(n,e,t,r,i,a,s){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=a,this.removeEmptyString=s}var O={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){O[n]=new V(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];O[e]=new V(e,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){O[n]=new V(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){O[n]=new V(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){O[n]=new V(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){O[n]=new V(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){O[n]=new V(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){O[n]=new V(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){O[n]=new V(n,5,!1,n.toLowerCase(),null,!1,!1)});var sn=/[\-:]([a-z])/g;function ln(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(sn,ln);O[e]=new V(e,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(sn,ln);O[e]=new V(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(sn,ln);O[e]=new V(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){O[n]=new V(n,1,!1,n.toLowerCase(),null,!1,!1)}),O.xlinkHref=new V("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){O[n]=new V(n,1,!1,n.toLowerCase(),null,!0,!0)});function rn(n,e,t,r){var i=O.hasOwnProperty(e)?O[e]:null;(i!==null?i.type!==0:r||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(X(e,t,i,r)&&(t=null),r||i===null?B(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):i.mustUseProperty?n[i.propertyName]=t===null?i.type===3?!1:"":t:(e=i.attributeName,r=i.attributeNamespace,t===null?n.removeAttribute(e):(i=i.type,t=i===3||i===4&&t===!0?"":""+t,r?n.setAttributeNS(r,e,t):n.setAttribute(e,t))))}var pn=l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Sn=Symbol.for("react.element"),In=Symbol.for("react.portal"),Yn=Symbol.for("react.fragment"),ee=Symbol.for("react.strict_mode"),Re=Symbol.for("react.profiler"),je=Symbol.for("react.provider"),nt=Symbol.for("react.context"),ge=Symbol.for("react.forward_ref"),$n=Symbol.for("react.suspense"),le=Symbol.for("react.suspense_list"),xe=Symbol.for("react.memo"),Un=Symbol.for("react.lazy"),yn=Symbol.for("react.offscreen"),R=Symbol.iterator;function q(n){return n===null||typeof n!="object"?null:(n=R&&n[R]||n["@@iterator"],typeof n=="function"?n:null)}var I=Object.assign,h;function E(n){if(h===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);h=e&&e[1]||""}return`
`+h+n}var $=!1;function K(n,e){if(!n||$)return"";$=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(v){var r=v}Reflect.construct(n,[],e)}else{try{e.call()}catch(v){r=v}n.call(e.prototype)}else{try{throw Error()}catch(v){r=v}n()}}catch(v){if(v&&r&&typeof v.stack=="string"){for(var i=v.stack.split(`
`),a=r.stack.split(`
`),s=i.length-1,c=a.length-1;1<=s&&0<=c&&i[s]!==a[c];)c--;for(;1<=s&&0<=c;s--,c--)if(i[s]!==a[c]){if(s!==1||c!==1)do if(s--,c--,0>c||i[s]!==a[c]){var u=`
`+i[s].replace(" at new "," at ");return n.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",n.displayName)),u}while(1<=s&&0<=c);break}}}finally{$=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?E(n):""}function Z(n){switch(n.tag){case 5:return E(n.type);case 16:return E("Lazy");case 13:return E("Suspense");case 19:return E("SuspenseList");case 0:case 2:case 15:return n=K(n.type,!1),n;case 11:return n=K(n.type.render,!1),n;case 1:return n=K(n.type,!0),n;default:return""}}function nn(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Yn:return"Fragment";case In:return"Portal";case Re:return"Profiler";case ee:return"StrictMode";case $n:return"Suspense";case le:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case nt:return(n.displayName||"Context")+".Consumer";case je:return(n._context.displayName||"Context")+".Provider";case ge:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case xe:return e=n.displayName||null,e!==null?e:nn(n.type)||"Memo";case Un:e=n._payload,n=n._init;try{return nn(n(e))}catch{}}return null}function cn(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return nn(e);case 8:return e===ee?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function on(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function fn(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Qn(n){var e=fn(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),r=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var i=t.get,a=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return i.call(this)},set:function(s){r=""+s,a.call(this,s)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(s){r=""+s},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Or(n){n._valueTracker||(n._valueTracker=Qn(n))}function Ja(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),r="";return n&&(r=fn(n)?n.checked?"true":"false":n.value),n=r,n!==t?(e.setValue(n),!0):!1}function Dr(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Wo(n,e){var t=e.checked;return I({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function Za(n,e){var t=e.defaultValue==null?"":e.defaultValue,r=e.checked!=null?e.checked:e.defaultChecked;t=on(e.value!=null?e.value:t),n._wrapperState={initialChecked:r,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function ns(n,e){e=e.checked,e!=null&&rn(n,"checked",e,!1)}function $o(n,e){ns(n,e);var t=on(e.value),r=e.type;if(t!=null)r==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(r==="submit"||r==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Qo(n,e.type,t):e.hasOwnProperty("defaultValue")&&Qo(n,e.type,on(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function es(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var r=e.type;if(!(r!=="submit"&&r!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Qo(n,e,t){(e!=="number"||Dr(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var Ht=Array.isArray;function gt(n,e,t,r){if(n=n.options,e){e={};for(var i=0;i<t.length;i++)e["$"+t[i]]=!0;for(t=0;t<n.length;t++)i=e.hasOwnProperty("$"+n[t].value),n[t].selected!==i&&(n[t].selected=i),i&&r&&(n[t].defaultSelected=!0)}else{for(t=""+on(t),e=null,i=0;i<n.length;i++){if(n[i].value===t){n[i].selected=!0,r&&(n[i].defaultSelected=!0);return}e!==null||n[i].disabled||(e=n[i])}e!==null&&(e.selected=!0)}}function Ko(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(p(91));return I({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function ts(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(p(92));if(Ht(t)){if(1<t.length)throw Error(p(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:on(t)}}function rs(n,e){var t=on(e.value),r=on(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),r!=null&&(n.defaultValue=""+r)}function os(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function is(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Xo(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?is(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Mr,as=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,r,i){MSApp.execUnsafeLocalFunction(function(){return n(e,t,r,i)})}:n})(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Mr=Mr||document.createElement("div"),Mr.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Mr.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Gt(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Vt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Sc=["Webkit","ms","Moz","O"];Object.keys(Vt).forEach(function(n){Sc.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Vt[e]=Vt[n]})});function ss(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Vt.hasOwnProperty(n)&&Vt[n]?(""+e).trim():e+"px"}function ls(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var r=t.indexOf("--")===0,i=ss(t,e[t],r);t==="float"&&(t="cssFloat"),r?n.setProperty(t,i):n[t]=i}}var Cc=I({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Jo(n,e){if(e){if(Cc[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(p(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(p(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(p(61))}if(e.style!=null&&typeof e.style!="object")throw Error(p(62))}}function Zo(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ni=null;function ei(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var ti=null,xt=null,yt=null;function ps(n){if(n=mr(n)){if(typeof ti!="function")throw Error(p(280));var e=n.stateNode;e&&(e=oo(e),ti(n.stateNode,n.type,e))}}function cs(n){xt?yt?yt.push(n):yt=[n]:xt=n}function ds(){if(xt){var n=xt,e=yt;if(yt=xt=null,ps(n),e)for(n=0;n<e.length;n++)ps(e[n])}}function us(n,e){return n(e)}function ms(){}var ri=!1;function fs(n,e,t){if(ri)return n(e,t);ri=!0;try{return us(n,e,t)}finally{ri=!1,(xt!==null||yt!==null)&&(ms(),ds())}}function qt(n,e){var t=n.stateNode;if(t===null)return null;var r=oo(t);if(r===null)return null;t=r[e];n:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(n=n.type,r=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!r;break n;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(p(231,e,typeof t));return t}var oi=!1;if(P)try{var Wt={};Object.defineProperty(Wt,"passive",{get:function(){oi=!0}}),window.addEventListener("test",Wt,Wt),window.removeEventListener("test",Wt,Wt)}catch{oi=!1}function Ac(n,e,t,r,i,a,s,c,u){var v=Array.prototype.slice.call(arguments,3);try{e.apply(t,v)}catch(N){this.onError(N)}}var $t=!1,Ir=null,Lr=!1,ii=null,zc={onError:function(n){$t=!0,Ir=n}};function Pc(n,e,t,r,i,a,s,c,u){$t=!1,Ir=null,Ac.apply(zc,arguments)}function Tc(n,e,t,r,i,a,s,c,u){if(Pc.apply(this,arguments),$t){if($t){var v=Ir;$t=!1,Ir=null}else throw Error(p(198));Lr||(Lr=!0,ii=v)}}function et(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,(e.flags&4098)!==0&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function hs(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function gs(n){if(et(n)!==n)throw Error(p(188))}function Rc(n){var e=n.alternate;if(!e){if(e=et(n),e===null)throw Error(p(188));return e!==n?null:n}for(var t=n,r=e;;){var i=t.return;if(i===null)break;var a=i.alternate;if(a===null){if(r=i.return,r!==null){t=r;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===t)return gs(i),n;if(a===r)return gs(i),e;a=a.sibling}throw Error(p(188))}if(t.return!==r.return)t=i,r=a;else{for(var s=!1,c=i.child;c;){if(c===t){s=!0,t=i,r=a;break}if(c===r){s=!0,r=i,t=a;break}c=c.sibling}if(!s){for(c=a.child;c;){if(c===t){s=!0,t=a,r=i;break}if(c===r){s=!0,r=a,t=i;break}c=c.sibling}if(!s)throw Error(p(189))}}if(t.alternate!==r)throw Error(p(190))}if(t.tag!==3)throw Error(p(188));return t.stateNode.current===t?n:e}function xs(n){return n=Rc(n),n!==null?ys(n):null}function ys(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=ys(n);if(e!==null)return e;n=n.sibling}return null}var bs=d.unstable_scheduleCallback,vs=d.unstable_cancelCallback,Oc=d.unstable_shouldYield,Dc=d.unstable_requestPaint,vn=d.unstable_now,Mc=d.unstable_getCurrentPriorityLevel,ai=d.unstable_ImmediatePriority,ws=d.unstable_UserBlockingPriority,_r=d.unstable_NormalPriority,Ic=d.unstable_LowPriority,ks=d.unstable_IdlePriority,Fr=null,ye=null;function Lc(n){if(ye&&typeof ye.onCommitFiberRoot=="function")try{ye.onCommitFiberRoot(Fr,n,void 0,(n.current.flags&128)===128)}catch{}}var pe=Math.clz32?Math.clz32:Yc,_c=Math.log,Fc=Math.LN2;function Yc(n){return n>>>=0,n===0?32:31-(_c(n)/Fc|0)|0}var Yr=64,Ur=4194304;function Qt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Br(n,e){var t=n.pendingLanes;if(t===0)return 0;var r=0,i=n.suspendedLanes,a=n.pingedLanes,s=t&268435455;if(s!==0){var c=s&~i;c!==0?r=Qt(c):(a&=s,a!==0&&(r=Qt(a)))}else s=t&~i,s!==0?r=Qt(s):a!==0&&(r=Qt(a));if(r===0)return 0;if(e!==0&&e!==r&&(e&i)===0&&(i=r&-r,a=e&-e,i>=a||i===16&&(a&4194240)!==0))return e;if((r&4)!==0&&(r|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=r;0<e;)t=31-pe(e),i=1<<t,r|=n[t],e&=~i;return r}function Uc(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Bc(n,e){for(var t=n.suspendedLanes,r=n.pingedLanes,i=n.expirationTimes,a=n.pendingLanes;0<a;){var s=31-pe(a),c=1<<s,u=i[s];u===-1?((c&t)===0||(c&r)!==0)&&(i[s]=Uc(c,e)):u<=e&&(n.expiredLanes|=c),a&=~c}}function si(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function js(){var n=Yr;return Yr<<=1,(Yr&4194240)===0&&(Yr=64),n}function li(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Kt(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-pe(e),n[e]=t}function Hc(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var r=n.eventTimes;for(n=n.expirationTimes;0<t;){var i=31-pe(t),a=1<<i;e[i]=0,r[i]=-1,n[i]=-1,t&=~a}}function pi(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var r=31-pe(t),i=1<<r;i&e|n[r]&e&&(n[r]|=e),t&=~i}}var an=0;function Es(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Ns,ci,Ss,Cs,As,di=!1,Hr=[],Oe=null,De=null,Me=null,Xt=new Map,Jt=new Map,Ie=[],Gc="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function zs(n,e){switch(n){case"focusin":case"focusout":Oe=null;break;case"dragenter":case"dragleave":De=null;break;case"mouseover":case"mouseout":Me=null;break;case"pointerover":case"pointerout":Xt.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Jt.delete(e.pointerId)}}function Zt(n,e,t,r,i,a){return n===null||n.nativeEvent!==a?(n={blockedOn:e,domEventName:t,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},e!==null&&(e=mr(e),e!==null&&ci(e)),n):(n.eventSystemFlags|=r,e=n.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),n)}function Vc(n,e,t,r,i){switch(e){case"focusin":return Oe=Zt(Oe,n,e,t,r,i),!0;case"dragenter":return De=Zt(De,n,e,t,r,i),!0;case"mouseover":return Me=Zt(Me,n,e,t,r,i),!0;case"pointerover":var a=i.pointerId;return Xt.set(a,Zt(Xt.get(a)||null,n,e,t,r,i)),!0;case"gotpointercapture":return a=i.pointerId,Jt.set(a,Zt(Jt.get(a)||null,n,e,t,r,i)),!0}return!1}function Ps(n){var e=tt(n.target);if(e!==null){var t=et(e);if(t!==null){if(e=t.tag,e===13){if(e=hs(t),e!==null){n.blockedOn=e,As(n.priority,function(){Ss(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Gr(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=mi(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var r=new t.constructor(t.type,t);ni=r,t.target.dispatchEvent(r),ni=null}else return e=mr(t),e!==null&&ci(e),n.blockedOn=t,!1;e.shift()}return!0}function Ts(n,e,t){Gr(n)&&t.delete(e)}function qc(){di=!1,Oe!==null&&Gr(Oe)&&(Oe=null),De!==null&&Gr(De)&&(De=null),Me!==null&&Gr(Me)&&(Me=null),Xt.forEach(Ts),Jt.forEach(Ts)}function nr(n,e){n.blockedOn===e&&(n.blockedOn=null,di||(di=!0,d.unstable_scheduleCallback(d.unstable_NormalPriority,qc)))}function er(n){function e(i){return nr(i,n)}if(0<Hr.length){nr(Hr[0],n);for(var t=1;t<Hr.length;t++){var r=Hr[t];r.blockedOn===n&&(r.blockedOn=null)}}for(Oe!==null&&nr(Oe,n),De!==null&&nr(De,n),Me!==null&&nr(Me,n),Xt.forEach(e),Jt.forEach(e),t=0;t<Ie.length;t++)r=Ie[t],r.blockedOn===n&&(r.blockedOn=null);for(;0<Ie.length&&(t=Ie[0],t.blockedOn===null);)Ps(t),t.blockedOn===null&&Ie.shift()}var bt=pn.ReactCurrentBatchConfig,Vr=!0;function Wc(n,e,t,r){var i=an,a=bt.transition;bt.transition=null;try{an=1,ui(n,e,t,r)}finally{an=i,bt.transition=a}}function $c(n,e,t,r){var i=an,a=bt.transition;bt.transition=null;try{an=4,ui(n,e,t,r)}finally{an=i,bt.transition=a}}function ui(n,e,t,r){if(Vr){var i=mi(n,e,t,r);if(i===null)Pi(n,e,r,qr,t),zs(n,r);else if(Vc(i,n,e,t,r))r.stopPropagation();else if(zs(n,r),e&4&&-1<Gc.indexOf(n)){for(;i!==null;){var a=mr(i);if(a!==null&&Ns(a),a=mi(n,e,t,r),a===null&&Pi(n,e,r,qr,t),a===i)break;i=a}i!==null&&r.stopPropagation()}else Pi(n,e,r,null,t)}}var qr=null;function mi(n,e,t,r){if(qr=null,n=ei(r),n=tt(n),n!==null)if(e=et(n),e===null)n=null;else if(t=e.tag,t===13){if(n=hs(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return qr=n,null}function Rs(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Mc()){case ai:return 1;case ws:return 4;case _r:case Ic:return 16;case ks:return 536870912;default:return 16}default:return 16}}var Le=null,fi=null,Wr=null;function Os(){if(Wr)return Wr;var n,e=fi,t=e.length,r,i="value"in Le?Le.value:Le.textContent,a=i.length;for(n=0;n<t&&e[n]===i[n];n++);var s=t-n;for(r=1;r<=s&&e[t-r]===i[a-r];r++);return Wr=i.slice(n,1<r?1-r:void 0)}function $r(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Qr(){return!0}function Ds(){return!1}function Kn(n){function e(t,r,i,a,s){this._reactName=t,this._targetInst=i,this.type=r,this.nativeEvent=a,this.target=s,this.currentTarget=null;for(var c in n)n.hasOwnProperty(c)&&(t=n[c],this[c]=t?t(a):a[c]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Qr:Ds,this.isPropagationStopped=Ds,this}return I(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Qr)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Qr)},persist:function(){},isPersistent:Qr}),e}var vt={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},hi=Kn(vt),tr=I({},vt,{view:0,detail:0}),Qc=Kn(tr),gi,xi,rr,Kr=I({},tr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:bi,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==rr&&(rr&&n.type==="mousemove"?(gi=n.screenX-rr.screenX,xi=n.screenY-rr.screenY):xi=gi=0,rr=n),gi)},movementY:function(n){return"movementY"in n?n.movementY:xi}}),Ms=Kn(Kr),Kc=I({},Kr,{dataTransfer:0}),Xc=Kn(Kc),Jc=I({},tr,{relatedTarget:0}),yi=Kn(Jc),Zc=I({},vt,{animationName:0,elapsedTime:0,pseudoElement:0}),nd=Kn(Zc),ed=I({},vt,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),td=Kn(ed),rd=I({},vt,{data:0}),Is=Kn(rd),od={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},id={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ad={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function sd(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=ad[n])?!!e[n]:!1}function bi(){return sd}var ld=I({},tr,{key:function(n){if(n.key){var e=od[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=$r(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?id[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:bi,charCode:function(n){return n.type==="keypress"?$r(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?$r(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),pd=Kn(ld),cd=I({},Kr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ls=Kn(cd),dd=I({},tr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:bi}),ud=Kn(dd),md=I({},vt,{propertyName:0,elapsedTime:0,pseudoElement:0}),fd=Kn(md),hd=I({},Kr,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),gd=Kn(hd),xd=[9,13,27,32],vi=P&&"CompositionEvent"in window,or=null;P&&"documentMode"in document&&(or=document.documentMode);var yd=P&&"TextEvent"in window&&!or,_s=P&&(!vi||or&&8<or&&11>=or),Fs=" ",Ys=!1;function Us(n,e){switch(n){case"keyup":return xd.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Bs(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var wt=!1;function bd(n,e){switch(n){case"compositionend":return Bs(e);case"keypress":return e.which!==32?null:(Ys=!0,Fs);case"textInput":return n=e.data,n===Fs&&Ys?null:n;default:return null}}function vd(n,e){if(wt)return n==="compositionend"||!vi&&Us(n,e)?(n=Os(),Wr=fi=Le=null,wt=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return _s&&e.locale!=="ko"?null:e.data;default:return null}}var wd={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Hs(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!wd[n.type]:e==="textarea"}function Gs(n,e,t,r){cs(r),e=eo(e,"onChange"),0<e.length&&(t=new hi("onChange","change",null,t,r),n.push({event:t,listeners:e}))}var ir=null,ar=null;function kd(n){ll(n,0)}function Xr(n){var e=St(n);if(Ja(e))return n}function jd(n,e){if(n==="change")return e}var Vs=!1;if(P){var wi;if(P){var ki="oninput"in document;if(!ki){var qs=document.createElement("div");qs.setAttribute("oninput","return;"),ki=typeof qs.oninput=="function"}wi=ki}else wi=!1;Vs=wi&&(!document.documentMode||9<document.documentMode)}function Ws(){ir&&(ir.detachEvent("onpropertychange",$s),ar=ir=null)}function $s(n){if(n.propertyName==="value"&&Xr(ar)){var e=[];Gs(e,ar,n,ei(n)),fs(kd,e)}}function Ed(n,e,t){n==="focusin"?(Ws(),ir=e,ar=t,ir.attachEvent("onpropertychange",$s)):n==="focusout"&&Ws()}function Nd(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Xr(ar)}function Sd(n,e){if(n==="click")return Xr(e)}function Cd(n,e){if(n==="input"||n==="change")return Xr(e)}function Ad(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var ce=typeof Object.is=="function"?Object.is:Ad;function sr(n,e){if(ce(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),r=Object.keys(e);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var i=t[r];if(!S.call(e,i)||!ce(n[i],e[i]))return!1}return!0}function Qs(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Ks(n,e){var t=Qs(n);n=0;for(var r;t;){if(t.nodeType===3){if(r=n+t.textContent.length,n<=e&&r>=e)return{node:t,offset:e-n};n=r}n:{for(;t;){if(t.nextSibling){t=t.nextSibling;break n}t=t.parentNode}t=void 0}t=Qs(t)}}function Xs(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?Xs(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Js(){for(var n=window,e=Dr();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Dr(n.document)}return e}function ji(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function zd(n){var e=Js(),t=n.focusedElem,r=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&Xs(t.ownerDocument.documentElement,t)){if(r!==null&&ji(t)){if(e=r.start,n=r.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var i=t.textContent.length,a=Math.min(r.start,i);r=r.end===void 0?a:Math.min(r.end,i),!n.extend&&a>r&&(i=r,r=a,a=i),i=Ks(t,a);var s=Ks(t,r);i&&s&&(n.rangeCount!==1||n.anchorNode!==i.node||n.anchorOffset!==i.offset||n.focusNode!==s.node||n.focusOffset!==s.offset)&&(e=e.createRange(),e.setStart(i.node,i.offset),n.removeAllRanges(),a>r?(n.addRange(e),n.extend(s.node,s.offset)):(e.setEnd(s.node,s.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Pd=P&&"documentMode"in document&&11>=document.documentMode,kt=null,Ei=null,lr=null,Ni=!1;function Zs(n,e,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Ni||kt==null||kt!==Dr(r)||(r=kt,"selectionStart"in r&&ji(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),lr&&sr(lr,r)||(lr=r,r=eo(Ei,"onSelect"),0<r.length&&(e=new hi("onSelect","select",null,e,t),n.push({event:e,listeners:r}),e.target=kt)))}function Jr(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var jt={animationend:Jr("Animation","AnimationEnd"),animationiteration:Jr("Animation","AnimationIteration"),animationstart:Jr("Animation","AnimationStart"),transitionend:Jr("Transition","TransitionEnd")},Si={},nl={};P&&(nl=document.createElement("div").style,"AnimationEvent"in window||(delete jt.animationend.animation,delete jt.animationiteration.animation,delete jt.animationstart.animation),"TransitionEvent"in window||delete jt.transitionend.transition);function Zr(n){if(Si[n])return Si[n];if(!jt[n])return n;var e=jt[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in nl)return Si[n]=e[t];return n}var el=Zr("animationend"),tl=Zr("animationiteration"),rl=Zr("animationstart"),ol=Zr("transitionend"),il=new Map,al="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function _e(n,e){il.set(n,e),w(e,[n])}for(var Ci=0;Ci<al.length;Ci++){var Ai=al[Ci],Td=Ai.toLowerCase(),Rd=Ai[0].toUpperCase()+Ai.slice(1);_e(Td,"on"+Rd)}_e(el,"onAnimationEnd"),_e(tl,"onAnimationIteration"),_e(rl,"onAnimationStart"),_e("dblclick","onDoubleClick"),_e("focusin","onFocus"),_e("focusout","onBlur"),_e(ol,"onTransitionEnd"),k("onMouseEnter",["mouseout","mouseover"]),k("onMouseLeave",["mouseout","mouseover"]),k("onPointerEnter",["pointerout","pointerover"]),k("onPointerLeave",["pointerout","pointerover"]),w("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),w("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),w("onBeforeInput",["compositionend","keypress","textInput","paste"]),w("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),w("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),w("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var pr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Od=new Set("cancel close invalid load scroll toggle".split(" ").concat(pr));function sl(n,e,t){var r=n.type||"unknown-event";n.currentTarget=t,Tc(r,e,void 0,n),n.currentTarget=null}function ll(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var r=n[t],i=r.event;r=r.listeners;n:{var a=void 0;if(e)for(var s=r.length-1;0<=s;s--){var c=r[s],u=c.instance,v=c.currentTarget;if(c=c.listener,u!==a&&i.isPropagationStopped())break n;sl(i,c,v),a=u}else for(s=0;s<r.length;s++){if(c=r[s],u=c.instance,v=c.currentTarget,c=c.listener,u!==a&&i.isPropagationStopped())break n;sl(i,c,v),a=u}}}if(Lr)throw n=ii,Lr=!1,ii=null,n}function un(n,e){var t=e[Ii];t===void 0&&(t=e[Ii]=new Set);var r=n+"__bubble";t.has(r)||(pl(e,n,2,!1),t.add(r))}function zi(n,e,t){var r=0;e&&(r|=4),pl(t,n,r,e)}var no="_reactListening"+Math.random().toString(36).slice(2);function cr(n){if(!n[no]){n[no]=!0,f.forEach(function(t){t!=="selectionchange"&&(Od.has(t)||zi(t,!1,n),zi(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[no]||(e[no]=!0,zi("selectionchange",!1,e))}}function pl(n,e,t,r){switch(Rs(e)){case 1:var i=Wc;break;case 4:i=$c;break;default:i=ui}t=i.bind(null,e,t,n),i=void 0,!oi||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),r?i!==void 0?n.addEventListener(e,t,{capture:!0,passive:i}):n.addEventListener(e,t,!0):i!==void 0?n.addEventListener(e,t,{passive:i}):n.addEventListener(e,t,!1)}function Pi(n,e,t,r,i){var a=r;if((e&1)===0&&(e&2)===0&&r!==null)n:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i||c.nodeType===8&&c.parentNode===i)break;if(s===4)for(s=r.return;s!==null;){var u=s.tag;if((u===3||u===4)&&(u=s.stateNode.containerInfo,u===i||u.nodeType===8&&u.parentNode===i))return;s=s.return}for(;c!==null;){if(s=tt(c),s===null)return;if(u=s.tag,u===5||u===6){r=a=s;continue n}c=c.parentNode}}r=r.return}fs(function(){var v=a,N=ei(t),C=[];n:{var j=il.get(n);if(j!==void 0){var D=hi,_=n;switch(n){case"keypress":if($r(t)===0)break n;case"keydown":case"keyup":D=pd;break;case"focusin":_="focus",D=yi;break;case"focusout":_="blur",D=yi;break;case"beforeblur":case"afterblur":D=yi;break;case"click":if(t.button===2)break n;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":D=Ms;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":D=Xc;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":D=ud;break;case el:case tl:case rl:D=nd;break;case ol:D=fd;break;case"scroll":D=Qc;break;case"wheel":D=gd;break;case"copy":case"cut":case"paste":D=td;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":D=Ls}var Y=(e&4)!==0,wn=!Y&&n==="scroll",g=Y?j!==null?j+"Capture":null:j;Y=[];for(var m=v,x;m!==null;){x=m;var A=x.stateNode;if(x.tag===5&&A!==null&&(x=A,g!==null&&(A=qt(m,g),A!=null&&Y.push(dr(m,A,x)))),wn)break;m=m.return}0<Y.length&&(j=new D(j,_,null,t,N),C.push({event:j,listeners:Y}))}}if((e&7)===0){n:{if(j=n==="mouseover"||n==="pointerover",D=n==="mouseout"||n==="pointerout",j&&t!==ni&&(_=t.relatedTarget||t.fromElement)&&(tt(_)||_[Ee]))break n;if((D||j)&&(j=N.window===N?N:(j=N.ownerDocument)?j.defaultView||j.parentWindow:window,D?(_=t.relatedTarget||t.toElement,D=v,_=_?tt(_):null,_!==null&&(wn=et(_),_!==wn||_.tag!==5&&_.tag!==6)&&(_=null)):(D=null,_=v),D!==_)){if(Y=Ms,A="onMouseLeave",g="onMouseEnter",m="mouse",(n==="pointerout"||n==="pointerover")&&(Y=Ls,A="onPointerLeave",g="onPointerEnter",m="pointer"),wn=D==null?j:St(D),x=_==null?j:St(_),j=new Y(A,m+"leave",D,t,N),j.target=wn,j.relatedTarget=x,A=null,tt(N)===v&&(Y=new Y(g,m+"enter",_,t,N),Y.target=x,Y.relatedTarget=wn,A=Y),wn=A,D&&_)e:{for(Y=D,g=_,m=0,x=Y;x;x=Et(x))m++;for(x=0,A=g;A;A=Et(A))x++;for(;0<m-x;)Y=Et(Y),m--;for(;0<x-m;)g=Et(g),x--;for(;m--;){if(Y===g||g!==null&&Y===g.alternate)break e;Y=Et(Y),g=Et(g)}Y=null}else Y=null;D!==null&&cl(C,j,D,Y,!1),_!==null&&wn!==null&&cl(C,wn,_,Y,!0)}}n:{if(j=v?St(v):window,D=j.nodeName&&j.nodeName.toLowerCase(),D==="select"||D==="input"&&j.type==="file")var U=jd;else if(Hs(j))if(Vs)U=Cd;else{U=Nd;var H=Ed}else(D=j.nodeName)&&D.toLowerCase()==="input"&&(j.type==="checkbox"||j.type==="radio")&&(U=Sd);if(U&&(U=U(n,v))){Gs(C,U,t,N);break n}H&&H(n,j,v),n==="focusout"&&(H=j._wrapperState)&&H.controlled&&j.type==="number"&&Qo(j,"number",j.value)}switch(H=v?St(v):window,n){case"focusin":(Hs(H)||H.contentEditable==="true")&&(kt=H,Ei=v,lr=null);break;case"focusout":lr=Ei=kt=null;break;case"mousedown":Ni=!0;break;case"contextmenu":case"mouseup":case"dragend":Ni=!1,Zs(C,t,N);break;case"selectionchange":if(Pd)break;case"keydown":case"keyup":Zs(C,t,N)}var G;if(vi)n:{switch(n){case"compositionstart":var W="onCompositionStart";break n;case"compositionend":W="onCompositionEnd";break n;case"compositionupdate":W="onCompositionUpdate";break n}W=void 0}else wt?Us(n,t)&&(W="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(W="onCompositionStart");W&&(_s&&t.locale!=="ko"&&(wt||W!=="onCompositionStart"?W==="onCompositionEnd"&&wt&&(G=Os()):(Le=N,fi="value"in Le?Le.value:Le.textContent,wt=!0)),H=eo(v,W),0<H.length&&(W=new Is(W,n,null,t,N),C.push({event:W,listeners:H}),G?W.data=G:(G=Bs(t),G!==null&&(W.data=G)))),(G=yd?bd(n,t):vd(n,t))&&(v=eo(v,"onBeforeInput"),0<v.length&&(N=new Is("onBeforeInput","beforeinput",null,t,N),C.push({event:N,listeners:v}),N.data=G))}ll(C,e)})}function dr(n,e,t){return{instance:n,listener:e,currentTarget:t}}function eo(n,e){for(var t=e+"Capture",r=[];n!==null;){var i=n,a=i.stateNode;i.tag===5&&a!==null&&(i=a,a=qt(n,t),a!=null&&r.unshift(dr(n,a,i)),a=qt(n,e),a!=null&&r.push(dr(n,a,i))),n=n.return}return r}function Et(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function cl(n,e,t,r,i){for(var a=e._reactName,s=[];t!==null&&t!==r;){var c=t,u=c.alternate,v=c.stateNode;if(u!==null&&u===r)break;c.tag===5&&v!==null&&(c=v,i?(u=qt(t,a),u!=null&&s.unshift(dr(t,u,c))):i||(u=qt(t,a),u!=null&&s.push(dr(t,u,c)))),t=t.return}s.length!==0&&n.push({event:e,listeners:s})}var Dd=/\r\n?/g,Md=/\u0000|\uFFFD/g;function dl(n){return(typeof n=="string"?n:""+n).replace(Dd,`
`).replace(Md,"")}function to(n,e,t){if(e=dl(e),dl(n)!==e&&t)throw Error(p(425))}function ro(){}var Ti=null,Ri=null;function Oi(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Di=typeof setTimeout=="function"?setTimeout:void 0,Id=typeof clearTimeout=="function"?clearTimeout:void 0,ul=typeof Promise=="function"?Promise:void 0,Ld=typeof queueMicrotask=="function"?queueMicrotask:typeof ul<"u"?function(n){return ul.resolve(null).then(n).catch(_d)}:Di;function _d(n){setTimeout(function(){throw n})}function Mi(n,e){var t=e,r=0;do{var i=t.nextSibling;if(n.removeChild(t),i&&i.nodeType===8)if(t=i.data,t==="/$"){if(r===0){n.removeChild(i),er(e);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=i}while(t);er(e)}function Fe(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function ml(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Nt=Math.random().toString(36).slice(2),be="__reactFiber$"+Nt,ur="__reactProps$"+Nt,Ee="__reactContainer$"+Nt,Ii="__reactEvents$"+Nt,Fd="__reactListeners$"+Nt,Yd="__reactHandles$"+Nt;function tt(n){var e=n[be];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Ee]||t[be]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=ml(n);n!==null;){if(t=n[be])return t;n=ml(n)}return e}n=t,t=n.parentNode}return null}function mr(n){return n=n[be]||n[Ee],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function St(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(p(33))}function oo(n){return n[ur]||null}var Li=[],Ct=-1;function Ye(n){return{current:n}}function mn(n){0>Ct||(n.current=Li[Ct],Li[Ct]=null,Ct--)}function dn(n,e){Ct++,Li[Ct]=n.current,n.current=e}var Ue={},Rn=Ye(Ue),Bn=Ye(!1),rt=Ue;function At(n,e){var t=n.type.contextTypes;if(!t)return Ue;var r=n.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===e)return r.__reactInternalMemoizedMaskedChildContext;var i={},a;for(a in t)i[a]=e[a];return r&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=i),i}function Hn(n){return n=n.childContextTypes,n!=null}function io(){mn(Bn),mn(Rn)}function fl(n,e,t){if(Rn.current!==Ue)throw Error(p(168));dn(Rn,e),dn(Bn,t)}function hl(n,e,t){var r=n.stateNode;if(e=e.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var i in r)if(!(i in e))throw Error(p(108,cn(n)||"Unknown",i));return I({},t,r)}function ao(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Ue,rt=Rn.current,dn(Rn,n),dn(Bn,Bn.current),!0}function gl(n,e,t){var r=n.stateNode;if(!r)throw Error(p(169));t?(n=hl(n,e,rt),r.__reactInternalMemoizedMergedChildContext=n,mn(Bn),mn(Rn),dn(Rn,n)):mn(Bn),dn(Bn,t)}var Ne=null,so=!1,_i=!1;function xl(n){Ne===null?Ne=[n]:Ne.push(n)}function Ud(n){so=!0,xl(n)}function Be(){if(!_i&&Ne!==null){_i=!0;var n=0,e=an;try{var t=Ne;for(an=1;n<t.length;n++){var r=t[n];do r=r(!0);while(r!==null)}Ne=null,so=!1}catch(i){throw Ne!==null&&(Ne=Ne.slice(n+1)),bs(ai,Be),i}finally{an=e,_i=!1}}return null}var zt=[],Pt=0,lo=null,po=0,te=[],re=0,ot=null,Se=1,Ce="";function it(n,e){zt[Pt++]=po,zt[Pt++]=lo,lo=n,po=e}function yl(n,e,t){te[re++]=Se,te[re++]=Ce,te[re++]=ot,ot=n;var r=Se;n=Ce;var i=32-pe(r)-1;r&=~(1<<i),t+=1;var a=32-pe(e)+i;if(30<a){var s=i-i%5;a=(r&(1<<s)-1).toString(32),r>>=s,i-=s,Se=1<<32-pe(e)+i|t<<i|r,Ce=a+n}else Se=1<<a|t<<i|r,Ce=n}function Fi(n){n.return!==null&&(it(n,1),yl(n,1,0))}function Yi(n){for(;n===lo;)lo=zt[--Pt],zt[Pt]=null,po=zt[--Pt],zt[Pt]=null;for(;n===ot;)ot=te[--re],te[re]=null,Ce=te[--re],te[re]=null,Se=te[--re],te[re]=null}var Xn=null,Jn=null,hn=!1,de=null;function bl(n,e){var t=se(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function vl(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,Xn=n,Jn=Fe(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,Xn=n,Jn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=ot!==null?{id:Se,overflow:Ce}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=se(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,Xn=n,Jn=null,!0):!1;default:return!1}}function Ui(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Bi(n){if(hn){var e=Jn;if(e){var t=e;if(!vl(n,e)){if(Ui(n))throw Error(p(418));e=Fe(t.nextSibling);var r=Xn;e&&vl(n,e)?bl(r,t):(n.flags=n.flags&-4097|2,hn=!1,Xn=n)}}else{if(Ui(n))throw Error(p(418));n.flags=n.flags&-4097|2,hn=!1,Xn=n}}}function wl(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Xn=n}function co(n){if(n!==Xn)return!1;if(!hn)return wl(n),hn=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Oi(n.type,n.memoizedProps)),e&&(e=Jn)){if(Ui(n))throw kl(),Error(p(418));for(;e;)bl(n,e),e=Fe(e.nextSibling)}if(wl(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(p(317));n:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){Jn=Fe(n.nextSibling);break n}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}Jn=null}}else Jn=Xn?Fe(n.stateNode.nextSibling):null;return!0}function kl(){for(var n=Jn;n;)n=Fe(n.nextSibling)}function Tt(){Jn=Xn=null,hn=!1}function Hi(n){de===null?de=[n]:de.push(n)}var Bd=pn.ReactCurrentBatchConfig;function fr(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(p(309));var r=t.stateNode}if(!r)throw Error(p(147,n));var i=r,a=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===a?e.ref:(e=function(s){var c=i.refs;s===null?delete c[a]:c[a]=s},e._stringRef=a,e)}if(typeof n!="string")throw Error(p(284));if(!t._owner)throw Error(p(290,n))}return n}function uo(n,e){throw n=Object.prototype.toString.call(e),Error(p(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function jl(n){var e=n._init;return e(n._payload)}function El(n){function e(g,m){if(n){var x=g.deletions;x===null?(g.deletions=[m],g.flags|=16):x.push(m)}}function t(g,m){if(!n)return null;for(;m!==null;)e(g,m),m=m.sibling;return null}function r(g,m){for(g=new Map;m!==null;)m.key!==null?g.set(m.key,m):g.set(m.index,m),m=m.sibling;return g}function i(g,m){return g=Ke(g,m),g.index=0,g.sibling=null,g}function a(g,m,x){return g.index=x,n?(x=g.alternate,x!==null?(x=x.index,x<m?(g.flags|=2,m):x):(g.flags|=2,m)):(g.flags|=1048576,m)}function s(g){return n&&g.alternate===null&&(g.flags|=2),g}function c(g,m,x,A){return m===null||m.tag!==6?(m=Da(x,g.mode,A),m.return=g,m):(m=i(m,x),m.return=g,m)}function u(g,m,x,A){var U=x.type;return U===Yn?N(g,m,x.props.children,A,x.key):m!==null&&(m.elementType===U||typeof U=="object"&&U!==null&&U.$$typeof===Un&&jl(U)===m.type)?(A=i(m,x.props),A.ref=fr(g,m,x),A.return=g,A):(A=Io(x.type,x.key,x.props,null,g.mode,A),A.ref=fr(g,m,x),A.return=g,A)}function v(g,m,x,A){return m===null||m.tag!==4||m.stateNode.containerInfo!==x.containerInfo||m.stateNode.implementation!==x.implementation?(m=Ma(x,g.mode,A),m.return=g,m):(m=i(m,x.children||[]),m.return=g,m)}function N(g,m,x,A,U){return m===null||m.tag!==7?(m=mt(x,g.mode,A,U),m.return=g,m):(m=i(m,x),m.return=g,m)}function C(g,m,x){if(typeof m=="string"&&m!==""||typeof m=="number")return m=Da(""+m,g.mode,x),m.return=g,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Sn:return x=Io(m.type,m.key,m.props,null,g.mode,x),x.ref=fr(g,null,m),x.return=g,x;case In:return m=Ma(m,g.mode,x),m.return=g,m;case Un:var A=m._init;return C(g,A(m._payload),x)}if(Ht(m)||q(m))return m=mt(m,g.mode,x,null),m.return=g,m;uo(g,m)}return null}function j(g,m,x,A){var U=m!==null?m.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return U!==null?null:c(g,m,""+x,A);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Sn:return x.key===U?u(g,m,x,A):null;case In:return x.key===U?v(g,m,x,A):null;case Un:return U=x._init,j(g,m,U(x._payload),A)}if(Ht(x)||q(x))return U!==null?null:N(g,m,x,A,null);uo(g,x)}return null}function D(g,m,x,A,U){if(typeof A=="string"&&A!==""||typeof A=="number")return g=g.get(x)||null,c(m,g,""+A,U);if(typeof A=="object"&&A!==null){switch(A.$$typeof){case Sn:return g=g.get(A.key===null?x:A.key)||null,u(m,g,A,U);case In:return g=g.get(A.key===null?x:A.key)||null,v(m,g,A,U);case Un:var H=A._init;return D(g,m,x,H(A._payload),U)}if(Ht(A)||q(A))return g=g.get(x)||null,N(m,g,A,U,null);uo(m,A)}return null}function _(g,m,x,A){for(var U=null,H=null,G=m,W=m=0,zn=null;G!==null&&W<x.length;W++){G.index>W?(zn=G,G=null):zn=G.sibling;var en=j(g,G,x[W],A);if(en===null){G===null&&(G=zn);break}n&&G&&en.alternate===null&&e(g,G),m=a(en,m,W),H===null?U=en:H.sibling=en,H=en,G=zn}if(W===x.length)return t(g,G),hn&&it(g,W),U;if(G===null){for(;W<x.length;W++)G=C(g,x[W],A),G!==null&&(m=a(G,m,W),H===null?U=G:H.sibling=G,H=G);return hn&&it(g,W),U}for(G=r(g,G);W<x.length;W++)zn=D(G,g,W,x[W],A),zn!==null&&(n&&zn.alternate!==null&&G.delete(zn.key===null?W:zn.key),m=a(zn,m,W),H===null?U=zn:H.sibling=zn,H=zn);return n&&G.forEach(function(Xe){return e(g,Xe)}),hn&&it(g,W),U}function Y(g,m,x,A){var U=q(x);if(typeof U!="function")throw Error(p(150));if(x=U.call(x),x==null)throw Error(p(151));for(var H=U=null,G=m,W=m=0,zn=null,en=x.next();G!==null&&!en.done;W++,en=x.next()){G.index>W?(zn=G,G=null):zn=G.sibling;var Xe=j(g,G,en.value,A);if(Xe===null){G===null&&(G=zn);break}n&&G&&Xe.alternate===null&&e(g,G),m=a(Xe,m,W),H===null?U=Xe:H.sibling=Xe,H=Xe,G=zn}if(en.done)return t(g,G),hn&&it(g,W),U;if(G===null){for(;!en.done;W++,en=x.next())en=C(g,en.value,A),en!==null&&(m=a(en,m,W),H===null?U=en:H.sibling=en,H=en);return hn&&it(g,W),U}for(G=r(g,G);!en.done;W++,en=x.next())en=D(G,g,W,en.value,A),en!==null&&(n&&en.alternate!==null&&G.delete(en.key===null?W:en.key),m=a(en,m,W),H===null?U=en:H.sibling=en,H=en);return n&&G.forEach(function(wu){return e(g,wu)}),hn&&it(g,W),U}function wn(g,m,x,A){if(typeof x=="object"&&x!==null&&x.type===Yn&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case Sn:n:{for(var U=x.key,H=m;H!==null;){if(H.key===U){if(U=x.type,U===Yn){if(H.tag===7){t(g,H.sibling),m=i(H,x.props.children),m.return=g,g=m;break n}}else if(H.elementType===U||typeof U=="object"&&U!==null&&U.$$typeof===Un&&jl(U)===H.type){t(g,H.sibling),m=i(H,x.props),m.ref=fr(g,H,x),m.return=g,g=m;break n}t(g,H);break}else e(g,H);H=H.sibling}x.type===Yn?(m=mt(x.props.children,g.mode,A,x.key),m.return=g,g=m):(A=Io(x.type,x.key,x.props,null,g.mode,A),A.ref=fr(g,m,x),A.return=g,g=A)}return s(g);case In:n:{for(H=x.key;m!==null;){if(m.key===H)if(m.tag===4&&m.stateNode.containerInfo===x.containerInfo&&m.stateNode.implementation===x.implementation){t(g,m.sibling),m=i(m,x.children||[]),m.return=g,g=m;break n}else{t(g,m);break}else e(g,m);m=m.sibling}m=Ma(x,g.mode,A),m.return=g,g=m}return s(g);case Un:return H=x._init,wn(g,m,H(x._payload),A)}if(Ht(x))return _(g,m,x,A);if(q(x))return Y(g,m,x,A);uo(g,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,m!==null&&m.tag===6?(t(g,m.sibling),m=i(m,x),m.return=g,g=m):(t(g,m),m=Da(x,g.mode,A),m.return=g,g=m),s(g)):t(g,m)}return wn}var Rt=El(!0),Nl=El(!1),mo=Ye(null),fo=null,Ot=null,Gi=null;function Vi(){Gi=Ot=fo=null}function qi(n){var e=mo.current;mn(mo),n._currentValue=e}function Wi(n,e,t){for(;n!==null;){var r=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),n===t)break;n=n.return}}function Dt(n,e){fo=n,Gi=Ot=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&e)!==0&&(Gn=!0),n.firstContext=null)}function oe(n){var e=n._currentValue;if(Gi!==n)if(n={context:n,memoizedValue:e,next:null},Ot===null){if(fo===null)throw Error(p(308));Ot=n,fo.dependencies={lanes:0,firstContext:n}}else Ot=Ot.next=n;return e}var at=null;function $i(n){at===null?at=[n]:at.push(n)}function Sl(n,e,t,r){var i=e.interleaved;return i===null?(t.next=t,$i(e)):(t.next=i.next,i.next=t),e.interleaved=t,Ae(n,r)}function Ae(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var He=!1;function Qi(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Cl(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function ze(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Ge(n,e,t){var r=n.updateQueue;if(r===null)return null;if(r=r.shared,(J&2)!==0){var i=r.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),r.pending=e,Ae(n,t)}return i=r.interleaved,i===null?(e.next=e,$i(r)):(e.next=i.next,i.next=e),r.interleaved=e,Ae(n,t)}function ho(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var r=e.lanes;r&=n.pendingLanes,t|=r,e.lanes=t,pi(n,t)}}function Al(n,e){var t=n.updateQueue,r=n.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var i=null,a=null;if(t=t.firstBaseUpdate,t!==null){do{var s={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};a===null?i=a=s:a=a.next=s,t=t.next}while(t!==null);a===null?i=a=e:a=a.next=e}else i=a=e;t={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,effects:r.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function go(n,e,t,r){var i=n.updateQueue;He=!1;var a=i.firstBaseUpdate,s=i.lastBaseUpdate,c=i.shared.pending;if(c!==null){i.shared.pending=null;var u=c,v=u.next;u.next=null,s===null?a=v:s.next=v,s=u;var N=n.alternate;N!==null&&(N=N.updateQueue,c=N.lastBaseUpdate,c!==s&&(c===null?N.firstBaseUpdate=v:c.next=v,N.lastBaseUpdate=u))}if(a!==null){var C=i.baseState;s=0,N=v=u=null,c=a;do{var j=c.lane,D=c.eventTime;if((r&j)===j){N!==null&&(N=N.next={eventTime:D,lane:0,tag:c.tag,payload:c.payload,callback:c.callback,next:null});n:{var _=n,Y=c;switch(j=e,D=t,Y.tag){case 1:if(_=Y.payload,typeof _=="function"){C=_.call(D,C,j);break n}C=_;break n;case 3:_.flags=_.flags&-65537|128;case 0:if(_=Y.payload,j=typeof _=="function"?_.call(D,C,j):_,j==null)break n;C=I({},C,j);break n;case 2:He=!0}}c.callback!==null&&c.lane!==0&&(n.flags|=64,j=i.effects,j===null?i.effects=[c]:j.push(c))}else D={eventTime:D,lane:j,tag:c.tag,payload:c.payload,callback:c.callback,next:null},N===null?(v=N=D,u=C):N=N.next=D,s|=j;if(c=c.next,c===null){if(c=i.shared.pending,c===null)break;j=c,c=j.next,j.next=null,i.lastBaseUpdate=j,i.shared.pending=null}}while(!0);if(N===null&&(u=C),i.baseState=u,i.firstBaseUpdate=v,i.lastBaseUpdate=N,e=i.shared.interleaved,e!==null){i=e;do s|=i.lane,i=i.next;while(i!==e)}else a===null&&(i.shared.lanes=0);pt|=s,n.lanes=s,n.memoizedState=C}}function zl(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var r=n[e],i=r.callback;if(i!==null){if(r.callback=null,r=t,typeof i!="function")throw Error(p(191,i));i.call(r)}}}var hr={},ve=Ye(hr),gr=Ye(hr),xr=Ye(hr);function st(n){if(n===hr)throw Error(p(174));return n}function Ki(n,e){switch(dn(xr,e),dn(gr,n),dn(ve,hr),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Xo(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Xo(e,n)}mn(ve),dn(ve,e)}function Mt(){mn(ve),mn(gr),mn(xr)}function Pl(n){st(xr.current);var e=st(ve.current),t=Xo(e,n.type);e!==t&&(dn(gr,n),dn(ve,t))}function Xi(n){gr.current===n&&(mn(ve),mn(gr))}var gn=Ye(0);function xo(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Ji=[];function Zi(){for(var n=0;n<Ji.length;n++)Ji[n]._workInProgressVersionPrimary=null;Ji.length=0}var yo=pn.ReactCurrentDispatcher,na=pn.ReactCurrentBatchConfig,lt=0,xn=null,En=null,Cn=null,bo=!1,yr=!1,br=0,Hd=0;function On(){throw Error(p(321))}function ea(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!ce(n[t],e[t]))return!1;return!0}function ta(n,e,t,r,i,a){if(lt=a,xn=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,yo.current=n===null||n.memoizedState===null?Wd:$d,n=t(r,i),yr){a=0;do{if(yr=!1,br=0,25<=a)throw Error(p(301));a+=1,Cn=En=null,e.updateQueue=null,yo.current=Qd,n=t(r,i)}while(yr)}if(yo.current=ko,e=En!==null&&En.next!==null,lt=0,Cn=En=xn=null,bo=!1,e)throw Error(p(300));return n}function ra(){var n=br!==0;return br=0,n}function we(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Cn===null?xn.memoizedState=Cn=n:Cn=Cn.next=n,Cn}function ie(){if(En===null){var n=xn.alternate;n=n!==null?n.memoizedState:null}else n=En.next;var e=Cn===null?xn.memoizedState:Cn.next;if(e!==null)Cn=e,En=n;else{if(n===null)throw Error(p(310));En=n,n={memoizedState:En.memoizedState,baseState:En.baseState,baseQueue:En.baseQueue,queue:En.queue,next:null},Cn===null?xn.memoizedState=Cn=n:Cn=Cn.next=n}return Cn}function vr(n,e){return typeof e=="function"?e(n):e}function oa(n){var e=ie(),t=e.queue;if(t===null)throw Error(p(311));t.lastRenderedReducer=n;var r=En,i=r.baseQueue,a=t.pending;if(a!==null){if(i!==null){var s=i.next;i.next=a.next,a.next=s}r.baseQueue=i=a,t.pending=null}if(i!==null){a=i.next,r=r.baseState;var c=s=null,u=null,v=a;do{var N=v.lane;if((lt&N)===N)u!==null&&(u=u.next={lane:0,action:v.action,hasEagerState:v.hasEagerState,eagerState:v.eagerState,next:null}),r=v.hasEagerState?v.eagerState:n(r,v.action);else{var C={lane:N,action:v.action,hasEagerState:v.hasEagerState,eagerState:v.eagerState,next:null};u===null?(c=u=C,s=r):u=u.next=C,xn.lanes|=N,pt|=N}v=v.next}while(v!==null&&v!==a);u===null?s=r:u.next=c,ce(r,e.memoizedState)||(Gn=!0),e.memoizedState=r,e.baseState=s,e.baseQueue=u,t.lastRenderedState=r}if(n=t.interleaved,n!==null){i=n;do a=i.lane,xn.lanes|=a,pt|=a,i=i.next;while(i!==n)}else i===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function ia(n){var e=ie(),t=e.queue;if(t===null)throw Error(p(311));t.lastRenderedReducer=n;var r=t.dispatch,i=t.pending,a=e.memoizedState;if(i!==null){t.pending=null;var s=i=i.next;do a=n(a,s.action),s=s.next;while(s!==i);ce(a,e.memoizedState)||(Gn=!0),e.memoizedState=a,e.baseQueue===null&&(e.baseState=a),t.lastRenderedState=a}return[a,r]}function Tl(){}function Rl(n,e){var t=xn,r=ie(),i=e(),a=!ce(r.memoizedState,i);if(a&&(r.memoizedState=i,Gn=!0),r=r.queue,aa(Ml.bind(null,t,r,n),[n]),r.getSnapshot!==e||a||Cn!==null&&Cn.memoizedState.tag&1){if(t.flags|=2048,wr(9,Dl.bind(null,t,r,i,e),void 0,null),An===null)throw Error(p(349));(lt&30)!==0||Ol(t,e,i)}return i}function Ol(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=xn.updateQueue,e===null?(e={lastEffect:null,stores:null},xn.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function Dl(n,e,t,r){e.value=t,e.getSnapshot=r,Il(e)&&Ll(n)}function Ml(n,e,t){return t(function(){Il(e)&&Ll(n)})}function Il(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!ce(n,t)}catch{return!0}}function Ll(n){var e=Ae(n,1);e!==null&&he(e,n,1,-1)}function _l(n){var e=we();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:vr,lastRenderedState:n},e.queue=n,n=n.dispatch=qd.bind(null,xn,n),[e.memoizedState,n]}function wr(n,e,t,r){return n={tag:n,create:e,destroy:t,deps:r,next:null},e=xn.updateQueue,e===null?(e={lastEffect:null,stores:null},xn.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(r=t.next,t.next=n,n.next=r,e.lastEffect=n)),n}function Fl(){return ie().memoizedState}function vo(n,e,t,r){var i=we();xn.flags|=n,i.memoizedState=wr(1|e,t,void 0,r===void 0?null:r)}function wo(n,e,t,r){var i=ie();r=r===void 0?null:r;var a=void 0;if(En!==null){var s=En.memoizedState;if(a=s.destroy,r!==null&&ea(r,s.deps)){i.memoizedState=wr(e,t,a,r);return}}xn.flags|=n,i.memoizedState=wr(1|e,t,a,r)}function Yl(n,e){return vo(8390656,8,n,e)}function aa(n,e){return wo(2048,8,n,e)}function Ul(n,e){return wo(4,2,n,e)}function Bl(n,e){return wo(4,4,n,e)}function Hl(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function Gl(n,e,t){return t=t!=null?t.concat([n]):null,wo(4,4,Hl.bind(null,e,n),t)}function sa(){}function Vl(n,e){var t=ie();e=e===void 0?null:e;var r=t.memoizedState;return r!==null&&e!==null&&ea(e,r[1])?r[0]:(t.memoizedState=[n,e],n)}function ql(n,e){var t=ie();e=e===void 0?null:e;var r=t.memoizedState;return r!==null&&e!==null&&ea(e,r[1])?r[0]:(n=n(),t.memoizedState=[n,e],n)}function Wl(n,e,t){return(lt&21)===0?(n.baseState&&(n.baseState=!1,Gn=!0),n.memoizedState=t):(ce(t,e)||(t=js(),xn.lanes|=t,pt|=t,n.baseState=!0),e)}function Gd(n,e){var t=an;an=t!==0&&4>t?t:4,n(!0);var r=na.transition;na.transition={};try{n(!1),e()}finally{an=t,na.transition=r}}function $l(){return ie().memoizedState}function Vd(n,e,t){var r=$e(n);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},Ql(n))Kl(e,t);else if(t=Sl(n,e,t,r),t!==null){var i=_n();he(t,n,r,i),Xl(t,e,r)}}function qd(n,e,t){var r=$e(n),i={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(Ql(n))Kl(e,i);else{var a=n.alternate;if(n.lanes===0&&(a===null||a.lanes===0)&&(a=e.lastRenderedReducer,a!==null))try{var s=e.lastRenderedState,c=a(s,t);if(i.hasEagerState=!0,i.eagerState=c,ce(c,s)){var u=e.interleaved;u===null?(i.next=i,$i(e)):(i.next=u.next,u.next=i),e.interleaved=i;return}}catch{}finally{}t=Sl(n,e,i,r),t!==null&&(i=_n(),he(t,n,r,i),Xl(t,e,r))}}function Ql(n){var e=n.alternate;return n===xn||e!==null&&e===xn}function Kl(n,e){yr=bo=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Xl(n,e,t){if((t&4194240)!==0){var r=e.lanes;r&=n.pendingLanes,t|=r,e.lanes=t,pi(n,t)}}var ko={readContext:oe,useCallback:On,useContext:On,useEffect:On,useImperativeHandle:On,useInsertionEffect:On,useLayoutEffect:On,useMemo:On,useReducer:On,useRef:On,useState:On,useDebugValue:On,useDeferredValue:On,useTransition:On,useMutableSource:On,useSyncExternalStore:On,useId:On,unstable_isNewReconciler:!1},Wd={readContext:oe,useCallback:function(n,e){return we().memoizedState=[n,e===void 0?null:e],n},useContext:oe,useEffect:Yl,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,vo(4194308,4,Hl.bind(null,e,n),t)},useLayoutEffect:function(n,e){return vo(4194308,4,n,e)},useInsertionEffect:function(n,e){return vo(4,2,n,e)},useMemo:function(n,e){var t=we();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var r=we();return e=t!==void 0?t(e):e,r.memoizedState=r.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},r.queue=n,n=n.dispatch=Vd.bind(null,xn,n),[r.memoizedState,n]},useRef:function(n){var e=we();return n={current:n},e.memoizedState=n},useState:_l,useDebugValue:sa,useDeferredValue:function(n){return we().memoizedState=n},useTransition:function(){var n=_l(!1),e=n[0];return n=Gd.bind(null,n[1]),we().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var r=xn,i=we();if(hn){if(t===void 0)throw Error(p(407));t=t()}else{if(t=e(),An===null)throw Error(p(349));(lt&30)!==0||Ol(r,e,t)}i.memoizedState=t;var a={value:t,getSnapshot:e};return i.queue=a,Yl(Ml.bind(null,r,a,n),[n]),r.flags|=2048,wr(9,Dl.bind(null,r,a,t,e),void 0,null),t},useId:function(){var n=we(),e=An.identifierPrefix;if(hn){var t=Ce,r=Se;t=(r&~(1<<32-pe(r)-1)).toString(32)+t,e=":"+e+"R"+t,t=br++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=Hd++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},$d={readContext:oe,useCallback:Vl,useContext:oe,useEffect:aa,useImperativeHandle:Gl,useInsertionEffect:Ul,useLayoutEffect:Bl,useMemo:ql,useReducer:oa,useRef:Fl,useState:function(){return oa(vr)},useDebugValue:sa,useDeferredValue:function(n){var e=ie();return Wl(e,En.memoizedState,n)},useTransition:function(){var n=oa(vr)[0],e=ie().memoizedState;return[n,e]},useMutableSource:Tl,useSyncExternalStore:Rl,useId:$l,unstable_isNewReconciler:!1},Qd={readContext:oe,useCallback:Vl,useContext:oe,useEffect:aa,useImperativeHandle:Gl,useInsertionEffect:Ul,useLayoutEffect:Bl,useMemo:ql,useReducer:ia,useRef:Fl,useState:function(){return ia(vr)},useDebugValue:sa,useDeferredValue:function(n){var e=ie();return En===null?e.memoizedState=n:Wl(e,En.memoizedState,n)},useTransition:function(){var n=ia(vr)[0],e=ie().memoizedState;return[n,e]},useMutableSource:Tl,useSyncExternalStore:Rl,useId:$l,unstable_isNewReconciler:!1};function ue(n,e){if(n&&n.defaultProps){e=I({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function la(n,e,t,r){e=n.memoizedState,t=t(r,e),t=t==null?e:I({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var jo={isMounted:function(n){return(n=n._reactInternals)?et(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var r=_n(),i=$e(n),a=ze(r,i);a.payload=e,t!=null&&(a.callback=t),e=Ge(n,a,i),e!==null&&(he(e,n,i,r),ho(e,n,i))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var r=_n(),i=$e(n),a=ze(r,i);a.tag=1,a.payload=e,t!=null&&(a.callback=t),e=Ge(n,a,i),e!==null&&(he(e,n,i,r),ho(e,n,i))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=_n(),r=$e(n),i=ze(t,r);i.tag=2,e!=null&&(i.callback=e),e=Ge(n,i,r),e!==null&&(he(e,n,r,t),ho(e,n,r))}};function Jl(n,e,t,r,i,a,s){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(r,a,s):e.prototype&&e.prototype.isPureReactComponent?!sr(t,r)||!sr(i,a):!0}function Zl(n,e,t){var r=!1,i=Ue,a=e.contextType;return typeof a=="object"&&a!==null?a=oe(a):(i=Hn(e)?rt:Rn.current,r=e.contextTypes,a=(r=r!=null)?At(n,i):Ue),e=new e(t,a),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=jo,n.stateNode=e,e._reactInternals=n,r&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=a),e}function np(n,e,t,r){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,r),e.state!==n&&jo.enqueueReplaceState(e,e.state,null)}function pa(n,e,t,r){var i=n.stateNode;i.props=t,i.state=n.memoizedState,i.refs={},Qi(n);var a=e.contextType;typeof a=="object"&&a!==null?i.context=oe(a):(a=Hn(e)?rt:Rn.current,i.context=At(n,a)),i.state=n.memoizedState,a=e.getDerivedStateFromProps,typeof a=="function"&&(la(n,e,a,t),i.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(e=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),e!==i.state&&jo.enqueueReplaceState(i,i.state,null),go(n,t,i,r),i.state=n.memoizedState),typeof i.componentDidMount=="function"&&(n.flags|=4194308)}function It(n,e){try{var t="",r=e;do t+=Z(r),r=r.return;while(r);var i=t}catch(a){i=`
Error generating stack: `+a.message+`
`+a.stack}return{value:n,source:e,stack:i,digest:null}}function ca(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function da(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var Kd=typeof WeakMap=="function"?WeakMap:Map;function ep(n,e,t){t=ze(-1,t),t.tag=3,t.payload={element:null};var r=e.value;return t.callback=function(){Po||(Po=!0,Sa=r),da(n,e)},t}function tp(n,e,t){t=ze(-1,t),t.tag=3;var r=n.type.getDerivedStateFromError;if(typeof r=="function"){var i=e.value;t.payload=function(){return r(i)},t.callback=function(){da(n,e)}}var a=n.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(t.callback=function(){da(n,e),typeof r!="function"&&(qe===null?qe=new Set([this]):qe.add(this));var s=e.stack;this.componentDidCatch(e.value,{componentStack:s!==null?s:""})}),t}function rp(n,e,t){var r=n.pingCache;if(r===null){r=n.pingCache=new Kd;var i=new Set;r.set(e,i)}else i=r.get(e),i===void 0&&(i=new Set,r.set(e,i));i.has(t)||(i.add(t),n=cu.bind(null,n,e,t),e.then(n,n))}function op(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function ip(n,e,t,r,i){return(n.mode&1)===0?(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=ze(-1,1),e.tag=2,Ge(t,e,1))),t.lanes|=1),n):(n.flags|=65536,n.lanes=i,n)}var Xd=pn.ReactCurrentOwner,Gn=!1;function Ln(n,e,t,r){e.child=n===null?Nl(e,null,t,r):Rt(e,n.child,t,r)}function ap(n,e,t,r,i){t=t.render;var a=e.ref;return Dt(e,i),r=ta(n,e,t,r,a,i),t=ra(),n!==null&&!Gn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~i,Pe(n,e,i)):(hn&&t&&Fi(e),e.flags|=1,Ln(n,e,r,i),e.child)}function sp(n,e,t,r,i){if(n===null){var a=t.type;return typeof a=="function"&&!Oa(a)&&a.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=a,lp(n,e,a,r,i)):(n=Io(t.type,null,r,e,e.mode,i),n.ref=e.ref,n.return=e,e.child=n)}if(a=n.child,(n.lanes&i)===0){var s=a.memoizedProps;if(t=t.compare,t=t!==null?t:sr,t(s,r)&&n.ref===e.ref)return Pe(n,e,i)}return e.flags|=1,n=Ke(a,r),n.ref=e.ref,n.return=e,e.child=n}function lp(n,e,t,r,i){if(n!==null){var a=n.memoizedProps;if(sr(a,r)&&n.ref===e.ref)if(Gn=!1,e.pendingProps=r=a,(n.lanes&i)!==0)(n.flags&131072)!==0&&(Gn=!0);else return e.lanes=n.lanes,Pe(n,e,i)}return ua(n,e,t,r,i)}function pp(n,e,t){var r=e.pendingProps,i=r.children,a=n!==null?n.memoizedState:null;if(r.mode==="hidden")if((e.mode&1)===0)e.memoizedState={baseLanes:0,cachePool:null,transitions:null},dn(_t,Zn),Zn|=t;else{if((t&1073741824)===0)return n=a!==null?a.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,dn(_t,Zn),Zn|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=a!==null?a.baseLanes:t,dn(_t,Zn),Zn|=r}else a!==null?(r=a.baseLanes|t,e.memoizedState=null):r=t,dn(_t,Zn),Zn|=r;return Ln(n,e,i,t),e.child}function cp(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function ua(n,e,t,r,i){var a=Hn(t)?rt:Rn.current;return a=At(e,a),Dt(e,i),t=ta(n,e,t,r,a,i),r=ra(),n!==null&&!Gn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~i,Pe(n,e,i)):(hn&&r&&Fi(e),e.flags|=1,Ln(n,e,t,i),e.child)}function dp(n,e,t,r,i){if(Hn(t)){var a=!0;ao(e)}else a=!1;if(Dt(e,i),e.stateNode===null)No(n,e),Zl(e,t,r),pa(e,t,r,i),r=!0;else if(n===null){var s=e.stateNode,c=e.memoizedProps;s.props=c;var u=s.context,v=t.contextType;typeof v=="object"&&v!==null?v=oe(v):(v=Hn(t)?rt:Rn.current,v=At(e,v));var N=t.getDerivedStateFromProps,C=typeof N=="function"||typeof s.getSnapshotBeforeUpdate=="function";C||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(c!==r||u!==v)&&np(e,s,r,v),He=!1;var j=e.memoizedState;s.state=j,go(e,r,s,i),u=e.memoizedState,c!==r||j!==u||Bn.current||He?(typeof N=="function"&&(la(e,t,N,r),u=e.memoizedState),(c=He||Jl(e,t,c,r,j,u,v))?(C||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=u),s.props=r,s.state=u,s.context=v,r=c):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{s=e.stateNode,Cl(n,e),c=e.memoizedProps,v=e.type===e.elementType?c:ue(e.type,c),s.props=v,C=e.pendingProps,j=s.context,u=t.contextType,typeof u=="object"&&u!==null?u=oe(u):(u=Hn(t)?rt:Rn.current,u=At(e,u));var D=t.getDerivedStateFromProps;(N=typeof D=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(c!==C||j!==u)&&np(e,s,r,u),He=!1,j=e.memoizedState,s.state=j,go(e,r,s,i);var _=e.memoizedState;c!==C||j!==_||Bn.current||He?(typeof D=="function"&&(la(e,t,D,r),_=e.memoizedState),(v=He||Jl(e,t,v,r,j,_,u)||!1)?(N||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(r,_,u),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(r,_,u)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||c===n.memoizedProps&&j===n.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||c===n.memoizedProps&&j===n.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=_),s.props=r,s.state=_,s.context=u,r=v):(typeof s.componentDidUpdate!="function"||c===n.memoizedProps&&j===n.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||c===n.memoizedProps&&j===n.memoizedState||(e.flags|=1024),r=!1)}return ma(n,e,t,r,a,i)}function ma(n,e,t,r,i,a){cp(n,e);var s=(e.flags&128)!==0;if(!r&&!s)return i&&gl(e,t,!1),Pe(n,e,a);r=e.stateNode,Xd.current=e;var c=s&&typeof t.getDerivedStateFromError!="function"?null:r.render();return e.flags|=1,n!==null&&s?(e.child=Rt(e,n.child,null,a),e.child=Rt(e,null,c,a)):Ln(n,e,c,a),e.memoizedState=r.state,i&&gl(e,t,!0),e.child}function up(n){var e=n.stateNode;e.pendingContext?fl(n,e.pendingContext,e.pendingContext!==e.context):e.context&&fl(n,e.context,!1),Ki(n,e.containerInfo)}function mp(n,e,t,r,i){return Tt(),Hi(i),e.flags|=256,Ln(n,e,t,r),e.child}var fa={dehydrated:null,treeContext:null,retryLane:0};function ha(n){return{baseLanes:n,cachePool:null,transitions:null}}function fp(n,e,t){var r=e.pendingProps,i=gn.current,a=!1,s=(e.flags&128)!==0,c;if((c=s)||(c=n!==null&&n.memoizedState===null?!1:(i&2)!==0),c?(a=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(i|=1),dn(gn,i&1),n===null)return Bi(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((e.mode&1)===0?e.lanes=1:n.data==="$!"?e.lanes=8:e.lanes=1073741824,null):(s=r.children,n=r.fallback,a?(r=e.mode,a=e.child,s={mode:"hidden",children:s},(r&1)===0&&a!==null?(a.childLanes=0,a.pendingProps=s):a=Lo(s,r,0,null),n=mt(n,r,t,null),a.return=e,n.return=e,a.sibling=n,e.child=a,e.child.memoizedState=ha(t),e.memoizedState=fa,n):ga(e,s));if(i=n.memoizedState,i!==null&&(c=i.dehydrated,c!==null))return Jd(n,e,s,r,c,i,t);if(a){a=r.fallback,s=e.mode,i=n.child,c=i.sibling;var u={mode:"hidden",children:r.children};return(s&1)===0&&e.child!==i?(r=e.child,r.childLanes=0,r.pendingProps=u,e.deletions=null):(r=Ke(i,u),r.subtreeFlags=i.subtreeFlags&14680064),c!==null?a=Ke(c,a):(a=mt(a,s,t,null),a.flags|=2),a.return=e,r.return=e,r.sibling=a,e.child=r,r=a,a=e.child,s=n.child.memoizedState,s=s===null?ha(t):{baseLanes:s.baseLanes|t,cachePool:null,transitions:s.transitions},a.memoizedState=s,a.childLanes=n.childLanes&~t,e.memoizedState=fa,r}return a=n.child,n=a.sibling,r=Ke(a,{mode:"visible",children:r.children}),(e.mode&1)===0&&(r.lanes=t),r.return=e,r.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=r,e.memoizedState=null,r}function ga(n,e){return e=Lo({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Eo(n,e,t,r){return r!==null&&Hi(r),Rt(e,n.child,null,t),n=ga(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function Jd(n,e,t,r,i,a,s){if(t)return e.flags&256?(e.flags&=-257,r=ca(Error(p(422))),Eo(n,e,s,r)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(a=r.fallback,i=e.mode,r=Lo({mode:"visible",children:r.children},i,0,null),a=mt(a,i,s,null),a.flags|=2,r.return=e,a.return=e,r.sibling=a,e.child=r,(e.mode&1)!==0&&Rt(e,n.child,null,s),e.child.memoizedState=ha(s),e.memoizedState=fa,a);if((e.mode&1)===0)return Eo(n,e,s,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var c=r.dgst;return r=c,a=Error(p(419)),r=ca(a,r,void 0),Eo(n,e,s,r)}if(c=(s&n.childLanes)!==0,Gn||c){if(r=An,r!==null){switch(s&-s){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=(i&(r.suspendedLanes|s))!==0?0:i,i!==0&&i!==a.retryLane&&(a.retryLane=i,Ae(n,i),he(r,n,i,-1))}return Ra(),r=ca(Error(p(421))),Eo(n,e,s,r)}return i.data==="$?"?(e.flags|=128,e.child=n.child,e=du.bind(null,n),i._reactRetry=e,null):(n=a.treeContext,Jn=Fe(i.nextSibling),Xn=e,hn=!0,de=null,n!==null&&(te[re++]=Se,te[re++]=Ce,te[re++]=ot,Se=n.id,Ce=n.overflow,ot=e),e=ga(e,r.children),e.flags|=4096,e)}function hp(n,e,t){n.lanes|=e;var r=n.alternate;r!==null&&(r.lanes|=e),Wi(n.return,e,t)}function xa(n,e,t,r,i){var a=n.memoizedState;a===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:i}:(a.isBackwards=e,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=t,a.tailMode=i)}function gp(n,e,t){var r=e.pendingProps,i=r.revealOrder,a=r.tail;if(Ln(n,e,r.children,t),r=gn.current,(r&2)!==0)r=r&1|2,e.flags|=128;else{if(n!==null&&(n.flags&128)!==0)n:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&hp(n,t,e);else if(n.tag===19)hp(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break n;for(;n.sibling===null;){if(n.return===null||n.return===e)break n;n=n.return}n.sibling.return=n.return,n=n.sibling}r&=1}if(dn(gn,r),(e.mode&1)===0)e.memoizedState=null;else switch(i){case"forwards":for(t=e.child,i=null;t!==null;)n=t.alternate,n!==null&&xo(n)===null&&(i=t),t=t.sibling;t=i,t===null?(i=e.child,e.child=null):(i=t.sibling,t.sibling=null),xa(e,!1,i,t,a);break;case"backwards":for(t=null,i=e.child,e.child=null;i!==null;){if(n=i.alternate,n!==null&&xo(n)===null){e.child=i;break}n=i.sibling,i.sibling=t,t=i,i=n}xa(e,!0,t,null,a);break;case"together":xa(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function No(n,e){(e.mode&1)===0&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Pe(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),pt|=e.lanes,(t&e.childLanes)===0)return null;if(n!==null&&e.child!==n.child)throw Error(p(153));if(e.child!==null){for(n=e.child,t=Ke(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Ke(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function Zd(n,e,t){switch(e.tag){case 3:up(e),Tt();break;case 5:Pl(e);break;case 1:Hn(e.type)&&ao(e);break;case 4:Ki(e,e.stateNode.containerInfo);break;case 10:var r=e.type._context,i=e.memoizedProps.value;dn(mo,r._currentValue),r._currentValue=i;break;case 13:if(r=e.memoizedState,r!==null)return r.dehydrated!==null?(dn(gn,gn.current&1),e.flags|=128,null):(t&e.child.childLanes)!==0?fp(n,e,t):(dn(gn,gn.current&1),n=Pe(n,e,t),n!==null?n.sibling:null);dn(gn,gn.current&1);break;case 19:if(r=(t&e.childLanes)!==0,(n.flags&128)!==0){if(r)return gp(n,e,t);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),dn(gn,gn.current),r)break;return null;case 22:case 23:return e.lanes=0,pp(n,e,t)}return Pe(n,e,t)}var xp,ya,yp,bp;xp=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}},ya=function(){},yp=function(n,e,t,r){var i=n.memoizedProps;if(i!==r){n=e.stateNode,st(ve.current);var a=null;switch(t){case"input":i=Wo(n,i),r=Wo(n,r),a=[];break;case"select":i=I({},i,{value:void 0}),r=I({},r,{value:void 0}),a=[];break;case"textarea":i=Ko(n,i),r=Ko(n,r),a=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(n.onclick=ro)}Jo(t,r);var s;t=null;for(v in i)if(!r.hasOwnProperty(v)&&i.hasOwnProperty(v)&&i[v]!=null)if(v==="style"){var c=i[v];for(s in c)c.hasOwnProperty(s)&&(t||(t={}),t[s]="")}else v!=="dangerouslySetInnerHTML"&&v!=="children"&&v!=="suppressContentEditableWarning"&&v!=="suppressHydrationWarning"&&v!=="autoFocus"&&(y.hasOwnProperty(v)?a||(a=[]):(a=a||[]).push(v,null));for(v in r){var u=r[v];if(c=i!=null?i[v]:void 0,r.hasOwnProperty(v)&&u!==c&&(u!=null||c!=null))if(v==="style")if(c){for(s in c)!c.hasOwnProperty(s)||u&&u.hasOwnProperty(s)||(t||(t={}),t[s]="");for(s in u)u.hasOwnProperty(s)&&c[s]!==u[s]&&(t||(t={}),t[s]=u[s])}else t||(a||(a=[]),a.push(v,t)),t=u;else v==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,c=c?c.__html:void 0,u!=null&&c!==u&&(a=a||[]).push(v,u)):v==="children"?typeof u!="string"&&typeof u!="number"||(a=a||[]).push(v,""+u):v!=="suppressContentEditableWarning"&&v!=="suppressHydrationWarning"&&(y.hasOwnProperty(v)?(u!=null&&v==="onScroll"&&un("scroll",n),a||c===u||(a=[])):(a=a||[]).push(v,u))}t&&(a=a||[]).push("style",t);var v=a;(e.updateQueue=v)&&(e.flags|=4)}},bp=function(n,e,t,r){t!==r&&(e.flags|=4)};function kr(n,e){if(!hn)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:r.sibling=null}}function Dn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,r=0;if(e)for(var i=n.child;i!==null;)t|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=n,i=i.sibling;else for(i=n.child;i!==null;)t|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=n,i=i.sibling;return n.subtreeFlags|=r,n.childLanes=t,e}function nu(n,e,t){var r=e.pendingProps;switch(Yi(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Dn(e),null;case 1:return Hn(e.type)&&io(),Dn(e),null;case 3:return r=e.stateNode,Mt(),mn(Bn),mn(Rn),Zi(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(n===null||n.child===null)&&(co(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,de!==null&&(za(de),de=null))),ya(n,e),Dn(e),null;case 5:Xi(e);var i=st(xr.current);if(t=e.type,n!==null&&e.stateNode!=null)yp(n,e,t,r,i),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!r){if(e.stateNode===null)throw Error(p(166));return Dn(e),null}if(n=st(ve.current),co(e)){r=e.stateNode,t=e.type;var a=e.memoizedProps;switch(r[be]=e,r[ur]=a,n=(e.mode&1)!==0,t){case"dialog":un("cancel",r),un("close",r);break;case"iframe":case"object":case"embed":un("load",r);break;case"video":case"audio":for(i=0;i<pr.length;i++)un(pr[i],r);break;case"source":un("error",r);break;case"img":case"image":case"link":un("error",r),un("load",r);break;case"details":un("toggle",r);break;case"input":Za(r,a),un("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!a.multiple},un("invalid",r);break;case"textarea":ts(r,a),un("invalid",r)}Jo(t,a),i=null;for(var s in a)if(a.hasOwnProperty(s)){var c=a[s];s==="children"?typeof c=="string"?r.textContent!==c&&(a.suppressHydrationWarning!==!0&&to(r.textContent,c,n),i=["children",c]):typeof c=="number"&&r.textContent!==""+c&&(a.suppressHydrationWarning!==!0&&to(r.textContent,c,n),i=["children",""+c]):y.hasOwnProperty(s)&&c!=null&&s==="onScroll"&&un("scroll",r)}switch(t){case"input":Or(r),es(r,a,!0);break;case"textarea":Or(r),os(r);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(r.onclick=ro)}r=i,e.updateQueue=r,r!==null&&(e.flags|=4)}else{s=i.nodeType===9?i:i.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=is(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=s.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof r.is=="string"?n=s.createElement(t,{is:r.is}):(n=s.createElement(t),t==="select"&&(s=n,r.multiple?s.multiple=!0:r.size&&(s.size=r.size))):n=s.createElementNS(n,t),n[be]=e,n[ur]=r,xp(n,e,!1,!1),e.stateNode=n;n:{switch(s=Zo(t,r),t){case"dialog":un("cancel",n),un("close",n),i=r;break;case"iframe":case"object":case"embed":un("load",n),i=r;break;case"video":case"audio":for(i=0;i<pr.length;i++)un(pr[i],n);i=r;break;case"source":un("error",n),i=r;break;case"img":case"image":case"link":un("error",n),un("load",n),i=r;break;case"details":un("toggle",n),i=r;break;case"input":Za(n,r),i=Wo(n,r),un("invalid",n);break;case"option":i=r;break;case"select":n._wrapperState={wasMultiple:!!r.multiple},i=I({},r,{value:void 0}),un("invalid",n);break;case"textarea":ts(n,r),i=Ko(n,r),un("invalid",n);break;default:i=r}Jo(t,i),c=i;for(a in c)if(c.hasOwnProperty(a)){var u=c[a];a==="style"?ls(n,u):a==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&as(n,u)):a==="children"?typeof u=="string"?(t!=="textarea"||u!=="")&&Gt(n,u):typeof u=="number"&&Gt(n,""+u):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(y.hasOwnProperty(a)?u!=null&&a==="onScroll"&&un("scroll",n):u!=null&&rn(n,a,u,s))}switch(t){case"input":Or(n),es(n,r,!1);break;case"textarea":Or(n),os(n);break;case"option":r.value!=null&&n.setAttribute("value",""+on(r.value));break;case"select":n.multiple=!!r.multiple,a=r.value,a!=null?gt(n,!!r.multiple,a,!1):r.defaultValue!=null&&gt(n,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(n.onclick=ro)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break n;case"img":r=!0;break n;default:r=!1}}r&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Dn(e),null;case 6:if(n&&e.stateNode!=null)bp(n,e,n.memoizedProps,r);else{if(typeof r!="string"&&e.stateNode===null)throw Error(p(166));if(t=st(xr.current),st(ve.current),co(e)){if(r=e.stateNode,t=e.memoizedProps,r[be]=e,(a=r.nodeValue!==t)&&(n=Xn,n!==null))switch(n.tag){case 3:to(r.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&to(r.nodeValue,t,(n.mode&1)!==0)}a&&(e.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[be]=e,e.stateNode=r}return Dn(e),null;case 13:if(mn(gn),r=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(hn&&Jn!==null&&(e.mode&1)!==0&&(e.flags&128)===0)kl(),Tt(),e.flags|=98560,a=!1;else if(a=co(e),r!==null&&r.dehydrated!==null){if(n===null){if(!a)throw Error(p(318));if(a=e.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(p(317));a[be]=e}else Tt(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Dn(e),a=!1}else de!==null&&(za(de),de=null),a=!0;if(!a)return e.flags&65536?e:null}return(e.flags&128)!==0?(e.lanes=t,e):(r=r!==null,r!==(n!==null&&n.memoizedState!==null)&&r&&(e.child.flags|=8192,(e.mode&1)!==0&&(n===null||(gn.current&1)!==0?Nn===0&&(Nn=3):Ra())),e.updateQueue!==null&&(e.flags|=4),Dn(e),null);case 4:return Mt(),ya(n,e),n===null&&cr(e.stateNode.containerInfo),Dn(e),null;case 10:return qi(e.type._context),Dn(e),null;case 17:return Hn(e.type)&&io(),Dn(e),null;case 19:if(mn(gn),a=e.memoizedState,a===null)return Dn(e),null;if(r=(e.flags&128)!==0,s=a.rendering,s===null)if(r)kr(a,!1);else{if(Nn!==0||n!==null&&(n.flags&128)!==0)for(n=e.child;n!==null;){if(s=xo(n),s!==null){for(e.flags|=128,kr(a,!1),r=s.updateQueue,r!==null&&(e.updateQueue=r,e.flags|=4),e.subtreeFlags=0,r=t,t=e.child;t!==null;)a=t,n=r,a.flags&=14680066,s=a.alternate,s===null?(a.childLanes=0,a.lanes=n,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=s.childLanes,a.lanes=s.lanes,a.child=s.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=s.memoizedProps,a.memoizedState=s.memoizedState,a.updateQueue=s.updateQueue,a.type=s.type,n=s.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return dn(gn,gn.current&1|2),e.child}n=n.sibling}a.tail!==null&&vn()>Ft&&(e.flags|=128,r=!0,kr(a,!1),e.lanes=4194304)}else{if(!r)if(n=xo(s),n!==null){if(e.flags|=128,r=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),kr(a,!0),a.tail===null&&a.tailMode==="hidden"&&!s.alternate&&!hn)return Dn(e),null}else 2*vn()-a.renderingStartTime>Ft&&t!==1073741824&&(e.flags|=128,r=!0,kr(a,!1),e.lanes=4194304);a.isBackwards?(s.sibling=e.child,e.child=s):(t=a.last,t!==null?t.sibling=s:e.child=s,a.last=s)}return a.tail!==null?(e=a.tail,a.rendering=e,a.tail=e.sibling,a.renderingStartTime=vn(),e.sibling=null,t=gn.current,dn(gn,r?t&1|2:t&1),e):(Dn(e),null);case 22:case 23:return Ta(),r=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==r&&(e.flags|=8192),r&&(e.mode&1)!==0?(Zn&1073741824)!==0&&(Dn(e),e.subtreeFlags&6&&(e.flags|=8192)):Dn(e),null;case 24:return null;case 25:return null}throw Error(p(156,e.tag))}function eu(n,e){switch(Yi(e),e.tag){case 1:return Hn(e.type)&&io(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Mt(),mn(Bn),mn(Rn),Zi(),n=e.flags,(n&65536)!==0&&(n&128)===0?(e.flags=n&-65537|128,e):null;case 5:return Xi(e),null;case 13:if(mn(gn),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(p(340));Tt()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return mn(gn),null;case 4:return Mt(),null;case 10:return qi(e.type._context),null;case 22:case 23:return Ta(),null;case 24:return null;default:return null}}var So=!1,Mn=!1,tu=typeof WeakSet=="function"?WeakSet:Set,M=null;function Lt(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){bn(n,e,r)}else t.current=null}function ba(n,e,t){try{t()}catch(r){bn(n,e,r)}}var vp=!1;function ru(n,e){if(Ti=Vr,n=Js(),ji(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else n:{t=(t=n.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var i=r.anchorOffset,a=r.focusNode;r=r.focusOffset;try{t.nodeType,a.nodeType}catch{t=null;break n}var s=0,c=-1,u=-1,v=0,N=0,C=n,j=null;e:for(;;){for(var D;C!==t||i!==0&&C.nodeType!==3||(c=s+i),C!==a||r!==0&&C.nodeType!==3||(u=s+r),C.nodeType===3&&(s+=C.nodeValue.length),(D=C.firstChild)!==null;)j=C,C=D;for(;;){if(C===n)break e;if(j===t&&++v===i&&(c=s),j===a&&++N===r&&(u=s),(D=C.nextSibling)!==null)break;C=j,j=C.parentNode}C=D}t=c===-1||u===-1?null:{start:c,end:u}}else t=null}t=t||{start:0,end:0}}else t=null;for(Ri={focusedElem:n,selectionRange:t},Vr=!1,M=e;M!==null;)if(e=M,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,M=n;else for(;M!==null;){e=M;try{var _=e.alternate;if((e.flags&1024)!==0)switch(e.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var Y=_.memoizedProps,wn=_.memoizedState,g=e.stateNode,m=g.getSnapshotBeforeUpdate(e.elementType===e.type?Y:ue(e.type,Y),wn);g.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(p(163))}}catch(A){bn(e,e.return,A)}if(n=e.sibling,n!==null){n.return=e.return,M=n;break}M=e.return}return _=vp,vp=!1,_}function jr(n,e,t){var r=e.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&n)===n){var a=i.destroy;i.destroy=void 0,a!==void 0&&ba(e,t,a)}i=i.next}while(i!==r)}}function Co(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var r=t.create;t.destroy=r()}t=t.next}while(t!==e)}}function va(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function wp(n){var e=n.alternate;e!==null&&(n.alternate=null,wp(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[be],delete e[ur],delete e[Ii],delete e[Fd],delete e[Yd])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function kp(n){return n.tag===5||n.tag===3||n.tag===4}function jp(n){n:for(;;){for(;n.sibling===null;){if(n.return===null||kp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue n;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function wa(n,e,t){var r=n.tag;if(r===5||r===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=ro));else if(r!==4&&(n=n.child,n!==null))for(wa(n,e,t),n=n.sibling;n!==null;)wa(n,e,t),n=n.sibling}function ka(n,e,t){var r=n.tag;if(r===5||r===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(r!==4&&(n=n.child,n!==null))for(ka(n,e,t),n=n.sibling;n!==null;)ka(n,e,t),n=n.sibling}var Pn=null,me=!1;function Ve(n,e,t){for(t=t.child;t!==null;)Ep(n,e,t),t=t.sibling}function Ep(n,e,t){if(ye&&typeof ye.onCommitFiberUnmount=="function")try{ye.onCommitFiberUnmount(Fr,t)}catch{}switch(t.tag){case 5:Mn||Lt(t,e);case 6:var r=Pn,i=me;Pn=null,Ve(n,e,t),Pn=r,me=i,Pn!==null&&(me?(n=Pn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):Pn.removeChild(t.stateNode));break;case 18:Pn!==null&&(me?(n=Pn,t=t.stateNode,n.nodeType===8?Mi(n.parentNode,t):n.nodeType===1&&Mi(n,t),er(n)):Mi(Pn,t.stateNode));break;case 4:r=Pn,i=me,Pn=t.stateNode.containerInfo,me=!0,Ve(n,e,t),Pn=r,me=i;break;case 0:case 11:case 14:case 15:if(!Mn&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var a=i,s=a.destroy;a=a.tag,s!==void 0&&((a&2)!==0||(a&4)!==0)&&ba(t,e,s),i=i.next}while(i!==r)}Ve(n,e,t);break;case 1:if(!Mn&&(Lt(t,e),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(c){bn(t,e,c)}Ve(n,e,t);break;case 21:Ve(n,e,t);break;case 22:t.mode&1?(Mn=(r=Mn)||t.memoizedState!==null,Ve(n,e,t),Mn=r):Ve(n,e,t);break;default:Ve(n,e,t)}}function Np(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new tu),e.forEach(function(r){var i=uu.bind(null,n,r);t.has(r)||(t.add(r),r.then(i,i))})}}function fe(n,e){var t=e.deletions;if(t!==null)for(var r=0;r<t.length;r++){var i=t[r];try{var a=n,s=e,c=s;n:for(;c!==null;){switch(c.tag){case 5:Pn=c.stateNode,me=!1;break n;case 3:Pn=c.stateNode.containerInfo,me=!0;break n;case 4:Pn=c.stateNode.containerInfo,me=!0;break n}c=c.return}if(Pn===null)throw Error(p(160));Ep(a,s,i),Pn=null,me=!1;var u=i.alternate;u!==null&&(u.return=null),i.return=null}catch(v){bn(i,e,v)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Sp(e,n),e=e.sibling}function Sp(n,e){var t=n.alternate,r=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(fe(e,n),ke(n),r&4){try{jr(3,n,n.return),Co(3,n)}catch(Y){bn(n,n.return,Y)}try{jr(5,n,n.return)}catch(Y){bn(n,n.return,Y)}}break;case 1:fe(e,n),ke(n),r&512&&t!==null&&Lt(t,t.return);break;case 5:if(fe(e,n),ke(n),r&512&&t!==null&&Lt(t,t.return),n.flags&32){var i=n.stateNode;try{Gt(i,"")}catch(Y){bn(n,n.return,Y)}}if(r&4&&(i=n.stateNode,i!=null)){var a=n.memoizedProps,s=t!==null?t.memoizedProps:a,c=n.type,u=n.updateQueue;if(n.updateQueue=null,u!==null)try{c==="input"&&a.type==="radio"&&a.name!=null&&ns(i,a),Zo(c,s);var v=Zo(c,a);for(s=0;s<u.length;s+=2){var N=u[s],C=u[s+1];N==="style"?ls(i,C):N==="dangerouslySetInnerHTML"?as(i,C):N==="children"?Gt(i,C):rn(i,N,C,v)}switch(c){case"input":$o(i,a);break;case"textarea":rs(i,a);break;case"select":var j=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!a.multiple;var D=a.value;D!=null?gt(i,!!a.multiple,D,!1):j!==!!a.multiple&&(a.defaultValue!=null?gt(i,!!a.multiple,a.defaultValue,!0):gt(i,!!a.multiple,a.multiple?[]:"",!1))}i[ur]=a}catch(Y){bn(n,n.return,Y)}}break;case 6:if(fe(e,n),ke(n),r&4){if(n.stateNode===null)throw Error(p(162));i=n.stateNode,a=n.memoizedProps;try{i.nodeValue=a}catch(Y){bn(n,n.return,Y)}}break;case 3:if(fe(e,n),ke(n),r&4&&t!==null&&t.memoizedState.isDehydrated)try{er(e.containerInfo)}catch(Y){bn(n,n.return,Y)}break;case 4:fe(e,n),ke(n);break;case 13:fe(e,n),ke(n),i=n.child,i.flags&8192&&(a=i.memoizedState!==null,i.stateNode.isHidden=a,!a||i.alternate!==null&&i.alternate.memoizedState!==null||(Na=vn())),r&4&&Np(n);break;case 22:if(N=t!==null&&t.memoizedState!==null,n.mode&1?(Mn=(v=Mn)||N,fe(e,n),Mn=v):fe(e,n),ke(n),r&8192){if(v=n.memoizedState!==null,(n.stateNode.isHidden=v)&&!N&&(n.mode&1)!==0)for(M=n,N=n.child;N!==null;){for(C=M=N;M!==null;){switch(j=M,D=j.child,j.tag){case 0:case 11:case 14:case 15:jr(4,j,j.return);break;case 1:Lt(j,j.return);var _=j.stateNode;if(typeof _.componentWillUnmount=="function"){r=j,t=j.return;try{e=r,_.props=e.memoizedProps,_.state=e.memoizedState,_.componentWillUnmount()}catch(Y){bn(r,t,Y)}}break;case 5:Lt(j,j.return);break;case 22:if(j.memoizedState!==null){zp(C);continue}}D!==null?(D.return=j,M=D):zp(C)}N=N.sibling}n:for(N=null,C=n;;){if(C.tag===5){if(N===null){N=C;try{i=C.stateNode,v?(a=i.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(c=C.stateNode,u=C.memoizedProps.style,s=u!=null&&u.hasOwnProperty("display")?u.display:null,c.style.display=ss("display",s))}catch(Y){bn(n,n.return,Y)}}}else if(C.tag===6){if(N===null)try{C.stateNode.nodeValue=v?"":C.memoizedProps}catch(Y){bn(n,n.return,Y)}}else if((C.tag!==22&&C.tag!==23||C.memoizedState===null||C===n)&&C.child!==null){C.child.return=C,C=C.child;continue}if(C===n)break n;for(;C.sibling===null;){if(C.return===null||C.return===n)break n;N===C&&(N=null),C=C.return}N===C&&(N=null),C.sibling.return=C.return,C=C.sibling}}break;case 19:fe(e,n),ke(n),r&4&&Np(n);break;case 21:break;default:fe(e,n),ke(n)}}function ke(n){var e=n.flags;if(e&2){try{n:{for(var t=n.return;t!==null;){if(kp(t)){var r=t;break n}t=t.return}throw Error(p(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(Gt(i,""),r.flags&=-33);var a=jp(n);ka(n,a,i);break;case 3:case 4:var s=r.stateNode.containerInfo,c=jp(n);wa(n,c,s);break;default:throw Error(p(161))}}catch(u){bn(n,n.return,u)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function ou(n,e,t){M=n,Cp(n)}function Cp(n,e,t){for(var r=(n.mode&1)!==0;M!==null;){var i=M,a=i.child;if(i.tag===22&&r){var s=i.memoizedState!==null||So;if(!s){var c=i.alternate,u=c!==null&&c.memoizedState!==null||Mn;c=So;var v=Mn;if(So=s,(Mn=u)&&!v)for(M=i;M!==null;)s=M,u=s.child,s.tag===22&&s.memoizedState!==null?Pp(i):u!==null?(u.return=s,M=u):Pp(i);for(;a!==null;)M=a,Cp(a),a=a.sibling;M=i,So=c,Mn=v}Ap(n)}else(i.subtreeFlags&8772)!==0&&a!==null?(a.return=i,M=a):Ap(n)}}function Ap(n){for(;M!==null;){var e=M;if((e.flags&8772)!==0){var t=e.alternate;try{if((e.flags&8772)!==0)switch(e.tag){case 0:case 11:case 15:Mn||Co(5,e);break;case 1:var r=e.stateNode;if(e.flags&4&&!Mn)if(t===null)r.componentDidMount();else{var i=e.elementType===e.type?t.memoizedProps:ue(e.type,t.memoizedProps);r.componentDidUpdate(i,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var a=e.updateQueue;a!==null&&zl(e,a,r);break;case 3:var s=e.updateQueue;if(s!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}zl(e,s,t)}break;case 5:var c=e.stateNode;if(t===null&&e.flags&4){t=c;var u=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&t.focus();break;case"img":u.src&&(t.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var v=e.alternate;if(v!==null){var N=v.memoizedState;if(N!==null){var C=N.dehydrated;C!==null&&er(C)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(p(163))}Mn||e.flags&512&&va(e)}catch(j){bn(e,e.return,j)}}if(e===n){M=null;break}if(t=e.sibling,t!==null){t.return=e.return,M=t;break}M=e.return}}function zp(n){for(;M!==null;){var e=M;if(e===n){M=null;break}var t=e.sibling;if(t!==null){t.return=e.return,M=t;break}M=e.return}}function Pp(n){for(;M!==null;){var e=M;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Co(4,e)}catch(u){bn(e,t,u)}break;case 1:var r=e.stateNode;if(typeof r.componentDidMount=="function"){var i=e.return;try{r.componentDidMount()}catch(u){bn(e,i,u)}}var a=e.return;try{va(e)}catch(u){bn(e,a,u)}break;case 5:var s=e.return;try{va(e)}catch(u){bn(e,s,u)}}}catch(u){bn(e,e.return,u)}if(e===n){M=null;break}var c=e.sibling;if(c!==null){c.return=e.return,M=c;break}M=e.return}}var iu=Math.ceil,Ao=pn.ReactCurrentDispatcher,ja=pn.ReactCurrentOwner,ae=pn.ReactCurrentBatchConfig,J=0,An=null,kn=null,Tn=0,Zn=0,_t=Ye(0),Nn=0,Er=null,pt=0,zo=0,Ea=0,Nr=null,Vn=null,Na=0,Ft=1/0,Te=null,Po=!1,Sa=null,qe=null,To=!1,We=null,Ro=0,Sr=0,Ca=null,Oo=-1,Do=0;function _n(){return(J&6)!==0?vn():Oo!==-1?Oo:Oo=vn()}function $e(n){return(n.mode&1)===0?1:(J&2)!==0&&Tn!==0?Tn&-Tn:Bd.transition!==null?(Do===0&&(Do=js()),Do):(n=an,n!==0||(n=window.event,n=n===void 0?16:Rs(n.type)),n)}function he(n,e,t,r){if(50<Sr)throw Sr=0,Ca=null,Error(p(185));Kt(n,t,r),((J&2)===0||n!==An)&&(n===An&&((J&2)===0&&(zo|=t),Nn===4&&Qe(n,Tn)),qn(n,r),t===1&&J===0&&(e.mode&1)===0&&(Ft=vn()+500,so&&Be()))}function qn(n,e){var t=n.callbackNode;Bc(n,e);var r=Br(n,n===An?Tn:0);if(r===0)t!==null&&vs(t),n.callbackNode=null,n.callbackPriority=0;else if(e=r&-r,n.callbackPriority!==e){if(t!=null&&vs(t),e===1)n.tag===0?Ud(Rp.bind(null,n)):xl(Rp.bind(null,n)),Ld(function(){(J&6)===0&&Be()}),t=null;else{switch(Es(r)){case 1:t=ai;break;case 4:t=ws;break;case 16:t=_r;break;case 536870912:t=ks;break;default:t=_r}t=Yp(t,Tp.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function Tp(n,e){if(Oo=-1,Do=0,(J&6)!==0)throw Error(p(327));var t=n.callbackNode;if(Yt()&&n.callbackNode!==t)return null;var r=Br(n,n===An?Tn:0);if(r===0)return null;if((r&30)!==0||(r&n.expiredLanes)!==0||e)e=Mo(n,r);else{e=r;var i=J;J|=2;var a=Dp();(An!==n||Tn!==e)&&(Te=null,Ft=vn()+500,dt(n,e));do try{lu();break}catch(c){Op(n,c)}while(!0);Vi(),Ao.current=a,J=i,kn!==null?e=0:(An=null,Tn=0,e=Nn)}if(e!==0){if(e===2&&(i=si(n),i!==0&&(r=i,e=Aa(n,i))),e===1)throw t=Er,dt(n,0),Qe(n,r),qn(n,vn()),t;if(e===6)Qe(n,r);else{if(i=n.current.alternate,(r&30)===0&&!au(i)&&(e=Mo(n,r),e===2&&(a=si(n),a!==0&&(r=a,e=Aa(n,a))),e===1))throw t=Er,dt(n,0),Qe(n,r),qn(n,vn()),t;switch(n.finishedWork=i,n.finishedLanes=r,e){case 0:case 1:throw Error(p(345));case 2:ut(n,Vn,Te);break;case 3:if(Qe(n,r),(r&130023424)===r&&(e=Na+500-vn(),10<e)){if(Br(n,0)!==0)break;if(i=n.suspendedLanes,(i&r)!==r){_n(),n.pingedLanes|=n.suspendedLanes&i;break}n.timeoutHandle=Di(ut.bind(null,n,Vn,Te),e);break}ut(n,Vn,Te);break;case 4:if(Qe(n,r),(r&4194240)===r)break;for(e=n.eventTimes,i=-1;0<r;){var s=31-pe(r);a=1<<s,s=e[s],s>i&&(i=s),r&=~a}if(r=i,r=vn()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*iu(r/1960))-r,10<r){n.timeoutHandle=Di(ut.bind(null,n,Vn,Te),r);break}ut(n,Vn,Te);break;case 5:ut(n,Vn,Te);break;default:throw Error(p(329))}}}return qn(n,vn()),n.callbackNode===t?Tp.bind(null,n):null}function Aa(n,e){var t=Nr;return n.current.memoizedState.isDehydrated&&(dt(n,e).flags|=256),n=Mo(n,e),n!==2&&(e=Vn,Vn=t,e!==null&&za(e)),n}function za(n){Vn===null?Vn=n:Vn.push.apply(Vn,n)}function au(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var i=t[r],a=i.getSnapshot;i=i.value;try{if(!ce(a(),i))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Qe(n,e){for(e&=~Ea,e&=~zo,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-pe(e),r=1<<t;n[t]=-1,e&=~r}}function Rp(n){if((J&6)!==0)throw Error(p(327));Yt();var e=Br(n,0);if((e&1)===0)return qn(n,vn()),null;var t=Mo(n,e);if(n.tag!==0&&t===2){var r=si(n);r!==0&&(e=r,t=Aa(n,r))}if(t===1)throw t=Er,dt(n,0),Qe(n,e),qn(n,vn()),t;if(t===6)throw Error(p(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,ut(n,Vn,Te),qn(n,vn()),null}function Pa(n,e){var t=J;J|=1;try{return n(e)}finally{J=t,J===0&&(Ft=vn()+500,so&&Be())}}function ct(n){We!==null&&We.tag===0&&(J&6)===0&&Yt();var e=J;J|=1;var t=ae.transition,r=an;try{if(ae.transition=null,an=1,n)return n()}finally{an=r,ae.transition=t,J=e,(J&6)===0&&Be()}}function Ta(){Zn=_t.current,mn(_t)}function dt(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,Id(t)),kn!==null)for(t=kn.return;t!==null;){var r=t;switch(Yi(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&io();break;case 3:Mt(),mn(Bn),mn(Rn),Zi();break;case 5:Xi(r);break;case 4:Mt();break;case 13:mn(gn);break;case 19:mn(gn);break;case 10:qi(r.type._context);break;case 22:case 23:Ta()}t=t.return}if(An=n,kn=n=Ke(n.current,null),Tn=Zn=e,Nn=0,Er=null,Ea=zo=pt=0,Vn=Nr=null,at!==null){for(e=0;e<at.length;e++)if(t=at[e],r=t.interleaved,r!==null){t.interleaved=null;var i=r.next,a=t.pending;if(a!==null){var s=a.next;a.next=i,r.next=s}t.pending=r}at=null}return n}function Op(n,e){do{var t=kn;try{if(Vi(),yo.current=ko,bo){for(var r=xn.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}bo=!1}if(lt=0,Cn=En=xn=null,yr=!1,br=0,ja.current=null,t===null||t.return===null){Nn=1,Er=e,kn=null;break}n:{var a=n,s=t.return,c=t,u=e;if(e=Tn,c.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var v=u,N=c,C=N.tag;if((N.mode&1)===0&&(C===0||C===11||C===15)){var j=N.alternate;j?(N.updateQueue=j.updateQueue,N.memoizedState=j.memoizedState,N.lanes=j.lanes):(N.updateQueue=null,N.memoizedState=null)}var D=op(s);if(D!==null){D.flags&=-257,ip(D,s,c,a,e),D.mode&1&&rp(a,v,e),e=D,u=v;var _=e.updateQueue;if(_===null){var Y=new Set;Y.add(u),e.updateQueue=Y}else _.add(u);break n}else{if((e&1)===0){rp(a,v,e),Ra();break n}u=Error(p(426))}}else if(hn&&c.mode&1){var wn=op(s);if(wn!==null){(wn.flags&65536)===0&&(wn.flags|=256),ip(wn,s,c,a,e),Hi(It(u,c));break n}}a=u=It(u,c),Nn!==4&&(Nn=2),Nr===null?Nr=[a]:Nr.push(a),a=s;do{switch(a.tag){case 3:a.flags|=65536,e&=-e,a.lanes|=e;var g=ep(a,u,e);Al(a,g);break n;case 1:c=u;var m=a.type,x=a.stateNode;if((a.flags&128)===0&&(typeof m.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(qe===null||!qe.has(x)))){a.flags|=65536,e&=-e,a.lanes|=e;var A=tp(a,c,e);Al(a,A);break n}}a=a.return}while(a!==null)}Ip(t)}catch(U){e=U,kn===t&&t!==null&&(kn=t=t.return);continue}break}while(!0)}function Dp(){var n=Ao.current;return Ao.current=ko,n===null?ko:n}function Ra(){(Nn===0||Nn===3||Nn===2)&&(Nn=4),An===null||(pt&268435455)===0&&(zo&268435455)===0||Qe(An,Tn)}function Mo(n,e){var t=J;J|=2;var r=Dp();(An!==n||Tn!==e)&&(Te=null,dt(n,e));do try{su();break}catch(i){Op(n,i)}while(!0);if(Vi(),J=t,Ao.current=r,kn!==null)throw Error(p(261));return An=null,Tn=0,Nn}function su(){for(;kn!==null;)Mp(kn)}function lu(){for(;kn!==null&&!Oc();)Mp(kn)}function Mp(n){var e=Fp(n.alternate,n,Zn);n.memoizedProps=n.pendingProps,e===null?Ip(n):kn=e,ja.current=null}function Ip(n){var e=n;do{var t=e.alternate;if(n=e.return,(e.flags&32768)===0){if(t=nu(t,e,Zn),t!==null){kn=t;return}}else{if(t=eu(t,e),t!==null){t.flags&=32767,kn=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Nn=6,kn=null;return}}if(e=e.sibling,e!==null){kn=e;return}kn=e=n}while(e!==null);Nn===0&&(Nn=5)}function ut(n,e,t){var r=an,i=ae.transition;try{ae.transition=null,an=1,pu(n,e,t,r)}finally{ae.transition=i,an=r}return null}function pu(n,e,t,r){do Yt();while(We!==null);if((J&6)!==0)throw Error(p(327));t=n.finishedWork;var i=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(p(177));n.callbackNode=null,n.callbackPriority=0;var a=t.lanes|t.childLanes;if(Hc(n,a),n===An&&(kn=An=null,Tn=0),(t.subtreeFlags&2064)===0&&(t.flags&2064)===0||To||(To=!0,Yp(_r,function(){return Yt(),null})),a=(t.flags&15990)!==0,(t.subtreeFlags&15990)!==0||a){a=ae.transition,ae.transition=null;var s=an;an=1;var c=J;J|=4,ja.current=null,ru(n,t),Sp(t,n),zd(Ri),Vr=!!Ti,Ri=Ti=null,n.current=t,ou(t),Dc(),J=c,an=s,ae.transition=a}else n.current=t;if(To&&(To=!1,We=n,Ro=i),a=n.pendingLanes,a===0&&(qe=null),Lc(t.stateNode),qn(n,vn()),e!==null)for(r=n.onRecoverableError,t=0;t<e.length;t++)i=e[t],r(i.value,{componentStack:i.stack,digest:i.digest});if(Po)throw Po=!1,n=Sa,Sa=null,n;return(Ro&1)!==0&&n.tag!==0&&Yt(),a=n.pendingLanes,(a&1)!==0?n===Ca?Sr++:(Sr=0,Ca=n):Sr=0,Be(),null}function Yt(){if(We!==null){var n=Es(Ro),e=ae.transition,t=an;try{if(ae.transition=null,an=16>n?16:n,We===null)var r=!1;else{if(n=We,We=null,Ro=0,(J&6)!==0)throw Error(p(331));var i=J;for(J|=4,M=n.current;M!==null;){var a=M,s=a.child;if((M.flags&16)!==0){var c=a.deletions;if(c!==null){for(var u=0;u<c.length;u++){var v=c[u];for(M=v;M!==null;){var N=M;switch(N.tag){case 0:case 11:case 15:jr(8,N,a)}var C=N.child;if(C!==null)C.return=N,M=C;else for(;M!==null;){N=M;var j=N.sibling,D=N.return;if(wp(N),N===v){M=null;break}if(j!==null){j.return=D,M=j;break}M=D}}}var _=a.alternate;if(_!==null){var Y=_.child;if(Y!==null){_.child=null;do{var wn=Y.sibling;Y.sibling=null,Y=wn}while(Y!==null)}}M=a}}if((a.subtreeFlags&2064)!==0&&s!==null)s.return=a,M=s;else n:for(;M!==null;){if(a=M,(a.flags&2048)!==0)switch(a.tag){case 0:case 11:case 15:jr(9,a,a.return)}var g=a.sibling;if(g!==null){g.return=a.return,M=g;break n}M=a.return}}var m=n.current;for(M=m;M!==null;){s=M;var x=s.child;if((s.subtreeFlags&2064)!==0&&x!==null)x.return=s,M=x;else n:for(s=m;M!==null;){if(c=M,(c.flags&2048)!==0)try{switch(c.tag){case 0:case 11:case 15:Co(9,c)}}catch(U){bn(c,c.return,U)}if(c===s){M=null;break n}var A=c.sibling;if(A!==null){A.return=c.return,M=A;break n}M=c.return}}if(J=i,Be(),ye&&typeof ye.onPostCommitFiberRoot=="function")try{ye.onPostCommitFiberRoot(Fr,n)}catch{}r=!0}return r}finally{an=t,ae.transition=e}}return!1}function Lp(n,e,t){e=It(t,e),e=ep(n,e,1),n=Ge(n,e,1),e=_n(),n!==null&&(Kt(n,1,e),qn(n,e))}function bn(n,e,t){if(n.tag===3)Lp(n,n,t);else for(;e!==null;){if(e.tag===3){Lp(e,n,t);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(qe===null||!qe.has(r))){n=It(t,n),n=tp(e,n,1),e=Ge(e,n,1),n=_n(),e!==null&&(Kt(e,1,n),qn(e,n));break}}e=e.return}}function cu(n,e,t){var r=n.pingCache;r!==null&&r.delete(e),e=_n(),n.pingedLanes|=n.suspendedLanes&t,An===n&&(Tn&t)===t&&(Nn===4||Nn===3&&(Tn&130023424)===Tn&&500>vn()-Na?dt(n,0):Ea|=t),qn(n,e)}function _p(n,e){e===0&&((n.mode&1)===0?e=1:(e=Ur,Ur<<=1,(Ur&130023424)===0&&(Ur=4194304)));var t=_n();n=Ae(n,e),n!==null&&(Kt(n,e,t),qn(n,t))}function du(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),_p(n,t)}function uu(n,e){var t=0;switch(n.tag){case 13:var r=n.stateNode,i=n.memoizedState;i!==null&&(t=i.retryLane);break;case 19:r=n.stateNode;break;default:throw Error(p(314))}r!==null&&r.delete(e),_p(n,t)}var Fp;Fp=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Bn.current)Gn=!0;else{if((n.lanes&t)===0&&(e.flags&128)===0)return Gn=!1,Zd(n,e,t);Gn=(n.flags&131072)!==0}else Gn=!1,hn&&(e.flags&1048576)!==0&&yl(e,po,e.index);switch(e.lanes=0,e.tag){case 2:var r=e.type;No(n,e),n=e.pendingProps;var i=At(e,Rn.current);Dt(e,t),i=ta(null,e,r,n,i,t);var a=ra();return e.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Hn(r)?(a=!0,ao(e)):a=!1,e.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,Qi(e),i.updater=jo,e.stateNode=i,i._reactInternals=e,pa(e,r,n,t),e=ma(null,e,r,!0,a,t)):(e.tag=0,hn&&a&&Fi(e),Ln(null,e,i,t),e=e.child),e;case 16:r=e.elementType;n:{switch(No(n,e),n=e.pendingProps,i=r._init,r=i(r._payload),e.type=r,i=e.tag=fu(r),n=ue(r,n),i){case 0:e=ua(null,e,r,n,t);break n;case 1:e=dp(null,e,r,n,t);break n;case 11:e=ap(null,e,r,n,t);break n;case 14:e=sp(null,e,r,ue(r.type,n),t);break n}throw Error(p(306,r,""))}return e;case 0:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:ue(r,i),ua(n,e,r,i,t);case 1:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:ue(r,i),dp(n,e,r,i,t);case 3:n:{if(up(e),n===null)throw Error(p(387));r=e.pendingProps,a=e.memoizedState,i=a.element,Cl(n,e),go(e,r,null,t);var s=e.memoizedState;if(r=s.element,a.isDehydrated)if(a={element:r,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},e.updateQueue.baseState=a,e.memoizedState=a,e.flags&256){i=It(Error(p(423)),e),e=mp(n,e,r,t,i);break n}else if(r!==i){i=It(Error(p(424)),e),e=mp(n,e,r,t,i);break n}else for(Jn=Fe(e.stateNode.containerInfo.firstChild),Xn=e,hn=!0,de=null,t=Nl(e,null,r,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Tt(),r===i){e=Pe(n,e,t);break n}Ln(n,e,r,t)}e=e.child}return e;case 5:return Pl(e),n===null&&Bi(e),r=e.type,i=e.pendingProps,a=n!==null?n.memoizedProps:null,s=i.children,Oi(r,i)?s=null:a!==null&&Oi(r,a)&&(e.flags|=32),cp(n,e),Ln(n,e,s,t),e.child;case 6:return n===null&&Bi(e),null;case 13:return fp(n,e,t);case 4:return Ki(e,e.stateNode.containerInfo),r=e.pendingProps,n===null?e.child=Rt(e,null,r,t):Ln(n,e,r,t),e.child;case 11:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:ue(r,i),ap(n,e,r,i,t);case 7:return Ln(n,e,e.pendingProps,t),e.child;case 8:return Ln(n,e,e.pendingProps.children,t),e.child;case 12:return Ln(n,e,e.pendingProps.children,t),e.child;case 10:n:{if(r=e.type._context,i=e.pendingProps,a=e.memoizedProps,s=i.value,dn(mo,r._currentValue),r._currentValue=s,a!==null)if(ce(a.value,s)){if(a.children===i.children&&!Bn.current){e=Pe(n,e,t);break n}}else for(a=e.child,a!==null&&(a.return=e);a!==null;){var c=a.dependencies;if(c!==null){s=a.child;for(var u=c.firstContext;u!==null;){if(u.context===r){if(a.tag===1){u=ze(-1,t&-t),u.tag=2;var v=a.updateQueue;if(v!==null){v=v.shared;var N=v.pending;N===null?u.next=u:(u.next=N.next,N.next=u),v.pending=u}}a.lanes|=t,u=a.alternate,u!==null&&(u.lanes|=t),Wi(a.return,t,e),c.lanes|=t;break}u=u.next}}else if(a.tag===10)s=a.type===e.type?null:a.child;else if(a.tag===18){if(s=a.return,s===null)throw Error(p(341));s.lanes|=t,c=s.alternate,c!==null&&(c.lanes|=t),Wi(s,t,e),s=a.sibling}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}Ln(n,e,i.children,t),e=e.child}return e;case 9:return i=e.type,r=e.pendingProps.children,Dt(e,t),i=oe(i),r=r(i),e.flags|=1,Ln(n,e,r,t),e.child;case 14:return r=e.type,i=ue(r,e.pendingProps),i=ue(r.type,i),sp(n,e,r,i,t);case 15:return lp(n,e,e.type,e.pendingProps,t);case 17:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:ue(r,i),No(n,e),e.tag=1,Hn(r)?(n=!0,ao(e)):n=!1,Dt(e,t),Zl(e,r,i),pa(e,r,i,t),ma(null,e,r,!0,n,t);case 19:return gp(n,e,t);case 22:return pp(n,e,t)}throw Error(p(156,e.tag))};function Yp(n,e){return bs(n,e)}function mu(n,e,t,r){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function se(n,e,t,r){return new mu(n,e,t,r)}function Oa(n){return n=n.prototype,!(!n||!n.isReactComponent)}function fu(n){if(typeof n=="function")return Oa(n)?1:0;if(n!=null){if(n=n.$$typeof,n===ge)return 11;if(n===xe)return 14}return 2}function Ke(n,e){var t=n.alternate;return t===null?(t=se(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Io(n,e,t,r,i,a){var s=2;if(r=n,typeof n=="function")Oa(n)&&(s=1);else if(typeof n=="string")s=5;else n:switch(n){case Yn:return mt(t.children,i,a,e);case ee:s=8,i|=8;break;case Re:return n=se(12,t,e,i|2),n.elementType=Re,n.lanes=a,n;case $n:return n=se(13,t,e,i),n.elementType=$n,n.lanes=a,n;case le:return n=se(19,t,e,i),n.elementType=le,n.lanes=a,n;case yn:return Lo(t,i,a,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case je:s=10;break n;case nt:s=9;break n;case ge:s=11;break n;case xe:s=14;break n;case Un:s=16,r=null;break n}throw Error(p(130,n==null?n:typeof n,""))}return e=se(s,t,e,i),e.elementType=n,e.type=r,e.lanes=a,e}function mt(n,e,t,r){return n=se(7,n,r,e),n.lanes=t,n}function Lo(n,e,t,r){return n=se(22,n,r,e),n.elementType=yn,n.lanes=t,n.stateNode={isHidden:!1},n}function Da(n,e,t){return n=se(6,n,null,e),n.lanes=t,n}function Ma(n,e,t){return e=se(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function hu(n,e,t,r,i){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=li(0),this.expirationTimes=li(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=li(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function Ia(n,e,t,r,i,a,s,c,u){return n=new hu(n,e,t,c,u),e===1?(e=1,a===!0&&(e|=8)):e=0,a=se(3,null,null,e),n.current=a,a.stateNode=n,a.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Qi(a),n}function gu(n,e,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:In,key:r==null?null:""+r,children:n,containerInfo:e,implementation:t}}function Up(n){if(!n)return Ue;n=n._reactInternals;n:{if(et(n)!==n||n.tag!==1)throw Error(p(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break n;case 1:if(Hn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break n}}e=e.return}while(e!==null);throw Error(p(171))}if(n.tag===1){var t=n.type;if(Hn(t))return hl(n,t,e)}return e}function Bp(n,e,t,r,i,a,s,c,u){return n=Ia(t,r,!0,n,i,a,s,c,u),n.context=Up(null),t=n.current,r=_n(),i=$e(t),a=ze(r,i),a.callback=e??null,Ge(t,a,i),n.current.lanes=i,Kt(n,i,r),qn(n,r),n}function _o(n,e,t,r){var i=e.current,a=_n(),s=$e(i);return t=Up(t),e.context===null?e.context=t:e.pendingContext=t,e=ze(a,s),e.payload={element:n},r=r===void 0?null:r,r!==null&&(e.callback=r),n=Ge(i,e,s),n!==null&&(he(n,i,s,a),ho(n,i,s)),s}function Fo(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Hp(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function La(n,e){Hp(n,e),(n=n.alternate)&&Hp(n,e)}function xu(){return null}var Gp=typeof reportError=="function"?reportError:function(n){console.error(n)};function _a(n){this._internalRoot=n}Yo.prototype.render=_a.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(p(409));_o(n,e,null,null)},Yo.prototype.unmount=_a.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;ct(function(){_o(null,n,null,null)}),e[Ee]=null}};function Yo(n){this._internalRoot=n}Yo.prototype.unstable_scheduleHydration=function(n){if(n){var e=Cs();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Ie.length&&e!==0&&e<Ie[t].priority;t++);Ie.splice(t,0,n),t===0&&Ps(n)}};function Fa(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Uo(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Vp(){}function yu(n,e,t,r,i){if(i){if(typeof r=="function"){var a=r;r=function(){var v=Fo(s);a.call(v)}}var s=Bp(e,r,n,0,null,!1,!1,"",Vp);return n._reactRootContainer=s,n[Ee]=s.current,cr(n.nodeType===8?n.parentNode:n),ct(),s}for(;i=n.lastChild;)n.removeChild(i);if(typeof r=="function"){var c=r;r=function(){var v=Fo(u);c.call(v)}}var u=Ia(n,0,!1,null,null,!1,!1,"",Vp);return n._reactRootContainer=u,n[Ee]=u.current,cr(n.nodeType===8?n.parentNode:n),ct(function(){_o(e,u,t,r)}),u}function Bo(n,e,t,r,i){var a=t._reactRootContainer;if(a){var s=a;if(typeof i=="function"){var c=i;i=function(){var u=Fo(s);c.call(u)}}_o(e,s,n,i)}else s=yu(t,e,n,i,r);return Fo(s)}Ns=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Qt(e.pendingLanes);t!==0&&(pi(e,t|1),qn(e,vn()),(J&6)===0&&(Ft=vn()+500,Be()))}break;case 13:ct(function(){var r=Ae(n,1);if(r!==null){var i=_n();he(r,n,1,i)}}),La(n,1)}},ci=function(n){if(n.tag===13){var e=Ae(n,134217728);if(e!==null){var t=_n();he(e,n,134217728,t)}La(n,134217728)}},Ss=function(n){if(n.tag===13){var e=$e(n),t=Ae(n,e);if(t!==null){var r=_n();he(t,n,e,r)}La(n,e)}},Cs=function(){return an},As=function(n,e){var t=an;try{return an=n,e()}finally{an=t}},ti=function(n,e,t){switch(e){case"input":if($o(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var r=t[e];if(r!==n&&r.form===n.form){var i=oo(r);if(!i)throw Error(p(90));Ja(r),$o(r,i)}}}break;case"textarea":rs(n,t);break;case"select":e=t.value,e!=null&&gt(n,!!t.multiple,e,!1)}},us=Pa,ms=ct;var bu={usingClientEntryPoint:!1,Events:[mr,St,oo,cs,ds,Pa]},Cr={findFiberByHostInstance:tt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},vu={bundleType:Cr.bundleType,version:Cr.version,rendererPackageName:Cr.rendererPackageName,rendererConfig:Cr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:pn.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=xs(n),n===null?null:n.stateNode},findFiberByHostInstance:Cr.findFiberByHostInstance||xu,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ho=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ho.isDisabled&&Ho.supportsFiber)try{Fr=Ho.inject(vu),ye=Ho}catch{}}return Wn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=bu,Wn.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Fa(e))throw Error(p(200));return gu(n,e,null,t)},Wn.createRoot=function(n,e){if(!Fa(n))throw Error(p(299));var t=!1,r="",i=Gp;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onRecoverableError!==void 0&&(i=e.onRecoverableError)),e=Ia(n,1,!1,null,null,t,!1,r,i),n[Ee]=e.current,cr(n.nodeType===8?n.parentNode:n),new _a(e)},Wn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(p(188)):(n=Object.keys(n).join(","),Error(p(268,n)));return n=xs(e),n=n===null?null:n.stateNode,n},Wn.flushSync=function(n){return ct(n)},Wn.hydrate=function(n,e,t){if(!Uo(e))throw Error(p(200));return Bo(null,n,e,!0,t)},Wn.hydrateRoot=function(n,e,t){if(!Fa(n))throw Error(p(405));var r=t!=null&&t.hydratedSources||null,i=!1,a="",s=Gp;if(t!=null&&(t.unstable_strictMode===!0&&(i=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),e=Bp(e,null,n,1,t??null,i,!1,a,s),n[Ee]=e.current,cr(n),r)for(n=0;n<r.length;n++)t=r[n],i=t._getVersion,i=i(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,i]:e.mutableSourceEagerHydrationData.push(t,i);return new Yo(e)},Wn.render=function(n,e,t){if(!Uo(e))throw Error(p(200));return Bo(null,n,e,!1,t)},Wn.unmountComponentAtNode=function(n){if(!Uo(n))throw Error(p(40));return n._reactRootContainer?(ct(function(){Bo(null,null,n,!1,function(){n._reactRootContainer=null,n[Ee]=null})}),!0):!1},Wn.unstable_batchedUpdates=Pa,Wn.unstable_renderSubtreeIntoContainer=function(n,e,t,r){if(!Uo(t))throw Error(p(200));if(n==null||n._reactInternals===void 0)throw Error(p(38));return Bo(n,e,t,!1,r)},Wn.version="18.3.1-next-f1338f8080-20240426",Wn}var Zp;function uc(){if(Zp)return Ba.exports;Zp=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch(d){console.error(d)}}return l(),Ba.exports=zu(),Ba.exports}var nc;function Pu(){if(nc)return Go;nc=1;var l=uc();return Go.createRoot=l.createRoot,Go.hydrateRoot=l.hydrateRoot,Go}var Tu=Pu(),F=Qa();const Ru=ju(F),Ou=ku({__proto__:null,default:Ru},[F]);uc();/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function zr(){return zr=Object.assign?Object.assign.bind():function(l){for(var d=1;d<arguments.length;d++){var p=arguments[d];for(var f in p)({}).hasOwnProperty.call(p,f)&&(l[f]=p[f])}return l},zr.apply(null,arguments)}var Je;(function(l){l.Pop="POP",l.Push="PUSH",l.Replace="REPLACE"})(Je||(Je={}));const ec="popstate";function Du(l){l===void 0&&(l={});function d(f,y){let{pathname:w,search:k,hash:P}=f.location;return qa("",{pathname:w,search:k,hash:P},y.state&&y.state.usr||null,y.state&&y.state.key||"default")}function p(f,y){return typeof y=="string"?y:Vo(y)}return Iu(d,p,null,l)}function jn(l,d){if(l===!1||l===null||typeof l>"u")throw new Error(d)}function mc(l,d){if(!l){typeof console<"u"&&console.warn(d);try{throw new Error(d)}catch{}}}function Mu(){return Math.random().toString(36).substr(2,8)}function tc(l,d){return{usr:l.state,key:l.key,idx:d}}function qa(l,d,p,f){return p===void 0&&(p=null),zr({pathname:typeof l=="string"?l:l.pathname,search:"",hash:""},typeof d=="string"?Ut(d):d,{state:p,key:d&&d.key||f||Mu()})}function Vo(l){let{pathname:d="/",search:p="",hash:f=""}=l;return p&&p!=="?"&&(d+=p.charAt(0)==="?"?p:"?"+p),f&&f!=="#"&&(d+=f.charAt(0)==="#"?f:"#"+f),d}function Ut(l){let d={};if(l){let p=l.indexOf("#");p>=0&&(d.hash=l.substr(p),l=l.substr(0,p));let f=l.indexOf("?");f>=0&&(d.search=l.substr(f),l=l.substr(0,f)),l&&(d.pathname=l)}return d}function Iu(l,d,p,f){f===void 0&&(f={});let{window:y=document.defaultView,v5Compat:w=!1}=f,k=y.history,P=Je.Pop,S=null,T=L();T==null&&(T=0,k.replaceState(zr({},k.state,{idx:T}),""));function L(){return(k.state||{idx:null}).idx}function z(){P=Je.Pop;let O=L(),sn=O==null?null:O-T;T=O,S&&S({action:P,location:V.location,delta:sn})}function B(O,sn){P=Je.Push;let ln=qa(V.location,O,sn);T=L()+1;let rn=tc(ln,T),pn=V.createHref(ln);try{k.pushState(rn,"",pn)}catch(Sn){if(Sn instanceof DOMException&&Sn.name==="DataCloneError")throw Sn;y.location.assign(pn)}w&&S&&S({action:P,location:V.location,delta:1})}function tn(O,sn){P=Je.Replace;let ln=qa(V.location,O,sn);T=L();let rn=tc(ln,T),pn=V.createHref(ln);k.replaceState(rn,"",pn),w&&S&&S({action:P,location:V.location,delta:0})}function X(O){let sn=y.location.origin!=="null"?y.location.origin:y.location.href,ln=typeof O=="string"?O:Vo(O);return ln=ln.replace(/ $/,"%20"),jn(sn,"No window.location.(origin|href) available to create URL for href: "+ln),new URL(ln,sn)}let V={get action(){return P},get location(){return l(y,k)},listen(O){if(S)throw new Error("A history only accepts one active listener");return y.addEventListener(ec,z),S=O,()=>{y.removeEventListener(ec,z),S=null}},createHref(O){return d(y,O)},createURL:X,encodeLocation(O){let sn=X(O);return{pathname:sn.pathname,search:sn.search,hash:sn.hash}},push:B,replace:tn,go(O){return k.go(O)}};return V}var rc;(function(l){l.data="data",l.deferred="deferred",l.redirect="redirect",l.error="error"})(rc||(rc={}));function Lu(l,d,p){return p===void 0&&(p="/"),_u(l,d,p)}function _u(l,d,p,f){let y=typeof d=="string"?Ut(d):d,w=Ka(y.pathname||"/",p);if(w==null)return null;let k=fc(l);Fu(k);let P=null,S=Xu(w);for(let T=0;P==null&&T<k.length;++T)P=$u(k[T],S);return P}function fc(l,d,p,f){d===void 0&&(d=[]),p===void 0&&(p=[]),f===void 0&&(f="");let y=(w,k,P)=>{let S={relativePath:P===void 0?w.path||"":P,caseSensitive:w.caseSensitive===!0,childrenIndex:k,route:w};S.relativePath.startsWith("/")&&(jn(S.relativePath.startsWith(f),'Absolute route path "'+S.relativePath+'" nested under path '+('"'+f+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),S.relativePath=S.relativePath.slice(f.length));let T=Ze([f,S.relativePath]),L=p.concat(S);w.children&&w.children.length>0&&(jn(w.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+T+'".')),fc(w.children,d,L,T)),!(w.path==null&&!w.index)&&d.push({path:T,score:qu(T,w.index),routesMeta:L})};return l.forEach((w,k)=>{var P;if(w.path===""||!((P=w.path)!=null&&P.includes("?")))y(w,k);else for(let S of hc(w.path))y(w,k,S)}),d}function hc(l){let d=l.split("/");if(d.length===0)return[];let[p,...f]=d,y=p.endsWith("?"),w=p.replace(/\?$/,"");if(f.length===0)return y?[w,""]:[w];let k=hc(f.join("/")),P=[];return P.push(...k.map(S=>S===""?w:[w,S].join("/"))),y&&P.push(...k),P.map(S=>l.startsWith("/")&&S===""?"/":S)}function Fu(l){l.sort((d,p)=>d.score!==p.score?p.score-d.score:Wu(d.routesMeta.map(f=>f.childrenIndex),p.routesMeta.map(f=>f.childrenIndex)))}const Yu=/^:[\w-]+$/,Uu=3,Bu=2,Hu=1,Gu=10,Vu=-2,oc=l=>l==="*";function qu(l,d){let p=l.split("/"),f=p.length;return p.some(oc)&&(f+=Vu),d&&(f+=Bu),p.filter(y=>!oc(y)).reduce((y,w)=>y+(Yu.test(w)?Uu:w===""?Hu:Gu),f)}function Wu(l,d){return l.length===d.length&&l.slice(0,-1).every((f,y)=>f===d[y])?l[l.length-1]-d[d.length-1]:0}function $u(l,d,p){let{routesMeta:f}=l,y={},w="/",k=[];for(let P=0;P<f.length;++P){let S=f[P],T=P===f.length-1,L=w==="/"?d:d.slice(w.length)||"/",z=Qu({path:S.relativePath,caseSensitive:S.caseSensitive,end:T},L),B=S.route;if(!z)return null;Object.assign(y,z.params),k.push({params:y,pathname:Ze([w,z.pathname]),pathnameBase:nm(Ze([w,z.pathnameBase])),route:B}),z.pathnameBase!=="/"&&(w=Ze([w,z.pathnameBase]))}return k}function Qu(l,d){typeof l=="string"&&(l={path:l,caseSensitive:!1,end:!0});let[p,f]=Ku(l.path,l.caseSensitive,l.end),y=d.match(p);if(!y)return null;let w=y[0],k=w.replace(/(.)\/+$/,"$1"),P=y.slice(1);return{params:f.reduce((T,L,z)=>{let{paramName:B,isOptional:tn}=L;if(B==="*"){let V=P[z]||"";k=w.slice(0,w.length-V.length).replace(/(.)\/+$/,"$1")}const X=P[z];return tn&&!X?T[B]=void 0:T[B]=(X||"").replace(/%2F/g,"/"),T},{}),pathname:w,pathnameBase:k,pattern:l}}function Ku(l,d,p){d===void 0&&(d=!1),p===void 0&&(p=!0),mc(l==="*"||!l.endsWith("*")||l.endsWith("/*"),'Route path "'+l+'" will be treated as if it were '+('"'+l.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+l.replace(/\*$/,"/*")+'".'));let f=[],y="^"+l.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(k,P,S)=>(f.push({paramName:P,isOptional:S!=null}),S?"/?([^\\/]+)?":"/([^\\/]+)"));return l.endsWith("*")?(f.push({paramName:"*"}),y+=l==="*"||l==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):p?y+="\\/*$":l!==""&&l!=="/"&&(y+="(?:(?=\\/|$))"),[new RegExp(y,d?void 0:"i"),f]}function Xu(l){try{return l.split("/").map(d=>decodeURIComponent(d).replace(/\//g,"%2F")).join("/")}catch(d){return mc(!1,'The URL path "'+l+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+d+").")),l}}function Ka(l,d){if(d==="/")return l;if(!l.toLowerCase().startsWith(d.toLowerCase()))return null;let p=d.endsWith("/")?d.length-1:d.length,f=l.charAt(p);return f&&f!=="/"?null:l.slice(p)||"/"}function Ju(l,d){d===void 0&&(d="/");let{pathname:p,search:f="",hash:y=""}=typeof l=="string"?Ut(l):l,w;return p?(p=yc(p),p.startsWith("/")?w=ic(p.substring(1),"/"):w=ic(p,d)):w=d,{pathname:w,search:em(f),hash:tm(y)}}function ic(l,d){let p=d.replace(/\/+$/,"").split("/");return l.split("/").forEach(y=>{y===".."?p.length>1&&p.pop():y!=="."&&p.push(y)}),p.length>1?p.join("/"):"/"}function Va(l,d,p,f){return"Cannot include a '"+l+"' character in a manually specified "+("`to."+d+"` field ["+JSON.stringify(f)+"].  Please separate it out to the ")+("`to."+p+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function Zu(l){return l.filter((d,p)=>p===0||d.route.path&&d.route.path.length>0)}function gc(l,d){let p=Zu(l);return d?p.map((f,y)=>y===p.length-1?f.pathname:f.pathnameBase):p.map(f=>f.pathnameBase)}function xc(l,d,p,f){f===void 0&&(f=!1);let y;typeof l=="string"?y=Ut(l):(y=zr({},l),jn(!y.pathname||!y.pathname.includes("?"),Va("?","pathname","search",y)),jn(!y.pathname||!y.pathname.includes("#"),Va("#","pathname","hash",y)),jn(!y.search||!y.search.includes("#"),Va("#","search","hash",y)));let w=l===""||y.pathname==="",k=w?"/":y.pathname,P;if(k==null)P=p;else{let z=d.length-1;if(!f&&k.startsWith("..")){let B=k.split("/");for(;B[0]==="..";)B.shift(),z-=1;y.pathname=B.join("/")}P=z>=0?d[z]:"/"}let S=Ju(y,P),T=k&&k!=="/"&&k.endsWith("/"),L=(w||k===".")&&p.endsWith("/");return!S.pathname.endsWith("/")&&(T||L)&&(S.pathname+="/"),S}const yc=l=>l.replace(/\/\/+/g,"/"),Ze=l=>yc(l.join("/")),nm=l=>l.replace(/\/+$/,"").replace(/^\/*/,"/"),em=l=>!l||l==="?"?"":l.startsWith("?")?l:"?"+l,tm=l=>!l||l==="#"?"":l.startsWith("#")?l:"#"+l;function rm(l){return l!=null&&typeof l.status=="number"&&typeof l.statusText=="string"&&typeof l.internal=="boolean"&&"data"in l}const bc=["post","put","patch","delete"];new Set(bc);const om=["get",...bc];new Set(om);/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Pr(){return Pr=Object.assign?Object.assign.bind():function(l){for(var d=1;d<arguments.length;d++){var p=arguments[d];for(var f in p)({}).hasOwnProperty.call(p,f)&&(l[f]=p[f])}return l},Pr.apply(null,arguments)}const Xa=F.createContext(null),im=F.createContext(null),ft=F.createContext(null),qo=F.createContext(null),ht=F.createContext({outlet:null,matches:[],isDataRoute:!1}),vc=F.createContext(null);function am(l,d){let{relative:p}=d===void 0?{}:d;Tr()||jn(!1);let{basename:f,navigator:y}=F.useContext(ft),{hash:w,pathname:k,search:P}=kc(l,{relative:p}),S=k;return f!=="/"&&(S=k==="/"?f:Ze([f,k])),y.createHref({pathname:S,search:P,hash:w})}function Tr(){return F.useContext(qo)!=null}function Rr(){return Tr()||jn(!1),F.useContext(qo).location}function wc(l){F.useContext(ft).static||F.useLayoutEffect(l)}function sm(){let{isDataRoute:l}=F.useContext(ht);return l?vm():lm()}function lm(){Tr()||jn(!1);let l=F.useContext(Xa),{basename:d,future:p,navigator:f}=F.useContext(ft),{matches:y}=F.useContext(ht),{pathname:w}=Rr(),k=JSON.stringify(gc(y,p.v7_relativeSplatPath)),P=F.useRef(!1);return wc(()=>{P.current=!0}),F.useCallback(function(T,L){if(L===void 0&&(L={}),!P.current)return;if(typeof T=="number"){f.go(T);return}let z=xc(T,JSON.parse(k),w,L.relative==="path");l==null&&d!=="/"&&(z.pathname=z.pathname==="/"?d:Ze([d,z.pathname])),(L.replace?f.replace:f.push)(z,L.state,L)},[d,f,k,w,l])}function kc(l,d){let{relative:p}=d===void 0?{}:d,{future:f}=F.useContext(ft),{matches:y}=F.useContext(ht),{pathname:w}=Rr(),k=JSON.stringify(gc(y,f.v7_relativeSplatPath));return F.useMemo(()=>xc(l,JSON.parse(k),w,p==="path"),[l,k,w,p])}function pm(l,d){return cm(l,d)}function cm(l,d,p,f){Tr()||jn(!1);let{navigator:y}=F.useContext(ft),{matches:w}=F.useContext(ht),k=w[w.length-1],P=k?k.params:{};k&&k.pathname;let S=k?k.pathnameBase:"/";k&&k.route;let T=Rr(),L;if(d){var z;let O=typeof d=="string"?Ut(d):d;S==="/"||(z=O.pathname)!=null&&z.startsWith(S)||jn(!1),L=O}else L=T;let B=L.pathname||"/",tn=B;if(S!=="/"){let O=S.replace(/^\//,"").split("/");tn="/"+B.replace(/^\//,"").split("/").slice(O.length).join("/")}let X=Lu(l,{pathname:tn}),V=hm(X&&X.map(O=>Object.assign({},O,{params:Object.assign({},P,O.params),pathname:Ze([S,y.encodeLocation?y.encodeLocation(O.pathname).pathname:O.pathname]),pathnameBase:O.pathnameBase==="/"?S:Ze([S,y.encodeLocation?y.encodeLocation(O.pathnameBase).pathname:O.pathnameBase])})),w,p,f);return d&&V?F.createElement(qo.Provider,{value:{location:Pr({pathname:"/",search:"",hash:"",state:null,key:"default"},L),navigationType:Je.Pop}},V):V}function dm(){let l=bm(),d=rm(l)?l.status+" "+l.statusText:l instanceof Error?l.message:JSON.stringify(l),p=l instanceof Error?l.stack:null,y={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return F.createElement(F.Fragment,null,F.createElement("h2",null,"Unexpected Application Error!"),F.createElement("h3",{style:{fontStyle:"italic"}},d),p?F.createElement("pre",{style:y},p):null,null)}const um=F.createElement(dm,null);class mm extends F.Component{constructor(d){super(d),this.state={location:d.location,revalidation:d.revalidation,error:d.error}}static getDerivedStateFromError(d){return{error:d}}static getDerivedStateFromProps(d,p){return p.location!==d.location||p.revalidation!=="idle"&&d.revalidation==="idle"?{error:d.error,location:d.location,revalidation:d.revalidation}:{error:d.error!==void 0?d.error:p.error,location:p.location,revalidation:d.revalidation||p.revalidation}}componentDidCatch(d,p){console.error("React Router caught the following error during render",d,p)}render(){return this.state.error!==void 0?F.createElement(ht.Provider,{value:this.props.routeContext},F.createElement(vc.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function fm(l){let{routeContext:d,match:p,children:f}=l,y=F.useContext(Xa);return y&&y.static&&y.staticContext&&(p.route.errorElement||p.route.ErrorBoundary)&&(y.staticContext._deepestRenderedBoundaryId=p.route.id),F.createElement(ht.Provider,{value:d},f)}function hm(l,d,p,f){var y;if(d===void 0&&(d=[]),p===void 0&&(p=null),f===void 0&&(f=null),l==null){var w;if(!p)return null;if(p.errors)l=p.matches;else if((w=f)!=null&&w.v7_partialHydration&&d.length===0&&!p.initialized&&p.matches.length>0)l=p.matches;else return null}let k=l,P=(y=p)==null?void 0:y.errors;if(P!=null){let L=k.findIndex(z=>z.route.id&&(P==null?void 0:P[z.route.id])!==void 0);L>=0||jn(!1),k=k.slice(0,Math.min(k.length,L+1))}let S=!1,T=-1;if(p&&f&&f.v7_partialHydration)for(let L=0;L<k.length;L++){let z=k[L];if((z.route.HydrateFallback||z.route.hydrateFallbackElement)&&(T=L),z.route.id){let{loaderData:B,errors:tn}=p,X=z.route.loader&&B[z.route.id]===void 0&&(!tn||tn[z.route.id]===void 0);if(z.route.lazy||X){S=!0,T>=0?k=k.slice(0,T+1):k=[k[0]];break}}}return k.reduceRight((L,z,B)=>{let tn,X=!1,V=null,O=null;p&&(tn=P&&z.route.id?P[z.route.id]:void 0,V=z.route.errorElement||um,S&&(T<0&&B===0?(wm("route-fallback"),X=!0,O=null):T===B&&(X=!0,O=z.route.hydrateFallbackElement||null)));let sn=d.concat(k.slice(0,B+1)),ln=()=>{let rn;return tn?rn=V:X?rn=O:z.route.Component?rn=F.createElement(z.route.Component,null):z.route.element?rn=z.route.element:rn=L,F.createElement(fm,{match:z,routeContext:{outlet:L,matches:sn,isDataRoute:p!=null},children:rn})};return p&&(z.route.ErrorBoundary||z.route.errorElement||B===0)?F.createElement(mm,{location:p.location,revalidation:p.revalidation,component:V,error:tn,children:ln(),routeContext:{outlet:null,matches:sn,isDataRoute:!0}}):ln()},null)}var jc=(function(l){return l.UseBlocker="useBlocker",l.UseRevalidator="useRevalidator",l.UseNavigateStable="useNavigate",l})(jc||{}),Ec=(function(l){return l.UseBlocker="useBlocker",l.UseLoaderData="useLoaderData",l.UseActionData="useActionData",l.UseRouteError="useRouteError",l.UseNavigation="useNavigation",l.UseRouteLoaderData="useRouteLoaderData",l.UseMatches="useMatches",l.UseRevalidator="useRevalidator",l.UseNavigateStable="useNavigate",l.UseRouteId="useRouteId",l})(Ec||{});function gm(l){let d=F.useContext(Xa);return d||jn(!1),d}function xm(l){let d=F.useContext(im);return d||jn(!1),d}function ym(l){let d=F.useContext(ht);return d||jn(!1),d}function Nc(l){let d=ym(),p=d.matches[d.matches.length-1];return p.route.id||jn(!1),p.route.id}function bm(){var l;let d=F.useContext(vc),p=xm(),f=Nc();return d!==void 0?d:(l=p.errors)==null?void 0:l[f]}function vm(){let{router:l}=gm(jc.UseNavigateStable),d=Nc(Ec.UseNavigateStable),p=F.useRef(!1);return wc(()=>{p.current=!0}),F.useCallback(function(y,w){w===void 0&&(w={}),p.current&&(typeof y=="number"?l.navigate(y):l.navigate(y,Pr({fromRouteId:d},w)))},[l,d])}const ac={};function wm(l,d,p){ac[l]||(ac[l]=!0)}function km(l,d){l==null||l.v7_startTransition,l==null||l.v7_relativeSplatPath}function Fn(l){jn(!1)}function jm(l){let{basename:d="/",children:p=null,location:f,navigationType:y=Je.Pop,navigator:w,static:k=!1,future:P}=l;Tr()&&jn(!1);let S=d.replace(/^\/*/,"/"),T=F.useMemo(()=>({basename:S,navigator:w,static:k,future:Pr({v7_relativeSplatPath:!1},P)}),[S,P,w,k]);typeof f=="string"&&(f=Ut(f));let{pathname:L="/",search:z="",hash:B="",state:tn=null,key:X="default"}=f,V=F.useMemo(()=>{let O=Ka(L,S);return O==null?null:{location:{pathname:O,search:z,hash:B,state:tn,key:X},navigationType:y}},[S,L,z,B,tn,X,y]);return V==null?null:F.createElement(ft.Provider,{value:T},F.createElement(qo.Provider,{children:p,value:V}))}function Em(l){let{children:d,location:p}=l;return pm(Wa(d),p)}new Promise(()=>{});function Wa(l,d){d===void 0&&(d=[]);let p=[];return F.Children.forEach(l,(f,y)=>{if(!F.isValidElement(f))return;let w=[...d,y];if(f.type===F.Fragment){p.push.apply(p,Wa(f.props.children,w));return}f.type!==Fn&&jn(!1),!f.props.index||!f.props.children||jn(!1);let k={id:f.props.id||w.join("-"),caseSensitive:f.props.caseSensitive,element:f.props.element,Component:f.props.Component,index:f.props.index,path:f.props.path,loader:f.props.loader,action:f.props.action,errorElement:f.props.errorElement,ErrorBoundary:f.props.ErrorBoundary,hasErrorBoundary:f.props.ErrorBoundary!=null||f.props.errorElement!=null,shouldRevalidate:f.props.shouldRevalidate,handle:f.props.handle,lazy:f.props.lazy};f.props.children&&(k.children=Wa(f.props.children,w)),p.push(k)}),p}/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function $a(){return $a=Object.assign?Object.assign.bind():function(l){for(var d=1;d<arguments.length;d++){var p=arguments[d];for(var f in p)({}).hasOwnProperty.call(p,f)&&(l[f]=p[f])}return l},$a.apply(null,arguments)}function Nm(l,d){if(l==null)return{};var p={};for(var f in l)if({}.hasOwnProperty.call(l,f)){if(d.indexOf(f)!==-1)continue;p[f]=l[f]}return p}function Sm(l){return!!(l.metaKey||l.altKey||l.ctrlKey||l.shiftKey)}function Cm(l,d){return l.button===0&&(!d||d==="_self")&&!Sm(l)}const Am=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],zm="6";try{window.__reactRouterVersion=zm}catch{}const Pm="startTransition",sc=Ou[Pm];function Tm(l){let{basename:d,children:p,future:f,window:y}=l,w=F.useRef();w.current==null&&(w.current=Du({window:y,v5Compat:!0}));let k=w.current,[P,S]=F.useState({action:k.action,location:k.location}),{v7_startTransition:T}=f||{},L=F.useCallback(z=>{T&&sc?sc(()=>S(z)):S(z)},[S,T]);return F.useLayoutEffect(()=>k.listen(L),[k,L]),F.useEffect(()=>km(f),[f]),F.createElement(jm,{basename:d,children:p,location:P.location,navigationType:P.action,navigator:k,future:f})}const Rm=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",Om=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,b=F.forwardRef(function(d,p){let{onClick:f,relative:y,reloadDocument:w,replace:k,state:P,target:S,to:T,preventScrollReset:L,viewTransition:z}=d,B=Nm(d,Am),{basename:tn}=F.useContext(ft),X,V=!1;if(typeof T=="string"&&Om.test(T)&&(X=T,Rm))try{let rn=new URL(window.location.href),pn=T.startsWith("//")?new URL(rn.protocol+T):new URL(T),Sn=Ka(pn.pathname,tn);pn.origin===rn.origin&&Sn!=null?T=Sn+pn.search+pn.hash:V=!0}catch{}let O=am(T,{relative:y}),sn=Dm(T,{replace:k,state:P,target:S,preventScrollReset:L,relative:y,viewTransition:z});function ln(rn){f&&f(rn),rn.defaultPrevented||sn(rn)}return F.createElement("a",$a({},B,{href:X||O,onClick:V||w?f:ln,ref:p,target:S}))});var lc;(function(l){l.UseScrollRestoration="useScrollRestoration",l.UseSubmit="useSubmit",l.UseSubmitFetcher="useSubmitFetcher",l.UseFetcher="useFetcher",l.useViewTransitionState="useViewTransitionState"})(lc||(lc={}));var pc;(function(l){l.UseFetcher="useFetcher",l.UseFetchers="useFetchers",l.UseScrollRestoration="useScrollRestoration"})(pc||(pc={}));function Dm(l,d){let{target:p,replace:f,state:y,preventScrollReset:w,relative:k,viewTransition:P}=d===void 0?{}:d,S=sm(),T=Rr(),L=kc(l,{relative:k});return F.useCallback(z=>{if(Cm(z,p)){z.preventDefault();let B=f!==void 0?f:Vo(T)===Vo(L);S(l,{replace:B,state:y,preventScrollReset:w,relative:k,viewTransition:P})}},[T,S,L,f,y,p,l,w,k,P])}const Mm=`
/* =========================================
   CURACARE HOSPITAL WEBSITE
   COMPLETE STYLESHEET
========================================= */

/* RESET */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, Helvetica, sans-serif;
    background: #f4faf9;
    color: #263b45;
    line-height: 1.6;
    animation: pageEntrance 0.7s ease both;
}

@keyframes pageEntrance {
    from { opacity: 0; }
    to { opacity: 1; }
}

/* HEADER */

header {
    background: #ffffff;
    min-height: 85px;
    padding: 15px 7%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    box-shadow: 0 3px 15px rgba(0,0,0,0.06);
    position: relative;
    z-index: 10;
    animation: headerDrop 0.8s ease both;
}

@keyframes headerDrop {
    from {
        opacity: 0;
        transform: translateY(-25px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

header h2 {
    color: #087e8b;
    font-size: 28px;
    font-weight: bold;
}

nav {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 27px;
}

nav a {
    color: #263b45;
    text-decoration: none;
    font-size: 15px;
    font-weight: 600;
    display: inline-block;
    position: relative;
    transition: 0.3s;
}

nav a:hover {
    color: #087e8b;
    transform: translateY(-2px);
}

/* MAIN */

main {
    width: 100%;
}

main h1 {
    animation: headingAppear 0.9s ease both;
}

@keyframes headingAppear {
    from {
        opacity: 0;
        transform: translateY(25px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* HOME PAGE HERO */

.home-page main > section:first-child {
    background: #e7f5f3;
    padding: 75px 7%;
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 50px;
    min-height: 440px;
}

.home-page main > section:first-child h1 {
    font-size: 55px;
    line-height: 1.15;
    color: #123e43;
    margin-bottom: 20px;
}

.home-page main > section:first-child p {
    font-size: 19px;
    color: #52676b;
    margin-bottom: 28px;
}

.home-page main > section:first-child img {
    width: 100%;
    max-width: 520px;
    height: 300px;
    object-fit: cover;
    border-radius: 18px;
}

.home-page main > section:first-child a {
    display: inline-block;
    background: #087f79;
    color: white;
    padding: 13px 28px;
    border-radius: 7px;
    text-decoration: none;
    font-weight: bold;
}

.home-page main > section:first-child a:hover {
    background: #065d59;
}

.home-page main > section:nth-child(2),
.home-page main > section:nth-child(3) {
    padding: 65px 7%;
}

.home-page main > section:nth-child(2) > h2,
.home-page main > section:nth-child(3) > h2 {
    text-align: center;
    color: #123e43;
    font-size: 32px;
    margin-bottom: 35px;
}

/* HOME DEPARTMENT AND DOCTOR CARDS */

.home-page main > section:nth-child(2) > div,
.home-page main > section:nth-child(3) > div {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 22px;
}

.home-page main article {
    background: #ffffff;
    padding: 28px;
    border-radius: 12px;
    border: 1px solid #e0efec;
    box-shadow: 0 5px 18px rgba(0,0,0,0.04);
    transition: 0.3s;
}

.home-page main article:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0,0,0,0.09);
}

/* HOME APPOINTMENT BANNER */

.home-page main > section:nth-child(4) {
    background: #087f79;
    margin: 20px 7% 65px;
    padding: 45px;
    border-radius: 14px;
    text-align: center;
    color: white;
}

.home-page main > section:nth-child(4) h2 {
    color: white;
    font-size: 30px;
    margin-bottom: 10px;
}

.home-page main > section:nth-child(4) a {
    display: inline-block;
    background: white;
    color: #087f79;
    padding: 12px 28px;
    border-radius: 6px;
    text-decoration: none;
    font-weight: bold;
}

/* OTHER WEBSITE PAGES */

body:not(.home-page) {
    background: #f4faf9;
}

body:not(.home-page) main {
    width: 100%;
    max-width: 1200px;
    margin: auto;
    padding: 45px 30px;
}

body:not(.home-page) main > section {
    display: block;
    min-height: auto;
    padding: 30px;
    margin-bottom: 25px;
    background: #ffffff;
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.04);
    animation: sectionAppear 0.8s ease both;
}

body:not(.home-page) main > section:first-child {
    display: block;
    min-height: auto;
    background: #e7f5f3;
    padding: 40px;
}

body:not(.home-page) main h1 {
    color: #123e43;
    font-size: 36px;
    margin-bottom: 15px;
}

body:not(.home-page) main h2 {
    color: #087f79;
    font-size: 25px;
    margin-bottom: 20px;
}

body:not(.home-page) main h3 {
    color: #123e43;
    font-size: 19px;
    margin-bottom: 10px;
}

body:not(.home-page) main p {
    color: #607477;
    margin-bottom: 15px;
}

body:not(.home-page) main a {
    color: #087f79;
    text-decoration: none;
    font-weight: 600;
}

body:not(.home-page) main a:hover {
    color: #055d59;
}

/* DEPARTMENTS PAGE */

.departments-page main article,
.departments-page main > div article {
    background: white;
    padding: 25px;
    border: 1px solid #dcefeb;
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.04);
    margin-bottom: 20px;
    transition: 0.3s;
}

.departments-page main article:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0,0,0,0.08);
}

.departments-page main article h3:first-child {
    color: #087f79;
    font-size: 27px;
}

.department-btn {
    display: inline-block;
    background: #087e8b;
    color: #ffffff !important;
    padding: 18px 30px;
    border-radius: 9px;
    font-size: 18px;
    font-weight: bold;
    text-align: center;
    margin-top: 15px;
}

/* DOCTORS PAGE */

.doctors-page main article {
    background: #ffffff;
    border: 1px solid #dcefeb;
    border-radius: 12px;
    padding: 25px;
    margin-bottom: 20px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.05);
    transition: 0.3s;
}

.doctors-page main article:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 25px rgba(0,0,0,0.12);
}

.doctors-page main article h3 {
    color: #087f79;
}

.doctors-page main article a {
    display: inline-block;
    background: #087f79;
    color: white;
    padding: 10px 20px;
    border-radius: 6px;
    margin-top: 10px;
}

.doctors-page main article a:hover {
    background: #055d59;
    color: white;
}

.doctor-card img,
.doctor-photo img {
    transition: transform 0.5s ease;
}

.doctor-card:hover img {
    transform: scale(1.04);
}

/* FORMS */

.appointments-page main form,
.contact-page main form,
.quick-request-page main form,
.login-page main form,
.signup-page main form,
.forgot-page main form {
    background: white;
    padding: 35px;
    border-radius: 14px;
    border: 1px solid #dcefeb;
    box-shadow: 0 5px 20px rgba(0,0,0,0.06);
    max-width: 750px;
    margin: 25px auto;
    display: block;
    animation: formAppear 0.8s ease both;
}

@keyframes formAppear {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

main form label {
    display: block;
    color: #123e43;
    font-weight: 600;
    margin-top: 12px;
}

body:not(.home-page) main input:not([type="checkbox"]),
body:not(.home-page) main select,
body:not(.home-page) main textarea {
    display: block;
    width: 100%;
    padding: 13px;
    border: 1px solid #d3e3df;
    border-radius: 7px;
    background: #fbfefe;
    margin: 8px 0 15px;
    font-family: Arial, sans-serif;
    font-size: 14px;
}

body:not(.home-page) main input[type="checkbox"] {
    width: auto;
    display: inline-block;
    margin-right: 8px;
}

body:not(.home-page) main input:focus,
body:not(.home-page) main select:focus,
body:not(.home-page) main textarea:focus {
    outline: none;
    border-color: #087f79;
    box-shadow: 0 0 0 3px rgba(8,127,121,0.1);
}

/* ALL NORMAL BUTTONS */

body:not(.home-page) main button,
body:not(.home-page) main input[type="submit"] {
    display: inline-block;
    background: #087f79;
    color: white;
    padding: 13px 25px;
    border: none;
    border-radius: 7px;
    font-weight: bold;
    cursor: pointer;
    transition: 0.3s;
}

body:not(.home-page) main button:hover,
body:not(.home-page) main input[type="submit"]:hover {
    background: #055d59;
    transform: translateY(-3px);
}

/* SIGNUP PAGE - COMPLETE FIX */

.signup-page main {
    width: 100%;
    max-width: 100%;
    padding: 40px 20px;
}

.signup-page main > section {
    display: block !important;
    visibility: visible !important;
    opacity: 1 !important;
    max-width: 550px;
    margin: 0 auto 30px;
    padding: 35px;
    background: #ffffff;
    border-radius: 14px;
    box-shadow: 0 5px 20px rgba(0,0,0,0.06);
}

.signup-page main > section h1 {
    font-size: 32px;
    color: #123e43;
}

.signup-page main form {
    display: block !important;
    visibility: visible !important;
    opacity: 1 !important;
    width: 100%;
    max-width: 100%;
    margin: 25px auto;
    padding: 25px;
    background: white;
}

.signup-page main form label {
    display: block;
    color: #123e43;
    margin: 12px 0;
}

.signup-page main form input[type="checkbox"] {
    display: inline-block;
    width: auto;
    margin-right: 8px;
}

.signup-page main button,
.signup-page main input[type="submit"],
.signup-page main input[type="button"] {
    display: block !important;
    visibility: visible !important;
    opacity: 1 !important;
    width: 100% !important;
    min-height: 48px;
    padding: 14px !important;
    margin: 20px 0 !important;
    background: #087e8b !important;
    color: #ffffff !important;
    border: none !important;
    border-radius: 8px !important;
    font-size: 16px !important;
    font-weight: bold !important;
    cursor: pointer;
}

.signup-page main button:hover,
.signup-page main input[type="submit"]:hover {
    background: #066b76 !important;
}

.signup-page main a {
    display: inline-block !important;
    visibility: visible !important;
    opacity: 1 !important;
    color: #087e8b !important;
    text-decoration: underline !important;
    font-weight: bold;
}

.signup-page #signupMessage {
    color: #087e8b;
    font-weight: bold;
    overflow-wrap: anywhere;
}

/* LOGIN PAGE */

.login-page main form,
.forgot-page main form {
    max-width: 480px;
}

.login-page main button,
.forgot-page main button {
    width: 100%;
}

.login-page .login-button {
    width: 100%;
}

/* ABOUT PAGE */

.about-page main section {
    line-height: 1.8;
    animation: sectionAppear 0.8s ease both;
    transition: box-shadow 0.3s ease, transform 0.3s ease;
}

.about-page main section:hover {
    transform: translateY(-5px);
}

.about-page main section h2 {
    border-bottom: 2px solid #e2f2ef;
    padding-bottom: 10px;
}

.about-page .about-button {
    display: inline-block;
    transition: 0.3s;
}

.about-page .about-button:hover {
    transform: translateY(-4px);
    background: #066b75;
}

/* FAQ PAGE */

.faq-page main details {
    background: white;
    border: 1px solid #dcefeb;
    border-radius: 9px;
    padding: 18px;
    margin: 12px 0;
}

.faq-page main summary {
    color: #123e43;
    font-weight: bold;
    cursor: pointer;
}

.faq-page main details p {
    margin-top: 15px;
}

/* PRIVACY AND TERMS */

.privacy-page main section,
.terms-page main section {
    padding: 30px;
    margin-bottom: 18px;
    background: white;
    border-bottom: 1px solid #e0eeeb;
    border-radius: 8px;
    line-height: 1.8;
}

/* ANIMATIONS */

@keyframes sectionAppear {
    from {
        opacity: 0;
        transform: translateY(25px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes appointmentEntrance {
    from {
        opacity: 0;
        transform: translateY(35px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes loginEntrance {
    from {
        opacity: 0;
        transform: translateY(35px) scale(0.97);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

/* APPOINTMENTS ANIMATIONS */

.appointments-page main {
    animation: appointmentEntrance 0.9s ease both;
}

.appointments-page input,
.appointments-page select,
.appointments-page textarea {
    transition: 0.3s;
}

.appointments-page button:hover {
    transform: translateY(-4px);
}

/* FOOTER */

footer {
    background: #123e43;
    color: white;
    padding: 30px 7%;
    text-align: center;
    width: 100%;
    animation: footerAppear 1s ease both;
}

footer h2 {
    color: white;
    margin-bottom: 10px;
}

footer h3 {
    font-size: 20px;
    margin-bottom: 10px;
    color: #8de0d5;
}

footer p {
    color: #d0e4e1;
    font-size: 14px;
    margin: 8px 0;
}

footer a {
    color: white;
    text-decoration: none;
    font-size: 13px;
}

footer a:hover {
    color: #8de0d5;
}

footer hr {
    border: 0;
    border-top: 1px solid #426368;
    margin: 15px 0;
}

@keyframes footerAppear {
    from { opacity: 0; }
    to { opacity: 1; }
}

/* GENERAL HOVER EFFECTS */

button,
input[type="submit"],
.btn,
.button {
    transition: transform 0.3s ease, background-color 0.3s ease,
                box-shadow 0.3s ease;
}

button:hover,
input[type="submit"]:hover,
.btn:hover,
.button:hover {
    box-shadow: 0 7px 18px rgba(8,126,139,0.22);
}

main li {
    transition: transform 0.3s ease, color 0.3s ease;
}

main li:hover {
    transform: translateX(5px);
    color: #087e8b;
}

main img {
    transition: transform 0.4s ease;
}

/* RESPONSIVE DESIGN */

@media (max-width: 900px) {
    header {
        flex-direction: column;
        gap: 18px;
    }

    nav {
        justify-content: center;
        gap: 15px;
    }

    .home-page main > section:first-child {
        grid-template-columns: 1fr;
    }

    .home-page main > section:first-child h1 {
        font-size: 42px;
    }

    .home-page main > section:nth-child(2) > div,
    .home-page main > section:nth-child(3) > div {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 768px) {
    body:not(.home-page) main {
        padding: 25px 15px;
    }

    body:not(.home-page) main > section,
    body:not(.home-page) main > section:first-child {
        padding: 22px;
    }

    body:not(.home-page) main h1 {
        font-size: 28px;
    }

    body:not(.home-page) main h2 {
        font-size: 22px;
    }

    .appointments-page main form,
    .contact-page main form,
    .quick-request-page main form,
    .login-page main form,
    .signup-page main form,
    .forgot-page main form {
        padding: 22px;
    }
}

@media (max-width: 600px) {
    .home-page main > section:nth-child(2) > div,
    .home-page main > section:nth-child(3) > div {
        grid-template-columns: 1fr;
    }

    .home-page main > section:first-child {
        padding: 45px 6%;
    }

    .home-page main > section:first-child h1 {
        font-size: 36px;
    }

    .home-page main > section:nth-child(2),
    .home-page main > section:nth-child(3) {
        padding: 40px 6%;
    }

    .home-page main > section:nth-child(4) {
        margin: 15px 5% 40px;
        padding: 30px 15px;
    }

    .signup-page main > section {
        padding: 20px;
    }

    .signup-page main form {
        padding: 15px;
    }

    footer {
        padding: 25px 6%;
    }
}

/* ACCESSIBILITY */

@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
    }
}


        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'DM Sans', sans-serif;
            color: #193b45;
            background: #f5faf9;
        }

        a {
            text-decoration: none;
        }

        header {
            width: 100%;
            padding: 18px 7%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            background: white;
            box-shadow: 0 3px 15px rgba(0,0,0,0.06);
            position: sticky;
            top: 0;
            z-index: 1000;
        }

        header h2 {
            color: #087e8b;
            font-size: 27px;
            font-weight: 800;
        }

        nav {
            display: flex;
            gap: 25px;
            align-items: center;
        }

        nav a {
            color: #23444c;
            font-size: 14px;
            font-weight: 600;
            transition: 0.3s;
        }

        nav a:hover,
        nav a.active {
            color: #07818c;
        }

        .login-link {
            background: #087e8b;
            color: white !important;
            padding: 10px 21px;
            border-radius: 7px;
        }

        .login-link:hover {
            background: #075d68;
        }

        /* HOME HERO */

        .hero {
            min-height: 590px;
            padding: 65px 7%;
            display: grid;
            grid-template-columns: 1fr 1.05fr;
            align-items: center;
            gap: 50px;
            background: linear-gradient(120deg, #e8f7f5, #f7fbfa);
        }

        .hero-content {
            max-width: 570px;
        }

        .hero-tag {
            display: inline-block;
            color: #087e8b;
            background: #d6efec;
            padding: 9px 17px;
            border-radius: 30px;
            font-size: 13px;
            font-weight: 700;
            letter-spacing: 1px;
            margin-bottom: 22px;
        }

        .hero h1 {
            font-family: 'Playfair Display', serif;
            font-size: 55px;
            line-height: 1.15;
            color: #123b50;
            margin-bottom: 20px;
        }

        .hero h1 span {
            color: #07818c;
        }

        .hero-content p {
            color: #587078;
            font-size: 16px;
            line-height: 1.9;
            margin-bottom: 30px;
        }

        .hero-buttons {
            display: flex;
            gap: 15px;
            flex-wrap: wrap;
        }

        .primary-btn,
        .secondary-btn {
            display: inline-block;
            padding: 14px 25px;
            border-radius: 7px;
            font-size: 14px;
            font-weight: 700;
            transition: 0.3s;
        }

        .primary-btn {
            background: #087e8b;
            color: white;
        }

        .primary-btn:hover {
            background: #075d68;
            transform: translateY(-2px);
        }

        .secondary-btn {
            color: #087e8b;
            border: 1px solid #087e8b;
            background: white;
        }

        .secondary-btn:hover {
            background: #e1f3f1;
        }

        .hero-image {
            position: relative;
            height: 420px;
            border-radius: 18px;
            overflow: hidden;
            box-shadow: 0 18px 45px rgba(20, 70, 75, 0.18);
        }

        .hero-image img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
        }

        .image-caption {
            position: absolute;
            bottom: 22px;
            left: 22px;
            right: 22px;
            padding: 19px 22px;
            background: rgba(255,255,255,0.94);
            border-radius: 12px;
        }

        .image-caption h3 {
            color: #123b50;
            font-size: 18px;
            margin-bottom: 5px;
        }

        .image-caption p {
            color: #60777c;
            font-size: 13px;
            margin: 0;
        }

        /* FEATURES */

        .features {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 25px;
            padding: 38px 7%;
            background: white;
        }

        .feature {
            display: flex;
            align-items: center;
            gap: 16px;
        }

        .feature i {
            width: 52px;
            height: 52px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 12px;
            background: #e1f4f1;
            color: #087e8b;
            font-size: 22px;
        }

        .feature h3 {
            font-size: 16px;
            color: #123b50;
            margin-bottom: 5px;
        }

        .feature p {
            font-size: 13px;
            color: #71858a;
        }

        /* COMMON SECTION */

        section {
            padding: 75px 7%;
        }

        .section-heading {
            text-align: center;
            margin-bottom: 42px;
        }

        .section-heading span {
            color: #07818c;
            font-size: 13px;
            font-weight: 700;
            letter-spacing: 2px;
            text-transform: uppercase;
        }

        .section-heading h2 {
            font-family: 'Playfair Display', serif;
            font-size: 37px;
            color: #123b50;
            margin-top: 10px;
        }

        .section-heading p {
            color: #71858a;
            margin-top: 12px;
            font-size: 15px;
        }

        /* DEPARTMENTS */

        .departments {
            background:
                linear-gradient(rgba(245,250,249,0.94), rgba(245,250,249,0.96)),
                url("https://images.unsplash.com/photo-1551076805-e1869033e561?w=1600&auto=format&fit=crop");
            background-size: cover;
            background-position: center;
        }

        .department-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 23px;
        }

        .department-card {
            background: white;
            padding: 30px 25px;
            border-radius: 13px;
            box-shadow: 0 7px 25px rgba(0,0,0,0.05);
            transition: 0.3s;
            border: 1px solid #edf3f2;
        }

        .department-card:hover {
            transform: translateY(-7px);
            box-shadow: 0 12px 30px rgba(0,0,0,0.09);
        }

        .department-card i {
            font-size: 29px;
            color: #087e8b;
            background: #e2f4f1;
            width: 62px;
            height: 62px;
            display: flex;
            justify-content: center;
            align-items: center;
            border-radius: 13px;
            margin-bottom: 20px;
        }

        .department-card h3 {
            color: #123b50;
            font-size: 19px;
            margin-bottom: 12px;
        }

        .department-card p {
            color: #71858a;
            font-size: 14px;
            line-height: 1.7;
            margin-bottom: 18px;
        }

        .department-card a {
            color: #087e8b;
            font-size: 14px;
            font-weight: 700;
        }

        /* HEALTH BANNER */

        .health-banner {
            background:
                linear-gradient(rgba(12,57,68,0.82), rgba(12,57,68,0.82)),
                url("https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=1600&auto=format&fit=crop");
            background-size: cover;
            background-position: center;
            text-align: center;
            color: white;
        }

        .health-banner h2 {
            font-family: 'Playfair Display', serif;
            font-size: 36px;
            margin-bottom: 15px;
        }

        .health-banner p {
            max-width: 650px;
            margin: 0 auto 25px;
            line-height: 1.8;
            color: #e1eeee;
        }

        .health-banner .primary-btn {
            background: white;
            color: #087e8b;
        }

        /* DOCTORS */

        .doctors {
            background:
                linear-gradient(rgba(248,251,250,0.96), rgba(248,251,250,0.96)),
                url("https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1600&auto=format&fit=crop");
            background-size: cover;
            background-position: center;
        }

        .doctor-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 25px;
        }

        .doctor-card {
            background: white;
            padding: 30px 25px;
            text-align: center;
            border-radius: 13px;
            box-shadow: 0 7px 25px rgba(0,0,0,0.05);
        }

        .doctor-card h3 {
            color: #123b50;
            font-size: 19px;
            margin-bottom: 9px;
        }

        .doctor-card p {
            color: #71858a;
            font-size: 14px;
            line-height: 1.7;
            margin-bottom: 17px;
        }

        .doctor-card a {
            display: inline-block;
            color: white;
            background: #087e8b;
            padding: 10px 20px;
            border-radius: 6px;
            font-size: 13px;
            font-weight: 700;
        }

        .doctor-card a:hover {
            background: #075d68;
        }

        /* APPOINTMENT CTA */

        .appointment-cta {
            background:
                linear-gradient(rgba(232,247,245,0.94), rgba(232,247,245,0.94)),
                url("https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1600&auto=format&fit=crop");
            background-size: cover;
            background-position: center;
            text-align: center;
        }

        .appointment-cta h2 {
            font-family: 'Playfair Display', serif;
            font-size: 36px;
            color: #123b50;
            margin-bottom: 15px;
        }

        .appointment-cta p {
            color: #60777c;
            margin-bottom: 25px;
            line-height: 1.8;
        }

        /* FOOTER */

        footer {
            background: #123b50;
            color: white;
            padding: 35px 7%;
            text-align: center;
        }

        footer h2 {
            font-size: 25px;
            margin-bottom: 10px;
        }

        footer p {
            color: #d0e0e2;
            font-size: 13px;
            margin-top: 8px;
        }

        /* RESPONSIVE */

        @media (max-width: 900px) {
            header {
                flex-direction: column;
                gap: 18px;
            }

            nav {
                flex-wrap: wrap;
                justify-content: center;
                gap: 15px;
            }

            .hero {
                grid-template-columns: 1fr;
                padding: 55px 6%;
            }

            .hero-content {
                max-width: 100%;
            }

            .hero h1 {
                font-size: 45px;
            }

            .hero-image {
                height: 350px;
            }

            .department-grid,
            .doctor-grid {
                grid-template-columns: repeat(2, 1fr);
            }
        }

        @media (max-width: 600px) {
            header {
                padding: 17px 5%;
            }

            nav {
                gap: 12px;
            }

            nav a {
                font-size: 12px;
            }

            .hero h1 {
                font-size: 37px;
            }

            .hero-image {
                height: 270px;
            }

            .features {
                grid-template-columns: 1fr;
            }

            .department-grid,
            .doctor-grid {
                grid-template-columns: 1fr;
            }

            section {
                padding: 55px 6%;
            }

            .section-heading h2,
            .health-banner h2,
            .appointment-cta h2 {
                font-size: 29px;
            }
        }
    `;function ne(l,d){const{hash:p,key:f}=Rr();F.useEffect(()=>{document.title=l,document.body.className=d;const y=p&&document.getElementById(p.slice(1));y?y.scrollIntoView():window.scrollTo(0,0)},[l,d,p,f])}function cc(){return ne("CuraCare | Home","home-page"),o.jsxs(o.Fragment,{children:[o.jsx("style",{children:Mm})," ",o.jsxs("header",{children:[" ",o.jsx("h2",{children:"✚ CuraCare"})," ",o.jsxs("nav",{children:[" ",o.jsx(b,{className:"active",to:"/",children:"Home"})," ",o.jsx(b,{to:"/about",children:"About"})," ",o.jsx(b,{to:"/departments",children:"Departments"})," ",o.jsx(b,{to:"/doctors",children:"Doctors"})," ",o.jsx(b,{to:"/appointments",children:"Appointments"})," ",o.jsx(b,{to:"/contact",children:"Contact"})," ",o.jsx(b,{className:"login-link",to:"/login",children:"Login"})," "]})," "]})," "," ",o.jsxs("section",{className:"hero",children:[" ",o.jsxs("div",{className:"hero-content",children:[" ",o.jsx("span",{className:"hero-tag",children:"CARE BEYOND EXPECTATIONS"})," ",o.jsxs("h1",{children:["Your Health,",o.jsx("br",{})," ",o.jsx("span",{children:"Our Priority."})," "]})," ",o.jsx("p",{children:" Experience quality healthcare with expert medical professionals, modern facilities and compassionate care. At CuraCare, your well-being always comes first. "})," ",o.jsxs("div",{className:"hero-buttons",children:[" ",o.jsxs(b,{className:"primary-btn",to:"/appointments",children:[" Book Appointment ",o.jsx("i",{className:"fa-solid fa-arrow-right"})," "]})," ",o.jsx(b,{className:"secondary-btn",to:"/about",children:" Discover More "})," "]})," "]})," ",o.jsxs("div",{className:"hero-image",children:[" ",o.jsx("img",{src:"https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&auto=format&fit=crop",alt:"Modern hospital interior and patient care"})," ",o.jsxs("div",{className:"image-caption",children:[" ",o.jsx("h3",{children:"Modern Healthcare Facilities"})," ",o.jsx("p",{children:"Comfortable care, advanced facilities and a healthier tomorrow."})," "]})," "]})," "]})," "," ",o.jsxs("div",{className:"features",children:[" ",o.jsxs("div",{className:"feature",children:[" ",o.jsx("i",{className:"fa-solid fa-user-doctor"})," ",o.jsxs("div",{children:[" ",o.jsx("h3",{children:"Expert Specialists"})," ",o.jsx("p",{children:"Experienced healthcare professionals"})," "]})," "]})," ",o.jsxs("div",{className:"feature",children:[" ",o.jsx("i",{className:"fa-solid fa-hospital"})," ",o.jsxs("div",{children:[" ",o.jsx("h3",{children:"Modern Facilities"})," ",o.jsx("p",{children:"Quality care with advanced facilities"})," "]})," "]})," ",o.jsxs("div",{className:"feature",children:[" ",o.jsx("i",{className:"fa-solid fa-heart-pulse"})," ",o.jsxs("div",{children:[" ",o.jsx("h3",{children:"Patient First"})," ",o.jsx("p",{children:"Your health and comfort matter most"})," "]})," "]})," "]})," "," ",o.jsxs("section",{className:"departments",children:[" ",o.jsxs("div",{className:"section-heading",children:[" ",o.jsx("span",{children:"OUR SPECIALITIES"})," ",o.jsx("h2",{children:"Our Medical Departments"})," ",o.jsx("p",{children:"Comprehensive healthcare services for every stage of life."})," "]})," ",o.jsxs("div",{className:"department-grid",children:[" ",o.jsxs("div",{className:"department-card",children:[" ",o.jsx("i",{className:"fa-solid fa-heart-pulse"})," ",o.jsx("h3",{children:"Cardiology"})," ",o.jsx("p",{children:"Specialised care for heart health, diagnosis and treatment."})," ",o.jsx(b,{to:"/departments",children:"Learn More →"})," "]})," ",o.jsxs("div",{className:"department-card",children:[" ",o.jsx("i",{className:"fa-solid fa-brain"})," ",o.jsx("h3",{children:"Neurology"})," ",o.jsx("p",{children:"Expert diagnosis and treatment for brain and nervous system conditions."})," ",o.jsx(b,{to:"/departments",children:"Learn More →"})," "]})," ",o.jsxs("div",{className:"department-card",children:[" ",o.jsx("i",{className:"fa-solid fa-bone"})," ",o.jsx("h3",{children:"Orthopaedics"})," ",o.jsx("p",{children:"Complete care for bones, joints, muscles and mobility."})," ",o.jsx(b,{to:"/departments",children:"Learn More →"})," "]})," ",o.jsxs("div",{className:"department-card",children:[" ",o.jsx("i",{className:"fa-solid fa-hand-sparkles"})," ",o.jsx("h3",{children:"Dermatology"})," ",o.jsx("p",{children:"Professional care for skin, hair and related conditions."})," ",o.jsx(b,{to:"/departments",children:"Learn More →"})," "]})," ",o.jsxs("div",{className:"department-card",children:[" ",o.jsx("i",{className:"fa-solid fa-child"})," ",o.jsx("h3",{children:"Paediatrics"})," ",o.jsx("p",{children:"Compassionate medical care for infants, children and teenagers."})," ",o.jsx(b,{to:"/departments",children:"Learn More →"})," "]})," ",o.jsxs("div",{className:"department-card",children:[" ",o.jsx("i",{className:"fa-solid fa-person-pregnant"})," ",o.jsx("h3",{children:"Gynaecology"})," ",o.jsx("p",{children:"Dedicated healthcare and support for women's well-being."})," ",o.jsx(b,{to:"/departments",children:"Learn More →"})," "]})," "]})," "]})," "," ",o.jsxs("section",{className:"health-banner",children:[" ",o.jsx("h2",{children:"Your Health Deserves the Best Care"})," ",o.jsx("p",{children:" From routine check-ups to specialised treatments, our team is committed to providing reliable and compassionate healthcare for you and your family. "})," ",o.jsx(b,{className:"primary-btn",to:"/appointments",children:" Book Your Visit "})," "]})," "," ",o.jsxs("section",{className:"doctors",children:[" ",o.jsxs("div",{className:"section-heading",children:[" ",o.jsx("span",{children:"MEET OUR TEAM"})," ",o.jsx("h2",{children:"Our Experienced Doctors"})," ",o.jsx("p",{children:"Dedicated professionals committed to your health and well-being."})," "]})," ",o.jsxs("div",{className:"doctor-grid",children:[" ",o.jsxs("div",{className:"doctor-card",children:[" ",o.jsx("h3",{children:"Dr. Ananya Rao"})," ",o.jsxs("p",{children:["Cardiologist",o.jsx("br",{}),"MBBS, MD · 12 Years Experience"]})," ",o.jsx(b,{to:"/appointments",children:"Book Appointment"})," "]})," ",o.jsxs("div",{className:"doctor-card",children:[" ",o.jsx("h3",{children:"Dr. Rahul Menon"})," ",o.jsxs("p",{children:["Neurologist",o.jsx("br",{}),"MBBS, DM · 10 Years Experience"]})," ",o.jsx(b,{to:"/appointments",children:"Book Appointment"})," "]})," ",o.jsxs("div",{className:"doctor-card",children:[" ",o.jsx("h3",{children:"Dr. Meera Nair"})," ",o.jsxs("p",{children:["Paediatrician",o.jsx("br",{}),"MBBS, MD · 9 Years Experience"]})," ",o.jsx(b,{to:"/appointments",children:"Book Appointment"})," "]})," "]})," "]})," "," ",o.jsxs("section",{className:"appointment-cta",children:[" ",o.jsx("h2",{children:"Take the First Step Towards Better Health"})," ",o.jsx("p",{children:" Schedule your appointment with CuraCare and let our team help you stay healthy. "})," ",o.jsx(b,{className:"primary-btn",to:"/appointments",children:" Schedule an Appointment "})," "]})," "," ",o.jsxs("footer",{children:[" ",o.jsx("h2",{children:"✚ CuraCare Hospital"})," ",o.jsx("p",{children:"Care Beyond Expectations"})," ",o.jsx("p",{children:"© 2026 CuraCare Hospital. All Rights Reserved."})," "]})," "]})}const Im=`
/* =========================================
   CURACARE HOSPITAL WEBSITE
   COMPLETE STYLESHEET
========================================= */

/* RESET */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, Helvetica, sans-serif;
    background: #f4faf9;
    color: #263b45;
    line-height: 1.6;
    animation: pageEntrance 0.7s ease both;
}

@keyframes pageEntrance {
    from { opacity: 0; }
    to { opacity: 1; }
}

/* HEADER */

header {
    background: #ffffff;
    min-height: 85px;
    padding: 15px 7%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    box-shadow: 0 3px 15px rgba(0,0,0,0.06);
    position: relative;
    z-index: 10;
    animation: headerDrop 0.8s ease both;
}

@keyframes headerDrop {
    from {
        opacity: 0;
        transform: translateY(-25px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

header h2 {
    color: #087e8b;
    font-size: 28px;
    font-weight: bold;
}

nav {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 27px;
}

nav a {
    color: #263b45;
    text-decoration: none;
    font-size: 15px;
    font-weight: 600;
    display: inline-block;
    position: relative;
    transition: 0.3s;
}

nav a:hover {
    color: #087e8b;
    transform: translateY(-2px);
}

/* MAIN */

main {
    width: 100%;
}

main h1 {
    animation: headingAppear 0.9s ease both;
}

@keyframes headingAppear {
    from {
        opacity: 0;
        transform: translateY(25px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* HOME PAGE HERO */

.home-page main > section:first-child {
    background: #e7f5f3;
    padding: 75px 7%;
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 50px;
    min-height: 440px;
}

.home-page main > section:first-child h1 {
    font-size: 55px;
    line-height: 1.15;
    color: #123e43;
    margin-bottom: 20px;
}

.home-page main > section:first-child p {
    font-size: 19px;
    color: #52676b;
    margin-bottom: 28px;
}

.home-page main > section:first-child img {
    width: 100%;
    max-width: 520px;
    height: 300px;
    object-fit: cover;
    border-radius: 18px;
}

.home-page main > section:first-child a {
    display: inline-block;
    background: #087f79;
    color: white;
    padding: 13px 28px;
    border-radius: 7px;
    text-decoration: none;
    font-weight: bold;
}

.home-page main > section:first-child a:hover {
    background: #065d59;
}

.home-page main > section:nth-child(2),
.home-page main > section:nth-child(3) {
    padding: 65px 7%;
}

.home-page main > section:nth-child(2) > h2,
.home-page main > section:nth-child(3) > h2 {
    text-align: center;
    color: #123e43;
    font-size: 32px;
    margin-bottom: 35px;
}

/* HOME DEPARTMENT AND DOCTOR CARDS */

.home-page main > section:nth-child(2) > div,
.home-page main > section:nth-child(3) > div {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 22px;
}

.home-page main article {
    background: #ffffff;
    padding: 28px;
    border-radius: 12px;
    border: 1px solid #e0efec;
    box-shadow: 0 5px 18px rgba(0,0,0,0.04);
    transition: 0.3s;
}

.home-page main article:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0,0,0,0.09);
}

/* HOME APPOINTMENT BANNER */

.home-page main > section:nth-child(4) {
    background: #087f79;
    margin: 20px 7% 65px;
    padding: 45px;
    border-radius: 14px;
    text-align: center;
    color: white;
}

.home-page main > section:nth-child(4) h2 {
    color: white;
    font-size: 30px;
    margin-bottom: 10px;
}

.home-page main > section:nth-child(4) a {
    display: inline-block;
    background: white;
    color: #087f79;
    padding: 12px 28px;
    border-radius: 6px;
    text-decoration: none;
    font-weight: bold;
}

/* OTHER WEBSITE PAGES */

body:not(.home-page) {
    background: #f4faf9;
}

body:not(.home-page) main {
    width: 100%;
    max-width: 1200px;
    margin: auto;
    padding: 45px 30px;
}

body:not(.home-page) main > section {
    display: block;
    min-height: auto;
    padding: 30px;
    margin-bottom: 25px;
    background: #ffffff;
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.04);
    animation: sectionAppear 0.8s ease both;
}

body:not(.home-page) main > section:first-child {
    display: block;
    min-height: auto;
    background: #e7f5f3;
    padding: 40px;
}

body:not(.home-page) main h1 {
    color: #123e43;
    font-size: 36px;
    margin-bottom: 15px;
}

body:not(.home-page) main h2 {
    color: #087f79;
    font-size: 25px;
    margin-bottom: 20px;
}

body:not(.home-page) main h3 {
    color: #123e43;
    font-size: 19px;
    margin-bottom: 10px;
}

body:not(.home-page) main p {
    color: #607477;
    margin-bottom: 15px;
}

body:not(.home-page) main a {
    color: #087f79;
    text-decoration: none;
    font-weight: 600;
}

body:not(.home-page) main a:hover {
    color: #055d59;
}

/* DEPARTMENTS PAGE */

.departments-page main article,
.departments-page main > div article {
    background: white;
    padding: 25px;
    border: 1px solid #dcefeb;
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.04);
    margin-bottom: 20px;
    transition: 0.3s;
}

.departments-page main article:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0,0,0,0.08);
}

.departments-page main article h3:first-child {
    color: #087f79;
    font-size: 27px;
}

.department-btn {
    display: inline-block;
    background: #087e8b;
    color: #ffffff !important;
    padding: 18px 30px;
    border-radius: 9px;
    font-size: 18px;
    font-weight: bold;
    text-align: center;
    margin-top: 15px;
}

/* DOCTORS PAGE */

.doctors-page main article {
    background: #ffffff;
    border: 1px solid #dcefeb;
    border-radius: 12px;
    padding: 25px;
    margin-bottom: 20px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.05);
    transition: 0.3s;
}

.doctors-page main article:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 25px rgba(0,0,0,0.12);
}

.doctors-page main article h3 {
    color: #087f79;
}

.doctors-page main article a {
    display: inline-block;
    background: #087f79;
    color: white;
    padding: 10px 20px;
    border-radius: 6px;
    margin-top: 10px;
}

.doctors-page main article a:hover {
    background: #055d59;
    color: white;
}

.doctor-card img,
.doctor-photo img {
    transition: transform 0.5s ease;
}

.doctor-card:hover img {
    transform: scale(1.04);
}

/* FORMS */

.appointments-page main form,
.contact-page main form,
.quick-request-page main form,
.login-page main form,
.signup-page main form,
.forgot-page main form {
    background: white;
    padding: 35px;
    border-radius: 14px;
    border: 1px solid #dcefeb;
    box-shadow: 0 5px 20px rgba(0,0,0,0.06);
    max-width: 750px;
    margin: 25px auto;
    display: block;
    animation: formAppear 0.8s ease both;
}

@keyframes formAppear {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

main form label {
    display: block;
    color: #123e43;
    font-weight: 600;
    margin-top: 12px;
}

body:not(.home-page) main input:not([type="checkbox"]),
body:not(.home-page) main select,
body:not(.home-page) main textarea {
    display: block;
    width: 100%;
    padding: 13px;
    border: 1px solid #d3e3df;
    border-radius: 7px;
    background: #fbfefe;
    margin: 8px 0 15px;
    font-family: Arial, sans-serif;
    font-size: 14px;
}

body:not(.home-page) main input[type="checkbox"] {
    width: auto;
    display: inline-block;
    margin-right: 8px;
}

body:not(.home-page) main input:focus,
body:not(.home-page) main select:focus,
body:not(.home-page) main textarea:focus {
    outline: none;
    border-color: #087f79;
    box-shadow: 0 0 0 3px rgba(8,127,121,0.1);
}

/* ALL NORMAL BUTTONS */

body:not(.home-page) main button,
body:not(.home-page) main input[type="submit"] {
    display: inline-block;
    background: #087f79;
    color: white;
    padding: 13px 25px;
    border: none;
    border-radius: 7px;
    font-weight: bold;
    cursor: pointer;
    transition: 0.3s;
}

body:not(.home-page) main button:hover,
body:not(.home-page) main input[type="submit"]:hover {
    background: #055d59;
    transform: translateY(-3px);
}

/* SIGNUP PAGE - COMPLETE FIX */

.signup-page main {
    width: 100%;
    max-width: 100%;
    padding: 40px 20px;
}

.signup-page main > section {
    display: block !important;
    visibility: visible !important;
    opacity: 1 !important;
    max-width: 550px;
    margin: 0 auto 30px;
    padding: 35px;
    background: #ffffff;
    border-radius: 14px;
    box-shadow: 0 5px 20px rgba(0,0,0,0.06);
}

.signup-page main > section h1 {
    font-size: 32px;
    color: #123e43;
}

.signup-page main form {
    display: block !important;
    visibility: visible !important;
    opacity: 1 !important;
    width: 100%;
    max-width: 100%;
    margin: 25px auto;
    padding: 25px;
    background: white;
}

.signup-page main form label {
    display: block;
    color: #123e43;
    margin: 12px 0;
}

.signup-page main form input[type="checkbox"] {
    display: inline-block;
    width: auto;
    margin-right: 8px;
}

.signup-page main button,
.signup-page main input[type="submit"],
.signup-page main input[type="button"] {
    display: block !important;
    visibility: visible !important;
    opacity: 1 !important;
    width: 100% !important;
    min-height: 48px;
    padding: 14px !important;
    margin: 20px 0 !important;
    background: #087e8b !important;
    color: #ffffff !important;
    border: none !important;
    border-radius: 8px !important;
    font-size: 16px !important;
    font-weight: bold !important;
    cursor: pointer;
}

.signup-page main button:hover,
.signup-page main input[type="submit"]:hover {
    background: #066b76 !important;
}

.signup-page main a {
    display: inline-block !important;
    visibility: visible !important;
    opacity: 1 !important;
    color: #087e8b !important;
    text-decoration: underline !important;
    font-weight: bold;
}

.signup-page #signupMessage {
    color: #087e8b;
    font-weight: bold;
    overflow-wrap: anywhere;
}

/* LOGIN PAGE */

.login-page main form,
.forgot-page main form {
    max-width: 480px;
}

.login-page main button,
.forgot-page main button {
    width: 100%;
}

.login-page .login-button {
    width: 100%;
}

/* ABOUT PAGE */

.about-page main section {
    line-height: 1.8;
    animation: sectionAppear 0.8s ease both;
    transition: box-shadow 0.3s ease, transform 0.3s ease;
}

.about-page main section:hover {
    transform: translateY(-5px);
}

.about-page main section h2 {
    border-bottom: 2px solid #e2f2ef;
    padding-bottom: 10px;
}

.about-page .about-button {
    display: inline-block;
    transition: 0.3s;
}

.about-page .about-button:hover {
    transform: translateY(-4px);
    background: #066b75;
}

/* FAQ PAGE */

.faq-page main details {
    background: white;
    border: 1px solid #dcefeb;
    border-radius: 9px;
    padding: 18px;
    margin: 12px 0;
}

.faq-page main summary {
    color: #123e43;
    font-weight: bold;
    cursor: pointer;
}

.faq-page main details p {
    margin-top: 15px;
}

/* PRIVACY AND TERMS */

.privacy-page main section,
.terms-page main section {
    padding: 30px;
    margin-bottom: 18px;
    background: white;
    border-bottom: 1px solid #e0eeeb;
    border-radius: 8px;
    line-height: 1.8;
}

/* ANIMATIONS */

@keyframes sectionAppear {
    from {
        opacity: 0;
        transform: translateY(25px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes appointmentEntrance {
    from {
        opacity: 0;
        transform: translateY(35px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes loginEntrance {
    from {
        opacity: 0;
        transform: translateY(35px) scale(0.97);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

/* APPOINTMENTS ANIMATIONS */

.appointments-page main {
    animation: appointmentEntrance 0.9s ease both;
}

.appointments-page input,
.appointments-page select,
.appointments-page textarea {
    transition: 0.3s;
}

.appointments-page button:hover {
    transform: translateY(-4px);
}

/* FOOTER */

footer {
    background: #123e43;
    color: white;
    padding: 30px 7%;
    text-align: center;
    width: 100%;
    animation: footerAppear 1s ease both;
}

footer h2 {
    color: white;
    margin-bottom: 10px;
}

footer h3 {
    font-size: 20px;
    margin-bottom: 10px;
    color: #8de0d5;
}

footer p {
    color: #d0e4e1;
    font-size: 14px;
    margin: 8px 0;
}

footer a {
    color: white;
    text-decoration: none;
    font-size: 13px;
}

footer a:hover {
    color: #8de0d5;
}

footer hr {
    border: 0;
    border-top: 1px solid #426368;
    margin: 15px 0;
}

@keyframes footerAppear {
    from { opacity: 0; }
    to { opacity: 1; }
}

/* GENERAL HOVER EFFECTS */

button,
input[type="submit"],
.btn,
.button {
    transition: transform 0.3s ease, background-color 0.3s ease,
                box-shadow 0.3s ease;
}

button:hover,
input[type="submit"]:hover,
.btn:hover,
.button:hover {
    box-shadow: 0 7px 18px rgba(8,126,139,0.22);
}

main li {
    transition: transform 0.3s ease, color 0.3s ease;
}

main li:hover {
    transform: translateX(5px);
    color: #087e8b;
}

main img {
    transition: transform 0.4s ease;
}

/* RESPONSIVE DESIGN */

@media (max-width: 900px) {
    header {
        flex-direction: column;
        gap: 18px;
    }

    nav {
        justify-content: center;
        gap: 15px;
    }

    .home-page main > section:first-child {
        grid-template-columns: 1fr;
    }

    .home-page main > section:first-child h1 {
        font-size: 42px;
    }

    .home-page main > section:nth-child(2) > div,
    .home-page main > section:nth-child(3) > div {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 768px) {
    body:not(.home-page) main {
        padding: 25px 15px;
    }

    body:not(.home-page) main > section,
    body:not(.home-page) main > section:first-child {
        padding: 22px;
    }

    body:not(.home-page) main h1 {
        font-size: 28px;
    }

    body:not(.home-page) main h2 {
        font-size: 22px;
    }

    .appointments-page main form,
    .contact-page main form,
    .quick-request-page main form,
    .login-page main form,
    .signup-page main form,
    .forgot-page main form {
        padding: 22px;
    }
}

@media (max-width: 600px) {
    .home-page main > section:nth-child(2) > div,
    .home-page main > section:nth-child(3) > div {
        grid-template-columns: 1fr;
    }

    .home-page main > section:first-child {
        padding: 45px 6%;
    }

    .home-page main > section:first-child h1 {
        font-size: 36px;
    }

    .home-page main > section:nth-child(2),
    .home-page main > section:nth-child(3) {
        padding: 40px 6%;
    }

    .home-page main > section:nth-child(4) {
        margin: 15px 5% 40px;
        padding: 30px 15px;
    }

    .signup-page main > section {
        padding: 20px;
    }

    .signup-page main form {
        padding: 15px;
    }

    footer {
        padding: 25px 6%;
    }
}

/* ACCESSIBILITY */

@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
    }
}


        * {
            box-sizing: border-box;
        }

        body {
            margin: 0;
            font-family: 'DM Sans', sans-serif;
            color: #183b46;
            background: #f5f9f8;
        }

        /* HEADER */
        header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 18px 7%;
            background: white;
            box-shadow: 0 3px 15px rgba(0,0,0,0.06);
            position: relative;
            z-index: 10;
        }

        header h2 {
            color: #087e8b;
            margin: 0;
            font-size: 26px;
        }

        nav {
            display: flex;
            gap: 25px;
            flex-wrap: wrap;
        }

        nav a {
            text-decoration: none;
            color: #23434b;
            font-size: 14px;
            font-weight: 600;
        }

        nav a:hover,
        nav a.active {
            color: #087e8b;
        }

        /* ABOUT HERO - BACKGROUND IMAGE */
        .about-hero {
            min-height: 470px;
            display: flex;
            align-items: center;
            padding: 80px 8%;
            position: relative;
            background:
                linear-gradient(
                    90deg,
                    rgba(235, 249, 247, 0.96),
                    rgba(235, 249, 247, 0.78),
                    rgba(235, 249, 247, 0.40)
                ),
                url("https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1800&auto=format&fit=crop");
            background-size: cover;
            background-position: center;
        }

        .about-hero-content {
            max-width: 680px;
            position: relative;
            z-index: 1;
        }

        .about-tag {
            color: #087e8b;
            font-size: 13px;
            font-weight: 800;
            letter-spacing: 3px;
            margin-bottom: 18px;
        }

        .about-hero h1 {
            font-family: 'Playfair Display', serif;
            font-size: 52px;
            line-height: 1.2;
            color: #123b50;
            margin: 0 0 15px;
        }

        .about-hero h2 {
            font-family: 'Playfair Display', serif;
            color: #087e8b;
            font-size: 29px;
            margin: 0 0 20px;
        }

        .about-hero p {
            font-size: 17px;
            line-height: 1.8;
            color: #38545b;
            max-width: 570px;
        }

        .about-button {
            display: inline-block !important;
            visibility: visible !important;
            opacity: 1 !important;
            background: #087e8b !important;
            color: white !important;
            padding: 14px 25px !important;
            border-radius: 7px !important;
            font-size: 14px;
            font-weight: 700;
            text-decoration: none !important;
            margin-top: 15px;
            position: relative;
            z-index: 5;
            transition: 0.3s;
        }

        .about-button:hover {
            background: #075d68 !important;
            color: white !important;
            transform: translateY(-2px);
        }

        /* COMMON SECTION */
        .section {
            padding: 75px 8%;
        }

        .section-heading {
            text-align: center;
            margin-bottom: 40px;
        }

        .section-heading span {
            color: #087e8b;
            font-size: 13px;
            font-weight: 800;
            letter-spacing: 2px;
        }

        .section-heading h2 {
            font-family: 'Playfair Display', serif;
            color: #123b50;
            font-size: 36px;
            margin: 12px 0;
        }

        .section-heading p {
            color: #60777c;
            line-height: 1.7;
        }

        /* WHO WE ARE */
        .who-section {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 55px;
            align-items: center;
            background: white;
        }

        .who-image img {
            width: 100%;
            height: 370px;
            object-fit: cover;
            border-radius: 15px;
        }

        .who-content h2 {
            font-family: 'Playfair Display', serif;
            font-size: 34px;
            color: #123b50;
        }

        .who-content p {
            color: #60777c;
            line-height: 1.9;
            font-size: 15px;
        }

        /* MISSION AND VISION */
        .mission-section {
            background: #eaf5f3;
        }

        .mission-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 25px;
        }

        .mission-card {
            background: white;
            padding: 35px;
            border-radius: 13px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.04);
        }

        .mission-card h3 {
            font-family: 'Playfair Display', serif;
            font-size: 25px;
            color: #087e8b;
        }

        .mission-card p {
            color: #60777c;
            line-height: 1.8;
        }

        /* WHY CHOOSE US */
        .why-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 25px;
        }

        .why-card {
            background: white;
            padding: 30px;
            border-radius: 12px;
            text-align: center;
            box-shadow: 0 5px 20px rgba(0,0,0,0.05);
        }

        .why-card .icon {
            font-size: 35px;
            margin-bottom: 15px;
        }

        .why-card h3 {
            color: #123b50;
            font-size: 19px;
        }

        .why-card p {
            color: #60777c;
            line-height: 1.7;
            font-size: 14px;
        }

        /* COMMITMENT */
        .commitment {
            background:
                linear-gradient(rgba(8, 70, 77, 0.88), rgba(8, 70, 77, 0.88)),
                url("https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=1600&auto=format&fit=crop");
            background-size: cover;
            background-position: center;
            color: white;
            text-align: center;
        }

        .commitment h2 {
            font-family: 'Playfair Display', serif;
            font-size: 36px;
        }

        .commitment p {
            max-width: 750px;
            margin: auto;
            line-height: 1.9;
            color: #e1f2ef;
        }

        /* CTA */
        .about-cta {
            text-align: center;
            padding: 65px 8%;
            background: #087e8b;
            color: white;
        }

        .about-cta h2 {
            font-family: 'Playfair Display', serif;
            font-size: 34px;
            margin-top: 0;
        }

        .about-cta p {
            line-height: 1.7;
        }

        .about-cta .about-button {
            background: white !important;
            color: #087e8b !important;
        }

        .about-cta .about-button:hover {
            background: #e1f4f1 !important;
            color: #075d68 !important;
        }

        /* FOOTER */
        footer {
            background: #123b50;
            color: white;
            padding: 30px 8%;
            text-align: center;
        }

        footer p {
            margin: 7px 0;
            font-size: 13px;
            color: #d2e3e6;
        }

        /* RESPONSIVE */
        @media(max-width: 850px) {
            header {
                flex-direction: column;
                gap: 15px;
            }

            nav {
                justify-content: center;
                gap: 15px;
            }

            .who-section {
                grid-template-columns: 1fr;
            }

            .why-grid {
                grid-template-columns: repeat(2, 1fr);
            }
        }

        @media(max-width: 600px) {
            .about-hero {
                min-height: 420px;
                padding: 60px 7%;
                background-position: center;
            }

            .about-hero h1 {
                font-size: 37px;
            }

            .about-hero h2 {
                font-size: 23px;
            }

            .about-hero p {
                font-size: 15px;
            }

            .section {
                padding: 55px 7%;
            }

            .mission-grid,
            .why-grid {
                grid-template-columns: 1fr;
            }

            .section-heading h2 {
                font-size: 29px;
            }
        }
    `;function Lm(){return ne("About Us | CuraCare","about-page"),o.jsxs(o.Fragment,{children:[o.jsx("style",{children:Im})," ",o.jsxs("header",{children:[" ",o.jsx("h2",{children:"✚ CuraCare"})," ",o.jsxs("nav",{children:[" ",o.jsx(b,{to:"/",children:"Home"})," ",o.jsx(b,{className:"active",to:"/about",children:"About"})," ",o.jsx(b,{to:"/departments",children:"Departments"})," ",o.jsx(b,{to:"/doctors",children:"Doctors"})," ",o.jsx(b,{to:"/appointments",children:"Appointments"})," ",o.jsx(b,{to:"/contact",children:"Contact"})," ",o.jsx(b,{to:"/login",children:"Login"})," "]})," "]})," "," ",o.jsxs("section",{className:"about-hero",children:[" ",o.jsxs("div",{className:"about-hero-content",children:[" ",o.jsx("div",{className:"about-tag",children:"GET TO KNOW US"})," ",o.jsx("h1",{children:"About CuraCare"})," ",o.jsx("h2",{children:"Care Beyond Expectations."})," ",o.jsx("p",{children:" Providing quality healthcare with compassion, trust and excellence. At CuraCare, we are committed to making every patient's healthcare journey comfortable, caring and reliable. "})," ",o.jsx(b,{className:"about-button",to:"/appointments",children:" Book an Appointment → "})," "]})," "]})," "," ",o.jsxs("section",{className:"section who-section",children:[" ",o.jsxs("div",{className:"who-image",children:[" ",o.jsx("img",{src:"https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&auto=format&fit=crop",alt:"Healthcare professionals at CuraCare"})," "]})," ",o.jsxs("div",{className:"who-content",children:[" ",o.jsx("div",{className:"about-tag",children:"WHO WE ARE"})," ",o.jsx("h2",{children:"Dedicated to Your Health and Well-being"})," ",o.jsx("p",{children:" CuraCare is a healthcare platform focused on providing quality medical services with compassion and professionalism. We believe that every individual deserves access to reliable healthcare. "})," ",o.jsx("p",{children:" Our experienced medical professionals and patient-focused approach help create a comfortable environment where patients feel valued, supported and cared for. "})," "]})," "]})," "," ",o.jsxs("section",{className:"section mission-section",children:[" ",o.jsxs("div",{className:"section-heading",children:[" ",o.jsx("span",{children:"OUR PURPOSE"})," ",o.jsx("h2",{children:"Our Mission & Vision"})," ",o.jsx("p",{children:"Guided by care, driven by excellence."})," "]})," ",o.jsxs("div",{className:"mission-grid",children:[" ",o.jsxs("div",{className:"mission-card",children:[" ",o.jsx("h3",{children:"Our Mission"})," ",o.jsx("p",{children:" To provide accessible, compassionate and high-quality healthcare services while ensuring patient safety, comfort and satisfaction. "})," "]})," ",o.jsxs("div",{className:"mission-card",children:[" ",o.jsx("h3",{children:"Our Vision"})," ",o.jsx("p",{children:" To become a trusted healthcare destination known for medical excellence, innovation and a caring approach towards every patient. "})," "]})," "]})," "]})," "," ",o.jsxs("section",{className:"section",children:[" ",o.jsxs("div",{className:"section-heading",children:[" ",o.jsx("span",{children:"WHY CURACARE"})," ",o.jsx("h2",{children:"Why Choose Us?"})," ",o.jsx("p",{children:"Making healthcare better through trust and dedication."})," "]})," ",o.jsxs("div",{className:"why-grid",children:[" ",o.jsxs("div",{className:"why-card",children:[" ",o.jsx("div",{className:"icon",children:"🩺"})," ",o.jsx("h3",{children:"Expert Doctors"})," ",o.jsx("p",{children:" Skilled and experienced medical professionals dedicated to providing quality treatment. "})," "]})," ",o.jsxs("div",{className:"why-card",children:[" ",o.jsx("div",{className:"icon",children:"❤️"})," ",o.jsx("h3",{children:"Patient-Centred Care"})," ",o.jsx("p",{children:" We prioritize patient comfort, trust and individual healthcare needs. "})," "]})," ",o.jsxs("div",{className:"why-card",children:[" ",o.jsx("div",{className:"icon",children:"🏥"})," ",o.jsx("h3",{children:"Modern Facilities"})," ",o.jsx("p",{children:" A comfortable healthcare environment supported by modern medical facilities. "})," "]})," "]})," "]})," "," ",o.jsxs("section",{className:"section commitment",children:[" ",o.jsx("h2",{children:"Our Commitment to You"})," ",o.jsx("p",{children:" At CuraCare, your health is our priority. We are committed to delivering dependable healthcare with kindness, respect and professional excellence. Every patient matters, and every step of your healthcare journey deserves our attention. "})," "]})," "," ",o.jsxs("section",{className:"about-cta",children:[" ",o.jsx("h2",{children:"Your Health Deserves the Best Care"})," ",o.jsx("p",{children:" Take the first step towards better health. Schedule your appointment with CuraCare today. "})," ",o.jsx(b,{className:"about-button",to:"/appointments",children:" Book an Appointment → "})," "]})," "," ",o.jsxs("footer",{children:[" ",o.jsx("h3",{children:"✚ CuraCare"})," ",o.jsx("p",{children:"Care Beyond Expectations."})," ",o.jsx("p",{children:"© 2026 CuraCare. All Rights Reserved."})," "]})," "]})}const _m=`
/* =========================================
   CURACARE HOSPITAL WEBSITE
   COMPLETE STYLESHEET
========================================= */

/* RESET */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, Helvetica, sans-serif;
    background: #f4faf9;
    color: #263b45;
    line-height: 1.6;
    animation: pageEntrance 0.7s ease both;
}

@keyframes pageEntrance {
    from { opacity: 0; }
    to { opacity: 1; }
}

/* HEADER */

header {
    background: #ffffff;
    min-height: 85px;
    padding: 15px 7%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    box-shadow: 0 3px 15px rgba(0,0,0,0.06);
    position: relative;
    z-index: 10;
    animation: headerDrop 0.8s ease both;
}

@keyframes headerDrop {
    from {
        opacity: 0;
        transform: translateY(-25px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

header h2 {
    color: #087e8b;
    font-size: 28px;
    font-weight: bold;
}

nav {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 27px;
}

nav a {
    color: #263b45;
    text-decoration: none;
    font-size: 15px;
    font-weight: 600;
    display: inline-block;
    position: relative;
    transition: 0.3s;
}

nav a:hover {
    color: #087e8b;
    transform: translateY(-2px);
}

/* MAIN */

main {
    width: 100%;
}

main h1 {
    animation: headingAppear 0.9s ease both;
}

@keyframes headingAppear {
    from {
        opacity: 0;
        transform: translateY(25px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* HOME PAGE HERO */

.home-page main > section:first-child {
    background: #e7f5f3;
    padding: 75px 7%;
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 50px;
    min-height: 440px;
}

.home-page main > section:first-child h1 {
    font-size: 55px;
    line-height: 1.15;
    color: #123e43;
    margin-bottom: 20px;
}

.home-page main > section:first-child p {
    font-size: 19px;
    color: #52676b;
    margin-bottom: 28px;
}

.home-page main > section:first-child img {
    width: 100%;
    max-width: 520px;
    height: 300px;
    object-fit: cover;
    border-radius: 18px;
}

.home-page main > section:first-child a {
    display: inline-block;
    background: #087f79;
    color: white;
    padding: 13px 28px;
    border-radius: 7px;
    text-decoration: none;
    font-weight: bold;
}

.home-page main > section:first-child a:hover {
    background: #065d59;
}

.home-page main > section:nth-child(2),
.home-page main > section:nth-child(3) {
    padding: 65px 7%;
}

.home-page main > section:nth-child(2) > h2,
.home-page main > section:nth-child(3) > h2 {
    text-align: center;
    color: #123e43;
    font-size: 32px;
    margin-bottom: 35px;
}

/* HOME DEPARTMENT AND DOCTOR CARDS */

.home-page main > section:nth-child(2) > div,
.home-page main > section:nth-child(3) > div {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 22px;
}

.home-page main article {
    background: #ffffff;
    padding: 28px;
    border-radius: 12px;
    border: 1px solid #e0efec;
    box-shadow: 0 5px 18px rgba(0,0,0,0.04);
    transition: 0.3s;
}

.home-page main article:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0,0,0,0.09);
}

/* HOME APPOINTMENT BANNER */

.home-page main > section:nth-child(4) {
    background: #087f79;
    margin: 20px 7% 65px;
    padding: 45px;
    border-radius: 14px;
    text-align: center;
    color: white;
}

.home-page main > section:nth-child(4) h2 {
    color: white;
    font-size: 30px;
    margin-bottom: 10px;
}

.home-page main > section:nth-child(4) a {
    display: inline-block;
    background: white;
    color: #087f79;
    padding: 12px 28px;
    border-radius: 6px;
    text-decoration: none;
    font-weight: bold;
}

/* OTHER WEBSITE PAGES */

body:not(.home-page) {
    background: #f4faf9;
}

body:not(.home-page) main {
    width: 100%;
    max-width: 1200px;
    margin: auto;
    padding: 45px 30px;
}

body:not(.home-page) main > section {
    display: block;
    min-height: auto;
    padding: 30px;
    margin-bottom: 25px;
    background: #ffffff;
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.04);
    animation: sectionAppear 0.8s ease both;
}

body:not(.home-page) main > section:first-child {
    display: block;
    min-height: auto;
    background: #e7f5f3;
    padding: 40px;
}

body:not(.home-page) main h1 {
    color: #123e43;
    font-size: 36px;
    margin-bottom: 15px;
}

body:not(.home-page) main h2 {
    color: #087f79;
    font-size: 25px;
    margin-bottom: 20px;
}

body:not(.home-page) main h3 {
    color: #123e43;
    font-size: 19px;
    margin-bottom: 10px;
}

body:not(.home-page) main p {
    color: #607477;
    margin-bottom: 15px;
}

body:not(.home-page) main a {
    color: #087f79;
    text-decoration: none;
    font-weight: 600;
}

body:not(.home-page) main a:hover {
    color: #055d59;
}

/* DEPARTMENTS PAGE */

.departments-page main article,
.departments-page main > div article {
    background: white;
    padding: 25px;
    border: 1px solid #dcefeb;
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.04);
    margin-bottom: 20px;
    transition: 0.3s;
}

.departments-page main article:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0,0,0,0.08);
}

.departments-page main article h3:first-child {
    color: #087f79;
    font-size: 27px;
}

.department-btn {
    display: inline-block;
    background: #087e8b;
    color: #ffffff !important;
    padding: 18px 30px;
    border-radius: 9px;
    font-size: 18px;
    font-weight: bold;
    text-align: center;
    margin-top: 15px;
}

/* DOCTORS PAGE */

.doctors-page main article {
    background: #ffffff;
    border: 1px solid #dcefeb;
    border-radius: 12px;
    padding: 25px;
    margin-bottom: 20px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.05);
    transition: 0.3s;
}

.doctors-page main article:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 25px rgba(0,0,0,0.12);
}

.doctors-page main article h3 {
    color: #087f79;
}

.doctors-page main article a {
    display: inline-block;
    background: #087f79;
    color: white;
    padding: 10px 20px;
    border-radius: 6px;
    margin-top: 10px;
}

.doctors-page main article a:hover {
    background: #055d59;
    color: white;
}

.doctor-card img,
.doctor-photo img {
    transition: transform 0.5s ease;
}

.doctor-card:hover img {
    transform: scale(1.04);
}

/* FORMS */

.appointments-page main form,
.contact-page main form,
.quick-request-page main form,
.login-page main form,
.signup-page main form,
.forgot-page main form {
    background: white;
    padding: 35px;
    border-radius: 14px;
    border: 1px solid #dcefeb;
    box-shadow: 0 5px 20px rgba(0,0,0,0.06);
    max-width: 750px;
    margin: 25px auto;
    display: block;
    animation: formAppear 0.8s ease both;
}

@keyframes formAppear {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

main form label {
    display: block;
    color: #123e43;
    font-weight: 600;
    margin-top: 12px;
}

body:not(.home-page) main input:not([type="checkbox"]),
body:not(.home-page) main select,
body:not(.home-page) main textarea {
    display: block;
    width: 100%;
    padding: 13px;
    border: 1px solid #d3e3df;
    border-radius: 7px;
    background: #fbfefe;
    margin: 8px 0 15px;
    font-family: Arial, sans-serif;
    font-size: 14px;
}

body:not(.home-page) main input[type="checkbox"] {
    width: auto;
    display: inline-block;
    margin-right: 8px;
}

body:not(.home-page) main input:focus,
body:not(.home-page) main select:focus,
body:not(.home-page) main textarea:focus {
    outline: none;
    border-color: #087f79;
    box-shadow: 0 0 0 3px rgba(8,127,121,0.1);
}

/* ALL NORMAL BUTTONS */

body:not(.home-page) main button,
body:not(.home-page) main input[type="submit"] {
    display: inline-block;
    background: #087f79;
    color: white;
    padding: 13px 25px;
    border: none;
    border-radius: 7px;
    font-weight: bold;
    cursor: pointer;
    transition: 0.3s;
}

body:not(.home-page) main button:hover,
body:not(.home-page) main input[type="submit"]:hover {
    background: #055d59;
    transform: translateY(-3px);
}

/* SIGNUP PAGE - COMPLETE FIX */

.signup-page main {
    width: 100%;
    max-width: 100%;
    padding: 40px 20px;
}

.signup-page main > section {
    display: block !important;
    visibility: visible !important;
    opacity: 1 !important;
    max-width: 550px;
    margin: 0 auto 30px;
    padding: 35px;
    background: #ffffff;
    border-radius: 14px;
    box-shadow: 0 5px 20px rgba(0,0,0,0.06);
}

.signup-page main > section h1 {
    font-size: 32px;
    color: #123e43;
}

.signup-page main form {
    display: block !important;
    visibility: visible !important;
    opacity: 1 !important;
    width: 100%;
    max-width: 100%;
    margin: 25px auto;
    padding: 25px;
    background: white;
}

.signup-page main form label {
    display: block;
    color: #123e43;
    margin: 12px 0;
}

.signup-page main form input[type="checkbox"] {
    display: inline-block;
    width: auto;
    margin-right: 8px;
}

.signup-page main button,
.signup-page main input[type="submit"],
.signup-page main input[type="button"] {
    display: block !important;
    visibility: visible !important;
    opacity: 1 !important;
    width: 100% !important;
    min-height: 48px;
    padding: 14px !important;
    margin: 20px 0 !important;
    background: #087e8b !important;
    color: #ffffff !important;
    border: none !important;
    border-radius: 8px !important;
    font-size: 16px !important;
    font-weight: bold !important;
    cursor: pointer;
}

.signup-page main button:hover,
.signup-page main input[type="submit"]:hover {
    background: #066b76 !important;
}

.signup-page main a {
    display: inline-block !important;
    visibility: visible !important;
    opacity: 1 !important;
    color: #087e8b !important;
    text-decoration: underline !important;
    font-weight: bold;
}

.signup-page #signupMessage {
    color: #087e8b;
    font-weight: bold;
    overflow-wrap: anywhere;
}

/* LOGIN PAGE */

.login-page main form,
.forgot-page main form {
    max-width: 480px;
}

.login-page main button,
.forgot-page main button {
    width: 100%;
}

.login-page .login-button {
    width: 100%;
}

/* ABOUT PAGE */

.about-page main section {
    line-height: 1.8;
    animation: sectionAppear 0.8s ease both;
    transition: box-shadow 0.3s ease, transform 0.3s ease;
}

.about-page main section:hover {
    transform: translateY(-5px);
}

.about-page main section h2 {
    border-bottom: 2px solid #e2f2ef;
    padding-bottom: 10px;
}

.about-page .about-button {
    display: inline-block;
    transition: 0.3s;
}

.about-page .about-button:hover {
    transform: translateY(-4px);
    background: #066b75;
}

/* FAQ PAGE */

.faq-page main details {
    background: white;
    border: 1px solid #dcefeb;
    border-radius: 9px;
    padding: 18px;
    margin: 12px 0;
}

.faq-page main summary {
    color: #123e43;
    font-weight: bold;
    cursor: pointer;
}

.faq-page main details p {
    margin-top: 15px;
}

/* PRIVACY AND TERMS */

.privacy-page main section,
.terms-page main section {
    padding: 30px;
    margin-bottom: 18px;
    background: white;
    border-bottom: 1px solid #e0eeeb;
    border-radius: 8px;
    line-height: 1.8;
}

/* ANIMATIONS */

@keyframes sectionAppear {
    from {
        opacity: 0;
        transform: translateY(25px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes appointmentEntrance {
    from {
        opacity: 0;
        transform: translateY(35px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes loginEntrance {
    from {
        opacity: 0;
        transform: translateY(35px) scale(0.97);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

/* APPOINTMENTS ANIMATIONS */

.appointments-page main {
    animation: appointmentEntrance 0.9s ease both;
}

.appointments-page input,
.appointments-page select,
.appointments-page textarea {
    transition: 0.3s;
}

.appointments-page button:hover {
    transform: translateY(-4px);
}

/* FOOTER */

footer {
    background: #123e43;
    color: white;
    padding: 30px 7%;
    text-align: center;
    width: 100%;
    animation: footerAppear 1s ease both;
}

footer h2 {
    color: white;
    margin-bottom: 10px;
}

footer h3 {
    font-size: 20px;
    margin-bottom: 10px;
    color: #8de0d5;
}

footer p {
    color: #d0e4e1;
    font-size: 14px;
    margin: 8px 0;
}

footer a {
    color: white;
    text-decoration: none;
    font-size: 13px;
}

footer a:hover {
    color: #8de0d5;
}

footer hr {
    border: 0;
    border-top: 1px solid #426368;
    margin: 15px 0;
}

@keyframes footerAppear {
    from { opacity: 0; }
    to { opacity: 1; }
}

/* GENERAL HOVER EFFECTS */

button,
input[type="submit"],
.btn,
.button {
    transition: transform 0.3s ease, background-color 0.3s ease,
                box-shadow 0.3s ease;
}

button:hover,
input[type="submit"]:hover,
.btn:hover,
.button:hover {
    box-shadow: 0 7px 18px rgba(8,126,139,0.22);
}

main li {
    transition: transform 0.3s ease, color 0.3s ease;
}

main li:hover {
    transform: translateX(5px);
    color: #087e8b;
}

main img {
    transition: transform 0.4s ease;
}

/* RESPONSIVE DESIGN */

@media (max-width: 900px) {
    header {
        flex-direction: column;
        gap: 18px;
    }

    nav {
        justify-content: center;
        gap: 15px;
    }

    .home-page main > section:first-child {
        grid-template-columns: 1fr;
    }

    .home-page main > section:first-child h1 {
        font-size: 42px;
    }

    .home-page main > section:nth-child(2) > div,
    .home-page main > section:nth-child(3) > div {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 768px) {
    body:not(.home-page) main {
        padding: 25px 15px;
    }

    body:not(.home-page) main > section,
    body:not(.home-page) main > section:first-child {
        padding: 22px;
    }

    body:not(.home-page) main h1 {
        font-size: 28px;
    }

    body:not(.home-page) main h2 {
        font-size: 22px;
    }

    .appointments-page main form,
    .contact-page main form,
    .quick-request-page main form,
    .login-page main form,
    .signup-page main form,
    .forgot-page main form {
        padding: 22px;
    }
}

@media (max-width: 600px) {
    .home-page main > section:nth-child(2) > div,
    .home-page main > section:nth-child(3) > div {
        grid-template-columns: 1fr;
    }

    .home-page main > section:first-child {
        padding: 45px 6%;
    }

    .home-page main > section:first-child h1 {
        font-size: 36px;
    }

    .home-page main > section:nth-child(2),
    .home-page main > section:nth-child(3) {
        padding: 40px 6%;
    }

    .home-page main > section:nth-child(4) {
        margin: 15px 5% 40px;
        padding: 30px 15px;
    }

    .signup-page main > section {
        padding: 20px;
    }

    .signup-page main form {
        padding: 15px;
    }

    footer {
        padding: 25px 6%;
    }
}

/* ACCESSIBILITY */

@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
    }
}


.departments-page {
    margin: 0;
    font-family: 'DM Sans', sans-serif;
    background: #f4f9f8;
    color: #123b50;
}

.departments-page header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 18px 7%;
    background: white;
    box-shadow: 0 3px 15px rgba(0,0,0,0.07);
    position: relative;
    z-index: 10;
}

.departments-page header h2 {
    color: #087e8b;
    margin: 0;
}

.departments-page nav {
    display: flex;
    gap: 25px;
    flex-wrap: wrap;
}

.departments-page nav a {
    text-decoration: none;
    color: #123b50;
    font-weight: 600;
}

.departments-page nav a:hover {
    color: #087e8b;
}

.department-hero {
    min-height: 350px;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 60px 20px;
    background:
        linear-gradient(rgba(8,54,66,0.70), rgba(8,54,66,0.65)),
        url("https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1800&auto=format&fit=crop") center/cover no-repeat;
    color: white;
}

.department-hero h1 {
    font-family: 'Playfair Display', serif;
    font-size: 48px;
    margin: 0 0 15px;
}

.department-hero p {
    font-size: 18px;
    max-width: 650px;
    margin: auto;
    line-height: 1.7;
}

.department-intro {
    text-align: center;
    padding: 65px 20px 45px;
    background:
        linear-gradient(rgba(244,249,248,0.88), rgba(244,249,248,0.90)),
        url("https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1500&auto=format&fit=crop") center/cover no-repeat;
}

.department-intro h2 {
    font-family: 'Playfair Display', serif;
    font-size: 35px;
    margin: 0 0 12px;
}

.department-intro p {
    max-width: 750px;
    margin: auto;
    line-height: 1.8;
    color: #526b75;
}

.department-search {
    text-align: center;
    padding: 25px 20px 40px;
    background:
        linear-gradient(rgba(235,246,244,0.88), rgba(235,246,244,0.92)),
        url("https://images.unsplash.com/photo-1551076805-e1869033e561?w=1500&auto=format&fit=crop") center/cover no-repeat;
}

.department-search input {
    width: min(500px, 90%);
    padding: 16px 20px;
    border: 1px solid #c8dddd;
    border-radius: 30px;
    font-size: 15px;
    outline: none;
    font-family: inherit;
    box-shadow: 0 5px 20px rgba(0,0,0,0.07);
}

.department-search input:focus {
    border-color: #087e8b;
}

.department-list {
    padding: 55px 7% 75px;
    background:
        linear-gradient(rgba(245,250,249,0.91), rgba(245,250,249,0.93)),
        url("https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1800&auto=format&fit=crop") center/cover fixed no-repeat;
}

.department-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 28px;
    max-width: 1250px;
    margin: auto;
}

.department-card {
    background: rgba(255,255,255,0.96);
    border-radius: 18px;
    overflow: hidden;
    box-shadow: 0 8px 28px rgba(18,59,80,0.10);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.department-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 14px 35px rgba(18,59,80,0.16);
}

.department-card img {
    width: 100%;
    height: 210px;
    object-fit: cover;
    display: block;
    background: #e6f1ef;
}

.department-card-content {
    padding: 25px;
}

.department-card h3 {
    font-family: 'Playfair Display', serif;
    font-size: 23px;
    margin: 0 0 12px;
}

.department-card p {
    color: #607780;
    line-height: 1.7;
    min-height: 78px;
    margin-bottom: 20px;
}

.department-card a {
    display: inline-block;
    padding: 11px 20px;
    background: #087e8b;
    color: white;
    text-decoration: none;
    border-radius: 25px;
    font-weight: 700;
    font-size: 14px;
}

.department-card a:hover {
    background: #075d68;
}

.no-results {
    display: none;
    text-align: center;
    color: #526b75;
    font-weight: 600;
    padding: 30px;
}

.department-cta {
    text-align: center;
    padding: 75px 20px;
    color: white;
    background:
        linear-gradient(rgba(7,66,77,0.82), rgba(7,66,77,0.82)),
        url("https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=1800&auto=format&fit=crop") center/cover no-repeat;
}

.department-cta h2 {
    font-family: 'Playfair Display', serif;
    font-size: 36px;
    margin: 0 0 15px;
}

.department-cta p {
    font-size: 17px;
    margin-bottom: 25px;
}

.department-cta a {
    display: inline-block;
    background: white;
    color: #087e8b;
    padding: 14px 28px;
    border-radius: 30px;
    text-decoration: none;
    font-weight: 700;
}

.department-cta a:hover {
    background: #e6f4f2;
}

.departments-page footer {
    background: #123b50;
    color: white;
    text-align: center;
    padding: 25px 15px;
}

.departments-page footer p {
    margin: 5px;
}

@media (max-width: 900px) {
    .department-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .departments-page header {
        flex-direction: column;
        gap: 15px;
    }

    .departments-page nav {
        justify-content: center;
        gap: 15px;
    }
}

@media (max-width: 600px) {
    .department-grid {
        grid-template-columns: 1fr;
    }

    .department-hero h1 {
        font-size: 36px;
    }

    .department-intro h2,
    .department-cta h2 {
        font-size: 29px;
    }

    .department-list {
        background-attachment: scroll;
    }
}
`,dc={appointmentForm:["statusMessage","Appointment request received! Reference ID: "],signupForm:["signupMessage","Account details collected successfully! Your User ID is: "],loginForm:["loginMessage","Login form submitted successfully! Request ID: "]};function Bt(l){l.preventDefault();const d=l.currentTarget;if(!dc[d.id])return;const[p,f]=dc[d.id],y=document.getElementById(p),w=new FormData(d);if(y.hidden=!1,d.id==="signupForm"&&w.get("password")!==w.get("confirm-password")){y.textContent="Passwords do not match.";return}y.textContent=f+crypto.randomUUID(),d.reset()}function Fm(l){const d=l.currentTarget.value.toLowerCase().trim();let p=0;document.querySelectorAll(".department-card").forEach(f=>{const w=["h3","p"].map(k=>f.querySelector(k).textContent.toLowerCase()).some(k=>k.includes(d));f.style.display=w?"":"none",w&&p++}),document.getElementById("noResults").style.display=p===0?"block":"none"}function Ym(){return ne("Departments | CuraCare","departments-page"),o.jsxs(o.Fragment,{children:[o.jsx("style",{children:_m})," ",o.jsxs("header",{children:[" ",o.jsx("h2",{children:"✚ CuraCare"})," ",o.jsxs("nav",{children:[" ",o.jsx(b,{to:"/",children:"Home"})," ",o.jsx(b,{to:"/about",children:"About"})," ",o.jsx(b,{to:"/departments",children:"Departments"})," ",o.jsx(b,{to:"/doctors",children:"Doctors"})," ",o.jsx(b,{to:"/appointments",children:"Appointments"})," ",o.jsx(b,{to:"/contact",children:"Contact"})," ",o.jsx(b,{to:"/login",children:"Login"})," "]})," "]})," ",o.jsxs("section",{className:"department-hero",children:[" ",o.jsxs("div",{children:[" ",o.jsx("h1",{children:"Our Departments"})," ",o.jsx("p",{children:"Comprehensive healthcare services delivered by experienced specialists with compassion, care and excellence."})," "]})," "]})," ",o.jsxs("section",{className:"department-intro",children:[" ",o.jsx("h2",{children:"Explore Our Medical Departments"})," ",o.jsx("p",{children:" At CuraCare, we bring together skilled doctors, modern facilities and patient-focused care across multiple medical specialties. Explore our departments and find the right care for your needs. "})," "]})," ",o.jsxs("section",{className:"department-search",children:[" ",o.jsx("input",{type:"text",id:"departmentSearch",placeholder:"Search for a department...","aria-label":"Search departments",onInput:Fm})," "]})," ",o.jsxs("section",{className:"department-list",children:[" ",o.jsxs("div",{className:"department-grid",id:"departmentGrid",children:[" ",o.jsxs("div",{className:"department-card",children:[" ",o.jsx("img",{src:"https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=900&auto=format&fit=crop",alt:"Cardiology"})," ",o.jsxs("div",{className:"department-card-content",children:[" ",o.jsx("h3",{children:"Cardiology"})," ",o.jsx("p",{children:"Specialized care for heart health, cardiovascular conditions and prevention through expert diagnosis and treatment."})," ",o.jsx(b,{to:"/doctors",children:"View Doctors"})," "]})," "]})," ",o.jsxs("div",{className:"department-card",children:[" ",o.jsx("img",{src:"https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=900&auto=format&fit=crop",alt:"Neurology"})," ",o.jsxs("div",{className:"department-card-content",children:[" ",o.jsx("h3",{children:"Neurology"})," ",o.jsx("p",{children:"Expert diagnosis and treatment for disorders affecting the brain, spinal cord, nerves and nervous system."})," ",o.jsx(b,{to:"/doctors",children:"View Doctors"})," "]})," "]})," ",o.jsxs("div",{className:"department-card",children:[" ",o.jsx("img",{src:"https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=900&auto=format&fit=crop",alt:"Orthopedics"})," ",o.jsxs("div",{className:"department-card-content",children:[" ",o.jsx("h3",{children:"Orthopedics"})," ",o.jsx("p",{children:"Complete bone, joint and muscle care, including injury management, mobility support and orthopedic treatment."})," ",o.jsx(b,{to:"/doctors",children:"View Doctors"})," "]})," "]})," ",o.jsxs("div",{className:"department-card",children:[" ",o.jsx("img",{src:"https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=900&auto=format&fit=crop",alt:"Dermatology"})," ",o.jsxs("div",{className:"department-card-content",children:[" ",o.jsx("h3",{children:"Dermatology"})," ",o.jsx("p",{children:"Professional care for skin, hair and nail conditions with personalized treatment and guidance."})," ",o.jsx(b,{to:"/doctors",children:"View Doctors"})," "]})," "]})," "," ",o.jsxs("div",{className:"department-card",children:[" ",o.jsx("img",{src:"https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=900&auto=format&fit=crop",alt:"Pediatric healthcare and child care",loading:"lazy",onError:l=>{l.currentTarget.onerror=null,l.currentTarget.src="https://images.unsplash.com/photo-1584515933487-779824d29309?w=900&auto=format&fit=crop"}})," ",o.jsxs("div",{className:"department-card-content",children:[" ",o.jsx("h3",{children:"Pediatrics"})," ",o.jsx("p",{children:"Compassionate healthcare for infants, children and adolescents, supporting their healthy growth and development."})," ",o.jsx(b,{to:"/doctors",children:"View Doctors"})," "]})," "]})," ",o.jsxs("div",{className:"department-card",children:[" ",o.jsx("img",{src:"https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&auto=format&fit=crop",alt:"Pharmacy"})," ",o.jsxs("div",{className:"department-card-content",children:[" ",o.jsx("h3",{children:"Pharmacy"})," ",o.jsx("p",{children:"Reliable medication support and prescription services to help patients manage their healthcare needs."})," ",o.jsx(b,{to:"/appointments",children:"Book Appointment"})," "]})," "]})," "]})," ",o.jsx("p",{className:"no-results",id:"noResults",children:"No departments found. Try another search."})," "]})," ",o.jsxs("section",{className:"department-cta",children:[" ",o.jsx("h2",{children:"Your Health Deserves Expert Care"})," ",o.jsx("p",{children:"Connect with our specialists and take the next step towards better health."})," ",o.jsx(b,{to:"/appointments",children:"Book an Appointment"})," "]})," ",o.jsxs("footer",{children:[" ",o.jsx("h3",{children:"✚ CuraCare"})," ",o.jsx("p",{children:"Care Beyond Expectations."})," ",o.jsx("p",{children:"© 2026 CuraCare. All Rights Reserved."})," "]})," "," "]})}const Um=`
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: 'DM Sans', Arial, sans-serif;
    background: #f5f9f8;
    color: #123b50;
}

/* HEADER */
header {
    background: white;
    padding: 18px 6%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 15px;
    box-shadow: 0 3px 12px rgba(0,0,0,0.05);
}

.logo {
    color: #087e8b;
    font-size: 27px;
    font-weight: 800;
}

nav {
    display: flex;
    gap: 20px;
    flex-wrap: wrap;
}

nav a {
    text-decoration: none;
    color: #123b50;
    font-size: 14px;
    font-weight: 700;
    transition: 0.3s;
}

nav a:hover,
nav a.active {
    color: #087e8b;
}

nav a::after {
    content: "";
    display: block;
    width: 0;
    height: 2px;
    background: #087e8b;
    transition: width 0.3s;
}

nav a:hover::after,
nav a.active::after {
    width: 100%;
}

/* HERO */
.doctor-hero {
    background:
        linear-gradient(rgba(230,245,242,0.88), rgba(230,245,242,0.90)),
        url("https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=80");
    background-size: cover;
    background-position: center;
    text-align: center;
    padding: 65px 20px;
}

.hero-label {
    color: #087e8b;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 2.5px;
    margin-bottom: 12px;
}

.doctor-hero h1 {
    font-family: 'Playfair Display', Georgia, serif;
    font-size: clamp(34px, 5vw, 45px);
    margin-bottom: 15px;
    color: #123b50;
}

.doctor-hero p {
    color: #526575;
    font-size: 16px;
    line-height: 1.8;
}

/* HIGHLIGHTS */
.doctor-highlights {
    max-width: 1050px;
    margin: 30px auto;
    padding: 0 20px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 18px;
}

.highlight-item {
    background: white;
    padding: 20px;
    border: 1px solid #e1eeeb;
    border-radius: 10px;
    text-align: center;
    box-shadow: 0 3px 12px rgba(0,0,0,0.04);
}

.highlight-item i {
    color: #087e8b;
    font-size: 23px;
    margin-bottom: 10px;
}

.highlight-item h3 {
    font-size: 15px;
    margin: 5px 0;
    color: #123b50;
}

.highlight-item p {
    font-size: 12px;
    color: #71818a;
}

/* SECTION HEADING */
.section-heading {
    text-align: center;
    padding: 35px 20px 15px;
}

.section-heading h2 {
    font-family: 'Playfair Display', Georgia, serif;
    color: #123b50;
    font-size: 30px;
    margin-bottom: 10px;
}

.section-heading p {
    color: #71818a;
    font-size: 14px;
    line-height: 1.7;
}

/* DOCTOR GRID */
.doctor-container {
    width: 90%;
    max-width: 1250px;
    margin: 30px auto 65px;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 23px;
}

.doctor-card {
    background: white;
    border-radius: 12px;
    overflow: hidden;
    border: 1px solid #e1eeeb;
    box-shadow: 0 4px 14px rgba(0,0,0,0.05);
    text-align: center;
    transition: 0.3s;
}

.doctor-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 9px 22px rgba(0,0,0,0.09);
}

/* DOCTOR IMAGE */
.doctor-image {
    width: 100%;
    height: 220px;
    background: #e6f5f2;
    overflow: hidden;
    position: relative;
}

.doctor-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
    display: block;
    transition: transform 0.4s;
}

.doctor-card:hover .doctor-image img {
    transform: scale(1.04);
}

.doctor-image:empty::after {
    content: "\\f0f0";
    font-family: "Font Awesome 6 Free";
    font-weight: 900;
    font-size: 48px;
    color: #8abbb5;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}

/* DOCTOR DETAILS */
.doctor-info {
    padding: 20px 14px 22px;
}

.doctor-info h3 {
    color: #123b50;
    font-size: 17px;
    font-weight: 800;
    margin-bottom: 10px;
}

.speciality {
    color: #087e8b;
    font-size: 14px;
    font-weight: 700;
    margin-bottom: 9px;
}

.speciality i {
    margin-right: 6px;
}

.experience {
    color: #71818a;
    font-size: 13px;
    margin-bottom: 17px;
}

.experience i {
    margin-right: 5px;
    color: #087e8b;
}

.book-btn {
    display: inline-block;
    background: #087e8b;
    color: white;
    padding: 11px 17px;
    border-radius: 7px;
    text-decoration: none;
    font-size: 12px;
    font-weight: 700;
    transition: 0.3s;
}

.book-btn:hover {
    background: #066873;
    transform: translateY(-2px);
}

/* CTA */
.doctor-cta {
    background: #e6f5f2;
    text-align: center;
    padding: 50px 20px;
}

.doctor-cta h2 {
    font-family: 'Playfair Display', Georgia, serif;
    color: #123b50;
    font-size: 29px;
    margin-bottom: 12px;
}

.doctor-cta p {
    color: #526575;
    font-size: 15px;
    margin-bottom: 20px;
    line-height: 1.7;
}

.doctor-cta a {
    display: inline-block;
    background: #087e8b;
    color: white;
    padding: 13px 23px;
    border-radius: 7px;
    text-decoration: none;
    font-weight: 700;
    font-size: 14px;
    transition: 0.3s;
}

.doctor-cta a:hover {
    background: #066873;
    transform: translateY(-2px);
}

/* FOOTER */
footer {
    background: #123b3d;
    color: white;
    padding: 30px 20px;
    text-align: center;
    line-height: 1.9;
}

footer h2 {
    color: #8de0d5;
    font-size: 21px;
    margin-bottom: 7px;
}

footer p {
    color: #d2e5e2;
    font-size: 13px;
}

/* RESPONSIVE */
@media(max-width: 1000px) {
    .doctor-container {
        grid-template-columns: repeat(3, 1fr);
    }
}

@media(max-width: 750px) {
    header {
        justify-content: center;
        text-align: center;
    }

    nav {
        justify-content: center;
        gap: 13px;
    }

    .doctor-container {
        grid-template-columns: repeat(2, 1fr);
    }

    .doctor-highlights {
        grid-template-columns: 1fr;
    }
}

@media(max-width: 480px) {
    .doctor-container {
        grid-template-columns: 1fr;
    }

    .doctor-image {
        height: 260px;
    }

    .doctor-hero {
        padding: 50px 18px;
    }
}

@media(prefers-reduced-motion: reduce) {
    *, *::before, *::after {
        animation: none !important;
        transition: none !important;
        scroll-behavior: auto !important;
    }
}
`;function Bm(){return ne("Our Doctors | CuraCare",""),o.jsxs(o.Fragment,{children:[o.jsx("style",{children:Um})," ",o.jsxs("header",{children:[" ",o.jsx("div",{className:"logo",children:"✚ CuraCare"})," ",o.jsxs("nav",{children:[" ",o.jsx(b,{to:"/",children:"Home"})," ",o.jsx(b,{to:"/about",children:"About"})," ",o.jsx(b,{to:"/departments",children:"Departments"})," ",o.jsx(b,{className:"active",to:"/doctors",children:"Doctors"})," ",o.jsx(b,{to:"/appointments",children:"Appointments"})," ",o.jsx(b,{to:"/contact",children:"Contact"})," ",o.jsx(b,{to:"/login",children:"Login"})," "]})," "]})," "," ",o.jsxs("section",{className:"doctor-hero",children:[" ",o.jsx("p",{className:"hero-label",children:"MEET OUR MEDICAL TEAM"})," ",o.jsx("h1",{children:"Our Expert Doctors"})," ",o.jsxs("p",{children:[" Experienced. Compassionate. Always Here for You.",o.jsx("br",{})," Meet our medical team dedicated to your health and well-being. "]})," "]})," "," ",o.jsxs("section",{className:"doctor-highlights",children:[" ",o.jsxs("div",{className:"highlight-item",children:[" ",o.jsx("i",{className:"fa-solid fa-user-doctor"})," ",o.jsx("h3",{children:"Experienced Doctors"})," ",o.jsx("p",{children:"Skilled medical professionals"})," "]})," ",o.jsxs("div",{className:"highlight-item",children:[" ",o.jsx("i",{className:"fa-solid fa-heart-pulse"})," ",o.jsx("h3",{children:"Compassionate Care"})," ",o.jsx("p",{children:"Your health always comes first"})," "]})," ",o.jsxs("div",{className:"highlight-item",children:[" ",o.jsx("i",{className:"fa-solid fa-hospital"})," ",o.jsx("h3",{children:"Quality Healthcare"})," ",o.jsx("p",{children:"Care across medical specialities"})," "]})," "]})," "," ",o.jsxs("section",{className:"section-heading",children:[" ",o.jsx("h2",{children:"Meet Our Medical Specialists"})," ",o.jsx("p",{children:"Choose the right specialist for your healthcare needs."})," "]})," "," ",o.jsxs("main",{className:"doctor-container",children:[" ",o.jsxs("article",{className:"doctor-card",children:[" ",o.jsxs("div",{className:"doctor-image",children:[" ",o.jsx("img",{src:"https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=700&auto=format&fit=crop",alt:"Doctor portrait"})," "]})," ",o.jsxs("div",{className:"doctor-info",children:[" ",o.jsx("h3",{children:"Dr. Ananya Rao"})," ",o.jsxs("div",{className:"speciality",children:[o.jsx("i",{className:"fa-solid fa-heart-pulse"})," Cardiologist"]})," ",o.jsxs("div",{className:"experience",children:[o.jsx("i",{className:"fa-regular fa-clock"})," 12 Years Experience"]})," ",o.jsx(b,{className:"book-btn",to:"/appointments",children:"Book Appointment"})," "]})," "]})," ",o.jsxs("article",{className:"doctor-card",children:[" ",o.jsxs("div",{className:"doctor-image",children:[" ",o.jsx("img",{src:"https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=700&auto=format&fit=crop",alt:"Doctor portrait"})," "]})," ",o.jsxs("div",{className:"doctor-info",children:[" ",o.jsx("h3",{children:"Dr. Arjun Nair"})," ",o.jsxs("div",{className:"speciality",children:[o.jsx("i",{className:"fa-solid fa-heart-pulse"})," Cardiologist"]})," ",o.jsxs("div",{className:"experience",children:[o.jsx("i",{className:"fa-regular fa-clock"})," 14 Years Experience"]})," ",o.jsx(b,{className:"book-btn",to:"/appointments",children:"Book Appointment"})," "]})," "]})," ",o.jsxs("article",{className:"doctor-card",children:[" ",o.jsxs("div",{className:"doctor-image",children:[" ",o.jsx("img",{src:"https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=700&auto=format&fit=crop",alt:"Doctor portrait"})," "]})," ",o.jsxs("div",{className:"doctor-info",children:[" ",o.jsx("h3",{children:"Dr. Rahul Menon"})," ",o.jsxs("div",{className:"speciality",children:[o.jsx("i",{className:"fa-solid fa-brain"})," Neurologist"]})," ",o.jsxs("div",{className:"experience",children:[o.jsx("i",{className:"fa-regular fa-clock"})," 16 Years Experience"]})," ",o.jsx(b,{className:"book-btn",to:"/appointments",children:"Book Appointment"})," "]})," "]})," ",o.jsxs("article",{className:"doctor-card",children:[" ",o.jsxs("div",{className:"doctor-image",children:[" ",o.jsx("img",{src:"https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=700&auto=format&fit=crop",alt:"Doctor portrait"})," "]})," ",o.jsxs("div",{className:"doctor-info",children:[" ",o.jsx("h3",{children:"Dr. Kavya Iyer"})," ",o.jsxs("div",{className:"speciality",children:[o.jsx("i",{className:"fa-solid fa-brain"})," Neurologist"]})," ",o.jsxs("div",{className:"experience",children:[o.jsx("i",{className:"fa-regular fa-clock"})," 13 Years Experience"]})," ",o.jsx(b,{className:"book-btn",to:"/appointments",children:"Book Appointment"})," "]})," "]})," ",o.jsxs("article",{className:"doctor-card",children:[" ",o.jsx("div",{className:"doctor-image"})," ",o.jsxs("div",{className:"doctor-info",children:[" ",o.jsx("h3",{children:"Dr. Rahul Sharma"})," ",o.jsxs("div",{className:"speciality",children:[o.jsx("i",{className:"fa-solid fa-bone"})," Orthopedic Surgeon"]})," ",o.jsxs("div",{className:"experience",children:[o.jsx("i",{className:"fa-regular fa-clock"})," 15 Years Experience"]})," ",o.jsx(b,{className:"book-btn",to:"/appointments",children:"Book Appointment"})," "]})," "]})," ",o.jsxs("article",{className:"doctor-card",children:[" ",o.jsx("div",{className:"doctor-image"})," ",o.jsxs("div",{className:"doctor-info",children:[" ",o.jsx("h3",{children:"Dr. Priya Sharma"})," ",o.jsxs("div",{className:"speciality",children:[o.jsx("i",{className:"fa-solid fa-bone"})," Orthopedic Specialist"]})," ",o.jsxs("div",{className:"experience",children:[o.jsx("i",{className:"fa-regular fa-clock"})," 12 Years Experience"]})," ",o.jsx(b,{className:"book-btn",to:"/appointments",children:"Book Appointment"})," "]})," "]})," ",o.jsxs("article",{className:"doctor-card",children:[" ",o.jsx("div",{className:"doctor-image"})," ",o.jsxs("div",{className:"doctor-info",children:[" ",o.jsx("h3",{children:"Dr. Sneha Reddy"})," ",o.jsxs("div",{className:"speciality",children:[o.jsx("i",{className:"fa-solid fa-spa"})," Dermatologist"]})," ",o.jsxs("div",{className:"experience",children:[o.jsx("i",{className:"fa-regular fa-clock"})," 11 Years Experience"]})," ",o.jsx(b,{className:"book-btn",to:"/appointments",children:"Book Appointment"})," "]})," "]})," ",o.jsxs("article",{className:"doctor-card",children:[" ",o.jsx("div",{className:"doctor-image"})," ",o.jsxs("div",{className:"doctor-info",children:[" ",o.jsx("h3",{children:"Dr. Neha Kapoor"})," ",o.jsxs("div",{className:"speciality",children:[o.jsx("i",{className:"fa-solid fa-spa"})," Dermatologist"]})," ",o.jsxs("div",{className:"experience",children:[o.jsx("i",{className:"fa-regular fa-clock"})," 10 Years Experience"]})," ",o.jsx(b,{className:"book-btn",to:"/appointments",children:"Book Appointment"})," "]})," "]})," ",o.jsxs("article",{className:"doctor-card",children:[" ",o.jsx("div",{className:"doctor-image"})," ",o.jsxs("div",{className:"doctor-info",children:[" ",o.jsx("h3",{children:"Dr. Isha Verma"})," ",o.jsxs("div",{className:"speciality",children:[o.jsx("i",{className:"fa-solid fa-spa"})," Dermatologist"]})," ",o.jsxs("div",{className:"experience",children:[o.jsx("i",{className:"fa-regular fa-clock"})," 8 Years Experience"]})," ",o.jsx(b,{className:"book-btn",to:"/appointments",children:"Book Appointment"})," "]})," "]})," ",o.jsxs("article",{className:"doctor-card",children:[" ",o.jsx("div",{className:"doctor-image"})," ",o.jsxs("div",{className:"doctor-info",children:[" ",o.jsx("h3",{children:"Dr. Karan Malhotra"})," ",o.jsxs("div",{className:"speciality",children:[o.jsx("i",{className:"fa-solid fa-spa"})," Dermatologist"]})," ",o.jsxs("div",{className:"experience",children:[o.jsx("i",{className:"fa-regular fa-clock"})," 17 Years Experience"]})," ",o.jsx(b,{className:"book-btn",to:"/appointments",children:"Book Appointment"})," "]})," "]})," ",o.jsxs("article",{className:"doctor-card",children:[" ",o.jsx("div",{className:"doctor-image"})," ",o.jsxs("div",{className:"doctor-info",children:[" ",o.jsx("h3",{children:"Dr. Meera Nair"})," ",o.jsxs("div",{className:"speciality",children:[o.jsx("i",{className:"fa-solid fa-baby"})," Pediatrician"]})," ",o.jsxs("div",{className:"experience",children:[o.jsx("i",{className:"fa-regular fa-clock"})," 13 Years Experience"]})," ",o.jsx(b,{className:"book-btn",to:"/appointments",children:"Book Appointment"})," "]})," "]})," ",o.jsxs("article",{className:"doctor-card",children:[" ",o.jsx("div",{className:"doctor-image"})," ",o.jsxs("div",{className:"doctor-info",children:[" ",o.jsx("h3",{children:"Dr. Aditi Menon"})," ",o.jsxs("div",{className:"speciality",children:[o.jsx("i",{className:"fa-solid fa-baby"})," Pediatrician"]})," ",o.jsxs("div",{className:"experience",children:[o.jsx("i",{className:"fa-regular fa-clock"})," 9 Years Experience"]})," ",o.jsx(b,{className:"book-btn",to:"/appointments",children:"Book Appointment"})," "]})," "]})," ",o.jsxs("article",{className:"doctor-card",children:[" ",o.jsx("div",{className:"doctor-image"})," ",o.jsxs("div",{className:"doctor-info",children:[" ",o.jsx("h3",{children:"Dr. Meera Thomas"})," ",o.jsxs("div",{className:"speciality",children:[o.jsx("i",{className:"fa-solid fa-person-pregnant"})," Gynecologist"]})," ",o.jsxs("div",{className:"experience",children:[o.jsx("i",{className:"fa-regular fa-clock"})," 20 Years Experience"]})," ",o.jsx(b,{className:"book-btn",to:"/appointments",children:"Book Appointment"})," "]})," "]})," ",o.jsxs("article",{className:"doctor-card",children:[" ",o.jsx("div",{className:"doctor-image"})," ",o.jsxs("div",{className:"doctor-info",children:[" ",o.jsx("h3",{children:"Dr. Divya Rao"})," ",o.jsxs("div",{className:"speciality",children:[o.jsx("i",{className:"fa-solid fa-person-pregnant"})," Gynecologist"]})," ",o.jsxs("div",{className:"experience",children:[o.jsx("i",{className:"fa-regular fa-clock"})," 11 Years Experience"]})," ",o.jsx(b,{className:"book-btn",to:"/appointments",children:"Book Appointment"})," "]})," "]})," "]})," "," ",o.jsxs("section",{className:"doctor-cta",children:[" ",o.jsx("h2",{children:"Your Health Is Our Priority"})," ",o.jsx("p",{children:"Book an appointment with our specialists and take the next step towards better health."})," ",o.jsxs(b,{to:"/appointments",children:[" ",o.jsx("i",{className:"fa-regular fa-calendar-check"})," Book Your Appointment "]})," "]})," "," ",o.jsxs("footer",{children:[" ",o.jsx("h3",{children:"✚ CuraCare"})," ",o.jsx("p",{children:"Care Beyond Expectations."})," ",o.jsx("p",{children:"© 2026 CuraCare. All Rights Reserved."})," "]})," "]})}const Hm=`
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html { scroll-behavior: smooth; }

body {
    font-family: 'DM Sans', sans-serif;
    background: #f5f9f8;
    color: #263b42;
    animation: pageEnter 0.8s ease;
}

@keyframes pageEnter {
    from { opacity: 0; }
    to { opacity: 1; }
}

/* HEADER */

header {
    background: white;
    padding: 17px 6%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 15px;
    box-shadow: 0 2px 12px #0000000d;
    position: relative;
    z-index: 5;
}

.logo {
    color: #087e8b;
    font-size: 27px;
    font-weight: 700;
}

nav {
    display: flex;
    gap: 21px;
    flex-wrap: wrap;
}

nav a {
    text-decoration: none;
    color: #29434b;
    font-size: 14px;
    font-weight: 600;
    transition: color 0.3s;
}

nav a:hover,
nav a.active {
    color: #087e8b;
}

nav a::after {
    content: "";
    display: block;
    width: 0;
    height: 2px;
    background: #087e8b;
    transition: width 0.3s;
}

nav a:hover::after,
nav a.active::after {
    width: 100%;
}

/* HERO WITH HOSPITAL BACKGROUND */

.hero {
    background:
        linear-gradient(rgba(8, 54, 66, 0.70), rgba(8, 54, 66, 0.68)),
        url("https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1800&auto=format&fit=crop") center/cover no-repeat;
    padding: 85px 20px;
    text-align: center;
    color: white;
}

.hero .tag {
    display: inline-block;
    background: rgba(255,255,255,0.20);
    color: white;
    padding: 8px 19px;
    border-radius: 30px;
    font-size: 12px;
    font-weight: 700;
    margin-bottom: 17px;
    border: 1px solid rgba(255,255,255,0.4);
}

.hero h1 {
    font-family: 'Playfair Display', serif;
    font-size: 44px;
    margin-bottom: 13px;
    color: white;
}

.hero p {
    color: #f0f8f7;
    line-height: 1.8;
    font-size: 15px;
}

/* FORM AREA BACKGROUND */

.form-section {
    padding: 65px 20px;
    background:
        linear-gradient(rgba(229,244,241,0.86), rgba(238,247,246,0.90)),
        url("https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1800&auto=format&fit=crop") center/cover no-repeat;
}

/* FORM CONTAINER */

.container {
    width: 90%;
    max-width: 900px;
    margin: auto;
}

.form-box {
    background: rgba(255,255,255,0.96);
    padding: 40px;
    border-radius: 16px;
    box-shadow: 0 8px 35px rgba(18,59,80,0.13);
    transition: box-shadow 0.3s;
    border: 1px solid rgba(255,255,255,0.8);
}

.form-box:hover {
    box-shadow: 0 12px 38px #087e8b25;
}

.form-heading {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 12px;
}

.form-icon {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    background: #e3f5f1;
    color: #087e8b;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 21px;
}

.form-box h2 {
    font-family: 'Playfair Display', serif;
    color: #123b50;
    font-size: 27px;
}

.intro {
    color: #687b80;
    font-size: 14px;
    line-height: 1.7;
    margin-bottom: 28px;
}

/* FORM GRID */

.form-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 19px;
}

.form-group {
    margin-bottom: 5px;
}

.form-group.full {
    grid-column: 1 / -1;
}

label {
    display: block;
    color: #34545c;
    font-size: 13px;
    font-weight: 700;
    margin-bottom: 9px;
}

input,
select,
textarea {
    width: 100%;
    padding: 13px 14px;
    border: 1px solid #cbdedb;
    border-radius: 7px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    background: white;
    color: #263b42;
    transition: border-color 0.3s, box-shadow 0.3s;
}

input:focus,
select:focus,
textarea:focus {
    outline: none;
    border-color: #087e8b;
    box-shadow: 0 0 0 3px #087e8b1a;
}

textarea {
    resize: vertical;
    min-height: 110px;
}

/* BUTTON */

.submit-btn {
    background: #087e8b;
    color: white;
    border: none;
    padding: 15px 25px;
    border-radius: 7px;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
    transition: background 0.3s, transform 0.3s;
}

.submit-btn i {
    margin-right: 8px;
}

.submit-btn:hover {
    background: #066b76;
    transform: translateY(-2px);
}

.note {
    font-size: 12px;
    color: #74878b;
    margin-top: 15px;
    line-height: 1.7;
}

/* STATUS MESSAGE */

#statusMessage {
    margin-top: 20px;
    padding: 15px;
    border-radius: 7px;
    color: #075b43;
    background: #e5f7ef;
    line-height: 1.7;
    overflow-wrap: anywhere;
}

/* EXTRA BACKGROUND BANNER */

.appointment-banner {
    padding: 65px 20px;
    text-align: center;
    color: white;
    background:
        linear-gradient(rgba(7,66,77,0.82), rgba(7,66,77,0.82)),
        url("https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=1800&auto=format&fit=crop") center/cover no-repeat;
}

.appointment-banner h2 {
    font-family: 'Playfair Display', serif;
    font-size: 32px;
    margin-bottom: 12px;
}

.appointment-banner p {
    font-size: 15px;
    line-height: 1.8;
}

/* FOOTER */

footer {
    background: #123b3d;
    color: white;
    padding: 38px 6%;
    text-align: center;
    line-height: 1.9;
}

footer h2 {
    font-family: 'Playfair Display', serif;
    margin-bottom: 7px;
}

footer p {
    font-size: 13px;
    color: #d2e5e2;
}

/* RESPONSIVE */

@media(max-width: 850px) {
    header {
        justify-content: center;
    }

    nav {
        justify-content: center;
    }
}

@media(max-width: 600px) {
    nav {
        gap: 12px;
    }

    nav a {
        font-size: 12px;
    }

    .hero {
        padding: 55px 18px;
    }

    .hero h1 {
        font-size: 32px;
    }

    .form-box {
        padding: 23px;
    }

    .form-grid {
        grid-template-columns: 1fr;
    }

    .form-group.full {
        grid-column: auto;
    }

    .submit-btn {
        width: 100%;
    }

    .appointment-banner h2 {
        font-size: 26px;
    }
}

@media(prefers-reduced-motion: reduce) {
    *, *::before, *::after {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
    }
}
`;function Gm(){return ne("Appointments | CuraCare","appointments-page"),o.jsxs(o.Fragment,{children:[o.jsx("style",{children:Hm})," ",o.jsxs("header",{children:[" ",o.jsx("div",{className:"logo",children:"✚ CuraCare"})," ",o.jsxs("nav",{children:[" ",o.jsx(b,{to:"/",children:"Home"})," ",o.jsx(b,{to:"/about",children:"About"})," ",o.jsx(b,{to:"/departments",children:"Departments"})," ",o.jsx(b,{to:"/doctors",children:"Doctors"})," ",o.jsx(b,{className:"active",to:"/appointments",children:"Appointments"})," ",o.jsx(b,{to:"/contact",children:"Contact Us"})," ",o.jsx(b,{to:"/login",children:"Login"})," "]})," "]})," ",o.jsxs("section",{className:"hero",children:[" ",o.jsx("span",{className:"tag",children:"YOUR HEALTH MATTERS"})," ",o.jsx("h1",{children:"Book an Appointment"})," ",o.jsxs("p",{children:[" Schedule a consultation with our experienced medical specialists.",o.jsx("br",{})," We are here to help you take care of your health. "]})," "]})," ",o.jsxs("main",{className:"form-section",children:[" ",o.jsxs("div",{className:"container",children:[" ",o.jsxs("div",{className:"form-box",children:[" ",o.jsxs("div",{className:"form-heading",children:[" ",o.jsxs("div",{className:"form-icon",children:[" ",o.jsx("i",{className:"fa-regular fa-calendar-check"})," "]})," ",o.jsx("h2",{children:"Appointment Form"})," "]})," ",o.jsx("p",{className:"intro",children:" Please fill in your details and preferred appointment information. Our team will help you with your healthcare needs. "})," ",o.jsxs("form",{id:"appointmentForm",onSubmit:Bt,children:[" ",o.jsxs("div",{className:"form-grid",children:[" ",o.jsxs("div",{className:"form-group",children:[" ",o.jsx("label",{htmlFor:"fullname",children:"Patient Full Name *"})," ",o.jsx("input",{type:"text",id:"fullname",name:"fullname",placeholder:"Enter your full name",required:!0})," "]})," ",o.jsxs("div",{className:"form-group",children:[" ",o.jsx("label",{htmlFor:"age",children:"Age *"})," ",o.jsx("input",{type:"number",id:"age",name:"age",min:"1",max:"120",placeholder:"Enter your age",required:!0})," "]})," ",o.jsxs("div",{className:"form-group",children:[" ",o.jsx("label",{htmlFor:"email",children:"Email Address *"})," ",o.jsx("input",{type:"email",id:"email",name:"email",placeholder:"Enter your email",required:!0})," "]})," ",o.jsxs("div",{className:"form-group",children:[" ",o.jsx("label",{htmlFor:"phone",children:"Phone Number *"})," ",o.jsx("input",{type:"tel",id:"phone",name:"phone",pattern:"[0-9]{10}",maxLength:10,placeholder:"10-digit mobile number",required:!0})," "]})," ",o.jsxs("div",{className:"form-group",children:[" ",o.jsx("label",{htmlFor:"department",children:"Select Department *"})," ",o.jsxs("select",{id:"department",name:"department",required:!0,children:[" ",o.jsx("option",{value:"",children:"Choose Department"})," ",o.jsx("option",{value:"Cardiology",children:"Cardiology"})," ",o.jsx("option",{value:"Neurology",children:"Neurology"})," ",o.jsx("option",{value:"Orthopedics",children:"Orthopedics"})," ",o.jsx("option",{value:"Dermatology",children:"Dermatology"})," ",o.jsx("option",{value:"Pediatrics",children:"Pediatrics"})," ",o.jsx("option",{value:"Gynecology",children:"Gynecology"})," "]})," "]})," ",o.jsxs("div",{className:"form-group",children:[" ",o.jsx("label",{htmlFor:"doctor",children:"Select Doctor *"})," ",o.jsxs("select",{id:"doctor",name:"doctor",required:!0,children:[" ",o.jsx("option",{value:"",children:"Choose Doctor"})," ",o.jsx("option",{children:"Dr. Ananya Rao - Cardiology"})," ",o.jsx("option",{children:"Dr. Arjun Nair - Cardiology"})," ",o.jsx("option",{children:"Dr. Rahul Menon - Neurology"})," ",o.jsx("option",{children:"Dr. Kavya Iyer - Neurology"})," ",o.jsx("option",{children:"Dr. Rahul Sharma - Orthopedics"})," ",o.jsx("option",{children:"Dr. Priya Sharma - Orthopedics"})," ",o.jsx("option",{children:"Dr. Sneha Reddy - Dermatology"})," ",o.jsx("option",{children:"Dr. Neha Kapoor - Dermatology"})," ",o.jsx("option",{children:"Dr. Isha Verma - Dermatology"})," ",o.jsx("option",{children:"Dr. Karan Malhotra - Dermatology"})," ",o.jsx("option",{children:"Dr. Meera Nair - Pediatrics"})," ",o.jsx("option",{children:"Dr. Aditi Menon - Pediatrics"})," ",o.jsx("option",{children:"Dr. Meera Thomas - Gynecology"})," ",o.jsx("option",{children:"Dr. Divya Rao - Gynecology"})," "]})," "]})," ",o.jsxs("div",{className:"form-group",children:[" ",o.jsx("label",{htmlFor:"date",children:"Preferred Appointment Date *"})," ",o.jsx("input",{type:"date",id:"date",name:"date",required:!0})," "]})," ",o.jsxs("div",{className:"form-group",children:[" ",o.jsx("label",{htmlFor:"time",children:"Preferred Appointment Time *"})," ",o.jsxs("select",{id:"time",name:"time",required:!0,children:[" ",o.jsx("option",{value:"",children:"Choose Time"})," ",o.jsx("option",{children:"09:00 AM"})," ",o.jsx("option",{children:"09:30 AM"})," ",o.jsx("option",{children:"10:00 AM"})," ",o.jsx("option",{children:"10:30 AM"})," ",o.jsx("option",{children:"11:00 AM"})," ",o.jsx("option",{children:"11:30 AM"})," ",o.jsx("option",{children:"02:00 PM"})," ",o.jsx("option",{children:"02:30 PM"})," ",o.jsx("option",{children:"03:00 PM"})," ",o.jsx("option",{children:"03:30 PM"})," ",o.jsx("option",{children:"04:00 PM"})," "]})," "]})," ",o.jsxs("div",{className:"form-group full",children:[" ",o.jsx("label",{htmlFor:"reason",children:"Reason for Appointment"})," ",o.jsx("textarea",{id:"reason",name:"reason",rows:4,placeholder:"Briefly describe your health concern"})," "]})," ",o.jsxs("div",{className:"form-group full",children:[" ",o.jsxs("button",{type:"submit",className:"submit-btn",children:[" ",o.jsx("i",{className:"fa-regular fa-calendar-check"})," Submit Appointment Request "]})," ",o.jsx("p",{className:"note",children:" * Required fields. This is a demonstration form; no real hospital booking is created. "})," "]})," "]})," "]})," ",o.jsx("p",{id:"statusMessage",role:"status","aria-live":"polite",hidden:!0})," "]})," "]})," "]})," ",o.jsxs("section",{className:"appointment-banner",children:[" ",o.jsx("h2",{children:"Your Health Deserves the Best Care"})," ",o.jsx("p",{children:"Our team is committed to providing compassionate and quality healthcare."})," "]})," ",o.jsxs("footer",{children:[" ",o.jsx("h3",{children:"✚ CuraCare"})," ",o.jsx("p",{children:"Care Beyond Expectations."})," ",o.jsx("p",{children:"© 2026 CuraCare. All Rights Reserved."})," "]})," "," "]})}const Vm=`
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body.contact-page {
    font-family: 'DM Sans', sans-serif;
    background: #f5f9f8;
    color: #263b42;
}

/* HEADER */

.contact-page header {
    background: white;
    padding: 17px 6%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 15px;
    box-shadow: 0 2px 12px #0000000d;
    position: relative;
    z-index: 5;
}

.contact-page header h2 {
    color: #087e8b;
    font-size: 27px;
}

.contact-page nav {
    display: flex;
    gap: 21px;
    flex-wrap: wrap;
}

.contact-page nav a {
    text-decoration: none;
    color: #29434b;
    font-size: 14px;
    font-weight: 600;
    transition: 0.3s;
}

.contact-page nav a:hover,
.contact-page nav a.active {
    color: #087e8b;
}

/* HERO */

.contact-hero {
    min-height: 430px;
    padding: 90px 20px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    color: white;

    background:
        linear-gradient(rgba(10,48,61,0.55), rgba(10,48,61,0.72)),
        url("https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1800&auto=format&fit=crop")
        center/cover no-repeat;
}

.contact-hero .tag {
    display: inline-block;
    background: rgba(255,255,255,0.18);
    padding: 9px 20px;
    border: 1px solid rgba(255,255,255,0.4);
    border-radius: 30px;
    font-size: 12px;
    font-weight: 700;
    margin-bottom: 20px;
}

.contact-hero h1 {
    font-family: 'Playfair Display', serif;
    font-size: 48px;
    color: white;
    margin-bottom: 15px;
}

.contact-hero p {
    color: #e0f2ef;
    font-size: 16px;
    line-height: 1.8;
}

/* INTRO IMAGE STRIP */

.image-strip {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0;
    height: 230px;
}

.image-strip div {
    background-size: cover;
    background-position: center;
    position: relative;
}

.image-strip div::after {
    content: "";
    position: absolute;
    inset: 0;
    background: rgba(8,80,87,0.20);
}

.strip-one {
    background-image: url("https://images.unsplash.com/photo-1551076805-e1869033e561?w=900&auto=format&fit=crop");
}

.strip-two {
    background-image: url("https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&auto=format&fit=crop");
}

.strip-three {
    background-image: url("https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=900&auto=format&fit=crop");
}

/* CONTACT INFORMATION */

.contact-content {
    padding: 75px 20px;

    background:
        linear-gradient(rgba(232,246,243,0.82), rgba(232,246,243,0.88)),
        url("https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1800&auto=format&fit=crop")
        center/cover fixed no-repeat;
}

.contact-info {
    width: 90%;
    max-width: 1100px;
    margin: auto;
    padding: 42px;
    border-radius: 18px;

    background:
        linear-gradient(rgba(255,255,255,0.87), rgba(255,255,255,0.93)),
        url("https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=1400&auto=format&fit=crop")
        center/cover no-repeat;

    box-shadow: 0 8px 30px rgba(18,59,80,0.12);
}

.contact-info h2,
.contact-form-box h2 {
    font-family: 'Playfair Display', serif;
    font-size: 30px;
    color: #123b50;
    margin-bottom: 30px;
    text-align: center;
}

.info-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 22px;
}

.info-card {
    display: flex;
    align-items: center;
    gap: 18px;
    padding: 24px;
    border-radius: 13px;
    border: 1px solid #d9eae6;

    background:
        linear-gradient(rgba(242,250,248,0.90), rgba(242,250,248,0.94)),
        url("https://images.unsplash.com/photo-1551076805-e1869033e561?w=700&auto=format&fit=crop")
        center/cover no-repeat;

    box-shadow: 0 4px 14px rgba(18,59,80,0.05);
    transition: 0.3s;
}

.info-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 10px 22px rgba(8,126,139,0.13);
}

.info-icon {
    min-width: 50px;
    height: 50px;
    background: #087e8b;
    color: white;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 19px;
}

.info-card h3 {
    color: #123b50;
    font-size: 15px;
    margin-bottom: 6px;
}

.info-card p {
    color: #526b73;
    font-size: 13px;
    line-height: 1.7;
    overflow-wrap: anywhere;
}

/* PHOTO BANNER */

.photo-banner {
    min-height: 330px;
    padding: 75px 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;

    background:
        linear-gradient(rgba(8,54,67,0.62), rgba(8,54,67,0.70)),
        url("https://images.unsplash.com/photo-1584515933487-779824d29309?w=1800&auto=format&fit=crop")
        center/cover no-repeat;
}

.photo-banner-content {
    max-width: 750px;
    color: white;
}

.photo-banner h2 {
    font-family: 'Playfair Display', serif;
    font-size: 35px;
    margin-bottom: 16px;
    color: white;
}

.photo-banner p {
    color: #e0f2ef;
    font-size: 15px;
    line-height: 1.9;
}

/* CONTACT FORM BACKGROUND */

.contact-form-section {
    padding: 80px 20px;

    background:
        linear-gradient(rgba(231,246,243,0.80), rgba(231,246,243,0.88)),
        url("https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1800&auto=format&fit=crop")
        center/cover fixed no-repeat;
}

.contact-form-box {
    width: 90%;
    max-width: 850px;
    margin: auto;
    padding: 45px;
    border-radius: 18px;

    background:
        linear-gradient(rgba(255,255,255,0.90), rgba(255,255,255,0.95)),
        url("https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1400&auto=format&fit=crop")
        center/cover no-repeat;

    box-shadow: 0 8px 30px rgba(18,59,80,0.14);
}

.contact-form-box .form-intro {
    text-align: center;
    color: #62767b;
    font-size: 14px;
    line-height: 1.8;
    margin-bottom: 28px;
}

/* FORM */

.contact-page form {
    margin-top: 20px;
}

.contact-page label {
    display: block;
    color: #34545c;
    font-size: 14px;
    font-weight: 700;
    margin-bottom: 8px;
}

.contact-page input,
.contact-page textarea {
    width: 100%;
    padding: 14px;
    border: 1px solid #cbdedb;
    border-radius: 7px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    background: rgba(255,255,255,0.96);
    color: #263b42;
    transition: 0.3s;
}

.contact-page input:focus,
.contact-page textarea:focus {
    outline: none;
    border-color: #087e8b;
    box-shadow: 0 0 0 3px #087e8b1a;
}

.contact-page textarea {
    resize: vertical;
    min-height: 130px;
}

.form-group {
    margin-bottom: 20px;
}

/* BUTTON */

.contact-page button {
    background: #087e8b;
    color: white;
    border: none;
    padding: 15px 28px;
    border-radius: 7px;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
    transition: 0.3s;
}

.contact-page button:hover {
    background: #066b76;
    transform: translateY(-3px);
}

.contact-page button i {
    margin-right: 8px;
}

/* THREE IMAGE CARDS */

.gallery-section {
    padding: 70px 6%;
    text-align: center;

    background:
        linear-gradient(rgba(241,249,247,0.90), rgba(241,249,247,0.93)),
        url("https://images.unsplash.com/photo-1551076805-e1869033e561?w=1800&auto=format&fit=crop")
        center/cover no-repeat;
}

.gallery-section h2 {
    font-family: 'Playfair Display', serif;
    font-size: 32px;
    color: #123b50;
    margin-bottom: 12px;
}

.gallery-section .gallery-intro {
    color: #607780;
    margin-bottom: 30px;
    line-height: 1.7;
}

.gallery-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 22px;
    max-width: 1150px;
    margin: auto;
}

.gallery-card {
    height: 270px;
    overflow: hidden;
    border-radius: 15px;
    position: relative;
    box-shadow: 0 6px 20px rgba(18,59,80,0.12);
}

.gallery-card img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.5s;
}

.gallery-card:hover img {
    transform: scale(1.07);
}

.gallery-card span {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    padding: 18px;
    color: white;
    font-weight: 700;
    text-align: left;
    background: linear-gradient(transparent, rgba(5,35,45,0.85));
}

/* BOTTOM BANNER */

.contact-banner {
    padding: 75px 20px;
    text-align: center;
    color: white;

    background:
        linear-gradient(rgba(7,66,77,0.70), rgba(7,66,77,0.82)),
        url("https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1800&auto=format&fit=crop")
        center/cover no-repeat;
}

.contact-banner h2 {
    font-family: 'Playfair Display', serif;
    font-size: 34px;
    margin-bottom: 15px;
    color: white;
}

.contact-banner p {
    color: #e0f2ef;
    font-size: 15px;
    line-height: 1.8;
}

/* FOOTER */

.contact-page footer {
    padding: 42px 6%;
    text-align: center;
    color: white;

    background:
        linear-gradient(rgba(12,49,53,0.88), rgba(12,49,53,0.94)),
        url("https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1600&auto=format&fit=crop")
        center/cover no-repeat;
}

.contact-page footer h3 {
    font-family: 'Playfair Display', serif;
    font-size: 23px;
    margin-bottom: 10px;
    color: white;
}

.contact-page footer p {
    color: #d2e5e2;
    font-size: 13px;
    line-height: 1.9;
}

/* RESPONSIVE */

@media(max-width: 850px) {
    .contact-page header {
        justify-content: center;
    }

    .contact-page nav {
        justify-content: center;
    }

    .gallery-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media(max-width: 600px) {
    .contact-hero {
        min-height: 300px;
        padding: 55px 18px;
    }

    .contact-hero h1 {
        font-size: 34px;
    }

    .image-strip {
        height: 150px;
    }

    .info-grid {
        grid-template-columns: 1fr;
    }

    .contact-info,
    .contact-form-box {
        width: 96%;
        padding: 24px 20px;
    }

    .contact-info h2,
    .contact-form-box h2 {
        font-size: 25px;
    }

    .gallery-grid {
        grid-template-columns: 1fr;
    }

    .gallery-card {
        height: 230px;
    }

    .contact-page button {
        width: 100%;
    }

    .photo-banner h2,
    .contact-banner h2 {
        font-size: 27px;
    }

    .contact-page nav {
        gap: 12px;
    }
}

@media(prefers-reduced-motion: reduce) {
    *, *::before, *::after {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
    }
}
`;function qm(){return ne("Contact Us | CuraCare","contact-page"),o.jsxs(o.Fragment,{children:[o.jsx("style",{children:Vm})," ",o.jsxs("header",{children:[" ",o.jsx("h2",{children:"✚ CuraCare"})," ",o.jsxs("nav",{children:[" ",o.jsx(b,{to:"/",children:"Home"})," ",o.jsx(b,{to:"/about",children:"About"})," ",o.jsx(b,{to:"/departments",children:"Departments"})," ",o.jsx(b,{to:"/doctors",children:"Doctors"})," ",o.jsx(b,{to:"/appointments",children:"Appointments"})," ",o.jsx(b,{className:"active",to:"/contact",children:"Contact Us"})," ",o.jsx(b,{to:"/login",children:"Login"})," "]})," "]})," ",o.jsxs("main",{children:[" "," ",o.jsxs("section",{className:"contact-hero",children:[" ",o.jsx("span",{className:"tag",children:"WE'RE ALWAYS HERE FOR YOU"})," ",o.jsx("h1",{children:"We're Here to Help"})," ",o.jsx("p",{children:"Have a question or need assistance? Get in touch with us."})," "]})," "," ",o.jsxs("section",{className:"image-strip",children:[" ",o.jsx("div",{className:"strip-one"})," ",o.jsx("div",{className:"strip-two"})," ",o.jsx("div",{className:"strip-three"})," "]})," "," ",o.jsxs("section",{className:"contact-content",children:[" ",o.jsxs("div",{className:"contact-info",children:[" ",o.jsx("h2",{children:"Contact Information"})," ",o.jsxs("div",{className:"info-grid",children:[" ",o.jsxs("div",{className:"info-card",children:[" ",o.jsxs("div",{className:"info-icon",children:[" ",o.jsx("i",{className:"fa-solid fa-envelope"})," "]})," ",o.jsxs("div",{children:[" ",o.jsx("h3",{children:"Email Address"})," ",o.jsx("p",{children:"hello@medicare.example"})," "]})," "]})," ",o.jsxs("div",{className:"info-card",children:[" ",o.jsxs("div",{className:"info-icon",children:[" ",o.jsx("i",{className:"fa-solid fa-phone"})," "]})," ",o.jsxs("div",{children:[" ",o.jsx("h3",{children:"Phone Number"})," ",o.jsx("p",{children:"+91 98765 43210"})," "]})," "]})," ",o.jsxs("div",{className:"info-card",children:[" ",o.jsxs("div",{className:"info-icon",children:[" ",o.jsx("i",{className:"fa-solid fa-location-dot"})," "]})," ",o.jsxs("div",{children:[" ",o.jsx("h3",{children:"Our Address"})," ",o.jsx("p",{children:"CuraCare Healthcare Centre, India"})," "]})," "]})," ",o.jsxs("div",{className:"info-card",children:[" ",o.jsxs("div",{className:"info-icon",children:[" ",o.jsx("i",{className:"fa-solid fa-clock"})," "]})," ",o.jsxs("div",{children:[" ",o.jsx("h3",{children:"Working Hours"})," ",o.jsxs("p",{children:["Monday - Saturday",o.jsx("br",{}),"9 AM - 6 PM"]})," "]})," "]})," "]})," "]})," "]})," "," ",o.jsxs("section",{className:"photo-banner",children:[" ",o.jsxs("div",{className:"photo-banner-content",children:[" ",o.jsx("h2",{children:"Healthcare That Cares About You"})," ",o.jsx("p",{children:" From your first enquiry to your recovery, our team is committed to making your healthcare experience comfortable, supportive and reliable. "})," "]})," "]})," "," ",o.jsxs("section",{className:"contact-form-section",children:[" ",o.jsxs("div",{className:"contact-form-box",children:[" ",o.jsx("h2",{children:"Send Us a Message"})," ",o.jsx("p",{className:"form-intro",children:" We'd love to hear from you. Fill out the form below and share your questions or feedback with us. "})," ",o.jsxs("form",{action:"#",method:"post",onSubmit:Bt,children:[" ",o.jsxs("div",{className:"form-group",children:[" ",o.jsx("label",{htmlFor:"name",children:"Full Name"})," ",o.jsx("input",{type:"text",id:"name",name:"name",placeholder:"Enter your name",required:!0})," "]})," ",o.jsxs("div",{className:"form-group",children:[" ",o.jsx("label",{htmlFor:"email",children:"Email Address"})," ",o.jsx("input",{type:"email",id:"email",name:"email",placeholder:"Enter your email",required:!0})," "]})," ",o.jsxs("div",{className:"form-group",children:[" ",o.jsx("label",{htmlFor:"phone",children:"Phone Number"})," ",o.jsx("input",{type:"tel",id:"phone",name:"phone",placeholder:"Enter your phone number"})," "]})," ",o.jsxs("div",{className:"form-group",children:[" ",o.jsx("label",{htmlFor:"subject",children:"Subject"})," ",o.jsx("input",{type:"text",id:"subject",name:"subject",placeholder:"Enter subject",required:!0})," "]})," ",o.jsxs("div",{className:"form-group",children:[" ",o.jsx("label",{htmlFor:"message",children:"Your Message"})," ",o.jsx("textarea",{id:"message",name:"message",rows:5,placeholder:"Write your message here",required:!0})," "]})," ",o.jsxs("button",{type:"submit",children:[" ",o.jsx("i",{className:"fa-solid fa-paper-plane"})," Send Message "]})," "]})," "]})," "]})," "," ",o.jsxs("section",{className:"gallery-section",children:[" ",o.jsx("h2",{children:"Care, Comfort & Excellence"})," ",o.jsx("p",{className:"gallery-intro",children:" A welcoming healthcare environment focused on your well-being. "})," ",o.jsxs("div",{className:"gallery-grid",children:[" ",o.jsxs("div",{className:"gallery-card",children:[" ",o.jsx("img",{src:"https://images.unsplash.com/photo-1551076805-e1869033e561?w=900&auto=format&fit=crop",alt:"Healthcare professional providing patient care"})," ",o.jsx("span",{children:"Patient Care"})," "]})," ",o.jsxs("div",{className:"gallery-card",children:[" ",o.jsx("img",{src:"https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&auto=format&fit=crop",alt:"Medical professional working in a hospital"})," ",o.jsx("span",{children:"Modern Healthcare"})," "]})," ",o.jsxs("div",{className:"gallery-card",children:[" ",o.jsx("img",{src:"https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=900&auto=format&fit=crop",alt:"Healthcare and medical services"})," ",o.jsx("span",{children:"Quality Treatment"})," "]})," "]})," "]})," "," ",o.jsxs("section",{className:"contact-banner",children:[" ",o.jsx("h2",{children:"Your Health, Our Priority"})," ",o.jsx("p",{children:" At CuraCare, we're committed to providing trusted healthcare with compassion and excellence. "})," "]})," "]})," ",o.jsxs("footer",{children:[" ",o.jsx("h3",{children:"✚ CuraCare"})," ",o.jsx("p",{children:"Care Beyond Expectations."})," ",o.jsx("p",{children:"© 2026 CuraCare. All Rights Reserved."})," "]})," "]})}const Wm=`
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'DM Sans', Arial, sans-serif;
    background: #f3f9f8;
    color: #123b50;
    min-height: 100vh;
    animation: fadeIn 0.8s ease;
}

@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

header {
    background: white;
    padding: 18px 7%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 15px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.06);
    animation: slideDown 0.8s ease;
    position: relative;
    z-index: 2;
}

@keyframes slideDown {
    from { transform: translateY(-25px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
}

.logo {
    font-size: 28px;
    font-weight: bold;
    color: #087e8b;
    text-decoration: none;
}

nav {
    display: flex;
    flex-wrap: wrap;
    gap: 22px;
}

nav a {
    color: #123b50;
    text-decoration: none;
    font-size: 15px;
    font-weight: 600;
    transition: 0.3s;
}

nav a:hover {
    color: #087e8b;
}

/* Login background section */
.login-background {
    min-height: 680px;
    padding: 65px 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    background:
        linear-gradient(rgba(225, 245, 242, 0.78), rgba(225, 245, 242, 0.82)),
        url("https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1800&auto=format&fit=crop");
    background-size: cover;
    background-position: center;
    background-attachment: fixed;
}

/* Login card */
.login-container {
    width: 90%;
    max-width: 520px;
    padding: 42px;
    background:
        linear-gradient(rgba(255,255,255,0.94), rgba(230,245,242,0.94)),
        url("https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&auto=format&fit=crop");
    background-size: cover;
    background-position: center;
    border: 1px solid rgba(255,255,255,0.8);
    border-radius: 16px;
    box-shadow: 0 8px 30px rgba(0,0,0,0.13);
    animation: cardEnter 0.9s ease;
}

@keyframes cardEnter {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
}

h1 {
    font-family: 'Playfair Display', serif;
    font-size: 36px;
    color: #123b50;
    margin-bottom: 12px;
}

.subtitle {
    color: #607780;
    font-size: 16px;
    line-height: 1.5;
    margin-bottom: 30px;
}

.form-group {
    margin-bottom: 22px;
}

label {
    display: block;
    font-weight: bold;
    margin-bottom: 9px;
    color: #123b50;
    font-size: 15px;
}

input {
    display: block;
    width: 100%;
    padding: 14px;
    border: 1px solid #cbdedb;
    border-radius: 8px;
    background: white;
    font-size: 15px;
    outline: none;
    transition: 0.3s;
}

input:focus {
    border-color: #087e8b;
    box-shadow: 0 0 0 3px rgba(8,126,139,0.12);
}

.forgot-link {
    display: block;
    text-align: right;
    margin-top: -8px;
    margin-bottom: 24px;
    color: #087e8b;
    text-decoration: none;
    font-size: 14px;
}

.forgot-link:hover,
.signup-link:hover {
    text-decoration: underline;
}

.login-button {
    display: block;
    width: 100%;
    padding: 14px;
    background: #087e8b;
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 17px;
    font-weight: bold;
    cursor: pointer;
    transition: 0.3s;
}

.login-button:hover {
    background: #066b75;
    transform: translateY(-2px);
}

#loginMessage {
    margin-top: 18px;
    padding: 12px;
    border-radius: 8px;
    background: #e1f5ed;
    color: #176b4d;
    font-size: 14px;
    overflow-wrap: anywhere;
}

.signup-text {
    text-align: center;
    margin-top: 25px;
    color: #607780;
    font-size: 15px;
}

.signup-link {
    color: #087e8b;
    font-weight: bold;
    text-decoration: none;
    margin-left: 5px;
}

footer {
    text-align: center;
    background: #123b3d;
    color: white;
    padding: 18px;
    font-size: 14px;
}

@media(max-width: 600px) {
    header {
        justify-content: center;
    }

    nav {
        justify-content: center;
        gap: 12px;
    }

    .login-background {
        padding: 40px 12px;
        min-height: 600px;
        background-attachment: scroll;
    }

    .login-container {
        padding: 28px 22px;
        width: 100%;
    }

    h1 {
        font-size: 30px;
    }
}
`;function $m(){return ne("Login | CuraCare",""),o.jsxs(o.Fragment,{children:[o.jsx("style",{children:Wm})," ",o.jsxs("header",{children:[" ",o.jsx(b,{className:"logo",to:"/",children:"✚ CuraCare"})," ",o.jsxs("nav",{children:[" ",o.jsx(b,{to:"/",children:"Home"})," ",o.jsx(b,{to:"/about",children:"About"})," ",o.jsx(b,{to:"/departments",children:"Departments"})," ",o.jsx(b,{to:"/doctors",children:"Doctors"})," ",o.jsx(b,{to:"/appointments",children:"Appointments"})," ",o.jsx(b,{to:"/contact",children:"Contact"})," "]})," "]})," ",o.jsxs("main",{children:[" ",o.jsxs("section",{className:"login-background",children:[" ",o.jsxs("div",{className:"login-container",children:[" ",o.jsx("h1",{children:"Welcome Back!"})," ",o.jsx("p",{className:"subtitle",children:" Login to access your CuraCare account. "})," ",o.jsxs("form",{id:"loginForm",onSubmit:Bt,children:[" ",o.jsxs("div",{className:"form-group",children:[" ",o.jsx("label",{htmlFor:"email",children:"Email Address"})," ",o.jsx("input",{type:"email",id:"email",name:"email",placeholder:"Enter your email",autoComplete:"email",required:!0})," "]})," ",o.jsxs("div",{className:"form-group",children:[" ",o.jsx("label",{htmlFor:"password",children:"Password"})," ",o.jsx("input",{type:"password",id:"password",name:"password",placeholder:"Enter your password",autoComplete:"current-password",required:!0})," "]})," ",o.jsx(b,{className:"forgot-link",to:"/forgot-password",children:" Forgot Password? "})," ",o.jsx("button",{type:"submit",className:"login-button",children:" Login "})," "]})," ",o.jsx("p",{id:"loginMessage",role:"status","aria-live":"polite",hidden:!0})," ",o.jsxs("p",{className:"signup-text",children:[" Don't have an account? ",o.jsx(b,{className:"signup-link",to:"/signup",children:"Sign Up"})," "]})," "]})," "]})," "]})," ",o.jsxs("footer",{children:[" ",o.jsx("h3",{children:"✚ CuraCare"})," ",o.jsx("p",{children:"Care Beyond Expectations."})," ",o.jsx("p",{children:"© 2026 CuraCare. All Rights Reserved."})," "]})," "," "]})}const Qm=`
/* =========================================
   CURACARE HOSPITAL WEBSITE
   COMPLETE STYLESHEET
========================================= */

/* RESET */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, Helvetica, sans-serif;
    background: #f4faf9;
    color: #263b45;
    line-height: 1.6;
    animation: pageEntrance 0.7s ease both;
}

@keyframes pageEntrance {
    from { opacity: 0; }
    to { opacity: 1; }
}

/* HEADER */

header {
    background: #ffffff;
    min-height: 85px;
    padding: 15px 7%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    box-shadow: 0 3px 15px rgba(0,0,0,0.06);
    position: relative;
    z-index: 10;
    animation: headerDrop 0.8s ease both;
}

@keyframes headerDrop {
    from {
        opacity: 0;
        transform: translateY(-25px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

header h2 {
    color: #087e8b;
    font-size: 28px;
    font-weight: bold;
}

nav {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 27px;
}

nav a {
    color: #263b45;
    text-decoration: none;
    font-size: 15px;
    font-weight: 600;
    display: inline-block;
    position: relative;
    transition: 0.3s;
}

nav a:hover {
    color: #087e8b;
    transform: translateY(-2px);
}

/* MAIN */

main {
    width: 100%;
}

main h1 {
    animation: headingAppear 0.9s ease both;
}

@keyframes headingAppear {
    from {
        opacity: 0;
        transform: translateY(25px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* HOME PAGE HERO */

.home-page main > section:first-child {
    background: #e7f5f3;
    padding: 75px 7%;
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 50px;
    min-height: 440px;
}

.home-page main > section:first-child h1 {
    font-size: 55px;
    line-height: 1.15;
    color: #123e43;
    margin-bottom: 20px;
}

.home-page main > section:first-child p {
    font-size: 19px;
    color: #52676b;
    margin-bottom: 28px;
}

.home-page main > section:first-child img {
    width: 100%;
    max-width: 520px;
    height: 300px;
    object-fit: cover;
    border-radius: 18px;
}

.home-page main > section:first-child a {
    display: inline-block;
    background: #087f79;
    color: white;
    padding: 13px 28px;
    border-radius: 7px;
    text-decoration: none;
    font-weight: bold;
}

.home-page main > section:first-child a:hover {
    background: #065d59;
}

.home-page main > section:nth-child(2),
.home-page main > section:nth-child(3) {
    padding: 65px 7%;
}

.home-page main > section:nth-child(2) > h2,
.home-page main > section:nth-child(3) > h2 {
    text-align: center;
    color: #123e43;
    font-size: 32px;
    margin-bottom: 35px;
}

/* HOME DEPARTMENT AND DOCTOR CARDS */

.home-page main > section:nth-child(2) > div,
.home-page main > section:nth-child(3) > div {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 22px;
}

.home-page main article {
    background: #ffffff;
    padding: 28px;
    border-radius: 12px;
    border: 1px solid #e0efec;
    box-shadow: 0 5px 18px rgba(0,0,0,0.04);
    transition: 0.3s;
}

.home-page main article:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0,0,0,0.09);
}

/* HOME APPOINTMENT BANNER */

.home-page main > section:nth-child(4) {
    background: #087f79;
    margin: 20px 7% 65px;
    padding: 45px;
    border-radius: 14px;
    text-align: center;
    color: white;
}

.home-page main > section:nth-child(4) h2 {
    color: white;
    font-size: 30px;
    margin-bottom: 10px;
}

.home-page main > section:nth-child(4) a {
    display: inline-block;
    background: white;
    color: #087f79;
    padding: 12px 28px;
    border-radius: 6px;
    text-decoration: none;
    font-weight: bold;
}

/* OTHER WEBSITE PAGES */

body:not(.home-page) {
    background: #f4faf9;
}

body:not(.home-page) main {
    width: 100%;
    max-width: 1200px;
    margin: auto;
    padding: 45px 30px;
}

body:not(.home-page) main > section {
    display: block;
    min-height: auto;
    padding: 30px;
    margin-bottom: 25px;
    background: #ffffff;
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.04);
    animation: sectionAppear 0.8s ease both;
}

body:not(.home-page) main > section:first-child {
    display: block;
    min-height: auto;
    background: #e7f5f3;
    padding: 40px;
}

body:not(.home-page) main h1 {
    color: #123e43;
    font-size: 36px;
    margin-bottom: 15px;
}

body:not(.home-page) main h2 {
    color: #087f79;
    font-size: 25px;
    margin-bottom: 20px;
}

body:not(.home-page) main h3 {
    color: #123e43;
    font-size: 19px;
    margin-bottom: 10px;
}

body:not(.home-page) main p {
    color: #607477;
    margin-bottom: 15px;
}

body:not(.home-page) main a {
    color: #087f79;
    text-decoration: none;
    font-weight: 600;
}

body:not(.home-page) main a:hover {
    color: #055d59;
}

/* DEPARTMENTS PAGE */

.departments-page main article,
.departments-page main > div article {
    background: white;
    padding: 25px;
    border: 1px solid #dcefeb;
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.04);
    margin-bottom: 20px;
    transition: 0.3s;
}

.departments-page main article:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0,0,0,0.08);
}

.departments-page main article h3:first-child {
    color: #087f79;
    font-size: 27px;
}

.department-btn {
    display: inline-block;
    background: #087e8b;
    color: #ffffff !important;
    padding: 18px 30px;
    border-radius: 9px;
    font-size: 18px;
    font-weight: bold;
    text-align: center;
    margin-top: 15px;
}

/* DOCTORS PAGE */

.doctors-page main article {
    background: #ffffff;
    border: 1px solid #dcefeb;
    border-radius: 12px;
    padding: 25px;
    margin-bottom: 20px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.05);
    transition: 0.3s;
}

.doctors-page main article:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 25px rgba(0,0,0,0.12);
}

.doctors-page main article h3 {
    color: #087f79;
}

.doctors-page main article a {
    display: inline-block;
    background: #087f79;
    color: white;
    padding: 10px 20px;
    border-radius: 6px;
    margin-top: 10px;
}

.doctors-page main article a:hover {
    background: #055d59;
    color: white;
}

.doctor-card img,
.doctor-photo img {
    transition: transform 0.5s ease;
}

.doctor-card:hover img {
    transform: scale(1.04);
}

/* FORMS */

.appointments-page main form,
.contact-page main form,
.quick-request-page main form,
.login-page main form,
.signup-page main form,
.forgot-page main form {
    background: white;
    padding: 35px;
    border-radius: 14px;
    border: 1px solid #dcefeb;
    box-shadow: 0 5px 20px rgba(0,0,0,0.06);
    max-width: 750px;
    margin: 25px auto;
    display: block;
    animation: formAppear 0.8s ease both;
}

@keyframes formAppear {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

main form label {
    display: block;
    color: #123e43;
    font-weight: 600;
    margin-top: 12px;
}

body:not(.home-page) main input:not([type="checkbox"]),
body:not(.home-page) main select,
body:not(.home-page) main textarea {
    display: block;
    width: 100%;
    padding: 13px;
    border: 1px solid #d3e3df;
    border-radius: 7px;
    background: #fbfefe;
    margin: 8px 0 15px;
    font-family: Arial, sans-serif;
    font-size: 14px;
}

body:not(.home-page) main input[type="checkbox"] {
    width: auto;
    display: inline-block;
    margin-right: 8px;
}

body:not(.home-page) main input:focus,
body:not(.home-page) main select:focus,
body:not(.home-page) main textarea:focus {
    outline: none;
    border-color: #087f79;
    box-shadow: 0 0 0 3px rgba(8,127,121,0.1);
}

/* ALL NORMAL BUTTONS */

body:not(.home-page) main button,
body:not(.home-page) main input[type="submit"] {
    display: inline-block;
    background: #087f79;
    color: white;
    padding: 13px 25px;
    border: none;
    border-radius: 7px;
    font-weight: bold;
    cursor: pointer;
    transition: 0.3s;
}

body:not(.home-page) main button:hover,
body:not(.home-page) main input[type="submit"]:hover {
    background: #055d59;
    transform: translateY(-3px);
}

/* SIGNUP PAGE - COMPLETE FIX */

.signup-page main {
    width: 100%;
    max-width: 100%;
    padding: 40px 20px;
}

.signup-page main > section {
    display: block !important;
    visibility: visible !important;
    opacity: 1 !important;
    max-width: 550px;
    margin: 0 auto 30px;
    padding: 35px;
    background: #ffffff;
    border-radius: 14px;
    box-shadow: 0 5px 20px rgba(0,0,0,0.06);
}

.signup-page main > section h1 {
    font-size: 32px;
    color: #123e43;
}

.signup-page main form {
    display: block !important;
    visibility: visible !important;
    opacity: 1 !important;
    width: 100%;
    max-width: 100%;
    margin: 25px auto;
    padding: 25px;
    background: white;
}

.signup-page main form label {
    display: block;
    color: #123e43;
    margin: 12px 0;
}

.signup-page main form input[type="checkbox"] {
    display: inline-block;
    width: auto;
    margin-right: 8px;
}

.signup-page main button,
.signup-page main input[type="submit"],
.signup-page main input[type="button"] {
    display: block !important;
    visibility: visible !important;
    opacity: 1 !important;
    width: 100% !important;
    min-height: 48px;
    padding: 14px !important;
    margin: 20px 0 !important;
    background: #087e8b !important;
    color: #ffffff !important;
    border: none !important;
    border-radius: 8px !important;
    font-size: 16px !important;
    font-weight: bold !important;
    cursor: pointer;
}

.signup-page main button:hover,
.signup-page main input[type="submit"]:hover {
    background: #066b76 !important;
}

.signup-page main a {
    display: inline-block !important;
    visibility: visible !important;
    opacity: 1 !important;
    color: #087e8b !important;
    text-decoration: underline !important;
    font-weight: bold;
}

.signup-page #signupMessage {
    color: #087e8b;
    font-weight: bold;
    overflow-wrap: anywhere;
}

/* LOGIN PAGE */

.login-page main form,
.forgot-page main form {
    max-width: 480px;
}

.login-page main button,
.forgot-page main button {
    width: 100%;
}

.login-page .login-button {
    width: 100%;
}

/* ABOUT PAGE */

.about-page main section {
    line-height: 1.8;
    animation: sectionAppear 0.8s ease both;
    transition: box-shadow 0.3s ease, transform 0.3s ease;
}

.about-page main section:hover {
    transform: translateY(-5px);
}

.about-page main section h2 {
    border-bottom: 2px solid #e2f2ef;
    padding-bottom: 10px;
}

.about-page .about-button {
    display: inline-block;
    transition: 0.3s;
}

.about-page .about-button:hover {
    transform: translateY(-4px);
    background: #066b75;
}

/* FAQ PAGE */

.faq-page main details {
    background: white;
    border: 1px solid #dcefeb;
    border-radius: 9px;
    padding: 18px;
    margin: 12px 0;
}

.faq-page main summary {
    color: #123e43;
    font-weight: bold;
    cursor: pointer;
}

.faq-page main details p {
    margin-top: 15px;
}

/* PRIVACY AND TERMS */

.privacy-page main section,
.terms-page main section {
    padding: 30px;
    margin-bottom: 18px;
    background: white;
    border-bottom: 1px solid #e0eeeb;
    border-radius: 8px;
    line-height: 1.8;
}

/* ANIMATIONS */

@keyframes sectionAppear {
    from {
        opacity: 0;
        transform: translateY(25px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes appointmentEntrance {
    from {
        opacity: 0;
        transform: translateY(35px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes loginEntrance {
    from {
        opacity: 0;
        transform: translateY(35px) scale(0.97);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

/* APPOINTMENTS ANIMATIONS */

.appointments-page main {
    animation: appointmentEntrance 0.9s ease both;
}

.appointments-page input,
.appointments-page select,
.appointments-page textarea {
    transition: 0.3s;
}

.appointments-page button:hover {
    transform: translateY(-4px);
}

/* FOOTER */

footer {
    background: #123e43;
    color: white;
    padding: 30px 7%;
    text-align: center;
    width: 100%;
    animation: footerAppear 1s ease both;
}

footer h2 {
    color: white;
    margin-bottom: 10px;
}

footer h3 {
    font-size: 20px;
    margin-bottom: 10px;
    color: #8de0d5;
}

footer p {
    color: #d0e4e1;
    font-size: 14px;
    margin: 8px 0;
}

footer a {
    color: white;
    text-decoration: none;
    font-size: 13px;
}

footer a:hover {
    color: #8de0d5;
}

footer hr {
    border: 0;
    border-top: 1px solid #426368;
    margin: 15px 0;
}

@keyframes footerAppear {
    from { opacity: 0; }
    to { opacity: 1; }
}

/* GENERAL HOVER EFFECTS */

button,
input[type="submit"],
.btn,
.button {
    transition: transform 0.3s ease, background-color 0.3s ease,
                box-shadow 0.3s ease;
}

button:hover,
input[type="submit"]:hover,
.btn:hover,
.button:hover {
    box-shadow: 0 7px 18px rgba(8,126,139,0.22);
}

main li {
    transition: transform 0.3s ease, color 0.3s ease;
}

main li:hover {
    transform: translateX(5px);
    color: #087e8b;
}

main img {
    transition: transform 0.4s ease;
}

/* RESPONSIVE DESIGN */

@media (max-width: 900px) {
    header {
        flex-direction: column;
        gap: 18px;
    }

    nav {
        justify-content: center;
        gap: 15px;
    }

    .home-page main > section:first-child {
        grid-template-columns: 1fr;
    }

    .home-page main > section:first-child h1 {
        font-size: 42px;
    }

    .home-page main > section:nth-child(2) > div,
    .home-page main > section:nth-child(3) > div {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 768px) {
    body:not(.home-page) main {
        padding: 25px 15px;
    }

    body:not(.home-page) main > section,
    body:not(.home-page) main > section:first-child {
        padding: 22px;
    }

    body:not(.home-page) main h1 {
        font-size: 28px;
    }

    body:not(.home-page) main h2 {
        font-size: 22px;
    }

    .appointments-page main form,
    .contact-page main form,
    .quick-request-page main form,
    .login-page main form,
    .signup-page main form,
    .forgot-page main form {
        padding: 22px;
    }
}

@media (max-width: 600px) {
    .home-page main > section:nth-child(2) > div,
    .home-page main > section:nth-child(3) > div {
        grid-template-columns: 1fr;
    }

    .home-page main > section:first-child {
        padding: 45px 6%;
    }

    .home-page main > section:first-child h1 {
        font-size: 36px;
    }

    .home-page main > section:nth-child(2),
    .home-page main > section:nth-child(3) {
        padding: 40px 6%;
    }

    .home-page main > section:nth-child(4) {
        margin: 15px 5% 40px;
        padding: 30px 15px;
    }

    .signup-page main > section {
        padding: 20px;
    }

    .signup-page main form {
        padding: 15px;
    }

    footer {
        padding: 25px 6%;
    }
}

/* ACCESSIBILITY */

@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
    }
}
`;function Km(){return ne("Sign Up | CuraCare","signup-page"),o.jsxs(o.Fragment,{children:[o.jsx("style",{children:Qm})," ",o.jsxs("header",{children:[" ",o.jsx("h2",{children:"✚ CuraCare"})," ",o.jsxs("nav",{children:[" ",o.jsx(b,{to:"/",children:"Home"})," ",o.jsx(b,{to:"/about",children:"About"})," ",o.jsx(b,{to:"/departments",children:"Departments"})," ",o.jsx(b,{to:"/doctors",children:"Doctors"})," ",o.jsx(b,{to:"/appointments",children:"Appointments"})," ",o.jsx(b,{to:"/contact",children:"Contact"})," "]})," "]})," ",o.jsxs("main",{children:[" ",o.jsxs("section",{children:[" ",o.jsx("h1",{children:"Create your account"})," ",o.jsx("p",{children:"Join CuraCare to manage your healthcare appointments."})," ",o.jsxs("form",{id:"signupForm",onSubmit:Bt,children:[" ",o.jsx("label",{htmlFor:"fullname",children:"Full Name"})," ",o.jsx("input",{type:"text",id:"fullname",name:"fullname",placeholder:"Enter your full name",required:!0})," ",o.jsx("label",{htmlFor:"email",children:"Email Address"})," ",o.jsx("input",{type:"email",id:"email",name:"email",placeholder:"Enter your email",required:!0})," ",o.jsx("label",{htmlFor:"phone",children:"Phone Number"})," ",o.jsx("input",{type:"tel",id:"phone",name:"phone",placeholder:"Enter your phone number",required:!0})," ",o.jsx("label",{htmlFor:"dob",children:"Date of Birth"})," ",o.jsx("input",{type:"date",id:"dob",name:"dob"})," ",o.jsx("label",{htmlFor:"gender",children:"Gender"})," ",o.jsxs("select",{id:"gender",name:"gender",children:[" ",o.jsx("option",{value:"",children:"Select Gender"})," ",o.jsx("option",{value:"female",children:"Female"})," ",o.jsx("option",{value:"male",children:"Male"})," ",o.jsx("option",{value:"other",children:"Other"})," ",o.jsx("option",{value:"prefer-not-to-say",children:"Prefer not to say"})," "]})," ",o.jsx("label",{htmlFor:"password",children:"Create Password"})," ",o.jsx("input",{type:"password",id:"password",name:"password",placeholder:"Create a password",required:!0})," ",o.jsx("label",{htmlFor:"confirm-password",children:"Confirm Password"})," ",o.jsx("input",{type:"password",id:"confirm-password",name:"confirm-password",placeholder:"Confirm your password",required:!0})," ",o.jsxs("div",{className:"signup-terms",children:[" ",o.jsx("input",{type:"checkbox",id:"terms",name:"terms",required:!0})," ",o.jsxs("label",{htmlFor:"terms",children:[" I agree to the ",o.jsx(b,{to:"/terms",children:"Terms & Conditions"})," and ",o.jsx(b,{to:"/privacy",children:"Privacy Policy"}),". "]})," "]})," ",o.jsx("button",{type:"submit",children:"Create Account"})," "]})," ",o.jsx("p",{id:"signupMessage",role:"status","aria-live":"polite",hidden:!0})," ",o.jsxs("p",{className:"signup-login",children:[" Already have an account? ",o.jsx(b,{to:"/login",children:"Login"})," "]})," "]})," "]})," ",o.jsxs("footer",{children:[" ",o.jsx("h3",{children:"✚ CuraCare"})," ",o.jsx("p",{children:"Care Beyond Expectations."})," ",o.jsx("p",{children:"© 2026 CuraCare. All Rights Reserved."})," "]})," "," "]})}const Xm=`
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #f3f9f8;
    color: #123b50;
    min-height: 100vh;
    animation: fadeIn 0.8s ease;
}

@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

header {
    background: white;
    padding: 18px 7%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}

.logo {
    color: #087e8b;
    font-size: 27px;
    font-weight: bold;
    text-decoration: none;
}

.container {
    width: 90%;
    max-width: 480px;
    margin: 75px auto;
    padding: 40px;
    background: #e6f5f2;
    border-radius: 14px;
    box-shadow: 0 5px 22px rgba(0,0,0,0.08);
    animation: slideUp 0.9s ease;
}

@keyframes slideUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
}

.icon {
    font-size: 42px;
    margin-bottom: 15px;
}

h1 {
    font-size: 30px;
    margin-bottom: 14px;
    color: #123b50;
}

.description {
    color: #607780;
    line-height: 1.7;
    font-size: 15px;
    margin-bottom: 28px;
}

label {
    display: block;
    font-weight: bold;
    margin-bottom: 9px;
    font-size: 15px;
}

input {
    width: 100%;
    padding: 14px;
    border: 1px solid #cbdedb;
    border-radius: 8px;
    font-size: 15px;
    margin-bottom: 22px;
    outline: none;
    transition: 0.3s;
}

input:focus {
    border-color: #087e8b;
    box-shadow: 0 0 0 3px rgba(8,126,139,0.12);
}

button {
    width: 100%;
    padding: 14px;
    border: none;
    border-radius: 8px;
    background: #087e8b;
    color: white;
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
    transition: 0.3s;
}

button:hover {
    background: #066b75;
    transform: translateY(-2px);
}

.back-link {
    display: block;
    text-align: center;
    margin-top: 23px;
    color: #087e8b;
    text-decoration: none;
    font-weight: bold;
}

.back-link:hover {
    text-decoration: underline;
}

footer {
    background: #123b3d;
    color: white;
    text-align: center;
    padding: 20px;
    font-size: 13px;
}

@media(max-width: 600px) {
    .container {
        padding: 25px 20px;
        margin: 45px auto;
    }

    h1 {
        font-size: 26px;
    }
}
`;function Jm(){return ne("Forgot Password | CuraCare",""),o.jsxs(o.Fragment,{children:[o.jsx("style",{children:Xm})," ",o.jsxs("header",{children:[" ",o.jsx(b,{className:"logo",to:"/",children:"✚ CuraCare"})," "]})," ",o.jsxs("main",{children:[" ",o.jsxs("section",{className:"container",children:[" ",o.jsx("div",{className:"icon",children:"🔐"})," ",o.jsx("h1",{children:"Forgot Password?"})," ",o.jsx("p",{className:"description",children:" Don't worry! Enter your registered email address below. You can use this page to request assistance with resetting your CuraCare account password. "})," ",o.jsxs("form",{action:"#",method:"post",onSubmit:Bt,children:[" ",o.jsx("label",{htmlFor:"email",children:"Registered Email Address"})," ",o.jsx("input",{type:"email",id:"email",name:"email",placeholder:"Enter your registered email",required:!0})," ",o.jsx("button",{type:"submit",children:" Send Reset Request "})," "]})," ",o.jsx(b,{className:"back-link",to:"/login",children:" ← Back to Login "})," "]})," "]})," ",o.jsxs("footer",{children:[" ",o.jsx("p",{children:"© 2026 CuraCare Hospital. All Rights Reserved."})," "]})," "]})}const Zm=`
/* =========================================
   CURACARE HOSPITAL WEBSITE
   COMPLETE STYLESHEET
========================================= */

/* RESET */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, Helvetica, sans-serif;
    background: #f4faf9;
    color: #263b45;
    line-height: 1.6;
    animation: pageEntrance 0.7s ease both;
}

@keyframes pageEntrance {
    from { opacity: 0; }
    to { opacity: 1; }
}

/* HEADER */

header {
    background: #ffffff;
    min-height: 85px;
    padding: 15px 7%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    box-shadow: 0 3px 15px rgba(0,0,0,0.06);
    position: relative;
    z-index: 10;
    animation: headerDrop 0.8s ease both;
}

@keyframes headerDrop {
    from {
        opacity: 0;
        transform: translateY(-25px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

header h2 {
    color: #087e8b;
    font-size: 28px;
    font-weight: bold;
}

nav {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 27px;
}

nav a {
    color: #263b45;
    text-decoration: none;
    font-size: 15px;
    font-weight: 600;
    display: inline-block;
    position: relative;
    transition: 0.3s;
}

nav a:hover {
    color: #087e8b;
    transform: translateY(-2px);
}

/* MAIN */

main {
    width: 100%;
}

main h1 {
    animation: headingAppear 0.9s ease both;
}

@keyframes headingAppear {
    from {
        opacity: 0;
        transform: translateY(25px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* HOME PAGE HERO */

.home-page main > section:first-child {
    background: #e7f5f3;
    padding: 75px 7%;
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 50px;
    min-height: 440px;
}

.home-page main > section:first-child h1 {
    font-size: 55px;
    line-height: 1.15;
    color: #123e43;
    margin-bottom: 20px;
}

.home-page main > section:first-child p {
    font-size: 19px;
    color: #52676b;
    margin-bottom: 28px;
}

.home-page main > section:first-child img {
    width: 100%;
    max-width: 520px;
    height: 300px;
    object-fit: cover;
    border-radius: 18px;
}

.home-page main > section:first-child a {
    display: inline-block;
    background: #087f79;
    color: white;
    padding: 13px 28px;
    border-radius: 7px;
    text-decoration: none;
    font-weight: bold;
}

.home-page main > section:first-child a:hover {
    background: #065d59;
}

.home-page main > section:nth-child(2),
.home-page main > section:nth-child(3) {
    padding: 65px 7%;
}

.home-page main > section:nth-child(2) > h2,
.home-page main > section:nth-child(3) > h2 {
    text-align: center;
    color: #123e43;
    font-size: 32px;
    margin-bottom: 35px;
}

/* HOME DEPARTMENT AND DOCTOR CARDS */

.home-page main > section:nth-child(2) > div,
.home-page main > section:nth-child(3) > div {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 22px;
}

.home-page main article {
    background: #ffffff;
    padding: 28px;
    border-radius: 12px;
    border: 1px solid #e0efec;
    box-shadow: 0 5px 18px rgba(0,0,0,0.04);
    transition: 0.3s;
}

.home-page main article:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0,0,0,0.09);
}

/* HOME APPOINTMENT BANNER */

.home-page main > section:nth-child(4) {
    background: #087f79;
    margin: 20px 7% 65px;
    padding: 45px;
    border-radius: 14px;
    text-align: center;
    color: white;
}

.home-page main > section:nth-child(4) h2 {
    color: white;
    font-size: 30px;
    margin-bottom: 10px;
}

.home-page main > section:nth-child(4) a {
    display: inline-block;
    background: white;
    color: #087f79;
    padding: 12px 28px;
    border-radius: 6px;
    text-decoration: none;
    font-weight: bold;
}

/* OTHER WEBSITE PAGES */

body:not(.home-page) {
    background: #f4faf9;
}

body:not(.home-page) main {
    width: 100%;
    max-width: 1200px;
    margin: auto;
    padding: 45px 30px;
}

body:not(.home-page) main > section {
    display: block;
    min-height: auto;
    padding: 30px;
    margin-bottom: 25px;
    background: #ffffff;
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.04);
    animation: sectionAppear 0.8s ease both;
}

body:not(.home-page) main > section:first-child {
    display: block;
    min-height: auto;
    background: #e7f5f3;
    padding: 40px;
}

body:not(.home-page) main h1 {
    color: #123e43;
    font-size: 36px;
    margin-bottom: 15px;
}

body:not(.home-page) main h2 {
    color: #087f79;
    font-size: 25px;
    margin-bottom: 20px;
}

body:not(.home-page) main h3 {
    color: #123e43;
    font-size: 19px;
    margin-bottom: 10px;
}

body:not(.home-page) main p {
    color: #607477;
    margin-bottom: 15px;
}

body:not(.home-page) main a {
    color: #087f79;
    text-decoration: none;
    font-weight: 600;
}

body:not(.home-page) main a:hover {
    color: #055d59;
}

/* DEPARTMENTS PAGE */

.departments-page main article,
.departments-page main > div article {
    background: white;
    padding: 25px;
    border: 1px solid #dcefeb;
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.04);
    margin-bottom: 20px;
    transition: 0.3s;
}

.departments-page main article:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0,0,0,0.08);
}

.departments-page main article h3:first-child {
    color: #087f79;
    font-size: 27px;
}

.department-btn {
    display: inline-block;
    background: #087e8b;
    color: #ffffff !important;
    padding: 18px 30px;
    border-radius: 9px;
    font-size: 18px;
    font-weight: bold;
    text-align: center;
    margin-top: 15px;
}

/* DOCTORS PAGE */

.doctors-page main article {
    background: #ffffff;
    border: 1px solid #dcefeb;
    border-radius: 12px;
    padding: 25px;
    margin-bottom: 20px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.05);
    transition: 0.3s;
}

.doctors-page main article:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 25px rgba(0,0,0,0.12);
}

.doctors-page main article h3 {
    color: #087f79;
}

.doctors-page main article a {
    display: inline-block;
    background: #087f79;
    color: white;
    padding: 10px 20px;
    border-radius: 6px;
    margin-top: 10px;
}

.doctors-page main article a:hover {
    background: #055d59;
    color: white;
}

.doctor-card img,
.doctor-photo img {
    transition: transform 0.5s ease;
}

.doctor-card:hover img {
    transform: scale(1.04);
}

/* FORMS */

.appointments-page main form,
.contact-page main form,
.quick-request-page main form,
.login-page main form,
.signup-page main form,
.forgot-page main form {
    background: white;
    padding: 35px;
    border-radius: 14px;
    border: 1px solid #dcefeb;
    box-shadow: 0 5px 20px rgba(0,0,0,0.06);
    max-width: 750px;
    margin: 25px auto;
    display: block;
    animation: formAppear 0.8s ease both;
}

@keyframes formAppear {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

main form label {
    display: block;
    color: #123e43;
    font-weight: 600;
    margin-top: 12px;
}

body:not(.home-page) main input:not([type="checkbox"]),
body:not(.home-page) main select,
body:not(.home-page) main textarea {
    display: block;
    width: 100%;
    padding: 13px;
    border: 1px solid #d3e3df;
    border-radius: 7px;
    background: #fbfefe;
    margin: 8px 0 15px;
    font-family: Arial, sans-serif;
    font-size: 14px;
}

body:not(.home-page) main input[type="checkbox"] {
    width: auto;
    display: inline-block;
    margin-right: 8px;
}

body:not(.home-page) main input:focus,
body:not(.home-page) main select:focus,
body:not(.home-page) main textarea:focus {
    outline: none;
    border-color: #087f79;
    box-shadow: 0 0 0 3px rgba(8,127,121,0.1);
}

/* ALL NORMAL BUTTONS */

body:not(.home-page) main button,
body:not(.home-page) main input[type="submit"] {
    display: inline-block;
    background: #087f79;
    color: white;
    padding: 13px 25px;
    border: none;
    border-radius: 7px;
    font-weight: bold;
    cursor: pointer;
    transition: 0.3s;
}

body:not(.home-page) main button:hover,
body:not(.home-page) main input[type="submit"]:hover {
    background: #055d59;
    transform: translateY(-3px);
}

/* SIGNUP PAGE - COMPLETE FIX */

.signup-page main {
    width: 100%;
    max-width: 100%;
    padding: 40px 20px;
}

.signup-page main > section {
    display: block !important;
    visibility: visible !important;
    opacity: 1 !important;
    max-width: 550px;
    margin: 0 auto 30px;
    padding: 35px;
    background: #ffffff;
    border-radius: 14px;
    box-shadow: 0 5px 20px rgba(0,0,0,0.06);
}

.signup-page main > section h1 {
    font-size: 32px;
    color: #123e43;
}

.signup-page main form {
    display: block !important;
    visibility: visible !important;
    opacity: 1 !important;
    width: 100%;
    max-width: 100%;
    margin: 25px auto;
    padding: 25px;
    background: white;
}

.signup-page main form label {
    display: block;
    color: #123e43;
    margin: 12px 0;
}

.signup-page main form input[type="checkbox"] {
    display: inline-block;
    width: auto;
    margin-right: 8px;
}

.signup-page main button,
.signup-page main input[type="submit"],
.signup-page main input[type="button"] {
    display: block !important;
    visibility: visible !important;
    opacity: 1 !important;
    width: 100% !important;
    min-height: 48px;
    padding: 14px !important;
    margin: 20px 0 !important;
    background: #087e8b !important;
    color: #ffffff !important;
    border: none !important;
    border-radius: 8px !important;
    font-size: 16px !important;
    font-weight: bold !important;
    cursor: pointer;
}

.signup-page main button:hover,
.signup-page main input[type="submit"]:hover {
    background: #066b76 !important;
}

.signup-page main a {
    display: inline-block !important;
    visibility: visible !important;
    opacity: 1 !important;
    color: #087e8b !important;
    text-decoration: underline !important;
    font-weight: bold;
}

.signup-page #signupMessage {
    color: #087e8b;
    font-weight: bold;
    overflow-wrap: anywhere;
}

/* LOGIN PAGE */

.login-page main form,
.forgot-page main form {
    max-width: 480px;
}

.login-page main button,
.forgot-page main button {
    width: 100%;
}

.login-page .login-button {
    width: 100%;
}

/* ABOUT PAGE */

.about-page main section {
    line-height: 1.8;
    animation: sectionAppear 0.8s ease both;
    transition: box-shadow 0.3s ease, transform 0.3s ease;
}

.about-page main section:hover {
    transform: translateY(-5px);
}

.about-page main section h2 {
    border-bottom: 2px solid #e2f2ef;
    padding-bottom: 10px;
}

.about-page .about-button {
    display: inline-block;
    transition: 0.3s;
}

.about-page .about-button:hover {
    transform: translateY(-4px);
    background: #066b75;
}

/* FAQ PAGE */

.faq-page main details {
    background: white;
    border: 1px solid #dcefeb;
    border-radius: 9px;
    padding: 18px;
    margin: 12px 0;
}

.faq-page main summary {
    color: #123e43;
    font-weight: bold;
    cursor: pointer;
}

.faq-page main details p {
    margin-top: 15px;
}

/* PRIVACY AND TERMS */

.privacy-page main section,
.terms-page main section {
    padding: 30px;
    margin-bottom: 18px;
    background: white;
    border-bottom: 1px solid #e0eeeb;
    border-radius: 8px;
    line-height: 1.8;
}

/* ANIMATIONS */

@keyframes sectionAppear {
    from {
        opacity: 0;
        transform: translateY(25px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes appointmentEntrance {
    from {
        opacity: 0;
        transform: translateY(35px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes loginEntrance {
    from {
        opacity: 0;
        transform: translateY(35px) scale(0.97);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

/* APPOINTMENTS ANIMATIONS */

.appointments-page main {
    animation: appointmentEntrance 0.9s ease both;
}

.appointments-page input,
.appointments-page select,
.appointments-page textarea {
    transition: 0.3s;
}

.appointments-page button:hover {
    transform: translateY(-4px);
}

/* FOOTER */

footer {
    background: #123e43;
    color: white;
    padding: 30px 7%;
    text-align: center;
    width: 100%;
    animation: footerAppear 1s ease both;
}

footer h2 {
    color: white;
    margin-bottom: 10px;
}

footer h3 {
    font-size: 20px;
    margin-bottom: 10px;
    color: #8de0d5;
}

footer p {
    color: #d0e4e1;
    font-size: 14px;
    margin: 8px 0;
}

footer a {
    color: white;
    text-decoration: none;
    font-size: 13px;
}

footer a:hover {
    color: #8de0d5;
}

footer hr {
    border: 0;
    border-top: 1px solid #426368;
    margin: 15px 0;
}

@keyframes footerAppear {
    from { opacity: 0; }
    to { opacity: 1; }
}

/* GENERAL HOVER EFFECTS */

button,
input[type="submit"],
.btn,
.button {
    transition: transform 0.3s ease, background-color 0.3s ease,
                box-shadow 0.3s ease;
}

button:hover,
input[type="submit"]:hover,
.btn:hover,
.button:hover {
    box-shadow: 0 7px 18px rgba(8,126,139,0.22);
}

main li {
    transition: transform 0.3s ease, color 0.3s ease;
}

main li:hover {
    transform: translateX(5px);
    color: #087e8b;
}

main img {
    transition: transform 0.4s ease;
}

/* RESPONSIVE DESIGN */

@media (max-width: 900px) {
    header {
        flex-direction: column;
        gap: 18px;
    }

    nav {
        justify-content: center;
        gap: 15px;
    }

    .home-page main > section:first-child {
        grid-template-columns: 1fr;
    }

    .home-page main > section:first-child h1 {
        font-size: 42px;
    }

    .home-page main > section:nth-child(2) > div,
    .home-page main > section:nth-child(3) > div {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 768px) {
    body:not(.home-page) main {
        padding: 25px 15px;
    }

    body:not(.home-page) main > section,
    body:not(.home-page) main > section:first-child {
        padding: 22px;
    }

    body:not(.home-page) main h1 {
        font-size: 28px;
    }

    body:not(.home-page) main h2 {
        font-size: 22px;
    }

    .appointments-page main form,
    .contact-page main form,
    .quick-request-page main form,
    .login-page main form,
    .signup-page main form,
    .forgot-page main form {
        padding: 22px;
    }
}

@media (max-width: 600px) {
    .home-page main > section:nth-child(2) > div,
    .home-page main > section:nth-child(3) > div {
        grid-template-columns: 1fr;
    }

    .home-page main > section:first-child {
        padding: 45px 6%;
    }

    .home-page main > section:first-child h1 {
        font-size: 36px;
    }

    .home-page main > section:nth-child(2),
    .home-page main > section:nth-child(3) {
        padding: 40px 6%;
    }

    .home-page main > section:nth-child(4) {
        margin: 15px 5% 40px;
        padding: 30px 15px;
    }

    .signup-page main > section {
        padding: 20px;
    }

    .signup-page main form {
        padding: 15px;
    }

    footer {
        padding: 25px 6%;
    }
}

/* ACCESSIBILITY */

@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
    }
}


        .faq-page main {
            text-align: center;
        }

        .faq-hero {
            min-height: 380px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            padding: 60px 20px;
            color: white;
            background:
                linear-gradient(rgba(10, 48, 55, 0.55), rgba(10, 48, 55, 0.55)),
                url("https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1800&auto=format&fit=crop");
            background-size: cover;
            background-position: center;
        }

        .faq-hero h1 {
            font-size: 45px;
            margin-bottom: 12px;
        }

        .faq-hero p {
            font-size: 17px;
        }

        .faq-questions {
            max-width: 900px;
            margin: 50px auto;
            padding: 0 20px;
            text-align: left;
        }

        .faq-questions details {
            background: white;
            padding: 20px;
            margin-bottom: 15px;
            border-radius: 10px;
            box-shadow: 0 3px 12px rgba(0,0,0,0.08);
        }

        .faq-questions summary {
            cursor: pointer;
            font-weight: bold;
        }

        .faq-help {
            padding: 35px 20px;
            text-align: center;
        }

        @media (max-width: 600px) {
            .faq-hero h1 {
                font-size: 32px;
            }
        }
    `;function nf(){return ne("FAQ | CuraCare","faq-page"),o.jsxs(o.Fragment,{children:[o.jsx("style",{children:Zm})," ",o.jsxs("header",{children:[" ",o.jsx("h2",{children:"✚ CuraCare"})," ",o.jsxs("nav",{children:[" ",o.jsx(b,{to:"/",children:"Home"})," ",o.jsx(b,{to:"/about",children:"About"})," ",o.jsx(b,{to:"/departments",children:"Departments"})," ",o.jsx(b,{to:"/doctors",children:"Doctors"})," ",o.jsx(b,{to:"/appointments",children:"Appointments"})," ",o.jsx(b,{to:"/contact",children:"Contact"})," ",o.jsx(b,{to:"/login",children:"Login"})," "]})," "]})," ",o.jsxs("main",{children:[" ",o.jsxs("section",{className:"faq-hero",children:[" ",o.jsx("h1",{children:"How can we help you?"})," ",o.jsx("p",{children:"Find answers to frequently asked questions."})," "]})," ",o.jsxs("section",{className:"faq-questions",children:[" ",o.jsxs("details",{children:[" ",o.jsx("summary",{children:"How can I book an appointment?"})," ",o.jsx("p",{children:"You can book an appointment by visiting our Appointments page and filling in the required details."})," "]})," ",o.jsxs("details",{children:[" ",o.jsx("summary",{children:"Can I choose my preferred doctor?"})," ",o.jsx("p",{children:"Yes. You can select a doctor based on their speciality and availability."})," "]})," ",o.jsxs("details",{children:[" ",o.jsx("summary",{children:"How can I cancel or reschedule an appointment?"})," ",o.jsx("p",{children:"Please contact our support team to request a cancellation or rescheduling."})," "]})," ",o.jsxs("details",{children:[" ",o.jsx("summary",{children:"What specialities are available?"})," ",o.jsx("p",{children:"We offer Cardiology, Neurology, Orthopaedics, Dermatology, Paediatrics and Gynaecology."})," "]})," ",o.jsxs("details",{children:[" ",o.jsx("summary",{children:"How can I contact CuraCare?"})," ",o.jsx("p",{children:"You can contact us through our Contact page or email hello@medicare.example."})," "]})," ",o.jsxs("details",{children:[" ",o.jsx("summary",{children:"Do I need an account to book an appointment?"})," ",o.jsx("p",{children:"Account requirements depend on the appointment booking service provided by the hospital."})," "]})," "]})," ",o.jsxs("section",{className:"faq-help",children:[" ",o.jsx("h2",{children:"Still need help?"})," ",o.jsx("p",{children:"Our team is happy to assist you."})," ",o.jsx(b,{to:"/contact",children:"Contact Us"})," "]})," "]})," "]})}const ef=`
/* =========================================
   CURACARE HOSPITAL WEBSITE
   COMPLETE STYLESHEET
========================================= */

/* RESET */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, Helvetica, sans-serif;
    background: #f4faf9;
    color: #263b45;
    line-height: 1.6;
    animation: pageEntrance 0.7s ease both;
}

@keyframes pageEntrance {
    from { opacity: 0; }
    to { opacity: 1; }
}

/* HEADER */

header {
    background: #ffffff;
    min-height: 85px;
    padding: 15px 7%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    box-shadow: 0 3px 15px rgba(0,0,0,0.06);
    position: relative;
    z-index: 10;
    animation: headerDrop 0.8s ease both;
}

@keyframes headerDrop {
    from {
        opacity: 0;
        transform: translateY(-25px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

header h2 {
    color: #087e8b;
    font-size: 28px;
    font-weight: bold;
}

nav {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 27px;
}

nav a {
    color: #263b45;
    text-decoration: none;
    font-size: 15px;
    font-weight: 600;
    display: inline-block;
    position: relative;
    transition: 0.3s;
}

nav a:hover {
    color: #087e8b;
    transform: translateY(-2px);
}

/* MAIN */

main {
    width: 100%;
}

main h1 {
    animation: headingAppear 0.9s ease both;
}

@keyframes headingAppear {
    from {
        opacity: 0;
        transform: translateY(25px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* HOME PAGE HERO */

.home-page main > section:first-child {
    background: #e7f5f3;
    padding: 75px 7%;
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 50px;
    min-height: 440px;
}

.home-page main > section:first-child h1 {
    font-size: 55px;
    line-height: 1.15;
    color: #123e43;
    margin-bottom: 20px;
}

.home-page main > section:first-child p {
    font-size: 19px;
    color: #52676b;
    margin-bottom: 28px;
}

.home-page main > section:first-child img {
    width: 100%;
    max-width: 520px;
    height: 300px;
    object-fit: cover;
    border-radius: 18px;
}

.home-page main > section:first-child a {
    display: inline-block;
    background: #087f79;
    color: white;
    padding: 13px 28px;
    border-radius: 7px;
    text-decoration: none;
    font-weight: bold;
}

.home-page main > section:first-child a:hover {
    background: #065d59;
}

.home-page main > section:nth-child(2),
.home-page main > section:nth-child(3) {
    padding: 65px 7%;
}

.home-page main > section:nth-child(2) > h2,
.home-page main > section:nth-child(3) > h2 {
    text-align: center;
    color: #123e43;
    font-size: 32px;
    margin-bottom: 35px;
}

/* HOME DEPARTMENT AND DOCTOR CARDS */

.home-page main > section:nth-child(2) > div,
.home-page main > section:nth-child(3) > div {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 22px;
}

.home-page main article {
    background: #ffffff;
    padding: 28px;
    border-radius: 12px;
    border: 1px solid #e0efec;
    box-shadow: 0 5px 18px rgba(0,0,0,0.04);
    transition: 0.3s;
}

.home-page main article:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0,0,0,0.09);
}

/* HOME APPOINTMENT BANNER */

.home-page main > section:nth-child(4) {
    background: #087f79;
    margin: 20px 7% 65px;
    padding: 45px;
    border-radius: 14px;
    text-align: center;
    color: white;
}

.home-page main > section:nth-child(4) h2 {
    color: white;
    font-size: 30px;
    margin-bottom: 10px;
}

.home-page main > section:nth-child(4) a {
    display: inline-block;
    background: white;
    color: #087f79;
    padding: 12px 28px;
    border-radius: 6px;
    text-decoration: none;
    font-weight: bold;
}

/* OTHER WEBSITE PAGES */

body:not(.home-page) {
    background: #f4faf9;
}

body:not(.home-page) main {
    width: 100%;
    max-width: 1200px;
    margin: auto;
    padding: 45px 30px;
}

body:not(.home-page) main > section {
    display: block;
    min-height: auto;
    padding: 30px;
    margin-bottom: 25px;
    background: #ffffff;
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.04);
    animation: sectionAppear 0.8s ease both;
}

body:not(.home-page) main > section:first-child {
    display: block;
    min-height: auto;
    background: #e7f5f3;
    padding: 40px;
}

body:not(.home-page) main h1 {
    color: #123e43;
    font-size: 36px;
    margin-bottom: 15px;
}

body:not(.home-page) main h2 {
    color: #087f79;
    font-size: 25px;
    margin-bottom: 20px;
}

body:not(.home-page) main h3 {
    color: #123e43;
    font-size: 19px;
    margin-bottom: 10px;
}

body:not(.home-page) main p {
    color: #607477;
    margin-bottom: 15px;
}

body:not(.home-page) main a {
    color: #087f79;
    text-decoration: none;
    font-weight: 600;
}

body:not(.home-page) main a:hover {
    color: #055d59;
}

/* DEPARTMENTS PAGE */

.departments-page main article,
.departments-page main > div article {
    background: white;
    padding: 25px;
    border: 1px solid #dcefeb;
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.04);
    margin-bottom: 20px;
    transition: 0.3s;
}

.departments-page main article:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0,0,0,0.08);
}

.departments-page main article h3:first-child {
    color: #087f79;
    font-size: 27px;
}

.department-btn {
    display: inline-block;
    background: #087e8b;
    color: #ffffff !important;
    padding: 18px 30px;
    border-radius: 9px;
    font-size: 18px;
    font-weight: bold;
    text-align: center;
    margin-top: 15px;
}

/* DOCTORS PAGE */

.doctors-page main article {
    background: #ffffff;
    border: 1px solid #dcefeb;
    border-radius: 12px;
    padding: 25px;
    margin-bottom: 20px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.05);
    transition: 0.3s;
}

.doctors-page main article:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 25px rgba(0,0,0,0.12);
}

.doctors-page main article h3 {
    color: #087f79;
}

.doctors-page main article a {
    display: inline-block;
    background: #087f79;
    color: white;
    padding: 10px 20px;
    border-radius: 6px;
    margin-top: 10px;
}

.doctors-page main article a:hover {
    background: #055d59;
    color: white;
}

.doctor-card img,
.doctor-photo img {
    transition: transform 0.5s ease;
}

.doctor-card:hover img {
    transform: scale(1.04);
}

/* FORMS */

.appointments-page main form,
.contact-page main form,
.quick-request-page main form,
.login-page main form,
.signup-page main form,
.forgot-page main form {
    background: white;
    padding: 35px;
    border-radius: 14px;
    border: 1px solid #dcefeb;
    box-shadow: 0 5px 20px rgba(0,0,0,0.06);
    max-width: 750px;
    margin: 25px auto;
    display: block;
    animation: formAppear 0.8s ease both;
}

@keyframes formAppear {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

main form label {
    display: block;
    color: #123e43;
    font-weight: 600;
    margin-top: 12px;
}

body:not(.home-page) main input:not([type="checkbox"]),
body:not(.home-page) main select,
body:not(.home-page) main textarea {
    display: block;
    width: 100%;
    padding: 13px;
    border: 1px solid #d3e3df;
    border-radius: 7px;
    background: #fbfefe;
    margin: 8px 0 15px;
    font-family: Arial, sans-serif;
    font-size: 14px;
}

body:not(.home-page) main input[type="checkbox"] {
    width: auto;
    display: inline-block;
    margin-right: 8px;
}

body:not(.home-page) main input:focus,
body:not(.home-page) main select:focus,
body:not(.home-page) main textarea:focus {
    outline: none;
    border-color: #087f79;
    box-shadow: 0 0 0 3px rgba(8,127,121,0.1);
}

/* ALL NORMAL BUTTONS */

body:not(.home-page) main button,
body:not(.home-page) main input[type="submit"] {
    display: inline-block;
    background: #087f79;
    color: white;
    padding: 13px 25px;
    border: none;
    border-radius: 7px;
    font-weight: bold;
    cursor: pointer;
    transition: 0.3s;
}

body:not(.home-page) main button:hover,
body:not(.home-page) main input[type="submit"]:hover {
    background: #055d59;
    transform: translateY(-3px);
}

/* SIGNUP PAGE - COMPLETE FIX */

.signup-page main {
    width: 100%;
    max-width: 100%;
    padding: 40px 20px;
}

.signup-page main > section {
    display: block !important;
    visibility: visible !important;
    opacity: 1 !important;
    max-width: 550px;
    margin: 0 auto 30px;
    padding: 35px;
    background: #ffffff;
    border-radius: 14px;
    box-shadow: 0 5px 20px rgba(0,0,0,0.06);
}

.signup-page main > section h1 {
    font-size: 32px;
    color: #123e43;
}

.signup-page main form {
    display: block !important;
    visibility: visible !important;
    opacity: 1 !important;
    width: 100%;
    max-width: 100%;
    margin: 25px auto;
    padding: 25px;
    background: white;
}

.signup-page main form label {
    display: block;
    color: #123e43;
    margin: 12px 0;
}

.signup-page main form input[type="checkbox"] {
    display: inline-block;
    width: auto;
    margin-right: 8px;
}

.signup-page main button,
.signup-page main input[type="submit"],
.signup-page main input[type="button"] {
    display: block !important;
    visibility: visible !important;
    opacity: 1 !important;
    width: 100% !important;
    min-height: 48px;
    padding: 14px !important;
    margin: 20px 0 !important;
    background: #087e8b !important;
    color: #ffffff !important;
    border: none !important;
    border-radius: 8px !important;
    font-size: 16px !important;
    font-weight: bold !important;
    cursor: pointer;
}

.signup-page main button:hover,
.signup-page main input[type="submit"]:hover {
    background: #066b76 !important;
}

.signup-page main a {
    display: inline-block !important;
    visibility: visible !important;
    opacity: 1 !important;
    color: #087e8b !important;
    text-decoration: underline !important;
    font-weight: bold;
}

.signup-page #signupMessage {
    color: #087e8b;
    font-weight: bold;
    overflow-wrap: anywhere;
}

/* LOGIN PAGE */

.login-page main form,
.forgot-page main form {
    max-width: 480px;
}

.login-page main button,
.forgot-page main button {
    width: 100%;
}

.login-page .login-button {
    width: 100%;
}

/* ABOUT PAGE */

.about-page main section {
    line-height: 1.8;
    animation: sectionAppear 0.8s ease both;
    transition: box-shadow 0.3s ease, transform 0.3s ease;
}

.about-page main section:hover {
    transform: translateY(-5px);
}

.about-page main section h2 {
    border-bottom: 2px solid #e2f2ef;
    padding-bottom: 10px;
}

.about-page .about-button {
    display: inline-block;
    transition: 0.3s;
}

.about-page .about-button:hover {
    transform: translateY(-4px);
    background: #066b75;
}

/* FAQ PAGE */

.faq-page main details {
    background: white;
    border: 1px solid #dcefeb;
    border-radius: 9px;
    padding: 18px;
    margin: 12px 0;
}

.faq-page main summary {
    color: #123e43;
    font-weight: bold;
    cursor: pointer;
}

.faq-page main details p {
    margin-top: 15px;
}

/* PRIVACY AND TERMS */

.privacy-page main section,
.terms-page main section {
    padding: 30px;
    margin-bottom: 18px;
    background: white;
    border-bottom: 1px solid #e0eeeb;
    border-radius: 8px;
    line-height: 1.8;
}

/* ANIMATIONS */

@keyframes sectionAppear {
    from {
        opacity: 0;
        transform: translateY(25px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes appointmentEntrance {
    from {
        opacity: 0;
        transform: translateY(35px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes loginEntrance {
    from {
        opacity: 0;
        transform: translateY(35px) scale(0.97);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

/* APPOINTMENTS ANIMATIONS */

.appointments-page main {
    animation: appointmentEntrance 0.9s ease both;
}

.appointments-page input,
.appointments-page select,
.appointments-page textarea {
    transition: 0.3s;
}

.appointments-page button:hover {
    transform: translateY(-4px);
}

/* FOOTER */

footer {
    background: #123e43;
    color: white;
    padding: 30px 7%;
    text-align: center;
    width: 100%;
    animation: footerAppear 1s ease both;
}

footer h2 {
    color: white;
    margin-bottom: 10px;
}

footer h3 {
    font-size: 20px;
    margin-bottom: 10px;
    color: #8de0d5;
}

footer p {
    color: #d0e4e1;
    font-size: 14px;
    margin: 8px 0;
}

footer a {
    color: white;
    text-decoration: none;
    font-size: 13px;
}

footer a:hover {
    color: #8de0d5;
}

footer hr {
    border: 0;
    border-top: 1px solid #426368;
    margin: 15px 0;
}

@keyframes footerAppear {
    from { opacity: 0; }
    to { opacity: 1; }
}

/* GENERAL HOVER EFFECTS */

button,
input[type="submit"],
.btn,
.button {
    transition: transform 0.3s ease, background-color 0.3s ease,
                box-shadow 0.3s ease;
}

button:hover,
input[type="submit"]:hover,
.btn:hover,
.button:hover {
    box-shadow: 0 7px 18px rgba(8,126,139,0.22);
}

main li {
    transition: transform 0.3s ease, color 0.3s ease;
}

main li:hover {
    transform: translateX(5px);
    color: #087e8b;
}

main img {
    transition: transform 0.4s ease;
}

/* RESPONSIVE DESIGN */

@media (max-width: 900px) {
    header {
        flex-direction: column;
        gap: 18px;
    }

    nav {
        justify-content: center;
        gap: 15px;
    }

    .home-page main > section:first-child {
        grid-template-columns: 1fr;
    }

    .home-page main > section:first-child h1 {
        font-size: 42px;
    }

    .home-page main > section:nth-child(2) > div,
    .home-page main > section:nth-child(3) > div {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 768px) {
    body:not(.home-page) main {
        padding: 25px 15px;
    }

    body:not(.home-page) main > section,
    body:not(.home-page) main > section:first-child {
        padding: 22px;
    }

    body:not(.home-page) main h1 {
        font-size: 28px;
    }

    body:not(.home-page) main h2 {
        font-size: 22px;
    }

    .appointments-page main form,
    .contact-page main form,
    .quick-request-page main form,
    .login-page main form,
    .signup-page main form,
    .forgot-page main form {
        padding: 22px;
    }
}

@media (max-width: 600px) {
    .home-page main > section:nth-child(2) > div,
    .home-page main > section:nth-child(3) > div {
        grid-template-columns: 1fr;
    }

    .home-page main > section:first-child {
        padding: 45px 6%;
    }

    .home-page main > section:first-child h1 {
        font-size: 36px;
    }

    .home-page main > section:nth-child(2),
    .home-page main > section:nth-child(3) {
        padding: 40px 6%;
    }

    .home-page main > section:nth-child(4) {
        margin: 15px 5% 40px;
        padding: 30px 15px;
    }

    .signup-page main > section {
        padding: 20px;
    }

    .signup-page main form {
        padding: 15px;
    }

    footer {
        padding: 25px 6%;
    }
}

/* ACCESSIBILITY */

@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
    }
}
`;function tf(){return ne("Privacy Policy | CuraCare","privacy-page"),o.jsxs(o.Fragment,{children:[o.jsx("style",{children:ef})," ",o.jsxs("header",{children:[" ",o.jsx("h2",{children:"✚ CuraCare"})," ",o.jsxs("nav",{children:[" ",o.jsx(b,{to:"/",children:"Home"})," ",o.jsx(b,{to:"/about",children:"About"})," ",o.jsx(b,{to:"/departments",children:"Departments"})," ",o.jsx(b,{to:"/doctors",children:"Doctors"})," ",o.jsx(b,{to:"/appointments",children:"Appointments"})," ",o.jsx(b,{to:"/contact",children:"Contact"})," ",o.jsx(b,{to:"/login",children:"Login"})," "]})," "]})," ",o.jsxs("main",{children:[" ",o.jsxs("section",{children:[" ",o.jsx("h1",{children:"Our Privacy Policy"})," ",o.jsx("p",{children:"Last updated: December 2026"})," ",o.jsx("p",{children:" At CuraCare, we respect your privacy and are committed to explaining how information submitted through this website is handled. "})," "]})," ",o.jsxs("section",{children:[" ",o.jsx("h2",{children:"1. Information We Collect"})," ",o.jsx("p",{children:" Visitors may enter information such as their name, email address, phone number and appointment details when using our website forms. "})," "]})," ",o.jsxs("section",{children:[" ",o.jsx("h2",{children:"2. How We Use Your Information"})," ",o.jsx("p",{children:" Information submitted through our forms may be used to demonstrate appointment requests, respond to enquiries and improve the website experience. "})," "]})," ",o.jsxs("section",{children:[" ",o.jsx("h2",{children:"3. Protection of Information"})," ",o.jsx("p",{children:" We aim to protect personal information. However, this demonstration website does not currently use a secure hospital database or backend authentication system. Please do not enter sensitive medical information. "})," "]})," ",o.jsxs("section",{children:[" ",o.jsx("h2",{children:"4. Sharing of Information"})," ",o.jsx("p",{children:" This demonstration website does not currently have a backend system for sharing or managing submitted information. "})," "]})," ",o.jsxs("section",{children:[" ",o.jsx("h2",{children:"5. Cookies"})," ",o.jsx("p",{children:" The website may use browser technologies to support its functionality and improve the user experience. "})," "]})," ",o.jsxs("section",{children:[" ",o.jsx("h2",{children:"6. Your Rights"})," ",o.jsx("p",{children:" You may contact us with questions about personal information you have submitted. Any requests are subject to applicable law and the capabilities of the website. "})," "]})," ",o.jsxs("section",{children:[" ",o.jsx("h2",{children:"7. Policy Updates"})," ",o.jsx("p",{children:" We may update this Privacy Policy from time to time. Any changes will be published on this page. "})," "]})," ",o.jsxs("section",{children:[" ",o.jsx("h2",{children:"8. Contact Us"})," ",o.jsx("p",{children:" For privacy-related questions, contact: hello@medicare.example "})," ",o.jsx(b,{to:"/contact",children:"Contact CuraCare"})," "]})," ",o.jsxs("section",{children:[" ",o.jsx(b,{to:"/signup",children:"Back to Sign Up"})," | ",o.jsx(b,{to:"/",children:"Back to Home"})," | ",o.jsx(b,{to:"/terms",children:"Terms & Conditions"})," "]})," "]})," ",o.jsxs("footer",{className:"main-footer",children:[" ",o.jsxs("div",{className:"footer-container",children:[" ",o.jsxs("div",{className:"footer-brand",children:[" ",o.jsx("h2",{children:"✚ CuraCare"})," ",o.jsx("p",{children:"Care Beyond Expectations."})," ",o.jsx("p",{children:"hello@medicare.example"})," "]})," ",o.jsxs("div",{className:"footer-column",children:[" ",o.jsx("h3",{children:"QUICK LINKS"})," ",o.jsx(b,{to:"/",children:"Home"})," ",o.jsx(b,{to:"/about",children:"About"})," ",o.jsx(b,{to:"/departments",children:"Departments"})," ",o.jsx(b,{to:"/doctors",children:"Doctors"})," ",o.jsx(b,{to:"/appointments",children:"Appointments"})," ",o.jsx(b,{to:"/contact",children:"Contact"})," ",o.jsx(b,{to:"/faq",children:"FAQ"})," "]})," ",o.jsxs("div",{className:"footer-column",children:[" ",o.jsx("h3",{children:"ACCOUNT"})," ",o.jsx(b,{to:"/login",children:"Login"})," ",o.jsx(b,{to:"/signup",children:"Sign Up"})," ",o.jsx(b,{to:"/forgot-password",children:"Forgot Password"})," ",o.jsx(b,{to:"/quick-request",children:"Quick Request"})," "]})," ",o.jsxs("div",{className:"footer-column",children:[" ",o.jsx("h3",{children:"LEGAL"})," ",o.jsx(b,{to:"/terms",children:"Terms & Conditions"})," ",o.jsx(b,{to:"/privacy",children:"Privacy Policy"})," "]})," "]})," ",o.jsxs("div",{className:"footer-bottom",children:[" ",o.jsx("p",{children:"© 2026 CuraCare. All rights reserved."})," "]})," "]})," "]})}const rf=`
/* =========================================
   CURACARE HOSPITAL WEBSITE
   COMPLETE STYLESHEET
========================================= */

/* RESET */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, Helvetica, sans-serif;
    background: #f4faf9;
    color: #263b45;
    line-height: 1.6;
    animation: pageEntrance 0.7s ease both;
}

@keyframes pageEntrance {
    from { opacity: 0; }
    to { opacity: 1; }
}

/* HEADER */

header {
    background: #ffffff;
    min-height: 85px;
    padding: 15px 7%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    box-shadow: 0 3px 15px rgba(0,0,0,0.06);
    position: relative;
    z-index: 10;
    animation: headerDrop 0.8s ease both;
}

@keyframes headerDrop {
    from {
        opacity: 0;
        transform: translateY(-25px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

header h2 {
    color: #087e8b;
    font-size: 28px;
    font-weight: bold;
}

nav {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 27px;
}

nav a {
    color: #263b45;
    text-decoration: none;
    font-size: 15px;
    font-weight: 600;
    display: inline-block;
    position: relative;
    transition: 0.3s;
}

nav a:hover {
    color: #087e8b;
    transform: translateY(-2px);
}

/* MAIN */

main {
    width: 100%;
}

main h1 {
    animation: headingAppear 0.9s ease both;
}

@keyframes headingAppear {
    from {
        opacity: 0;
        transform: translateY(25px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* HOME PAGE HERO */

.home-page main > section:first-child {
    background: #e7f5f3;
    padding: 75px 7%;
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 50px;
    min-height: 440px;
}

.home-page main > section:first-child h1 {
    font-size: 55px;
    line-height: 1.15;
    color: #123e43;
    margin-bottom: 20px;
}

.home-page main > section:first-child p {
    font-size: 19px;
    color: #52676b;
    margin-bottom: 28px;
}

.home-page main > section:first-child img {
    width: 100%;
    max-width: 520px;
    height: 300px;
    object-fit: cover;
    border-radius: 18px;
}

.home-page main > section:first-child a {
    display: inline-block;
    background: #087f79;
    color: white;
    padding: 13px 28px;
    border-radius: 7px;
    text-decoration: none;
    font-weight: bold;
}

.home-page main > section:first-child a:hover {
    background: #065d59;
}

.home-page main > section:nth-child(2),
.home-page main > section:nth-child(3) {
    padding: 65px 7%;
}

.home-page main > section:nth-child(2) > h2,
.home-page main > section:nth-child(3) > h2 {
    text-align: center;
    color: #123e43;
    font-size: 32px;
    margin-bottom: 35px;
}

/* HOME DEPARTMENT AND DOCTOR CARDS */

.home-page main > section:nth-child(2) > div,
.home-page main > section:nth-child(3) > div {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 22px;
}

.home-page main article {
    background: #ffffff;
    padding: 28px;
    border-radius: 12px;
    border: 1px solid #e0efec;
    box-shadow: 0 5px 18px rgba(0,0,0,0.04);
    transition: 0.3s;
}

.home-page main article:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0,0,0,0.09);
}

/* HOME APPOINTMENT BANNER */

.home-page main > section:nth-child(4) {
    background: #087f79;
    margin: 20px 7% 65px;
    padding: 45px;
    border-radius: 14px;
    text-align: center;
    color: white;
}

.home-page main > section:nth-child(4) h2 {
    color: white;
    font-size: 30px;
    margin-bottom: 10px;
}

.home-page main > section:nth-child(4) a {
    display: inline-block;
    background: white;
    color: #087f79;
    padding: 12px 28px;
    border-radius: 6px;
    text-decoration: none;
    font-weight: bold;
}

/* OTHER WEBSITE PAGES */

body:not(.home-page) {
    background: #f4faf9;
}

body:not(.home-page) main {
    width: 100%;
    max-width: 1200px;
    margin: auto;
    padding: 45px 30px;
}

body:not(.home-page) main > section {
    display: block;
    min-height: auto;
    padding: 30px;
    margin-bottom: 25px;
    background: #ffffff;
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.04);
    animation: sectionAppear 0.8s ease both;
}

body:not(.home-page) main > section:first-child {
    display: block;
    min-height: auto;
    background: #e7f5f3;
    padding: 40px;
}

body:not(.home-page) main h1 {
    color: #123e43;
    font-size: 36px;
    margin-bottom: 15px;
}

body:not(.home-page) main h2 {
    color: #087f79;
    font-size: 25px;
    margin-bottom: 20px;
}

body:not(.home-page) main h3 {
    color: #123e43;
    font-size: 19px;
    margin-bottom: 10px;
}

body:not(.home-page) main p {
    color: #607477;
    margin-bottom: 15px;
}

body:not(.home-page) main a {
    color: #087f79;
    text-decoration: none;
    font-weight: 600;
}

body:not(.home-page) main a:hover {
    color: #055d59;
}

/* DEPARTMENTS PAGE */

.departments-page main article,
.departments-page main > div article {
    background: white;
    padding: 25px;
    border: 1px solid #dcefeb;
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.04);
    margin-bottom: 20px;
    transition: 0.3s;
}

.departments-page main article:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0,0,0,0.08);
}

.departments-page main article h3:first-child {
    color: #087f79;
    font-size: 27px;
}

.department-btn {
    display: inline-block;
    background: #087e8b;
    color: #ffffff !important;
    padding: 18px 30px;
    border-radius: 9px;
    font-size: 18px;
    font-weight: bold;
    text-align: center;
    margin-top: 15px;
}

/* DOCTORS PAGE */

.doctors-page main article {
    background: #ffffff;
    border: 1px solid #dcefeb;
    border-radius: 12px;
    padding: 25px;
    margin-bottom: 20px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.05);
    transition: 0.3s;
}

.doctors-page main article:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 25px rgba(0,0,0,0.12);
}

.doctors-page main article h3 {
    color: #087f79;
}

.doctors-page main article a {
    display: inline-block;
    background: #087f79;
    color: white;
    padding: 10px 20px;
    border-radius: 6px;
    margin-top: 10px;
}

.doctors-page main article a:hover {
    background: #055d59;
    color: white;
}

.doctor-card img,
.doctor-photo img {
    transition: transform 0.5s ease;
}

.doctor-card:hover img {
    transform: scale(1.04);
}

/* FORMS */

.appointments-page main form,
.contact-page main form,
.quick-request-page main form,
.login-page main form,
.signup-page main form,
.forgot-page main form {
    background: white;
    padding: 35px;
    border-radius: 14px;
    border: 1px solid #dcefeb;
    box-shadow: 0 5px 20px rgba(0,0,0,0.06);
    max-width: 750px;
    margin: 25px auto;
    display: block;
    animation: formAppear 0.8s ease both;
}

@keyframes formAppear {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

main form label {
    display: block;
    color: #123e43;
    font-weight: 600;
    margin-top: 12px;
}

body:not(.home-page) main input:not([type="checkbox"]),
body:not(.home-page) main select,
body:not(.home-page) main textarea {
    display: block;
    width: 100%;
    padding: 13px;
    border: 1px solid #d3e3df;
    border-radius: 7px;
    background: #fbfefe;
    margin: 8px 0 15px;
    font-family: Arial, sans-serif;
    font-size: 14px;
}

body:not(.home-page) main input[type="checkbox"] {
    width: auto;
    display: inline-block;
    margin-right: 8px;
}

body:not(.home-page) main input:focus,
body:not(.home-page) main select:focus,
body:not(.home-page) main textarea:focus {
    outline: none;
    border-color: #087f79;
    box-shadow: 0 0 0 3px rgba(8,127,121,0.1);
}

/* ALL NORMAL BUTTONS */

body:not(.home-page) main button,
body:not(.home-page) main input[type="submit"] {
    display: inline-block;
    background: #087f79;
    color: white;
    padding: 13px 25px;
    border: none;
    border-radius: 7px;
    font-weight: bold;
    cursor: pointer;
    transition: 0.3s;
}

body:not(.home-page) main button:hover,
body:not(.home-page) main input[type="submit"]:hover {
    background: #055d59;
    transform: translateY(-3px);
}

/* SIGNUP PAGE - COMPLETE FIX */

.signup-page main {
    width: 100%;
    max-width: 100%;
    padding: 40px 20px;
}

.signup-page main > section {
    display: block !important;
    visibility: visible !important;
    opacity: 1 !important;
    max-width: 550px;
    margin: 0 auto 30px;
    padding: 35px;
    background: #ffffff;
    border-radius: 14px;
    box-shadow: 0 5px 20px rgba(0,0,0,0.06);
}

.signup-page main > section h1 {
    font-size: 32px;
    color: #123e43;
}

.signup-page main form {
    display: block !important;
    visibility: visible !important;
    opacity: 1 !important;
    width: 100%;
    max-width: 100%;
    margin: 25px auto;
    padding: 25px;
    background: white;
}

.signup-page main form label {
    display: block;
    color: #123e43;
    margin: 12px 0;
}

.signup-page main form input[type="checkbox"] {
    display: inline-block;
    width: auto;
    margin-right: 8px;
}

.signup-page main button,
.signup-page main input[type="submit"],
.signup-page main input[type="button"] {
    display: block !important;
    visibility: visible !important;
    opacity: 1 !important;
    width: 100% !important;
    min-height: 48px;
    padding: 14px !important;
    margin: 20px 0 !important;
    background: #087e8b !important;
    color: #ffffff !important;
    border: none !important;
    border-radius: 8px !important;
    font-size: 16px !important;
    font-weight: bold !important;
    cursor: pointer;
}

.signup-page main button:hover,
.signup-page main input[type="submit"]:hover {
    background: #066b76 !important;
}

.signup-page main a {
    display: inline-block !important;
    visibility: visible !important;
    opacity: 1 !important;
    color: #087e8b !important;
    text-decoration: underline !important;
    font-weight: bold;
}

.signup-page #signupMessage {
    color: #087e8b;
    font-weight: bold;
    overflow-wrap: anywhere;
}

/* LOGIN PAGE */

.login-page main form,
.forgot-page main form {
    max-width: 480px;
}

.login-page main button,
.forgot-page main button {
    width: 100%;
}

.login-page .login-button {
    width: 100%;
}

/* ABOUT PAGE */

.about-page main section {
    line-height: 1.8;
    animation: sectionAppear 0.8s ease both;
    transition: box-shadow 0.3s ease, transform 0.3s ease;
}

.about-page main section:hover {
    transform: translateY(-5px);
}

.about-page main section h2 {
    border-bottom: 2px solid #e2f2ef;
    padding-bottom: 10px;
}

.about-page .about-button {
    display: inline-block;
    transition: 0.3s;
}

.about-page .about-button:hover {
    transform: translateY(-4px);
    background: #066b75;
}

/* FAQ PAGE */

.faq-page main details {
    background: white;
    border: 1px solid #dcefeb;
    border-radius: 9px;
    padding: 18px;
    margin: 12px 0;
}

.faq-page main summary {
    color: #123e43;
    font-weight: bold;
    cursor: pointer;
}

.faq-page main details p {
    margin-top: 15px;
}

/* PRIVACY AND TERMS */

.privacy-page main section,
.terms-page main section {
    padding: 30px;
    margin-bottom: 18px;
    background: white;
    border-bottom: 1px solid #e0eeeb;
    border-radius: 8px;
    line-height: 1.8;
}

/* ANIMATIONS */

@keyframes sectionAppear {
    from {
        opacity: 0;
        transform: translateY(25px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes appointmentEntrance {
    from {
        opacity: 0;
        transform: translateY(35px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes loginEntrance {
    from {
        opacity: 0;
        transform: translateY(35px) scale(0.97);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

/* APPOINTMENTS ANIMATIONS */

.appointments-page main {
    animation: appointmentEntrance 0.9s ease both;
}

.appointments-page input,
.appointments-page select,
.appointments-page textarea {
    transition: 0.3s;
}

.appointments-page button:hover {
    transform: translateY(-4px);
}

/* FOOTER */

footer {
    background: #123e43;
    color: white;
    padding: 30px 7%;
    text-align: center;
    width: 100%;
    animation: footerAppear 1s ease both;
}

footer h2 {
    color: white;
    margin-bottom: 10px;
}

footer h3 {
    font-size: 20px;
    margin-bottom: 10px;
    color: #8de0d5;
}

footer p {
    color: #d0e4e1;
    font-size: 14px;
    margin: 8px 0;
}

footer a {
    color: white;
    text-decoration: none;
    font-size: 13px;
}

footer a:hover {
    color: #8de0d5;
}

footer hr {
    border: 0;
    border-top: 1px solid #426368;
    margin: 15px 0;
}

@keyframes footerAppear {
    from { opacity: 0; }
    to { opacity: 1; }
}

/* GENERAL HOVER EFFECTS */

button,
input[type="submit"],
.btn,
.button {
    transition: transform 0.3s ease, background-color 0.3s ease,
                box-shadow 0.3s ease;
}

button:hover,
input[type="submit"]:hover,
.btn:hover,
.button:hover {
    box-shadow: 0 7px 18px rgba(8,126,139,0.22);
}

main li {
    transition: transform 0.3s ease, color 0.3s ease;
}

main li:hover {
    transform: translateX(5px);
    color: #087e8b;
}

main img {
    transition: transform 0.4s ease;
}

/* RESPONSIVE DESIGN */

@media (max-width: 900px) {
    header {
        flex-direction: column;
        gap: 18px;
    }

    nav {
        justify-content: center;
        gap: 15px;
    }

    .home-page main > section:first-child {
        grid-template-columns: 1fr;
    }

    .home-page main > section:first-child h1 {
        font-size: 42px;
    }

    .home-page main > section:nth-child(2) > div,
    .home-page main > section:nth-child(3) > div {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 768px) {
    body:not(.home-page) main {
        padding: 25px 15px;
    }

    body:not(.home-page) main > section,
    body:not(.home-page) main > section:first-child {
        padding: 22px;
    }

    body:not(.home-page) main h1 {
        font-size: 28px;
    }

    body:not(.home-page) main h2 {
        font-size: 22px;
    }

    .appointments-page main form,
    .contact-page main form,
    .quick-request-page main form,
    .login-page main form,
    .signup-page main form,
    .forgot-page main form {
        padding: 22px;
    }
}

@media (max-width: 600px) {
    .home-page main > section:nth-child(2) > div,
    .home-page main > section:nth-child(3) > div {
        grid-template-columns: 1fr;
    }

    .home-page main > section:first-child {
        padding: 45px 6%;
    }

    .home-page main > section:first-child h1 {
        font-size: 36px;
    }

    .home-page main > section:nth-child(2),
    .home-page main > section:nth-child(3) {
        padding: 40px 6%;
    }

    .home-page main > section:nth-child(4) {
        margin: 15px 5% 40px;
        padding: 30px 15px;
    }

    .signup-page main > section {
        padding: 20px;
    }

    .signup-page main form {
        padding: 15px;
    }

    footer {
        padding: 25px 6%;
    }
}

/* ACCESSIBILITY */

@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
    }
}
`;function of(){return ne("Terms and Conditions | CuraCare","terms-page"),o.jsxs(o.Fragment,{children:[o.jsx("style",{children:rf})," ",o.jsxs("header",{children:[" ",o.jsx("h2",{children:"✚ CuraCare"})," ",o.jsxs("nav",{children:[" ",o.jsx(b,{to:"/",children:"Home"})," ",o.jsx(b,{to:"/about",children:"About"})," ",o.jsx(b,{to:"/departments",children:"Departments"})," ",o.jsx(b,{to:"/doctors",children:"Doctors"})," ",o.jsx(b,{to:"/appointments",children:"Appointments"})," ",o.jsx(b,{to:"/contact",children:"Contact"})," ",o.jsx(b,{to:"/login",children:"Login"})," "]})," "]})," ",o.jsxs("main",{children:[" ",o.jsxs("section",{children:[" ",o.jsx("h1",{children:"Terms & Conditions"})," ",o.jsx("p",{children:"Last updated: December 2026"})," ",o.jsx("p",{children:" Please read these terms and conditions carefully before using the CuraCare website and services. "})," "]})," ",o.jsxs("section",{children:[" ",o.jsx("h2",{children:"1. Acceptance of Terms"})," ",o.jsx("p",{children:" By accessing or using our website, you agree to follow these terms and conditions. "})," "]})," ",o.jsxs("section",{children:[" ",o.jsx("h2",{children:"2. Use of Website"})," ",o.jsx("p",{children:" You agree to use this website only for lawful purposes and to provide accurate information. "})," "]})," ",o.jsxs("section",{children:[" ",o.jsx("h2",{children:"3. Appointments"})," ",o.jsx("p",{children:" Appointment requests are subject to availability. Please provide correct contact details when booking. An appointment is not confirmed until the hospital provides confirmation. "})," "]})," ",o.jsxs("section",{children:[" ",o.jsx("h2",{children:"4. Medical Disclaimer"})," ",o.jsx("p",{children:" The information on this website is for general information only and is not a replacement for professional medical advice, diagnosis or treatment. "})," "]})," ",o.jsxs("section",{children:[" ",o.jsx("h2",{children:"5. User Responsibilities"})," ",o.jsx("p",{children:" Users are responsible for maintaining the confidentiality of their account details and providing accurate information. "})," "]})," ",o.jsxs("section",{children:[" ",o.jsx("h2",{children:"6. Privacy"})," ",o.jsx("p",{children:" Your personal information is handled according to our Privacy Policy. "})," ",o.jsx(b,{to:"/privacy",children:"Read our Privacy Policy"})," "]})," ",o.jsxs("section",{children:[" ",o.jsx("h2",{children:"7. Changes to Terms"})," ",o.jsx("p",{children:" CuraCare may update these terms when necessary. Updated terms will be published on this page. "})," "]})," ",o.jsxs("section",{children:[" ",o.jsx("h2",{children:"8. Contact Us"})," ",o.jsx("p",{children:" For questions about these terms, contact hello@medicare.example. "})," ",o.jsx(b,{to:"/contact",children:"Contact CuraCare"})," "]})," ",o.jsxs("section",{children:[" ",o.jsx(b,{to:"/signup",children:"Back to Sign Up"})," | ",o.jsx(b,{to:"/",children:"Back to Home"})," "]})," "]})," "]})}const af=`
/* =========================================
   CURACARE HOSPITAL WEBSITE
   COMPLETE STYLESHEET
========================================= */

/* RESET */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, Helvetica, sans-serif;
    background: #f4faf9;
    color: #263b45;
    line-height: 1.6;
    animation: pageEntrance 0.7s ease both;
}

@keyframes pageEntrance {
    from { opacity: 0; }
    to { opacity: 1; }
}

/* HEADER */

header {
    background: #ffffff;
    min-height: 85px;
    padding: 15px 7%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    box-shadow: 0 3px 15px rgba(0,0,0,0.06);
    position: relative;
    z-index: 10;
    animation: headerDrop 0.8s ease both;
}

@keyframes headerDrop {
    from {
        opacity: 0;
        transform: translateY(-25px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

header h2 {
    color: #087e8b;
    font-size: 28px;
    font-weight: bold;
}

nav {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 27px;
}

nav a {
    color: #263b45;
    text-decoration: none;
    font-size: 15px;
    font-weight: 600;
    display: inline-block;
    position: relative;
    transition: 0.3s;
}

nav a:hover {
    color: #087e8b;
    transform: translateY(-2px);
}

/* MAIN */

main {
    width: 100%;
}

main h1 {
    animation: headingAppear 0.9s ease both;
}

@keyframes headingAppear {
    from {
        opacity: 0;
        transform: translateY(25px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* HOME PAGE HERO */

.home-page main > section:first-child {
    background: #e7f5f3;
    padding: 75px 7%;
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 50px;
    min-height: 440px;
}

.home-page main > section:first-child h1 {
    font-size: 55px;
    line-height: 1.15;
    color: #123e43;
    margin-bottom: 20px;
}

.home-page main > section:first-child p {
    font-size: 19px;
    color: #52676b;
    margin-bottom: 28px;
}

.home-page main > section:first-child img {
    width: 100%;
    max-width: 520px;
    height: 300px;
    object-fit: cover;
    border-radius: 18px;
}

.home-page main > section:first-child a {
    display: inline-block;
    background: #087f79;
    color: white;
    padding: 13px 28px;
    border-radius: 7px;
    text-decoration: none;
    font-weight: bold;
}

.home-page main > section:first-child a:hover {
    background: #065d59;
}

.home-page main > section:nth-child(2),
.home-page main > section:nth-child(3) {
    padding: 65px 7%;
}

.home-page main > section:nth-child(2) > h2,
.home-page main > section:nth-child(3) > h2 {
    text-align: center;
    color: #123e43;
    font-size: 32px;
    margin-bottom: 35px;
}

/* HOME DEPARTMENT AND DOCTOR CARDS */

.home-page main > section:nth-child(2) > div,
.home-page main > section:nth-child(3) > div {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 22px;
}

.home-page main article {
    background: #ffffff;
    padding: 28px;
    border-radius: 12px;
    border: 1px solid #e0efec;
    box-shadow: 0 5px 18px rgba(0,0,0,0.04);
    transition: 0.3s;
}

.home-page main article:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0,0,0,0.09);
}

/* HOME APPOINTMENT BANNER */

.home-page main > section:nth-child(4) {
    background: #087f79;
    margin: 20px 7% 65px;
    padding: 45px;
    border-radius: 14px;
    text-align: center;
    color: white;
}

.home-page main > section:nth-child(4) h2 {
    color: white;
    font-size: 30px;
    margin-bottom: 10px;
}

.home-page main > section:nth-child(4) a {
    display: inline-block;
    background: white;
    color: #087f79;
    padding: 12px 28px;
    border-radius: 6px;
    text-decoration: none;
    font-weight: bold;
}

/* OTHER WEBSITE PAGES */

body:not(.home-page) {
    background: #f4faf9;
}

body:not(.home-page) main {
    width: 100%;
    max-width: 1200px;
    margin: auto;
    padding: 45px 30px;
}

body:not(.home-page) main > section {
    display: block;
    min-height: auto;
    padding: 30px;
    margin-bottom: 25px;
    background: #ffffff;
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.04);
    animation: sectionAppear 0.8s ease both;
}

body:not(.home-page) main > section:first-child {
    display: block;
    min-height: auto;
    background: #e7f5f3;
    padding: 40px;
}

body:not(.home-page) main h1 {
    color: #123e43;
    font-size: 36px;
    margin-bottom: 15px;
}

body:not(.home-page) main h2 {
    color: #087f79;
    font-size: 25px;
    margin-bottom: 20px;
}

body:not(.home-page) main h3 {
    color: #123e43;
    font-size: 19px;
    margin-bottom: 10px;
}

body:not(.home-page) main p {
    color: #607477;
    margin-bottom: 15px;
}

body:not(.home-page) main a {
    color: #087f79;
    text-decoration: none;
    font-weight: 600;
}

body:not(.home-page) main a:hover {
    color: #055d59;
}

/* DEPARTMENTS PAGE */

.departments-page main article,
.departments-page main > div article {
    background: white;
    padding: 25px;
    border: 1px solid #dcefeb;
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.04);
    margin-bottom: 20px;
    transition: 0.3s;
}

.departments-page main article:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0,0,0,0.08);
}

.departments-page main article h3:first-child {
    color: #087f79;
    font-size: 27px;
}

.department-btn {
    display: inline-block;
    background: #087e8b;
    color: #ffffff !important;
    padding: 18px 30px;
    border-radius: 9px;
    font-size: 18px;
    font-weight: bold;
    text-align: center;
    margin-top: 15px;
}

/* DOCTORS PAGE */

.doctors-page main article {
    background: #ffffff;
    border: 1px solid #dcefeb;
    border-radius: 12px;
    padding: 25px;
    margin-bottom: 20px;
    box-shadow: 0 4px 15px rgba(0,0,0,0.05);
    transition: 0.3s;
}

.doctors-page main article:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 25px rgba(0,0,0,0.12);
}

.doctors-page main article h3 {
    color: #087f79;
}

.doctors-page main article a {
    display: inline-block;
    background: #087f79;
    color: white;
    padding: 10px 20px;
    border-radius: 6px;
    margin-top: 10px;
}

.doctors-page main article a:hover {
    background: #055d59;
    color: white;
}

.doctor-card img,
.doctor-photo img {
    transition: transform 0.5s ease;
}

.doctor-card:hover img {
    transform: scale(1.04);
}

/* FORMS */

.appointments-page main form,
.contact-page main form,
.quick-request-page main form,
.login-page main form,
.signup-page main form,
.forgot-page main form {
    background: white;
    padding: 35px;
    border-radius: 14px;
    border: 1px solid #dcefeb;
    box-shadow: 0 5px 20px rgba(0,0,0,0.06);
    max-width: 750px;
    margin: 25px auto;
    display: block;
    animation: formAppear 0.8s ease both;
}

@keyframes formAppear {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

main form label {
    display: block;
    color: #123e43;
    font-weight: 600;
    margin-top: 12px;
}

body:not(.home-page) main input:not([type="checkbox"]),
body:not(.home-page) main select,
body:not(.home-page) main textarea {
    display: block;
    width: 100%;
    padding: 13px;
    border: 1px solid #d3e3df;
    border-radius: 7px;
    background: #fbfefe;
    margin: 8px 0 15px;
    font-family: Arial, sans-serif;
    font-size: 14px;
}

body:not(.home-page) main input[type="checkbox"] {
    width: auto;
    display: inline-block;
    margin-right: 8px;
}

body:not(.home-page) main input:focus,
body:not(.home-page) main select:focus,
body:not(.home-page) main textarea:focus {
    outline: none;
    border-color: #087f79;
    box-shadow: 0 0 0 3px rgba(8,127,121,0.1);
}

/* ALL NORMAL BUTTONS */

body:not(.home-page) main button,
body:not(.home-page) main input[type="submit"] {
    display: inline-block;
    background: #087f79;
    color: white;
    padding: 13px 25px;
    border: none;
    border-radius: 7px;
    font-weight: bold;
    cursor: pointer;
    transition: 0.3s;
}

body:not(.home-page) main button:hover,
body:not(.home-page) main input[type="submit"]:hover {
    background: #055d59;
    transform: translateY(-3px);
}

/* SIGNUP PAGE - COMPLETE FIX */

.signup-page main {
    width: 100%;
    max-width: 100%;
    padding: 40px 20px;
}

.signup-page main > section {
    display: block !important;
    visibility: visible !important;
    opacity: 1 !important;
    max-width: 550px;
    margin: 0 auto 30px;
    padding: 35px;
    background: #ffffff;
    border-radius: 14px;
    box-shadow: 0 5px 20px rgba(0,0,0,0.06);
}

.signup-page main > section h1 {
    font-size: 32px;
    color: #123e43;
}

.signup-page main form {
    display: block !important;
    visibility: visible !important;
    opacity: 1 !important;
    width: 100%;
    max-width: 100%;
    margin: 25px auto;
    padding: 25px;
    background: white;
}

.signup-page main form label {
    display: block;
    color: #123e43;
    margin: 12px 0;
}

.signup-page main form input[type="checkbox"] {
    display: inline-block;
    width: auto;
    margin-right: 8px;
}

.signup-page main button,
.signup-page main input[type="submit"],
.signup-page main input[type="button"] {
    display: block !important;
    visibility: visible !important;
    opacity: 1 !important;
    width: 100% !important;
    min-height: 48px;
    padding: 14px !important;
    margin: 20px 0 !important;
    background: #087e8b !important;
    color: #ffffff !important;
    border: none !important;
    border-radius: 8px !important;
    font-size: 16px !important;
    font-weight: bold !important;
    cursor: pointer;
}

.signup-page main button:hover,
.signup-page main input[type="submit"]:hover {
    background: #066b76 !important;
}

.signup-page main a {
    display: inline-block !important;
    visibility: visible !important;
    opacity: 1 !important;
    color: #087e8b !important;
    text-decoration: underline !important;
    font-weight: bold;
}

.signup-page #signupMessage {
    color: #087e8b;
    font-weight: bold;
    overflow-wrap: anywhere;
}

/* LOGIN PAGE */

.login-page main form,
.forgot-page main form {
    max-width: 480px;
}

.login-page main button,
.forgot-page main button {
    width: 100%;
}

.login-page .login-button {
    width: 100%;
}

/* ABOUT PAGE */

.about-page main section {
    line-height: 1.8;
    animation: sectionAppear 0.8s ease both;
    transition: box-shadow 0.3s ease, transform 0.3s ease;
}

.about-page main section:hover {
    transform: translateY(-5px);
}

.about-page main section h2 {
    border-bottom: 2px solid #e2f2ef;
    padding-bottom: 10px;
}

.about-page .about-button {
    display: inline-block;
    transition: 0.3s;
}

.about-page .about-button:hover {
    transform: translateY(-4px);
    background: #066b75;
}

/* FAQ PAGE */

.faq-page main details {
    background: white;
    border: 1px solid #dcefeb;
    border-radius: 9px;
    padding: 18px;
    margin: 12px 0;
}

.faq-page main summary {
    color: #123e43;
    font-weight: bold;
    cursor: pointer;
}

.faq-page main details p {
    margin-top: 15px;
}

/* PRIVACY AND TERMS */

.privacy-page main section,
.terms-page main section {
    padding: 30px;
    margin-bottom: 18px;
    background: white;
    border-bottom: 1px solid #e0eeeb;
    border-radius: 8px;
    line-height: 1.8;
}

/* ANIMATIONS */

@keyframes sectionAppear {
    from {
        opacity: 0;
        transform: translateY(25px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes appointmentEntrance {
    from {
        opacity: 0;
        transform: translateY(35px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes loginEntrance {
    from {
        opacity: 0;
        transform: translateY(35px) scale(0.97);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

/* APPOINTMENTS ANIMATIONS */

.appointments-page main {
    animation: appointmentEntrance 0.9s ease both;
}

.appointments-page input,
.appointments-page select,
.appointments-page textarea {
    transition: 0.3s;
}

.appointments-page button:hover {
    transform: translateY(-4px);
}

/* FOOTER */

footer {
    background: #123e43;
    color: white;
    padding: 30px 7%;
    text-align: center;
    width: 100%;
    animation: footerAppear 1s ease both;
}

footer h2 {
    color: white;
    margin-bottom: 10px;
}

footer h3 {
    font-size: 20px;
    margin-bottom: 10px;
    color: #8de0d5;
}

footer p {
    color: #d0e4e1;
    font-size: 14px;
    margin: 8px 0;
}

footer a {
    color: white;
    text-decoration: none;
    font-size: 13px;
}

footer a:hover {
    color: #8de0d5;
}

footer hr {
    border: 0;
    border-top: 1px solid #426368;
    margin: 15px 0;
}

@keyframes footerAppear {
    from { opacity: 0; }
    to { opacity: 1; }
}

/* GENERAL HOVER EFFECTS */

button,
input[type="submit"],
.btn,
.button {
    transition: transform 0.3s ease, background-color 0.3s ease,
                box-shadow 0.3s ease;
}

button:hover,
input[type="submit"]:hover,
.btn:hover,
.button:hover {
    box-shadow: 0 7px 18px rgba(8,126,139,0.22);
}

main li {
    transition: transform 0.3s ease, color 0.3s ease;
}

main li:hover {
    transform: translateX(5px);
    color: #087e8b;
}

main img {
    transition: transform 0.4s ease;
}

/* RESPONSIVE DESIGN */

@media (max-width: 900px) {
    header {
        flex-direction: column;
        gap: 18px;
    }

    nav {
        justify-content: center;
        gap: 15px;
    }

    .home-page main > section:first-child {
        grid-template-columns: 1fr;
    }

    .home-page main > section:first-child h1 {
        font-size: 42px;
    }

    .home-page main > section:nth-child(2) > div,
    .home-page main > section:nth-child(3) > div {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 768px) {
    body:not(.home-page) main {
        padding: 25px 15px;
    }

    body:not(.home-page) main > section,
    body:not(.home-page) main > section:first-child {
        padding: 22px;
    }

    body:not(.home-page) main h1 {
        font-size: 28px;
    }

    body:not(.home-page) main h2 {
        font-size: 22px;
    }

    .appointments-page main form,
    .contact-page main form,
    .quick-request-page main form,
    .login-page main form,
    .signup-page main form,
    .forgot-page main form {
        padding: 22px;
    }
}

@media (max-width: 600px) {
    .home-page main > section:nth-child(2) > div,
    .home-page main > section:nth-child(3) > div {
        grid-template-columns: 1fr;
    }

    .home-page main > section:first-child {
        padding: 45px 6%;
    }

    .home-page main > section:first-child h1 {
        font-size: 36px;
    }

    .home-page main > section:nth-child(2),
    .home-page main > section:nth-child(3) {
        padding: 40px 6%;
    }

    .home-page main > section:nth-child(4) {
        margin: 15px 5% 40px;
        padding: 30px 15px;
    }

    .signup-page main > section {
        padding: 20px;
    }

    .signup-page main form {
        padding: 15px;
    }

    footer {
        padding: 25px 6%;
    }
}

/* ACCESSIBILITY */

@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
    }
}
`;function sf(){return ne("Quick Request | CuraCare",""),o.jsxs(o.Fragment,{children:[o.jsx("style",{children:af})," ",o.jsxs("header",{children:[" ",o.jsx("h2",{children:"✚ CuraCare"})," ",o.jsxs("nav",{children:[" ",o.jsx(b,{to:"/",children:"Home"})," ",o.jsx(b,{to:"/about",children:"About"})," ",o.jsx(b,{to:"/departments",children:"Departments"})," ",o.jsx(b,{to:"/doctors",children:"Doctors"})," ",o.jsx(b,{to:"/appointments",children:"Appointments"})," ",o.jsx(b,{to:"/contact",children:"Contact"})," "]})," "]})," ",o.jsxs("main",{children:[" ",o.jsx("h1",{children:"Quick Request"})," ",o.jsx("p",{children:"Need assistance? Send us your request and our team will contact you."})," ",o.jsxs("form",{onSubmit:Bt,children:[" ",o.jsx("label",{children:"Full Name"})," ",o.jsx("input",{type:"text",placeholder:"Enter your name",required:!0})," ",o.jsx("label",{children:"Email Address"})," ",o.jsx("input",{type:"email",placeholder:"Enter your email",required:!0})," ",o.jsx("label",{children:"Phone Number"})," ",o.jsx("input",{type:"tel",placeholder:"Enter your phone number",required:!0})," ",o.jsx("label",{children:"Request Type"})," ",o.jsxs("select",{required:!0,children:[" ",o.jsx("option",{value:"",children:"Select request type"})," ",o.jsx("option",{children:"General Enquiry"})," ",o.jsx("option",{children:"Appointment Assistance"})," ",o.jsx("option",{children:"Department Enquiry"})," ",o.jsx("option",{children:"Other"})," "]})," ",o.jsx("label",{children:"Message"})," ",o.jsx("textarea",{placeholder:"Describe your request"})," ",o.jsx("button",{type:"submit",children:"Submit Request"})," "]})," "]})," "]})}function lf(){return o.jsx(Tm,{children:o.jsxs(Em,{children:[o.jsx(Fn,{path:"/",element:o.jsx(cc,{})}),o.jsx(Fn,{path:"/about",element:o.jsx(Lm,{})}),o.jsx(Fn,{path:"/departments",element:o.jsx(Ym,{})}),o.jsx(Fn,{path:"/doctors",element:o.jsx(Bm,{})}),o.jsx(Fn,{path:"/appointments",element:o.jsx(Gm,{})}),o.jsx(Fn,{path:"/contact",element:o.jsx(qm,{})}),o.jsx(Fn,{path:"/login",element:o.jsx($m,{})}),o.jsx(Fn,{path:"/signup",element:o.jsx(Km,{})}),o.jsx(Fn,{path:"/forgot-password",element:o.jsx(Jm,{})}),o.jsx(Fn,{path:"/faq",element:o.jsx(nf,{})}),o.jsx(Fn,{path:"/privacy",element:o.jsx(tf,{})}),o.jsx(Fn,{path:"/terms",element:o.jsx(of,{})}),o.jsx(Fn,{path:"/quick-request",element:o.jsx(sf,{})}),o.jsx(Fn,{path:"*",element:o.jsx(cc,{})})]})})}Tu.createRoot(document.getElementById("root")).render(o.jsx(lf,{}));
