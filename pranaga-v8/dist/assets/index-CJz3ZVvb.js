(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(a){if(a.ep)return;a.ep=!0;const s=n(a);fetch(a.href,s)}})();function Bu(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var hl={exports:{}},fa={},gl={exports:{}},_={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ar=Symbol.for("react.element"),Uu=Symbol.for("react.portal"),Wu=Symbol.for("react.fragment"),$u=Symbol.for("react.strict_mode"),Hu=Symbol.for("react.profiler"),Vu=Symbol.for("react.provider"),Gu=Symbol.for("react.context"),qu=Symbol.for("react.forward_ref"),Yu=Symbol.for("react.suspense"),Qu=Symbol.for("react.memo"),Ku=Symbol.for("react.lazy"),no=Symbol.iterator;function Xu(e){return e===null||typeof e!="object"?null:(e=no&&e[no]||e["@@iterator"],typeof e=="function"?e:null)}var xl={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},yl=Object.assign,vl={};function mn(e,t,n){this.props=e,this.context=t,this.refs=vl,this.updater=n||xl}mn.prototype.isReactComponent={};mn.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};mn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function wl(){}wl.prototype=mn.prototype;function is(e,t,n){this.props=e,this.context=t,this.refs=vl,this.updater=n||xl}var ss=is.prototype=new wl;ss.constructor=is;yl(ss,mn.prototype);ss.isPureReactComponent=!0;var ro=Array.isArray,bl=Object.prototype.hasOwnProperty,os={current:null},kl={key:!0,ref:!0,__self:!0,__source:!0};function jl(e,t,n){var r,a={},s=null,o=null;if(t!=null)for(r in t.ref!==void 0&&(o=t.ref),t.key!==void 0&&(s=""+t.key),t)bl.call(t,r)&&!kl.hasOwnProperty(r)&&(a[r]=t[r]);var l=arguments.length-2;if(l===1)a.children=n;else if(1<l){for(var c=Array(l),p=0;p<l;p++)c[p]=arguments[p+2];a.children=c}if(e&&e.defaultProps)for(r in l=e.defaultProps,l)a[r]===void 0&&(a[r]=l[r]);return{$$typeof:ar,type:e,key:s,ref:o,props:a,_owner:os.current}}function Zu(e,t){return{$$typeof:ar,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function ls(e){return typeof e=="object"&&e!==null&&e.$$typeof===ar}function Ju(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var ao=/\/+/g;function Ma(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Ju(""+e.key):t.toString(36)}function Tr(e,t,n,r,a){var s=typeof e;(s==="undefined"||s==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case ar:case Uu:o=!0}}if(o)return o=e,a=a(o),e=r===""?"."+Ma(o,0):r,ro(a)?(n="",e!=null&&(n=e.replace(ao,"$&/")+"/"),Tr(a,t,n,"",function(p){return p})):a!=null&&(ls(a)&&(a=Zu(a,n+(!a.key||o&&o.key===a.key?"":(""+a.key).replace(ao,"$&/")+"/")+e)),t.push(a)),1;if(o=0,r=r===""?".":r+":",ro(e))for(var l=0;l<e.length;l++){s=e[l];var c=r+Ma(s,l);o+=Tr(s,t,n,c,a)}else if(c=Xu(e),typeof c=="function")for(e=c.call(e),l=0;!(s=e.next()).done;)s=s.value,c=r+Ma(s,l++),o+=Tr(s,t,n,c,a);else if(s==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return o}function dr(e,t,n){if(e==null)return e;var r=[],a=0;return Tr(e,r,"","",function(s){return t.call(n,s,a++)}),r}function ed(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ce={current:null},Lr={transition:null},td={ReactCurrentDispatcher:ce,ReactCurrentBatchConfig:Lr,ReactCurrentOwner:os};function Nl(){throw Error("act(...) is not supported in production builds of React.")}_.Children={map:dr,forEach:function(e,t,n){dr(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return dr(e,function(){t++}),t},toArray:function(e){return dr(e,function(t){return t})||[]},only:function(e){if(!ls(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};_.Component=mn;_.Fragment=Wu;_.Profiler=Hu;_.PureComponent=is;_.StrictMode=$u;_.Suspense=Yu;_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=td;_.act=Nl;_.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=yl({},e.props),a=e.key,s=e.ref,o=e._owner;if(t!=null){if(t.ref!==void 0&&(s=t.ref,o=os.current),t.key!==void 0&&(a=""+t.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(c in t)bl.call(t,c)&&!kl.hasOwnProperty(c)&&(r[c]=t[c]===void 0&&l!==void 0?l[c]:t[c])}var c=arguments.length-2;if(c===1)r.children=n;else if(1<c){l=Array(c);for(var p=0;p<c;p++)l[p]=arguments[p+2];r.children=l}return{$$typeof:ar,type:e.type,key:a,ref:s,props:r,_owner:o}};_.createContext=function(e){return e={$$typeof:Gu,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Vu,_context:e},e.Consumer=e};_.createElement=jl;_.createFactory=function(e){var t=jl.bind(null,e);return t.type=e,t};_.createRef=function(){return{current:null}};_.forwardRef=function(e){return{$$typeof:qu,render:e}};_.isValidElement=ls;_.lazy=function(e){return{$$typeof:Ku,_payload:{_status:-1,_result:e},_init:ed}};_.memo=function(e,t){return{$$typeof:Qu,type:e,compare:t===void 0?null:t}};_.startTransition=function(e){var t=Lr.transition;Lr.transition={};try{e()}finally{Lr.transition=t}};_.unstable_act=Nl;_.useCallback=function(e,t){return ce.current.useCallback(e,t)};_.useContext=function(e){return ce.current.useContext(e)};_.useDebugValue=function(){};_.useDeferredValue=function(e){return ce.current.useDeferredValue(e)};_.useEffect=function(e,t){return ce.current.useEffect(e,t)};_.useId=function(){return ce.current.useId()};_.useImperativeHandle=function(e,t,n){return ce.current.useImperativeHandle(e,t,n)};_.useInsertionEffect=function(e,t){return ce.current.useInsertionEffect(e,t)};_.useLayoutEffect=function(e,t){return ce.current.useLayoutEffect(e,t)};_.useMemo=function(e,t){return ce.current.useMemo(e,t)};_.useReducer=function(e,t,n){return ce.current.useReducer(e,t,n)};_.useRef=function(e){return ce.current.useRef(e)};_.useState=function(e){return ce.current.useState(e)};_.useSyncExternalStore=function(e,t,n){return ce.current.useSyncExternalStore(e,t,n)};_.useTransition=function(){return ce.current.useTransition()};_.version="18.3.1";gl.exports=_;var b=gl.exports;const nd=Bu(b);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rd=b,ad=Symbol.for("react.element"),id=Symbol.for("react.fragment"),sd=Object.prototype.hasOwnProperty,od=rd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,ld={key:!0,ref:!0,__self:!0,__source:!0};function Sl(e,t,n){var r,a={},s=null,o=null;n!==void 0&&(s=""+n),t.key!==void 0&&(s=""+t.key),t.ref!==void 0&&(o=t.ref);for(r in t)sd.call(t,r)&&!ld.hasOwnProperty(r)&&(a[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)a[r]===void 0&&(a[r]=t[r]);return{$$typeof:ad,type:e,key:s,ref:o,props:a,_owner:od.current}}fa.Fragment=id;fa.jsx=Sl;fa.jsxs=Sl;hl.exports=fa;var i=hl.exports,ui={},Pl={exports:{}},be={},Cl={exports:{}},zl={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(E,I){var R=E.length;E.push(I);e:for(;0<R;){var G=R-1>>>1,X=E[G];if(0<a(X,I))E[G]=I,E[R]=X,R=G;else break e}}function n(E){return E.length===0?null:E[0]}function r(E){if(E.length===0)return null;var I=E[0],R=E.pop();if(R!==I){E[0]=R;e:for(var G=0,X=E.length,cr=X>>>1;G<cr;){var kt=2*(G+1)-1,La=E[kt],jt=kt+1,ur=E[jt];if(0>a(La,R))jt<X&&0>a(ur,La)?(E[G]=ur,E[jt]=R,G=jt):(E[G]=La,E[kt]=R,G=kt);else if(jt<X&&0>a(ur,R))E[G]=ur,E[jt]=R,G=jt;else break e}}return I}function a(E,I){var R=E.sortIndex-I.sortIndex;return R!==0?R:E.id-I.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;e.unstable_now=function(){return s.now()}}else{var o=Date,l=o.now();e.unstable_now=function(){return o.now()-l}}var c=[],p=[],x=1,h=null,m=3,g=!1,v=!1,k=!1,S=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,d=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function u(E){for(var I=n(p);I!==null;){if(I.callback===null)r(p);else if(I.startTime<=E)r(p),I.sortIndex=I.expirationTime,t(c,I);else break;I=n(p)}}function w(E){if(k=!1,u(E),!v)if(n(c)!==null)v=!0,Ea(y);else{var I=n(p);I!==null&&Ta(w,I.startTime-E)}}function y(E,I){v=!1,k&&(k=!1,f(T),T=-1),g=!0;var R=m;try{for(u(I),h=n(c);h!==null&&(!(h.expirationTime>I)||E&&!ge());){var G=h.callback;if(typeof G=="function"){h.callback=null,m=h.priorityLevel;var X=G(h.expirationTime<=I);I=e.unstable_now(),typeof X=="function"?h.callback=X:h===n(c)&&r(c),u(I)}else r(c);h=n(c)}if(h!==null)var cr=!0;else{var kt=n(p);kt!==null&&Ta(w,kt.startTime-I),cr=!1}return cr}finally{h=null,m=R,g=!1}}var P=!1,C=null,T=-1,N=5,M=-1;function ge(){return!(e.unstable_now()-M<N)}function $e(){if(C!==null){var E=e.unstable_now();M=E;var I=!0;try{I=C(!0,E)}finally{I?bt():(P=!1,C=null)}}else P=!1}var bt;if(typeof d=="function")bt=function(){d($e)};else if(typeof MessageChannel<"u"){var to=new MessageChannel,Du=to.port2;to.port1.onmessage=$e,bt=function(){Du.postMessage(null)}}else bt=function(){S($e,0)};function Ea(E){C=E,P||(P=!0,bt())}function Ta(E,I){T=S(function(){E(e.unstable_now())},I)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(E){E.callback=null},e.unstable_continueExecution=function(){v||g||(v=!0,Ea(y))},e.unstable_forceFrameRate=function(E){0>E||125<E?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<E?Math.floor(1e3/E):5},e.unstable_getCurrentPriorityLevel=function(){return m},e.unstable_getFirstCallbackNode=function(){return n(c)},e.unstable_next=function(E){switch(m){case 1:case 2:case 3:var I=3;break;default:I=m}var R=m;m=I;try{return E()}finally{m=R}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(E,I){switch(E){case 1:case 2:case 3:case 4:case 5:break;default:E=3}var R=m;m=E;try{return I()}finally{m=R}},e.unstable_scheduleCallback=function(E,I,R){var G=e.unstable_now();switch(typeof R=="object"&&R!==null?(R=R.delay,R=typeof R=="number"&&0<R?G+R:G):R=G,E){case 1:var X=-1;break;case 2:X=250;break;case 5:X=1073741823;break;case 4:X=1e4;break;default:X=5e3}return X=R+X,E={id:x++,callback:I,priorityLevel:E,startTime:R,expirationTime:X,sortIndex:-1},R>G?(E.sortIndex=R,t(p,E),n(c)===null&&E===n(p)&&(k?(f(T),T=-1):k=!0,Ta(w,R-G))):(E.sortIndex=X,t(c,E),v||g||(v=!0,Ea(y))),E},e.unstable_shouldYield=ge,e.unstable_wrapCallback=function(E){var I=m;return function(){var R=m;m=I;try{return E.apply(this,arguments)}finally{m=R}}}})(zl);Cl.exports=zl;var cd=Cl.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ud=b,we=cd;function j(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var El=new Set,Bn={};function Ot(e,t){sn(e,t),sn(e+"Capture",t)}function sn(e,t){for(Bn[e]=t,e=0;e<t.length;e++)El.add(t[e])}var Qe=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),di=Object.prototype.hasOwnProperty,dd=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,io={},so={};function pd(e){return di.call(so,e)?!0:di.call(io,e)?!1:dd.test(e)?so[e]=!0:(io[e]=!0,!1)}function fd(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function md(e,t,n,r){if(t===null||typeof t>"u"||fd(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function ue(e,t,n,r,a,s,o){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=a,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=s,this.removeEmptyString=o}var ne={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){ne[e]=new ue(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];ne[t]=new ue(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){ne[e]=new ue(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){ne[e]=new ue(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){ne[e]=new ue(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){ne[e]=new ue(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){ne[e]=new ue(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){ne[e]=new ue(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){ne[e]=new ue(e,5,!1,e.toLowerCase(),null,!1,!1)});var cs=/[\-:]([a-z])/g;function us(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(cs,us);ne[t]=new ue(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(cs,us);ne[t]=new ue(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(cs,us);ne[t]=new ue(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){ne[e]=new ue(e,1,!1,e.toLowerCase(),null,!1,!1)});ne.xlinkHref=new ue("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){ne[e]=new ue(e,1,!1,e.toLowerCase(),null,!0,!0)});function ds(e,t,n,r){var a=ne.hasOwnProperty(t)?ne[t]:null;(a!==null?a.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(md(t,n,a,r)&&(n=null),r||a===null?pd(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):a.mustUseProperty?e[a.propertyName]=n===null?a.type===3?!1:"":n:(t=a.attributeName,r=a.attributeNamespace,n===null?e.removeAttribute(t):(a=a.type,n=a===3||a===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var et=ud.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,pr=Symbol.for("react.element"),Ut=Symbol.for("react.portal"),Wt=Symbol.for("react.fragment"),ps=Symbol.for("react.strict_mode"),pi=Symbol.for("react.profiler"),Tl=Symbol.for("react.provider"),Ll=Symbol.for("react.context"),fs=Symbol.for("react.forward_ref"),fi=Symbol.for("react.suspense"),mi=Symbol.for("react.suspense_list"),ms=Symbol.for("react.memo"),nt=Symbol.for("react.lazy"),Ml=Symbol.for("react.offscreen"),oo=Symbol.iterator;function yn(e){return e===null||typeof e!="object"?null:(e=oo&&e[oo]||e["@@iterator"],typeof e=="function"?e:null)}var H=Object.assign,Ia;function Pn(e){if(Ia===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Ia=t&&t[1]||""}return`
`+Ia+e}var Ra=!1;function _a(e,t){if(!e||Ra)return"";Ra=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(p){var r=p}Reflect.construct(e,[],t)}else{try{t.call()}catch(p){r=p}e.call(t.prototype)}else{try{throw Error()}catch(p){r=p}e()}}catch(p){if(p&&r&&typeof p.stack=="string"){for(var a=p.stack.split(`
`),s=r.stack.split(`
`),o=a.length-1,l=s.length-1;1<=o&&0<=l&&a[o]!==s[l];)l--;for(;1<=o&&0<=l;o--,l--)if(a[o]!==s[l]){if(o!==1||l!==1)do if(o--,l--,0>l||a[o]!==s[l]){var c=`
`+a[o].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=o&&0<=l);break}}}finally{Ra=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Pn(e):""}function hd(e){switch(e.tag){case 5:return Pn(e.type);case 16:return Pn("Lazy");case 13:return Pn("Suspense");case 19:return Pn("SuspenseList");case 0:case 2:case 15:return e=_a(e.type,!1),e;case 11:return e=_a(e.type.render,!1),e;case 1:return e=_a(e.type,!0),e;default:return""}}function hi(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Wt:return"Fragment";case Ut:return"Portal";case pi:return"Profiler";case ps:return"StrictMode";case fi:return"Suspense";case mi:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Ll:return(e.displayName||"Context")+".Consumer";case Tl:return(e._context.displayName||"Context")+".Provider";case fs:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ms:return t=e.displayName||null,t!==null?t:hi(e.type)||"Memo";case nt:t=e._payload,e=e._init;try{return hi(e(t))}catch{}}return null}function gd(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return hi(t);case 8:return t===ps?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function gt(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Il(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function xd(e){var t=Il(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var a=n.get,s=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(o){r=""+o,s.call(this,o)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function fr(e){e._valueTracker||(e._valueTracker=xd(e))}function Rl(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=Il(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Wr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function gi(e,t){var n=t.checked;return H({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function lo(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=gt(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function _l(e,t){t=t.checked,t!=null&&ds(e,"checked",t,!1)}function xi(e,t){_l(e,t);var n=gt(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?yi(e,t.type,n):t.hasOwnProperty("defaultValue")&&yi(e,t.type,gt(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function co(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function yi(e,t,n){(t!=="number"||Wr(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Cn=Array.isArray;function Jt(e,t,n,r){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&r&&(e[n].defaultSelected=!0)}else{for(n=""+gt(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,r&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function vi(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(j(91));return H({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function uo(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(j(92));if(Cn(n)){if(1<n.length)throw Error(j(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:gt(n)}}function Al(e,t){var n=gt(t.value),r=gt(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function po(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Ol(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function wi(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Ol(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var mr,Fl=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,a){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,a)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(mr=mr||document.createElement("div"),mr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=mr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Un(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Ln={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},yd=["Webkit","ms","Moz","O"];Object.keys(Ln).forEach(function(e){yd.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Ln[t]=Ln[e]})});function Dl(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Ln.hasOwnProperty(e)&&Ln[e]?(""+t).trim():t+"px"}function Bl(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,a=Dl(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,a):e[n]=a}}var vd=H({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function bi(e,t){if(t){if(vd[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(j(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(j(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(j(61))}if(t.style!=null&&typeof t.style!="object")throw Error(j(62))}}function ki(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ji=null;function hs(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ni=null,en=null,tn=null;function fo(e){if(e=or(e)){if(typeof Ni!="function")throw Error(j(280));var t=e.stateNode;t&&(t=ya(t),Ni(e.stateNode,e.type,t))}}function Ul(e){en?tn?tn.push(e):tn=[e]:en=e}function Wl(){if(en){var e=en,t=tn;if(tn=en=null,fo(e),t)for(e=0;e<t.length;e++)fo(t[e])}}function $l(e,t){return e(t)}function Hl(){}var Aa=!1;function Vl(e,t,n){if(Aa)return e(t,n);Aa=!0;try{return $l(e,t,n)}finally{Aa=!1,(en!==null||tn!==null)&&(Hl(),Wl())}}function Wn(e,t){var n=e.stateNode;if(n===null)return null;var r=ya(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(j(231,t,typeof n));return n}var Si=!1;if(Qe)try{var vn={};Object.defineProperty(vn,"passive",{get:function(){Si=!0}}),window.addEventListener("test",vn,vn),window.removeEventListener("test",vn,vn)}catch{Si=!1}function wd(e,t,n,r,a,s,o,l,c){var p=Array.prototype.slice.call(arguments,3);try{t.apply(n,p)}catch(x){this.onError(x)}}var Mn=!1,$r=null,Hr=!1,Pi=null,bd={onError:function(e){Mn=!0,$r=e}};function kd(e,t,n,r,a,s,o,l,c){Mn=!1,$r=null,wd.apply(bd,arguments)}function jd(e,t,n,r,a,s,o,l,c){if(kd.apply(this,arguments),Mn){if(Mn){var p=$r;Mn=!1,$r=null}else throw Error(j(198));Hr||(Hr=!0,Pi=p)}}function Ft(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Gl(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function mo(e){if(Ft(e)!==e)throw Error(j(188))}function Nd(e){var t=e.alternate;if(!t){if(t=Ft(e),t===null)throw Error(j(188));return t!==e?null:e}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return mo(a),e;if(s===r)return mo(a),t;s=s.sibling}throw Error(j(188))}if(n.return!==r.return)n=a,r=s;else{for(var o=!1,l=a.child;l;){if(l===n){o=!0,n=a,r=s;break}if(l===r){o=!0,r=a,n=s;break}l=l.sibling}if(!o){for(l=s.child;l;){if(l===n){o=!0,n=s,r=a;break}if(l===r){o=!0,r=s,n=a;break}l=l.sibling}if(!o)throw Error(j(189))}}if(n.alternate!==r)throw Error(j(190))}if(n.tag!==3)throw Error(j(188));return n.stateNode.current===n?e:t}function ql(e){return e=Nd(e),e!==null?Yl(e):null}function Yl(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Yl(e);if(t!==null)return t;e=e.sibling}return null}var Ql=we.unstable_scheduleCallback,ho=we.unstable_cancelCallback,Sd=we.unstable_shouldYield,Pd=we.unstable_requestPaint,q=we.unstable_now,Cd=we.unstable_getCurrentPriorityLevel,gs=we.unstable_ImmediatePriority,Kl=we.unstable_UserBlockingPriority,Vr=we.unstable_NormalPriority,zd=we.unstable_LowPriority,Xl=we.unstable_IdlePriority,ma=null,Ue=null;function Ed(e){if(Ue&&typeof Ue.onCommitFiberRoot=="function")try{Ue.onCommitFiberRoot(ma,e,void 0,(e.current.flags&128)===128)}catch{}}var Re=Math.clz32?Math.clz32:Md,Td=Math.log,Ld=Math.LN2;function Md(e){return e>>>=0,e===0?32:31-(Td(e)/Ld|0)|0}var hr=64,gr=4194304;function zn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Gr(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,a=e.suspendedLanes,s=e.pingedLanes,o=n&268435455;if(o!==0){var l=o&~a;l!==0?r=zn(l):(s&=o,s!==0&&(r=zn(s)))}else o=n&~a,o!==0?r=zn(o):s!==0&&(r=zn(s));if(r===0)return 0;if(t!==0&&t!==r&&!(t&a)&&(a=r&-r,s=t&-t,a>=s||a===16&&(s&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Re(t),a=1<<n,r|=e[n],t&=~a;return r}function Id(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Rd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,a=e.expirationTimes,s=e.pendingLanes;0<s;){var o=31-Re(s),l=1<<o,c=a[o];c===-1?(!(l&n)||l&r)&&(a[o]=Id(l,t)):c<=t&&(e.expiredLanes|=l),s&=~l}}function Ci(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Zl(){var e=hr;return hr<<=1,!(hr&4194240)&&(hr=64),e}function Oa(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function ir(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Re(t),e[t]=n}function _d(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var a=31-Re(n),s=1<<a;t[a]=0,r[a]=-1,e[a]=-1,n&=~s}}function xs(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Re(n),a=1<<r;a&t|e[r]&t&&(e[r]|=t),n&=~a}}var O=0;function Jl(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var ec,ys,tc,nc,rc,zi=!1,xr=[],lt=null,ct=null,ut=null,$n=new Map,Hn=new Map,at=[],Ad="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function go(e,t){switch(e){case"focusin":case"focusout":lt=null;break;case"dragenter":case"dragleave":ct=null;break;case"mouseover":case"mouseout":ut=null;break;case"pointerover":case"pointerout":$n.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Hn.delete(t.pointerId)}}function wn(e,t,n,r,a,s){return e===null||e.nativeEvent!==s?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:s,targetContainers:[a]},t!==null&&(t=or(t),t!==null&&ys(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function Od(e,t,n,r,a){switch(t){case"focusin":return lt=wn(lt,e,t,n,r,a),!0;case"dragenter":return ct=wn(ct,e,t,n,r,a),!0;case"mouseover":return ut=wn(ut,e,t,n,r,a),!0;case"pointerover":var s=a.pointerId;return $n.set(s,wn($n.get(s)||null,e,t,n,r,a)),!0;case"gotpointercapture":return s=a.pointerId,Hn.set(s,wn(Hn.get(s)||null,e,t,n,r,a)),!0}return!1}function ac(e){var t=Pt(e.target);if(t!==null){var n=Ft(t);if(n!==null){if(t=n.tag,t===13){if(t=Gl(n),t!==null){e.blockedOn=t,rc(e.priority,function(){tc(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Mr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Ei(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);ji=r,n.target.dispatchEvent(r),ji=null}else return t=or(n),t!==null&&ys(t),e.blockedOn=n,!1;t.shift()}return!0}function xo(e,t,n){Mr(e)&&n.delete(t)}function Fd(){zi=!1,lt!==null&&Mr(lt)&&(lt=null),ct!==null&&Mr(ct)&&(ct=null),ut!==null&&Mr(ut)&&(ut=null),$n.forEach(xo),Hn.forEach(xo)}function bn(e,t){e.blockedOn===t&&(e.blockedOn=null,zi||(zi=!0,we.unstable_scheduleCallback(we.unstable_NormalPriority,Fd)))}function Vn(e){function t(a){return bn(a,e)}if(0<xr.length){bn(xr[0],e);for(var n=1;n<xr.length;n++){var r=xr[n];r.blockedOn===e&&(r.blockedOn=null)}}for(lt!==null&&bn(lt,e),ct!==null&&bn(ct,e),ut!==null&&bn(ut,e),$n.forEach(t),Hn.forEach(t),n=0;n<at.length;n++)r=at[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<at.length&&(n=at[0],n.blockedOn===null);)ac(n),n.blockedOn===null&&at.shift()}var nn=et.ReactCurrentBatchConfig,qr=!0;function Dd(e,t,n,r){var a=O,s=nn.transition;nn.transition=null;try{O=1,vs(e,t,n,r)}finally{O=a,nn.transition=s}}function Bd(e,t,n,r){var a=O,s=nn.transition;nn.transition=null;try{O=4,vs(e,t,n,r)}finally{O=a,nn.transition=s}}function vs(e,t,n,r){if(qr){var a=Ei(e,t,n,r);if(a===null)qa(e,t,r,Yr,n),go(e,r);else if(Od(a,e,t,n,r))r.stopPropagation();else if(go(e,r),t&4&&-1<Ad.indexOf(e)){for(;a!==null;){var s=or(a);if(s!==null&&ec(s),s=Ei(e,t,n,r),s===null&&qa(e,t,r,Yr,n),s===a)break;a=s}a!==null&&r.stopPropagation()}else qa(e,t,r,null,n)}}var Yr=null;function Ei(e,t,n,r){if(Yr=null,e=hs(r),e=Pt(e),e!==null)if(t=Ft(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Gl(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Yr=e,null}function ic(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Cd()){case gs:return 1;case Kl:return 4;case Vr:case zd:return 16;case Xl:return 536870912;default:return 16}default:return 16}}var st=null,ws=null,Ir=null;function sc(){if(Ir)return Ir;var e,t=ws,n=t.length,r,a="value"in st?st.value:st.textContent,s=a.length;for(e=0;e<n&&t[e]===a[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===a[s-r];r++);return Ir=a.slice(e,1<r?1-r:void 0)}function Rr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function yr(){return!0}function yo(){return!1}function ke(e){function t(n,r,a,s,o){this._reactName=n,this._targetInst=a,this.type=r,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(s):s[l]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?yr:yo,this.isPropagationStopped=yo,this}return H(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=yr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=yr)},persist:function(){},isPersistent:yr}),t}var hn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},bs=ke(hn),sr=H({},hn,{view:0,detail:0}),Ud=ke(sr),Fa,Da,kn,ha=H({},sr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ks,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==kn&&(kn&&e.type==="mousemove"?(Fa=e.screenX-kn.screenX,Da=e.screenY-kn.screenY):Da=Fa=0,kn=e),Fa)},movementY:function(e){return"movementY"in e?e.movementY:Da}}),vo=ke(ha),Wd=H({},ha,{dataTransfer:0}),$d=ke(Wd),Hd=H({},sr,{relatedTarget:0}),Ba=ke(Hd),Vd=H({},hn,{animationName:0,elapsedTime:0,pseudoElement:0}),Gd=ke(Vd),qd=H({},hn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Yd=ke(qd),Qd=H({},hn,{data:0}),wo=ke(Qd),Kd={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Xd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Zd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Jd(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Zd[e])?!!t[e]:!1}function ks(){return Jd}var ep=H({},sr,{key:function(e){if(e.key){var t=Kd[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Rr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Xd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ks,charCode:function(e){return e.type==="keypress"?Rr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Rr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),tp=ke(ep),np=H({},ha,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),bo=ke(np),rp=H({},sr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ks}),ap=ke(rp),ip=H({},hn,{propertyName:0,elapsedTime:0,pseudoElement:0}),sp=ke(ip),op=H({},ha,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),lp=ke(op),cp=[9,13,27,32],js=Qe&&"CompositionEvent"in window,In=null;Qe&&"documentMode"in document&&(In=document.documentMode);var up=Qe&&"TextEvent"in window&&!In,oc=Qe&&(!js||In&&8<In&&11>=In),ko=" ",jo=!1;function lc(e,t){switch(e){case"keyup":return cp.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function cc(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var $t=!1;function dp(e,t){switch(e){case"compositionend":return cc(t);case"keypress":return t.which!==32?null:(jo=!0,ko);case"textInput":return e=t.data,e===ko&&jo?null:e;default:return null}}function pp(e,t){if($t)return e==="compositionend"||!js&&lc(e,t)?(e=sc(),Ir=ws=st=null,$t=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return oc&&t.locale!=="ko"?null:t.data;default:return null}}var fp={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function No(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!fp[e.type]:t==="textarea"}function uc(e,t,n,r){Ul(r),t=Qr(t,"onChange"),0<t.length&&(n=new bs("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Rn=null,Gn=null;function mp(e){bc(e,0)}function ga(e){var t=Gt(e);if(Rl(t))return e}function hp(e,t){if(e==="change")return t}var dc=!1;if(Qe){var Ua;if(Qe){var Wa="oninput"in document;if(!Wa){var So=document.createElement("div");So.setAttribute("oninput","return;"),Wa=typeof So.oninput=="function"}Ua=Wa}else Ua=!1;dc=Ua&&(!document.documentMode||9<document.documentMode)}function Po(){Rn&&(Rn.detachEvent("onpropertychange",pc),Gn=Rn=null)}function pc(e){if(e.propertyName==="value"&&ga(Gn)){var t=[];uc(t,Gn,e,hs(e)),Vl(mp,t)}}function gp(e,t,n){e==="focusin"?(Po(),Rn=t,Gn=n,Rn.attachEvent("onpropertychange",pc)):e==="focusout"&&Po()}function xp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ga(Gn)}function yp(e,t){if(e==="click")return ga(t)}function vp(e,t){if(e==="input"||e==="change")return ga(t)}function wp(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Ae=typeof Object.is=="function"?Object.is:wp;function qn(e,t){if(Ae(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var a=n[r];if(!di.call(t,a)||!Ae(e[a],t[a]))return!1}return!0}function Co(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function zo(e,t){var n=Co(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Co(n)}}function fc(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?fc(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function mc(){for(var e=window,t=Wr();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Wr(e.document)}return t}function Ns(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function bp(e){var t=mc(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&fc(n.ownerDocument.documentElement,n)){if(r!==null&&Ns(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var a=n.textContent.length,s=Math.min(r.start,a);r=r.end===void 0?s:Math.min(r.end,a),!e.extend&&s>r&&(a=r,r=s,s=a),a=zo(n,s);var o=zo(n,r);a&&o&&(e.rangeCount!==1||e.anchorNode!==a.node||e.anchorOffset!==a.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(t=t.createRange(),t.setStart(a.node,a.offset),e.removeAllRanges(),s>r?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var kp=Qe&&"documentMode"in document&&11>=document.documentMode,Ht=null,Ti=null,_n=null,Li=!1;function Eo(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Li||Ht==null||Ht!==Wr(r)||(r=Ht,"selectionStart"in r&&Ns(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),_n&&qn(_n,r)||(_n=r,r=Qr(Ti,"onSelect"),0<r.length&&(t=new bs("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Ht)))}function vr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Vt={animationend:vr("Animation","AnimationEnd"),animationiteration:vr("Animation","AnimationIteration"),animationstart:vr("Animation","AnimationStart"),transitionend:vr("Transition","TransitionEnd")},$a={},hc={};Qe&&(hc=document.createElement("div").style,"AnimationEvent"in window||(delete Vt.animationend.animation,delete Vt.animationiteration.animation,delete Vt.animationstart.animation),"TransitionEvent"in window||delete Vt.transitionend.transition);function xa(e){if($a[e])return $a[e];if(!Vt[e])return e;var t=Vt[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in hc)return $a[e]=t[n];return e}var gc=xa("animationend"),xc=xa("animationiteration"),yc=xa("animationstart"),vc=xa("transitionend"),wc=new Map,To="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function yt(e,t){wc.set(e,t),Ot(t,[e])}for(var Ha=0;Ha<To.length;Ha++){var Va=To[Ha],jp=Va.toLowerCase(),Np=Va[0].toUpperCase()+Va.slice(1);yt(jp,"on"+Np)}yt(gc,"onAnimationEnd");yt(xc,"onAnimationIteration");yt(yc,"onAnimationStart");yt("dblclick","onDoubleClick");yt("focusin","onFocus");yt("focusout","onBlur");yt(vc,"onTransitionEnd");sn("onMouseEnter",["mouseout","mouseover"]);sn("onMouseLeave",["mouseout","mouseover"]);sn("onPointerEnter",["pointerout","pointerover"]);sn("onPointerLeave",["pointerout","pointerover"]);Ot("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ot("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ot("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ot("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ot("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ot("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var En="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Sp=new Set("cancel close invalid load scroll toggle".split(" ").concat(En));function Lo(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,jd(r,t,void 0,e),e.currentTarget=null}function bc(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],a=r.event;r=r.listeners;e:{var s=void 0;if(t)for(var o=r.length-1;0<=o;o--){var l=r[o],c=l.instance,p=l.currentTarget;if(l=l.listener,c!==s&&a.isPropagationStopped())break e;Lo(a,l,p),s=c}else for(o=0;o<r.length;o++){if(l=r[o],c=l.instance,p=l.currentTarget,l=l.listener,c!==s&&a.isPropagationStopped())break e;Lo(a,l,p),s=c}}}if(Hr)throw e=Pi,Hr=!1,Pi=null,e}function D(e,t){var n=t[Ai];n===void 0&&(n=t[Ai]=new Set);var r=e+"__bubble";n.has(r)||(kc(t,e,2,!1),n.add(r))}function Ga(e,t,n){var r=0;t&&(r|=4),kc(n,e,r,t)}var wr="_reactListening"+Math.random().toString(36).slice(2);function Yn(e){if(!e[wr]){e[wr]=!0,El.forEach(function(n){n!=="selectionchange"&&(Sp.has(n)||Ga(n,!1,e),Ga(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[wr]||(t[wr]=!0,Ga("selectionchange",!1,t))}}function kc(e,t,n,r){switch(ic(t)){case 1:var a=Dd;break;case 4:a=Bd;break;default:a=vs}n=a.bind(null,t,n,e),a=void 0,!Si||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),r?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function qa(e,t,n,r,a){var s=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var l=r.stateNode.containerInfo;if(l===a||l.nodeType===8&&l.parentNode===a)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&(c=o.stateNode.containerInfo,c===a||c.nodeType===8&&c.parentNode===a))return;o=o.return}for(;l!==null;){if(o=Pt(l),o===null)return;if(c=o.tag,c===5||c===6){r=s=o;continue e}l=l.parentNode}}r=r.return}Vl(function(){var p=s,x=hs(n),h=[];e:{var m=wc.get(e);if(m!==void 0){var g=bs,v=e;switch(e){case"keypress":if(Rr(n)===0)break e;case"keydown":case"keyup":g=tp;break;case"focusin":v="focus",g=Ba;break;case"focusout":v="blur",g=Ba;break;case"beforeblur":case"afterblur":g=Ba;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=vo;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=$d;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=ap;break;case gc:case xc:case yc:g=Gd;break;case vc:g=sp;break;case"scroll":g=Ud;break;case"wheel":g=lp;break;case"copy":case"cut":case"paste":g=Yd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=bo}var k=(t&4)!==0,S=!k&&e==="scroll",f=k?m!==null?m+"Capture":null:m;k=[];for(var d=p,u;d!==null;){u=d;var w=u.stateNode;if(u.tag===5&&w!==null&&(u=w,f!==null&&(w=Wn(d,f),w!=null&&k.push(Qn(d,w,u)))),S)break;d=d.return}0<k.length&&(m=new g(m,v,null,n,x),h.push({event:m,listeners:k}))}}if(!(t&7)){e:{if(m=e==="mouseover"||e==="pointerover",g=e==="mouseout"||e==="pointerout",m&&n!==ji&&(v=n.relatedTarget||n.fromElement)&&(Pt(v)||v[Ke]))break e;if((g||m)&&(m=x.window===x?x:(m=x.ownerDocument)?m.defaultView||m.parentWindow:window,g?(v=n.relatedTarget||n.toElement,g=p,v=v?Pt(v):null,v!==null&&(S=Ft(v),v!==S||v.tag!==5&&v.tag!==6)&&(v=null)):(g=null,v=p),g!==v)){if(k=vo,w="onMouseLeave",f="onMouseEnter",d="mouse",(e==="pointerout"||e==="pointerover")&&(k=bo,w="onPointerLeave",f="onPointerEnter",d="pointer"),S=g==null?m:Gt(g),u=v==null?m:Gt(v),m=new k(w,d+"leave",g,n,x),m.target=S,m.relatedTarget=u,w=null,Pt(x)===p&&(k=new k(f,d+"enter",v,n,x),k.target=u,k.relatedTarget=S,w=k),S=w,g&&v)t:{for(k=g,f=v,d=0,u=k;u;u=Dt(u))d++;for(u=0,w=f;w;w=Dt(w))u++;for(;0<d-u;)k=Dt(k),d--;for(;0<u-d;)f=Dt(f),u--;for(;d--;){if(k===f||f!==null&&k===f.alternate)break t;k=Dt(k),f=Dt(f)}k=null}else k=null;g!==null&&Mo(h,m,g,k,!1),v!==null&&S!==null&&Mo(h,S,v,k,!0)}}e:{if(m=p?Gt(p):window,g=m.nodeName&&m.nodeName.toLowerCase(),g==="select"||g==="input"&&m.type==="file")var y=hp;else if(No(m))if(dc)y=vp;else{y=xp;var P=gp}else(g=m.nodeName)&&g.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(y=yp);if(y&&(y=y(e,p))){uc(h,y,n,x);break e}P&&P(e,m,p),e==="focusout"&&(P=m._wrapperState)&&P.controlled&&m.type==="number"&&yi(m,"number",m.value)}switch(P=p?Gt(p):window,e){case"focusin":(No(P)||P.contentEditable==="true")&&(Ht=P,Ti=p,_n=null);break;case"focusout":_n=Ti=Ht=null;break;case"mousedown":Li=!0;break;case"contextmenu":case"mouseup":case"dragend":Li=!1,Eo(h,n,x);break;case"selectionchange":if(kp)break;case"keydown":case"keyup":Eo(h,n,x)}var C;if(js)e:{switch(e){case"compositionstart":var T="onCompositionStart";break e;case"compositionend":T="onCompositionEnd";break e;case"compositionupdate":T="onCompositionUpdate";break e}T=void 0}else $t?lc(e,n)&&(T="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(T="onCompositionStart");T&&(oc&&n.locale!=="ko"&&($t||T!=="onCompositionStart"?T==="onCompositionEnd"&&$t&&(C=sc()):(st=x,ws="value"in st?st.value:st.textContent,$t=!0)),P=Qr(p,T),0<P.length&&(T=new wo(T,e,null,n,x),h.push({event:T,listeners:P}),C?T.data=C:(C=cc(n),C!==null&&(T.data=C)))),(C=up?dp(e,n):pp(e,n))&&(p=Qr(p,"onBeforeInput"),0<p.length&&(x=new wo("onBeforeInput","beforeinput",null,n,x),h.push({event:x,listeners:p}),x.data=C))}bc(h,t)})}function Qn(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Qr(e,t){for(var n=t+"Capture",r=[];e!==null;){var a=e,s=a.stateNode;a.tag===5&&s!==null&&(a=s,s=Wn(e,n),s!=null&&r.unshift(Qn(e,s,a)),s=Wn(e,t),s!=null&&r.push(Qn(e,s,a))),e=e.return}return r}function Dt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Mo(e,t,n,r,a){for(var s=t._reactName,o=[];n!==null&&n!==r;){var l=n,c=l.alternate,p=l.stateNode;if(c!==null&&c===r)break;l.tag===5&&p!==null&&(l=p,a?(c=Wn(n,s),c!=null&&o.unshift(Qn(n,c,l))):a||(c=Wn(n,s),c!=null&&o.push(Qn(n,c,l)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Pp=/\r\n?/g,Cp=/\u0000|\uFFFD/g;function Io(e){return(typeof e=="string"?e:""+e).replace(Pp,`
`).replace(Cp,"")}function br(e,t,n){if(t=Io(t),Io(e)!==t&&n)throw Error(j(425))}function Kr(){}var Mi=null,Ii=null;function Ri(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var _i=typeof setTimeout=="function"?setTimeout:void 0,zp=typeof clearTimeout=="function"?clearTimeout:void 0,Ro=typeof Promise=="function"?Promise:void 0,Ep=typeof queueMicrotask=="function"?queueMicrotask:typeof Ro<"u"?function(e){return Ro.resolve(null).then(e).catch(Tp)}:_i;function Tp(e){setTimeout(function(){throw e})}function Ya(e,t){var n=t,r=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(r===0){e.removeChild(a),Vn(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=a}while(n);Vn(t)}function dt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function _o(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var gn=Math.random().toString(36).slice(2),Be="__reactFiber$"+gn,Kn="__reactProps$"+gn,Ke="__reactContainer$"+gn,Ai="__reactEvents$"+gn,Lp="__reactListeners$"+gn,Mp="__reactHandles$"+gn;function Pt(e){var t=e[Be];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Ke]||n[Be]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=_o(e);e!==null;){if(n=e[Be])return n;e=_o(e)}return t}e=n,n=e.parentNode}return null}function or(e){return e=e[Be]||e[Ke],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Gt(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(j(33))}function ya(e){return e[Kn]||null}var Oi=[],qt=-1;function vt(e){return{current:e}}function B(e){0>qt||(e.current=Oi[qt],Oi[qt]=null,qt--)}function F(e,t){qt++,Oi[qt]=e.current,e.current=t}var xt={},se=vt(xt),fe=vt(!1),Lt=xt;function on(e,t){var n=e.type.contextTypes;if(!n)return xt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var a={},s;for(s in n)a[s]=t[s];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=a),a}function me(e){return e=e.childContextTypes,e!=null}function Xr(){B(fe),B(se)}function Ao(e,t,n){if(se.current!==xt)throw Error(j(168));F(se,t),F(fe,n)}function jc(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var a in r)if(!(a in t))throw Error(j(108,gd(e)||"Unknown",a));return H({},n,r)}function Zr(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||xt,Lt=se.current,F(se,e),F(fe,fe.current),!0}function Oo(e,t,n){var r=e.stateNode;if(!r)throw Error(j(169));n?(e=jc(e,t,Lt),r.__reactInternalMemoizedMergedChildContext=e,B(fe),B(se),F(se,e)):B(fe),F(fe,n)}var Ve=null,va=!1,Qa=!1;function Nc(e){Ve===null?Ve=[e]:Ve.push(e)}function Ip(e){va=!0,Nc(e)}function wt(){if(!Qa&&Ve!==null){Qa=!0;var e=0,t=O;try{var n=Ve;for(O=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Ve=null,va=!1}catch(a){throw Ve!==null&&(Ve=Ve.slice(e+1)),Ql(gs,wt),a}finally{O=t,Qa=!1}}return null}var Yt=[],Qt=0,Jr=null,ea=0,je=[],Ne=0,Mt=null,Ge=1,qe="";function Nt(e,t){Yt[Qt++]=ea,Yt[Qt++]=Jr,Jr=e,ea=t}function Sc(e,t,n){je[Ne++]=Ge,je[Ne++]=qe,je[Ne++]=Mt,Mt=e;var r=Ge;e=qe;var a=32-Re(r)-1;r&=~(1<<a),n+=1;var s=32-Re(t)+a;if(30<s){var o=a-a%5;s=(r&(1<<o)-1).toString(32),r>>=o,a-=o,Ge=1<<32-Re(t)+a|n<<a|r,qe=s+e}else Ge=1<<s|n<<a|r,qe=e}function Ss(e){e.return!==null&&(Nt(e,1),Sc(e,1,0))}function Ps(e){for(;e===Jr;)Jr=Yt[--Qt],Yt[Qt]=null,ea=Yt[--Qt],Yt[Qt]=null;for(;e===Mt;)Mt=je[--Ne],je[Ne]=null,qe=je[--Ne],je[Ne]=null,Ge=je[--Ne],je[Ne]=null}var ve=null,ye=null,U=!1,Ie=null;function Pc(e,t){var n=Se(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Fo(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,ve=e,ye=dt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,ve=e,ye=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Mt!==null?{id:Ge,overflow:qe}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Se(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,ve=e,ye=null,!0):!1;default:return!1}}function Fi(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Di(e){if(U){var t=ye;if(t){var n=t;if(!Fo(e,t)){if(Fi(e))throw Error(j(418));t=dt(n.nextSibling);var r=ve;t&&Fo(e,t)?Pc(r,n):(e.flags=e.flags&-4097|2,U=!1,ve=e)}}else{if(Fi(e))throw Error(j(418));e.flags=e.flags&-4097|2,U=!1,ve=e}}}function Do(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;ve=e}function kr(e){if(e!==ve)return!1;if(!U)return Do(e),U=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Ri(e.type,e.memoizedProps)),t&&(t=ye)){if(Fi(e))throw Cc(),Error(j(418));for(;t;)Pc(e,t),t=dt(t.nextSibling)}if(Do(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(j(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){ye=dt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}ye=null}}else ye=ve?dt(e.stateNode.nextSibling):null;return!0}function Cc(){for(var e=ye;e;)e=dt(e.nextSibling)}function ln(){ye=ve=null,U=!1}function Cs(e){Ie===null?Ie=[e]:Ie.push(e)}var Rp=et.ReactCurrentBatchConfig;function jn(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(j(309));var r=n.stateNode}if(!r)throw Error(j(147,e));var a=r,s=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===s?t.ref:(t=function(o){var l=a.refs;o===null?delete l[s]:l[s]=o},t._stringRef=s,t)}if(typeof e!="string")throw Error(j(284));if(!n._owner)throw Error(j(290,e))}return e}function jr(e,t){throw e=Object.prototype.toString.call(t),Error(j(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Bo(e){var t=e._init;return t(e._payload)}function zc(e){function t(f,d){if(e){var u=f.deletions;u===null?(f.deletions=[d],f.flags|=16):u.push(d)}}function n(f,d){if(!e)return null;for(;d!==null;)t(f,d),d=d.sibling;return null}function r(f,d){for(f=new Map;d!==null;)d.key!==null?f.set(d.key,d):f.set(d.index,d),d=d.sibling;return f}function a(f,d){return f=ht(f,d),f.index=0,f.sibling=null,f}function s(f,d,u){return f.index=u,e?(u=f.alternate,u!==null?(u=u.index,u<d?(f.flags|=2,d):u):(f.flags|=2,d)):(f.flags|=1048576,d)}function o(f){return e&&f.alternate===null&&(f.flags|=2),f}function l(f,d,u,w){return d===null||d.tag!==6?(d=ni(u,f.mode,w),d.return=f,d):(d=a(d,u),d.return=f,d)}function c(f,d,u,w){var y=u.type;return y===Wt?x(f,d,u.props.children,w,u.key):d!==null&&(d.elementType===y||typeof y=="object"&&y!==null&&y.$$typeof===nt&&Bo(y)===d.type)?(w=a(d,u.props),w.ref=jn(f,d,u),w.return=f,w):(w=Ur(u.type,u.key,u.props,null,f.mode,w),w.ref=jn(f,d,u),w.return=f,w)}function p(f,d,u,w){return d===null||d.tag!==4||d.stateNode.containerInfo!==u.containerInfo||d.stateNode.implementation!==u.implementation?(d=ri(u,f.mode,w),d.return=f,d):(d=a(d,u.children||[]),d.return=f,d)}function x(f,d,u,w,y){return d===null||d.tag!==7?(d=Tt(u,f.mode,w,y),d.return=f,d):(d=a(d,u),d.return=f,d)}function h(f,d,u){if(typeof d=="string"&&d!==""||typeof d=="number")return d=ni(""+d,f.mode,u),d.return=f,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case pr:return u=Ur(d.type,d.key,d.props,null,f.mode,u),u.ref=jn(f,null,d),u.return=f,u;case Ut:return d=ri(d,f.mode,u),d.return=f,d;case nt:var w=d._init;return h(f,w(d._payload),u)}if(Cn(d)||yn(d))return d=Tt(d,f.mode,u,null),d.return=f,d;jr(f,d)}return null}function m(f,d,u,w){var y=d!==null?d.key:null;if(typeof u=="string"&&u!==""||typeof u=="number")return y!==null?null:l(f,d,""+u,w);if(typeof u=="object"&&u!==null){switch(u.$$typeof){case pr:return u.key===y?c(f,d,u,w):null;case Ut:return u.key===y?p(f,d,u,w):null;case nt:return y=u._init,m(f,d,y(u._payload),w)}if(Cn(u)||yn(u))return y!==null?null:x(f,d,u,w,null);jr(f,u)}return null}function g(f,d,u,w,y){if(typeof w=="string"&&w!==""||typeof w=="number")return f=f.get(u)||null,l(d,f,""+w,y);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case pr:return f=f.get(w.key===null?u:w.key)||null,c(d,f,w,y);case Ut:return f=f.get(w.key===null?u:w.key)||null,p(d,f,w,y);case nt:var P=w._init;return g(f,d,u,P(w._payload),y)}if(Cn(w)||yn(w))return f=f.get(u)||null,x(d,f,w,y,null);jr(d,w)}return null}function v(f,d,u,w){for(var y=null,P=null,C=d,T=d=0,N=null;C!==null&&T<u.length;T++){C.index>T?(N=C,C=null):N=C.sibling;var M=m(f,C,u[T],w);if(M===null){C===null&&(C=N);break}e&&C&&M.alternate===null&&t(f,C),d=s(M,d,T),P===null?y=M:P.sibling=M,P=M,C=N}if(T===u.length)return n(f,C),U&&Nt(f,T),y;if(C===null){for(;T<u.length;T++)C=h(f,u[T],w),C!==null&&(d=s(C,d,T),P===null?y=C:P.sibling=C,P=C);return U&&Nt(f,T),y}for(C=r(f,C);T<u.length;T++)N=g(C,f,T,u[T],w),N!==null&&(e&&N.alternate!==null&&C.delete(N.key===null?T:N.key),d=s(N,d,T),P===null?y=N:P.sibling=N,P=N);return e&&C.forEach(function(ge){return t(f,ge)}),U&&Nt(f,T),y}function k(f,d,u,w){var y=yn(u);if(typeof y!="function")throw Error(j(150));if(u=y.call(u),u==null)throw Error(j(151));for(var P=y=null,C=d,T=d=0,N=null,M=u.next();C!==null&&!M.done;T++,M=u.next()){C.index>T?(N=C,C=null):N=C.sibling;var ge=m(f,C,M.value,w);if(ge===null){C===null&&(C=N);break}e&&C&&ge.alternate===null&&t(f,C),d=s(ge,d,T),P===null?y=ge:P.sibling=ge,P=ge,C=N}if(M.done)return n(f,C),U&&Nt(f,T),y;if(C===null){for(;!M.done;T++,M=u.next())M=h(f,M.value,w),M!==null&&(d=s(M,d,T),P===null?y=M:P.sibling=M,P=M);return U&&Nt(f,T),y}for(C=r(f,C);!M.done;T++,M=u.next())M=g(C,f,T,M.value,w),M!==null&&(e&&M.alternate!==null&&C.delete(M.key===null?T:M.key),d=s(M,d,T),P===null?y=M:P.sibling=M,P=M);return e&&C.forEach(function($e){return t(f,$e)}),U&&Nt(f,T),y}function S(f,d,u,w){if(typeof u=="object"&&u!==null&&u.type===Wt&&u.key===null&&(u=u.props.children),typeof u=="object"&&u!==null){switch(u.$$typeof){case pr:e:{for(var y=u.key,P=d;P!==null;){if(P.key===y){if(y=u.type,y===Wt){if(P.tag===7){n(f,P.sibling),d=a(P,u.props.children),d.return=f,f=d;break e}}else if(P.elementType===y||typeof y=="object"&&y!==null&&y.$$typeof===nt&&Bo(y)===P.type){n(f,P.sibling),d=a(P,u.props),d.ref=jn(f,P,u),d.return=f,f=d;break e}n(f,P);break}else t(f,P);P=P.sibling}u.type===Wt?(d=Tt(u.props.children,f.mode,w,u.key),d.return=f,f=d):(w=Ur(u.type,u.key,u.props,null,f.mode,w),w.ref=jn(f,d,u),w.return=f,f=w)}return o(f);case Ut:e:{for(P=u.key;d!==null;){if(d.key===P)if(d.tag===4&&d.stateNode.containerInfo===u.containerInfo&&d.stateNode.implementation===u.implementation){n(f,d.sibling),d=a(d,u.children||[]),d.return=f,f=d;break e}else{n(f,d);break}else t(f,d);d=d.sibling}d=ri(u,f.mode,w),d.return=f,f=d}return o(f);case nt:return P=u._init,S(f,d,P(u._payload),w)}if(Cn(u))return v(f,d,u,w);if(yn(u))return k(f,d,u,w);jr(f,u)}return typeof u=="string"&&u!==""||typeof u=="number"?(u=""+u,d!==null&&d.tag===6?(n(f,d.sibling),d=a(d,u),d.return=f,f=d):(n(f,d),d=ni(u,f.mode,w),d.return=f,f=d),o(f)):n(f,d)}return S}var cn=zc(!0),Ec=zc(!1),ta=vt(null),na=null,Kt=null,zs=null;function Es(){zs=Kt=na=null}function Ts(e){var t=ta.current;B(ta),e._currentValue=t}function Bi(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function rn(e,t){na=e,zs=Kt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(pe=!0),e.firstContext=null)}function Ce(e){var t=e._currentValue;if(zs!==e)if(e={context:e,memoizedValue:t,next:null},Kt===null){if(na===null)throw Error(j(308));Kt=e,na.dependencies={lanes:0,firstContext:e}}else Kt=Kt.next=e;return t}var Ct=null;function Ls(e){Ct===null?Ct=[e]:Ct.push(e)}function Tc(e,t,n,r){var a=t.interleaved;return a===null?(n.next=n,Ls(t)):(n.next=a.next,a.next=n),t.interleaved=n,Xe(e,r)}function Xe(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var rt=!1;function Ms(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Lc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Ye(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function pt(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,A&2){var a=r.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),r.pending=t,Xe(e,n)}return a=r.interleaved,a===null?(t.next=t,Ls(r)):(t.next=a.next,a.next=t),r.interleaved=t,Xe(e,n)}function _r(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,xs(e,n)}}function Uo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var a=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?a=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?a=s=t:s=s.next=t}else a=s=t;n={baseState:r.baseState,firstBaseUpdate:a,lastBaseUpdate:s,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function ra(e,t,n,r){var a=e.updateQueue;rt=!1;var s=a.firstBaseUpdate,o=a.lastBaseUpdate,l=a.shared.pending;if(l!==null){a.shared.pending=null;var c=l,p=c.next;c.next=null,o===null?s=p:o.next=p,o=c;var x=e.alternate;x!==null&&(x=x.updateQueue,l=x.lastBaseUpdate,l!==o&&(l===null?x.firstBaseUpdate=p:l.next=p,x.lastBaseUpdate=c))}if(s!==null){var h=a.baseState;o=0,x=p=c=null,l=s;do{var m=l.lane,g=l.eventTime;if((r&m)===m){x!==null&&(x=x.next={eventTime:g,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var v=e,k=l;switch(m=t,g=n,k.tag){case 1:if(v=k.payload,typeof v=="function"){h=v.call(g,h,m);break e}h=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=k.payload,m=typeof v=="function"?v.call(g,h,m):v,m==null)break e;h=H({},h,m);break e;case 2:rt=!0}}l.callback!==null&&l.lane!==0&&(e.flags|=64,m=a.effects,m===null?a.effects=[l]:m.push(l))}else g={eventTime:g,lane:m,tag:l.tag,payload:l.payload,callback:l.callback,next:null},x===null?(p=x=g,c=h):x=x.next=g,o|=m;if(l=l.next,l===null){if(l=a.shared.pending,l===null)break;m=l,l=m.next,m.next=null,a.lastBaseUpdate=m,a.shared.pending=null}}while(!0);if(x===null&&(c=h),a.baseState=c,a.firstBaseUpdate=p,a.lastBaseUpdate=x,t=a.shared.interleaved,t!==null){a=t;do o|=a.lane,a=a.next;while(a!==t)}else s===null&&(a.shared.lanes=0);Rt|=o,e.lanes=o,e.memoizedState=h}}function Wo(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],a=r.callback;if(a!==null){if(r.callback=null,r=n,typeof a!="function")throw Error(j(191,a));a.call(r)}}}var lr={},We=vt(lr),Xn=vt(lr),Zn=vt(lr);function zt(e){if(e===lr)throw Error(j(174));return e}function Is(e,t){switch(F(Zn,t),F(Xn,e),F(We,lr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:wi(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=wi(t,e)}B(We),F(We,t)}function un(){B(We),B(Xn),B(Zn)}function Mc(e){zt(Zn.current);var t=zt(We.current),n=wi(t,e.type);t!==n&&(F(Xn,e),F(We,n))}function Rs(e){Xn.current===e&&(B(We),B(Xn))}var W=vt(0);function aa(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ka=[];function _s(){for(var e=0;e<Ka.length;e++)Ka[e]._workInProgressVersionPrimary=null;Ka.length=0}var Ar=et.ReactCurrentDispatcher,Xa=et.ReactCurrentBatchConfig,It=0,$=null,Q=null,Z=null,ia=!1,An=!1,Jn=0,_p=0;function re(){throw Error(j(321))}function As(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Ae(e[n],t[n]))return!1;return!0}function Os(e,t,n,r,a,s){if(It=s,$=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Ar.current=e===null||e.memoizedState===null?Dp:Bp,e=n(r,a),An){s=0;do{if(An=!1,Jn=0,25<=s)throw Error(j(301));s+=1,Z=Q=null,t.updateQueue=null,Ar.current=Up,e=n(r,a)}while(An)}if(Ar.current=sa,t=Q!==null&&Q.next!==null,It=0,Z=Q=$=null,ia=!1,t)throw Error(j(300));return e}function Fs(){var e=Jn!==0;return Jn=0,e}function De(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Z===null?$.memoizedState=Z=e:Z=Z.next=e,Z}function ze(){if(Q===null){var e=$.alternate;e=e!==null?e.memoizedState:null}else e=Q.next;var t=Z===null?$.memoizedState:Z.next;if(t!==null)Z=t,Q=e;else{if(e===null)throw Error(j(310));Q=e,e={memoizedState:Q.memoizedState,baseState:Q.baseState,baseQueue:Q.baseQueue,queue:Q.queue,next:null},Z===null?$.memoizedState=Z=e:Z=Z.next=e}return Z}function er(e,t){return typeof t=="function"?t(e):t}function Za(e){var t=ze(),n=t.queue;if(n===null)throw Error(j(311));n.lastRenderedReducer=e;var r=Q,a=r.baseQueue,s=n.pending;if(s!==null){if(a!==null){var o=a.next;a.next=s.next,s.next=o}r.baseQueue=a=s,n.pending=null}if(a!==null){s=a.next,r=r.baseState;var l=o=null,c=null,p=s;do{var x=p.lane;if((It&x)===x)c!==null&&(c=c.next={lane:0,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null}),r=p.hasEagerState?p.eagerState:e(r,p.action);else{var h={lane:x,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null};c===null?(l=c=h,o=r):c=c.next=h,$.lanes|=x,Rt|=x}p=p.next}while(p!==null&&p!==s);c===null?o=r:c.next=l,Ae(r,t.memoizedState)||(pe=!0),t.memoizedState=r,t.baseState=o,t.baseQueue=c,n.lastRenderedState=r}if(e=n.interleaved,e!==null){a=e;do s=a.lane,$.lanes|=s,Rt|=s,a=a.next;while(a!==e)}else a===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Ja(e){var t=ze(),n=t.queue;if(n===null)throw Error(j(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,s=t.memoizedState;if(a!==null){n.pending=null;var o=a=a.next;do s=e(s,o.action),o=o.next;while(o!==a);Ae(s,t.memoizedState)||(pe=!0),t.memoizedState=s,t.baseQueue===null&&(t.baseState=s),n.lastRenderedState=s}return[s,r]}function Ic(){}function Rc(e,t){var n=$,r=ze(),a=t(),s=!Ae(r.memoizedState,a);if(s&&(r.memoizedState=a,pe=!0),r=r.queue,Ds(Oc.bind(null,n,r,e),[e]),r.getSnapshot!==t||s||Z!==null&&Z.memoizedState.tag&1){if(n.flags|=2048,tr(9,Ac.bind(null,n,r,a,t),void 0,null),J===null)throw Error(j(349));It&30||_c(n,t,a)}return a}function _c(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=$.updateQueue,t===null?(t={lastEffect:null,stores:null},$.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Ac(e,t,n,r){t.value=n,t.getSnapshot=r,Fc(t)&&Dc(e)}function Oc(e,t,n){return n(function(){Fc(t)&&Dc(e)})}function Fc(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Ae(e,n)}catch{return!0}}function Dc(e){var t=Xe(e,1);t!==null&&_e(t,e,1,-1)}function $o(e){var t=De();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:er,lastRenderedState:e},t.queue=e,e=e.dispatch=Fp.bind(null,$,e),[t.memoizedState,e]}function tr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=$.updateQueue,t===null?(t={lastEffect:null,stores:null},$.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Bc(){return ze().memoizedState}function Or(e,t,n,r){var a=De();$.flags|=e,a.memoizedState=tr(1|t,n,void 0,r===void 0?null:r)}function wa(e,t,n,r){var a=ze();r=r===void 0?null:r;var s=void 0;if(Q!==null){var o=Q.memoizedState;if(s=o.destroy,r!==null&&As(r,o.deps)){a.memoizedState=tr(t,n,s,r);return}}$.flags|=e,a.memoizedState=tr(1|t,n,s,r)}function Ho(e,t){return Or(8390656,8,e,t)}function Ds(e,t){return wa(2048,8,e,t)}function Uc(e,t){return wa(4,2,e,t)}function Wc(e,t){return wa(4,4,e,t)}function $c(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Hc(e,t,n){return n=n!=null?n.concat([e]):null,wa(4,4,$c.bind(null,t,e),n)}function Bs(){}function Vc(e,t){var n=ze();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&As(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Gc(e,t){var n=ze();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&As(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function qc(e,t,n){return It&21?(Ae(n,t)||(n=Zl(),$.lanes|=n,Rt|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,pe=!0),e.memoizedState=n)}function Ap(e,t){var n=O;O=n!==0&&4>n?n:4,e(!0);var r=Xa.transition;Xa.transition={};try{e(!1),t()}finally{O=n,Xa.transition=r}}function Yc(){return ze().memoizedState}function Op(e,t,n){var r=mt(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Qc(e))Kc(t,n);else if(n=Tc(e,t,n,r),n!==null){var a=le();_e(n,e,r,a),Xc(n,t,r)}}function Fp(e,t,n){var r=mt(e),a={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Qc(e))Kc(t,a);else{var s=e.alternate;if(e.lanes===0&&(s===null||s.lanes===0)&&(s=t.lastRenderedReducer,s!==null))try{var o=t.lastRenderedState,l=s(o,n);if(a.hasEagerState=!0,a.eagerState=l,Ae(l,o)){var c=t.interleaved;c===null?(a.next=a,Ls(t)):(a.next=c.next,c.next=a),t.interleaved=a;return}}catch{}finally{}n=Tc(e,t,a,r),n!==null&&(a=le(),_e(n,e,r,a),Xc(n,t,r))}}function Qc(e){var t=e.alternate;return e===$||t!==null&&t===$}function Kc(e,t){An=ia=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Xc(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,xs(e,n)}}var sa={readContext:Ce,useCallback:re,useContext:re,useEffect:re,useImperativeHandle:re,useInsertionEffect:re,useLayoutEffect:re,useMemo:re,useReducer:re,useRef:re,useState:re,useDebugValue:re,useDeferredValue:re,useTransition:re,useMutableSource:re,useSyncExternalStore:re,useId:re,unstable_isNewReconciler:!1},Dp={readContext:Ce,useCallback:function(e,t){return De().memoizedState=[e,t===void 0?null:t],e},useContext:Ce,useEffect:Ho,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Or(4194308,4,$c.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Or(4194308,4,e,t)},useInsertionEffect:function(e,t){return Or(4,2,e,t)},useMemo:function(e,t){var n=De();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=De();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=Op.bind(null,$,e),[r.memoizedState,e]},useRef:function(e){var t=De();return e={current:e},t.memoizedState=e},useState:$o,useDebugValue:Bs,useDeferredValue:function(e){return De().memoizedState=e},useTransition:function(){var e=$o(!1),t=e[0];return e=Ap.bind(null,e[1]),De().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=$,a=De();if(U){if(n===void 0)throw Error(j(407));n=n()}else{if(n=t(),J===null)throw Error(j(349));It&30||_c(r,t,n)}a.memoizedState=n;var s={value:n,getSnapshot:t};return a.queue=s,Ho(Oc.bind(null,r,s,e),[e]),r.flags|=2048,tr(9,Ac.bind(null,r,s,n,t),void 0,null),n},useId:function(){var e=De(),t=J.identifierPrefix;if(U){var n=qe,r=Ge;n=(r&~(1<<32-Re(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Jn++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=_p++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Bp={readContext:Ce,useCallback:Vc,useContext:Ce,useEffect:Ds,useImperativeHandle:Hc,useInsertionEffect:Uc,useLayoutEffect:Wc,useMemo:Gc,useReducer:Za,useRef:Bc,useState:function(){return Za(er)},useDebugValue:Bs,useDeferredValue:function(e){var t=ze();return qc(t,Q.memoizedState,e)},useTransition:function(){var e=Za(er)[0],t=ze().memoizedState;return[e,t]},useMutableSource:Ic,useSyncExternalStore:Rc,useId:Yc,unstable_isNewReconciler:!1},Up={readContext:Ce,useCallback:Vc,useContext:Ce,useEffect:Ds,useImperativeHandle:Hc,useInsertionEffect:Uc,useLayoutEffect:Wc,useMemo:Gc,useReducer:Ja,useRef:Bc,useState:function(){return Ja(er)},useDebugValue:Bs,useDeferredValue:function(e){var t=ze();return Q===null?t.memoizedState=e:qc(t,Q.memoizedState,e)},useTransition:function(){var e=Ja(er)[0],t=ze().memoizedState;return[e,t]},useMutableSource:Ic,useSyncExternalStore:Rc,useId:Yc,unstable_isNewReconciler:!1};function Le(e,t){if(e&&e.defaultProps){t=H({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Ui(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:H({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var ba={isMounted:function(e){return(e=e._reactInternals)?Ft(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=le(),a=mt(e),s=Ye(r,a);s.payload=t,n!=null&&(s.callback=n),t=pt(e,s,a),t!==null&&(_e(t,e,a,r),_r(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=le(),a=mt(e),s=Ye(r,a);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=pt(e,s,a),t!==null&&(_e(t,e,a,r),_r(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=le(),r=mt(e),a=Ye(n,r);a.tag=2,t!=null&&(a.callback=t),t=pt(e,a,r),t!==null&&(_e(t,e,r,n),_r(t,e,r))}};function Vo(e,t,n,r,a,s,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,s,o):t.prototype&&t.prototype.isPureReactComponent?!qn(n,r)||!qn(a,s):!0}function Zc(e,t,n){var r=!1,a=xt,s=t.contextType;return typeof s=="object"&&s!==null?s=Ce(s):(a=me(t)?Lt:se.current,r=t.contextTypes,s=(r=r!=null)?on(e,a):xt),t=new t(n,s),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=ba,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=a,e.__reactInternalMemoizedMaskedChildContext=s),t}function Go(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&ba.enqueueReplaceState(t,t.state,null)}function Wi(e,t,n,r){var a=e.stateNode;a.props=n,a.state=e.memoizedState,a.refs={},Ms(e);var s=t.contextType;typeof s=="object"&&s!==null?a.context=Ce(s):(s=me(t)?Lt:se.current,a.context=on(e,s)),a.state=e.memoizedState,s=t.getDerivedStateFromProps,typeof s=="function"&&(Ui(e,t,s,n),a.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(t=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),t!==a.state&&ba.enqueueReplaceState(a,a.state,null),ra(e,n,a,r),a.state=e.memoizedState),typeof a.componentDidMount=="function"&&(e.flags|=4194308)}function dn(e,t){try{var n="",r=t;do n+=hd(r),r=r.return;while(r);var a=n}catch(s){a=`
Error generating stack: `+s.message+`
`+s.stack}return{value:e,source:t,stack:a,digest:null}}function ei(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function $i(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Wp=typeof WeakMap=="function"?WeakMap:Map;function Jc(e,t,n){n=Ye(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){la||(la=!0,Ji=r),$i(e,t)},n}function eu(e,t,n){n=Ye(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var a=t.value;n.payload=function(){return r(a)},n.callback=function(){$i(e,t)}}var s=e.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){$i(e,t),typeof r!="function"&&(ft===null?ft=new Set([this]):ft.add(this));var o=t.stack;this.componentDidCatch(t.value,{componentStack:o!==null?o:""})}),n}function qo(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Wp;var a=new Set;r.set(t,a)}else a=r.get(t),a===void 0&&(a=new Set,r.set(t,a));a.has(n)||(a.add(n),e=nf.bind(null,e,t,n),t.then(e,e))}function Yo(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Qo(e,t,n,r,a){return e.mode&1?(e.flags|=65536,e.lanes=a,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Ye(-1,1),t.tag=2,pt(n,t,1))),n.lanes|=1),e)}var $p=et.ReactCurrentOwner,pe=!1;function oe(e,t,n,r){t.child=e===null?Ec(t,null,n,r):cn(t,e.child,n,r)}function Ko(e,t,n,r,a){n=n.render;var s=t.ref;return rn(t,a),r=Os(e,t,n,r,s,a),n=Fs(),e!==null&&!pe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,Ze(e,t,a)):(U&&n&&Ss(t),t.flags|=1,oe(e,t,r,a),t.child)}function Xo(e,t,n,r,a){if(e===null){var s=n.type;return typeof s=="function"&&!Ys(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=s,tu(e,t,s,r,a)):(e=Ur(n.type,null,r,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(s=e.child,!(e.lanes&a)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:qn,n(o,r)&&e.ref===t.ref)return Ze(e,t,a)}return t.flags|=1,e=ht(s,r),e.ref=t.ref,e.return=t,t.child=e}function tu(e,t,n,r,a){if(e!==null){var s=e.memoizedProps;if(qn(s,r)&&e.ref===t.ref)if(pe=!1,t.pendingProps=r=s,(e.lanes&a)!==0)e.flags&131072&&(pe=!0);else return t.lanes=e.lanes,Ze(e,t,a)}return Hi(e,t,n,r,a)}function nu(e,t,n){var r=t.pendingProps,a=r.children,s=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},F(Zt,xe),xe|=n;else{if(!(n&1073741824))return e=s!==null?s.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,F(Zt,xe),xe|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=s!==null?s.baseLanes:n,F(Zt,xe),xe|=r}else s!==null?(r=s.baseLanes|n,t.memoizedState=null):r=n,F(Zt,xe),xe|=r;return oe(e,t,a,n),t.child}function ru(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Hi(e,t,n,r,a){var s=me(n)?Lt:se.current;return s=on(t,s),rn(t,a),n=Os(e,t,n,r,s,a),r=Fs(),e!==null&&!pe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a,Ze(e,t,a)):(U&&r&&Ss(t),t.flags|=1,oe(e,t,n,a),t.child)}function Zo(e,t,n,r,a){if(me(n)){var s=!0;Zr(t)}else s=!1;if(rn(t,a),t.stateNode===null)Fr(e,t),Zc(t,n,r),Wi(t,n,r,a),r=!0;else if(e===null){var o=t.stateNode,l=t.memoizedProps;o.props=l;var c=o.context,p=n.contextType;typeof p=="object"&&p!==null?p=Ce(p):(p=me(n)?Lt:se.current,p=on(t,p));var x=n.getDerivedStateFromProps,h=typeof x=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==r||c!==p)&&Go(t,o,r,p),rt=!1;var m=t.memoizedState;o.state=m,ra(t,r,o,a),c=t.memoizedState,l!==r||m!==c||fe.current||rt?(typeof x=="function"&&(Ui(t,n,x,r),c=t.memoizedState),(l=rt||Vo(t,n,l,r,m,c,p))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=c),o.props=r,o.state=c,o.context=p,r=l):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{o=t.stateNode,Lc(e,t),l=t.memoizedProps,p=t.type===t.elementType?l:Le(t.type,l),o.props=p,h=t.pendingProps,m=o.context,c=n.contextType,typeof c=="object"&&c!==null?c=Ce(c):(c=me(n)?Lt:se.current,c=on(t,c));var g=n.getDerivedStateFromProps;(x=typeof g=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==h||m!==c)&&Go(t,o,r,c),rt=!1,m=t.memoizedState,o.state=m,ra(t,r,o,a);var v=t.memoizedState;l!==h||m!==v||fe.current||rt?(typeof g=="function"&&(Ui(t,n,g,r),v=t.memoizedState),(p=rt||Vo(t,n,p,r,m,v,c)||!1)?(x||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,v,c),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,v,c)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||l===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=v),o.props=r,o.state=v,o.context=c,r=p):(typeof o.componentDidUpdate!="function"||l===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),r=!1)}return Vi(e,t,n,r,s,a)}function Vi(e,t,n,r,a,s){ru(e,t);var o=(t.flags&128)!==0;if(!r&&!o)return a&&Oo(t,n,!1),Ze(e,t,s);r=t.stateNode,$p.current=t;var l=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&o?(t.child=cn(t,e.child,null,s),t.child=cn(t,null,l,s)):oe(e,t,l,s),t.memoizedState=r.state,a&&Oo(t,n,!0),t.child}function au(e){var t=e.stateNode;t.pendingContext?Ao(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Ao(e,t.context,!1),Is(e,t.containerInfo)}function Jo(e,t,n,r,a){return ln(),Cs(a),t.flags|=256,oe(e,t,n,r),t.child}var Gi={dehydrated:null,treeContext:null,retryLane:0};function qi(e){return{baseLanes:e,cachePool:null,transitions:null}}function iu(e,t,n){var r=t.pendingProps,a=W.current,s=!1,o=(t.flags&128)!==0,l;if((l=o)||(l=e!==null&&e.memoizedState===null?!1:(a&2)!==0),l?(s=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(a|=1),F(W,a&1),e===null)return Di(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(o=r.children,e=r.fallback,s?(r=t.mode,s=t.child,o={mode:"hidden",children:o},!(r&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Na(o,r,0,null),e=Tt(e,r,n,null),s.return=t,e.return=t,s.sibling=e,t.child=s,t.child.memoizedState=qi(n),t.memoizedState=Gi,e):Us(t,o));if(a=e.memoizedState,a!==null&&(l=a.dehydrated,l!==null))return Hp(e,t,o,r,l,a,n);if(s){s=r.fallback,o=t.mode,a=e.child,l=a.sibling;var c={mode:"hidden",children:r.children};return!(o&1)&&t.child!==a?(r=t.child,r.childLanes=0,r.pendingProps=c,t.deletions=null):(r=ht(a,c),r.subtreeFlags=a.subtreeFlags&14680064),l!==null?s=ht(l,s):(s=Tt(s,o,n,null),s.flags|=2),s.return=t,r.return=t,r.sibling=s,t.child=r,r=s,s=t.child,o=e.child.memoizedState,o=o===null?qi(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=e.childLanes&~n,t.memoizedState=Gi,r}return s=e.child,e=s.sibling,r=ht(s,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Us(e,t){return t=Na({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Nr(e,t,n,r){return r!==null&&Cs(r),cn(t,e.child,null,n),e=Us(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Hp(e,t,n,r,a,s,o){if(n)return t.flags&256?(t.flags&=-257,r=ei(Error(j(422))),Nr(e,t,o,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(s=r.fallback,a=t.mode,r=Na({mode:"visible",children:r.children},a,0,null),s=Tt(s,a,o,null),s.flags|=2,r.return=t,s.return=t,r.sibling=s,t.child=r,t.mode&1&&cn(t,e.child,null,o),t.child.memoizedState=qi(o),t.memoizedState=Gi,s);if(!(t.mode&1))return Nr(e,t,o,null);if(a.data==="$!"){if(r=a.nextSibling&&a.nextSibling.dataset,r)var l=r.dgst;return r=l,s=Error(j(419)),r=ei(s,r,void 0),Nr(e,t,o,r)}if(l=(o&e.childLanes)!==0,pe||l){if(r=J,r!==null){switch(o&-o){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=a&(r.suspendedLanes|o)?0:a,a!==0&&a!==s.retryLane&&(s.retryLane=a,Xe(e,a),_e(r,e,a,-1))}return qs(),r=ei(Error(j(421))),Nr(e,t,o,r)}return a.data==="$?"?(t.flags|=128,t.child=e.child,t=rf.bind(null,e),a._reactRetry=t,null):(e=s.treeContext,ye=dt(a.nextSibling),ve=t,U=!0,Ie=null,e!==null&&(je[Ne++]=Ge,je[Ne++]=qe,je[Ne++]=Mt,Ge=e.id,qe=e.overflow,Mt=t),t=Us(t,r.children),t.flags|=4096,t)}function el(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Bi(e.return,t,n)}function ti(e,t,n,r,a){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:a}:(s.isBackwards=t,s.rendering=null,s.renderingStartTime=0,s.last=r,s.tail=n,s.tailMode=a)}function su(e,t,n){var r=t.pendingProps,a=r.revealOrder,s=r.tail;if(oe(e,t,r.children,n),r=W.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&el(e,n,t);else if(e.tag===19)el(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(F(W,r),!(t.mode&1))t.memoizedState=null;else switch(a){case"forwards":for(n=t.child,a=null;n!==null;)e=n.alternate,e!==null&&aa(e)===null&&(a=n),n=n.sibling;n=a,n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),ti(t,!1,a,n,s);break;case"backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&aa(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}ti(t,!0,n,null,s);break;case"together":ti(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Fr(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Ze(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Rt|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(j(153));if(t.child!==null){for(e=t.child,n=ht(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=ht(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Vp(e,t,n){switch(t.tag){case 3:au(t),ln();break;case 5:Mc(t);break;case 1:me(t.type)&&Zr(t);break;case 4:Is(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,a=t.memoizedProps.value;F(ta,r._currentValue),r._currentValue=a;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(F(W,W.current&1),t.flags|=128,null):n&t.child.childLanes?iu(e,t,n):(F(W,W.current&1),e=Ze(e,t,n),e!==null?e.sibling:null);F(W,W.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return su(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),F(W,W.current),r)break;return null;case 22:case 23:return t.lanes=0,nu(e,t,n)}return Ze(e,t,n)}var ou,Yi,lu,cu;ou=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Yi=function(){};lu=function(e,t,n,r){var a=e.memoizedProps;if(a!==r){e=t.stateNode,zt(We.current);var s=null;switch(n){case"input":a=gi(e,a),r=gi(e,r),s=[];break;case"select":a=H({},a,{value:void 0}),r=H({},r,{value:void 0}),s=[];break;case"textarea":a=vi(e,a),r=vi(e,r),s=[];break;default:typeof a.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Kr)}bi(n,r);var o;n=null;for(p in a)if(!r.hasOwnProperty(p)&&a.hasOwnProperty(p)&&a[p]!=null)if(p==="style"){var l=a[p];for(o in l)l.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else p!=="dangerouslySetInnerHTML"&&p!=="children"&&p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&p!=="autoFocus"&&(Bn.hasOwnProperty(p)?s||(s=[]):(s=s||[]).push(p,null));for(p in r){var c=r[p];if(l=a!=null?a[p]:void 0,r.hasOwnProperty(p)&&c!==l&&(c!=null||l!=null))if(p==="style")if(l){for(o in l)!l.hasOwnProperty(o)||c&&c.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in c)c.hasOwnProperty(o)&&l[o]!==c[o]&&(n||(n={}),n[o]=c[o])}else n||(s||(s=[]),s.push(p,n)),n=c;else p==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,l=l?l.__html:void 0,c!=null&&l!==c&&(s=s||[]).push(p,c)):p==="children"?typeof c!="string"&&typeof c!="number"||(s=s||[]).push(p,""+c):p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&(Bn.hasOwnProperty(p)?(c!=null&&p==="onScroll"&&D("scroll",e),s||l===c||(s=[])):(s=s||[]).push(p,c))}n&&(s=s||[]).push("style",n);var p=s;(t.updateQueue=p)&&(t.flags|=4)}};cu=function(e,t,n,r){n!==r&&(t.flags|=4)};function Nn(e,t){if(!U)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function ae(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,r|=a.subtreeFlags&14680064,r|=a.flags&14680064,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,r|=a.subtreeFlags,r|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Gp(e,t,n){var r=t.pendingProps;switch(Ps(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ae(t),null;case 1:return me(t.type)&&Xr(),ae(t),null;case 3:return r=t.stateNode,un(),B(fe),B(se),_s(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(kr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Ie!==null&&(ns(Ie),Ie=null))),Yi(e,t),ae(t),null;case 5:Rs(t);var a=zt(Zn.current);if(n=t.type,e!==null&&t.stateNode!=null)lu(e,t,n,r,a),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(j(166));return ae(t),null}if(e=zt(We.current),kr(t)){r=t.stateNode,n=t.type;var s=t.memoizedProps;switch(r[Be]=t,r[Kn]=s,e=(t.mode&1)!==0,n){case"dialog":D("cancel",r),D("close",r);break;case"iframe":case"object":case"embed":D("load",r);break;case"video":case"audio":for(a=0;a<En.length;a++)D(En[a],r);break;case"source":D("error",r);break;case"img":case"image":case"link":D("error",r),D("load",r);break;case"details":D("toggle",r);break;case"input":lo(r,s),D("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!s.multiple},D("invalid",r);break;case"textarea":uo(r,s),D("invalid",r)}bi(n,s),a=null;for(var o in s)if(s.hasOwnProperty(o)){var l=s[o];o==="children"?typeof l=="string"?r.textContent!==l&&(s.suppressHydrationWarning!==!0&&br(r.textContent,l,e),a=["children",l]):typeof l=="number"&&r.textContent!==""+l&&(s.suppressHydrationWarning!==!0&&br(r.textContent,l,e),a=["children",""+l]):Bn.hasOwnProperty(o)&&l!=null&&o==="onScroll"&&D("scroll",r)}switch(n){case"input":fr(r),co(r,s,!0);break;case"textarea":fr(r),po(r);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(r.onclick=Kr)}r=a,t.updateQueue=r,r!==null&&(t.flags|=4)}else{o=a.nodeType===9?a:a.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Ol(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=o.createElement(n,{is:r.is}):(e=o.createElement(n),n==="select"&&(o=e,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):e=o.createElementNS(e,n),e[Be]=t,e[Kn]=r,ou(e,t,!1,!1),t.stateNode=e;e:{switch(o=ki(n,r),n){case"dialog":D("cancel",e),D("close",e),a=r;break;case"iframe":case"object":case"embed":D("load",e),a=r;break;case"video":case"audio":for(a=0;a<En.length;a++)D(En[a],e);a=r;break;case"source":D("error",e),a=r;break;case"img":case"image":case"link":D("error",e),D("load",e),a=r;break;case"details":D("toggle",e),a=r;break;case"input":lo(e,r),a=gi(e,r),D("invalid",e);break;case"option":a=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},a=H({},r,{value:void 0}),D("invalid",e);break;case"textarea":uo(e,r),a=vi(e,r),D("invalid",e);break;default:a=r}bi(n,a),l=a;for(s in l)if(l.hasOwnProperty(s)){var c=l[s];s==="style"?Bl(e,c):s==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&Fl(e,c)):s==="children"?typeof c=="string"?(n!=="textarea"||c!=="")&&Un(e,c):typeof c=="number"&&Un(e,""+c):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Bn.hasOwnProperty(s)?c!=null&&s==="onScroll"&&D("scroll",e):c!=null&&ds(e,s,c,o))}switch(n){case"input":fr(e),co(e,r,!1);break;case"textarea":fr(e),po(e);break;case"option":r.value!=null&&e.setAttribute("value",""+gt(r.value));break;case"select":e.multiple=!!r.multiple,s=r.value,s!=null?Jt(e,!!r.multiple,s,!1):r.defaultValue!=null&&Jt(e,!!r.multiple,r.defaultValue,!0);break;default:typeof a.onClick=="function"&&(e.onclick=Kr)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return ae(t),null;case 6:if(e&&t.stateNode!=null)cu(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(j(166));if(n=zt(Zn.current),zt(We.current),kr(t)){if(r=t.stateNode,n=t.memoizedProps,r[Be]=t,(s=r.nodeValue!==n)&&(e=ve,e!==null))switch(e.tag){case 3:br(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&br(r.nodeValue,n,(e.mode&1)!==0)}s&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Be]=t,t.stateNode=r}return ae(t),null;case 13:if(B(W),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(U&&ye!==null&&t.mode&1&&!(t.flags&128))Cc(),ln(),t.flags|=98560,s=!1;else if(s=kr(t),r!==null&&r.dehydrated!==null){if(e===null){if(!s)throw Error(j(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(j(317));s[Be]=t}else ln(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ae(t),s=!1}else Ie!==null&&(ns(Ie),Ie=null),s=!0;if(!s)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||W.current&1?K===0&&(K=3):qs())),t.updateQueue!==null&&(t.flags|=4),ae(t),null);case 4:return un(),Yi(e,t),e===null&&Yn(t.stateNode.containerInfo),ae(t),null;case 10:return Ts(t.type._context),ae(t),null;case 17:return me(t.type)&&Xr(),ae(t),null;case 19:if(B(W),s=t.memoizedState,s===null)return ae(t),null;if(r=(t.flags&128)!==0,o=s.rendering,o===null)if(r)Nn(s,!1);else{if(K!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=aa(e),o!==null){for(t.flags|=128,Nn(s,!1),r=o.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)s=n,e=r,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=e,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,e=o.dependencies,s.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return F(W,W.current&1|2),t.child}e=e.sibling}s.tail!==null&&q()>pn&&(t.flags|=128,r=!0,Nn(s,!1),t.lanes=4194304)}else{if(!r)if(e=aa(o),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Nn(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!U)return ae(t),null}else 2*q()-s.renderingStartTime>pn&&n!==1073741824&&(t.flags|=128,r=!0,Nn(s,!1),t.lanes=4194304);s.isBackwards?(o.sibling=t.child,t.child=o):(n=s.last,n!==null?n.sibling=o:t.child=o,s.last=o)}return s.tail!==null?(t=s.tail,s.rendering=t,s.tail=t.sibling,s.renderingStartTime=q(),t.sibling=null,n=W.current,F(W,r?n&1|2:n&1),t):(ae(t),null);case 22:case 23:return Gs(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?xe&1073741824&&(ae(t),t.subtreeFlags&6&&(t.flags|=8192)):ae(t),null;case 24:return null;case 25:return null}throw Error(j(156,t.tag))}function qp(e,t){switch(Ps(t),t.tag){case 1:return me(t.type)&&Xr(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return un(),B(fe),B(se),_s(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Rs(t),null;case 13:if(B(W),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(j(340));ln()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return B(W),null;case 4:return un(),null;case 10:return Ts(t.type._context),null;case 22:case 23:return Gs(),null;case 24:return null;default:return null}}var Sr=!1,ie=!1,Yp=typeof WeakSet=="function"?WeakSet:Set,z=null;function Xt(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){V(e,t,r)}else n.current=null}function Qi(e,t,n){try{n()}catch(r){V(e,t,r)}}var tl=!1;function Qp(e,t){if(Mi=qr,e=mc(),Ns(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,s=r.focusNode;r=r.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,l=-1,c=-1,p=0,x=0,h=e,m=null;t:for(;;){for(var g;h!==n||a!==0&&h.nodeType!==3||(l=o+a),h!==s||r!==0&&h.nodeType!==3||(c=o+r),h.nodeType===3&&(o+=h.nodeValue.length),(g=h.firstChild)!==null;)m=h,h=g;for(;;){if(h===e)break t;if(m===n&&++p===a&&(l=o),m===s&&++x===r&&(c=o),(g=h.nextSibling)!==null)break;h=m,m=h.parentNode}h=g}n=l===-1||c===-1?null:{start:l,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(Ii={focusedElem:e,selectionRange:n},qr=!1,z=t;z!==null;)if(t=z,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,z=e;else for(;z!==null;){t=z;try{var v=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var k=v.memoizedProps,S=v.memoizedState,f=t.stateNode,d=f.getSnapshotBeforeUpdate(t.elementType===t.type?k:Le(t.type,k),S);f.__reactInternalSnapshotBeforeUpdate=d}break;case 3:var u=t.stateNode.containerInfo;u.nodeType===1?u.textContent="":u.nodeType===9&&u.documentElement&&u.removeChild(u.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(j(163))}}catch(w){V(t,t.return,w)}if(e=t.sibling,e!==null){e.return=t.return,z=e;break}z=t.return}return v=tl,tl=!1,v}function On(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var a=r=r.next;do{if((a.tag&e)===e){var s=a.destroy;a.destroy=void 0,s!==void 0&&Qi(t,n,s)}a=a.next}while(a!==r)}}function ka(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Ki(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function uu(e){var t=e.alternate;t!==null&&(e.alternate=null,uu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Be],delete t[Kn],delete t[Ai],delete t[Lp],delete t[Mp])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function du(e){return e.tag===5||e.tag===3||e.tag===4}function nl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||du(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Xi(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Kr));else if(r!==4&&(e=e.child,e!==null))for(Xi(e,t,n),e=e.sibling;e!==null;)Xi(e,t,n),e=e.sibling}function Zi(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Zi(e,t,n),e=e.sibling;e!==null;)Zi(e,t,n),e=e.sibling}var ee=null,Me=!1;function tt(e,t,n){for(n=n.child;n!==null;)pu(e,t,n),n=n.sibling}function pu(e,t,n){if(Ue&&typeof Ue.onCommitFiberUnmount=="function")try{Ue.onCommitFiberUnmount(ma,n)}catch{}switch(n.tag){case 5:ie||Xt(n,t);case 6:var r=ee,a=Me;ee=null,tt(e,t,n),ee=r,Me=a,ee!==null&&(Me?(e=ee,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):ee.removeChild(n.stateNode));break;case 18:ee!==null&&(Me?(e=ee,n=n.stateNode,e.nodeType===8?Ya(e.parentNode,n):e.nodeType===1&&Ya(e,n),Vn(e)):Ya(ee,n.stateNode));break;case 4:r=ee,a=Me,ee=n.stateNode.containerInfo,Me=!0,tt(e,t,n),ee=r,Me=a;break;case 0:case 11:case 14:case 15:if(!ie&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){a=r=r.next;do{var s=a,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Qi(n,t,o),a=a.next}while(a!==r)}tt(e,t,n);break;case 1:if(!ie&&(Xt(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(l){V(n,t,l)}tt(e,t,n);break;case 21:tt(e,t,n);break;case 22:n.mode&1?(ie=(r=ie)||n.memoizedState!==null,tt(e,t,n),ie=r):tt(e,t,n);break;default:tt(e,t,n)}}function rl(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Yp),t.forEach(function(r){var a=af.bind(null,e,r);n.has(r)||(n.add(r),r.then(a,a))})}}function Ee(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r];try{var s=e,o=t,l=o;e:for(;l!==null;){switch(l.tag){case 5:ee=l.stateNode,Me=!1;break e;case 3:ee=l.stateNode.containerInfo,Me=!0;break e;case 4:ee=l.stateNode.containerInfo,Me=!0;break e}l=l.return}if(ee===null)throw Error(j(160));pu(s,o,a),ee=null,Me=!1;var c=a.alternate;c!==null&&(c.return=null),a.return=null}catch(p){V(a,t,p)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)fu(t,e),t=t.sibling}function fu(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Ee(t,e),Oe(e),r&4){try{On(3,e,e.return),ka(3,e)}catch(k){V(e,e.return,k)}try{On(5,e,e.return)}catch(k){V(e,e.return,k)}}break;case 1:Ee(t,e),Oe(e),r&512&&n!==null&&Xt(n,n.return);break;case 5:if(Ee(t,e),Oe(e),r&512&&n!==null&&Xt(n,n.return),e.flags&32){var a=e.stateNode;try{Un(a,"")}catch(k){V(e,e.return,k)}}if(r&4&&(a=e.stateNode,a!=null)){var s=e.memoizedProps,o=n!==null?n.memoizedProps:s,l=e.type,c=e.updateQueue;if(e.updateQueue=null,c!==null)try{l==="input"&&s.type==="radio"&&s.name!=null&&_l(a,s),ki(l,o);var p=ki(l,s);for(o=0;o<c.length;o+=2){var x=c[o],h=c[o+1];x==="style"?Bl(a,h):x==="dangerouslySetInnerHTML"?Fl(a,h):x==="children"?Un(a,h):ds(a,x,h,p)}switch(l){case"input":xi(a,s);break;case"textarea":Al(a,s);break;case"select":var m=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!s.multiple;var g=s.value;g!=null?Jt(a,!!s.multiple,g,!1):m!==!!s.multiple&&(s.defaultValue!=null?Jt(a,!!s.multiple,s.defaultValue,!0):Jt(a,!!s.multiple,s.multiple?[]:"",!1))}a[Kn]=s}catch(k){V(e,e.return,k)}}break;case 6:if(Ee(t,e),Oe(e),r&4){if(e.stateNode===null)throw Error(j(162));a=e.stateNode,s=e.memoizedProps;try{a.nodeValue=s}catch(k){V(e,e.return,k)}}break;case 3:if(Ee(t,e),Oe(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Vn(t.containerInfo)}catch(k){V(e,e.return,k)}break;case 4:Ee(t,e),Oe(e);break;case 13:Ee(t,e),Oe(e),a=e.child,a.flags&8192&&(s=a.memoizedState!==null,a.stateNode.isHidden=s,!s||a.alternate!==null&&a.alternate.memoizedState!==null||(Hs=q())),r&4&&rl(e);break;case 22:if(x=n!==null&&n.memoizedState!==null,e.mode&1?(ie=(p=ie)||x,Ee(t,e),ie=p):Ee(t,e),Oe(e),r&8192){if(p=e.memoizedState!==null,(e.stateNode.isHidden=p)&&!x&&e.mode&1)for(z=e,x=e.child;x!==null;){for(h=z=x;z!==null;){switch(m=z,g=m.child,m.tag){case 0:case 11:case 14:case 15:On(4,m,m.return);break;case 1:Xt(m,m.return);var v=m.stateNode;if(typeof v.componentWillUnmount=="function"){r=m,n=m.return;try{t=r,v.props=t.memoizedProps,v.state=t.memoizedState,v.componentWillUnmount()}catch(k){V(r,n,k)}}break;case 5:Xt(m,m.return);break;case 22:if(m.memoizedState!==null){il(h);continue}}g!==null?(g.return=m,z=g):il(h)}x=x.sibling}e:for(x=null,h=e;;){if(h.tag===5){if(x===null){x=h;try{a=h.stateNode,p?(s=a.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(l=h.stateNode,c=h.memoizedProps.style,o=c!=null&&c.hasOwnProperty("display")?c.display:null,l.style.display=Dl("display",o))}catch(k){V(e,e.return,k)}}}else if(h.tag===6){if(x===null)try{h.stateNode.nodeValue=p?"":h.memoizedProps}catch(k){V(e,e.return,k)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===e)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===e)break e;for(;h.sibling===null;){if(h.return===null||h.return===e)break e;x===h&&(x=null),h=h.return}x===h&&(x=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Ee(t,e),Oe(e),r&4&&rl(e);break;case 21:break;default:Ee(t,e),Oe(e)}}function Oe(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(du(n)){var r=n;break e}n=n.return}throw Error(j(160))}switch(r.tag){case 5:var a=r.stateNode;r.flags&32&&(Un(a,""),r.flags&=-33);var s=nl(e);Zi(e,s,a);break;case 3:case 4:var o=r.stateNode.containerInfo,l=nl(e);Xi(e,l,o);break;default:throw Error(j(161))}}catch(c){V(e,e.return,c)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Kp(e,t,n){z=e,mu(e)}function mu(e,t,n){for(var r=(e.mode&1)!==0;z!==null;){var a=z,s=a.child;if(a.tag===22&&r){var o=a.memoizedState!==null||Sr;if(!o){var l=a.alternate,c=l!==null&&l.memoizedState!==null||ie;l=Sr;var p=ie;if(Sr=o,(ie=c)&&!p)for(z=a;z!==null;)o=z,c=o.child,o.tag===22&&o.memoizedState!==null?sl(a):c!==null?(c.return=o,z=c):sl(a);for(;s!==null;)z=s,mu(s),s=s.sibling;z=a,Sr=l,ie=p}al(e)}else a.subtreeFlags&8772&&s!==null?(s.return=a,z=s):al(e)}}function al(e){for(;z!==null;){var t=z;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:ie||ka(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!ie)if(n===null)r.componentDidMount();else{var a=t.elementType===t.type?n.memoizedProps:Le(t.type,n.memoizedProps);r.componentDidUpdate(a,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var s=t.updateQueue;s!==null&&Wo(t,s,r);break;case 3:var o=t.updateQueue;if(o!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Wo(t,o,n)}break;case 5:var l=t.stateNode;if(n===null&&t.flags&4){n=l;var c=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var p=t.alternate;if(p!==null){var x=p.memoizedState;if(x!==null){var h=x.dehydrated;h!==null&&Vn(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(j(163))}ie||t.flags&512&&Ki(t)}catch(m){V(t,t.return,m)}}if(t===e){z=null;break}if(n=t.sibling,n!==null){n.return=t.return,z=n;break}z=t.return}}function il(e){for(;z!==null;){var t=z;if(t===e){z=null;break}var n=t.sibling;if(n!==null){n.return=t.return,z=n;break}z=t.return}}function sl(e){for(;z!==null;){var t=z;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{ka(4,t)}catch(c){V(t,n,c)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var a=t.return;try{r.componentDidMount()}catch(c){V(t,a,c)}}var s=t.return;try{Ki(t)}catch(c){V(t,s,c)}break;case 5:var o=t.return;try{Ki(t)}catch(c){V(t,o,c)}}}catch(c){V(t,t.return,c)}if(t===e){z=null;break}var l=t.sibling;if(l!==null){l.return=t.return,z=l;break}z=t.return}}var Xp=Math.ceil,oa=et.ReactCurrentDispatcher,Ws=et.ReactCurrentOwner,Pe=et.ReactCurrentBatchConfig,A=0,J=null,Y=null,te=0,xe=0,Zt=vt(0),K=0,nr=null,Rt=0,ja=0,$s=0,Fn=null,de=null,Hs=0,pn=1/0,He=null,la=!1,Ji=null,ft=null,Pr=!1,ot=null,ca=0,Dn=0,es=null,Dr=-1,Br=0;function le(){return A&6?q():Dr!==-1?Dr:Dr=q()}function mt(e){return e.mode&1?A&2&&te!==0?te&-te:Rp.transition!==null?(Br===0&&(Br=Zl()),Br):(e=O,e!==0||(e=window.event,e=e===void 0?16:ic(e.type)),e):1}function _e(e,t,n,r){if(50<Dn)throw Dn=0,es=null,Error(j(185));ir(e,n,r),(!(A&2)||e!==J)&&(e===J&&(!(A&2)&&(ja|=n),K===4&&it(e,te)),he(e,r),n===1&&A===0&&!(t.mode&1)&&(pn=q()+500,va&&wt()))}function he(e,t){var n=e.callbackNode;Rd(e,t);var r=Gr(e,e===J?te:0);if(r===0)n!==null&&ho(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&ho(n),t===1)e.tag===0?Ip(ol.bind(null,e)):Nc(ol.bind(null,e)),Ep(function(){!(A&6)&&wt()}),n=null;else{switch(Jl(r)){case 1:n=gs;break;case 4:n=Kl;break;case 16:n=Vr;break;case 536870912:n=Xl;break;default:n=Vr}n=ku(n,hu.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function hu(e,t){if(Dr=-1,Br=0,A&6)throw Error(j(327));var n=e.callbackNode;if(an()&&e.callbackNode!==n)return null;var r=Gr(e,e===J?te:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=ua(e,r);else{t=r;var a=A;A|=2;var s=xu();(J!==e||te!==t)&&(He=null,pn=q()+500,Et(e,t));do try{ef();break}catch(l){gu(e,l)}while(!0);Es(),oa.current=s,A=a,Y!==null?t=0:(J=null,te=0,t=K)}if(t!==0){if(t===2&&(a=Ci(e),a!==0&&(r=a,t=ts(e,a))),t===1)throw n=nr,Et(e,0),it(e,r),he(e,q()),n;if(t===6)it(e,r);else{if(a=e.current.alternate,!(r&30)&&!Zp(a)&&(t=ua(e,r),t===2&&(s=Ci(e),s!==0&&(r=s,t=ts(e,s))),t===1))throw n=nr,Et(e,0),it(e,r),he(e,q()),n;switch(e.finishedWork=a,e.finishedLanes=r,t){case 0:case 1:throw Error(j(345));case 2:St(e,de,He);break;case 3:if(it(e,r),(r&130023424)===r&&(t=Hs+500-q(),10<t)){if(Gr(e,0)!==0)break;if(a=e.suspendedLanes,(a&r)!==r){le(),e.pingedLanes|=e.suspendedLanes&a;break}e.timeoutHandle=_i(St.bind(null,e,de,He),t);break}St(e,de,He);break;case 4:if(it(e,r),(r&4194240)===r)break;for(t=e.eventTimes,a=-1;0<r;){var o=31-Re(r);s=1<<o,o=t[o],o>a&&(a=o),r&=~s}if(r=a,r=q()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Xp(r/1960))-r,10<r){e.timeoutHandle=_i(St.bind(null,e,de,He),r);break}St(e,de,He);break;case 5:St(e,de,He);break;default:throw Error(j(329))}}}return he(e,q()),e.callbackNode===n?hu.bind(null,e):null}function ts(e,t){var n=Fn;return e.current.memoizedState.isDehydrated&&(Et(e,t).flags|=256),e=ua(e,t),e!==2&&(t=de,de=n,t!==null&&ns(t)),e}function ns(e){de===null?de=e:de.push.apply(de,e)}function Zp(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var a=n[r],s=a.getSnapshot;a=a.value;try{if(!Ae(s(),a))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function it(e,t){for(t&=~$s,t&=~ja,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Re(t),r=1<<n;e[n]=-1,t&=~r}}function ol(e){if(A&6)throw Error(j(327));an();var t=Gr(e,0);if(!(t&1))return he(e,q()),null;var n=ua(e,t);if(e.tag!==0&&n===2){var r=Ci(e);r!==0&&(t=r,n=ts(e,r))}if(n===1)throw n=nr,Et(e,0),it(e,t),he(e,q()),n;if(n===6)throw Error(j(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,St(e,de,He),he(e,q()),null}function Vs(e,t){var n=A;A|=1;try{return e(t)}finally{A=n,A===0&&(pn=q()+500,va&&wt())}}function _t(e){ot!==null&&ot.tag===0&&!(A&6)&&an();var t=A;A|=1;var n=Pe.transition,r=O;try{if(Pe.transition=null,O=1,e)return e()}finally{O=r,Pe.transition=n,A=t,!(A&6)&&wt()}}function Gs(){xe=Zt.current,B(Zt)}function Et(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,zp(n)),Y!==null)for(n=Y.return;n!==null;){var r=n;switch(Ps(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Xr();break;case 3:un(),B(fe),B(se),_s();break;case 5:Rs(r);break;case 4:un();break;case 13:B(W);break;case 19:B(W);break;case 10:Ts(r.type._context);break;case 22:case 23:Gs()}n=n.return}if(J=e,Y=e=ht(e.current,null),te=xe=t,K=0,nr=null,$s=ja=Rt=0,de=Fn=null,Ct!==null){for(t=0;t<Ct.length;t++)if(n=Ct[t],r=n.interleaved,r!==null){n.interleaved=null;var a=r.next,s=n.pending;if(s!==null){var o=s.next;s.next=a,r.next=o}n.pending=r}Ct=null}return e}function gu(e,t){do{var n=Y;try{if(Es(),Ar.current=sa,ia){for(var r=$.memoizedState;r!==null;){var a=r.queue;a!==null&&(a.pending=null),r=r.next}ia=!1}if(It=0,Z=Q=$=null,An=!1,Jn=0,Ws.current=null,n===null||n.return===null){K=1,nr=t,Y=null;break}e:{var s=e,o=n.return,l=n,c=t;if(t=te,l.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var p=c,x=l,h=x.tag;if(!(x.mode&1)&&(h===0||h===11||h===15)){var m=x.alternate;m?(x.updateQueue=m.updateQueue,x.memoizedState=m.memoizedState,x.lanes=m.lanes):(x.updateQueue=null,x.memoizedState=null)}var g=Yo(o);if(g!==null){g.flags&=-257,Qo(g,o,l,s,t),g.mode&1&&qo(s,p,t),t=g,c=p;var v=t.updateQueue;if(v===null){var k=new Set;k.add(c),t.updateQueue=k}else v.add(c);break e}else{if(!(t&1)){qo(s,p,t),qs();break e}c=Error(j(426))}}else if(U&&l.mode&1){var S=Yo(o);if(S!==null){!(S.flags&65536)&&(S.flags|=256),Qo(S,o,l,s,t),Cs(dn(c,l));break e}}s=c=dn(c,l),K!==4&&(K=2),Fn===null?Fn=[s]:Fn.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,t&=-t,s.lanes|=t;var f=Jc(s,c,t);Uo(s,f);break e;case 1:l=c;var d=s.type,u=s.stateNode;if(!(s.flags&128)&&(typeof d.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(ft===null||!ft.has(u)))){s.flags|=65536,t&=-t,s.lanes|=t;var w=eu(s,l,t);Uo(s,w);break e}}s=s.return}while(s!==null)}vu(n)}catch(y){t=y,Y===n&&n!==null&&(Y=n=n.return);continue}break}while(!0)}function xu(){var e=oa.current;return oa.current=sa,e===null?sa:e}function qs(){(K===0||K===3||K===2)&&(K=4),J===null||!(Rt&268435455)&&!(ja&268435455)||it(J,te)}function ua(e,t){var n=A;A|=2;var r=xu();(J!==e||te!==t)&&(He=null,Et(e,t));do try{Jp();break}catch(a){gu(e,a)}while(!0);if(Es(),A=n,oa.current=r,Y!==null)throw Error(j(261));return J=null,te=0,K}function Jp(){for(;Y!==null;)yu(Y)}function ef(){for(;Y!==null&&!Sd();)yu(Y)}function yu(e){var t=bu(e.alternate,e,xe);e.memoizedProps=e.pendingProps,t===null?vu(e):Y=t,Ws.current=null}function vu(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=qp(n,t),n!==null){n.flags&=32767,Y=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{K=6,Y=null;return}}else if(n=Gp(n,t,xe),n!==null){Y=n;return}if(t=t.sibling,t!==null){Y=t;return}Y=t=e}while(t!==null);K===0&&(K=5)}function St(e,t,n){var r=O,a=Pe.transition;try{Pe.transition=null,O=1,tf(e,t,n,r)}finally{Pe.transition=a,O=r}return null}function tf(e,t,n,r){do an();while(ot!==null);if(A&6)throw Error(j(327));n=e.finishedWork;var a=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(j(177));e.callbackNode=null,e.callbackPriority=0;var s=n.lanes|n.childLanes;if(_d(e,s),e===J&&(Y=J=null,te=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Pr||(Pr=!0,ku(Vr,function(){return an(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=Pe.transition,Pe.transition=null;var o=O;O=1;var l=A;A|=4,Ws.current=null,Qp(e,n),fu(n,e),bp(Ii),qr=!!Mi,Ii=Mi=null,e.current=n,Kp(n),Pd(),A=l,O=o,Pe.transition=s}else e.current=n;if(Pr&&(Pr=!1,ot=e,ca=a),s=e.pendingLanes,s===0&&(ft=null),Ed(n.stateNode),he(e,q()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)a=t[n],r(a.value,{componentStack:a.stack,digest:a.digest});if(la)throw la=!1,e=Ji,Ji=null,e;return ca&1&&e.tag!==0&&an(),s=e.pendingLanes,s&1?e===es?Dn++:(Dn=0,es=e):Dn=0,wt(),null}function an(){if(ot!==null){var e=Jl(ca),t=Pe.transition,n=O;try{if(Pe.transition=null,O=16>e?16:e,ot===null)var r=!1;else{if(e=ot,ot=null,ca=0,A&6)throw Error(j(331));var a=A;for(A|=4,z=e.current;z!==null;){var s=z,o=s.child;if(z.flags&16){var l=s.deletions;if(l!==null){for(var c=0;c<l.length;c++){var p=l[c];for(z=p;z!==null;){var x=z;switch(x.tag){case 0:case 11:case 15:On(8,x,s)}var h=x.child;if(h!==null)h.return=x,z=h;else for(;z!==null;){x=z;var m=x.sibling,g=x.return;if(uu(x),x===p){z=null;break}if(m!==null){m.return=g,z=m;break}z=g}}}var v=s.alternate;if(v!==null){var k=v.child;if(k!==null){v.child=null;do{var S=k.sibling;k.sibling=null,k=S}while(k!==null)}}z=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,z=o;else e:for(;z!==null;){if(s=z,s.flags&2048)switch(s.tag){case 0:case 11:case 15:On(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,z=f;break e}z=s.return}}var d=e.current;for(z=d;z!==null;){o=z;var u=o.child;if(o.subtreeFlags&2064&&u!==null)u.return=o,z=u;else e:for(o=d;z!==null;){if(l=z,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:ka(9,l)}}catch(y){V(l,l.return,y)}if(l===o){z=null;break e}var w=l.sibling;if(w!==null){w.return=l.return,z=w;break e}z=l.return}}if(A=a,wt(),Ue&&typeof Ue.onPostCommitFiberRoot=="function")try{Ue.onPostCommitFiberRoot(ma,e)}catch{}r=!0}return r}finally{O=n,Pe.transition=t}}return!1}function ll(e,t,n){t=dn(n,t),t=Jc(e,t,1),e=pt(e,t,1),t=le(),e!==null&&(ir(e,1,t),he(e,t))}function V(e,t,n){if(e.tag===3)ll(e,e,n);else for(;t!==null;){if(t.tag===3){ll(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ft===null||!ft.has(r))){e=dn(n,e),e=eu(t,e,1),t=pt(t,e,1),e=le(),t!==null&&(ir(t,1,e),he(t,e));break}}t=t.return}}function nf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=le(),e.pingedLanes|=e.suspendedLanes&n,J===e&&(te&n)===n&&(K===4||K===3&&(te&130023424)===te&&500>q()-Hs?Et(e,0):$s|=n),he(e,t)}function wu(e,t){t===0&&(e.mode&1?(t=gr,gr<<=1,!(gr&130023424)&&(gr=4194304)):t=1);var n=le();e=Xe(e,t),e!==null&&(ir(e,t,n),he(e,n))}function rf(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),wu(e,n)}function af(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(j(314))}r!==null&&r.delete(t),wu(e,n)}var bu;bu=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||fe.current)pe=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return pe=!1,Vp(e,t,n);pe=!!(e.flags&131072)}else pe=!1,U&&t.flags&1048576&&Sc(t,ea,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Fr(e,t),e=t.pendingProps;var a=on(t,se.current);rn(t,n),a=Os(null,t,r,e,a,n);var s=Fs();return t.flags|=1,typeof a=="object"&&a!==null&&typeof a.render=="function"&&a.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,me(r)?(s=!0,Zr(t)):s=!1,t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,Ms(t),a.updater=ba,t.stateNode=a,a._reactInternals=t,Wi(t,r,e,n),t=Vi(null,t,r,!0,s,n)):(t.tag=0,U&&s&&Ss(t),oe(null,t,a,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Fr(e,t),e=t.pendingProps,a=r._init,r=a(r._payload),t.type=r,a=t.tag=of(r),e=Le(r,e),a){case 0:t=Hi(null,t,r,e,n);break e;case 1:t=Zo(null,t,r,e,n);break e;case 11:t=Ko(null,t,r,e,n);break e;case 14:t=Xo(null,t,r,Le(r.type,e),n);break e}throw Error(j(306,r,""))}return t;case 0:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:Le(r,a),Hi(e,t,r,a,n);case 1:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:Le(r,a),Zo(e,t,r,a,n);case 3:e:{if(au(t),e===null)throw Error(j(387));r=t.pendingProps,s=t.memoizedState,a=s.element,Lc(e,t),ra(t,r,null,n);var o=t.memoizedState;if(r=o.element,s.isDehydrated)if(s={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},t.updateQueue.baseState=s,t.memoizedState=s,t.flags&256){a=dn(Error(j(423)),t),t=Jo(e,t,r,n,a);break e}else if(r!==a){a=dn(Error(j(424)),t),t=Jo(e,t,r,n,a);break e}else for(ye=dt(t.stateNode.containerInfo.firstChild),ve=t,U=!0,Ie=null,n=Ec(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(ln(),r===a){t=Ze(e,t,n);break e}oe(e,t,r,n)}t=t.child}return t;case 5:return Mc(t),e===null&&Di(t),r=t.type,a=t.pendingProps,s=e!==null?e.memoizedProps:null,o=a.children,Ri(r,a)?o=null:s!==null&&Ri(r,s)&&(t.flags|=32),ru(e,t),oe(e,t,o,n),t.child;case 6:return e===null&&Di(t),null;case 13:return iu(e,t,n);case 4:return Is(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=cn(t,null,r,n):oe(e,t,r,n),t.child;case 11:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:Le(r,a),Ko(e,t,r,a,n);case 7:return oe(e,t,t.pendingProps,n),t.child;case 8:return oe(e,t,t.pendingProps.children,n),t.child;case 12:return oe(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,a=t.pendingProps,s=t.memoizedProps,o=a.value,F(ta,r._currentValue),r._currentValue=o,s!==null)if(Ae(s.value,o)){if(s.children===a.children&&!fe.current){t=Ze(e,t,n);break e}}else for(s=t.child,s!==null&&(s.return=t);s!==null;){var l=s.dependencies;if(l!==null){o=s.child;for(var c=l.firstContext;c!==null;){if(c.context===r){if(s.tag===1){c=Ye(-1,n&-n),c.tag=2;var p=s.updateQueue;if(p!==null){p=p.shared;var x=p.pending;x===null?c.next=c:(c.next=x.next,x.next=c),p.pending=c}}s.lanes|=n,c=s.alternate,c!==null&&(c.lanes|=n),Bi(s.return,n,t),l.lanes|=n;break}c=c.next}}else if(s.tag===10)o=s.type===t.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(j(341));o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),Bi(o,n,t),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===t){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}oe(e,t,a.children,n),t=t.child}return t;case 9:return a=t.type,r=t.pendingProps.children,rn(t,n),a=Ce(a),r=r(a),t.flags|=1,oe(e,t,r,n),t.child;case 14:return r=t.type,a=Le(r,t.pendingProps),a=Le(r.type,a),Xo(e,t,r,a,n);case 15:return tu(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:Le(r,a),Fr(e,t),t.tag=1,me(r)?(e=!0,Zr(t)):e=!1,rn(t,n),Zc(t,r,a),Wi(t,r,a,n),Vi(null,t,r,!0,e,n);case 19:return su(e,t,n);case 22:return nu(e,t,n)}throw Error(j(156,t.tag))};function ku(e,t){return Ql(e,t)}function sf(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Se(e,t,n,r){return new sf(e,t,n,r)}function Ys(e){return e=e.prototype,!(!e||!e.isReactComponent)}function of(e){if(typeof e=="function")return Ys(e)?1:0;if(e!=null){if(e=e.$$typeof,e===fs)return 11;if(e===ms)return 14}return 2}function ht(e,t){var n=e.alternate;return n===null?(n=Se(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Ur(e,t,n,r,a,s){var o=2;if(r=e,typeof e=="function")Ys(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case Wt:return Tt(n.children,a,s,t);case ps:o=8,a|=8;break;case pi:return e=Se(12,n,t,a|2),e.elementType=pi,e.lanes=s,e;case fi:return e=Se(13,n,t,a),e.elementType=fi,e.lanes=s,e;case mi:return e=Se(19,n,t,a),e.elementType=mi,e.lanes=s,e;case Ml:return Na(n,a,s,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Tl:o=10;break e;case Ll:o=9;break e;case fs:o=11;break e;case ms:o=14;break e;case nt:o=16,r=null;break e}throw Error(j(130,e==null?e:typeof e,""))}return t=Se(o,n,t,a),t.elementType=e,t.type=r,t.lanes=s,t}function Tt(e,t,n,r){return e=Se(7,e,r,t),e.lanes=n,e}function Na(e,t,n,r){return e=Se(22,e,r,t),e.elementType=Ml,e.lanes=n,e.stateNode={isHidden:!1},e}function ni(e,t,n){return e=Se(6,e,null,t),e.lanes=n,e}function ri(e,t,n){return t=Se(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function lf(e,t,n,r,a){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Oa(0),this.expirationTimes=Oa(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Oa(0),this.identifierPrefix=r,this.onRecoverableError=a,this.mutableSourceEagerHydrationData=null}function Qs(e,t,n,r,a,s,o,l,c){return e=new lf(e,t,n,l,c),t===1?(t=1,s===!0&&(t|=8)):t=0,s=Se(3,null,null,t),e.current=s,s.stateNode=e,s.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ms(s),e}function cf(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ut,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function ju(e){if(!e)return xt;e=e._reactInternals;e:{if(Ft(e)!==e||e.tag!==1)throw Error(j(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(me(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(j(171))}if(e.tag===1){var n=e.type;if(me(n))return jc(e,n,t)}return t}function Nu(e,t,n,r,a,s,o,l,c){return e=Qs(n,r,!0,e,a,s,o,l,c),e.context=ju(null),n=e.current,r=le(),a=mt(n),s=Ye(r,a),s.callback=t??null,pt(n,s,a),e.current.lanes=a,ir(e,a,r),he(e,r),e}function Sa(e,t,n,r){var a=t.current,s=le(),o=mt(a);return n=ju(n),t.context===null?t.context=n:t.pendingContext=n,t=Ye(s,o),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=pt(a,t,o),e!==null&&(_e(e,a,o,s),_r(e,a,o)),o}function da(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function cl(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Ks(e,t){cl(e,t),(e=e.alternate)&&cl(e,t)}function uf(){return null}var Su=typeof reportError=="function"?reportError:function(e){console.error(e)};function Xs(e){this._internalRoot=e}Pa.prototype.render=Xs.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(j(409));Sa(e,t,null,null)};Pa.prototype.unmount=Xs.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;_t(function(){Sa(null,e,null,null)}),t[Ke]=null}};function Pa(e){this._internalRoot=e}Pa.prototype.unstable_scheduleHydration=function(e){if(e){var t=nc();e={blockedOn:null,target:e,priority:t};for(var n=0;n<at.length&&t!==0&&t<at[n].priority;n++);at.splice(n,0,e),n===0&&ac(e)}};function Zs(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ca(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function ul(){}function df(e,t,n,r,a){if(a){if(typeof r=="function"){var s=r;r=function(){var p=da(o);s.call(p)}}var o=Nu(t,r,e,0,null,!1,!1,"",ul);return e._reactRootContainer=o,e[Ke]=o.current,Yn(e.nodeType===8?e.parentNode:e),_t(),o}for(;a=e.lastChild;)e.removeChild(a);if(typeof r=="function"){var l=r;r=function(){var p=da(c);l.call(p)}}var c=Qs(e,0,!1,null,null,!1,!1,"",ul);return e._reactRootContainer=c,e[Ke]=c.current,Yn(e.nodeType===8?e.parentNode:e),_t(function(){Sa(t,c,n,r)}),c}function za(e,t,n,r,a){var s=n._reactRootContainer;if(s){var o=s;if(typeof a=="function"){var l=a;a=function(){var c=da(o);l.call(c)}}Sa(t,o,e,a)}else o=df(n,t,e,a,r);return da(o)}ec=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=zn(t.pendingLanes);n!==0&&(xs(t,n|1),he(t,q()),!(A&6)&&(pn=q()+500,wt()))}break;case 13:_t(function(){var r=Xe(e,1);if(r!==null){var a=le();_e(r,e,1,a)}}),Ks(e,1)}};ys=function(e){if(e.tag===13){var t=Xe(e,134217728);if(t!==null){var n=le();_e(t,e,134217728,n)}Ks(e,134217728)}};tc=function(e){if(e.tag===13){var t=mt(e),n=Xe(e,t);if(n!==null){var r=le();_e(n,e,t,r)}Ks(e,t)}};nc=function(){return O};rc=function(e,t){var n=O;try{return O=e,t()}finally{O=n}};Ni=function(e,t,n){switch(t){case"input":if(xi(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=ya(r);if(!a)throw Error(j(90));Rl(r),xi(r,a)}}}break;case"textarea":Al(e,n);break;case"select":t=n.value,t!=null&&Jt(e,!!n.multiple,t,!1)}};$l=Vs;Hl=_t;var pf={usingClientEntryPoint:!1,Events:[or,Gt,ya,Ul,Wl,Vs]},Sn={findFiberByHostInstance:Pt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},ff={bundleType:Sn.bundleType,version:Sn.version,rendererPackageName:Sn.rendererPackageName,rendererConfig:Sn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:et.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=ql(e),e===null?null:e.stateNode},findFiberByHostInstance:Sn.findFiberByHostInstance||uf,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Cr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Cr.isDisabled&&Cr.supportsFiber)try{ma=Cr.inject(ff),Ue=Cr}catch{}}be.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=pf;be.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Zs(t))throw Error(j(200));return cf(e,t,null,n)};be.createRoot=function(e,t){if(!Zs(e))throw Error(j(299));var n=!1,r="",a=Su;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),t=Qs(e,1,!1,null,null,n,!1,r,a),e[Ke]=t.current,Yn(e.nodeType===8?e.parentNode:e),new Xs(t)};be.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(j(188)):(e=Object.keys(e).join(","),Error(j(268,e)));return e=ql(t),e=e===null?null:e.stateNode,e};be.flushSync=function(e){return _t(e)};be.hydrate=function(e,t,n){if(!Ca(t))throw Error(j(200));return za(null,e,t,!0,n)};be.hydrateRoot=function(e,t,n){if(!Zs(e))throw Error(j(405));var r=n!=null&&n.hydratedSources||null,a=!1,s="",o=Su;if(n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),t=Nu(t,null,e,1,n??null,a,!1,s,o),e[Ke]=t.current,Yn(e),r)for(e=0;e<r.length;e++)n=r[e],a=n._getVersion,a=a(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,a]:t.mutableSourceEagerHydrationData.push(n,a);return new Pa(t)};be.render=function(e,t,n){if(!Ca(t))throw Error(j(200));return za(null,e,t,!1,n)};be.unmountComponentAtNode=function(e){if(!Ca(e))throw Error(j(40));return e._reactRootContainer?(_t(function(){za(null,null,e,!1,function(){e._reactRootContainer=null,e[Ke]=null})}),!0):!1};be.unstable_batchedUpdates=Vs;be.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Ca(n))throw Error(j(200));if(e==null||e._reactInternals===void 0)throw Error(j(38));return za(e,t,n,!1,r)};be.version="18.3.1-next-f1338f8080-20240426";function Pu(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Pu)}catch(e){console.error(e)}}Pu(),Pl.exports=be;var mf=Pl.exports,dl=mf;ui.createRoot=dl.createRoot,ui.hydrateRoot=dl.hydrateRoot;/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hf=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Cu=(...e)=>e.filter((t,n,r)=>!!t&&r.indexOf(t)===n).join(" ");/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var gf={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xf=b.forwardRef(({color:e="currentColor",size:t=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:a="",children:s,iconNode:o,...l},c)=>b.createElement("svg",{ref:c,...gf,width:t,height:t,stroke:e,strokeWidth:r?Number(n)*24/Number(t):n,className:Cu("lucide",a),...l},[...o.map(([p,x])=>b.createElement(p,x)),...Array.isArray(s)?s:[s]]));/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L=(e,t)=>{const n=b.forwardRef(({className:r,...a},s)=>b.createElement(xf,{ref:s,iconNode:t,className:Cu(`lucide-${hf(e)}`,r),...a}));return n.displayName=`${e}`,n};/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Je=L("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yf=L("BarChart2",[["line",{x1:"18",x2:"18",y1:"20",y2:"10",key:"1xfpm4"}],["line",{x1:"12",x2:"12",y1:"20",y2:"4",key:"be30l9"}],["line",{x1:"6",x2:"6",y1:"20",y2:"14",key:"1r4le6"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vf=L("BookOpen",[["path",{d:"M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z",key:"vv98re"}],["path",{d:"M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z",key:"1cyq3y"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zu=L("Building2",[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wf=L("Calendar",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rs=L("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Js=L("CircleCheckBig",[["path",{d:"M22 11.08V12a10 10 0 1 1-5.93-9.14",key:"g774vq"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pa=L("CircleHelp",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eu=L("CreditCard",[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2",key:"ynyp8z"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10",key:"1b3vmo"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bf=L("DollarSign",[["line",{x1:"12",x2:"12",y1:"2",y2:"22",key:"7eqyqh"}],["path",{d:"M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",key:"1b0p4s"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tu=L("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ai=L("EyeOff",[["path",{d:"M9.88 9.88a3 3 0 1 0 4.24 4.24",key:"1jxqfv"}],["path",{d:"M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68",key:"9wicm4"}],["path",{d:"M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61",key:"1jreej"}],["line",{x1:"2",x2:"22",y1:"2",y2:"22",key:"a6p6uj"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ii=L("Eye",[["path",{d:"M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z",key:"rwhkz3"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eo=L("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kf=L("Gift",[["rect",{x:"3",y:"8",width:"18",height:"4",rx:"1",key:"bkv52"}],["path",{d:"M12 8v13",key:"1c76mn"}],["path",{d:"M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7",key:"6wjy6b"}],["path",{d:"M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5",key:"1ihvrl"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lu=L("Globe",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jf=L("Grid3x3",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M3 15h18",key:"5xshup"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"M15 3v18",key:"14nvp0"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const si=L("Hash",[["line",{x1:"4",x2:"20",y1:"9",y2:"9",key:"4lhtct"}],["line",{x1:"4",x2:"20",y1:"15",y2:"15",key:"vyu0kd"}],["line",{x1:"10",x2:"8",y1:"3",y2:"21",key:"1ggp8o"}],["line",{x1:"16",x2:"14",y1:"3",y2:"21",key:"weycgp"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nf=L("Heart",[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sf=L("Instagram",[["rect",{width:"20",height:"20",x:"2",y:"2",rx:"5",ry:"5",key:"2e1cvw"}],["path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",key:"9exkf1"}],["line",{x1:"17.5",x2:"17.51",y1:"6.5",y2:"6.5",key:"r4j83e"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pf=L("LayoutDashboard",[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cf=L("Linkedin",[["path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",key:"c2jq9f"}],["rect",{width:"4",height:"12",x:"2",y:"9",key:"mk3on5"}],["circle",{cx:"4",cy:"4",r:"2",key:"bt5ra8"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mu=L("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zf=L("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iu=L("MapPin",[["path",{d:"M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z",key:"2oe9fu"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ef=L("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ru=L("Package",[["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}],["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tf=L("Palette",[["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor",key:"1okk4w"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor",key:"f64h9f"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor",key:"fotxhn"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor",key:"qy21gx"}],["path",{d:"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z",key:"12rzf8"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _u=L("Phone",[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lf=L("Pill",[["path",{d:"m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z",key:"wa1lgi"}],["path",{d:"m8.5 8.5 7 7",key:"rvfmvr"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mf=L("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const If=L("Quote",[["path",{d:"M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z",key:"4rm80e"}],["path",{d:"M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z",key:"10za9r"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Au=L("Receipt",[["path",{d:"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z",key:"q3az6g"}],["path",{d:"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8",key:"1h4pet"}],["path",{d:"M12 17.5v-11",key:"1jc1ny"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ou=L("Scan",[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rr=L("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rf=L("Send",[["path",{d:"m22 2-7 20-4-9-9-4Z",key:"1q3vgg"}],["path",{d:"M22 2 11 13",key:"nzbqef"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _f=L("Shirt",[["path",{d:"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z",key:"1wgbhj"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Af=L("ShoppingCart",[["circle",{cx:"8",cy:"21",r:"1",key:"jimo8o"}],["circle",{cx:"19",cy:"21",r:"1",key:"13723u"}],["path",{d:"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",key:"9zh506"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const as=L("Smartphone",[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fn=L("Star",[["polygon",{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2",key:"8f66p6"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Of=L("Store",[["path",{d:"m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7",key:"ztvudi"}],["path",{d:"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8",key:"1b2hhj"}],["path",{d:"M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4",key:"2ebpfo"}],["path",{d:"M2 7h20",key:"1fcdvo"}],["path",{d:"M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7",key:"jon5kx"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ff=L("ThumbsUp",[["path",{d:"M7 10v12",key:"1qc93n"}],["path",{d:"M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z",key:"y3tblf"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Df=L("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bf=L("Twitter",[["path",{d:"M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",key:"pff0z6"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uf=L("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wf=L("Utensils",[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2",key:"cjf0a3"}],["path",{d:"M7 2v20",key:"1473qp"}],["path",{d:"M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7",key:"1ogz0v"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const At=L("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $f=L("Youtube",[["path",{d:"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",key:"1q2vi4"}],["path",{d:"m10 15 5-3-5-3z",key:"1jp15x"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xn=L("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),oi=[{label:"About Us",key:"about",href:"#about"},{label:"Careers",key:"careers",href:"#careers"},{label:"Pricing",key:"pricing",href:"#pricing"},{label:"Solutions",key:"solutions",mega:!0,sections:[{title:"Business Management",items:[{icon:Pf,label:"Dashboard & POS",desc:"Real-time sales & billing"},{icon:eo,label:"GST Invoicing",desc:"Auto GST compliant bills"},{icon:Ru,label:"Inventory",desc:"Stock tracking & alerts"},{icon:Au,label:"E-Invoice",desc:"IRN generation portal"},{icon:Eu,label:"Payments",desc:"UPI & card integration"},{icon:Ou,label:"OCR Scanner",desc:"Scan & digitize docs"}]},{title:"Industry Solutions",items:[{icon:Of,label:"Retail",desc:"Local stores & chains"},{icon:Af,label:"Supermarket",desc:"Perishable stock control"},{icon:Wf,label:"Restaurant",desc:"Table & KOT management"},{icon:Lf,label:"Pharmacy",desc:"Drug expiry & batch track"},{icon:_f,label:"Clothing & Apparel",desc:"Size & variant management"}]},{title:"Resources",items:[{icon:vf,label:"Blog & Guides",desc:"Tips & GST updates"},{icon:pa,label:"Help Center",desc:"24/7 expert support"},{icon:fn,label:"Success Stories",desc:"Real customer wins"}]}]},{label:"FAQ",key:"faq",href:"#faq",icon:pa},{label:"Mobile App",key:"mobile",href:"#mobile",icon:as,badge:"Free"}];function Hf({onLoginClick:e}){const[t,n]=b.useState(null),[r,a]=b.useState(!1),[s,o]=b.useState(null),[l,c]=b.useState(!1),[p,x]=b.useState(!1),[h,m]=b.useState(""),g=b.useRef(null),v=b.useRef(null),k=b.useRef(null);b.useEffect(()=>{const y=()=>c(window.scrollY>16);return window.addEventListener("scroll",y,{passive:!0}),()=>window.removeEventListener("scroll",y)},[]),b.useEffect(()=>{const y=()=>{window.innerWidth>960&&a(!1)};return window.addEventListener("resize",y),()=>window.removeEventListener("resize",y)},[]),b.useEffect(()=>{const y=P=>{g.current&&!g.current.contains(P.target)&&n(null)};return document.addEventListener("mousedown",y),()=>document.removeEventListener("mousedown",y)},[]),b.useEffect(()=>{p&&k.current&&k.current.focus()},[p]);const S=()=>{x(!1),m("")},f=b.useCallback(y=>{clearTimeout(v.current),n(y)},[]),d=b.useCallback(()=>{v.current=setTimeout(()=>n(null),130)},[]),u=b.useCallback(()=>clearTimeout(v.current),[]),w=oi.find(y=>y.key===t);return i.jsxs("header",{ref:g,className:`pn-navbar${l?" scrolled":""}${t?" dd-open":""}`,children:[i.jsxs("div",{className:"pn-nav-inner",children:[i.jsxs("a",{href:"#home",className:"pn-logo",onClick:()=>n(null),children:[i.jsx("span",{className:"pn-logo-icon",children:i.jsx(xn,{size:17,strokeWidth:2.5})}),i.jsxs("span",{className:"pn-logo-text",children:["Pra",i.jsx("span",{children:"Naga"})]})]}),i.jsx("nav",{className:"pn-links","aria-label":"Main navigation",children:oi.map(y=>i.jsx("div",{className:`pn-item${t===y.key?" active":""}`,onMouseEnter:()=>f(y.key),onMouseLeave:d,children:i.jsxs("a",{href:y.href||"#",className:"pn-link",onClick:y.mega?P=>P.preventDefault():void 0,children:[y.icon&&i.jsx(y.icon,{size:13,strokeWidth:2}),y.label,y.badge&&i.jsx("span",{className:"pn-badge",children:y.badge}),y.mega&&i.jsx(rs,{size:13,strokeWidth:2.5,style:{transition:"transform 0.2s",transform:t===y.key?"rotate(180deg)":"rotate(0)"}})]})},y.key))}),i.jsxs("div",{className:"pn-actions",children:[p?i.jsxs("div",{className:"pn-search-bar-open",children:[i.jsx(rr,{size:15,strokeWidth:2,color:"#9ca3af"}),i.jsx("input",{ref:k,type:"text",placeholder:"Search features, pricing...",value:h,onChange:y=>m(y.target.value),onKeyDown:y=>y.key==="Escape"&&S(),className:"pn-search-input"}),i.jsx("button",{className:"pn-search-close",onClick:S,"aria-label":"Close search",children:i.jsx(At,{size:14,strokeWidth:2.5})})]}):i.jsx("button",{className:"pn-search","aria-label":"Search",onClick:()=>x(!0),children:i.jsx(rr,{size:17,strokeWidth:2})}),i.jsx("button",{className:"pn-login",onClick:e,children:"Login"}),i.jsxs("a",{href:"#get-started",className:"pn-cta",children:["Get Started Free ",i.jsx(Je,{size:14,strokeWidth:2.5})]})]}),i.jsx("button",{className:"pn-burger",onClick:()=>a(!r),"aria-label":"Toggle menu",children:r?i.jsx(At,{size:22}):i.jsx(Ef,{size:22})})]}),(w==null?void 0:w.mega)&&i.jsx("div",{className:"pn-mega",onMouseEnter:u,onMouseLeave:d,children:i.jsx("div",{className:"pn-mega-inner",children:w.sections.map((y,P)=>i.jsxs("div",{className:"pn-mega-col",children:[i.jsx("h3",{className:"pn-mega-title",children:y.title}),i.jsx("ul",{className:"pn-mega-list",children:y.items.map((C,T)=>i.jsx("li",{children:i.jsxs("a",{href:"#",className:"pn-mega-item",onClick:N=>N.preventDefault(),children:[i.jsx("span",{className:"pn-mega-icon",children:i.jsx(C.icon,{size:17,strokeWidth:1.8})}),i.jsxs("span",{children:[i.jsx("span",{className:"pn-mega-label",children:C.label}),i.jsx("span",{className:"pn-mega-desc",children:C.desc})]})]})},T))})]},P))})}),r&&i.jsx("div",{className:"pn-mobile",children:i.jsxs("div",{className:"pn-mobile-inner",children:[oi.map(y=>i.jsx("div",{className:"pn-mob-item",children:y.mega?i.jsxs(i.Fragment,{children:[i.jsxs("button",{className:"pn-mob-link pn-mob-link-mega",onClick:()=>o(s===y.key?null:y.key),children:[y.label,i.jsx(rs,{size:15,style:{transform:s===y.key?"rotate(180deg)":"none",transition:"0.2s",marginLeft:"auto"}})]}),s===y.key&&i.jsx("div",{className:"pn-mob-sub",children:y.sections.map((P,C)=>i.jsxs("div",{children:[i.jsx("p",{className:"pn-mob-sub-title",children:P.title}),P.items.map((T,N)=>i.jsxs("a",{href:"#",className:"pn-mob-sub-link",onClick:M=>M.preventDefault(),children:[i.jsx(T.icon,{size:14})," ",T.label]},N))]},C))})]}):i.jsxs("a",{href:y.href,className:"pn-mob-link",onClick:()=>a(!1),children:[y.icon&&i.jsx(y.icon,{size:14}),y.label,y.badge&&i.jsx("span",{className:"pn-badge",children:y.badge})]})},y.key)),i.jsxs("div",{className:"pn-mob-actions",children:[i.jsx("button",{className:"pn-login full",onClick:()=>{a(!1),e()},children:"Login"}),i.jsx("a",{href:"#get-started",className:"btn-primary",style:{justifyContent:"center"},onClick:()=>a(!1),children:"Get Started Free"})]})]})}),i.jsx("style",{children:`
        /* ======= NAVBAR ======= */
        .pn-navbar {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 1000;
          height: var(--navbar-h);
          background: rgba(255,255,255,0.95);
          backdrop-filter: blur(18px) saturate(160%);
          border-bottom: 1px solid transparent;
          transition: all 0.22s ease;
        }
        .pn-navbar.scrolled {
          background: rgba(255,255,255,0.98);
          border-bottom-color: var(--gray-200);
          box-shadow: 0 2px 20px rgba(0,0,0,0.07);
        }

        /* inner: full width, 3 zones */
        .pn-nav-inner {
          width: 100%;
          max-width: 100%;
          padding: 0 clamp(20px, 4vw, 64px);
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0;
        }

        /* LOGO */
        .pn-logo {
          display: flex;
          align-items: center;
          gap: 9px;
          flex-shrink: 0;
          text-decoration: none;
          margin-right: clamp(20px, 3vw, 48px);
        }
        .pn-logo-icon {
          width: 34px; height: 34px;
          background: var(--blue-500);
          border-radius: 9px;
          display: flex; align-items: center; justify-content: center;
          color: white;
          box-shadow: 0 4px 12px rgba(26,86,219,0.28);
        }
        .pn-logo-text {
          font-family: 'Poppins', sans-serif;
          font-size: 1.3rem;
          font-weight: 800;
          color: var(--gray-900);
          letter-spacing: -0.01em;
        }
        .pn-logo-text span { color: var(--blue-500); }

        /* NAV LINKS – centered, take remaining space */
        .pn-links {
          display: flex;
          align-items: center;
          gap: 0;
          flex: 1;
          justify-content: center;
        }
        @media (max-width: 960px) { .pn-links { display: none; } }

        .pn-item { position: relative; }
        .pn-link {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 8px 14px;
          font-family: 'Poppins', sans-serif;
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--gray-700);
          border-radius: 6px;
          transition: color 0.18s, background 0.18s;
          text-decoration: none;
          white-space: nowrap;
          cursor: pointer;
        }
        .pn-link:hover,
        .pn-item.active .pn-link {
          color: var(--blue-500);
          background: var(--blue-50);
        }
        .pn-badge {
          background: var(--accent-green);
          color: white;
          font-size: 0.58rem;
          font-weight: 700;
          padding: 1px 6px;
          border-radius: 99px;
          margin-left: 2px;
          font-family: 'Poppins', sans-serif;
        }

        /* RIGHT ACTIONS */
        .pn-actions {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-shrink: 0;
          margin-left: clamp(16px, 2vw, 36px);
        }
        @media (max-width: 960px) { .pn-actions { display: none; } }

        .pn-search {
          width: 36px; height: 36px;
          display: flex; align-items: center; justify-content: center;
          color: var(--gray-500);
          border-radius: 6px;
          transition: all 0.18s;
          cursor: pointer;
          background: transparent; border: none;
        }
        .pn-search:hover { background: var(--gray-100); color: var(--blue-500); }

        .pn-search-bar-open {
          display: flex; align-items: center; gap: 8px;
          background: white;
          border: 1.5px solid var(--blue-400);
          border-radius: 8px;
          padding: 6px 12px;
          box-shadow: 0 0 0 3px rgba(26,86,219,0.1);
          min-width: 220px;
          transition: all 0.2s;
        }
        .pn-search-input {
          flex: 1; border: none; outline: none; background: transparent;
          font-family: 'Poppins', sans-serif;
          font-size: 0.82rem; color: var(--gray-700);
        }
        .pn-search-input::placeholder { color: var(--gray-400); }
        .pn-search-close {
          width: 22px; height: 22px;
          display: flex; align-items: center; justify-content: center;
          border: none; background: var(--gray-100); border-radius: 4px;
          cursor: pointer; color: var(--gray-500);
          transition: all 0.18s; flex-shrink: 0;
        }
        .pn-search-close:hover { background: var(--gray-200); color: var(--gray-700); }

        .pn-login {
          padding: 8px 16px;
          font-family: 'Poppins', sans-serif;
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--gray-700);
          background: transparent;
          border: 1px solid var(--gray-300);
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.18s;
          white-space: nowrap;
        }
        .pn-login:hover { border-color: var(--blue-400); color: var(--blue-500); background: var(--blue-50); }
        .pn-login.full { width: 100%; text-align: center; padding: 12px; }

        .pn-cta {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          background: var(--blue-500);
          color: white;
          padding: 9px 20px;
          border-radius: var(--radius-full);
          font-family: 'Poppins', sans-serif;
          font-size: 0.85rem;
          font-weight: 600;
          transition: all 0.2s;
          box-shadow: 0 4px 14px rgba(26,86,219,0.28);
          white-space: nowrap;
        }
        .pn-cta:hover { background: var(--blue-400); transform: translateY(-1px); }

        /* HAMBURGER */
        .pn-burger {
          display: none;
          width: 40px; height: 40px;
          align-items: center; justify-content: center;
          color: var(--gray-700);
          border-radius: 6px;
          border: 1px solid var(--gray-200);
          cursor: pointer;
          background: transparent;
        }
        .pn-burger:hover { background: var(--gray-100); }
        @media (max-width: 960px) { .pn-burger { display: flex; } }

        /* MEGA DROPDOWN */
        .pn-mega {
          position: absolute;
          top: calc(var(--navbar-h) - 1px);
          left: 0; right: 0;
          background: white;
          border-top: 1px solid var(--gray-200);
          border-bottom: 1px solid var(--gray-200);
          box-shadow: 0 20px 60px rgba(0,0,0,0.12);
          animation: slideDown 0.2s ease;
          z-index: 999;
        }
        .pn-mega-inner {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          padding: 28px clamp(20px, 4vw, 64px);
          gap: 0;
          max-width: 100%;
          margin: 0 auto;
        }
        .pn-mega-col {
          padding: 0 28px;
          border-right: 1px solid var(--gray-100);
        }
        .pn-mega-col:last-child { border-right: none; }
        .pn-mega-title {
          font-family: 'Poppins', sans-serif;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--gray-400);
          margin-bottom: 12px;
          padding-bottom: 8px;
          border-bottom: 1px solid var(--gray-100);
        }
        .pn-mega-list { display: flex; flex-direction: column; gap: 1px; }
        .pn-mega-item {
          display: flex; align-items: flex-start; gap: 10px;
          padding: 9px 10px;
          border-radius: 10px;
          transition: all 0.18s;
          text-decoration: none; color: inherit;
        }
        .pn-mega-item:hover { background: var(--blue-50); }
        .pn-mega-icon {
          width: 32px; height: 32px;
          background: var(--gray-100);
          border-radius: 6px;
          display: flex; align-items: center; justify-content: center;
          color: var(--blue-500); flex-shrink: 0;
        }
        .pn-mega-item:hover .pn-mega-icon { background: var(--blue-100); }
        .pn-mega-label {
          display: block;
          font-family: 'Poppins', sans-serif;
          font-size: 0.83rem;
          font-weight: 600;
          color: var(--gray-800);
        }
        .pn-mega-item:hover .pn-mega-label { color: var(--blue-500); }
        .pn-mega-desc {
          display: block;
          font-family: 'Poppins', sans-serif;
          font-size: 0.72rem;
          color: var(--gray-400);
          line-height: 1.4;
        }

        /* MOBILE MENU */
        .pn-mobile {
          position: absolute;
          top: var(--navbar-h);
          left: 0; right: 0;
          background: white;
          border-top: 1px solid var(--gray-200);
          box-shadow: 0 16px 40px rgba(0,0,0,0.12);
          animation: slideDown 0.2s ease;
          max-height: calc(100vh - var(--navbar-h));
          overflow-y: auto;
          display: none;
        }
        @media (max-width: 960px) { .pn-mobile { display: block; } }
        .pn-mobile-inner {
          padding: 12px 16px;
          display: flex; flex-direction: column; gap: 2px;
        }
        .pn-mob-item { display: flex; flex-direction: column; }
        .pn-mob-link {
          display: flex; align-items: center; gap: 8px;
          padding: 11px 14px;
          font-family: 'Poppins', sans-serif;
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--gray-700);
          border-radius: 8px;
          background: none;
          cursor: pointer;
          transition: all 0.18s;
          text-decoration: none;
          justify-content: flex-start;
          width: 100%;
          text-align: left;
        }
        .pn-mob-link:hover { background: var(--blue-50); color: var(--blue-500); }
        .pn-mob-sub { padding: 6px 6px 6px 14px; display: flex; flex-direction: column; gap: 12px; }
        .pn-mob-sub-title {
          font-family: 'Poppins', sans-serif;
          font-size: 0.68rem; font-weight: 700;
          letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--gray-400); padding: 4px 10px; margin-bottom: 2px;
        }
        .pn-mob-sub-link {
          display: flex; align-items: center; gap: 8px;
          padding: 8px 10px;
          font-family: 'Poppins', sans-serif;
          font-size: 0.83rem; font-weight: 500;
          color: var(--gray-600); border-radius: 6px;
          transition: all 0.18s; text-decoration: none;
        }
        .pn-mob-sub-link:hover { background: var(--blue-50); color: var(--blue-500); }
        .pn-mob-actions {
          display: flex; flex-direction: column; gap: 8px;
          padding: 12px 0 6px;
          border-top: 1px solid var(--gray-100);
          margin-top: 6px;
        }
        .pn-mob-actions .btn-primary {
          width: 100%;
          display: flex;
          border-radius: 8px;
          padding: 12px;
          font-family: 'Poppins', sans-serif;
        }
      `})]})}const Vf=[{value:"1 Cr+",label:"Businesses Onboarded"},{value:"4.8★",label:"App Store Rating"},{value:"₹499",label:"Starting / Year"},{value:"100%",label:"GST Compliant"}],Gf={Paid:"#10b981",Pending:"#f59e0b",Overdue:"#ef4444"};function qf(){const e=new Date,t=e.getHours(),n=e.getMinutes(),r=t*60+n,a=9*60,s=23*60,o=s-a;return r<a?0:r>s?1:(r-a)/o}function Yf(){const e=new Date().getHours();return e<9?0:e<12?.08+(e-9)*.04:e<15?.45+(e-12)*.1:e<18?.6+(e-15)*.05:e<22?.8+(e-18)*.05:.95}function zr(e){return"₹"+Math.round(e).toLocaleString("en-IN")}function Tn(e){const t=qf(),n=Yf(),r=Math.sin(Date.now()/18e4)*.03,a=Math.round(e.targetSales*t*(1+r)),s=Math.round(e.targetCost*t*(1+r*.8)),o=Math.round(e.targetPend*n),l=Math.max(0,a-s-Math.round(a*.05));return[{label:e.metric1Label,val:zr(a),color:"#1a56db",icon:"📈"},{label:e.metric2Label,val:zr(s),color:"#6b7280",icon:"📦"},{label:"Pending",val:zr(o),color:"#f59e0b",icon:"📋"},{label:"Net Profit",val:zr(l),color:"#10b981",icon:"⭐"}]}const Qf=[{key:"retail",label:"Retail",emoji:"🛍",name:"RETAIL",color:"#7c3aed",colorLight:"rgba(124,58,237,0.12)",colorShadow:"rgba(124,58,237,0.35)",tagline:`Every sale counted,
every rupee tracked.`,metric1Label:"Sales Today",metric2Label:"Expenses",targetSales:52e3,targetCost:8500,targetPend:14e3,invoices:[{id:"#INV-0041",name:"Sharma Traders",amount:"₹14,750",status:"Paid"},{id:"#INV-0040",name:"Patel & Sons",amount:"₹8,200",status:"Pending"},{id:"#INV-0039",name:"Mehta Enterprises",amount:"₹22,400",status:"Paid"},{id:"#INV-0038",name:"Gupta Electronics",amount:"₹5,600",status:"Overdue"}],statusIndicators:[{label:"Paid",count:2,color:"#10b981"},{label:"Pending",count:1,color:"#f59e0b"},{label:"Overdue",count:1,color:"#ef4444"}]},{key:"supermarket",label:"Supermarket",emoji:"🛒",name:"SUPERMARKET",color:"#0891b2",colorLight:"rgba(8,145,178,0.12)",colorShadow:"rgba(8,145,178,0.35)",tagline:`Fresh stock, fresh bills,
zero confusion.`,metric1Label:"Sales Today",metric2Label:"Purchase",targetSales:128e3,targetCost:78e3,targetPend:22e3,invoices:[{id:"#SM-0112",name:"Fresh Mart Hyderabad",amount:"₹18,400",status:"Paid"},{id:"#SM-0111",name:"Daily Essentials",amount:"₹24,200",status:"Paid"},{id:"#SM-0110",name:"Organic Valley",amount:"₹12,600",status:"Pending"},{id:"#SM-0109",name:"Kirana Wholesale",amount:"₹34,800",status:"Paid"}],statusIndicators:[{label:"Paid",count:3,color:"#10b981"},{label:"Pending",count:1,color:"#f59e0b"},{label:"Overdue",count:0,color:"#ef4444"}]},{key:"pharmacy",label:"Pharmacy",emoji:"💊",name:"PHARMACY",color:"#059669",colorLight:"rgba(5,150,105,0.12)",colorShadow:"rgba(5,150,105,0.35)",tagline:`Prescriptions managed,
profits maximised.`,metric1Label:"Sales Today",metric2Label:"Purchase",targetSales:68e3,targetCost:34e3,targetPend:9800,invoices:[{id:"#RX-0091",name:"Apollo Hospitals",amount:"₹28,500",status:"Paid"},{id:"#RX-0090",name:"City Clinic",amount:"₹6,400",status:"Pending"},{id:"#RX-0089",name:"Walk-in Customer",amount:"₹1,250",status:"Paid"},{id:"#RX-0088",name:"MedPlus Wholesale",amount:"₹14,800",status:"Paid"}],statusIndicators:[{label:"Paid",count:3,color:"#10b981"},{label:"Pending",count:1,color:"#f59e0b"},{label:"Overdue",count:0,color:"#ef4444"}]},{key:"restaurant",label:"Restaurant",emoji:"🍽",name:"RESTAURANT",color:"#dc2626",colorLight:"rgba(220,38,38,0.12)",colorShadow:"rgba(220,38,38,0.35)",tagline:`From table to profit —
all in one tap.`,metric1Label:"Orders Today",metric2Label:"Food Cost",targetSales:58e3,targetCost:16e3,targetPend:6200,invoices:[{id:"#TBL-0024",name:"Table 4 – Dine",amount:"₹1,840",status:"Paid"},{id:"#TBL-0023",name:"Zomato Order",amount:"₹2,650",status:"Paid"},{id:"#TBL-0022",name:"Swiggy Batch",amount:"₹5,300",status:"Pending"},{id:"#TBL-0021",name:"Corporate Lunch",amount:"₹12,000",status:"Paid"}],statusIndicators:[{label:"Paid",count:3,color:"#10b981"},{label:"Pending",count:1,color:"#f59e0b"},{label:"Overdue",count:0,color:"#ef4444"}]},{key:"clothing",label:"Clothing",emoji:"👕",name:"CLOTHING",color:"#d97706",colorLight:"rgba(217,119,6,0.12)",colorShadow:"rgba(217,119,6,0.35)",tagline:`Style your sales,
track every SKU.`,metric1Label:"Sales Today",metric2Label:"Purchase",targetSales:44e3,targetCost:19e3,targetPend:5400,invoices:[{id:"#CLT-0088",name:"Trendy Casuals",amount:"₹12,400",status:"Paid"},{id:"#CLT-0087",name:"Ethnic Collection",amount:"₹18,200",status:"Paid"},{id:"#CLT-0086",name:"Bulk Kurti Order",amount:"₹4,600",status:"Pending"},{id:"#CLT-0085",name:"School Uniforms",amount:"₹8,800",status:"Paid"}],statusIndicators:[{label:"Paid",count:3,color:"#10b981"},{label:"Pending",count:1,color:"#f59e0b"},{label:"Overdue",count:0,color:"#ef4444"}]}],Fe=Qf.map(e=>({...e,metrics:Tn(e),invoices:e.invoices})),Kf=[{text:"GST Ready"},{text:"Multi Store Support"},{text:"Inventory Tracking"}];function Xf(e,t=1e3){const[n,r]=b.useState(e),a=b.useRef(e),s=b.useRef(null);return b.useEffect(()=>{const o=a.current;if(a.current=e,o===e)return;const l=v=>{const k=v.match(/^([₹]?)([0-9,]+)([^0-9,]*)$/);return k?{prefix:k[1],num:parseInt(k[2].replace(/,/g,""),10),suffix:k[3]}:null},c=l(o),p=l(e);if(!c||!p){r(e);return}const x=performance.now(),h=c.num,m=p.num,g=v=>{const k=Math.min((v-x)/t,1),S=1-Math.pow(1-k,3),f=Math.round(h+(m-h)*S);r(c.prefix+f.toLocaleString("en-IN")+p.suffix),k<1&&(s.current=requestAnimationFrame(g))};return s.current=requestAnimationFrame(g),()=>cancelAnimationFrame(s.current)},[e,t]),n}function Zf({label:e,val:t,color:n,icon:r}){const a=Xf(t);return i.jsxs("div",{className:"dash-metric",children:[i.jsxs("div",{className:"dm-top-row",children:[i.jsx("span",{className:"dm-icon",children:r}),i.jsx("span",{className:"dm-val",style:{color:n},children:a})]}),i.jsx("span",{className:"dm-label",children:e})]})}function Jf(){const[e,t]=b.useState(0),[n,r]=b.useState("in"),[a,s]=b.useState(Fe[0].invoices),[o,l]=b.useState(Tn(Fe[0])),c=b.useRef(null),p=b.useCallback((g,v=!1)=>{g===e&&!v||(r("out"),setTimeout(()=>{t(g),s(Fe[g].invoices),l(Tn(Fe[g])),r("in")},380))},[e]),x=b.useCallback(()=>{clearInterval(c.current),c.current=setInterval(()=>{t(g=>{const v=(g+1)%Fe.length;return r("out"),setTimeout(()=>{s(Fe[v].invoices),l(Tn(Fe[v])),r("in")},380),v})},3200)},[]);b.useEffect(()=>(x(),()=>clearInterval(c.current)),[x]);const h=g=>{clearInterval(c.current),p(g),setTimeout(x,8e3)};b.useEffect(()=>{const g=setInterval(()=>{t(v=>(l(Tn(Fe[v])),v))},8e3);return()=>clearInterval(g)},[]),b.useEffect(()=>{const g=setInterval(()=>{s(v=>{const k=Math.floor(Math.random()*v.length),S=[...v],d=["Paid","Pending","Overdue"].filter(w=>w!==S[k].status),u=Math.random()<.65?"Paid":d[Math.floor(Math.random()*d.length)];return S[k]={...S[k],status:u},S})},9e3);return()=>clearInterval(g)},[]);const m=Fe[e];return i.jsxs("section",{className:"hero",id:"home",children:[i.jsxs("div",{className:"hero-bg","aria-hidden":"true",children:[i.jsx("div",{className:"hblob hblob1"}),i.jsx("div",{className:"hblob hblob2"}),i.jsx("div",{className:"hero-grid"})]}),i.jsxs("div",{className:"container hero-inner",children:[i.jsxs("div",{className:"hero-left",children:[i.jsxs("div",{className:"hero-tag",children:[i.jsx("span",{className:"hero-dot"}),"Smart Billing & Inventory Platform"]}),i.jsxs("h1",{className:"hero-h1",children:["Grow Your ",i.jsx("span",{className:"hblue",children:"Business"})," ","With Modern"," ",i.jsx("span",{className:"hunderline",children:"Billing Software"})]}),i.jsx("p",{className:"hero-desc",children:"PraNaga helps stores, restaurants, and startups manage billing, inventory, GST invoices, customer records, analytics, and payments in one powerful dashboard."}),i.jsxs("div",{className:"hero-ctas",children:[i.jsxs("a",{href:"#get-started",className:"btn-primary hero-main-btn",children:["Start Free Trial ",i.jsx(Je,{size:17,strokeWidth:2.5})]}),i.jsxs("button",{className:"hero-watch-demo",children:[i.jsx("span",{className:"play-wrap",children:i.jsx(Mf,{size:13,fill:"currentColor"})}),"Watch Demo"]})]}),i.jsx("div",{className:"trust-badges-grid",children:Kf.map((g,v)=>i.jsxs("div",{className:"trust-badge-pill",children:[i.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"#10b981",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("path",{d:"M22 11.08V12a10 10 0 1 1-5.93-9.14"}),i.jsx("polyline",{points:"22 4 12 14.01 9 11.01"})]}),i.jsx("span",{children:g.text})]},v))}),i.jsx("div",{className:"hero-stats-row",children:Vf.map((g,v)=>i.jsxs("div",{className:"hero-stat-item",children:[i.jsx("span",{className:"hstat-val",children:g.value}),i.jsx("span",{className:"hstat-label",children:g.label})]},v))})]}),i.jsxs("div",{className:"hero-right",children:[i.jsx("div",{className:"category-pills",children:Fe.map((g,v)=>i.jsxs("button",{className:`cat-pill ${v===e?"cat-pill-active":""}`,style:v===e?{background:g.color,borderColor:g.color,boxShadow:`0 4px 18px ${g.colorShadow}`}:{},onClick:()=>h(v),children:[i.jsx("span",{className:"cat-pill-emoji",children:g.emoji}),i.jsx("span",{children:g.label})]},g.key))}),i.jsxs("div",{className:`dash-card dash-fade-${n}`,children:[i.jsxs("div",{className:"dash-hdr",children:[i.jsxs("div",{className:"dash-dots",children:[i.jsx("span",{style:{background:"#ef4444"}}),i.jsx("span",{style:{background:"#f59e0b"}}),i.jsx("span",{style:{background:"#10b981"}})]}),i.jsxs("span",{className:"dash-name",children:["PraNaga – ",m.name]}),i.jsx("button",{className:"dash-new",style:{background:m.color},children:"+ New Invoice"})]}),i.jsx("div",{className:"overview-header",children:i.jsxs("div",{className:"overview-title-row",children:[i.jsx("span",{className:"overview-title",children:"TODAY'S OVERVIEW"}),i.jsxs("div",{className:"live-badge",children:[i.jsx("span",{className:"live-dot"}),i.jsx("span",{className:"live-text",children:"Live"})]})]})}),i.jsx("div",{className:"dash-metrics-row",children:o.map((g,v)=>i.jsx(Zf,{...g},v))}),i.jsx("p",{className:"dash-lbl",children:"🧾 Recent Invoices"}),i.jsx("div",{className:"dash-invoices",children:a.map((g,v)=>i.jsxs("div",{className:`dash-row dash-row-${v}`,children:[i.jsx("span",{className:"inv-id",style:{color:m.color},children:g.id}),i.jsx("span",{className:"inv-name",children:g.name}),i.jsx("span",{className:"inv-amt",children:g.amount}),i.jsx("span",{className:"inv-status",style:{color:Gf[g.status]},children:g.status})]},v))}),i.jsx("div",{className:"status-indicators-row",children:m.statusIndicators.map((g,v)=>i.jsxs("div",{className:"status-indicator-item",children:[i.jsx("div",{className:"si-dot",style:{background:g.color}}),i.jsx("span",{className:"si-label",style:{color:g.color},children:g.label}),i.jsx("span",{className:"si-count",children:g.count})]},v))}),i.jsxs("div",{className:"dash-activity",children:[i.jsxs("div",{className:"activity-left",children:[i.jsx("span",{className:"activity-dot"}),i.jsx("span",{className:"activity-text",children:"Syncing transactions…"})]}),i.jsxs("div",{className:"gst-badge",children:["GST Auto-Calculated ",i.jsx("span",{className:"gst-check",children:"✓"})]})]})]})]})]}),i.jsx("style",{children:`
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding: calc(var(--navbar-h) + 40px) 0 60px;
          position: relative;
          overflow: hidden;
          background: linear-gradient(135deg, #f8faff 0%, #eef4ff 55%, #f0f9ff 100%);
          width: 100%;
        }
        .hero-bg { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
        .hblob {
          position: absolute; border-radius: 50%;
          filter: blur(80px); opacity: 0.45;
        }
        .hblob1 {
          width: clamp(280px, 40vw, 560px); height: clamp(280px, 40vw, 560px);
          background: radial-gradient(circle, #bfdbfe, transparent);
          top: -80px; right: -80px;
          animation: float 8s ease-in-out infinite;
        }
        .hblob2 {
          width: clamp(200px, 28vw, 380px); height: clamp(200px, 28vw, 380px);
          background: radial-gradient(circle, #dbeafe, transparent);
          bottom: 0; left: 0;
          animation: float 10s ease-in-out infinite reverse;
        }
        .hero-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(26,86,219,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(26,86,219,0.04) 1px, transparent 1px);
          background-size: 44px 44px;
        }

        .hero-inner {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(24px, 4vw, 60px);
          align-items: center;
          position: relative;
          z-index: 1;
          width: 100%;
        }
        @media (max-width: 900px) {
          .hero-inner { grid-template-columns: 1fr; gap: 40px; }
          .hero-left  { order: 1; }
          .hero-right { order: 2; }
        }

        .hero-left { display: flex; flex-direction: column; gap: 0; }

        .hero-tag {
          display: inline-flex; align-items: center; gap: 8px;
          background: white; border: 1px solid var(--blue-200);
          color: var(--blue-600);
          font-family: 'Poppins', sans-serif;
          font-size: 0.75rem; font-weight: 600; letter-spacing: 0.05em;
          padding: 6px 16px; border-radius: var(--radius-full);
          margin-bottom: 20px;
          box-shadow: 0 2px 8px rgba(26,86,219,0.1);
          animation: fadeInUp 0.5s ease;
          width: fit-content;
        }
        .hero-dot {
          width: 7px; height: 7px;
          background: var(--accent-green);
          border-radius: 50%;
          animation: pulse-glow 2s infinite;
        }

        .hero-h1 {
          font-family: 'Poppins', sans-serif;
          font-size: clamp(1.7rem, 3.5vw, 3.1rem);
          font-weight: 800; line-height: 1.15;
          color: var(--gray-900);
          margin-bottom: 18px;
          animation: fadeInUp 0.6s 0.1s ease both;
        }
        .hblue { color: var(--blue-500); }
        .hunderline { position: relative; color: var(--gray-900); }
        .hunderline::after {
          content: ''; position: absolute; bottom: 3px; left: 0; right: 0;
          height: 3px; background: var(--blue-300); border-radius: 2px;
        }

        .hero-desc {
          font-family: 'Poppins', sans-serif;
          font-size: clamp(0.82rem, 1.3vw, 1rem);
          color: var(--gray-500); line-height: 1.75;
          margin-bottom: 28px; max-width: 100%;
          animation: fadeInUp 0.6s 0.2s ease both;
        }

        .hero-ctas {
          display: flex; align-items: center; gap: 14px; flex-wrap: wrap;
          margin-bottom: 24px;
          animation: fadeInUp 0.6s 0.3s ease both;
        }
        .hero-main-btn {
          display: inline-flex; align-items: center; gap: 8px;
          background: var(--blue-500); color: white;
          font-family: 'Poppins', sans-serif; font-size: 0.93rem; font-weight: 700;
          padding: 13px 26px; border-radius: 99px;
          border: none; cursor: pointer; text-decoration: none;
          transition: all 0.2s;
          box-shadow: 0 4px 20px rgba(26,86,219,0.35);
        }
        .hero-main-btn:hover { background: #1e40af; transform: translateY(-1px); box-shadow: 0 6px 24px rgba(26,86,219,0.45); }

        .hero-watch-demo {
          display: inline-flex; align-items: center; gap: 10px;
          font-family: 'Poppins', sans-serif; font-size: 0.88rem; font-weight: 600;
          color: var(--gray-700);
          background: white;
          border: 1.5px solid var(--gray-200);
          border-radius: 99px;
          padding: 11px 22px;
          cursor: pointer;
          transition: all 0.22s;
          box-shadow: 0 2px 8px rgba(0,0,0,0.06);
        }
        .hero-watch-demo:hover {
          border-color: var(--blue-500);
          color: var(--blue-600);
          box-shadow: 0 0 0 2px rgba(26,86,219,0.15);
        }
        .hero-watch-demo:hover .play-wrap { background: var(--blue-500); color: white; }
        .play-wrap {
          width: 30px; height: 30px;
          background: var(--gray-100); border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          color: var(--blue-500);
          transition: all 0.22s;
          flex-shrink: 0;
        }

        .trust-badges-grid {
          display: flex; flex-wrap: wrap; gap: 8px;
          margin-bottom: 28px;
          animation: fadeInUp 0.6s 0.4s ease both;
        }
        .trust-badge-pill {
          display: inline-flex; align-items: center; gap: 6px;
          background: white;
          border: 1px solid #d1fae5;
          border-radius: 99px;
          padding: 6px 14px;
          font-family: 'Poppins', sans-serif;
          font-size: 0.73rem; font-weight: 500; color: var(--gray-700);
          box-shadow: 0 1px 4px rgba(16,185,129,0.08);
        }

        .hero-stats-row {
          display: flex; align-items: flex-start;
          gap: clamp(16px, 3vw, 40px); flex-wrap: wrap;
          animation: fadeInUp 0.6s 0.5s ease both;
          padding-top: 4px;
        }
        .hero-stat-item { display: flex; flex-direction: column; gap: 2px; }
        .hstat-val {
          font-family: 'Poppins', sans-serif;
          font-size: clamp(1.2rem, 2vw, 1.6rem);
          font-weight: 800; color: var(--blue-500); line-height: 1;
        }
        .hstat-label {
          font-family: 'Poppins', sans-serif;
          font-size: 0.73rem; font-weight: 400; color: var(--gray-500);
        }

        .hero-right {
          position: relative;
          animation: fadeInUp 0.7s 0.3s ease both;
          display: flex; flex-direction: column; gap: 10px;
        }

        .category-pills {
          display: flex; align-items: center; gap: 6px;
          flex-wrap: nowrap; overflow-x: auto;
          padding: 4px 0;
          scrollbar-width: none;
        }
        .category-pills::-webkit-scrollbar { display: none; }
        .cat-pill {
          display: inline-flex; align-items: center; gap: 6px;
          font-family: 'Poppins', sans-serif;
          font-size: 0.78rem; font-weight: 600;
          padding: 8px 16px;
          border-radius: 99px;
          border: 1.5px solid var(--gray-200);
          background: white; color: var(--gray-600);
          cursor: pointer; white-space: nowrap;
          transition: all 0.22s cubic-bezier(0.34,1.56,0.64,1);
          box-shadow: 0 2px 6px rgba(0,0,0,0.05);
        }
        .cat-pill:hover {
          border-color: var(--blue-300);
          color: var(--blue-600);
          transform: translateY(-1px);
          box-shadow: 0 4px 14px rgba(26,86,219,0.15);
        }
        .cat-pill-active {
          color: white !important;
          transform: translateY(-1px);
        }
        .cat-pill-emoji { font-size: 1rem; }

        .dash-fade-in  { opacity: 1; transform: translateY(0);    transition: opacity 0.38s ease, transform 0.38s ease; }
        .dash-fade-out { opacity: 0; transform: translateY(-8px); transition: opacity 0.38s ease, transform 0.38s ease; }

        .dash-card {
          background: white;
          border-radius: 20px;
          box-shadow: 0 20px 70px rgba(0,0,0,0.13), 0 4px 20px rgba(26,86,219,0.08);
          border: 1px solid var(--gray-200);
          animation: float 7s ease-in-out infinite;
          overflow: hidden;
        }

        .dash-hdr {
          display: flex; align-items: center; gap: 10px;
          padding: 14px 18px;
          background: var(--gray-50);
          border-bottom: 1px solid var(--gray-100);
        }
        .dash-dots { display: flex; gap: 5px; flex-shrink: 0; }
        .dash-dots span { width: 10px; height: 10px; border-radius: 50%; display: block; }
        .dash-name {
          font-family: 'Poppins', sans-serif;
          font-size: 0.8rem; font-weight: 600; color: var(--gray-600);
          flex: 1; text-align: center;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }
        .dash-new {
          font-family: 'Poppins', sans-serif;
          font-size: 0.72rem; font-weight: 700;
          background: var(--blue-500); color: white;
          padding: 5px 12px; border-radius: 99px;
          border: none; cursor: pointer; white-space: nowrap; flex-shrink: 0;
        }

        .overview-header { padding: 14px 18px 8px; }
        .overview-title-row { display: flex; align-items: center; gap: 10px; }
        .overview-title {
          font-family: 'Poppins', sans-serif;
          font-size: 0.78rem; font-weight: 700; color: var(--gray-700);
          letter-spacing: 0.06em;
        }
        .live-badge {
          display: inline-flex; align-items: center; gap: 5px;
          background: #ecfdf5;
          border: 1px solid #a7f3d0;
          border-radius: 99px;
          padding: 3px 10px;
        }
        .live-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #10b981;
          animation: pulse-live 1.4s infinite;
          flex-shrink: 0;
        }
        .live-text {
          font-family: 'Poppins', sans-serif;
          font-size: 0.65rem; font-weight: 700; color: #10b981;
        }
        @keyframes pulse-live {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.4; transform: scale(0.7); }
        }

        .dash-metrics-row {
          display: grid; grid-template-columns: repeat(4,1fr);
          gap: 8px; padding: 0 18px 14px;
        }
        @media (max-width: 480px) { .dash-metrics-row { grid-template-columns: repeat(2,1fr); } }
        .dash-metric {
          background: var(--gray-50);
          border: 1px solid var(--gray-100);
          border-radius: 10px;
          padding: 10px 10px 8px;
          display: flex; flex-direction: column; gap: 3px;
          align-items: flex-start;
        }
        .dm-top-row {
          display: flex; align-items: center; gap: 6px;
          white-space: nowrap;
        }
        .dm-icon { font-size: 0.9rem; flex-shrink: 0; }
        .dm-val {
          font-family: 'Poppins', sans-serif;
          font-size: 0.88rem; font-weight: 800;
          transition: color 0.3s; line-height: 1.1;
          white-space: nowrap;
        }
        .dm-label {
          font-family: 'Poppins', sans-serif;
          font-size: 0.6rem; color: var(--gray-400); font-weight: 500;
        }

        .dash-lbl {
          font-family: 'Poppins', sans-serif;
          font-size: 0.78rem; font-weight: 700; color: var(--gray-700);
          padding: 4px 18px 8px;
        }

        .dash-invoices {
          padding: 0 18px 10px;
          display: flex; flex-direction: column; gap: 5px;
        }
        .dash-row {
          display: grid; grid-template-columns: auto 1fr auto auto;
          gap: 10px; align-items: center;
          padding: 7px 10px; border-radius: 6px; background: var(--gray-50);
          font-family: 'Poppins', sans-serif; font-size: 0.75rem;
          animation: slideRowIn 0.4s ease both;
        }
        .dash-row-0 { animation-delay: 0ms; }
        .dash-row-1 { animation-delay: 60ms; }
        .dash-row-2 { animation-delay: 120ms; }
        .dash-row-3 { animation-delay: 180ms; }
        @keyframes slideRowIn {
          from { opacity: 0; transform: translateX(-8px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        .inv-id   { color: var(--blue-500); font-weight: 700; }
        .inv-name { color: var(--gray-700); font-weight: 400; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .inv-amt  { font-weight: 700; color: var(--gray-800); text-align: right; }
        .inv-status { font-weight: 700; font-size: 0.7rem; transition: color 0.4s; }

        .status-indicators-row {
          display: flex; align-items: center; gap: 16px;
          padding: 8px 18px 10px;
          border-top: 1px solid var(--gray-100);
        }
        .status-indicator-item { display: flex; align-items: center; gap: 5px; }
        .si-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
        .si-label {
          font-family: 'Poppins', sans-serif;
          font-size: 0.68rem; font-weight: 600;
        }
        .si-count {
          font-family: 'Poppins', sans-serif;
          font-size: 0.68rem; font-weight: 700;
          color: var(--gray-500);
          background: var(--gray-100);
          border-radius: 99px;
          padding: 1px 6px;
        }

        .dash-activity {
          display: flex; align-items: center; justify-content: space-between;
          padding: 8px 18px 12px;
          border-top: 1px solid var(--gray-100);
        }
        .activity-left { display: flex; align-items: center; gap: 7px; }
        .activity-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: var(--accent-green);
          animation: pulse-live 1.4s infinite;
          flex-shrink: 0;
        }
        .activity-text {
          font-family: 'Poppins', sans-serif;
          font-size: 0.67rem; color: var(--gray-400); font-weight: 500;
        }
        .gst-badge {
          font-family: 'Poppins', sans-serif;
          font-size: 0.67rem; font-weight: 700;
          color: #10b981;
          display: flex; align-items: center; gap: 3px;
        }
        .gst-check { font-size: 0.75rem; font-weight: 900; }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-8px); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(16,185,129,0.4); }
          50%       { box-shadow: 0 0 0 5px rgba(16,185,129,0); }
        }
      `})]})}const em=[{icon:eo,color:"#1a56db",bg:"#eff6ff",title:"GST Invoicing in 20 Seconds",desc:"Auto-fill GSTIN details, calculate tax slabs, generate IRN instantly. Fully compliant with CBIC portal.",badge:"Most Used",tagline:"India's fastest GST billing engine",points:[{icon:"⚡",title:"Auto GSTIN Lookup",detail:"Type any GSTIN and party details auto-fill from the GST portal in under 2 seconds — no manual entry, zero errors."},{icon:"🧾",title:"IRN & QR Code Generation",detail:"e-Invoice IRN generated directly via NIC API. QR code embedded automatically — fully compliant with CBIC norms."},{icon:"📊",title:"Smart Tax Slab Engine",detail:"Automatically applies the correct GST rate (0%, 5%, 12%, 18%, 28%) based on HSN/SAC code. Handles IGST, CGST, SGST splits."}]},{icon:Ru,color:"#7c3aed",bg:"#f5f3ff",title:"Smart Inventory Management",desc:"Real-time stock tracking with low-stock alerts, batch tracking, expiry management, and multi-location support.",tagline:"Never run out. Never overstock.",points:[{icon:"📦",title:"Real-Time Stock Ledger",detail:"Every sale, purchase, and return instantly updates your stock. View movement history per item with date-wise drill-down."},{icon:"🔔",title:"Intelligent Low-Stock Alerts",detail:"Set reorder levels per item. Get WhatsApp and push notifications before you run out — never lose a sale."},{icon:"🏭",title:"Multi-Location & Batch Tracking",detail:"Manage inventory across multiple warehouses or branches. Track batches, expiry dates, and MRP separately per lot."}]},{icon:yf,color:"#0891b2",bg:"#ecfeff",title:"Live Business Analytics",desc:"Visual dashboards for revenue trends, customer insights, top products, and custom date-range reports.",tagline:"Your business. In real time.",points:[{icon:"📈",title:"Revenue & Profit Dashboard",detail:"Hourly, daily, weekly, and monthly revenue charts. Compare periods side-by-side and identify peak selling hours."},{icon:"🏆",title:"Top Products & Customers",detail:"Instantly see which products drive the most revenue and which customers are your biggest buyers — ranked and sorted."},{icon:"📅",title:"Custom Date-Range Reports",detail:"Generate GST reports, P&L statements, party ledgers, and stock summaries for any date range in one click."}]},{icon:Eu,color:"#059669",bg:"#ecfdf5",title:"Seamless Payment Collection",desc:"Accept UPI, cards, net banking. Auto-reconcile payments with invoices. WhatsApp payment reminders.",badge:"New",tagline:"Get paid faster. Every time.",points:[{icon:"💳",title:"UPI, Cards & Net Banking",detail:"Generate payment links for any invoice. Customers pay via UPI, Debit/Credit Card, or Net Banking — all in one QR."},{icon:"🔄",title:"Auto Payment Reconciliation",detail:"Payments automatically match to invoices. Outstanding ledger updates in real-time — zero manual tracking needed."},{icon:"💬",title:"WhatsApp Payment Reminders",detail:"Send branded payment reminders and invoice PDFs directly to customers on WhatsApp — boost collection rates by 40%."}]},{icon:Ou,color:"#d97706",bg:"#fffbeb",title:"OCR Document Scanner",desc:"Scan purchase bills and POs — AI auto-extracts vendor name, items, amounts. Zero manual entry.",badge:"AI Powered",tagline:"Turn any paper into data.",points:[{icon:"🤖",title:"AI-Powered Data Extraction",detail:"Point your camera at any purchase bill. Our AI extracts vendor name, item list, quantities, rates, and tax — instantly."},{icon:"📄",title:"PDF & Image Support",detail:"Upload scanned PDFs, photos, or WhatsApp forwarded bills. PraNaga reads them all with 98%+ accuracy."},{icon:"✅",title:"One-Click Purchase Entry",detail:"Review extracted data, edit if needed, and confirm. A complete purchase entry is created — no typing, no delays."}]},{icon:Uf,color:"#dc2626",bg:"#fef2f2",title:"Customer & Vendor CRM",desc:"Maintain complete party ledgers, credit limits, outstanding tracking, and communication history.",tagline:"Every relationship, organized.",points:[{icon:"📒",title:"Complete Party Ledgers",detail:"Full transaction history per customer and vendor — every invoice, payment, return, and credit note in one place."},{icon:"💰",title:"Credit Limit Management",detail:"Set credit limits per party. Auto-alerts when a customer exceeds their limit. Prevent over-exposure with smart controls."},{icon:"📞",title:"Communication History",detail:"Log calls, notes, and follow-ups per contact. Know exactly when you last spoke to a customer and what was discussed."}]},{icon:Lu,color:"#7c3aed",bg:"#f5f3ff",title:"E-Way Bill & E-Invoice",desc:"Generate e-way bills and e-invoices directly from PraNaga. API-integrated with GST portal.",tagline:"Compliance, automated.",points:[{icon:"🚛",title:"One-Click E-Way Bill",detail:"Generate and cancel e-way bills for any invoice directly from PraNaga — API connected to NIC portal, no separate login."},{icon:"🔗",title:"Live GST Portal Sync",detail:"GSTR-1, GSTR-3B data auto-populated. Reconcile with GST portal in minutes, not hours. Reduce CA fees significantly."},{icon:"📋",title:"Bulk E-Invoice Generation",detail:"Generate IRN for hundreds of invoices in one batch. Perfect for distributors and manufacturers with high invoice volumes."}]},{icon:Mu,color:"#0891b2",bg:"#ecfeff",title:"Enterprise-Grade Security",desc:"AES-256 encryption, role-based access, two-factor authentication, and daily encrypted backups.",tagline:"Your data is a fortress.",points:[{icon:"🔐",title:"AES-256 Encryption",detail:"All data encrypted at rest and in transit using AES-256 — the same standard used by banks and government portals."},{icon:"👥",title:"Role-Based Access Control",detail:"Create staff accounts with custom permissions. Cashier, accountant, manager — each sees only what they need to see."},{icon:"☁️",title:"Daily Encrypted Backups",detail:"Automatic daily backups to multiple geo-redundant servers. Restore any day's data in seconds — never lose a transaction."}]},{icon:xn,color:"#1a56db",bg:"#eff6ff",title:"Works Offline Too",desc:"Billing never stops even without internet. Auto-sync when back online. Desktop & mobile support.",tagline:"Internet or not — you're always open.",points:[{icon:"📶",title:"Full Offline Billing",detail:"Create invoices, accept payments, and manage inventory even without internet. No interruptions, ever."},{icon:"🔄",title:"Smart Auto-Sync",detail:"The moment internet returns, all offline transactions sync instantly to the cloud — with conflict resolution built-in."},{icon:"📱",title:"Android, iOS & Desktop",detail:"Native apps for Android and iOS, plus a full-featured desktop app for Windows and Mac. One account, all devices."}]}];function tm(){const[e,t]=b.useState(null),n=a=>t(a),r=()=>t(null);return i.jsxs("section",{className:"feat-section",id:"features",children:[i.jsxs("div",{className:"container",children:[i.jsxs("div",{className:"feat-hdr",children:[i.jsxs("div",{className:"section-tag",style:{background:"#1a56db",color:"white",border:"none"},children:[i.jsx(fn,{size:12,fill:"currentColor"}),"Features"]}),i.jsxs("h2",{className:"section-title",children:["One Platform. ",i.jsx("span",{children:"All Features."})]}),i.jsx("p",{className:"section-sub",style:{margin:"0 auto"},children:"From billing to analytics, PraNaga covers every business operation so you never need another tool."})]}),i.jsx("div",{className:"feat-grid",children:em.map((a,s)=>i.jsxs("div",{className:"feat-card",onClick:()=>n(a),children:[a.badge&&i.jsx("span",{className:"feat-badge",children:a.badge}),i.jsx("div",{className:"feat-icon",style:{background:a.bg,color:a.color},children:i.jsx(a.icon,{size:22,strokeWidth:1.8})}),i.jsx("h3",{className:"feat-title",children:a.title}),i.jsx("p",{className:"feat-desc",children:a.desc}),i.jsx("span",{className:"feat-arrow",children:"Learn more →"})]},s))})]}),e&&i.jsx("div",{className:"feat-overlay",onClick:a=>a.target===a.currentTarget&&r(),children:i.jsxs("div",{className:"feat-modal",children:[i.jsx("div",{className:"feat-modal-blur",style:{background:e.color}}),i.jsx("button",{className:"feat-modal-close",onClick:r,"aria-label":"Close",children:i.jsx(At,{size:18})}),i.jsxs("div",{className:"feat-modal-header",children:[i.jsx("div",{className:"feat-modal-icon",style:{background:e.bg,color:e.color},children:i.jsx(e.icon,{size:28,strokeWidth:1.8})}),i.jsxs("div",{children:[e.badge&&i.jsx("span",{className:"feat-modal-badge",style:{background:e.color},children:e.badge}),i.jsx("h2",{className:"feat-modal-title",children:e.title}),i.jsx("p",{className:"feat-modal-tagline",style:{color:e.color},children:e.tagline})]})]}),i.jsx("p",{className:"feat-modal-desc",children:e.desc}),i.jsx("div",{className:"feat-modal-points",children:e.points.map((a,s)=>i.jsxs("div",{className:"feat-modal-point",children:[i.jsx("div",{className:"feat-modal-point-icon",children:a.icon}),i.jsxs("div",{className:"feat-modal-point-body",children:[i.jsx("h4",{className:"feat-modal-point-title",children:a.title}),i.jsx("p",{className:"feat-modal-point-detail",children:a.detail})]})]},s))}),i.jsxs("div",{className:"feat-modal-cta",children:[i.jsxs("button",{className:"feat-modal-btn",style:{background:e.color},onClick:r,children:["Start Free Trial ",i.jsx(Je,{size:15})]}),i.jsx("button",{className:"feat-modal-back",onClick:r,children:"← Back"})]})]})}),i.jsx("style",{children:`
        .feat-section {
          padding: 56px 0 60px;
          background: white;
        }
        .feat-hdr {
          text-align: center;
          margin-bottom: 40px;
        }
        .feat-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: clamp(12px, 1.5vw, 22px);
        }
        @media (max-width: 1100px) { .feat-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 600px)  { .feat-grid { grid-template-columns: 1fr; } }

        .feat-card {
          border-radius: 16px;
          border: 1px solid var(--gray-200);
          background: white;
          padding: clamp(18px, 2.5vw, 28px);
          display: flex; flex-direction: column; gap: 10px;
          position: relative; overflow: hidden;
          transition: all 0.25s ease;
          cursor: pointer;
        }
        .feat-card:hover {
          border-color: var(--blue-200);
          box-shadow: 0 10px 36px rgba(26,86,219,0.1);
          transform: translateY(-3px);
        }
        .feat-badge {
          position: absolute; top: 14px; right: 14px;
          background: var(--blue-500); color: white;
          font-family: 'Poppins', sans-serif;
          font-size: 0.62rem; font-weight: 700; letter-spacing: 0.05em;
          padding: 3px 9px; border-radius: 99px;
        }
        .feat-icon {
          width: 50px; height: 50px;
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          transition: transform 0.22s ease;
        }
        .feat-card:hover .feat-icon { transform: scale(1.08) rotate(-2deg); }
        .feat-title {
          font-family: 'Poppins', sans-serif;
          font-size: clamp(0.92rem, 1.3vw, 1.03rem);
          font-weight: 700; color: var(--gray-900); line-height: 1.3;
        }
        .feat-desc {
          font-family: 'Poppins', sans-serif;
          font-size: 0.83rem; color: var(--gray-500); line-height: 1.65;
          flex: 1;
        }
        .feat-arrow {
          font-family: 'Poppins', sans-serif;
          font-size: 0.78rem; font-weight: 700;
          color: var(--blue-500);
          opacity: 0; transform: translateX(-6px);
          transition: all 0.22s ease;
          display: block;
        }
        .feat-card:hover .feat-arrow { opacity: 1; transform: translateX(0); }

        /* ── MODAL ── */
        .feat-overlay {
          position: fixed;
          inset: 0;
          background: rgba(15, 23, 42, 0.65);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          z-index: 3000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          animation: featFadeIn 0.22s ease;
        }
        @keyframes featFadeIn { from { opacity: 0; } to { opacity: 1; } }

        .feat-modal {
          background: white;
          border-radius: 24px;
          width: 100%;
          max-width: 560px;
          padding: clamp(24px, 4vw, 40px);
          position: relative;
          overflow: hidden;
          box-shadow: 0 40px 100px rgba(0,0,0,0.3);
          animation: featSlideUp 0.3s cubic-bezier(0.34,1.56,0.64,1);
          max-height: 90vh;
          overflow-y: auto;
        }
        @keyframes featSlideUp {
          from { transform: translateY(40px) scale(0.95); opacity: 0; }
          to   { transform: translateY(0)    scale(1);    opacity: 1; }
        }

        .feat-modal-blur {
          position: absolute;
          top: -80px; right: -80px;
          width: 280px; height: 280px;
          border-radius: 50%;
          opacity: 0.08;
          filter: blur(60px);
          pointer-events: none;
        }

        .feat-modal-close {
          position: absolute;
          top: 16px; right: 16px;
          width: 34px; height: 34px;
          display: flex; align-items: center; justify-content: center;
          border-radius: 50%;
          background: var(--gray-100);
          border: none;
          cursor: pointer;
          color: var(--gray-500);
          transition: all 0.18s;
          z-index: 10;
        }
        .feat-modal-close:hover {
          background: var(--gray-200);
          color: var(--gray-800);
          transform: scale(1.08);
        }

        .feat-modal-header {
          display: flex;
          align-items: flex-start;
          gap: 18px;
          margin-bottom: 14px;
          position: relative;
          z-index: 1;
        }
        .feat-modal-icon {
          width: 58px; height: 58px; flex-shrink: 0;
          border-radius: 16px;
          display: flex; align-items: center; justify-content: center;
        }
        .feat-modal-badge {
          display: inline-block;
          color: white;
          font-family: 'Poppins', sans-serif;
          font-size: 0.6rem; font-weight: 700; letter-spacing: 0.06em;
          padding: 2px 8px; border-radius: 99px;
          margin-bottom: 4px;
        }
        .feat-modal-title {
          font-family: 'Poppins', sans-serif;
          font-size: clamp(1.1rem, 2vw, 1.3rem);
          font-weight: 800; color: var(--gray-900); line-height: 1.25;
          margin: 0 0 4px;
        }
        .feat-modal-tagline {
          font-family: 'Poppins', sans-serif;
          font-size: 0.82rem; font-weight: 600;
          margin: 0;
        }

        .feat-modal-desc {
          font-family: 'Poppins', sans-serif;
          font-size: 0.88rem; color: var(--gray-500); line-height: 1.7;
          margin: 0 0 22px;
          padding-bottom: 22px;
          border-bottom: 1px solid var(--gray-100);
          position: relative; z-index: 1;
        }

        .feat-modal-points {
          display: flex;
          flex-direction: column;
          gap: 18px;
          margin-bottom: 28px;
          position: relative; z-index: 1;
        }
        .feat-modal-point {
          display: flex;
          gap: 16px;
          align-items: flex-start;
        }
        .feat-modal-point-icon {
          font-size: 1.4rem;
          line-height: 1;
          flex-shrink: 0;
          margin-top: 2px;
        }
        .feat-modal-point-title {
          font-family: 'Poppins', sans-serif;
          font-size: 0.92rem; font-weight: 700;
          color: var(--gray-900); margin: 0 0 4px;
        }
        .feat-modal-point-detail {
          font-family: 'Poppins', sans-serif;
          font-size: 0.82rem; color: var(--gray-500);
          line-height: 1.65; margin: 0;
        }

        .feat-modal-cta {
          display: flex;
          align-items: center;
          gap: 14px;
          position: relative; z-index: 1;
        }
        .feat-modal-btn {
          display: inline-flex;
          align-items: center; gap: 8px;
          color: white;
          padding: 12px 24px;
          border-radius: 99px;
          font-family: 'Poppins', sans-serif;
          font-size: 0.9rem; font-weight: 700;
          border: none; cursor: pointer;
          transition: all 0.2s;
        }
        .feat-modal-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(0,0,0,0.2);
          filter: brightness(1.08);
        }
        .feat-modal-back {
          font-family: 'Poppins', sans-serif;
          font-size: 0.85rem; font-weight: 600;
          color: var(--gray-500);
          background: none; border: none;
          cursor: pointer;
          transition: color 0.18s;
          padding: 0;
        }
        .feat-modal-back:hover { color: var(--gray-800); }
      `})]})}const pl=[{id:"estimate",icon:Rf,label:"Send Estimate & Quotations",color:"#1a56db",bg:"#eff6ff",headline:"Win More Business with Instant Estimates",subline:"Create professional quotations in seconds, convert them to GST invoices with one click.",bullets:["Auto-fill customer details from your contacts list","Send via WhatsApp, Email, or SMS instantly","Set due dates and auto-follow-up reminders","Convert estimates → Sales Invoice in 1 click","Custom branding with your logo & business colors"],visual:{title:"Quotation Preview",badge:"ESTIMATE",badgeColor:"#1a56db",client:"Sharma Electronics",items:[{name:'LED TV 55"',qty:2,price:"₹45,000"},{name:"Installation",qty:1,price:"₹2,500"}],total:"₹96,350",subtext:"incl. 18% GST",cta:"Send via WhatsApp",ctaIcon:"📲"}},{id:"track",icon:Iu,label:"Track Orders",color:"#7c3aed",bg:"#f5f3ff",headline:"Know Where Every Order Stands, Always",subline:"Real-time order pipeline from placement to delivery — zero confusion, zero delays.",bullets:["Visual order pipeline with status stages","Automatic customer notifications at each step","Driver & delivery tracking on map","Partial fulfillment & backorder management","One-tap mark as Delivered with digital POD"],visual:{title:"Order Tracker",badge:"LIVE",badgeColor:"#7c3aed",client:"Mehta Enterprises",stages:["Placed","Packed","Dispatched","Delivered"],activeStage:2,orderId:"#ORD-2847",total:"₹34,200",cta:"Notify Customer",ctaIcon:"🔔"}},{id:"themes",icon:Tf,label:"Choose Best Themes",color:"#d97706",bg:"#fffbeb",headline:"Stand Out with Premium Invoice Designs",subline:"Pick from 20+ professionally designed templates that make your brand shine.",bullets:["20+ premium invoice & bill templates","Fully customizable colors, fonts & layout","Add your logo, signature & terms","Preview before sending — looks exactly right","Industry-specific themes: Retail, Restaurant, Service"],visual:{title:"Theme Gallery",badge:"20+ THEMES",badgeColor:"#d97706",themes:[{name:"Classic Blue",color:"#1a56db"},{name:"Modern Dark",color:"#0f172a"},{name:"Fresh Green",color:"#10b981"},{name:"Royal Purple",color:"#7c3aed"},{name:"Warm Amber",color:"#d97706"},{name:"Clean White",color:"#94a3b8"}]}},{id:"expenses",icon:Au,label:"Record Business Expenses",color:"#059669",bg:"#ecfdf5",headline:"Every Rupee Spent, Perfectly Tracked",subline:"Scan receipts, auto-categorize expenses, and see your real profit at a glance.",bullets:["Snap & scan purchase receipts with OCR","Auto-categorize: Rent, Utilities, Salaries, etc.","Attach expense to specific orders or clients","P&L report: revenue vs expenses in real-time","GST input credit auto-calculated on purchases"],visual:{title:"Expense Tracker",badge:"THIS MONTH",badgeColor:"#059669",expenses:[{cat:"🏢 Rent",amount:"₹18,000",pct:72},{cat:"💡 Utilities",amount:"₹4,200",pct:34},{cat:"🚗 Transport",amount:"₹6,800",pct:55},{cat:"📦 Supplies",amount:"₹12,400",pct:88}],net:"₹2,14,800",netLabel:"Net Profit"}}];function nm({tab:e}){if(e.id==="estimate"){const t=e.visual;return i.jsxs("div",{className:"et-visual-card",children:[i.jsxs("div",{className:"et-card-header",children:[i.jsx("span",{className:"et-card-title",children:t.title}),i.jsx("span",{className:"et-card-badge",style:{background:t.badgeColor},children:t.badge})]}),i.jsxs("div",{className:"et-invoice-preview",children:[i.jsxs("div",{className:"et-inv-client",children:[i.jsx("span",{className:"et-inv-label",children:"Bill To"}),i.jsx("span",{className:"et-inv-name",children:t.client})]}),i.jsxs("table",{className:"et-inv-table",children:[i.jsx("thead",{children:i.jsxs("tr",{children:[i.jsx("th",{children:"Item"}),i.jsx("th",{children:"Qty"}),i.jsx("th",{children:"Amount"})]})}),i.jsx("tbody",{children:t.items.map((n,r)=>i.jsxs("tr",{children:[i.jsx("td",{children:n.name}),i.jsx("td",{children:n.qty}),i.jsx("td",{children:n.price})]},r))})]}),i.jsxs("div",{className:"et-inv-total",children:[i.jsx("span",{className:"et-inv-total-label",children:"Total"}),i.jsxs("div",{children:[i.jsx("span",{className:"et-inv-total-num",children:t.total}),i.jsx("span",{className:"et-inv-total-sub",children:t.subtext})]})]}),i.jsxs("button",{className:"et-visual-btn",style:{background:e.color},children:[t.ctaIcon," ",t.cta]})]})]})}if(e.id==="track"){const t=e.visual;return i.jsxs("div",{className:"et-visual-card",children:[i.jsxs("div",{className:"et-card-header",children:[i.jsx("span",{className:"et-card-title",children:t.title}),i.jsxs("span",{className:"et-card-badge live-badge",style:{background:e.color},children:[t.badge," ",i.jsx("span",{className:"live-dot"})]})]}),i.jsxs("div",{className:"et-track-content",children:[i.jsxs("div",{className:"et-track-meta",children:[i.jsx("span",{className:"et-track-id",children:t.orderId}),i.jsx("span",{className:"et-track-client",children:t.client}),i.jsx("span",{className:"et-track-amt",children:t.total})]}),i.jsx("div",{className:"et-stages",children:t.stages.map((n,r)=>i.jsxs("div",{className:`et-stage ${r<=t.activeStage?"done":""} ${r===t.activeStage?"current":""}`,style:r<=t.activeStage?{"--stage-color":e.color}:{},children:[i.jsx("div",{className:"et-stage-dot",children:r<t.activeStage?i.jsx(Js,{size:14,fill:e.color,color:"white"}):i.jsx("span",{children:r+1})}),i.jsx("span",{className:"et-stage-label",children:n}),r<t.stages.length-1&&i.jsx("div",{className:"et-stage-line",style:r<t.activeStage?{background:e.color}:{}})]},r))}),i.jsxs("button",{className:"et-visual-btn",style:{background:e.color},children:[t.ctaIcon," ",t.cta]})]})]})}if(e.id==="themes"){const t=e.visual;return i.jsxs("div",{className:"et-visual-card",children:[i.jsxs("div",{className:"et-card-header",children:[i.jsx("span",{className:"et-card-title",children:t.title}),i.jsx("span",{className:"et-card-badge",style:{background:e.color},children:t.badge})]}),i.jsx("div",{className:"et-themes-grid",children:t.themes.map((n,r)=>i.jsxs("div",{className:`et-theme-swatch ${r===0?"selected":""}`,style:{"--sw-color":n.color},children:[i.jsx("div",{className:"et-theme-preview",style:{background:n.color},children:i.jsxs("div",{className:"et-theme-lines",children:[i.jsx("div",{style:{background:"rgba(255,255,255,0.9)",height:4,width:"60%",borderRadius:2}}),i.jsx("div",{style:{background:"rgba(255,255,255,0.5)",height:3,width:"40%",borderRadius:2}}),i.jsx("div",{style:{background:"rgba(255,255,255,0.3)",height:3,width:"80%",borderRadius:2}})]})}),i.jsx("span",{className:"et-theme-name",children:n.name}),r===0&&i.jsx("span",{className:"et-theme-selected-dot",children:"✓"})]},r))})]})}if(e.id==="expenses"){const t=e.visual;return i.jsxs("div",{className:"et-visual-card",children:[i.jsxs("div",{className:"et-card-header",children:[i.jsx("span",{className:"et-card-title",children:t.title}),i.jsx("span",{className:"et-card-badge",style:{background:e.color},children:t.badge})]}),i.jsxs("div",{className:"et-expense-list",children:[t.expenses.map((n,r)=>i.jsxs("div",{className:"et-expense-row",children:[i.jsxs("div",{className:"et-exp-meta",children:[i.jsx("span",{className:"et-exp-cat",children:n.cat}),i.jsx("span",{className:"et-exp-amt",children:n.amount})]}),i.jsx("div",{className:"et-exp-bar-track",children:i.jsx("div",{className:"et-exp-bar-fill",style:{width:`${n.pct}%`,background:e.color}})})]},r)),i.jsxs("div",{className:"et-expense-net",style:{borderColor:e.color},children:[i.jsx("span",{className:"et-net-label",children:t.netLabel}),i.jsx("span",{className:"et-net-value",style:{color:e.color},children:t.net})]})]})]})}return null}function rm(){const[e,t]=b.useState("estimate"),n=pl.find(r=>r.id===e);return i.jsxs("section",{className:"et-section",id:"workflow",children:[i.jsxs("div",{className:"container",children:[i.jsxs("div",{className:"et-header",children:[i.jsx("div",{className:"section-tag",children:"⚡ Smart Workflow Tools"}),i.jsxs("h2",{className:"section-title",children:["Everything Your Business",i.jsx("br",{}),i.jsx("span",{children:"Needs to Run Smooth"})]}),i.jsx("p",{className:"section-sub",style:{margin:"0 auto"},children:"From sending your first estimate to tracking your last order — PraNaga handles it all with elegance."})]}),i.jsx("div",{className:"et-tabs",children:pl.map(r=>i.jsxs("button",{className:`et-tab ${e===r.id?"et-tab-active":""}`,onClick:()=>t(r.id),style:e===r.id?{"--tab-color":r.color,"--tab-bg":r.bg}:{},children:[i.jsx(r.icon,{size:17,strokeWidth:1.8}),i.jsx("span",{children:r.label})]},r.id))}),i.jsxs("div",{className:"et-content",children:[i.jsxs("div",{className:"et-info",children:[i.jsx("div",{className:"et-icon-wrap",style:{background:n.bg,color:n.color},children:i.jsx(n.icon,{size:28,strokeWidth:1.6})}),i.jsx("h3",{className:"et-headline",children:n.headline}),i.jsx("p",{className:"et-subline",children:n.subline}),i.jsx("ul",{className:"et-bullets",children:n.bullets.map((r,a)=>i.jsxs("li",{className:"et-bullet",children:[i.jsx("span",{className:"et-bullet-dot",style:{background:n.color}}),r]},a))}),i.jsxs("a",{href:"#get-started",className:"et-cta-btn",style:{background:n.color},children:["Try This Feature Free ",i.jsx(Je,{size:15})]})]}),i.jsx("div",{className:"et-visual",children:i.jsx(nm,{tab:n})})]})]}),i.jsx("style",{children:`
        .et-section {
          padding: 52px 0 56px;
          background: var(--gray-50);
          font-family: 'Poppins', sans-serif;
        }
        .et-header {
          text-align: center;
          margin-bottom: clamp(36px, 5vw, 60px);
        }
        .et-tabs {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          margin-bottom: clamp(32px, 5vw, 52px);
          background: white;
          border: 1px solid var(--gray-200);
          border-radius: var(--radius-lg);
          padding: 6px;
          width: fit-content;
          max-width: 100%;
        }
        .et-tab {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 18px;
          border-radius: var(--radius-md);
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--gray-500);
          background: transparent;
          border: none;
          cursor: pointer;
          transition: all 0.22s ease;
          font-family: 'Poppins', sans-serif;
          white-space: nowrap;
        }
        .et-tab:hover { color: var(--gray-800); background: var(--gray-100); }
        .et-tab-active {
          background: var(--tab-bg) !important;
          color: var(--tab-color) !important;
          box-shadow: 0 2px 10px rgba(0,0,0,0.08);
        }
        .et-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(32px, 6vw, 80px);
          align-items: center;
        }
        @media (max-width: 860px) {
          .et-content { grid-template-columns: 1fr; }
          .et-tabs { width: 100%; justify-content: center; }
        }
        .et-info { display: flex; flex-direction: column; gap: 16px; }
        .et-icon-wrap {
          width: 60px; height: 60px;
          border-radius: var(--radius-md);
          display: flex; align-items: center; justify-content: center;
        }
        .et-headline {
          font-family: 'Poppins', sans-serif;
          font-size: clamp(1.4rem, 2.5vw, 1.85rem);
          font-weight: 800;
          color: var(--gray-900);
          line-height: 1.2;
        }
        .et-subline {
          font-size: 0.95rem;
          color: var(--gray-500);
          line-height: 1.7;
          font-family: 'Poppins', sans-serif;
        }
        .et-bullets { display: flex; flex-direction: column; gap: 10px; margin-top: 4px; }
        .et-bullet {
          display: flex; align-items: flex-start; gap: 12px;
          font-size: 0.9rem;
          color: var(--gray-700);
          line-height: 1.5;
          font-family: 'Poppins', sans-serif;
        }
        .et-bullet-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          flex-shrink: 0;
          margin-top: 5px;
        }
        .et-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: white;
          padding: 12px 26px;
          border-radius: var(--radius-full);
          font-size: 0.9rem;
          font-weight: 700;
          text-decoration: none;
          transition: all 0.22s ease;
          width: fit-content;
          margin-top: 8px;
          font-family: 'Poppins', sans-serif;
          box-shadow: 0 6px 20px rgba(0,0,0,0.15);
        }
        .et-cta-btn:hover { opacity: 0.9; transform: translateY(-2px); }

        /* Visual Card */
        .et-visual { display: flex; justify-content: center; }
        .et-visual-card {
          background: white;
          border: 1px solid var(--gray-200);
          border-radius: var(--radius-xl);
          padding: 24px;
          width: 100%;
          max-width: 400px;
          box-shadow: 0 12px 48px rgba(0,0,0,0.1);
          display: flex;
          flex-direction: column;
          gap: 18px;
          font-family: 'Poppins', sans-serif;
        }
        .et-card-header {
          display: flex; justify-content: space-between; align-items: center;
        }
        .et-card-title {
          font-size: 0.92rem;
          font-weight: 700;
          color: var(--gray-800);
          font-family: 'Poppins', sans-serif;
        }
        .et-card-badge {
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.06em;
          color: white;
          padding: 3px 10px;
          border-radius: var(--radius-full);
          display: flex; align-items: center; gap: 5px;
          font-family: 'Poppins', sans-serif;
        }
        .live-badge { animation: pulse-badge 2s ease-in-out infinite; }
        @keyframes pulse-badge { 0%,100%{opacity:1} 50%{opacity:0.75} }
        .live-dot {
          width: 6px; height: 6px;
          background: #10b981;
          border-radius: 50%;
          display: inline-block;
          animation: blink 1.2s ease-in-out infinite;
        }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }

        /* Invoice Preview */
        .et-invoice-preview { display: flex; flex-direction: column; gap: 14px; }
        .et-inv-client { display: flex; flex-direction: column; gap: 2px; }
        .et-inv-label { font-size: 0.68rem; color: var(--gray-400); font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; }
        .et-inv-name { font-size: 0.95rem; font-weight: 700; color: var(--gray-800); }
        .et-inv-table { width: 100%; border-collapse: collapse; font-size: 0.8rem; }
        .et-inv-table th { text-align: left; padding: 6px 8px; color: var(--gray-400); font-weight: 600; font-size: 0.72rem; border-bottom: 1px solid var(--gray-100); }
        .et-inv-table td { padding: 7px 8px; color: var(--gray-700); border-bottom: 1px solid var(--gray-100); }
        .et-inv-total {
          display: flex; justify-content: space-between; align-items: flex-end;
          padding: 10px 0 0;
          border-top: 2px solid var(--gray-200);
        }
        .et-inv-total-label { font-size: 0.78rem; font-weight: 700; color: var(--gray-500); }
        .et-inv-total-num { font-size: 1.3rem; font-weight: 800; color: var(--gray-900); font-family: 'Poppins', sans-serif; display: block; text-align: right; }
        .et-inv-total-sub { font-size: 0.68rem; color: var(--gray-400); }
        .et-visual-btn {
          width: 100%;
          color: white;
          border: none;
          border-radius: var(--radius-full);
          padding: 11px;
          font-size: 0.88rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.22s ease;
          font-family: 'Poppins', sans-serif;
        }
        .et-visual-btn:hover { opacity: 0.9; transform: translateY(-1px); }

        /* Track */
        .et-track-content { display: flex; flex-direction: column; gap: 16px; }
        .et-track-meta { display: flex; flex-direction: column; gap: 3px; }
        .et-track-id { font-size: 0.75rem; color: var(--gray-400); font-weight: 700; letter-spacing: 0.05em; }
        .et-track-client { font-size: 0.98rem; font-weight: 700; color: var(--gray-800); }
        .et-track-amt { font-size: 0.88rem; color: var(--gray-500); }
        .et-stages { display: flex; justify-content: space-between; position: relative; margin: 8px 0; gap: 0; }
        .et-stage {
          display: flex; flex-direction: column; align-items: center; gap: 6px;
          flex: 1; position: relative;
        }
        .et-stage-dot {
          width: 30px; height: 30px;
          border-radius: 50%;
          background: var(--gray-200);
          display: flex; align-items: center; justify-content: center;
          font-size: 0.7rem; font-weight: 700; color: var(--gray-400);
          transition: all 0.3s ease;
          position: relative; z-index: 2;
        }
        .et-stage.done .et-stage-dot { background: var(--stage-color); color: white; }
        .et-stage.current .et-stage-dot {
          background: var(--stage-color);
          box-shadow: 0 0 0 4px rgba(124,58,237,0.2);
        }
        .et-stage-label { font-size: 0.7rem; color: var(--gray-400); font-weight: 600; text-align: center; }
        .et-stage.done .et-stage-label { color: var(--gray-700); }
        .et-stage-line {
          position: absolute;
          top: 15px; left: 50%;
          width: 100%;
          height: 2px;
          background: var(--gray-200);
          z-index: 1;
          transition: background 0.3s ease;
        }

        /* Themes */
        .et-themes-grid {
          display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;
        }
        .et-theme-swatch {
          border: 2px solid var(--gray-200);
          border-radius: var(--radius-md);
          overflow: hidden;
          cursor: pointer;
          transition: all 0.22s ease;
          position: relative;
        }
        .et-theme-swatch.selected { border-color: var(--sw-color); box-shadow: 0 4px 16px rgba(0,0,0,0.12); }
        .et-theme-preview {
          height: 56px;
          display: flex; align-items: center; justify-content: center;
          padding: 10px;
        }
        .et-theme-lines { display: flex; flex-direction: column; gap: 4px; width: 100%; }
        .et-theme-name { display: block; font-size: 0.68rem; font-weight: 600; color: var(--gray-600); padding: 6px 8px; text-align: center; }
        .et-theme-selected-dot {
          position: absolute; top: 6px; right: 6px;
          background: var(--sw-color); color: white;
          width: 18px; height: 18px;
          border-radius: 50%;
          font-size: 0.6rem;
          display: flex; align-items: center; justify-content: center;
          font-weight: 800;
        }

        /* Expenses */
        .et-expense-list { display: flex; flex-direction: column; gap: 14px; }
        .et-expense-row { display: flex; flex-direction: column; gap: 5px; }
        .et-exp-meta { display: flex; justify-content: space-between; align-items: center; }
        .et-exp-cat { font-size: 0.85rem; font-weight: 600; color: var(--gray-700); }
        .et-exp-amt { font-size: 0.82rem; font-weight: 700; color: var(--gray-800); }
        .et-exp-bar-track { height: 6px; background: var(--gray-100); border-radius: 99px; overflow: hidden; }
        .et-exp-bar-fill { height: 100%; border-radius: 99px; transition: width 0.6s ease; }
        .et-expense-net {
          display: flex; justify-content: space-between; align-items: center;
          border-top: 2px solid; border-radius: 0;
          padding-top: 12px; margin-top: 4px;
        }
        .et-net-label { font-size: 0.88rem; font-weight: 700; color: var(--gray-500); }
        .et-net-value { font-size: 1.4rem; font-weight: 800; font-family: 'Poppins', sans-serif; }
      `})]})}const Bt=[{num:1,icon:Tu,title:"Download the App",desc:"Get PraNaga free on Android, iOS or Windows. No setup required — runs instantly.",emoji:"📱",color:"#1a56db"},{num:2,icon:zu,title:"Add Business Details",desc:"Enter your company name, GSTIN, products & customer list — done in 2 minutes.",emoji:"🏢",color:"#7c3aed"},{num:3,icon:eo,title:"Create GST Invoice",desc:"Select party, add items, GST auto-calculates. Share via WhatsApp instantly.",emoji:"📄",color:"#059669"},{num:4,icon:Df,title:"Track & Grow",desc:"Monitor sales, stock, cash flow & reports. Make smarter business decisions.",emoji:"📈",color:"#d97706"}];function am(){const[e,t]=b.useState(0),[n,r]=b.useState(!1),a=b.useRef(null);return b.useEffect(()=>{const s=new IntersectionObserver(([o])=>{o.isIntersecting&&r(!0)},{threshold:.3});return a.current&&s.observe(a.current),()=>s.disconnect()},[]),b.useEffect(()=>{if(!n)return;const s=setInterval(()=>{t(o=>(o+1)%Bt.length)},2200);return()=>clearInterval(s)},[n]),i.jsxs("section",{className:"bm-section",id:"how-it-works",ref:a,children:[i.jsxs("div",{className:"container",children:[i.jsxs("div",{className:"bm-header",children:[i.jsx("div",{className:"section-tag",children:"🚀 Getting Started"}),i.jsxs("h2",{className:"section-title",children:["Start Billing in ",i.jsx("span",{children:"Minutes"})]}),i.jsx("p",{className:"section-sub",style:{margin:"0 auto"},children:"No technical knowledge needed. Set up and start billing your customers in just 4 simple steps."})]}),i.jsxs("div",{className:"bm-timeline",children:[i.jsx("div",{className:"bm-line-track",children:i.jsx("div",{className:"bm-line-fill",style:{width:`${e/(Bt.length-1)*100}%`}})}),Bt.map((s,o)=>i.jsxs("div",{className:`bm-step ${o<=e?"bm-step-active":""} ${o===e?"bm-step-current":""}`,onClick:()=>t(o),style:{"--step-color":s.color},children:[i.jsxs("div",{className:"bm-step-circle",children:[i.jsx("span",{className:"bm-step-num",children:s.num}),i.jsx("div",{className:"bm-step-ring"})]}),i.jsx("div",{className:"bm-step-emoji",children:s.emoji}),i.jsx("h4",{className:"bm-step-title",children:s.title}),i.jsx("p",{className:"bm-step-desc",children:s.desc})]},o))]}),i.jsx("div",{className:"bm-active-card",children:(()=>{const s=Bt[e];return i.jsxs("div",{className:"bm-card-inner",style:{"--card-color":s.color},children:[i.jsxs("div",{className:"bm-card-num",children:["Step ",s.num," of ",Bt.length]}),i.jsx("div",{className:"bm-card-icon-wrap",children:i.jsx(s.icon,{size:28,strokeWidth:1.6})}),i.jsxs("div",{className:"bm-card-text",children:[i.jsx("h3",{children:s.title}),i.jsx("p",{children:s.desc})]}),i.jsx("div",{className:"bm-card-dots",children:Bt.map((o,l)=>i.jsx("button",{className:`bm-dot ${l===e?"bm-dot-active":""}`,onClick:()=>t(l),style:l===e?{background:s.color}:{}},l))})]})})()})]}),i.jsx("style",{children:`
        .bm-section {
          padding: 52px 0 56px;
          background: white;
          font-family: 'Poppins', sans-serif;
        }
        .bm-header {
          text-align: center;
          margin-bottom: clamp(48px, 7vw, 80px);
        }

        /* Timeline */
        .bm-timeline {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0;
          position: relative;
          margin-bottom: 40px;
        }
        @media (max-width: 760px) { .bm-timeline { display: none; } }
        .bm-line-track {
          position: absolute;
          top: 36px;
          left: calc(12.5%);
          right: calc(12.5%);
          height: 3px;
          background: var(--gray-200);
          z-index: 0;
          border-radius: 99px;
          overflow: hidden;
        }
        .bm-line-fill {
          height: 100%;
          background: linear-gradient(90deg, #1a56db, #7c3aed, #059669);
          border-radius: 99px;
          transition: width 0.6s cubic-bezier(0.4,0,0.2,1);
        }

        .bm-step {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          padding: 0 16px 24px;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          z-index: 1;
        }
        .bm-step-circle {
          width: 72px; height: 72px;
          border-radius: 50%;
          background: var(--gray-100);
          display: flex; align-items: center; justify-content: center;
          position: relative;
          transition: all 0.4s cubic-bezier(0.34,1.56,0.64,1);
          border: 3px solid var(--gray-200);
        }
        .bm-step-active .bm-step-circle {
          background: var(--step-color);
          border-color: var(--step-color);
          box-shadow: 0 8px 24px rgba(0,0,0,0.15);
        }
        .bm-step-current .bm-step-circle {
          transform: scale(1.15);
        }
        .bm-step-ring {
          position: absolute;
          inset: -6px;
          border-radius: 50%;
          border: 2px solid transparent;
          transition: border-color 0.3s ease;
        }
        .bm-step-current .bm-step-ring {
          border-color: var(--step-color);
          opacity: 0.4;
        }
        .bm-step-num {
          font-family: 'Poppins', sans-serif;
          font-size: 1.4rem;
          font-weight: 800;
          color: var(--gray-400);
          transition: color 0.3s ease;
        }
        .bm-step-active .bm-step-num { color: white; }
        .bm-step-emoji {
          font-size: 1.6rem;
          transition: transform 0.3s ease;
        }
        .bm-step-current .bm-step-emoji { transform: scale(1.2); }
        .bm-step-title {
          font-family: 'Poppins', sans-serif;
          font-size: 0.98rem;
          font-weight: 700;
          color: var(--gray-500);
          text-align: center;
          transition: color 0.3s ease;
          line-height: 1.3;
        }
        .bm-step-active .bm-step-title { color: var(--step-color); }
        .bm-step-desc {
          font-size: 0.8rem;
          color: var(--gray-400);
          text-align: center;
          line-height: 1.6;
          transition: color 0.3s ease;
          font-family: 'Poppins', sans-serif;
        }
        .bm-step-active .bm-step-desc { color: var(--gray-600); }

        /* Active Card (mobile + desktop accent) */
        .bm-active-card {
          display: flex;
          justify-content: center;
        }
        @media (min-width: 761px) { .bm-active-card { margin-top: 8px; } }
        .bm-card-inner {
          background: linear-gradient(135deg, var(--card-color), color-mix(in srgb, var(--card-color) 70%, #000));
          border-radius: var(--radius-xl);
          padding: 28px 32px;
          display: flex;
          align-items: center;
          gap: 20px;
          width: 100%;
          max-width: 700px;
          position: relative;
          overflow: hidden;
          transition: all 0.4s ease;
        }
        .bm-card-inner::before {
          content: '';
          position: absolute;
          top: -40px; right: -40px;
          width: 160px; height: 160px;
          background: rgba(255,255,255,0.08);
          border-radius: 50%;
        }
        .bm-card-num {
          position: absolute;
          top: 12px; right: 16px;
          font-size: 0.7rem;
          font-weight: 700;
          color: rgba(255,255,255,0.5);
          letter-spacing: 0.06em;
          font-family: 'Poppins', sans-serif;
        }
        .bm-card-icon-wrap {
          width: 60px; height: 60px;
          background: rgba(255,255,255,0.15);
          border-radius: var(--radius-md);
          display: flex; align-items: center; justify-content: center;
          color: white;
          flex-shrink: 0;
        }
        .bm-card-text { flex: 1; }
        .bm-card-text h3 {
          font-family: 'Poppins', sans-serif;
          font-size: 1.15rem;
          font-weight: 800;
          color: white;
          margin-bottom: 5px;
        }
        .bm-card-text p {
          font-size: 0.88rem;
          color: rgba(255,255,255,0.8);
          line-height: 1.6;
          font-family: 'Poppins', sans-serif;
        }
        .bm-card-dots { display: flex; gap: 6px; flex-shrink: 0; }
        .bm-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: rgba(255,255,255,0.35);
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          padding: 0;
        }
        .bm-dot-active {
          width: 22px !important;
          border-radius: 99px !important;
        }
        @media (max-width: 760px) {
          .bm-card-inner { flex-direction: column; text-align: center; padding: 28px 20px; }
          .bm-card-dots { margin-top: 4px; }
        }
      `})]})}const im=[{name:"Starter",icon:xn,price:"₹499",period:"/year",desc:"Perfect for solo entrepreneurs and small kirana stores.",color:"#1a56db",features:["Up to 500 invoices/month","GST billing & e-invoicing","Inventory management (1 location)","Basic analytics & reports","WhatsApp invoice sharing","Android & iOS app","Email support"],cta:"Start Free Trial",popular:!1},{name:"Business",icon:zu,price:"₹1,499",period:"/year",desc:"For growing businesses with multiple staff and outlets.",color:"#1a56db",features:["Unlimited invoices","GST + E-way bill + E-invoice","Multi-location inventory","Advanced analytics & P&L","Customer & vendor CRM","Up to 5 user accounts","OCR document scanner","Priority phone & chat support","Custom invoice templates"],cta:"Get Started",popular:!0},{name:"Enterprise",icon:Lu,price:"Custom",period:"",desc:"For large chains, franchises, and enterprise deployments.",color:"#7c3aed",features:["Everything in Business","Unlimited user accounts","API access & integrations","Custom modules & workflows","Dedicated account manager","On-premise deployment option","White-label branding","SLA-backed 99.9% uptime"],cta:"Contact Sales",popular:!1}];function sm(){return i.jsxs("section",{className:"pricing-section",id:"pricing",children:[i.jsxs("div",{className:"container",children:[i.jsxs("div",{className:"pricing-header",children:[i.jsx("div",{className:"section-tag",children:"💰 Transparent Pricing"}),i.jsxs("h2",{className:"section-title",children:["Simple Plans, ",i.jsx("span",{children:"No Surprises"})]}),i.jsx("p",{className:"section-sub",children:"Start free for 14 days. No credit card required. Cancel anytime. All plans include GST compliance."})]}),i.jsx("div",{className:"plans-grid",children:im.map((e,t)=>i.jsxs("div",{className:`plan-card${e.popular?" plan-popular":""}`,children:[e.popular&&i.jsx("div",{className:"plan-popular-badge",children:"⭐ Most Popular"}),i.jsxs("div",{className:"plan-header",children:[i.jsx("div",{className:"plan-icon",style:{background:e.popular?"rgba(255,255,255,0.2)":"var(--blue-50)",color:e.popular?"white":e.color},children:i.jsx(e.icon,{size:22,strokeWidth:1.8})}),i.jsx("h3",{className:"plan-name",children:e.name}),i.jsx("p",{className:"plan-desc",children:e.desc}),i.jsxs("div",{className:"plan-price",children:[i.jsx("span",{className:"plan-price-val",children:e.price}),i.jsx("span",{className:"plan-price-period",children:e.period})]})]}),i.jsx("ul",{className:"plan-features",children:e.features.map((n,r)=>i.jsxs("li",{className:"plan-feature",children:[i.jsx(Js,{size:15,strokeWidth:2.5}),n]},r))}),i.jsx("a",{href:"#get-started",className:e.popular?"btn-plan-primary":"btn-plan-outline",children:e.cta})]},t))}),i.jsx("p",{className:"pricing-note",children:"All prices excluding GST. Enterprise plans billed annually. PraNaga is not affiliated with any government portal. GST compliance accuracy subject to data entered by the user."})]}),i.jsx("style",{children:`
        .pricing-section {
          padding: 52px 0 56px;
          background: var(--gray-50);
        }
        .pricing-header {
          text-align: center;
          margin-bottom: clamp(40px, 6vw, 64px);
        }
        .pricing-header .section-sub { margin: 0 auto; }

        .plans-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: clamp(16px, 2vw, 28px);
          align-items: start;
        }
        @media (max-width: 1000px) { .plans-grid { grid-template-columns: 1fr; max-width: 480px; margin: 0 auto; } }

        .plan-card {
          background: white;
          border: 1.5px solid var(--gray-200);
          border-radius: var(--radius-xl);
          padding: clamp(24px, 3vw, 36px);
          display: flex;
          flex-direction: column;
          gap: 24px;
          transition: all 0.28s ease;
          position: relative;
        }
        .plan-card:hover {
          box-shadow: var(--shadow-lg);
          transform: translateY(-4px);
        }
        .plan-popular {
          background: linear-gradient(145deg, var(--blue-600), var(--blue-500));
          border-color: var(--blue-400);
          color: white;
          transform: scale(1.02);
        }
        .plan-popular:hover { transform: scale(1.02) translateY(-4px); }
        .plan-popular-badge {
          position: absolute;
          top: -14px; left: 50%; transform: translateX(-50%);
          background: var(--accent-orange);
          color: white;
          font-size: 0.72rem;
          font-weight: 800;
          padding: 4px 16px;
          border-radius: var(--radius-full);
          white-space: nowrap;
        }
        .plan-header { display: flex; flex-direction: column; gap: 10px; }
        .plan-icon {
          width: 48px; height: 48px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .plan-name {
          font-family: 'Poppins', sans-serif;
          font-size: 1.3rem;
          font-weight: 800;
        }
        .plan-popular .plan-name { color: white; }
        .plan-desc {
          font-size: 0.85rem;
          color: var(--gray-500);
          line-height: 1.5;
        }
        .plan-popular .plan-desc { color: rgba(255,255,255,0.75); }
        .plan-price {
          display: flex;
          align-items: baseline;
          gap: 4px;
          margin-top: 4px;
        }
        .plan-price-val {
          font-family: 'Poppins', sans-serif;
          font-size: clamp(1.8rem, 3vw, 2.2rem);
          font-weight: 800;
          color: var(--gray-900);
        }
        .plan-popular .plan-price-val { color: white; }
        .plan-price-period {
          font-size: 0.85rem;
          color: var(--gray-400);
          font-weight: 500;
        }
        .plan-popular .plan-price-period { color: rgba(255,255,255,0.7); }
        .plan-features {
          display: flex;
          flex-direction: column;
          gap: 10px;
          flex: 1;
        }
        .plan-feature {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 0.88rem;
          color: var(--gray-600);
          line-height: 1.4;
        }
        .plan-popular .plan-feature { color: rgba(255,255,255,0.9); }
        .plan-feature svg { color: var(--accent-green); flex-shrink: 0; margin-top: 1px; }
        .plan-popular .plan-feature svg { color: rgba(255,255,255,0.8); }

        .btn-plan-primary {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 13px 24px;
          background: white;
          color: var(--blue-600);
          border-radius: var(--radius-full);
          font-weight: 700;
          font-size: 0.9rem;
          font-family: 'Poppins', sans-serif;
          text-decoration: none;
          transition: all 0.22s ease;
        }
        .btn-plan-primary:hover {
          background: var(--blue-50);
          transform: translateY(-1px);
        }
        .btn-plan-outline {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 13px 24px;
          background: transparent;
          color: var(--blue-500);
          border: 1.5px solid var(--blue-300);
          border-radius: var(--radius-full);
          font-weight: 700;
          font-size: 0.9rem;
          font-family: 'Poppins', sans-serif;
          text-decoration: none;
          transition: all 0.22s ease;
        }
        .btn-plan-outline:hover {
          background: var(--blue-50);
          border-color: var(--blue-500);
          transform: translateY(-1px);
        }
        .pricing-note {
          text-align: center;
          font-size: 0.76rem;
          color: var(--gray-400);
          margin-top: 40px;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
          line-height: 1.6;
        }
      `})]})}const fl=[{name:"Rajesh Sharma",city:"Hyderabad",industry:"Retail",initials:"RS",color:"#1a56db",stars:5,text:"PraNaga ne meri dukan ka billing completely transform kar diya. GST filings jo pehle 2 din lagti thi ab 2 ghante mein hoti hai. Inventory alerts bahut useful hain."},{name:"Priya Mehta",city:"Bengaluru",industry:"Restaurant",initials:"PM",color:"#7c3aed",stars:5,text:"Table management and KOT system is excellent. Our billing errors dropped to zero and customers love the fast checkout. Best investment for our restaurant."},{name:"Suresh Patel",city:"Ahmedabad",industry:"Pharmacy",initials:"SP",color:"#059669",stars:5,text:"Batch tracking and expiry management has saved us from huge losses. The e-invoice generation is instant and perfectly formatted for our buyers."},{name:"Anjali Reddy",city:"Hyderabad",industry:"Fashion",initials:"AR",color:"#d97706",stars:5,text:"Size and variant management for clothing is something I was looking for years. PraNaga's inventory handles it perfectly. Customer records help me give personalized service."},{name:"Mohammed Ali",city:"Chennai",industry:"Electronics",initials:"MA",color:"#0891b2",stars:5,text:"The analytics dashboard gives me real-time profit visibility. I can see which products are selling, which are sitting idle, and plan procurement accordingly."},{name:"Deepika Nair",city:"Kochi",industry:"CA & Finance",initials:"DN",color:"#dc2626",stars:5,text:"I recommend PraNaga to all my SME clients. The GST compliance is rock solid, export formats match GSTR requirements perfectly. Saves hours every month."},{name:"Vikram Joshi",city:"Pune",industry:"Supermarket",initials:"VJ",color:"#4f46e5",stars:5,text:"Managing 200+ vendors was a nightmare before PraNaga. Now everything is in one place — purchase orders, payments, ledger. Outstanding tool."},{name:"Lakshmi Rao",city:"Bengaluru",industry:"Supermarket",initials:"LR",color:"#0f766e",stars:5,text:"Perishable inventory management is a game changer. Expiry alerts have reduced our wastage by 40%. WhatsApp billing is loved by our customers."},{name:"Arjun Singh",city:"Delhi",industry:"Jewellery",initials:"AS",color:"#b45309",stars:5,text:"Gold rate auto-update and making charges calculation saves so much time. Customer records with purchase history helps us build loyalty."},{name:"Sneha Kulkarni",city:"Mumbai",industry:"Clinic",initials:"SK",color:"#0284c7",stars:5,text:"Patient billing and GST receipts in seconds. The dashboard gives me a clear picture of revenue daily. Support team is extremely responsive."},{name:"Ravi Nambiar",city:"Kolkata",industry:"Distributor",initials:"RN",color:"#9333ea",stars:5,text:"Route planning and distribution tracking within billing software — I never thought this was possible. PraNaga delivers beyond expectations."},{name:"Fatima Shaikh",city:"Mumbai",industry:"Apparel",initials:"FS",color:"#be185d",stars:5,text:"We export to buyers abroad and needed GST export invoices. PraNaga handles it perfectly with zero errors. Our accountant is very happy."}];function om({t:e,style:t}){return i.jsxs("div",{className:"testi-card",style:t,children:[i.jsx("div",{className:"testi-quote-icon",children:i.jsx(If,{size:20,fill:"currentColor"})}),i.jsx("div",{className:"testi-stars",children:Array.from({length:e.stars}).map((n,r)=>i.jsx(fn,{size:14,fill:"#f59e0b",color:"#f59e0b"},r))}),i.jsxs("p",{className:"testi-text",children:['"',e.text,'"']}),i.jsxs("div",{className:"testi-author",children:[i.jsx("div",{className:"testi-avatar",style:{background:e.color},children:e.initials}),i.jsxs("div",{children:[i.jsx("p",{className:"testi-name",children:e.name}),i.jsxs("p",{className:"testi-role",children:[e.industry," · ",e.city]})]})]})]})}function lm(){const[e,t]=b.useState([0,1,2,3,5,6]),[n,r]=b.useState([]);return b.useEffect(()=>{const s=setInterval(()=>{const o=Math.floor(Math.random()*6);r([o]),setTimeout(()=>{t(l=>{const c=[...l],p=new Set(c),x=fl.map((m,g)=>g).filter(m=>!p.has(m));if(x.length===0)return l;const h=x[Math.floor(Math.random()*x.length)];return c[o]=h,c}),r([])},500)},3500);return()=>clearInterval(s)},[]),i.jsxs("section",{className:"testimonials-section",id:"testimonials",children:[i.jsxs("div",{className:"container",children:[i.jsxs("div",{className:"testi-header",children:[i.jsxs("div",{className:"section-tag",children:[i.jsx(fn,{size:12,fill:"currentColor"}),"Customer Stories"]}),i.jsxs("h2",{className:"section-title",children:["Trusted by ",i.jsx("span",{children:"1 Crore+"})," Indian Businesses"]}),i.jsx("p",{className:"section-sub",children:"Real customers, real results. See why businesses across India choose PraNaga for their billing and inventory needs."})]}),i.jsx("div",{className:"testi-grid",children:e.map((a,s)=>i.jsx(om,{t:fl[a],style:{opacity:n.includes(s)?0:1,transform:n.includes(s)?"translateY(6px) scale(0.98)":"translateY(0) scale(1)",transition:"opacity 0.45s ease, transform 0.45s ease"}},`${s}-${a}`))}),i.jsxs("div",{className:"testi-live-bar",children:[i.jsx("span",{className:"testi-live-dot"}),i.jsx("span",{className:"testi-live-text",children:"Customers sharing their experience right now"})]})]}),i.jsx("style",{children:`
        .testimonials-section {
          padding: 52px 0 56px;
          background: white;
        }
        .testi-header {
          text-align: center;
          margin-bottom: clamp(40px, 6vw, 64px);
        }
        .testi-header .section-sub { margin: 0 auto; }
        .testi-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: clamp(14px, 2vw, 24px);
        }
        @media (max-width: 1000px) { .testi-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 600px)  { .testi-grid { grid-template-columns: 1fr; } }
        .testi-card {
          background: var(--gray-50);
          border: 1px solid var(--gray-200);
          border-radius: var(--radius-xl);
          padding: clamp(20px, 2.5vw, 30px);
          display: flex;
          flex-direction: column;
          gap: 14px;
          transition: all 0.28s ease, opacity 0.45s ease, transform 0.45s ease;
        }
        .testi-card:hover {
          background: white;
          box-shadow: 0 10px 40px rgba(0,0,0,0.09);
          transform: translateY(-4px) !important;
          border-color: var(--blue-200);
        }
        .testi-quote-icon { color: var(--blue-300); }
        .testi-stars { display: flex; gap: 2px; }
        .testi-text {
          font-size: 0.88rem;
          color: var(--gray-600);
          line-height: 1.7;
          flex: 1;
        }
        .testi-author {
          display: flex;
          align-items: center;
          gap: 12px;
          padding-top: 12px;
          border-top: 1px solid var(--gray-200);
        }
        .testi-avatar {
          width: 40px; height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 0.85rem;
          font-weight: 800;
          flex-shrink: 0;
        }
        .testi-name {
          font-size: 0.88rem;
          font-weight: 700;
          color: var(--gray-800);
        }
        .testi-role {
          font-size: 0.76rem;
          color: var(--gray-400);
          margin-top: 1px;
        }
        .testi-live-bar {
          display: flex; align-items: center; justify-content: center;
          gap: 8px; margin-top: 28px;
        }
        .testi-live-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: var(--accent-green);
          animation: pulse-live 1.6s infinite;
        }
        @keyframes pulse-live {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.4; transform: scale(0.7); }
        }
        .testi-live-text {
          font-family: 'Poppins', sans-serif;
          font-size: 0.76rem; color: var(--gray-400); font-weight: 500;
        }
      `})]})}function cm(){return i.jsxs("section",{className:"cta-section",id:"get-started",children:[i.jsx("div",{className:"container",children:i.jsxs("div",{className:"cta-inner",children:[i.jsxs("div",{className:"cta-content",children:[i.jsx("div",{className:"section-tag",style:{background:"rgba(255,255,255,0.15)",borderColor:"rgba(255,255,255,0.2)",color:"white"},children:"🚀 Get Started Today"}),i.jsxs("h2",{className:"section-title",style:{color:"white",fontFamily:"'Poppins',sans-serif"},children:["Ready to Transform",i.jsx("br",{}),i.jsx("span",{style:{color:"rgba(255,255,255,0.7)"},children:"Your Business?"})]}),i.jsx("p",{style:{fontFamily:"'Poppins',sans-serif",color:"rgba(255,255,255,0.75)",fontSize:"0.95rem",lineHeight:"1.7",maxWidth:"460px"},children:"Join 1 Crore+ Indian businesses using PraNaga. Start your 14-day free trial — no credit card, no commitments."}),i.jsxs("div",{style:{display:"flex",gap:"12px",flexWrap:"wrap",marginTop:"4px"},children:[i.jsxs("a",{href:"#",className:"cta-btn-white",children:["Start Free Trial ",i.jsx(Je,{size:15})]}),i.jsx("a",{href:"#",className:"cta-btn-ghost",children:"Schedule Demo"})]}),i.jsx("div",{style:{display:"flex",gap:"18px",flexWrap:"wrap",marginTop:"12px"},children:["No credit card required","14-day free trial","Cancel anytime"].map((e,t)=>i.jsxs("span",{style:{display:"flex",alignItems:"center",gap:"5px",fontFamily:"'Poppins',sans-serif",fontSize:"0.78rem",color:"rgba(255,255,255,0.6)"},children:[i.jsx(Js,{size:12,style:{color:"rgba(255,255,255,0.45)"}})," ",e]},t))})]}),i.jsxs("div",{className:"cta-visual",children:[i.jsx("div",{className:"cta-phone-mock",children:i.jsxs("div",{className:"phone-screen",children:[i.jsx("div",{className:"phone-header",children:i.jsx("span",{className:"phone-status",children:"9:41"})}),i.jsxs("div",{className:"phone-content",children:[i.jsxs("div",{className:"phone-card",children:[i.jsx("span",{style:{fontSize:"0.62rem",color:"#94a3b8",fontWeight:600,fontFamily:"'Poppins',sans-serif"},children:"Today's Sales"}),i.jsx("span",{style:{fontSize:"1.3rem",fontWeight:800,color:"#1e293b",fontFamily:"'Poppins',sans-serif"},children:"₹48,200"}),i.jsx("span",{style:{fontSize:"0.6rem",color:"#10b981",fontWeight:700,fontFamily:"'Poppins',sans-serif"},children:"↑ 12% vs yesterday"})]}),i.jsxs("div",{style:{display:"flex",gap:"6px"},children:[i.jsx("div",{className:"phone-mini-btn",style:{background:"#1a56db",color:"white",flex:1},children:"+ Invoice"}),i.jsx("div",{className:"phone-mini-btn",style:{background:"#f1f5f9",color:"#475569",flex:1},children:"Inventory"})]}),i.jsx("div",{className:"phone-recent",children:["Sharma Traders","Patel & Sons"].map((e,t)=>i.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"7px 0",borderBottom:t===0?"1px solid #f1f5f9":"none"},children:[i.jsx("span",{style:{fontSize:"0.65rem",fontWeight:600,color:"#334155",fontFamily:"'Poppins',sans-serif"},children:e}),i.jsx("span",{style:{fontSize:"0.62rem",fontWeight:700,color:"#10b981",fontFamily:"'Poppins',sans-serif"},children:"Paid"})]},t))})]})]})}),i.jsxs("div",{className:"app-badges",children:[i.jsxs("a",{href:"#",className:"app-badge",children:[i.jsx(as,{size:15}),i.jsxs("div",{children:[i.jsx("div",{style:{fontSize:"0.58rem",opacity:.7,fontFamily:"'Poppins',sans-serif"},children:"Get it on"}),i.jsx("div",{style:{fontSize:"0.78rem",fontWeight:700,fontFamily:"'Poppins',sans-serif"},children:"Google Play"})]})]}),i.jsxs("a",{href:"#",className:"app-badge",children:[i.jsx(as,{size:15}),i.jsxs("div",{children:[i.jsx("div",{style:{fontSize:"0.58rem",opacity:.7,fontFamily:"'Poppins',sans-serif"},children:"Download on"}),i.jsx("div",{style:{fontSize:"0.78rem",fontWeight:700,fontFamily:"'Poppins',sans-serif"},children:"App Store"})]})]})]})]})]})}),i.jsx("style",{children:`
        .cta-section {
          background: linear-gradient(135deg, var(--blue-800), var(--blue-600));
          padding: 56px 0 60px;
          position: relative; overflow: hidden;
        }
        .cta-section::before {
          content: ''; position: absolute; top: -100px; right: -100px;
          width: 450px; height: 450px;
          background: radial-gradient(circle, rgba(255,255,255,0.06), transparent);
          border-radius: 50%;
        }
        .cta-inner {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: clamp(28px, 5vw, 70px); align-items: center; position: relative; z-index: 1;
        }
        @media (max-width: 800px) { .cta-inner { grid-template-columns: 1fr; } }
        .cta-content { display: flex; flex-direction: column; gap: 14px; }
        .cta-btn-white {
          display: inline-flex; align-items: center; gap: 7px;
          background: white; color: var(--blue-600);
          padding: 12px 26px; border-radius: var(--radius-full);
          font-family: 'Poppins', sans-serif; font-weight: 700; font-size: 0.9rem;
          text-decoration: none; transition: all 0.2s;
        }
        .cta-btn-white:hover { transform: translateY(-2px); box-shadow: 0 10px 28px rgba(0,0,0,0.18); }
        .cta-btn-ghost {
          display: inline-flex; align-items: center; gap: 7px;
          background: rgba(255,255,255,0.1); color: white;
          border: 1.5px solid rgba(255,255,255,0.3);
          padding: 11px 22px; border-radius: var(--radius-full);
          font-family: 'Poppins', sans-serif; font-weight: 700; font-size: 0.9rem;
          text-decoration: none; transition: all 0.2s;
        }
        .cta-btn-ghost:hover { background: rgba(255,255,255,0.18); transform: translateY(-2px); }
        .cta-visual { display: flex; flex-direction: column; align-items: center; gap: 14px; }
        .cta-phone-mock {
          background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2);
          border-radius: 26px; padding: 7px;
          width: clamp(180px, 38%, 230px);
          animation: float 6s ease-in-out infinite;
        }
        .phone-screen { background: white; border-radius: 20px; overflow: hidden; }
        .phone-header { background: var(--gray-900); padding: 7px 14px; text-align: center; }
        .phone-status { font-size: 0.68rem; font-weight: 700; color: white; font-family: 'Poppins', sans-serif; }
        .phone-content { padding: 10px; display: flex; flex-direction: column; gap: 9px; }
        .phone-card { background: var(--blue-50); border-radius: 9px; padding: 11px; display: flex; flex-direction: column; gap: 2px; }
        .phone-mini-btn { padding: 6px 9px; border-radius: 7px; font-size: 0.65rem; font-weight: 700; text-align: center; cursor: pointer; font-family: 'Poppins', sans-serif; }
        .phone-recent { display: flex; flex-direction: column; }
        .app-badges { display: flex; gap: 9px; }
        .app-badge {
          display: flex; align-items: center; gap: 7px;
          background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.2);
          color: white; padding: 9px 14px; border-radius: var(--radius-md);
          text-decoration: none; transition: all 0.2s;
        }
        .app-badge:hover { background: rgba(255,255,255,0.2); transform: translateY(-2px); }
      `})]})}function um(){return i.jsxs("section",{className:"about-section",id:"about",children:[i.jsx("div",{className:"container",children:i.jsxs("div",{className:"about-grid",children:[i.jsxs("div",{className:"about-content",children:[i.jsx("div",{className:"section-tag",style:{fontFamily:"'Poppins',sans-serif",fontSize:"0.75rem",fontWeight:700,letterSpacing:"0.06em"},children:"🇮🇳 Our Story"}),i.jsxs("h2",{className:"section-title",style:{fontFamily:"'Poppins',sans-serif"},children:["Built for ",i.jsx("span",{children:"Bharat"})]}),i.jsx("p",{className:"about-text",children:"PraNaga was founded in 2019 in Hyderabad by a team of entrepreneurs who experienced firsthand the pain of managing billing, inventory, and GST compliance with outdated tools."}),i.jsx("p",{className:"about-text",children:"We built PraNaga with one mission: make world-class business software accessible to every Indian SME — from the kirana store owner in Tier-3 cities to the multi-outlet restaurant chain in metros."}),i.jsx("div",{className:"about-values",children:[{title:"Made in India",desc:"Designed specifically for Indian tax laws, languages, and business practices."},{title:"Privacy First",desc:"Your business data is encrypted and never shared with third parties."},{title:"Always Compliant",desc:"Our tax engine updates automatically with every GST rule change."}].map((e,t)=>i.jsxs("div",{className:"about-value",children:[i.jsx("div",{className:"value-dot"}),i.jsxs("div",{children:[i.jsx("h4",{className:"value-title",children:e.title}),i.jsx("p",{className:"value-desc",children:e.desc})]})]},t))})]}),i.jsx("div",{className:"about-numbers",children:[{num:"2019",label:"Founded"},{num:"1 Cr+",label:"SMEs Onboarded"},{num:"28+",label:"States Covered"},{num:"200+",label:"Team Members"},{num:"₹500 Cr+",label:"Invoices Processed Daily"},{num:"99.9%",label:"Uptime SLA"}].map((e,t)=>i.jsxs("div",{className:"about-num-card",children:[i.jsx("span",{className:"about-num",children:e.num}),i.jsx("span",{className:"about-num-label",children:e.label})]},t))})]})}),i.jsx("style",{children:`
        .about-section {
          padding: 52px 0 56px;
          background: var(--gray-50);
        }
        .about-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: clamp(32px, 5vw, 70px); align-items: center;
        }
        @media (max-width: 800px) { .about-grid { grid-template-columns: 1fr; } }
        .about-content { display: flex; flex-direction: column; gap: 14px; }
        .about-text {
          font-family: 'Poppins', sans-serif;
          font-size: 0.9rem; color: var(--gray-500); line-height: 1.75;
        }
        .about-values { display: flex; flex-direction: column; gap: 14px; margin-top: 4px; }
        .about-value { display: flex; gap: 12px; align-items: flex-start; }
        .value-dot {
          width: 8px; height: 8px; background: var(--blue-500);
          border-radius: 50%; flex-shrink: 0; margin-top: 6px;
        }
        .value-title { font-family: 'Poppins', sans-serif; font-size: 0.88rem; font-weight: 700; color: var(--gray-800); margin-bottom: 2px; }
        .value-desc  { font-family: 'Poppins', sans-serif; font-size: 0.8rem; color: var(--gray-500); line-height: 1.6; }
        .about-numbers {
          display: grid; grid-template-columns: repeat(2, 1fr);
          gap: clamp(10px, 1.2vw, 16px);
        }
        .about-num-card {
          background: white; border: 1px solid var(--gray-200);
          border-radius: var(--radius-lg);
          padding: clamp(16px, 2vw, 24px) clamp(12px, 1.5vw, 20px);
          display: flex; flex-direction: column; gap: 3px;
          transition: all 0.22s ease;
        }
        .about-num-card:hover { border-color: var(--blue-200); box-shadow: var(--shadow-md); transform: translateY(-2px); }
        .about-num {
          font-family: 'Poppins', sans-serif;
          font-size: clamp(1.2rem, 2vw, 1.7rem);
          font-weight: 800; color: var(--blue-500);
        }
        .about-num-label {
          font-family: 'Poppins', sans-serif;
          font-size: 0.75rem; color: var(--gray-400); font-weight: 500;
        }
      `})]})}const Fu=[{q:"Is PraNaga really free to start?",a:"Yes! PraNaga offers a 14-day free trial with full access to all features — no credit card required. After the trial, choose from our flexible plans starting at just ₹499/year.",cat:"Pricing"},{q:"Does PraNaga work offline?",a:"Absolutely. PraNaga's desktop and mobile apps work fully offline. You can create invoices, manage inventory, and record expenses without internet. All data auto-syncs the moment you're back online.",cat:"Technical"},{q:"Is PraNaga 100% GST compliant?",a:"Yes — PraNaga is fully GST compliant and supports all invoice types: B2B, B2C, exports, reverse charge, and more. It auto-calculates CGST, SGST, and IGST, and generates GSTR-1 and GSTR-3B reports in the correct format.",cat:"GST"},{q:"Can I manage multiple businesses from one account?",a:"Yes! PraNaga lets you manage unlimited businesses under a single login. Switch between them in one tap — perfect for CAs, franchises, and business owners with multiple outlets.",cat:"Account"},{q:"How safe is my business data?",a:"Your data is protected with AES-256 encryption (bank-grade security), role-based access control, two-factor authentication, and daily encrypted cloud backups. We are ISO 27001 certified and never share your data with third parties.",cat:"Security"},{q:"Which devices and platforms does PraNaga support?",a:"PraNaga runs on Android smartphones & tablets, iPhone & iPad (iOS), Windows desktop/laptop, and via web browser. Your data stays perfectly in sync across all your devices in real-time.",cat:"Technical"},{q:"Can I send invoices directly on WhatsApp?",a:"Yes! With one tap, PraNaga shares a beautiful PDF invoice directly through WhatsApp, Email, or SMS. Customers can pay directly via a UPI link embedded in the invoice.",cat:"Features"},{q:"How do I migrate my existing data to PraNaga?",a:"We make migration easy. Import your customer list, product catalog, and opening stock from Excel/CSV files. Our onboarding team provides free 1-on-1 help to get you set up within a day.",cat:"Getting Started"}],dm=["All",...new Set(Fu.map(e=>e.cat))],li={Pricing:"#1a56db",Technical:"#7c3aed",GST:"#059669",Account:"#d97706",Security:"#dc2626",Features:"#0891b2","Getting Started":"#10b981"};function pm(){const[e,t]=b.useState(null),[n,r]=b.useState("All"),[a,s]=b.useState(""),o=Fu.filter(l=>{const c=n==="All"||l.cat===n,p=!a||l.q.toLowerCase().includes(a.toLowerCase())||l.a.toLowerCase().includes(a.toLowerCase());return c&&p});return i.jsxs("section",{className:"faq-section",id:"faq",children:[i.jsxs("div",{className:"container",children:[i.jsxs("div",{className:"faq-header",children:[i.jsxs("div",{className:"section-tag",children:[i.jsx(pa,{size:12})," Frequently Asked"]}),i.jsxs("h2",{className:"section-title",children:["Got Questions? ",i.jsx("span",{children:"We've Got Answers."})]}),i.jsx("p",{className:"section-sub",style:{margin:"0 auto"},children:"Everything you need to know about PraNaga — straight and simple."})]}),i.jsxs("div",{className:"faq-search-wrap",children:[i.jsx(rr,{size:16,className:"faq-search-icon"}),i.jsx("input",{type:"text",className:"faq-search",placeholder:"Search questions...",value:a,onChange:l=>s(l.target.value)})]}),i.jsx("div",{className:"faq-cats",children:dm.map(l=>i.jsx("button",{className:`faq-cat-btn ${n===l?"faq-cat-active":""}`,style:n===l&&l!=="All"?{background:li[l],borderColor:li[l]}:{},onClick:()=>r(l),children:l},l))}),i.jsx("div",{className:"faq-list",children:o.length===0?i.jsxs("div",{className:"faq-empty",children:[i.jsx("span",{children:"🔍"}),i.jsx("p",{children:"No questions found. Try a different search or category."})]}):o.map((l,c)=>{const p=e===c,x=li[l.cat]||"#1a56db";return i.jsxs("div",{className:`faq-item ${p?"faq-item-open":""}`,style:p?{"--faq-color":x}:{},children:[i.jsxs("button",{className:"faq-q",onClick:()=>t(p?null:c),"aria-expanded":p,children:[i.jsx("span",{className:"faq-q-text",children:l.q}),i.jsxs("div",{className:"faq-q-right",children:[i.jsx("span",{className:"faq-cat-tag",style:{background:`${x}18`,color:x},children:l.cat}),i.jsx("span",{className:"faq-chevron-wrap",children:i.jsx(rs,{size:18,className:`faq-chevron ${p?"faq-chevron-open":""}`,strokeWidth:2.5})})]})]}),p&&i.jsx("div",{className:"faq-a",children:i.jsx("p",{children:l.a})})]},c)})}),i.jsxs("div",{className:"faq-bottom",children:[i.jsx("p",{children:"Still have questions?"}),i.jsx("a",{href:"mailto:support@pranaga.in",className:"faq-contact-btn",children:"💬 Chat with our Expert"})]})]}),i.jsx("style",{children:`
        .faq-section {
          padding: 52px 0 56px;
          background: white;
          font-family: 'Poppins', sans-serif;
        }
        .faq-header {
          text-align: center;
          margin-bottom: clamp(32px, 5vw, 52px);
        }

        .faq-search-wrap {
          position: relative;
          max-width: 500px;
          margin: 0 auto 28px;
        }
        .faq-search-icon {
          position: absolute;
          left: 16px; top: 50%;
          transform: translateY(-50%);
          color: var(--gray-400);
        }
        .faq-search {
          width: 100%;
          padding: 13px 16px 13px 44px;
          border: 1.5px solid var(--gray-200);
          border-radius: var(--radius-full);
          font-size: 0.92rem;
          font-family: 'Poppins', sans-serif;
          color: var(--gray-800);
          outline: none;
          transition: border-color 0.2s ease;
          background: var(--gray-50);
        }
        .faq-search:focus { border-color: var(--blue-400); background: white; box-shadow: 0 0 0 3px rgba(26,86,219,0.08); }

        .faq-cats {
          display: flex; flex-wrap: wrap; gap: 8px; justify-content: center;
          margin-bottom: 36px;
        }
        .faq-cat-btn {
          padding: 7px 18px;
          border-radius: var(--radius-full);
          border: 1.5px solid var(--gray-200);
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--gray-600);
          background: var(--gray-50);
          cursor: pointer;
          transition: all 0.2s ease;
          font-family: 'Poppins', sans-serif;
        }
        .faq-cat-btn:hover { border-color: var(--gray-300); background: white; }
        .faq-cat-active { color: white !important; box-shadow: 0 4px 12px rgba(0,0,0,0.15); }
        .faq-cat-btn.faq-cat-active:first-child {
          background: var(--blue-500) !important;
          border-color: var(--blue-500) !important;
        }

        .faq-list { display: flex; flex-direction: column; gap: 8px; max-width: 800px; margin: 0 auto; }

        .faq-item {
          border: 1.5px solid var(--gray-200);
          border-radius: var(--radius-lg);
          overflow: hidden;
          transition: all 0.28s ease;
          background: white;
        }
        .faq-item:hover { border-color: var(--gray-300); box-shadow: 0 4px 16px rgba(0,0,0,0.06); }
        .faq-item-open {
          border-color: var(--faq-color) !important;
          box-shadow: 0 6px 24px rgba(0,0,0,0.08) !important;
        }

        .faq-q {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 18px 20px;
          background: none;
          border: none;
          cursor: pointer;
          text-align: left;
          font-family: 'Poppins', sans-serif;
          transition: background 0.2s ease;
        }
        .faq-q:hover { background: var(--gray-50); }
        .faq-item-open .faq-q { background: var(--gray-50); }
        .faq-q-text {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--gray-800);
          line-height: 1.45;
          flex: 1;
        }
        .faq-item-open .faq-q-text { color: var(--faq-color); }
        .faq-q-right {
          display: flex; align-items: center; gap: 10px; flex-shrink: 0;
        }
        .faq-cat-tag {
          font-size: 0.68rem;
          font-weight: 700;
          padding: 3px 10px;
          border-radius: var(--radius-full);
          letter-spacing: 0.04em;
          white-space: nowrap;
          font-family: 'Poppins', sans-serif;
        }
        @media (max-width: 520px) { .faq-cat-tag { display: none; } }
        .faq-chevron-wrap {
          width: 30px; height: 30px;
          background: var(--gray-100);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          transition: background 0.2s ease;
        }
        .faq-item-open .faq-chevron-wrap { background: var(--faq-color); }
        .faq-chevron {
          color: var(--gray-500);
          transition: transform 0.28s cubic-bezier(0.4,0,0.2,1);
        }
        .faq-item-open .faq-chevron { color: white; }
        .faq-chevron-open { transform: rotate(180deg); }

        .faq-a {
          padding: 0 20px 18px 20px;
          animation: fadeInUp 0.22s ease;
        }
        .faq-a p {
          font-size: 0.9rem;
          color: var(--gray-600);
          line-height: 1.8;
          font-family: 'Poppins', sans-serif;
        }

        .faq-empty {
          text-align: center;
          padding: 48px 20px;
          display: flex; flex-direction: column; align-items: center; gap: 12px;
        }
        .faq-empty span { font-size: 2rem; }
        .faq-empty p { font-size: 0.92rem; color: var(--gray-400); font-family: 'Poppins', sans-serif; }

        .faq-bottom {
          text-align: center;
          margin-top: 48px;
          display: flex; flex-direction: column; align-items: center; gap: 14px;
        }
        .faq-bottom p {
          font-size: 0.95rem;
          color: var(--gray-500);
          font-family: 'Poppins', sans-serif;
        }
        .faq-contact-btn {
          display: inline-flex; align-items: center; gap: 8px;
          background: var(--blue-500);
          color: white;
          padding: 12px 28px;
          border-radius: var(--radius-full);
          font-size: 0.92rem;
          font-weight: 700;
          text-decoration: none;
          transition: all 0.22s ease;
          font-family: 'Poppins', sans-serif;
          box-shadow: 0 6px 22px rgba(26,86,219,0.28);
        }
        .faq-contact-btn:hover { background: var(--blue-400); transform: translateY(-2px); }
      `})]})}const ci=[{emoji:"😐",label:"Meh",score:1,color:"#94a3b8"},{emoji:"🙂",label:"Okay",score:2,color:"#f59e0b"},{emoji:"😊",label:"Good",score:3,color:"#10b981"},{emoji:"🤩",label:"Loved it!",score:4,color:"#1a56db"}],fm=["⚡ Super Fast","🎯 Accurate GST","📱 Easy to Use","💡 Smart Features","🔒 Secure","📊 Great Reports"];function mm(){var f,d;const[e,t]=b.useState(null),[n,r]=b.useState(null),[a,s]=b.useState(0),[o,l]=b.useState(0),[c,p]=b.useState([]),[x,h]=b.useState(!1),[m,g]=b.useState(""),v=u=>{p(w=>w.includes(u)?w.filter(y=>y!==u):[...w,u])},k=()=>{o===0&&!n||h(!0)},S=a||o;return x?i.jsxs("section",{className:"fb-section",children:[i.jsx("div",{className:"container",children:i.jsxs("div",{className:"fb-success",children:[i.jsx("div",{className:"fb-success-icon",children:i.jsx(Nf,{size:32,fill:"white",color:"white"})}),i.jsx("h2",{className:"fb-success-title",children:"Thank You! 🎉"}),i.jsx("p",{className:"fb-success-msg",children:"Your feedback helps us build a better PraNaga for every Indian business. We truly appreciate it!"}),i.jsxs("div",{className:"fb-success-badges",children:[i.jsxs("span",{children:["⭐ ",o,".0 / 5.0"]}),n&&i.jsxs("span",{children:[(f=ci.find(u=>u.score===n))==null?void 0:f.emoji," ",(d=ci.find(u=>u.score===n))==null?void 0:d.label]})]})]})}),i.jsx("style",{children:ml})]}):i.jsxs("section",{className:"fb-section",id:"feedback",children:[i.jsx("div",{className:"container",children:i.jsxs("div",{className:"fb-wrapper",children:[i.jsxs("div",{className:"fb-left",children:[i.jsxs("div",{className:"section-tag",children:[i.jsx(Ff,{size:12})," Share Your Experience"]}),i.jsxs("h2",{className:"fb-title",children:["How Useful is",i.jsx("br",{}),i.jsx("span",{children:"PraNaga"})," for",i.jsx("br",{}),"Your Business?"]}),i.jsx("p",{className:"fb-subtitle",children:"Your honest feedback shapes every feature we build next. Takes only 30 seconds."}),i.jsxs("div",{className:"fb-avg",children:[i.jsx("div",{className:"fb-avg-stars",children:[1,2,3,4,5].map(u=>i.jsx(fn,{size:20,fill:u<=4?"#f59e0b":"none",color:"#f59e0b",strokeWidth:1.5},u))}),i.jsxs("div",{className:"fb-avg-info",children:[i.jsx("span",{className:"fb-avg-num",children:"4.42"}),i.jsx("span",{className:"fb-avg-label",children:"Average from 32,318 businesses"})]})]})]}),i.jsxs("div",{className:"fb-right",children:[i.jsxs("div",{className:"fb-block",children:[i.jsx("p",{className:"fb-block-label",children:"Rate your experience"}),i.jsxs("div",{className:"fb-stars",children:[[1,2,3,4,5].map(u=>i.jsx("button",{className:`fb-star-btn ${u<=S?"fb-star-lit":""}`,onMouseEnter:()=>s(u),onMouseLeave:()=>s(0),onClick:()=>l(u),children:i.jsx(fn,{size:36,fill:u<=S?"#f59e0b":"none",color:u<=S?"#f59e0b":"#cbd5e1",strokeWidth:1.5})},u)),S>0&&i.jsx("span",{className:"fb-star-label",children:["","Poor","Fair","Good","Very Good","Excellent!"][S]})]})]}),i.jsxs("div",{className:"fb-block",children:[i.jsx("p",{className:"fb-block-label",children:"How did PraNaga make you feel?"}),i.jsx("div",{className:"fb-reactions",children:ci.map(u=>i.jsxs("button",{className:`fb-reaction ${n===u.score?"fb-reaction-active":""}`,style:n===u.score?{"--r-color":u.color}:{},onMouseEnter:()=>t(u.score),onMouseLeave:()=>t(null),onClick:()=>r(u.score),children:[i.jsx("span",{className:"fb-reaction-emoji",style:{transform:e===u.score||n===u.score?"scale(1.25)":"scale(1)"},children:u.emoji}),i.jsx("span",{className:"fb-reaction-label",style:n===u.score?{color:u.color,fontWeight:700}:{},children:u.label})]},u.score))})]}),i.jsxs("div",{className:"fb-block",children:[i.jsx("p",{className:"fb-block-label",children:"What did you love? (optional)"}),i.jsx("div",{className:"fb-tags",children:fm.map(u=>i.jsx("button",{className:`fb-tag ${c.includes(u)?"fb-tag-active":""}`,onClick:()=>v(u),children:u},u))})]}),i.jsxs("div",{className:"fb-block",children:[i.jsx("p",{className:"fb-block-label",children:"Any suggestions? (optional)"}),i.jsx("textarea",{className:"fb-textarea",placeholder:"Tell us what you'd love to see improved or added...",value:m,onChange:u=>g(u.target.value),rows:2})]}),i.jsxs("button",{className:`fb-submit ${o>0||n?"fb-submit-ready":""}`,onClick:k,disabled:o===0&&!n,children:[i.jsx(xn,{size:16,strokeWidth:2.5}),"Submit Feedback"]})]})]})}),i.jsx("style",{children:ml})]})}const ml=`
  .fb-section {
    padding: 52px 0 56px;
    background: linear-gradient(160deg, #f0f4ff 0%, #fafbff 60%, #f8fafc 100%);
    font-family: 'Poppins', sans-serif;
  }
  .fb-wrapper {
    display: grid;
    grid-template-columns: 1fr 1.4fr;
    gap: clamp(40px, 6vw, 80px);
    align-items: flex-start;
  }
  @media (max-width: 860px) { .fb-wrapper { grid-template-columns: 1fr; } }

  .fb-left { display: flex; flex-direction: column; gap: 20px; }
  .fb-title {
    font-family: 'Poppins', sans-serif;
    font-size: clamp(1.7rem, 3vw, 2.4rem);
    font-weight: 800;
    color: var(--gray-900);
    line-height: 1.15;
  }
  .fb-title span { color: var(--blue-500); }
  .fb-subtitle {
    font-size: 0.95rem;
    color: var(--gray-500);
    line-height: 1.7;
    font-family: 'Poppins', sans-serif;
  }
  .fb-avg {
    display: flex;
    align-items: center;
    gap: 14px;
    background: white;
    border: 1px solid var(--gray-200);
    border-radius: var(--radius-lg);
    padding: 16px 20px;
    box-shadow: var(--shadow-sm);
  }
  .fb-avg-stars { display: flex; gap: 2px; }
  .fb-avg-num {
    font-family: 'Poppins', sans-serif;
    font-size: 1.6rem;
    font-weight: 800;
    color: var(--gray-900);
    display: block;
  }
  .fb-avg-label { font-size: 0.75rem; color: var(--gray-400); display: block; font-family: 'Poppins', sans-serif; }

  /* Right form */
  .fb-right {
    background: white;
    border: 1px solid var(--gray-200);
    border-radius: var(--radius-xl);
    padding: clamp(24px, 4vw, 36px);
    box-shadow: 0 8px 40px rgba(0,0,0,0.08);
    display: flex;
    flex-direction: column;
    gap: 22px;
  }
  .fb-block { display: flex; flex-direction: column; gap: 10px; }
  .fb-block-label {
    font-size: 0.88rem;
    font-weight: 700;
    color: var(--gray-700);
    font-family: 'Poppins', sans-serif;
  }

  .fb-stars { display: flex; align-items: center; gap: 4px; }
  .fb-star-btn { background: none; border: none; cursor: pointer; padding: 4px; transition: transform 0.2s cubic-bezier(0.34,1.56,0.64,1); }
  .fb-star-btn:hover, .fb-star-lit { transform: scale(1.12); }
  .fb-star-label {
    font-size: 0.85rem;
    font-weight: 700;
    color: var(--blue-500);
    margin-left: 6px;
    font-family: 'Poppins', sans-serif;
    animation: fadeInUp 0.2s ease;
  }

  .fb-reactions { display: flex; gap: 8px; }
  .fb-reaction {
    flex: 1; display: flex; flex-direction: column; align-items: center; gap: 5px;
    padding: 12px 8px;
    border: 1.5px solid var(--gray-200);
    border-radius: var(--radius-md);
    background: var(--gray-50);
    cursor: pointer;
    transition: all 0.22s ease;
    font-family: 'Poppins', sans-serif;
  }
  .fb-reaction:hover { border-color: var(--gray-300); background: white; }
  .fb-reaction-active {
    border-color: var(--r-color) !important;
    background: white !important;
    box-shadow: 0 4px 16px rgba(0,0,0,0.08);
  }
  .fb-reaction-emoji { font-size: 1.5rem; transition: transform 0.25s cubic-bezier(0.34,1.56,0.64,1); display: block; }
  .fb-reaction-label { font-size: 0.7rem; color: var(--gray-500); font-weight: 600; }

  .fb-tags { display: flex; flex-wrap: wrap; gap: 8px; }
  .fb-tag {
    padding: 6px 14px;
    border: 1.5px solid var(--gray-200);
    border-radius: var(--radius-full);
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--gray-600);
    background: var(--gray-50);
    cursor: pointer;
    transition: all 0.2s ease;
    font-family: 'Poppins', sans-serif;
  }
  .fb-tag:hover { border-color: var(--blue-300); color: var(--blue-500); background: var(--blue-50); }
  .fb-tag-active {
    background: var(--blue-500) !important;
    color: white !important;
    border-color: var(--blue-500) !important;
    box-shadow: 0 4px 12px rgba(26,86,219,0.25);
  }

  .fb-textarea {
    width: 100%;
    padding: 12px 14px;
    border: 1.5px solid var(--gray-200);
    border-radius: var(--radius-md);
    font-size: 0.88rem;
    font-family: 'Poppins', sans-serif;
    color: var(--gray-800);
    resize: none;
    outline: none;
    transition: border-color 0.2s ease;
    line-height: 1.6;
  }
  .fb-textarea:focus { border-color: var(--blue-400); box-shadow: 0 0 0 3px rgba(26,86,219,0.08); }

  .fb-submit {
    width: 100%;
    display: flex; align-items: center; justify-content: center; gap: 8px;
    padding: 13px;
    border-radius: var(--radius-full);
    font-size: 0.95rem;
    font-weight: 700;
    font-family: 'Poppins', sans-serif;
    background: var(--gray-200);
    color: var(--gray-400);
    border: none;
    cursor: not-allowed;
    transition: all 0.3s ease;
  }
  .fb-submit-ready {
    background: var(--blue-500) !important;
    color: white !important;
    cursor: pointer !important;
    box-shadow: 0 6px 22px rgba(26,86,219,0.3);
  }
  .fb-submit-ready:hover { background: var(--blue-400) !important; transform: translateY(-2px); }

  /* Success State */
  .fb-success {
    display: flex; flex-direction: column; align-items: center; gap: 20px;
    text-align: center; padding: 60px 20px;
    animation: fadeInUp 0.5s ease;
  }
  .fb-success-icon {
    width: 72px; height: 72px;
    background: linear-gradient(135deg, var(--blue-500), var(--blue-400));
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    animation: scaleIn 0.5s cubic-bezier(0.34,1.56,0.64,1);
    box-shadow: 0 12px 36px rgba(26,86,219,0.35);
  }
  .fb-success-title {
    font-family: 'Poppins', sans-serif;
    font-size: 2rem; font-weight: 800; color: var(--gray-900);
  }
  .fb-success-msg {
    font-size: 1rem; color: var(--gray-500); max-width: 460px; line-height: 1.7;
    font-family: 'Poppins', sans-serif;
  }
  .fb-success-badges {
    display: flex; gap: 12px; flex-wrap: wrap; justify-content: center;
  }
  .fb-success-badges span {
    background: var(--blue-50);
    border: 1px solid var(--blue-200);
    color: var(--blue-600);
    padding: 6px 16px;
    border-radius: var(--radius-full);
    font-size: 0.88rem;
    font-weight: 700;
    font-family: 'Poppins', sans-serif;
  }
`,hm={Product:["GST Billing","Inventory","POS System","E-Invoice","Payments","Analytics"],Solutions:["Retail","Supermarket","Restaurant","Pharmacy","Clothing"],Company:["About Us","Careers","Blog","Press Kit","Partner Program","Contact"],Legal:["Privacy Policy","Terms of Service","Refund Policy","Cookie Policy","GDPR Compliance","Security"]};function gm(){return i.jsxs("footer",{className:"site-footer",children:[i.jsxs("div",{className:"container",children:[i.jsxs("div",{className:"footer-top",children:[i.jsxs("div",{className:"footer-brand",children:[i.jsxs("div",{className:"footer-logo",children:[i.jsx("div",{className:"logo-icon-sm",children:i.jsx(xn,{size:16,strokeWidth:2.5})}),i.jsxs("span",{className:"footer-logo-text",children:["Pra",i.jsx("span",{children:"Naga"})]})]}),i.jsx("p",{className:"footer-tagline",children:"Smart Billing & Inventory Platform for Indian Businesses. GST compliant, built for Bharat."}),i.jsxs("div",{className:"footer-contact",children:[i.jsxs("a",{href:"tel:+918001234567",className:"contact-link",children:[i.jsx(_u,{size:14})," +91 800 123 4567"]}),i.jsxs("a",{href:"mailto:support@pranaga.in",className:"contact-link",children:[i.jsx(zf,{size:14})," support@pranaga.in"]}),i.jsxs("span",{className:"contact-link",children:[i.jsx(Iu,{size:14})," Hyderabad, Telangana, India"]})]}),i.jsx("div",{className:"footer-social",children:[Bf,Cf,$f,Sf].map((e,t)=>i.jsx("a",{href:"#",className:"social-btn","aria-label":["Twitter","LinkedIn","YouTube","Instagram"][t],children:i.jsx(e,{size:16,strokeWidth:1.8})},t))})]}),Object.entries(hm).map(([e,t])=>i.jsxs("div",{className:"footer-col",children:[i.jsx("h4",{className:"footer-col-title",children:e}),i.jsx("ul",{className:"footer-links",children:t.map((n,r)=>i.jsx("li",{children:i.jsx("a",{href:"#",className:"footer-link",onClick:a=>a.preventDefault(),children:n})},r))})]},e))]}),i.jsxs("div",{className:"footer-bottom",children:[i.jsxs("div",{className:"footer-bottom-left",children:[i.jsx("p",{children:"© 2025 PraNaga Technologies Pvt. Ltd. All rights reserved."}),i.jsx("p",{className:"footer-legal-note",children:"PraNaga™ and the PraNaga logo are registered trademarks of PraNaga Technologies Pvt. Ltd. All product names, logos, and brands are property of their respective owners. PraNaga is not affiliated with GSTN or any government portal. Use of this software is subject to our Terms of Service."})]}),i.jsxs("div",{className:"footer-bottom-right",children:[i.jsx("span",{className:"footer-cert",children:"🔒 ISO 27001"}),i.jsx("span",{className:"footer-cert",children:"✅ GST Ready"}),i.jsx("span",{className:"footer-cert",children:"🇮🇳 Made in India"})]})]})]}),i.jsx("style",{children:`
        .site-footer {
          background: var(--gray-900);
          color: var(--gray-300);
          padding: clamp(48px, 6vw, 80px) 0 0;
          font-family: 'Poppins', sans-serif;
        }
        .footer-top {
          display: grid;
          grid-template-columns: 1.8fr repeat(4, 1fr);
          gap: clamp(24px, 3vw, 48px);
          padding-bottom: 48px;
          border-bottom: 1px solid var(--gray-800);
        }
        @media (max-width: 1100px) { .footer-top { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 600px) { .footer-top { grid-template-columns: 1fr; } }

        .footer-brand { display: flex; flex-direction: column; gap: 16px; }
        .footer-logo {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .logo-icon-sm {
          width: 32px; height: 32px;
          background: var(--blue-500);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }
        .footer-logo-text {
          font-family: 'Poppins', sans-serif;
          font-size: 1.2rem;
          font-weight: 800;
          color: white;
        }
        .footer-logo-text span { color: var(--blue-400); }
        .footer-tagline {
          font-size: 0.88rem;
          color: var(--gray-400);
          line-height: 1.75;
          max-width: 260px;
          font-family: 'Poppins', sans-serif;
        }
        .footer-contact {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .contact-link {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.85rem;
          color: var(--gray-400);
          text-decoration: none;
          transition: color var(--transition);
          font-family: 'Poppins', sans-serif;
        }
        .contact-link:hover { color: var(--blue-400); }
        .contact-link svg { color: var(--blue-500); flex-shrink: 0; }
        .footer-social {
          display: flex;
          gap: 8px;
        }
        .social-btn {
          width: 36px; height: 36px;
          background: var(--gray-800);
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--gray-400);
          transition: all var(--transition);
          text-decoration: none;
        }
        .social-btn:hover {
          background: var(--blue-600);
          color: white;
          transform: translateY(-2px);
        }

        .footer-col { display: flex; flex-direction: column; gap: 16px; }
        .footer-col-title {
          font-size: 0.82rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: white;
          font-family: 'Poppins', sans-serif;
        }
        .footer-links { display: flex; flex-direction: column; gap: 8px; }
        .footer-link {
          font-size: 0.88rem;
          color: var(--gray-400);
          text-decoration: none;
          transition: color var(--transition);
          display: inline-block;
          font-family: 'Poppins', sans-serif;
          line-height: 1.6;
        }
        .footer-link:hover { color: var(--blue-400); transform: translateX(2px); }

        .footer-bottom {
          padding: 24px 0;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
        }
        .footer-bottom-left { display: flex; flex-direction: column; gap: 8px; }
        .footer-bottom-left p {
          font-size: 0.85rem;
          color: var(--gray-500);
          font-family: 'Poppins', sans-serif;
        }
        .footer-legal-note {
          font-size: 0.75rem !important;
          color: var(--gray-600) !important;
          max-width: 600px;
          line-height: 1.65;
          font-family: 'Poppins', sans-serif;
        }
        .footer-bottom-right {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          align-items: center;
        }
        .footer-cert {
          font-size: 0.78rem;
          color: var(--gray-500);
          background: var(--gray-800);
          padding: 4px 12px;
          border-radius: var(--radius-full);
          white-space: nowrap;
          font-family: 'Poppins', sans-serif;
        }
      `})]})}const xm=[{code:"+91",flag:"🇮🇳",name:"India"},{code:"+1",flag:"🇺🇸",name:"USA"},{code:"+44",flag:"🇬🇧",name:"UK"},{code:"+971",flag:"🇦🇪",name:"UAE"},{code:"+65",flag:"🇸🇬",name:"Singapore"},{code:"+61",flag:"🇦🇺",name:"Australia"},{code:"+49",flag:"🇩🇪",name:"Germany"},{code:"+33",flag:"🇫🇷",name:"France"},{code:"+81",flag:"🇯🇵",name:"Japan"},{code:"+86",flag:"🇨🇳",name:"China"}];function ym(e){return/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)}function vm(e){return/^\d{7,15}$/.test(e.replace(/\s/g,""))}function wm(e){return e.length>=8&&/[A-Z]/.test(e)&&/\d/.test(e)}function bm({isOpen:e,onClose:t}){const[n,r]=b.useState("login"),[a,s]=b.useState(!1),[o,l]=b.useState(!1),[c,p]=b.useState(!1),[x,h]=b.useState(!1),[m,g]=b.useState({}),[v,k]=b.useState({email:"",password:""}),[S,f]=b.useState({firstName:"",lastName:"",email:"",countryCode:"+91",phone:"",password:"",confirmPassword:"",gender:""});b.useEffect(()=>(e?(document.body.style.overflow="hidden",h(!1),p(!1),g({})):document.body.style.overflow="",()=>{document.body.style.overflow=""}),[e]),b.useEffect(()=>{const N=M=>{M.key==="Escape"&&t()};return document.addEventListener("keydown",N),()=>document.removeEventListener("keydown",N)},[t]);const d=N=>g(M=>({...M,[N]:!0})),u={firstName:S.firstName.trim()?"":"First name is required",lastName:S.lastName.trim()?"":"Last name is required",email:S.email.trim()?ym(S.email)?"":"Enter a valid email address":"Email is required",phone:S.phone.trim()?vm(S.phone)?"":"Enter a valid mobile number":"Mobile number is required",password:S.password?wm(S.password)?"":"Min 8 chars, 1 uppercase letter & 1 number":"Password is required",confirmPassword:S.confirmPassword?S.confirmPassword!==S.password?"Passwords do not match":"":"Please confirm your password",gender:S.gender?"":"Please select a gender"},w=Object.values(u).every(N=>!N),y={email:v.email.trim()?"":"Email is required",password:v.password?"":"Password is required"},P=Object.values(y).every(N=>!N),C=N=>{N.preventDefault(),g({lemail:!0,lpassword:!0}),P&&(p(!0),setTimeout(()=>{p(!1),h(!0),setTimeout(t,1800)},1400))},T=N=>{N.preventDefault(),g(Object.fromEntries(Object.keys(u).map(M=>[M,!0]))),w&&(p(!0),setTimeout(()=>{p(!1),h(!0),setTimeout(t,1800)},1400))};return e?i.jsxs("div",{className:"modal-overlay",onClick:N=>N.target===N.currentTarget&&t(),children:[i.jsxs("div",{className:"modal-container",role:"dialog","aria-modal":"true","aria-label":"Login to PraNaga",children:[i.jsx("button",{className:"modal-close",onClick:t,"aria-label":"Close",children:i.jsx(At,{size:18})}),i.jsxs("div",{className:"modal-left",children:[i.jsxs("div",{className:"modal-brand",children:[i.jsx("div",{className:"modal-logo-icon",children:i.jsx(xn,{size:22,strokeWidth:2.5})}),i.jsxs("span",{className:"modal-logo-text",children:["Pra",i.jsx("span",{children:"Naga"})]})]}),i.jsxs("h2",{className:"modal-left-title",children:["Welcome Back to",i.jsx("br",{}),"India's Best Billing Platform"]}),i.jsx("ul",{className:"modal-perks",children:["Instant GST invoices & E-way bills","Real-time inventory tracking","UPI & card payment collection","Works on mobile, desktop & offline"].map((N,M)=>i.jsxs("li",{className:"modal-perk",children:[i.jsx("span",{className:"perk-dot"}),N]},M))}),i.jsxs("div",{className:"modal-trusted",children:[i.jsx("span",{children:"Trusted by"}),i.jsx("strong",{children:"1 Cr+"}),i.jsx("span",{children:"businesses"})]})]}),i.jsx("div",{className:"modal-right",children:x?i.jsxs("div",{className:"modal-success",children:[i.jsx("div",{className:"success-icon",children:"✓"}),i.jsx("h3",{children:n==="login"?"Welcome back!":"Account created!"}),i.jsx("p",{children:"Redirecting to your dashboard…"})]}):i.jsxs(i.Fragment,{children:[i.jsxs("div",{className:"modal-tabs",children:[i.jsx("button",{className:`modal-tab${n==="login"?" active":""}`,onClick:()=>{r("login"),g({})},children:"Sign In"}),i.jsx("button",{className:`modal-tab${n==="signup"?" active":""}`,onClick:()=>{r("signup"),g({})},children:"Create Account"})]}),n==="login"?i.jsxs("form",{className:"modal-form",onSubmit:C,noValidate:!0,children:[i.jsxs("div",{className:"form-group",children:[i.jsx("label",{className:"form-label",children:"Email"}),i.jsx("input",{type:"email",className:`form-input${m.lemail&&y.email?" input-error":""}`,placeholder:"email@company.com",value:v.email,onChange:N=>k({...v,email:N.target.value}),onBlur:()=>d("lemail")}),m.lemail&&y.email&&i.jsx("span",{className:"error-msg",children:y.email})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{className:"form-label",children:"Password"}),i.jsxs("div",{className:"password-wrap",children:[i.jsx("input",{type:a?"text":"password",className:`form-input${m.lpassword&&y.password?" input-error":""}`,placeholder:"••••••••",value:v.password,onChange:N=>k({...v,password:N.target.value}),onBlur:()=>d("lpassword")}),i.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>s(!a),"aria-label":a?"Hide password":"Show password",children:a?i.jsx(ai,{size:16}):i.jsx(ii,{size:16})})]}),m.lpassword&&y.password&&i.jsx("span",{className:"error-msg",children:y.password})]}),i.jsx("a",{href:"#",className:"forgot-link",onClick:N=>N.preventDefault(),children:"Forgot password?"}),i.jsx("button",{type:"submit",className:`modal-submit${c?" loading":""}`,disabled:c,children:c?i.jsx("span",{className:"spinner"}):i.jsxs(i.Fragment,{children:[i.jsx("span",{children:"Sign In"}),i.jsx(Je,{size:16,strokeWidth:2.5})]})}),i.jsx("div",{className:"modal-divider",children:i.jsx("span",{children:"or continue with"})}),i.jsxs("button",{type:"button",className:"google-btn",onClick:()=>{},children:[i.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",children:[i.jsx("path",{fill:"#4285F4",d:"M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"}),i.jsx("path",{fill:"#34A853",d:"M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"}),i.jsx("path",{fill:"#FBBC05",d:"M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"}),i.jsx("path",{fill:"#EA4335",d:"M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"})]}),"Continue with Google"]})]}):i.jsxs("form",{className:"modal-form",onSubmit:T,noValidate:!0,children:[i.jsxs("div",{className:"form-row",children:[i.jsxs("div",{className:"form-group",children:[i.jsx("label",{className:"form-label",children:"First Name"}),i.jsx("input",{type:"text",className:`form-input${m.firstName&&u.firstName?" input-error":""}`,placeholder:"Rajesh",value:S.firstName,onChange:N=>f({...S,firstName:N.target.value}),onBlur:()=>d("firstName")}),m.firstName&&u.firstName&&i.jsx("span",{className:"error-msg",children:u.firstName})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{className:"form-label",children:"Last Name"}),i.jsx("input",{type:"text",className:`form-input${m.lastName&&u.lastName?" input-error":""}`,placeholder:"Sharma",value:S.lastName,onChange:N=>f({...S,lastName:N.target.value}),onBlur:()=>d("lastName")}),m.lastName&&u.lastName&&i.jsx("span",{className:"error-msg",children:u.lastName})]})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{className:"form-label",children:"Email"}),i.jsx("input",{type:"email",className:`form-input${m.email&&u.email?" input-error":""}`,placeholder:"email@company.com",value:S.email,onChange:N=>f({...S,email:N.target.value}),onBlur:()=>d("email")}),m.email&&u.email&&i.jsx("span",{className:"error-msg",children:u.email})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{className:"form-label",children:"Mobile Number"}),i.jsxs("div",{className:"phone-wrap",children:[i.jsx("select",{className:"country-code-select",value:S.countryCode,onChange:N=>f({...S,countryCode:N.target.value}),children:xm.map(N=>i.jsxs("option",{value:N.code,children:[N.flag," ",N.code]},N.code))}),i.jsx("input",{type:"tel",className:`form-input phone-input${m.phone&&u.phone?" input-error":""}`,placeholder:"9999999999",value:S.phone,onChange:N=>f({...S,phone:N.target.value.replace(/[^\d\s]/g,"")}),onBlur:()=>d("phone")})]}),m.phone&&u.phone&&i.jsx("span",{className:"error-msg",children:u.phone})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{className:"form-label",children:"Gender"}),i.jsx("div",{className:"gender-group",children:["Male","Female","Other","Prefer not to say"].map(N=>i.jsxs("label",{className:`gender-option${S.gender===N?" selected":""}`,children:[i.jsx("input",{type:"radio",name:"gender",value:N,checked:S.gender===N,onChange:()=>{f({...S,gender:N}),d("gender")}}),N]},N))}),m.gender&&u.gender&&i.jsx("span",{className:"error-msg",children:u.gender})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{className:"form-label",children:"Password"}),i.jsxs("div",{className:"password-wrap",children:[i.jsx("input",{type:a?"text":"password",className:`form-input${m.password&&u.password?" input-error":""}`,placeholder:"Min 8 chars, 1 uppercase, 1 number",value:S.password,onChange:N=>f({...S,password:N.target.value}),onBlur:()=>d("password")}),i.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>s(!a),"aria-label":a?"Hide":"Show",children:a?i.jsx(ai,{size:16}):i.jsx(ii,{size:16})})]}),m.password&&u.password&&i.jsx("span",{className:"error-msg",children:u.password}),S.password&&!u.password&&i.jsx("span",{className:"success-msg",children:"✓ Strong password"})]}),i.jsxs("div",{className:"form-group",children:[i.jsx("label",{className:"form-label",children:"Confirm Password"}),i.jsxs("div",{className:"password-wrap",children:[i.jsx("input",{type:o?"text":"password",className:`form-input${m.confirmPassword&&u.confirmPassword?" input-error":""}${m.confirmPassword&&!u.confirmPassword&&S.confirmPassword?" input-success":""}`,placeholder:"Re-enter password",value:S.confirmPassword,onChange:N=>f({...S,confirmPassword:N.target.value}),onBlur:()=>d("confirmPassword")}),i.jsx("button",{type:"button",className:"pw-toggle",onClick:()=>l(!o),"aria-label":o?"Hide":"Show",children:o?i.jsx(ai,{size:16}):i.jsx(ii,{size:16})})]}),m.confirmPassword&&u.confirmPassword&&i.jsx("span",{className:"error-msg",children:u.confirmPassword}),m.confirmPassword&&!u.confirmPassword&&S.confirmPassword&&i.jsx("span",{className:"success-msg",children:"✓ Passwords match"})]}),i.jsxs("p",{className:"signup-consent",children:["By creating an account, you agree to our"," ",i.jsx("a",{href:"#",onClick:N=>N.preventDefault(),children:"Terms of Service"})," ","and"," ",i.jsx("a",{href:"#",onClick:N=>N.preventDefault(),children:"Privacy Policy"}),"."]}),i.jsx("button",{type:"submit",className:`modal-submit${c?" loading":""}`,disabled:c,children:c?i.jsx("span",{className:"spinner"}):i.jsxs(i.Fragment,{children:[i.jsx("span",{children:"Create Free Account"}),i.jsx(Je,{size:16,strokeWidth:2.5})]})}),i.jsx("div",{className:"modal-divider",children:i.jsx("span",{children:"or continue with"})}),i.jsxs("button",{type:"button",className:"google-btn",onClick:()=>{},children:[i.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",children:[i.jsx("path",{fill:"#4285F4",d:"M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"}),i.jsx("path",{fill:"#34A853",d:"M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"}),i.jsx("path",{fill:"#FBBC05",d:"M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"}),i.jsx("path",{fill:"#EA4335",d:"M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"})]}),"Continue with Google"]})]}),i.jsxs("p",{className:"modal-security",children:[i.jsx(Mu,{size:12}),"256-bit SSL encryption. Your data is always secure."]})]})})]}),i.jsx("style",{children:`
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(15,23,42,0.6);
          backdrop-filter: blur(6px);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          animation: fadeIn 0.2s ease;
        }
        .modal-container {
          background: white;
          border-radius: var(--radius-xl);
          width: 100%;
          max-width: 900px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          overflow: hidden;
          position: relative;
          box-shadow: 0 40px 100px rgba(0,0,0,0.25);
          animation: scaleIn 0.25s cubic-bezier(0.34,1.56,0.64,1);
          max-height: 92vh;
          overflow-y: auto;
        }
        @media (max-width: 700px) {
          .modal-container { grid-template-columns: 1fr; max-width: 420px; }
          .modal-left { display: none; }
        }
        .modal-close {
          position: absolute;
          top: 16px; right: 16px;
          width: 32px; height: 32px;
          display: flex; align-items: center; justify-content: center;
          border-radius: 50%;
          background: rgba(255,255,255,0.15);
          border: none;
          cursor: pointer;
          color: white;
          z-index: 10;
          transition: all 0.18s;
        }
        .modal-close:hover { background: rgba(255,255,255,0.25); }
        @media (max-width: 700px) {
          .modal-close { background: var(--gray-100); color: var(--gray-600); }
          .modal-close:hover { background: var(--gray-200); }
        }

        /* Left Panel */
        .modal-left {
          background: linear-gradient(145deg, #1e40af 0%, #1a56db 60%, #1d4ed8 100%);
          padding: clamp(28px, 4vw, 48px);
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .modal-brand {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .modal-logo-icon {
          width: 38px; height: 38px;
          background: rgba(255,255,255,0.2);
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          color: white;
        }
        .modal-logo-text {
          font-family: 'Poppins', sans-serif;
          font-size: 1.3rem;
          font-weight: 800;
          color: white;
        }
        .modal-logo-text span { color: rgba(255,255,255,0.7); }
        .modal-left-title {
          font-family: 'Poppins', sans-serif;
          font-size: clamp(1.2rem, 2vw, 1.5rem);
          font-weight: 800;
          line-height: 1.3;
          color: white;
        }
        .modal-perks { display: flex; flex-direction: column; gap: 10px; flex: 1; }
        .modal-perk {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.88rem;
          color: rgba(255,255,255,0.85);
        }
        .perk-dot {
          width: 7px; height: 7px;
          background: rgba(255,255,255,0.6);
          border-radius: 50%;
          flex-shrink: 0;
        }
        .modal-trusted {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.82rem;
          color: rgba(255,255,255,0.7);
          background: rgba(255,255,255,0.1);
          padding: 10px 16px;
          border-radius: var(--radius-md);
        }
        .modal-trusted strong { color: white; font-size: 1rem; }

        /* Right Panel */
        .modal-right {
          padding: clamp(24px, 4vw, 40px);
          display: flex;
          flex-direction: column;
          gap: 16px;
          overflow-y: auto;
        }
        .modal-tabs {
          display: flex;
          background: var(--gray-100);
          border-radius: var(--radius-md);
          padding: 4px;
        }
        .modal-tab {
          flex: 1;
          padding: 9px;
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--gray-500);
          border-radius: calc(var(--radius-md) - 4px);
          transition: all var(--transition);
          cursor: pointer;
          border: none;
          background: none;
          font-family: 'Poppins', sans-serif;
        }
        .modal-tab.active {
          background: white;
          color: var(--blue-600);
          box-shadow: 0 2px 8px rgba(0,0,0,0.08);
        }

        .modal-form { display: flex; flex-direction: column; gap: 12px; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        @media (max-width: 500px) { .form-row { grid-template-columns: 1fr; } }
        .form-group { display: flex; flex-direction: column; gap: 5px; }
        .form-label {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--gray-600);
        }
        .form-input {
          width: 100%;
          padding: 10px 13px;
          border: 1.5px solid var(--gray-200);
          border-radius: var(--radius-md);
          font-size: 0.88rem;
          font-family: 'Poppins', sans-serif;
          color: var(--gray-800);
          outline: none;
          transition: border-color var(--transition), box-shadow var(--transition);
          background: var(--gray-50);
          box-sizing: border-box;
        }
        .form-input:focus {
          border-color: var(--blue-400);
          background: white;
          box-shadow: 0 0 0 3px rgba(26,86,219,0.1);
        }
        .form-input.input-error {
          border-color: #ef4444 !important;
          background: #fef2f2;
          box-shadow: 0 0 0 3px rgba(239,68,68,0.1) !important;
        }
        .form-input.input-success {
          border-color: #22c55e !important;
          background: #f0fdf4;
        }
        .error-msg {
          font-size: 0.72rem;
          color: #ef4444;
          font-family: 'Poppins', sans-serif;
        }
        .success-msg {
          font-size: 0.72rem;
          color: #22c55e;
          font-family: 'Poppins', sans-serif;
          font-weight: 600;
        }

        /* Phone */
        .phone-wrap { display: flex; gap: 8px; }
        .country-code-select {
          padding: 10px 8px;
          border: 1.5px solid var(--gray-200);
          border-radius: var(--radius-md);
          font-size: 0.83rem;
          font-family: 'Poppins', sans-serif;
          color: var(--gray-700);
          background: var(--gray-50);
          outline: none;
          cursor: pointer;
          min-width: 90px;
          flex-shrink: 0;
          transition: border-color var(--transition);
        }
        .country-code-select:focus { border-color: var(--blue-400); background: white; }
        .phone-input { flex: 1; min-width: 0; }

        /* Gender */
        .gender-group {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .gender-option {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 7px 14px;
          border: 1.5px solid var(--gray-200);
          border-radius: var(--radius-full);
          font-size: 0.8rem;
          font-family: 'Poppins', sans-serif;
          font-weight: 500;
          color: var(--gray-600);
          cursor: pointer;
          transition: all 0.18s;
          background: var(--gray-50);
          user-select: none;
        }
        .gender-option input[type="radio"] { display: none; }
        .gender-option:hover { border-color: var(--blue-300); color: var(--blue-500); background: var(--blue-50); }
        .gender-option.selected {
          border-color: var(--blue-500);
          background: var(--blue-50);
          color: var(--blue-600);
          font-weight: 600;
        }

        /* Password */
        .password-wrap { position: relative; }
        .password-wrap .form-input { padding-right: 44px; }
        .pw-toggle {
          position: absolute;
          right: 12px; top: 50%; transform: translateY(-50%);
          color: var(--gray-400);
          cursor: pointer;
          background: none;
          border: none;
          display: flex;
          align-items: center;
          transition: color var(--transition);
        }
        .pw-toggle:hover { color: var(--blue-500); }
        .forgot-link {
          font-size: 0.8rem;
          color: var(--blue-500);
          font-weight: 600;
          text-align: right;
          text-decoration: none;
          align-self: flex-end;
        }
        .signup-consent {
          font-size: 0.74rem;
          color: var(--gray-400);
          line-height: 1.5;
        }
        .signup-consent a { color: var(--blue-500); text-decoration: none; }
        .modal-submit {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          padding: 13px;
          background: var(--blue-500);
          color: white;
          border-radius: var(--radius-full);
          font-size: 0.95rem;
          font-weight: 700;
          font-family: 'Poppins', sans-serif;
          border: none;
          cursor: pointer;
          transition: all var(--transition);
          min-height: 48px;
          margin-top: 4px;
        }
        .modal-submit:hover:not(.loading) {
          background: var(--blue-400);
          transform: translateY(-1px);
          box-shadow: var(--shadow-blue);
        }
        .modal-submit.loading { opacity: 0.8; cursor: not-allowed; }
        .spinner {
          width: 20px; height: 20px;
          border: 2.5px solid rgba(255,255,255,0.4);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        .modal-divider {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 0.78rem;
          color: var(--gray-400);
        }
        .modal-divider::before, .modal-divider::after {
          content: '';
          flex: 1;
          height: 1px;
          background: var(--gray-200);
        }
        .google-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          padding: 11px;
          border: 1.5px solid var(--gray-200);
          border-radius: var(--radius-full);
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--gray-700);
          background: white;
          cursor: pointer;
          font-family: 'Poppins', sans-serif;
          transition: all var(--transition);
        }
        .google-btn:hover {
          border-color: var(--gray-300);
          background: var(--gray-50);
        }
        .modal-security {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.75rem;
          color: var(--gray-400);
          justify-content: center;
        }
        .modal-security svg { color: var(--accent-green); }

        /* Success state */
        .modal-success {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 16px;
          flex: 1;
          text-align: center;
          padding: 40px 0;
        }
        .success-icon {
          width: 64px; height: 64px;
          background: var(--accent-green);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.8rem;
          font-weight: 800;
          animation: scaleIn 0.4s cubic-bezier(0.34,1.56,0.64,1);
        }
        .modal-success h3 {
          font-family: 'Poppins', sans-serif;
          font-size: 1.3rem;
          font-weight: 800;
          color: var(--gray-900);
        }
        .modal-success p { font-size: 0.88rem; color: var(--gray-400); }
      `})]}):null}function km(){const[e,t]=b.useState(!1),[n,r]=b.useState(!1),[a,s]=b.useState(""),[o,l]=b.useState(!1),c=b.useCallback(()=>{if(n)return;window.scrollY/(document.body.scrollHeight-window.innerHeight)*100>65&&(t(!0),window.removeEventListener("scroll",c))},[n]);b.useEffect(()=>{const h=setTimeout(()=>{window.addEventListener("scroll",c,{passive:!0})},3e3);return()=>{clearTimeout(h),window.removeEventListener("scroll",c)}},[c]);const p=()=>{t(!1),r(!0)},x=h=>{h.preventDefault(),l(!0),setTimeout(p,2500)};return!e||n?null:i.jsxs("div",{className:"scroll-popup-overlay",role:"dialog","aria-label":"Special offer",children:[i.jsxs("div",{className:"scroll-popup",children:[i.jsx("button",{className:"scroll-popup-close",onClick:p,"aria-label":"Close offer",children:i.jsx(At,{size:16})}),i.jsx("div",{className:"sp-icon",children:i.jsx(kf,{size:28,strokeWidth:1.8})}),o?i.jsxs("div",{className:"sp-success",children:[i.jsx("div",{className:"sp-check",children:"✓"}),i.jsx("h3",{children:"You're in! 🎉"}),i.jsx("p",{children:"Check your inbox for your exclusive discount code."})]}):i.jsxs(i.Fragment,{children:[i.jsx("div",{className:"sp-badge",children:"Limited Time Offer"}),i.jsx("h3",{className:"sp-title",children:"Get 3 Months Free on Any Plan!"}),i.jsx("p",{className:"sp-desc",children:"Subscribe now and get an exclusive 25% discount + 3 months free. Offer valid for new accounts only."}),i.jsxs("form",{className:"sp-form",onSubmit:x,children:[i.jsx("input",{type:"email",className:"sp-input",placeholder:"Enter your email",value:a,onChange:h=>s(h.target.value),required:!0}),i.jsxs("button",{type:"submit",className:"sp-submit",children:["Claim Offer ",i.jsx(Je,{size:15,strokeWidth:2.5})]})]}),i.jsx("p",{className:"sp-fine",children:"No spam. Unsubscribe anytime. T&C apply."})]})]}),i.jsx("style",{children:`
        .scroll-popup-overlay {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 1500;
          animation: slideInRight 0.4s cubic-bezier(0.34,1.56,0.64,1);
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(40px) scale(0.9); }
          to   { opacity: 1; transform: translateX(0) scale(1); }
        }
        .scroll-popup {
          background: white;
          border-radius: var(--radius-xl);
          padding: 28px 28px 22px;
          width: clamp(280px, 85vw, 360px);
          box-shadow: 0 24px 80px rgba(0,0,0,0.18), 0 4px 20px rgba(26,86,219,0.12);
          border: 1px solid var(--gray-200);
          display: flex;
          flex-direction: column;
          gap: 14px;
          position: relative;
        }
        .scroll-popup-close {
          position: absolute;
          top: 12px; right: 12px;
          width: 28px; height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: var(--gray-100);
          color: var(--gray-500);
          cursor: pointer;
          border: none;
          transition: all var(--transition);
        }
        .scroll-popup-close:hover { background: var(--gray-200); }
        .sp-icon {
          width: 52px; height: 52px;
          background: var(--blue-50);
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--blue-500);
        }
        .sp-badge {
          display: inline-flex;
          background: var(--accent-orange);
          color: white;
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding: 3px 10px;
          border-radius: var(--radius-full);
          width: fit-content;
        }
        .sp-title {
          font-family: 'Poppins', sans-serif;
          font-size: 1.1rem;
          font-weight: 800;
          color: var(--gray-900);
          line-height: 1.25;
        }
        .sp-desc {
          font-size: 0.82rem;
          color: var(--gray-500);
          line-height: 1.6;
        }
        .sp-form {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .sp-input {
          width: 100%;
          padding: 10px 14px;
          border: 1.5px solid var(--gray-200);
          border-radius: var(--radius-md);
          font-size: 0.88rem;
          font-family: 'Poppins', sans-serif;
          outline: none;
          transition: border-color var(--transition);
          color: var(--gray-800);
        }
        .sp-input:focus {
          border-color: var(--blue-400);
          box-shadow: 0 0 0 3px rgba(26,86,219,0.1);
        }
        .sp-submit {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: var(--blue-500);
          color: white;
          border: none;
          border-radius: var(--radius-full);
          padding: 11px;
          font-size: 0.9rem;
          font-weight: 700;
          font-family: 'Poppins', sans-serif;
          cursor: pointer;
          transition: all var(--transition);
        }
        .sp-submit:hover {
          background: var(--blue-400);
          transform: translateY(-1px);
          box-shadow: var(--shadow-blue);
        }
        .sp-fine {
          font-size: 0.7rem;
          color: var(--gray-400);
          text-align: center;
        }
        .sp-success {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          text-align: center;
          padding: 10px 0;
        }
        .sp-check {
          width: 50px; height: 50px;
          background: var(--accent-green);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.4rem;
          font-weight: 800;
          animation: scaleIn 0.4s cubic-bezier(0.34,1.56,0.64,1);
        }
        .sp-success h3 {
          font-family: 'Poppins', sans-serif;
          font-size: 1.05rem;
          font-weight: 800;
          color: var(--gray-900);
        }
        .sp-success p {
          font-size: 0.82rem;
          color: var(--gray-400);
          line-height: 1.5;
        }
      `})]})}const Te=[{name:"Hyderabad",x:52,y:62,businesses:"2.1L+",growth:"+34%"},{name:"Mumbai",x:32,y:55,businesses:"3.8L+",growth:"+28%"},{name:"Delhi",x:50,y:23,businesses:"4.2L+",growth:"+31%"},{name:"Pune",x:35,y:58,businesses:"1.4L+",growth:"+41%"},{name:"Ahmedabad",x:28,y:42,businesses:"1.9L+",growth:"+38%"},{name:"Bengaluru",x:48,y:74,businesses:"2.7L+",growth:"+45%"},{name:"Chennai",x:55,y:75,businesses:"1.6L+",growth:"+29%"},{name:"Kolkata",x:75,y:42,businesses:"1.2L+",growth:"+22%"}];function jm(){const[e,t]=b.useState(null),[n,r]=b.useState(0),[a,s]=b.useState([]);b.useEffect(()=>{const l=setInterval(()=>{r(c=>(c+1)%Te.length)},1400);return()=>clearInterval(l)},[]),b.useEffect(()=>{const c=setInterval(()=>{const p=Math.floor(Math.random()*Te.length);let x=Math.floor(Math.random()*Te.length);for(;x===p;)x=Math.floor(Math.random()*Te.length);s([p,x]),setTimeout(()=>s([]),2200)},2800);return()=>clearInterval(c)},[]);const o=(l,c)=>{const p=Te[l],x=Te[c];return{x1:p.x,y1:p.y,x2:x.x,y2:x.y}};return i.jsxs("section",{className:"heatmap-section",id:"india-map",children:[i.jsx("div",{className:"container",children:i.jsxs("div",{className:"heatmap-inner",children:[i.jsxs("div",{className:"heatmap-left",children:[i.jsx("div",{className:"section-tag",children:"🇮🇳 India Adoption"}),i.jsxs("h2",{className:"section-title",children:["Spreading Across ",i.jsx("span",{children:"Every City"})]}),i.jsx("p",{className:"section-sub",children:"From metro powerhouses to emerging Tier-2 cities — PraNaga is the billing software of choice for Indian SMEs everywhere."}),i.jsx("div",{className:"city-list",children:Te.map((l,c)=>i.jsxs("div",{className:`city-row${e===c?" city-active":""}`,onMouseEnter:()=>t(c),onMouseLeave:()=>t(null),children:[i.jsx("span",{className:`city-pulse-dot${n===c?" city-pulse-dot-active":""}`}),i.jsx("span",{className:"city-name",children:l.name}),i.jsx("span",{className:"city-biz",children:l.businesses}),i.jsx("span",{className:"city-growth",children:l.growth})]},c))})]}),i.jsx("div",{className:"heatmap-right",children:i.jsxs("div",{className:"india-map-wrap",children:[i.jsxs("svg",{viewBox:"0 0 100 110",className:"india-svg",xmlns:"http://www.w3.org/2000/svg",children:[i.jsxs("defs",{children:[i.jsxs("radialGradient",{id:"mapGlow",cx:"50%",cy:"50%",r:"50%",children:[i.jsx("stop",{offset:"0%",stopColor:"#1a56db",stopOpacity:"0.08"}),i.jsx("stop",{offset:"100%",stopColor:"#1a56db",stopOpacity:"0"})]}),i.jsxs("filter",{id:"glow",children:[i.jsx("feGaussianBlur",{stdDeviation:"1.5",result:"coloredBlur"}),i.jsxs("feMerge",{children:[i.jsx("feMergeNode",{in:"coloredBlur"}),i.jsx("feMergeNode",{in:"SourceGraphic"})]})]})]}),i.jsx("path",{d:"M 37 5 L 45 3 L 55 5 L 62 10 L 68 8 L 72 14 L 78 16 L 82 22 L 80 28 L 76 30 L 80 36 L 82 42 L 78 46 L 74 44 L 70 50 L 68 56 L 72 60 L 70 66 L 66 70 L 60 76 L 56 82 L 52 88 L 50 96 L 48 88 L 44 82 L 40 76 L 36 70 L 34 64 L 30 60 L 26 56 L 22 50 L 20 44 L 18 38 L 16 32 L 20 26 L 24 22 L 22 16 L 28 12 L 34 8 Z",fill:"url(#mapGlow)",stroke:"#1a56db",strokeWidth:"0.8",strokeOpacity:"0.3"}),a.length===2&&(()=>{const{x1:l,y1:c,x2:p,y2:x}=o(a[0],a[1]);return i.jsx("line",{x1:l,y1:c,x2:p,y2:x,stroke:"#1a56db",strokeWidth:"0.5",strokeOpacity:"0.5",strokeDasharray:"2 1",className:"map-connection-line"})})(),Te.map((l,c)=>i.jsxs("g",{transform:`translate(${l.x}, ${l.y})`,style:{cursor:"pointer"},onMouseEnter:()=>t(c),onMouseLeave:()=>t(null),children:[(n===c||e===c)&&i.jsx("circle",{r:"5",fill:"none",stroke:"#1a56db",strokeWidth:"0.7",strokeOpacity:"0.5",className:"city-ring-anim"}),i.jsx("circle",{r:e===c?3.2:2,fill:e===c?"#1a56db":"#2970f5",opacity:e===c?1:.8,filter:"url(#glow)",style:{transition:"r 0.2s, opacity 0.2s"}}),i.jsx("text",{x:"0",y:"-4",textAnchor:"middle",fill:"#1a56db",fontSize:"3.2",fontFamily:"Poppins, sans-serif",fontWeight:"600",opacity:e===c?1:.7,children:l.name})]},c))]}),e!==null&&i.jsxs("div",{className:"city-tooltip",children:[i.jsx("strong",{children:Te[e].name}),i.jsxs("span",{children:[Te[e].businesses," businesses"]}),i.jsxs("span",{className:"tooltip-growth",children:[Te[e].growth," this year"]})]})]})})]})}),i.jsx("style",{children:`
        .heatmap-section {
          padding: 56px 0 60px;
          background: var(--gray-50);
          overflow: hidden;
        }
        .heatmap-inner {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(32px, 5vw, 80px);
          align-items: center;
        }
        @media (max-width: 800px) {
          .heatmap-inner { grid-template-columns: 1fr; }
        }
        .heatmap-left {
          display: flex; flex-direction: column; gap: 16px;
        }
        .city-list {
          display: flex; flex-direction: column; gap: 6px;
          margin-top: 8px;
        }
        .city-row {
          display: flex; align-items: center; gap: 12px;
          padding: 10px 14px;
          border-radius: 10px;
          border: 1px solid transparent;
          cursor: pointer;
          transition: all 0.2s ease;
          font-family: 'Poppins', sans-serif;
        }
        .city-row:hover, .city-active {
          background: white;
          border-color: var(--blue-200);
          box-shadow: 0 4px 16px rgba(26,86,219,0.08);
        }
        .city-pulse-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: var(--blue-300);
          flex-shrink: 0;
          transition: all 0.3s;
        }
        .city-pulse-dot-active {
          background: var(--blue-500);
          box-shadow: 0 0 0 4px rgba(26,86,219,0.2);
          animation: city-blink 0.6s ease;
        }
        @keyframes city-blink {
          0%   { box-shadow: 0 0 0 0 rgba(26,86,219,0.5); }
          100% { box-shadow: 0 0 0 8px rgba(26,86,219,0); }
        }
        .city-name {
          font-size: 0.88rem; font-weight: 600; color: var(--gray-800);
          flex: 1;
        }
        .city-biz {
          font-size: 0.8rem; font-weight: 700; color: var(--blue-500);
        }
        .city-growth {
          font-size: 0.75rem; font-weight: 700; color: var(--accent-green);
          background: #ecfdf5; border-radius: 99px; padding: 2px 8px;
        }

        /* Map */
        .heatmap-right {
          display: flex; align-items: center; justify-content: center;
        }
        .india-map-wrap {
          position: relative;
          width: clamp(240px, 40vw, 360px);
        }
        .india-svg {
          width: 100%;
          height: auto;
          filter: drop-shadow(0 8px 32px rgba(26,86,219,0.15));
        }
        .city-ring-anim {
          animation: ring-expand 1.2s ease-out infinite;
        }
        @keyframes ring-expand {
          0%   { r: 2; opacity: 0.8; }
          100% { r: 7; opacity: 0; }
        }
        .map-connection-line {
          animation: line-draw 0.6s ease-in;
        }
        @keyframes line-draw {
          from { opacity: 0; }
          to   { opacity: 0.5; }
        }
        .city-tooltip {
          position: absolute;
          top: 10px; right: -10px;
          background: white;
          border: 1px solid var(--blue-200);
          border-radius: 10px;
          padding: 10px 14px;
          display: flex; flex-direction: column; gap: 3px;
          box-shadow: 0 8px 24px rgba(26,86,219,0.15);
          animation: fadeInUp 0.2s ease;
          pointer-events: none;
          z-index: 10;
          min-width: 130px;
        }
        .city-tooltip strong {
          font-family: 'Poppins', sans-serif;
          font-size: 0.82rem; font-weight: 700; color: var(--gray-900);
        }
        .city-tooltip span {
          font-family: 'Poppins', sans-serif;
          font-size: 0.75rem; color: var(--gray-500);
        }
        .tooltip-growth {
          color: var(--accent-green) !important;
          font-weight: 700 !important;
        }
      `})]})}function Er(e,t=600){const[n,r]=b.useState(e);return b.useEffect(()=>{const a=performance.now(),s=n,o=e,l=c=>{const p=Math.min((c-a)/t,1),x=1-Math.pow(1-p,3);r(Math.round(s+(o-s)*x)),p<1&&requestAnimationFrame(l)};requestAnimationFrame(l)},[e]),n}function Nm(){const[e,t]=b.useState(15),[n,r]=b.useState(3),[a,s]=b.useState(5),c=Math.round((12-1.5)*e*26),p=Math.round(c/60),h=Math.round(p*180*n*.3),m=Math.min(Math.round(e*.08*26*350),24e3),g=h+m,v=1499,k=Math.round((g-v)/v*100),S=Math.min(Math.round(40+e*1.8+n*2),94),f=Er(p),d=Er(h),u=Er(k),w=Er(S),y=({label:P,value:C,min:T,max:N,step:M,onChange:ge,unit:$e})=>i.jsxs("div",{className:"roi-slider-row",children:[i.jsxs("div",{className:"roi-slider-header",children:[i.jsx("span",{className:"roi-slider-label",children:P}),i.jsxs("span",{className:"roi-slider-value",children:[C,$e]})]}),i.jsx("input",{type:"range",min:T,max:N,step:M,value:C,onChange:bt=>ge(Number(bt.target.value)),className:"roi-range"}),i.jsxs("div",{className:"roi-range-ends",children:[i.jsxs("span",{children:[T,$e]}),i.jsxs("span",{children:[N,$e]})]})]});return i.jsxs("section",{className:"roi-section",id:"roi",children:[i.jsxs("div",{className:"container",children:[i.jsxs("div",{className:"roi-header",children:[i.jsx("div",{className:"section-tag",children:"📊 Business ROI Calculator"}),i.jsxs("h2",{className:"section-title",children:["See Your ",i.jsx("span",{children:"Real Savings"})]}),i.jsx("p",{className:"section-sub",style:{margin:"0 auto"},children:"Tell us about your business. We'll show you exactly how much time and money PraNaga saves you."})]}),i.jsxs("div",{className:"roi-inner",children:[i.jsxs("div",{className:"roi-inputs",children:[i.jsx("h3",{className:"roi-inputs-title",children:"Your Business"}),i.jsx(y,{label:"Invoices per day",value:e,min:1,max:100,step:1,onChange:t,unit:""}),i.jsx(y,{label:"Employees / billing staff",value:n,min:1,max:20,step:1,onChange:r,unit:""}),i.jsx(y,{label:"Monthly revenue",value:a,min:1,max:100,step:1,onChange:s,unit:"L"})]}),i.jsxs("div",{className:"roi-outputs",children:[i.jsx("h3",{className:"roi-outputs-title",children:"Your PraNaga ROI"}),i.jsxs("div",{className:"roi-cards",children:[i.jsxs("div",{className:"roi-card roi-card-blue",children:[i.jsx("span",{className:"roi-card-emoji",children:"⏱️"}),i.jsxs("span",{className:"roi-card-num",children:[f,i.jsx("span",{className:"roi-card-unit",children:"h"})]}),i.jsx("span",{className:"roi-card-label",children:"Hours saved / month"}),i.jsx("span",{className:"roi-card-sub",children:"Vs. manual billing"})]}),i.jsxs("div",{className:"roi-card roi-card-green",children:[i.jsx("span",{className:"roi-card-emoji",children:"💰"}),i.jsxs("span",{className:"roi-card-num",children:["₹",d.toLocaleString("en-IN")]}),i.jsx("span",{className:"roi-card-label",children:"Money saved / year"}),i.jsx("span",{className:"roi-card-sub",children:"Labour + error costs"})]}),i.jsxs("div",{className:"roi-card roi-card-purple",children:[i.jsx("span",{className:"roi-card-emoji",children:"📈"}),i.jsxs("span",{className:"roi-card-num",children:[u,i.jsx("span",{className:"roi-card-unit",children:"%"})]}),i.jsx("span",{className:"roi-card-label",children:"ROI estimate"}),i.jsx("span",{className:"roi-card-sub",children:"Return on ₹1,499 plan"})]}),i.jsxs("div",{className:"roi-card roi-card-orange",children:[i.jsx("span",{className:"roi-card-emoji",children:"⚡"}),i.jsxs("span",{className:"roi-card-num",children:[w,i.jsx("span",{className:"roi-card-unit",children:"%"})]}),i.jsx("span",{className:"roi-card-label",children:"Efficiency gain"}),i.jsx("span",{className:"roi-card-sub",children:"Across billing workflow"})]})]}),i.jsxs("div",{className:"roi-cta-wrap",children:[i.jsx("a",{href:"#get-started",className:"btn-primary",children:"Start Free — Get These Results →"}),i.jsx("p",{className:"roi-disclaimer",children:"Based on avg. data from 10,000+ PraNaga customers. Individual results may vary."})]})]})]})]}),i.jsx("style",{children:`
        .roi-section {
          padding: 56px 0 60px;
          background: white;
        }
        .roi-header {
          text-align: center;
          margin-bottom: clamp(36px, 5vw, 56px);
        }
        .roi-inner {
          display: grid;
          grid-template-columns: 1fr 1.4fr;
          gap: clamp(28px, 5vw, 64px);
          align-items: start;
        }
        @media (max-width: 860px) {
          .roi-inner { grid-template-columns: 1fr; }
        }

        /* Inputs */
        .roi-inputs {
          background: var(--gray-50);
          border: 1px solid var(--gray-200);
          border-radius: 20px;
          padding: clamp(20px, 3vw, 32px);
          display: flex; flex-direction: column; gap: 24px;
        }
        .roi-inputs-title {
          font-family: 'Poppins', sans-serif;
          font-size: 1rem; font-weight: 700; color: var(--gray-900);
        }
        .roi-slider-row {
          display: flex; flex-direction: column; gap: 6px;
        }
        .roi-slider-header {
          display: flex; justify-content: space-between; align-items: center;
        }
        .roi-slider-label {
          font-family: 'Poppins', sans-serif;
          font-size: 0.84rem; font-weight: 500; color: var(--gray-700);
        }
        .roi-slider-value {
          font-family: 'Poppins', sans-serif;
          font-size: 0.88rem; font-weight: 800; color: var(--blue-500);
          background: var(--blue-50); border-radius: 99px;
          padding: 2px 12px;
        }
        .roi-range {
          -webkit-appearance: none;
          width: 100%; height: 5px;
          background: var(--blue-200); border-radius: 99px;
          outline: none; cursor: pointer;
        }
        .roi-range::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 18px; height: 18px;
          background: var(--blue-500); border-radius: 50%;
          border: 2px solid white;
          box-shadow: 0 2px 8px rgba(26,86,219,0.35);
          cursor: pointer;
          transition: transform 0.15s;
        }
        .roi-range::-webkit-slider-thumb:hover { transform: scale(1.2); }
        .roi-range::-moz-range-thumb {
          width: 18px; height: 18px;
          background: var(--blue-500); border-radius: 50%;
          border: 2px solid white; cursor: pointer;
        }
        .roi-range-ends {
          display: flex; justify-content: space-between;
          font-family: 'Poppins', sans-serif;
          font-size: 0.68rem; color: var(--gray-400);
        }

        /* Outputs */
        .roi-outputs {
          display: flex; flex-direction: column; gap: 20px;
        }
        .roi-outputs-title {
          font-family: 'Poppins', sans-serif;
          font-size: 1rem; font-weight: 700; color: var(--gray-900);
        }
        .roi-cards {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: clamp(10px, 1.5vw, 16px);
        }
        .roi-card {
          border-radius: 16px; padding: clamp(16px, 2vw, 24px);
          display: flex; flex-direction: column; gap: 4px;
          border: 1px solid transparent;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .roi-card:hover { transform: translateY(-3px); box-shadow: 0 10px 32px rgba(0,0,0,0.1); }
        .roi-card-blue   { background: #eff6ff; border-color: #bfdbfe; }
        .roi-card-green  { background: #ecfdf5; border-color: #a7f3d0; }
        .roi-card-purple { background: #f5f3ff; border-color: #ddd6fe; }
        .roi-card-orange { background: #fffbeb; border-color: #fde68a; }
        .roi-card-emoji  { font-size: 1.4rem; margin-bottom: 2px; }
        .roi-card-num {
          font-family: 'Poppins', sans-serif;
          font-size: clamp(1.6rem, 2.5vw, 2.2rem);
          font-weight: 800;
          color: var(--gray-900);
          line-height: 1;
        }
        .roi-card-blue   .roi-card-num { color: var(--blue-600); }
        .roi-card-green  .roi-card-num { color: #059669; }
        .roi-card-purple .roi-card-num { color: #7c3aed; }
        .roi-card-orange .roi-card-num { color: #d97706; }
        .roi-card-unit {
          font-size: 0.9em; font-weight: 600; margin-left: 2px;
        }
        .roi-card-label {
          font-family: 'Poppins', sans-serif;
          font-size: 0.82rem; font-weight: 700; color: var(--gray-700);
          margin-top: 2px;
        }
        .roi-card-sub {
          font-family: 'Poppins', sans-serif;
          font-size: 0.72rem; color: var(--gray-400);
        }
        .roi-cta-wrap {
          display: flex; flex-direction: column; gap: 10px;
          margin-top: 4px;
        }
        .roi-disclaimer {
          font-family: 'Poppins', sans-serif;
          font-size: 0.7rem; color: var(--gray-400); line-height: 1.5;
        }
      `})]})}const Sm=[{icon:jf,label:"Browse Features",desc:"See all modules & tools",action:"#features",category:"Navigation"},{icon:bf,label:"View Pricing",desc:"Plans starting ₹499/year",action:"#pricing",category:"Navigation"},{icon:pa,label:"FAQ",desc:"Common questions answered",action:"#faq",category:"Navigation"},{icon:si,label:"GST Invoicing",desc:"Auto GST compliant billing",action:"#features",category:"Features"},{icon:si,label:"Inventory Management",desc:"Real-time stock control",action:"#features",category:"Features"},{icon:si,label:"Analytics Dashboard",desc:"Live business insights",action:"#features",category:"Features"},{icon:_u,label:"Contact Sales",desc:"Talk to our team today",action:"#get-started",category:"Contact"},{icon:Tu,label:"Download App",desc:"Android & iOS — free",action:"#mobile",category:"Contact"},{icon:wf,label:"Book a Demo",desc:"30-min live walkthrough",action:"#get-started",category:"Contact"}];function Pm({open:e,onClose:t}){const[n,r]=b.useState(""),[a,s]=b.useState(0),o=b.useRef(null),l=Sm.filter(h=>h.label.toLowerCase().includes(n.toLowerCase())||h.desc.toLowerCase().includes(n.toLowerCase())||h.category.toLowerCase().includes(n.toLowerCase()));b.useEffect(()=>{e&&(r(""),s(0),setTimeout(()=>{var h;return(h=o.current)==null?void 0:h.focus()},50))},[e]),b.useEffect(()=>{s(0)},[n]);const c=b.useCallback(h=>{if(t(),h.action.startsWith("#")){const m=document.querySelector(h.action);m&&m.scrollIntoView({behavior:"smooth",block:"start"})}},[t]);if(b.useEffect(()=>{if(!e)return;const h=m=>{if(m.key==="Escape"){t();return}if(m.key==="ArrowDown"){m.preventDefault(),s(g=>Math.min(g+1,l.length-1));return}if(m.key==="ArrowUp"){m.preventDefault(),s(g=>Math.max(g-1,0));return}m.key==="Enter"&&l[a]&&c(l[a])};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[e,l,a,c,t]),!e)return null;const p={};l.forEach(h=>{p[h.category]||(p[h.category]=[]),p[h.category].push(h)});let x=0;return i.jsxs("div",{className:"cmd-overlay",onClick:t,children:[i.jsxs("div",{className:"cmd-panel",onClick:h=>h.stopPropagation(),children:[i.jsxs("div",{className:"cmd-search-row",children:[i.jsx(rr,{size:17,className:"cmd-search-icon"}),i.jsx("input",{ref:o,className:"cmd-input",placeholder:"Search features, pricing, or actions…",value:n,onChange:h=>r(h.target.value),autoComplete:"off",spellCheck:!1}),n&&i.jsx("button",{className:"cmd-clear",onClick:()=>r(""),children:i.jsx(At,{size:14})}),i.jsx("kbd",{className:"cmd-esc",children:"esc"})]}),i.jsx("div",{className:"cmd-results",children:Object.entries(p).length===0?i.jsxs("div",{className:"cmd-empty",children:['No results for "',n,'"']}):Object.entries(p).map(([h,m])=>i.jsxs("div",{className:"cmd-group",children:[i.jsx("div",{className:"cmd-group-label",children:h}),m.map(g=>{const v=x++;return i.jsxs("button",{className:`cmd-item${a===v?" cmd-item-active":""}`,onMouseEnter:()=>s(v),onClick:()=>c(g),children:[i.jsx("span",{className:"cmd-item-icon",children:i.jsx(g.icon,{size:15,strokeWidth:1.8})}),i.jsxs("span",{className:"cmd-item-body",children:[i.jsx("span",{className:"cmd-item-label",children:g.label}),i.jsx("span",{className:"cmd-item-desc",children:g.desc})]}),i.jsx(Je,{size:13,className:"cmd-item-arrow"})]},g.label)})]},h))}),i.jsxs("div",{className:"cmd-footer",children:[i.jsxs("span",{children:[i.jsx("kbd",{children:"↑↓"})," navigate"]}),i.jsxs("span",{children:[i.jsx("kbd",{children:"↵"})," select"]}),i.jsxs("span",{children:[i.jsx("kbd",{children:"esc"})," close"]})]})]}),i.jsx("style",{children:`
        .cmd-overlay {
          position: fixed; inset: 0;
          background: rgba(15,23,42,0.55);
          backdrop-filter: blur(6px);
          z-index: 9000;
          display: flex; align-items: flex-start; justify-content: center;
          padding-top: clamp(80px, 12vh, 160px);
          animation: fadeIn 0.15s ease;
        }
        .cmd-panel {
          width: min(640px, 92vw);
          background: white;
          border-radius: 16px;
          box-shadow: 0 32px 80px rgba(0,0,0,0.28), 0 0 0 1px rgba(0,0,0,0.08);
          overflow: hidden;
          animation: scaleIn 0.18s ease;
        }
        .cmd-search-row {
          display: flex; align-items: center; gap: 10px;
          padding: 14px 18px;
          border-bottom: 1px solid var(--gray-100);
        }
        .cmd-search-icon { color: var(--gray-400); flex-shrink: 0; }
        .cmd-input {
          flex: 1;
          font-family: 'Poppins', sans-serif;
          font-size: 0.95rem;
          color: var(--gray-900);
          background: transparent;
          border: none; outline: none;
          caret-color: var(--blue-500);
        }
        .cmd-input::placeholder { color: var(--gray-400); }
        .cmd-clear {
          width: 22px; height: 22px;
          display: flex; align-items: center; justify-content: center;
          border-radius: 50%; background: var(--gray-200);
          color: var(--gray-500); cursor: pointer;
          border: none; flex-shrink: 0;
          transition: all 0.15s;
        }
        .cmd-clear:hover { background: var(--gray-300); }
        .cmd-esc {
          font-family: 'Poppins', sans-serif;
          font-size: 0.68rem; font-weight: 600;
          background: var(--gray-100); color: var(--gray-400);
          padding: 3px 7px; border-radius: 5px;
          border: 1px solid var(--gray-200);
          flex-shrink: 0;
        }
        .cmd-results {
          max-height: 360px;
          overflow-y: auto;
          padding: 8px 0;
        }
        .cmd-results::-webkit-scrollbar { width: 4px; }
        .cmd-results::-webkit-scrollbar-thumb { background: var(--gray-200); border-radius: 2px; }
        .cmd-group { padding: 0; }
        .cmd-group-label {
          font-family: 'Poppins', sans-serif;
          font-size: 0.67rem; font-weight: 700;
          letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--gray-400);
          padding: 8px 18px 4px;
        }
        .cmd-item {
          display: flex; align-items: center; gap: 12px;
          width: 100%; padding: 10px 18px;
          border: none; background: transparent;
          cursor: pointer; text-align: left;
          transition: background 0.1s;
          border-radius: 0;
        }
        .cmd-item-active { background: var(--blue-50); }
        .cmd-item-icon {
          width: 32px; height: 32px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          background: var(--gray-100); border-radius: 8px;
          color: var(--blue-500);
          transition: all 0.15s;
        }
        .cmd-item-active .cmd-item-icon { background: var(--blue-100); }
        .cmd-item-body {
          flex: 1; display: flex; flex-direction: column; gap: 1px;
          min-width: 0;
        }
        .cmd-item-label {
          font-family: 'Poppins', sans-serif;
          font-size: 0.87rem; font-weight: 600; color: var(--gray-800);
        }
        .cmd-item-active .cmd-item-label { color: var(--blue-600); }
        .cmd-item-desc {
          font-family: 'Poppins', sans-serif;
          font-size: 0.75rem; color: var(--gray-400);
        }
        .cmd-item-arrow {
          color: var(--gray-300); flex-shrink: 0;
          opacity: 0; transform: translateX(-4px);
          transition: all 0.15s;
        }
        .cmd-item-active .cmd-item-arrow { opacity: 1; transform: translateX(0); color: var(--blue-400); }
        .cmd-empty {
          padding: 32px; text-align: center;
          font-family: 'Poppins', sans-serif;
          font-size: 0.85rem; color: var(--gray-400);
        }
        .cmd-footer {
          display: flex; align-items: center; gap: 18px;
          padding: 10px 18px;
          border-top: 1px solid var(--gray-100);
          background: var(--gray-50);
        }
        .cmd-footer span {
          display: flex; align-items: center; gap: 5px;
          font-family: 'Poppins', sans-serif;
          font-size: 0.7rem; color: var(--gray-400);
        }
        .cmd-footer kbd {
          font-family: 'Poppins', sans-serif;
          font-size: 0.65rem; font-weight: 600;
          background: white; color: var(--gray-500);
          padding: 2px 6px; border-radius: 4px;
          border: 1px solid var(--gray-200);
        }
      `})]})}function Cm(){const e=b.useRef(null),t=b.useRef(null),n=b.useRef({x:-100,y:-100}),r=b.useRef({x:-100,y:-100}),a=b.useRef(null),[s,o]=b.useState(!1);return b.useEffect(()=>{if(window.matchMedia("(hover: none)").matches)return;const l=f=>{n.current={x:f.clientX,y:f.clientY},s||o(!0)},c=(f,d,u)=>f+(d-f)*u,p=()=>{r.current.x=c(r.current.x,n.current.x,.12),r.current.y=c(r.current.y,n.current.y,.12),e.current&&(e.current.style.transform=`translate(${n.current.x}px, ${n.current.y}px) translate(-50%, -50%)`),t.current&&(t.current.style.transform=`translate(${r.current.x}px, ${r.current.y}px) translate(-50%, -50%)`),a.current=requestAnimationFrame(p)},x=f=>{const d=f.currentTarget,u=d.getBoundingClientRect(),w=u.left+u.width/2,y=u.top+u.height/2,P=(n.current.x-w)*.12,C=(n.current.y-y)*.12;d.style.transform=`translate(${P}px, ${C}px)`,d.style.transition="transform 0.3s cubic-bezier(0.23,1,0.32,1)",t.current&&(t.current.style.width="64px",t.current.style.height="64px",t.current.style.opacity="0.7")},h=f=>{const d=f.currentTarget,u=d.getBoundingClientRect(),w=u.left+u.width/2,y=u.top+u.height/2,P=(f.clientX-w)*.18,C=(f.clientY-y)*.18;d.style.transform=`translate(${P}px, ${C}px)`},m=f=>{const d=f.currentTarget;d.style.transform="translate(0, 0)",t.current&&(t.current.style.width="32px",t.current.style.height="32px",t.current.style.opacity="0.5")},g=()=>{e.current&&(e.current.style.opacity="0"),t.current&&(t.current.style.width="48px",t.current.style.height="48px",t.current.style.opacity="0.6",t.current.style.borderColor="rgba(26,86,219,0.5)")},v=()=>{e.current&&(e.current.style.opacity="1"),t.current&&(t.current.style.width="32px",t.current.style.height="32px",t.current.style.opacity="0.5",t.current.style.borderColor="rgba(26,86,219,0.4)")};window.addEventListener("mousemove",l,{passive:!0}),a.current=requestAnimationFrame(p);const k=document.querySelectorAll(".btn-primary, .plan-card, .feat-card, .testi-card");k.forEach(f=>{f.addEventListener("mouseenter",x),f.addEventListener("mousemove",h),f.addEventListener("mouseleave",m)});const S=document.querySelectorAll('a, button, [role="button"]');return S.forEach(f=>{f.addEventListener("mouseenter",g),f.addEventListener("mouseleave",v)}),()=>{window.removeEventListener("mousemove",l),cancelAnimationFrame(a.current),k.forEach(f=>{f.removeEventListener("mouseenter",x),f.removeEventListener("mousemove",h),f.removeEventListener("mouseleave",m)}),S.forEach(f=>{f.removeEventListener("mouseenter",g),f.removeEventListener("mouseleave",v)})}},[]),typeof window<"u"&&window.matchMedia("(hover: none)").matches?null:i.jsxs(i.Fragment,{children:[i.jsx("div",{ref:e,className:"cursor-dot"}),i.jsx("div",{ref:t,className:"cursor-aura"}),i.jsx("style",{children:`
        @media (hover: none) {
          .cursor-dot, .cursor-aura { display: none !important; }
        }
        *, *::before, *::after { cursor: none !important; }
        .cursor-dot {
          position: fixed; top: 0; left: 0;
          width: 6px; height: 6px;
          background: var(--blue-500);
          border-radius: 50%;
          pointer-events: none;
          z-index: 99999;
          will-change: transform;
          transition: opacity 0.2s;
        }
        .cursor-aura {
          position: fixed; top: 0; left: 0;
          width: 32px; height: 32px;
          border: 1.5px solid rgba(26,86,219,0.4);
          border-radius: 50%;
          pointer-events: none;
          z-index: 99998;
          will-change: transform;
          transition: width 0.25s cubic-bezier(0.23,1,0.32,1),
                      height 0.25s cubic-bezier(0.23,1,0.32,1),
                      opacity 0.25s ease,
                      border-color 0.25s ease;
          opacity: 0.5;
        }
      `})]})}function zm(){b.useEffect(()=>{const e=new IntersectionObserver(n=>{n.forEach(r=>{r.isIntersecting&&(r.target.classList.add("visible"),e.unobserve(r.target))})},{threshold:.1,rootMargin:"0px 0px -40px 0px"});return document.querySelectorAll(".reveal").forEach(n=>e.observe(n)),()=>e.disconnect()})}function Em(){const[e,t]=b.useState(!1),[n,r]=b.useState(!1),[a,s]=b.useState(!0);zm();const o=b.useCallback(l=>{(l.ctrlKey||l.metaKey)&&l.key==="k"&&(l.preventDefault(),r(c=>!c))},[]);return b.useEffect(()=>(window.addEventListener("keydown",o),()=>window.removeEventListener("keydown",o)),[o]),i.jsxs(i.Fragment,{children:[i.jsx(Cm,{}),i.jsx(Hf,{onLoginClick:()=>t(!0),onCmdOpen:()=>r(!0)}),i.jsxs("main",{children:[i.jsx(Jf,{}),i.jsx(tm,{}),i.jsx(rm,{}),i.jsx(am,{}),i.jsx(Nm,{}),i.jsx(um,{}),i.jsx(jm,{}),i.jsx(sm,{}),i.jsx(lm,{}),i.jsx(cm,{}),i.jsx(pm,{}),i.jsx(mm,{})]}),i.jsx(gm,{}),i.jsx(bm,{isOpen:e,onClose:()=>t(!1)}),i.jsx(km,{}),i.jsx(Pm,{open:n,onClose:()=>r(!1)}),a&&i.jsxs("div",{className:"cmd-hint-wrapper",style:{animation:"fadeInUp 0.6s 2s ease both",animationFillMode:"both"},children:[i.jsx("div",{className:"cmd-hint-label",children:"Quick Search!"}),i.jsx("button",{className:"cmd-hint-dismiss",onClick:()=>s(!1),"aria-label":"Dismiss",children:i.jsx(At,{size:11})}),i.jsxs("button",{className:"cmd-hint-btn",onClick:()=>r(!0),title:"Search features, pricing & more (Ctrl+K)","aria-label":"Open Quick Search",children:[i.jsx(rr,{size:22,strokeWidth:2}),i.jsx("span",{className:"cmd-hint-shortcut",children:"Ctrl+K"})]})]}),i.jsx("div",{role:"contentinfo",className:"sr-legal","aria-label":"Legal notice",children:"PraNaga™ is a proprietary software platform. All content, features, branding, and design are protected under applicable intellectual property laws. Unauthorized reproduction, modification, or distribution is prohibited. © 2025 PraNaga Technologies Pvt. Ltd."}),i.jsx("style",{children:`
        main { padding-top: 0; }
        .sr-legal {
          position: absolute;
          width: 1px; height: 1px; padding: 0;
          margin: -1px; overflow: hidden;
          clip: rect(0,0,0,0); white-space: nowrap; border: 0;
        }

        /* ── QUICK SEARCH FLOATING BUTTON (like the "Let's Chat!" example) ── */
        .cmd-hint-wrapper {
          position: fixed;
          bottom: 28px;
          right: 28px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          z-index: 8000;
          opacity: 0;
        }

        /* Label tag above the button — like "Let's Chat! WE ARE HERE" in the example */
        .cmd-hint-label {
          background: linear-gradient(135deg, #1a56db, #2970f5);
          color: white;
          font-family: 'Poppins', sans-serif;
          font-size: 0.7rem;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding: 5px 12px;
          border-radius: 99px;
          box-shadow: 0 4px 14px rgba(26,86,219,0.35);
          white-space: nowrap;
          animation: labelBounce 2.5s ease-in-out infinite 2.5s;
          position: relative;
        }
        /* Little arrow pointing down to button */
        .cmd-hint-label::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 50%;
          transform: translateX(-50%);
          border-left: 5px solid transparent;
          border-right: 5px solid transparent;
          border-top: 5px solid #2970f5;
        }
        @keyframes labelBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }

        /* Dismiss button — top-right corner */
        .cmd-hint-dismiss {
          position: absolute;
          top: -4px;
          right: -4px;
          width: 18px; height: 18px;
          background: var(--gray-700);
          color: white;
          border: 2px solid white;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          font-size: 9px;
          z-index: 2;
          transition: background 0.15s;
        }
        .cmd-hint-dismiss:hover { background: var(--accent-red); }

        /* Main circular button */
        .cmd-hint-btn {
          width: 58px; height: 58px;
          background: linear-gradient(135deg, #1a56db, #2970f5);
          border: none;
          border-radius: 50%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 2px;
          color: white;
          cursor: pointer;
          box-shadow: 0 6px 24px rgba(26,86,219,0.4), 0 2px 8px rgba(0,0,0,0.15);
          transition: all 0.25s cubic-bezier(0.34,1.56,0.64,1);
          position: relative;
        }
        .cmd-hint-btn:hover {
          transform: scale(1.1);
          box-shadow: 0 10px 32px rgba(26,86,219,0.5);
        }
        .cmd-hint-btn:active { transform: scale(0.96); }

        .cmd-hint-shortcut {
          font-family: 'Poppins', sans-serif;
          font-size: 0.45rem;
          font-weight: 700;
          letter-spacing: 0.02em;
          opacity: 0.85;
          line-height: 1;
        }

        /* Pulse ring animation */
        .cmd-hint-btn::before {
          content: '';
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          border: 2px solid rgba(26,86,219,0.4);
          animation: pulseRing 2s ease-in-out infinite 3s;
        }
        @keyframes pulseRing {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(1.4); opacity: 0; }
        }

        @media (max-width: 480px) {
          .cmd-hint-wrapper { bottom: 20px; right: 16px; }
          .cmd-hint-btn { width: 50px; height: 50px; }
        }
      `})]})}ui.createRoot(document.getElementById("root")).render(i.jsx(nd.StrictMode,{children:i.jsx(Em,{})}));
