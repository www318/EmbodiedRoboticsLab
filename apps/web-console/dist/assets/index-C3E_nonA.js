var m0=Object.defineProperty;var g0=(s,e,t)=>e in s?m0(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var Yu=(s,e,t)=>g0(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(a){if(a.ep)return;a.ep=!0;const l=t(a);fetch(a.href,l)}})();function Qg(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var qu={exports:{}},Yo={},Ku={exports:{}},gt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ym;function _0(){if(ym)return gt;ym=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),x=Symbol.iterator;function p(U){return U===null||typeof U!="object"?null:(U=x&&U[x]||U["@@iterator"],typeof U=="function"?U:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,w={};function M(U,X,pe){this.props=U,this.context=X,this.refs=w,this.updater=pe||S}M.prototype.isReactComponent={},M.prototype.setState=function(U,X){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,X,"setState")},M.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function g(){}g.prototype=M.prototype;function C(U,X,pe){this.props=U,this.context=X,this.refs=w,this.updater=pe||S}var R=C.prototype=new g;R.constructor=C,E(R,M.prototype),R.isPureReactComponent=!0;var A=Array.isArray,F=Object.prototype.hasOwnProperty,L={current:null},I={key:!0,ref:!0,__self:!0,__source:!0};function k(U,X,pe){var G,ce={},me=null,te=null;if(X!=null)for(G in X.ref!==void 0&&(te=X.ref),X.key!==void 0&&(me=""+X.key),X)F.call(X,G)&&!I.hasOwnProperty(G)&&(ce[G]=X[G]);var _e=arguments.length-2;if(_e===1)ce.children=pe;else if(1<_e){for(var ye=Array(_e),De=0;De<_e;De++)ye[De]=arguments[De+2];ce.children=ye}if(U&&U.defaultProps)for(G in _e=U.defaultProps,_e)ce[G]===void 0&&(ce[G]=_e[G]);return{$$typeof:s,type:U,key:me,ref:te,props:ce,_owner:L.current}}function P(U,X){return{$$typeof:s,type:U.type,key:X,ref:U.ref,props:U.props,_owner:U._owner}}function T(U){return typeof U=="object"&&U!==null&&U.$$typeof===s}function B(U){var X={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(pe){return X[pe]})}var Y=/\/+/g;function Q(U,X){return typeof U=="object"&&U!==null&&U.key!=null?B(""+U.key):X.toString(36)}function ie(U,X,pe,G,ce){var me=typeof U;(me==="undefined"||me==="boolean")&&(U=null);var te=!1;if(U===null)te=!0;else switch(me){case"string":case"number":te=!0;break;case"object":switch(U.$$typeof){case s:case e:te=!0}}if(te)return te=U,ce=ce(te),U=G===""?"."+Q(te,0):G,A(ce)?(pe="",U!=null&&(pe=U.replace(Y,"$&/")+"/"),ie(ce,X,pe,"",function(De){return De})):ce!=null&&(T(ce)&&(ce=P(ce,pe+(!ce.key||te&&te.key===ce.key?"":(""+ce.key).replace(Y,"$&/")+"/")+U)),X.push(ce)),1;if(te=0,G=G===""?".":G+":",A(U))for(var _e=0;_e<U.length;_e++){me=U[_e];var ye=G+Q(me,_e);te+=ie(me,X,pe,ye,ce)}else if(ye=p(U),typeof ye=="function")for(U=ye.call(U),_e=0;!(me=U.next()).done;)me=me.value,ye=G+Q(me,_e++),te+=ie(me,X,pe,ye,ce);else if(me==="object")throw X=String(U),Error("Objects are not valid as a React child (found: "+(X==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":X)+"). If you meant to render a collection of children, use an array instead.");return te}function he(U,X,pe){if(U==null)return U;var G=[],ce=0;return ie(U,G,"","",function(me){return X.call(pe,me,ce++)}),G}function le(U){if(U._status===-1){var X=U._result;X=X(),X.then(function(pe){(U._status===0||U._status===-1)&&(U._status=1,U._result=pe)},function(pe){(U._status===0||U._status===-1)&&(U._status=2,U._result=pe)}),U._status===-1&&(U._status=0,U._result=X)}if(U._status===1)return U._result.default;throw U._result}var fe={current:null},V={transition:null},ue={ReactCurrentDispatcher:fe,ReactCurrentBatchConfig:V,ReactCurrentOwner:L};function re(){throw Error("act(...) is not supported in production builds of React.")}return gt.Children={map:he,forEach:function(U,X,pe){he(U,function(){X.apply(this,arguments)},pe)},count:function(U){var X=0;return he(U,function(){X++}),X},toArray:function(U){return he(U,function(X){return X})||[]},only:function(U){if(!T(U))throw Error("React.Children.only expected to receive a single React element child.");return U}},gt.Component=M,gt.Fragment=t,gt.Profiler=a,gt.PureComponent=C,gt.StrictMode=r,gt.Suspense=f,gt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ue,gt.act=re,gt.cloneElement=function(U,X,pe){if(U==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+U+".");var G=E({},U.props),ce=U.key,me=U.ref,te=U._owner;if(X!=null){if(X.ref!==void 0&&(me=X.ref,te=L.current),X.key!==void 0&&(ce=""+X.key),U.type&&U.type.defaultProps)var _e=U.type.defaultProps;for(ye in X)F.call(X,ye)&&!I.hasOwnProperty(ye)&&(G[ye]=X[ye]===void 0&&_e!==void 0?_e[ye]:X[ye])}var ye=arguments.length-2;if(ye===1)G.children=pe;else if(1<ye){_e=Array(ye);for(var De=0;De<ye;De++)_e[De]=arguments[De+2];G.children=_e}return{$$typeof:s,type:U.type,key:ce,ref:me,props:G,_owner:te}},gt.createContext=function(U){return U={$$typeof:u,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},U.Provider={$$typeof:l,_context:U},U.Consumer=U},gt.createElement=k,gt.createFactory=function(U){var X=k.bind(null,U);return X.type=U,X},gt.createRef=function(){return{current:null}},gt.forwardRef=function(U){return{$$typeof:d,render:U}},gt.isValidElement=T,gt.lazy=function(U){return{$$typeof:_,_payload:{_status:-1,_result:U},_init:le}},gt.memo=function(U,X){return{$$typeof:m,type:U,compare:X===void 0?null:X}},gt.startTransition=function(U){var X=V.transition;V.transition={};try{U()}finally{V.transition=X}},gt.unstable_act=re,gt.useCallback=function(U,X){return fe.current.useCallback(U,X)},gt.useContext=function(U){return fe.current.useContext(U)},gt.useDebugValue=function(){},gt.useDeferredValue=function(U){return fe.current.useDeferredValue(U)},gt.useEffect=function(U,X){return fe.current.useEffect(U,X)},gt.useId=function(){return fe.current.useId()},gt.useImperativeHandle=function(U,X,pe){return fe.current.useImperativeHandle(U,X,pe)},gt.useInsertionEffect=function(U,X){return fe.current.useInsertionEffect(U,X)},gt.useLayoutEffect=function(U,X){return fe.current.useLayoutEffect(U,X)},gt.useMemo=function(U,X){return fe.current.useMemo(U,X)},gt.useReducer=function(U,X,pe){return fe.current.useReducer(U,X,pe)},gt.useRef=function(U){return fe.current.useRef(U)},gt.useState=function(U){return fe.current.useState(U)},gt.useSyncExternalStore=function(U,X,pe){return fe.current.useSyncExternalStore(U,X,pe)},gt.useTransition=function(){return fe.current.useTransition()},gt.version="18.3.1",gt}var Sm;function Lh(){return Sm||(Sm=1,Ku.exports=_0()),Ku.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mm;function v0(){if(Mm)return Yo;Mm=1;var s=Lh(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,a=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(d,f,m){var _,x={},p=null,S=null;m!==void 0&&(p=""+m),f.key!==void 0&&(p=""+f.key),f.ref!==void 0&&(S=f.ref);for(_ in f)r.call(f,_)&&!l.hasOwnProperty(_)&&(x[_]=f[_]);if(d&&d.defaultProps)for(_ in f=d.defaultProps,f)x[_]===void 0&&(x[_]=f[_]);return{$$typeof:e,type:d,key:p,ref:S,props:x,_owner:a.current}}return Yo.Fragment=t,Yo.jsx=u,Yo.jsxs=u,Yo}var Em;function x0(){return Em||(Em=1,qu.exports=v0()),qu.exports}var y=x0(),Ce=Lh();const y0=Qg(Ce);var Sl={},Zu={exports:{}},jn={},Qu={exports:{}},Ju={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wm;function S0(){return wm||(wm=1,(function(s){function e(V,ue){var re=V.length;V.push(ue);e:for(;0<re;){var U=re-1>>>1,X=V[U];if(0<a(X,ue))V[U]=ue,V[re]=X,re=U;else break e}}function t(V){return V.length===0?null:V[0]}function r(V){if(V.length===0)return null;var ue=V[0],re=V.pop();if(re!==ue){V[0]=re;e:for(var U=0,X=V.length,pe=X>>>1;U<pe;){var G=2*(U+1)-1,ce=V[G],me=G+1,te=V[me];if(0>a(ce,re))me<X&&0>a(te,ce)?(V[U]=te,V[me]=re,U=me):(V[U]=ce,V[G]=re,U=G);else if(me<X&&0>a(te,re))V[U]=te,V[me]=re,U=me;else break e}}return ue}function a(V,ue){var re=V.sortIndex-ue.sortIndex;return re!==0?re:V.id-ue.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,d=u.now();s.unstable_now=function(){return u.now()-d}}var f=[],m=[],_=1,x=null,p=3,S=!1,E=!1,w=!1,M=typeof setTimeout=="function"?setTimeout:null,g=typeof clearTimeout=="function"?clearTimeout:null,C=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function R(V){for(var ue=t(m);ue!==null;){if(ue.callback===null)r(m);else if(ue.startTime<=V)r(m),ue.sortIndex=ue.expirationTime,e(f,ue);else break;ue=t(m)}}function A(V){if(w=!1,R(V),!E)if(t(f)!==null)E=!0,le(F);else{var ue=t(m);ue!==null&&fe(A,ue.startTime-V)}}function F(V,ue){E=!1,w&&(w=!1,g(k),k=-1),S=!0;var re=p;try{for(R(ue),x=t(f);x!==null&&(!(x.expirationTime>ue)||V&&!B());){var U=x.callback;if(typeof U=="function"){x.callback=null,p=x.priorityLevel;var X=U(x.expirationTime<=ue);ue=s.unstable_now(),typeof X=="function"?x.callback=X:x===t(f)&&r(f),R(ue)}else r(f);x=t(f)}if(x!==null)var pe=!0;else{var G=t(m);G!==null&&fe(A,G.startTime-ue),pe=!1}return pe}finally{x=null,p=re,S=!1}}var L=!1,I=null,k=-1,P=5,T=-1;function B(){return!(s.unstable_now()-T<P)}function Y(){if(I!==null){var V=s.unstable_now();T=V;var ue=!0;try{ue=I(!0,V)}finally{ue?Q():(L=!1,I=null)}}else L=!1}var Q;if(typeof C=="function")Q=function(){C(Y)};else if(typeof MessageChannel<"u"){var ie=new MessageChannel,he=ie.port2;ie.port1.onmessage=Y,Q=function(){he.postMessage(null)}}else Q=function(){M(Y,0)};function le(V){I=V,L||(L=!0,Q())}function fe(V,ue){k=M(function(){V(s.unstable_now())},ue)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(V){V.callback=null},s.unstable_continueExecution=function(){E||S||(E=!0,le(F))},s.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<V?Math.floor(1e3/V):5},s.unstable_getCurrentPriorityLevel=function(){return p},s.unstable_getFirstCallbackNode=function(){return t(f)},s.unstable_next=function(V){switch(p){case 1:case 2:case 3:var ue=3;break;default:ue=p}var re=p;p=ue;try{return V()}finally{p=re}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(V,ue){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var re=p;p=V;try{return ue()}finally{p=re}},s.unstable_scheduleCallback=function(V,ue,re){var U=s.unstable_now();switch(typeof re=="object"&&re!==null?(re=re.delay,re=typeof re=="number"&&0<re?U+re:U):re=U,V){case 1:var X=-1;break;case 2:X=250;break;case 5:X=1073741823;break;case 4:X=1e4;break;default:X=5e3}return X=re+X,V={id:_++,callback:ue,priorityLevel:V,startTime:re,expirationTime:X,sortIndex:-1},re>U?(V.sortIndex=re,e(m,V),t(f)===null&&V===t(m)&&(w?(g(k),k=-1):w=!0,fe(A,re-U))):(V.sortIndex=X,e(f,V),E||S||(E=!0,le(F))),V},s.unstable_shouldYield=B,s.unstable_wrapCallback=function(V){var ue=p;return function(){var re=p;p=ue;try{return V.apply(this,arguments)}finally{p=re}}}})(Ju)),Ju}var Tm;function M0(){return Tm||(Tm=1,Qu.exports=S0()),Qu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Am;function E0(){if(Am)return jn;Am=1;var s=Lh(),e=M0();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,o=1;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,a={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(a[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,m=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,_={},x={};function p(n){return f.call(x,n)?!0:f.call(_,n)?!1:m.test(n)?x[n]=!0:(_[n]=!0,!1)}function S(n,i,o,c){if(o!==null&&o.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:o!==null?!o.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function E(n,i,o,c){if(i===null||typeof i>"u"||S(n,i,o,c))return!0;if(c)return!1;if(o!==null)switch(o.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function w(n,i,o,c,h,v,b){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=h,this.mustUseProperty=o,this.propertyName=n,this.type=i,this.sanitizeURL=v,this.removeEmptyString=b}var M={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){M[n]=new w(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];M[i]=new w(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){M[n]=new w(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){M[n]=new w(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){M[n]=new w(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){M[n]=new w(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){M[n]=new w(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){M[n]=new w(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){M[n]=new w(n,5,!1,n.toLowerCase(),null,!1,!1)});var g=/[\-:]([a-z])/g;function C(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(g,C);M[i]=new w(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(g,C);M[i]=new w(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(g,C);M[i]=new w(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){M[n]=new w(n,1,!1,n.toLowerCase(),null,!1,!1)}),M.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){M[n]=new w(n,1,!1,n.toLowerCase(),null,!0,!0)});function R(n,i,o,c){var h=M.hasOwnProperty(i)?M[i]:null;(h!==null?h.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(E(i,o,h,c)&&(o=null),c||h===null?p(i)&&(o===null?n.removeAttribute(i):n.setAttribute(i,""+o)):h.mustUseProperty?n[h.propertyName]=o===null?h.type===3?!1:"":o:(i=h.attributeName,c=h.attributeNamespace,o===null?n.removeAttribute(i):(h=h.type,o=h===3||h===4&&o===!0?"":""+o,c?n.setAttributeNS(c,i,o):n.setAttribute(i,o))))}var A=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,F=Symbol.for("react.element"),L=Symbol.for("react.portal"),I=Symbol.for("react.fragment"),k=Symbol.for("react.strict_mode"),P=Symbol.for("react.profiler"),T=Symbol.for("react.provider"),B=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),Q=Symbol.for("react.suspense"),ie=Symbol.for("react.suspense_list"),he=Symbol.for("react.memo"),le=Symbol.for("react.lazy"),fe=Symbol.for("react.offscreen"),V=Symbol.iterator;function ue(n){return n===null||typeof n!="object"?null:(n=V&&n[V]||n["@@iterator"],typeof n=="function"?n:null)}var re=Object.assign,U;function X(n){if(U===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);U=i&&i[1]||""}return`
`+U+n}var pe=!1;function G(n,i){if(!n||pe)return"";pe=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(se){var c=se}Reflect.construct(n,[],i)}else{try{i.call()}catch(se){c=se}n.call(i.prototype)}else{try{throw Error()}catch(se){c=se}n()}}catch(se){if(se&&c&&typeof se.stack=="string"){for(var h=se.stack.split(`
`),v=c.stack.split(`
`),b=h.length-1,z=v.length-1;1<=b&&0<=z&&h[b]!==v[z];)z--;for(;1<=b&&0<=z;b--,z--)if(h[b]!==v[z]){if(b!==1||z!==1)do if(b--,z--,0>z||h[b]!==v[z]){var j=`
`+h[b].replace(" at new "," at ");return n.displayName&&j.includes("<anonymous>")&&(j=j.replace("<anonymous>",n.displayName)),j}while(1<=b&&0<=z);break}}}finally{pe=!1,Error.prepareStackTrace=o}return(n=n?n.displayName||n.name:"")?X(n):""}function ce(n){switch(n.tag){case 5:return X(n.type);case 16:return X("Lazy");case 13:return X("Suspense");case 19:return X("SuspenseList");case 0:case 2:case 15:return n=G(n.type,!1),n;case 11:return n=G(n.type.render,!1),n;case 1:return n=G(n.type,!0),n;default:return""}}function me(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case I:return"Fragment";case L:return"Portal";case P:return"Profiler";case k:return"StrictMode";case Q:return"Suspense";case ie:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case B:return(n.displayName||"Context")+".Consumer";case T:return(n._context.displayName||"Context")+".Provider";case Y:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case he:return i=n.displayName||null,i!==null?i:me(n.type)||"Memo";case le:i=n._payload,n=n._init;try{return me(n(i))}catch{}}return null}function te(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return me(i);case 8:return i===k?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function _e(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function ye(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function De(n){var i=ye(n)?"checked":"value",o=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var h=o.get,v=o.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return h.call(this)},set:function(b){c=""+b,v.call(this,b)}}),Object.defineProperty(n,i,{enumerable:o.enumerable}),{getValue:function(){return c},setValue:function(b){c=""+b},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function yt(n){n._valueTracker||(n._valueTracker=De(n))}function pt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var o=i.getValue(),c="";return n&&(c=ye(n)?n.checked?"true":"false":n.value),n=c,n!==o?(i.setValue(n),!0):!1}function Rt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function q(n,i){var o=i.checked;return re({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??n._wrapperState.initialChecked})}function cn(n,i){var o=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;o=_e(i.value!=null?i.value:o),n._wrapperState={initialChecked:c,initialValue:o,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Ke(n,i){i=i.checked,i!=null&&R(n,"checked",i,!1)}function Qe(n,i){Ke(n,i);var o=_e(i.value),c=i.type;if(o!=null)c==="number"?(o===0&&n.value===""||n.value!=o)&&(n.value=""+o):n.value!==""+o&&(n.value=""+o);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Ct(n,i.type,o):i.hasOwnProperty("defaultValue")&&Ct(n,i.type,_e(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Ze(n,i,o){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,o||i===n.value||(n.value=i),n.defaultValue=i}o=n.name,o!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,o!==""&&(n.name=o)}function Ct(n,i,o){(i!=="number"||Rt(n.ownerDocument)!==n)&&(o==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+o&&(n.defaultValue=""+o))}var qe=Array.isArray;function O(n,i,o,c){if(n=n.options,i){i={};for(var h=0;h<o.length;h++)i["$"+o[h]]=!0;for(o=0;o<n.length;o++)h=i.hasOwnProperty("$"+n[o].value),n[o].selected!==h&&(n[o].selected=h),h&&c&&(n[o].defaultSelected=!0)}else{for(o=""+_e(o),i=null,h=0;h<n.length;h++){if(n[h].value===o){n[h].selected=!0,c&&(n[h].defaultSelected=!0);return}i!==null||n[h].disabled||(i=n[h])}i!==null&&(i.selected=!0)}}function N(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return re({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function ne(n,i){var o=i.value;if(o==null){if(o=i.children,i=i.defaultValue,o!=null){if(i!=null)throw Error(t(92));if(qe(o)){if(1<o.length)throw Error(t(93));o=o[0]}i=o}i==null&&(i=""),o=i}n._wrapperState={initialValue:_e(o)}}function xe(n,i){var o=_e(i.value),c=_e(i.defaultValue);o!=null&&(o=""+o,o!==n.value&&(n.value=o),i.defaultValue==null&&n.defaultValue!==o&&(n.defaultValue=o)),c!=null&&(n.defaultValue=""+c)}function Me(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function ge(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ge(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?ge(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Pe,Oe=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,o,c,h){MSApp.execUnsafeLocalFunction(function(){return n(i,o,c,h)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Pe=Pe||document.createElement("div"),Pe.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Pe.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function ft(n,i){if(i){var o=n.firstChild;if(o&&o===n.lastChild&&o.nodeType===3){o.nodeValue=i;return}}n.textContent=i}var Te={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ze=["Webkit","ms","Moz","O"];Object.keys(Te).forEach(function(n){ze.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Te[i]=Te[n]})});function tt(n,i,o){return i==null||typeof i=="boolean"||i===""?"":o||typeof i!="number"||i===0||Te.hasOwnProperty(n)&&Te[n]?(""+i).trim():i+"px"}function nt(n,i){n=n.style;for(var o in i)if(i.hasOwnProperty(o)){var c=o.indexOf("--")===0,h=tt(o,i[o],c);o==="float"&&(o="cssFloat"),c?n.setProperty(o,h):n[o]=h}}var Be=re({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function mt(n,i){if(i){if(Be[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function lt(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var bt=null;function $(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ne=null,de=null,ve=null;function Ue(n){if(n=Do(n)){if(typeof Ne!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Fa(i),Ne(n.stateNode,n.type,i))}}function Ie(n){de?ve?ve.push(n):ve=[n]:de=n}function ct(){if(de){var n=de,i=ve;if(ve=de=null,Ue(n),i)for(n=0;n<i.length;n++)Ue(i[n])}}function zt(n,i){return n(i)}function Qt(){}var St=!1;function In(n,i,o){if(St)return n(i,o);St=!0;try{return zt(n,i,o)}finally{St=!1,(de!==null||ve!==null)&&(Qt(),ct())}}function Tn(n,i){var o=n.stateNode;if(o===null)return null;var c=Fa(o);if(c===null)return null;o=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(o&&typeof o!="function")throw Error(t(231,i,typeof o));return o}var gs=!1;if(d)try{var or={};Object.defineProperty(or,"passive",{get:function(){gs=!0}}),window.addEventListener("test",or,or),window.removeEventListener("test",or,or)}catch{gs=!1}function Fi(n,i,o,c,h,v,b,z,j){var se=Array.prototype.slice.call(arguments,3);try{i.apply(o,se)}catch(Ee){this.onError(Ee)}}var Oi=!1,Br=null,jr=!1,ar=null,ga={onError:function(n){Oi=!0,Br=n}};function _s(n,i,o,c,h,v,b,z,j){Oi=!1,Br=null,Fi.apply(ga,arguments)}function _a(n,i,o,c,h,v,b,z,j){if(_s.apply(this,arguments),Oi){if(Oi){var se=Br;Oi=!1,Br=null}else throw Error(t(198));jr||(jr=!0,ar=se)}}function bi(n){var i=n,o=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(o=i.return),n=i.return;while(n)}return i.tag===3?o:null}function va(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function xa(n){if(bi(n)!==n)throw Error(t(188))}function gc(n){var i=n.alternate;if(!i){if(i=bi(n),i===null)throw Error(t(188));return i!==n?null:n}for(var o=n,c=i;;){var h=o.return;if(h===null)break;var v=h.alternate;if(v===null){if(c=h.return,c!==null){o=c;continue}break}if(h.child===v.child){for(v=h.child;v;){if(v===o)return xa(h),n;if(v===c)return xa(h),i;v=v.sibling}throw Error(t(188))}if(o.return!==c.return)o=h,c=v;else{for(var b=!1,z=h.child;z;){if(z===o){b=!0,o=h,c=v;break}if(z===c){b=!0,c=h,o=v;break}z=z.sibling}if(!b){for(z=v.child;z;){if(z===o){b=!0,o=v,c=h;break}if(z===c){b=!0,c=v,o=h;break}z=z.sibling}if(!b)throw Error(t(189))}}if(o.alternate!==c)throw Error(t(190))}if(o.tag!==3)throw Error(t(188));return o.stateNode.current===o?n:i}function D(n){return n=gc(n),n!==null?K(n):null}function K(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=K(n);if(i!==null)return i;n=n.sibling}return null}var oe=e.unstable_scheduleCallback,ae=e.unstable_cancelCallback,Z=e.unstable_shouldYield,Re=e.unstable_requestPaint,Ae=e.unstable_now,We=e.unstable_getCurrentPriorityLevel,He=e.unstable_ImmediatePriority,it=e.unstable_UserBlockingPriority,ot=e.unstable_NormalPriority,Xe=e.unstable_LowPriority,xt=e.unstable_IdlePriority,At=null,_t=null;function gn(n){if(_t&&typeof _t.onCommitFiberRoot=="function")try{_t.onCommitFiberRoot(At,n,void 0,(n.current.flags&128)===128)}catch{}}var ut=Math.clz32?Math.clz32:wt,Ye=Math.log,di=Math.LN2;function wt(n){return n>>>=0,n===0?32:31-(Ye(n)/di|0)|0}var _n=64,hi=4194304;function Jt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Ri(n,i){var o=n.pendingLanes;if(o===0)return 0;var c=0,h=n.suspendedLanes,v=n.pingedLanes,b=o&268435455;if(b!==0){var z=b&~h;z!==0?c=Jt(z):(v&=b,v!==0&&(c=Jt(v)))}else b=o&~h,b!==0?c=Jt(b):v!==0&&(c=Jt(v));if(c===0)return 0;if(i!==0&&i!==c&&(i&h)===0&&(h=c&-c,v=i&-i,h>=v||h===16&&(v&4194240)!==0))return i;if((c&4)!==0&&(c|=o&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)o=31-ut(i),h=1<<o,c|=n[o],i&=~h;return c}function Ft(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Jn(n,i){for(var o=n.suspendedLanes,c=n.pingedLanes,h=n.expirationTimes,v=n.pendingLanes;0<v;){var b=31-ut(v),z=1<<b,j=h[b];j===-1?((z&o)===0||(z&c)!==0)&&(h[b]=Ft(z,i)):j<=i&&(n.expiredLanes|=z),v&=~z}}function ki(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function An(){var n=_n;return _n<<=1,(_n&4194240)===0&&(_n=64),n}function ei(n){for(var i=[],o=0;31>o;o++)i.push(n);return i}function Un(n,i,o){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-ut(i),n[i]=o}function ya(n,i){var o=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<o;){var h=31-ut(o),v=1<<h;i[h]=0,c[h]=-1,n[h]=-1,o&=~v}}function _c(n,i){var o=n.entangledLanes|=i;for(n=n.entanglements;o;){var c=31-ut(o),h=1<<c;h&i|n[c]&i&&(n[c]|=i),o&=~h}}var Pt=0;function Zh(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Qh,vc,Jh,ef,tf,xc=!1,Sa=[],lr=null,cr=null,ur=null,_o=new Map,vo=new Map,dr=[],O_="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function nf(n,i){switch(n){case"focusin":case"focusout":lr=null;break;case"dragenter":case"dragleave":cr=null;break;case"mouseover":case"mouseout":ur=null;break;case"pointerover":case"pointerout":_o.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":vo.delete(i.pointerId)}}function xo(n,i,o,c,h,v){return n===null||n.nativeEvent!==v?(n={blockedOn:i,domEventName:o,eventSystemFlags:c,nativeEvent:v,targetContainers:[h]},i!==null&&(i=Do(i),i!==null&&vc(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,h!==null&&i.indexOf(h)===-1&&i.push(h),n)}function k_(n,i,o,c,h){switch(i){case"focusin":return lr=xo(lr,n,i,o,c,h),!0;case"dragenter":return cr=xo(cr,n,i,o,c,h),!0;case"mouseover":return ur=xo(ur,n,i,o,c,h),!0;case"pointerover":var v=h.pointerId;return _o.set(v,xo(_o.get(v)||null,n,i,o,c,h)),!0;case"gotpointercapture":return v=h.pointerId,vo.set(v,xo(vo.get(v)||null,n,i,o,c,h)),!0}return!1}function rf(n){var i=Hr(n.target);if(i!==null){var o=bi(i);if(o!==null){if(i=o.tag,i===13){if(i=va(o),i!==null){n.blockedOn=i,tf(n.priority,function(){Jh(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){n.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Ma(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var o=Sc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(o===null){o=n.nativeEvent;var c=new o.constructor(o.type,o);bt=c,o.target.dispatchEvent(c),bt=null}else return i=Do(o),i!==null&&vc(i),n.blockedOn=o,!1;i.shift()}return!0}function sf(n,i,o){Ma(n)&&o.delete(i)}function z_(){xc=!1,lr!==null&&Ma(lr)&&(lr=null),cr!==null&&Ma(cr)&&(cr=null),ur!==null&&Ma(ur)&&(ur=null),_o.forEach(sf),vo.forEach(sf)}function yo(n,i){n.blockedOn===i&&(n.blockedOn=null,xc||(xc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,z_)))}function So(n){function i(h){return yo(h,n)}if(0<Sa.length){yo(Sa[0],n);for(var o=1;o<Sa.length;o++){var c=Sa[o];c.blockedOn===n&&(c.blockedOn=null)}}for(lr!==null&&yo(lr,n),cr!==null&&yo(cr,n),ur!==null&&yo(ur,n),_o.forEach(i),vo.forEach(i),o=0;o<dr.length;o++)c=dr[o],c.blockedOn===n&&(c.blockedOn=null);for(;0<dr.length&&(o=dr[0],o.blockedOn===null);)rf(o),o.blockedOn===null&&dr.shift()}var vs=A.ReactCurrentBatchConfig,Ea=!0;function B_(n,i,o,c){var h=Pt,v=vs.transition;vs.transition=null;try{Pt=1,yc(n,i,o,c)}finally{Pt=h,vs.transition=v}}function j_(n,i,o,c){var h=Pt,v=vs.transition;vs.transition=null;try{Pt=4,yc(n,i,o,c)}finally{Pt=h,vs.transition=v}}function yc(n,i,o,c){if(Ea){var h=Sc(n,i,o,c);if(h===null)kc(n,i,c,wa,o),nf(n,c);else if(k_(h,n,i,o,c))c.stopPropagation();else if(nf(n,c),i&4&&-1<O_.indexOf(n)){for(;h!==null;){var v=Do(h);if(v!==null&&Qh(v),v=Sc(n,i,o,c),v===null&&kc(n,i,c,wa,o),v===h)break;h=v}h!==null&&c.stopPropagation()}else kc(n,i,c,null,o)}}var wa=null;function Sc(n,i,o,c){if(wa=null,n=$(c),n=Hr(n),n!==null)if(i=bi(n),i===null)n=null;else if(o=i.tag,o===13){if(n=va(i),n!==null)return n;n=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return wa=n,null}function of(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(We()){case He:return 1;case it:return 4;case ot:case Xe:return 16;case xt:return 536870912;default:return 16}default:return 16}}var hr=null,Mc=null,Ta=null;function af(){if(Ta)return Ta;var n,i=Mc,o=i.length,c,h="value"in hr?hr.value:hr.textContent,v=h.length;for(n=0;n<o&&i[n]===h[n];n++);var b=o-n;for(c=1;c<=b&&i[o-c]===h[v-c];c++);return Ta=h.slice(n,1<c?1-c:void 0)}function Aa(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function ba(){return!0}function lf(){return!1}function Gn(n){function i(o,c,h,v,b){this._reactName=o,this._targetInst=h,this.type=c,this.nativeEvent=v,this.target=b,this.currentTarget=null;for(var z in n)n.hasOwnProperty(z)&&(o=n[z],this[z]=o?o(v):v[z]);return this.isDefaultPrevented=(v.defaultPrevented!=null?v.defaultPrevented:v.returnValue===!1)?ba:lf,this.isPropagationStopped=lf,this}return re(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=ba)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=ba)},persist:function(){},isPersistent:ba}),i}var xs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ec=Gn(xs),Mo=re({},xs,{view:0,detail:0}),H_=Gn(Mo),wc,Tc,Eo,Ra=re({},Mo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:bc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Eo&&(Eo&&n.type==="mousemove"?(wc=n.screenX-Eo.screenX,Tc=n.screenY-Eo.screenY):Tc=wc=0,Eo=n),wc)},movementY:function(n){return"movementY"in n?n.movementY:Tc}}),cf=Gn(Ra),V_=re({},Ra,{dataTransfer:0}),G_=Gn(V_),W_=re({},Mo,{relatedTarget:0}),Ac=Gn(W_),X_=re({},xs,{animationName:0,elapsedTime:0,pseudoElement:0}),$_=Gn(X_),Y_=re({},xs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),q_=Gn(Y_),K_=re({},xs,{data:0}),uf=Gn(K_),Z_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Q_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},J_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ev(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=J_[n])?!!i[n]:!1}function bc(){return ev}var tv=re({},Mo,{key:function(n){if(n.key){var i=Z_[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Aa(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Q_[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:bc,charCode:function(n){return n.type==="keypress"?Aa(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Aa(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),nv=Gn(tv),iv=re({},Ra,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),df=Gn(iv),rv=re({},Mo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:bc}),sv=Gn(rv),ov=re({},xs,{propertyName:0,elapsedTime:0,pseudoElement:0}),av=Gn(ov),lv=re({},Ra,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),cv=Gn(lv),uv=[9,13,27,32],Rc=d&&"CompositionEvent"in window,wo=null;d&&"documentMode"in document&&(wo=document.documentMode);var dv=d&&"TextEvent"in window&&!wo,hf=d&&(!Rc||wo&&8<wo&&11>=wo),ff=" ",pf=!1;function mf(n,i){switch(n){case"keyup":return uv.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function gf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ys=!1;function hv(n,i){switch(n){case"compositionend":return gf(i);case"keypress":return i.which!==32?null:(pf=!0,ff);case"textInput":return n=i.data,n===ff&&pf?null:n;default:return null}}function fv(n,i){if(ys)return n==="compositionend"||!Rc&&mf(n,i)?(n=af(),Ta=Mc=hr=null,ys=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return hf&&i.locale!=="ko"?null:i.data;default:return null}}var pv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function _f(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!pv[n.type]:i==="textarea"}function vf(n,i,o,c){Ie(c),i=Da(i,"onChange"),0<i.length&&(o=new Ec("onChange","change",null,o,c),n.push({event:o,listeners:i}))}var To=null,Ao=null;function mv(n){Ff(n,0)}function Ca(n){var i=Ts(n);if(pt(i))return n}function gv(n,i){if(n==="change")return i}var xf=!1;if(d){var Cc;if(d){var Pc="oninput"in document;if(!Pc){var yf=document.createElement("div");yf.setAttribute("oninput","return;"),Pc=typeof yf.oninput=="function"}Cc=Pc}else Cc=!1;xf=Cc&&(!document.documentMode||9<document.documentMode)}function Sf(){To&&(To.detachEvent("onpropertychange",Mf),Ao=To=null)}function Mf(n){if(n.propertyName==="value"&&Ca(Ao)){var i=[];vf(i,Ao,n,$(n)),In(mv,i)}}function _v(n,i,o){n==="focusin"?(Sf(),To=i,Ao=o,To.attachEvent("onpropertychange",Mf)):n==="focusout"&&Sf()}function vv(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Ca(Ao)}function xv(n,i){if(n==="click")return Ca(i)}function yv(n,i){if(n==="input"||n==="change")return Ca(i)}function Sv(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var fi=typeof Object.is=="function"?Object.is:Sv;function bo(n,i){if(fi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var o=Object.keys(n),c=Object.keys(i);if(o.length!==c.length)return!1;for(c=0;c<o.length;c++){var h=o[c];if(!f.call(i,h)||!fi(n[h],i[h]))return!1}return!0}function Ef(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function wf(n,i){var o=Ef(n);n=0;for(var c;o;){if(o.nodeType===3){if(c=n+o.textContent.length,n<=i&&c>=i)return{node:o,offset:i-n};n=c}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=Ef(o)}}function Tf(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Tf(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Af(){for(var n=window,i=Rt();i instanceof n.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)n=i.contentWindow;else break;i=Rt(n.document)}return i}function Nc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function Mv(n){var i=Af(),o=n.focusedElem,c=n.selectionRange;if(i!==o&&o&&o.ownerDocument&&Tf(o.ownerDocument.documentElement,o)){if(c!==null&&Nc(o)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in o)o.selectionStart=i,o.selectionEnd=Math.min(n,o.value.length);else if(n=(i=o.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var h=o.textContent.length,v=Math.min(c.start,h);c=c.end===void 0?v:Math.min(c.end,h),!n.extend&&v>c&&(h=c,c=v,v=h),h=wf(o,v);var b=wf(o,c);h&&b&&(n.rangeCount!==1||n.anchorNode!==h.node||n.anchorOffset!==h.offset||n.focusNode!==b.node||n.focusOffset!==b.offset)&&(i=i.createRange(),i.setStart(h.node,h.offset),n.removeAllRanges(),v>c?(n.addRange(i),n.extend(b.node,b.offset)):(i.setEnd(b.node,b.offset),n.addRange(i)))}}for(i=[],n=o;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<i.length;o++)n=i[o],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Ev=d&&"documentMode"in document&&11>=document.documentMode,Ss=null,Lc=null,Ro=null,Dc=!1;function bf(n,i,o){var c=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;Dc||Ss==null||Ss!==Rt(c)||(c=Ss,"selectionStart"in c&&Nc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Ro&&bo(Ro,c)||(Ro=c,c=Da(Lc,"onSelect"),0<c.length&&(i=new Ec("onSelect","select",null,i,o),n.push({event:i,listeners:c}),i.target=Ss)))}function Pa(n,i){var o={};return o[n.toLowerCase()]=i.toLowerCase(),o["Webkit"+n]="webkit"+i,o["Moz"+n]="moz"+i,o}var Ms={animationend:Pa("Animation","AnimationEnd"),animationiteration:Pa("Animation","AnimationIteration"),animationstart:Pa("Animation","AnimationStart"),transitionend:Pa("Transition","TransitionEnd")},Ic={},Rf={};d&&(Rf=document.createElement("div").style,"AnimationEvent"in window||(delete Ms.animationend.animation,delete Ms.animationiteration.animation,delete Ms.animationstart.animation),"TransitionEvent"in window||delete Ms.transitionend.transition);function Na(n){if(Ic[n])return Ic[n];if(!Ms[n])return n;var i=Ms[n],o;for(o in i)if(i.hasOwnProperty(o)&&o in Rf)return Ic[n]=i[o];return n}var Cf=Na("animationend"),Pf=Na("animationiteration"),Nf=Na("animationstart"),Lf=Na("transitionend"),Df=new Map,If="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function fr(n,i){Df.set(n,i),l(i,[n])}for(var Uc=0;Uc<If.length;Uc++){var Fc=If[Uc],wv=Fc.toLowerCase(),Tv=Fc[0].toUpperCase()+Fc.slice(1);fr(wv,"on"+Tv)}fr(Cf,"onAnimationEnd"),fr(Pf,"onAnimationIteration"),fr(Nf,"onAnimationStart"),fr("dblclick","onDoubleClick"),fr("focusin","onFocus"),fr("focusout","onBlur"),fr(Lf,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Co="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Av=new Set("cancel close invalid load scroll toggle".split(" ").concat(Co));function Uf(n,i,o){var c=n.type||"unknown-event";n.currentTarget=o,_a(c,i,void 0,n),n.currentTarget=null}function Ff(n,i){i=(i&4)!==0;for(var o=0;o<n.length;o++){var c=n[o],h=c.event;c=c.listeners;e:{var v=void 0;if(i)for(var b=c.length-1;0<=b;b--){var z=c[b],j=z.instance,se=z.currentTarget;if(z=z.listener,j!==v&&h.isPropagationStopped())break e;Uf(h,z,se),v=j}else for(b=0;b<c.length;b++){if(z=c[b],j=z.instance,se=z.currentTarget,z=z.listener,j!==v&&h.isPropagationStopped())break e;Uf(h,z,se),v=j}}}if(jr)throw n=ar,jr=!1,ar=null,n}function Bt(n,i){var o=i[Gc];o===void 0&&(o=i[Gc]=new Set);var c=n+"__bubble";o.has(c)||(Of(i,n,2,!1),o.add(c))}function Oc(n,i,o){var c=0;i&&(c|=4),Of(o,n,c,i)}var La="_reactListening"+Math.random().toString(36).slice(2);function Po(n){if(!n[La]){n[La]=!0,r.forEach(function(o){o!=="selectionchange"&&(Av.has(o)||Oc(o,!1,n),Oc(o,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[La]||(i[La]=!0,Oc("selectionchange",!1,i))}}function Of(n,i,o,c){switch(of(i)){case 1:var h=B_;break;case 4:h=j_;break;default:h=yc}o=h.bind(null,i,o,n),h=void 0,!gs||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(h=!0),c?h!==void 0?n.addEventListener(i,o,{capture:!0,passive:h}):n.addEventListener(i,o,!0):h!==void 0?n.addEventListener(i,o,{passive:h}):n.addEventListener(i,o,!1)}function kc(n,i,o,c,h){var v=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var b=c.tag;if(b===3||b===4){var z=c.stateNode.containerInfo;if(z===h||z.nodeType===8&&z.parentNode===h)break;if(b===4)for(b=c.return;b!==null;){var j=b.tag;if((j===3||j===4)&&(j=b.stateNode.containerInfo,j===h||j.nodeType===8&&j.parentNode===h))return;b=b.return}for(;z!==null;){if(b=Hr(z),b===null)return;if(j=b.tag,j===5||j===6){c=v=b;continue e}z=z.parentNode}}c=c.return}In(function(){var se=v,Ee=$(o),we=[];e:{var Se=Df.get(n);if(Se!==void 0){var Fe=Ec,je=n;switch(n){case"keypress":if(Aa(o)===0)break e;case"keydown":case"keyup":Fe=nv;break;case"focusin":je="focus",Fe=Ac;break;case"focusout":je="blur",Fe=Ac;break;case"beforeblur":case"afterblur":Fe=Ac;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Fe=cf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Fe=G_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Fe=sv;break;case Cf:case Pf:case Nf:Fe=$_;break;case Lf:Fe=av;break;case"scroll":Fe=H_;break;case"wheel":Fe=cv;break;case"copy":case"cut":case"paste":Fe=q_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Fe=df}var Ve=(i&4)!==0,$t=!Ve&&n==="scroll",J=Ve?Se!==null?Se+"Capture":null:Se;Ve=[];for(var W=se,ee;W!==null;){ee=W;var be=ee.stateNode;if(ee.tag===5&&be!==null&&(ee=be,J!==null&&(be=Tn(W,J),be!=null&&Ve.push(No(W,be,ee)))),$t)break;W=W.return}0<Ve.length&&(Se=new Fe(Se,je,null,o,Ee),we.push({event:Se,listeners:Ve}))}}if((i&7)===0){e:{if(Se=n==="mouseover"||n==="pointerover",Fe=n==="mouseout"||n==="pointerout",Se&&o!==bt&&(je=o.relatedTarget||o.fromElement)&&(Hr(je)||je[zi]))break e;if((Fe||Se)&&(Se=Ee.window===Ee?Ee:(Se=Ee.ownerDocument)?Se.defaultView||Se.parentWindow:window,Fe?(je=o.relatedTarget||o.toElement,Fe=se,je=je?Hr(je):null,je!==null&&($t=bi(je),je!==$t||je.tag!==5&&je.tag!==6)&&(je=null)):(Fe=null,je=se),Fe!==je)){if(Ve=cf,be="onMouseLeave",J="onMouseEnter",W="mouse",(n==="pointerout"||n==="pointerover")&&(Ve=df,be="onPointerLeave",J="onPointerEnter",W="pointer"),$t=Fe==null?Se:Ts(Fe),ee=je==null?Se:Ts(je),Se=new Ve(be,W+"leave",Fe,o,Ee),Se.target=$t,Se.relatedTarget=ee,be=null,Hr(Ee)===se&&(Ve=new Ve(J,W+"enter",je,o,Ee),Ve.target=ee,Ve.relatedTarget=$t,be=Ve),$t=be,Fe&&je)t:{for(Ve=Fe,J=je,W=0,ee=Ve;ee;ee=Es(ee))W++;for(ee=0,be=J;be;be=Es(be))ee++;for(;0<W-ee;)Ve=Es(Ve),W--;for(;0<ee-W;)J=Es(J),ee--;for(;W--;){if(Ve===J||J!==null&&Ve===J.alternate)break t;Ve=Es(Ve),J=Es(J)}Ve=null}else Ve=null;Fe!==null&&kf(we,Se,Fe,Ve,!1),je!==null&&$t!==null&&kf(we,$t,je,Ve,!0)}}e:{if(Se=se?Ts(se):window,Fe=Se.nodeName&&Se.nodeName.toLowerCase(),Fe==="select"||Fe==="input"&&Se.type==="file")var $e=gv;else if(_f(Se))if(xf)$e=yv;else{$e=vv;var Je=_v}else(Fe=Se.nodeName)&&Fe.toLowerCase()==="input"&&(Se.type==="checkbox"||Se.type==="radio")&&($e=xv);if($e&&($e=$e(n,se))){vf(we,$e,o,Ee);break e}Je&&Je(n,Se,se),n==="focusout"&&(Je=Se._wrapperState)&&Je.controlled&&Se.type==="number"&&Ct(Se,"number",Se.value)}switch(Je=se?Ts(se):window,n){case"focusin":(_f(Je)||Je.contentEditable==="true")&&(Ss=Je,Lc=se,Ro=null);break;case"focusout":Ro=Lc=Ss=null;break;case"mousedown":Dc=!0;break;case"contextmenu":case"mouseup":case"dragend":Dc=!1,bf(we,o,Ee);break;case"selectionchange":if(Ev)break;case"keydown":case"keyup":bf(we,o,Ee)}var et;if(Rc)e:{switch(n){case"compositionstart":var rt="onCompositionStart";break e;case"compositionend":rt="onCompositionEnd";break e;case"compositionupdate":rt="onCompositionUpdate";break e}rt=void 0}else ys?mf(n,o)&&(rt="onCompositionEnd"):n==="keydown"&&o.keyCode===229&&(rt="onCompositionStart");rt&&(hf&&o.locale!=="ko"&&(ys||rt!=="onCompositionStart"?rt==="onCompositionEnd"&&ys&&(et=af()):(hr=Ee,Mc="value"in hr?hr.value:hr.textContent,ys=!0)),Je=Da(se,rt),0<Je.length&&(rt=new uf(rt,n,null,o,Ee),we.push({event:rt,listeners:Je}),et?rt.data=et:(et=gf(o),et!==null&&(rt.data=et)))),(et=dv?hv(n,o):fv(n,o))&&(se=Da(se,"onBeforeInput"),0<se.length&&(Ee=new uf("onBeforeInput","beforeinput",null,o,Ee),we.push({event:Ee,listeners:se}),Ee.data=et))}Ff(we,i)})}function No(n,i,o){return{instance:n,listener:i,currentTarget:o}}function Da(n,i){for(var o=i+"Capture",c=[];n!==null;){var h=n,v=h.stateNode;h.tag===5&&v!==null&&(h=v,v=Tn(n,o),v!=null&&c.unshift(No(n,v,h)),v=Tn(n,i),v!=null&&c.push(No(n,v,h))),n=n.return}return c}function Es(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function kf(n,i,o,c,h){for(var v=i._reactName,b=[];o!==null&&o!==c;){var z=o,j=z.alternate,se=z.stateNode;if(j!==null&&j===c)break;z.tag===5&&se!==null&&(z=se,h?(j=Tn(o,v),j!=null&&b.unshift(No(o,j,z))):h||(j=Tn(o,v),j!=null&&b.push(No(o,j,z)))),o=o.return}b.length!==0&&n.push({event:i,listeners:b})}var bv=/\r\n?/g,Rv=/\u0000|\uFFFD/g;function zf(n){return(typeof n=="string"?n:""+n).replace(bv,`
`).replace(Rv,"")}function Ia(n,i,o){if(i=zf(i),zf(n)!==i&&o)throw Error(t(425))}function Ua(){}var zc=null,Bc=null;function jc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Hc=typeof setTimeout=="function"?setTimeout:void 0,Cv=typeof clearTimeout=="function"?clearTimeout:void 0,Bf=typeof Promise=="function"?Promise:void 0,Pv=typeof queueMicrotask=="function"?queueMicrotask:typeof Bf<"u"?function(n){return Bf.resolve(null).then(n).catch(Nv)}:Hc;function Nv(n){setTimeout(function(){throw n})}function Vc(n,i){var o=i,c=0;do{var h=o.nextSibling;if(n.removeChild(o),h&&h.nodeType===8)if(o=h.data,o==="/$"){if(c===0){n.removeChild(h),So(i);return}c--}else o!=="$"&&o!=="$?"&&o!=="$!"||c++;o=h}while(o);So(i)}function pr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function jf(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="$"||o==="$!"||o==="$?"){if(i===0)return n;i--}else o==="/$"&&i++}n=n.previousSibling}return null}var ws=Math.random().toString(36).slice(2),Ci="__reactFiber$"+ws,Lo="__reactProps$"+ws,zi="__reactContainer$"+ws,Gc="__reactEvents$"+ws,Lv="__reactListeners$"+ws,Dv="__reactHandles$"+ws;function Hr(n){var i=n[Ci];if(i)return i;for(var o=n.parentNode;o;){if(i=o[zi]||o[Ci]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(n=jf(n);n!==null;){if(o=n[Ci])return o;n=jf(n)}return i}n=o,o=n.parentNode}return null}function Do(n){return n=n[Ci]||n[zi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Ts(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Fa(n){return n[Lo]||null}var Wc=[],As=-1;function mr(n){return{current:n}}function jt(n){0>As||(n.current=Wc[As],Wc[As]=null,As--)}function Ot(n,i){As++,Wc[As]=n.current,n.current=i}var gr={},vn=mr(gr),Fn=mr(!1),Vr=gr;function bs(n,i){var o=n.type.contextTypes;if(!o)return gr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var h={},v;for(v in o)h[v]=i[v];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=h),h}function On(n){return n=n.childContextTypes,n!=null}function Oa(){jt(Fn),jt(vn)}function Hf(n,i,o){if(vn.current!==gr)throw Error(t(168));Ot(vn,i),Ot(Fn,o)}function Vf(n,i,o){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return o;c=c.getChildContext();for(var h in c)if(!(h in i))throw Error(t(108,te(n)||"Unknown",h));return re({},o,c)}function ka(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||gr,Vr=vn.current,Ot(vn,n),Ot(Fn,Fn.current),!0}function Gf(n,i,o){var c=n.stateNode;if(!c)throw Error(t(169));o?(n=Vf(n,i,Vr),c.__reactInternalMemoizedMergedChildContext=n,jt(Fn),jt(vn),Ot(vn,n)):jt(Fn),Ot(Fn,o)}var Bi=null,za=!1,Xc=!1;function Wf(n){Bi===null?Bi=[n]:Bi.push(n)}function Iv(n){za=!0,Wf(n)}function _r(){if(!Xc&&Bi!==null){Xc=!0;var n=0,i=Pt;try{var o=Bi;for(Pt=1;n<o.length;n++){var c=o[n];do c=c(!0);while(c!==null)}Bi=null,za=!1}catch(h){throw Bi!==null&&(Bi=Bi.slice(n+1)),oe(He,_r),h}finally{Pt=i,Xc=!1}}return null}var Rs=[],Cs=0,Ba=null,ja=0,ti=[],ni=0,Gr=null,ji=1,Hi="";function Wr(n,i){Rs[Cs++]=ja,Rs[Cs++]=Ba,Ba=n,ja=i}function Xf(n,i,o){ti[ni++]=ji,ti[ni++]=Hi,ti[ni++]=Gr,Gr=n;var c=ji;n=Hi;var h=32-ut(c)-1;c&=~(1<<h),o+=1;var v=32-ut(i)+h;if(30<v){var b=h-h%5;v=(c&(1<<b)-1).toString(32),c>>=b,h-=b,ji=1<<32-ut(i)+h|o<<h|c,Hi=v+n}else ji=1<<v|o<<h|c,Hi=n}function $c(n){n.return!==null&&(Wr(n,1),Xf(n,1,0))}function Yc(n){for(;n===Ba;)Ba=Rs[--Cs],Rs[Cs]=null,ja=Rs[--Cs],Rs[Cs]=null;for(;n===Gr;)Gr=ti[--ni],ti[ni]=null,Hi=ti[--ni],ti[ni]=null,ji=ti[--ni],ti[ni]=null}var Wn=null,Xn=null,Ht=!1,pi=null;function $f(n,i){var o=oi(5,null,null,0);o.elementType="DELETED",o.stateNode=i,o.return=n,i=n.deletions,i===null?(n.deletions=[o],n.flags|=16):i.push(o)}function Yf(n,i){switch(n.tag){case 5:var o=n.type;return i=i.nodeType!==1||o.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Wn=n,Xn=pr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Wn=n,Xn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(o=Gr!==null?{id:ji,overflow:Hi}:null,n.memoizedState={dehydrated:i,treeContext:o,retryLane:1073741824},o=oi(18,null,null,0),o.stateNode=i,o.return=n,n.child=o,Wn=n,Xn=null,!0):!1;default:return!1}}function qc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Kc(n){if(Ht){var i=Xn;if(i){var o=i;if(!Yf(n,i)){if(qc(n))throw Error(t(418));i=pr(o.nextSibling);var c=Wn;i&&Yf(n,i)?$f(c,o):(n.flags=n.flags&-4097|2,Ht=!1,Wn=n)}}else{if(qc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Ht=!1,Wn=n}}}function qf(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Wn=n}function Ha(n){if(n!==Wn)return!1;if(!Ht)return qf(n),Ht=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!jc(n.type,n.memoizedProps)),i&&(i=Xn)){if(qc(n))throw Kf(),Error(t(418));for(;i;)$f(n,i),i=pr(i.nextSibling)}if(qf(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="/$"){if(i===0){Xn=pr(n.nextSibling);break e}i--}else o!=="$"&&o!=="$!"&&o!=="$?"||i++}n=n.nextSibling}Xn=null}}else Xn=Wn?pr(n.stateNode.nextSibling):null;return!0}function Kf(){for(var n=Xn;n;)n=pr(n.nextSibling)}function Ps(){Xn=Wn=null,Ht=!1}function Zc(n){pi===null?pi=[n]:pi.push(n)}var Uv=A.ReactCurrentBatchConfig;function Io(n,i,o){if(n=o.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(t(309));var c=o.stateNode}if(!c)throw Error(t(147,n));var h=c,v=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===v?i.ref:(i=function(b){var z=h.refs;b===null?delete z[v]:z[v]=b},i._stringRef=v,i)}if(typeof n!="string")throw Error(t(284));if(!o._owner)throw Error(t(290,n))}return n}function Va(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Zf(n){var i=n._init;return i(n._payload)}function Qf(n){function i(J,W){if(n){var ee=J.deletions;ee===null?(J.deletions=[W],J.flags|=16):ee.push(W)}}function o(J,W){if(!n)return null;for(;W!==null;)i(J,W),W=W.sibling;return null}function c(J,W){for(J=new Map;W!==null;)W.key!==null?J.set(W.key,W):J.set(W.index,W),W=W.sibling;return J}function h(J,W){return J=Tr(J,W),J.index=0,J.sibling=null,J}function v(J,W,ee){return J.index=ee,n?(ee=J.alternate,ee!==null?(ee=ee.index,ee<W?(J.flags|=2,W):ee):(J.flags|=2,W)):(J.flags|=1048576,W)}function b(J){return n&&J.alternate===null&&(J.flags|=2),J}function z(J,W,ee,be){return W===null||W.tag!==6?(W=Hu(ee,J.mode,be),W.return=J,W):(W=h(W,ee),W.return=J,W)}function j(J,W,ee,be){var $e=ee.type;return $e===I?Ee(J,W,ee.props.children,be,ee.key):W!==null&&(W.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===le&&Zf($e)===W.type)?(be=h(W,ee.props),be.ref=Io(J,W,ee),be.return=J,be):(be=fl(ee.type,ee.key,ee.props,null,J.mode,be),be.ref=Io(J,W,ee),be.return=J,be)}function se(J,W,ee,be){return W===null||W.tag!==4||W.stateNode.containerInfo!==ee.containerInfo||W.stateNode.implementation!==ee.implementation?(W=Vu(ee,J.mode,be),W.return=J,W):(W=h(W,ee.children||[]),W.return=J,W)}function Ee(J,W,ee,be,$e){return W===null||W.tag!==7?(W=Jr(ee,J.mode,be,$e),W.return=J,W):(W=h(W,ee),W.return=J,W)}function we(J,W,ee){if(typeof W=="string"&&W!==""||typeof W=="number")return W=Hu(""+W,J.mode,ee),W.return=J,W;if(typeof W=="object"&&W!==null){switch(W.$$typeof){case F:return ee=fl(W.type,W.key,W.props,null,J.mode,ee),ee.ref=Io(J,null,W),ee.return=J,ee;case L:return W=Vu(W,J.mode,ee),W.return=J,W;case le:var be=W._init;return we(J,be(W._payload),ee)}if(qe(W)||ue(W))return W=Jr(W,J.mode,ee,null),W.return=J,W;Va(J,W)}return null}function Se(J,W,ee,be){var $e=W!==null?W.key:null;if(typeof ee=="string"&&ee!==""||typeof ee=="number")return $e!==null?null:z(J,W,""+ee,be);if(typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case F:return ee.key===$e?j(J,W,ee,be):null;case L:return ee.key===$e?se(J,W,ee,be):null;case le:return $e=ee._init,Se(J,W,$e(ee._payload),be)}if(qe(ee)||ue(ee))return $e!==null?null:Ee(J,W,ee,be,null);Va(J,ee)}return null}function Fe(J,W,ee,be,$e){if(typeof be=="string"&&be!==""||typeof be=="number")return J=J.get(ee)||null,z(W,J,""+be,$e);if(typeof be=="object"&&be!==null){switch(be.$$typeof){case F:return J=J.get(be.key===null?ee:be.key)||null,j(W,J,be,$e);case L:return J=J.get(be.key===null?ee:be.key)||null,se(W,J,be,$e);case le:var Je=be._init;return Fe(J,W,ee,Je(be._payload),$e)}if(qe(be)||ue(be))return J=J.get(ee)||null,Ee(W,J,be,$e,null);Va(W,be)}return null}function je(J,W,ee,be){for(var $e=null,Je=null,et=W,rt=W=0,hn=null;et!==null&&rt<ee.length;rt++){et.index>rt?(hn=et,et=null):hn=et.sibling;var Tt=Se(J,et,ee[rt],be);if(Tt===null){et===null&&(et=hn);break}n&&et&&Tt.alternate===null&&i(J,et),W=v(Tt,W,rt),Je===null?$e=Tt:Je.sibling=Tt,Je=Tt,et=hn}if(rt===ee.length)return o(J,et),Ht&&Wr(J,rt),$e;if(et===null){for(;rt<ee.length;rt++)et=we(J,ee[rt],be),et!==null&&(W=v(et,W,rt),Je===null?$e=et:Je.sibling=et,Je=et);return Ht&&Wr(J,rt),$e}for(et=c(J,et);rt<ee.length;rt++)hn=Fe(et,J,rt,ee[rt],be),hn!==null&&(n&&hn.alternate!==null&&et.delete(hn.key===null?rt:hn.key),W=v(hn,W,rt),Je===null?$e=hn:Je.sibling=hn,Je=hn);return n&&et.forEach(function(Ar){return i(J,Ar)}),Ht&&Wr(J,rt),$e}function Ve(J,W,ee,be){var $e=ue(ee);if(typeof $e!="function")throw Error(t(150));if(ee=$e.call(ee),ee==null)throw Error(t(151));for(var Je=$e=null,et=W,rt=W=0,hn=null,Tt=ee.next();et!==null&&!Tt.done;rt++,Tt=ee.next()){et.index>rt?(hn=et,et=null):hn=et.sibling;var Ar=Se(J,et,Tt.value,be);if(Ar===null){et===null&&(et=hn);break}n&&et&&Ar.alternate===null&&i(J,et),W=v(Ar,W,rt),Je===null?$e=Ar:Je.sibling=Ar,Je=Ar,et=hn}if(Tt.done)return o(J,et),Ht&&Wr(J,rt),$e;if(et===null){for(;!Tt.done;rt++,Tt=ee.next())Tt=we(J,Tt.value,be),Tt!==null&&(W=v(Tt,W,rt),Je===null?$e=Tt:Je.sibling=Tt,Je=Tt);return Ht&&Wr(J,rt),$e}for(et=c(J,et);!Tt.done;rt++,Tt=ee.next())Tt=Fe(et,J,rt,Tt.value,be),Tt!==null&&(n&&Tt.alternate!==null&&et.delete(Tt.key===null?rt:Tt.key),W=v(Tt,W,rt),Je===null?$e=Tt:Je.sibling=Tt,Je=Tt);return n&&et.forEach(function(p0){return i(J,p0)}),Ht&&Wr(J,rt),$e}function $t(J,W,ee,be){if(typeof ee=="object"&&ee!==null&&ee.type===I&&ee.key===null&&(ee=ee.props.children),typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case F:e:{for(var $e=ee.key,Je=W;Je!==null;){if(Je.key===$e){if($e=ee.type,$e===I){if(Je.tag===7){o(J,Je.sibling),W=h(Je,ee.props.children),W.return=J,J=W;break e}}else if(Je.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===le&&Zf($e)===Je.type){o(J,Je.sibling),W=h(Je,ee.props),W.ref=Io(J,Je,ee),W.return=J,J=W;break e}o(J,Je);break}else i(J,Je);Je=Je.sibling}ee.type===I?(W=Jr(ee.props.children,J.mode,be,ee.key),W.return=J,J=W):(be=fl(ee.type,ee.key,ee.props,null,J.mode,be),be.ref=Io(J,W,ee),be.return=J,J=be)}return b(J);case L:e:{for(Je=ee.key;W!==null;){if(W.key===Je)if(W.tag===4&&W.stateNode.containerInfo===ee.containerInfo&&W.stateNode.implementation===ee.implementation){o(J,W.sibling),W=h(W,ee.children||[]),W.return=J,J=W;break e}else{o(J,W);break}else i(J,W);W=W.sibling}W=Vu(ee,J.mode,be),W.return=J,J=W}return b(J);case le:return Je=ee._init,$t(J,W,Je(ee._payload),be)}if(qe(ee))return je(J,W,ee,be);if(ue(ee))return Ve(J,W,ee,be);Va(J,ee)}return typeof ee=="string"&&ee!==""||typeof ee=="number"?(ee=""+ee,W!==null&&W.tag===6?(o(J,W.sibling),W=h(W,ee),W.return=J,J=W):(o(J,W),W=Hu(ee,J.mode,be),W.return=J,J=W),b(J)):o(J,W)}return $t}var Ns=Qf(!0),Jf=Qf(!1),Ga=mr(null),Wa=null,Ls=null,Qc=null;function Jc(){Qc=Ls=Wa=null}function eu(n){var i=Ga.current;jt(Ga),n._currentValue=i}function tu(n,i,o){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===o)break;n=n.return}}function Ds(n,i){Wa=n,Qc=Ls=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(kn=!0),n.firstContext=null)}function ii(n){var i=n._currentValue;if(Qc!==n)if(n={context:n,memoizedValue:i,next:null},Ls===null){if(Wa===null)throw Error(t(308));Ls=n,Wa.dependencies={lanes:0,firstContext:n}}else Ls=Ls.next=n;return i}var Xr=null;function nu(n){Xr===null?Xr=[n]:Xr.push(n)}function ep(n,i,o,c){var h=i.interleaved;return h===null?(o.next=o,nu(i)):(o.next=h.next,h.next=o),i.interleaved=o,Vi(n,c)}function Vi(n,i){n.lanes|=i;var o=n.alternate;for(o!==null&&(o.lanes|=i),o=n,n=n.return;n!==null;)n.childLanes|=i,o=n.alternate,o!==null&&(o.childLanes|=i),o=n,n=n.return;return o.tag===3?o.stateNode:null}var vr=!1;function iu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function tp(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Gi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function xr(n,i,o){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(Mt&2)!==0){var h=c.pending;return h===null?i.next=i:(i.next=h.next,h.next=i),c.pending=i,Vi(n,o)}return h=c.interleaved,h===null?(i.next=i,nu(c)):(i.next=h.next,h.next=i),c.interleaved=i,Vi(n,o)}function Xa(n,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,_c(n,o)}}function np(n,i){var o=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,o===c)){var h=null,v=null;if(o=o.firstBaseUpdate,o!==null){do{var b={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};v===null?h=v=b:v=v.next=b,o=o.next}while(o!==null);v===null?h=v=i:v=v.next=i}else h=v=i;o={baseState:c.baseState,firstBaseUpdate:h,lastBaseUpdate:v,shared:c.shared,effects:c.effects},n.updateQueue=o;return}n=o.lastBaseUpdate,n===null?o.firstBaseUpdate=i:n.next=i,o.lastBaseUpdate=i}function $a(n,i,o,c){var h=n.updateQueue;vr=!1;var v=h.firstBaseUpdate,b=h.lastBaseUpdate,z=h.shared.pending;if(z!==null){h.shared.pending=null;var j=z,se=j.next;j.next=null,b===null?v=se:b.next=se,b=j;var Ee=n.alternate;Ee!==null&&(Ee=Ee.updateQueue,z=Ee.lastBaseUpdate,z!==b&&(z===null?Ee.firstBaseUpdate=se:z.next=se,Ee.lastBaseUpdate=j))}if(v!==null){var we=h.baseState;b=0,Ee=se=j=null,z=v;do{var Se=z.lane,Fe=z.eventTime;if((c&Se)===Se){Ee!==null&&(Ee=Ee.next={eventTime:Fe,lane:0,tag:z.tag,payload:z.payload,callback:z.callback,next:null});e:{var je=n,Ve=z;switch(Se=i,Fe=o,Ve.tag){case 1:if(je=Ve.payload,typeof je=="function"){we=je.call(Fe,we,Se);break e}we=je;break e;case 3:je.flags=je.flags&-65537|128;case 0:if(je=Ve.payload,Se=typeof je=="function"?je.call(Fe,we,Se):je,Se==null)break e;we=re({},we,Se);break e;case 2:vr=!0}}z.callback!==null&&z.lane!==0&&(n.flags|=64,Se=h.effects,Se===null?h.effects=[z]:Se.push(z))}else Fe={eventTime:Fe,lane:Se,tag:z.tag,payload:z.payload,callback:z.callback,next:null},Ee===null?(se=Ee=Fe,j=we):Ee=Ee.next=Fe,b|=Se;if(z=z.next,z===null){if(z=h.shared.pending,z===null)break;Se=z,z=Se.next,Se.next=null,h.lastBaseUpdate=Se,h.shared.pending=null}}while(!0);if(Ee===null&&(j=we),h.baseState=j,h.firstBaseUpdate=se,h.lastBaseUpdate=Ee,i=h.shared.interleaved,i!==null){h=i;do b|=h.lane,h=h.next;while(h!==i)}else v===null&&(h.shared.lanes=0);qr|=b,n.lanes=b,n.memoizedState=we}}function ip(n,i,o){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],h=c.callback;if(h!==null){if(c.callback=null,c=o,typeof h!="function")throw Error(t(191,h));h.call(c)}}}var Uo={},Pi=mr(Uo),Fo=mr(Uo),Oo=mr(Uo);function $r(n){if(n===Uo)throw Error(t(174));return n}function ru(n,i){switch(Ot(Oo,i),Ot(Fo,n),Ot(Pi,Uo),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ge(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Ge(i,n)}jt(Pi),Ot(Pi,i)}function Is(){jt(Pi),jt(Fo),jt(Oo)}function rp(n){$r(Oo.current);var i=$r(Pi.current),o=Ge(i,n.type);i!==o&&(Ot(Fo,n),Ot(Pi,o))}function su(n){Fo.current===n&&(jt(Pi),jt(Fo))}var Vt=mr(0);function Ya(n){for(var i=n;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var ou=[];function au(){for(var n=0;n<ou.length;n++)ou[n]._workInProgressVersionPrimary=null;ou.length=0}var qa=A.ReactCurrentDispatcher,lu=A.ReactCurrentBatchConfig,Yr=0,Gt=null,en=null,un=null,Ka=!1,ko=!1,zo=0,Fv=0;function xn(){throw Error(t(321))}function cu(n,i){if(i===null)return!1;for(var o=0;o<i.length&&o<n.length;o++)if(!fi(n[o],i[o]))return!1;return!0}function uu(n,i,o,c,h,v){if(Yr=v,Gt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,qa.current=n===null||n.memoizedState===null?Bv:jv,n=o(c,h),ko){v=0;do{if(ko=!1,zo=0,25<=v)throw Error(t(301));v+=1,un=en=null,i.updateQueue=null,qa.current=Hv,n=o(c,h)}while(ko)}if(qa.current=Ja,i=en!==null&&en.next!==null,Yr=0,un=en=Gt=null,Ka=!1,i)throw Error(t(300));return n}function du(){var n=zo!==0;return zo=0,n}function Ni(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?Gt.memoizedState=un=n:un=un.next=n,un}function ri(){if(en===null){var n=Gt.alternate;n=n!==null?n.memoizedState:null}else n=en.next;var i=un===null?Gt.memoizedState:un.next;if(i!==null)un=i,en=n;else{if(n===null)throw Error(t(310));en=n,n={memoizedState:en.memoizedState,baseState:en.baseState,baseQueue:en.baseQueue,queue:en.queue,next:null},un===null?Gt.memoizedState=un=n:un=un.next=n}return un}function Bo(n,i){return typeof i=="function"?i(n):i}function hu(n){var i=ri(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var c=en,h=c.baseQueue,v=o.pending;if(v!==null){if(h!==null){var b=h.next;h.next=v.next,v.next=b}c.baseQueue=h=v,o.pending=null}if(h!==null){v=h.next,c=c.baseState;var z=b=null,j=null,se=v;do{var Ee=se.lane;if((Yr&Ee)===Ee)j!==null&&(j=j.next={lane:0,action:se.action,hasEagerState:se.hasEagerState,eagerState:se.eagerState,next:null}),c=se.hasEagerState?se.eagerState:n(c,se.action);else{var we={lane:Ee,action:se.action,hasEagerState:se.hasEagerState,eagerState:se.eagerState,next:null};j===null?(z=j=we,b=c):j=j.next=we,Gt.lanes|=Ee,qr|=Ee}se=se.next}while(se!==null&&se!==v);j===null?b=c:j.next=z,fi(c,i.memoizedState)||(kn=!0),i.memoizedState=c,i.baseState=b,i.baseQueue=j,o.lastRenderedState=c}if(n=o.interleaved,n!==null){h=n;do v=h.lane,Gt.lanes|=v,qr|=v,h=h.next;while(h!==n)}else h===null&&(o.lanes=0);return[i.memoizedState,o.dispatch]}function fu(n){var i=ri(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var c=o.dispatch,h=o.pending,v=i.memoizedState;if(h!==null){o.pending=null;var b=h=h.next;do v=n(v,b.action),b=b.next;while(b!==h);fi(v,i.memoizedState)||(kn=!0),i.memoizedState=v,i.baseQueue===null&&(i.baseState=v),o.lastRenderedState=v}return[v,c]}function sp(){}function op(n,i){var o=Gt,c=ri(),h=i(),v=!fi(c.memoizedState,h);if(v&&(c.memoizedState=h,kn=!0),c=c.queue,pu(cp.bind(null,o,c,n),[n]),c.getSnapshot!==i||v||un!==null&&un.memoizedState.tag&1){if(o.flags|=2048,jo(9,lp.bind(null,o,c,h,i),void 0,null),dn===null)throw Error(t(349));(Yr&30)!==0||ap(o,i,h)}return h}function ap(n,i,o){n.flags|=16384,n={getSnapshot:i,value:o},i=Gt.updateQueue,i===null?(i={lastEffect:null,stores:null},Gt.updateQueue=i,i.stores=[n]):(o=i.stores,o===null?i.stores=[n]:o.push(n))}function lp(n,i,o,c){i.value=o,i.getSnapshot=c,up(i)&&dp(n)}function cp(n,i,o){return o(function(){up(i)&&dp(n)})}function up(n){var i=n.getSnapshot;n=n.value;try{var o=i();return!fi(n,o)}catch{return!0}}function dp(n){var i=Vi(n,1);i!==null&&vi(i,n,1,-1)}function hp(n){var i=Ni();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Bo,lastRenderedState:n},i.queue=n,n=n.dispatch=zv.bind(null,Gt,n),[i.memoizedState,n]}function jo(n,i,o,c){return n={tag:n,create:i,destroy:o,deps:c,next:null},i=Gt.updateQueue,i===null?(i={lastEffect:null,stores:null},Gt.updateQueue=i,i.lastEffect=n.next=n):(o=i.lastEffect,o===null?i.lastEffect=n.next=n:(c=o.next,o.next=n,n.next=c,i.lastEffect=n)),n}function fp(){return ri().memoizedState}function Za(n,i,o,c){var h=Ni();Gt.flags|=n,h.memoizedState=jo(1|i,o,void 0,c===void 0?null:c)}function Qa(n,i,o,c){var h=ri();c=c===void 0?null:c;var v=void 0;if(en!==null){var b=en.memoizedState;if(v=b.destroy,c!==null&&cu(c,b.deps)){h.memoizedState=jo(i,o,v,c);return}}Gt.flags|=n,h.memoizedState=jo(1|i,o,v,c)}function pp(n,i){return Za(8390656,8,n,i)}function pu(n,i){return Qa(2048,8,n,i)}function mp(n,i){return Qa(4,2,n,i)}function gp(n,i){return Qa(4,4,n,i)}function _p(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function vp(n,i,o){return o=o!=null?o.concat([n]):null,Qa(4,4,_p.bind(null,i,n),o)}function mu(){}function xp(n,i){var o=ri();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&cu(i,c[1])?c[0]:(o.memoizedState=[n,i],n)}function yp(n,i){var o=ri();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&cu(i,c[1])?c[0]:(n=n(),o.memoizedState=[n,i],n)}function Sp(n,i,o){return(Yr&21)===0?(n.baseState&&(n.baseState=!1,kn=!0),n.memoizedState=o):(fi(o,i)||(o=An(),Gt.lanes|=o,qr|=o,n.baseState=!0),i)}function Ov(n,i){var o=Pt;Pt=o!==0&&4>o?o:4,n(!0);var c=lu.transition;lu.transition={};try{n(!1),i()}finally{Pt=o,lu.transition=c}}function Mp(){return ri().memoizedState}function kv(n,i,o){var c=Er(n);if(o={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null},Ep(n))wp(i,o);else if(o=ep(n,i,o,c),o!==null){var h=Rn();vi(o,n,c,h),Tp(o,i,c)}}function zv(n,i,o){var c=Er(n),h={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null};if(Ep(n))wp(i,h);else{var v=n.alternate;if(n.lanes===0&&(v===null||v.lanes===0)&&(v=i.lastRenderedReducer,v!==null))try{var b=i.lastRenderedState,z=v(b,o);if(h.hasEagerState=!0,h.eagerState=z,fi(z,b)){var j=i.interleaved;j===null?(h.next=h,nu(i)):(h.next=j.next,j.next=h),i.interleaved=h;return}}catch{}finally{}o=ep(n,i,h,c),o!==null&&(h=Rn(),vi(o,n,c,h),Tp(o,i,c))}}function Ep(n){var i=n.alternate;return n===Gt||i!==null&&i===Gt}function wp(n,i){ko=Ka=!0;var o=n.pending;o===null?i.next=i:(i.next=o.next,o.next=i),n.pending=i}function Tp(n,i,o){if((o&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,_c(n,o)}}var Ja={readContext:ii,useCallback:xn,useContext:xn,useEffect:xn,useImperativeHandle:xn,useInsertionEffect:xn,useLayoutEffect:xn,useMemo:xn,useReducer:xn,useRef:xn,useState:xn,useDebugValue:xn,useDeferredValue:xn,useTransition:xn,useMutableSource:xn,useSyncExternalStore:xn,useId:xn,unstable_isNewReconciler:!1},Bv={readContext:ii,useCallback:function(n,i){return Ni().memoizedState=[n,i===void 0?null:i],n},useContext:ii,useEffect:pp,useImperativeHandle:function(n,i,o){return o=o!=null?o.concat([n]):null,Za(4194308,4,_p.bind(null,i,n),o)},useLayoutEffect:function(n,i){return Za(4194308,4,n,i)},useInsertionEffect:function(n,i){return Za(4,2,n,i)},useMemo:function(n,i){var o=Ni();return i=i===void 0?null:i,n=n(),o.memoizedState=[n,i],n},useReducer:function(n,i,o){var c=Ni();return i=o!==void 0?o(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=kv.bind(null,Gt,n),[c.memoizedState,n]},useRef:function(n){var i=Ni();return n={current:n},i.memoizedState=n},useState:hp,useDebugValue:mu,useDeferredValue:function(n){return Ni().memoizedState=n},useTransition:function(){var n=hp(!1),i=n[0];return n=Ov.bind(null,n[1]),Ni().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,o){var c=Gt,h=Ni();if(Ht){if(o===void 0)throw Error(t(407));o=o()}else{if(o=i(),dn===null)throw Error(t(349));(Yr&30)!==0||ap(c,i,o)}h.memoizedState=o;var v={value:o,getSnapshot:i};return h.queue=v,pp(cp.bind(null,c,v,n),[n]),c.flags|=2048,jo(9,lp.bind(null,c,v,o,i),void 0,null),o},useId:function(){var n=Ni(),i=dn.identifierPrefix;if(Ht){var o=Hi,c=ji;o=(c&~(1<<32-ut(c)-1)).toString(32)+o,i=":"+i+"R"+o,o=zo++,0<o&&(i+="H"+o.toString(32)),i+=":"}else o=Fv++,i=":"+i+"r"+o.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},jv={readContext:ii,useCallback:xp,useContext:ii,useEffect:pu,useImperativeHandle:vp,useInsertionEffect:mp,useLayoutEffect:gp,useMemo:yp,useReducer:hu,useRef:fp,useState:function(){return hu(Bo)},useDebugValue:mu,useDeferredValue:function(n){var i=ri();return Sp(i,en.memoizedState,n)},useTransition:function(){var n=hu(Bo)[0],i=ri().memoizedState;return[n,i]},useMutableSource:sp,useSyncExternalStore:op,useId:Mp,unstable_isNewReconciler:!1},Hv={readContext:ii,useCallback:xp,useContext:ii,useEffect:pu,useImperativeHandle:vp,useInsertionEffect:mp,useLayoutEffect:gp,useMemo:yp,useReducer:fu,useRef:fp,useState:function(){return fu(Bo)},useDebugValue:mu,useDeferredValue:function(n){var i=ri();return en===null?i.memoizedState=n:Sp(i,en.memoizedState,n)},useTransition:function(){var n=fu(Bo)[0],i=ri().memoizedState;return[n,i]},useMutableSource:sp,useSyncExternalStore:op,useId:Mp,unstable_isNewReconciler:!1};function mi(n,i){if(n&&n.defaultProps){i=re({},i),n=n.defaultProps;for(var o in n)i[o]===void 0&&(i[o]=n[o]);return i}return i}function gu(n,i,o,c){i=n.memoizedState,o=o(c,i),o=o==null?i:re({},i,o),n.memoizedState=o,n.lanes===0&&(n.updateQueue.baseState=o)}var el={isMounted:function(n){return(n=n._reactInternals)?bi(n)===n:!1},enqueueSetState:function(n,i,o){n=n._reactInternals;var c=Rn(),h=Er(n),v=Gi(c,h);v.payload=i,o!=null&&(v.callback=o),i=xr(n,v,h),i!==null&&(vi(i,n,h,c),Xa(i,n,h))},enqueueReplaceState:function(n,i,o){n=n._reactInternals;var c=Rn(),h=Er(n),v=Gi(c,h);v.tag=1,v.payload=i,o!=null&&(v.callback=o),i=xr(n,v,h),i!==null&&(vi(i,n,h,c),Xa(i,n,h))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var o=Rn(),c=Er(n),h=Gi(o,c);h.tag=2,i!=null&&(h.callback=i),i=xr(n,h,c),i!==null&&(vi(i,n,c,o),Xa(i,n,c))}};function Ap(n,i,o,c,h,v,b){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,v,b):i.prototype&&i.prototype.isPureReactComponent?!bo(o,c)||!bo(h,v):!0}function bp(n,i,o){var c=!1,h=gr,v=i.contextType;return typeof v=="object"&&v!==null?v=ii(v):(h=On(i)?Vr:vn.current,c=i.contextTypes,v=(c=c!=null)?bs(n,h):gr),i=new i(o,v),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=el,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=h,n.__reactInternalMemoizedMaskedChildContext=v),i}function Rp(n,i,o,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,c),i.state!==n&&el.enqueueReplaceState(i,i.state,null)}function _u(n,i,o,c){var h=n.stateNode;h.props=o,h.state=n.memoizedState,h.refs={},iu(n);var v=i.contextType;typeof v=="object"&&v!==null?h.context=ii(v):(v=On(i)?Vr:vn.current,h.context=bs(n,v)),h.state=n.memoizedState,v=i.getDerivedStateFromProps,typeof v=="function"&&(gu(n,i,v,o),h.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(i=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),i!==h.state&&el.enqueueReplaceState(h,h.state,null),$a(n,o,h,c),h.state=n.memoizedState),typeof h.componentDidMount=="function"&&(n.flags|=4194308)}function Us(n,i){try{var o="",c=i;do o+=ce(c),c=c.return;while(c);var h=o}catch(v){h=`
Error generating stack: `+v.message+`
`+v.stack}return{value:n,source:i,stack:h,digest:null}}function vu(n,i,o){return{value:n,source:null,stack:o??null,digest:i??null}}function xu(n,i){try{console.error(i.value)}catch(o){setTimeout(function(){throw o})}}var Vv=typeof WeakMap=="function"?WeakMap:Map;function Cp(n,i,o){o=Gi(-1,o),o.tag=3,o.payload={element:null};var c=i.value;return o.callback=function(){al||(al=!0,Iu=c),xu(n,i)},o}function Pp(n,i,o){o=Gi(-1,o),o.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var h=i.value;o.payload=function(){return c(h)},o.callback=function(){xu(n,i)}}var v=n.stateNode;return v!==null&&typeof v.componentDidCatch=="function"&&(o.callback=function(){xu(n,i),typeof c!="function"&&(Sr===null?Sr=new Set([this]):Sr.add(this));var b=i.stack;this.componentDidCatch(i.value,{componentStack:b!==null?b:""})}),o}function Np(n,i,o){var c=n.pingCache;if(c===null){c=n.pingCache=new Vv;var h=new Set;c.set(i,h)}else h=c.get(i),h===void 0&&(h=new Set,c.set(i,h));h.has(o)||(h.add(o),n=i0.bind(null,n,i,o),i.then(n,n))}function Lp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Dp(n,i,o,c,h){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(i=Gi(-1,1),i.tag=2,xr(o,i,1))),o.lanes|=1),n):(n.flags|=65536,n.lanes=h,n)}var Gv=A.ReactCurrentOwner,kn=!1;function bn(n,i,o,c){i.child=n===null?Jf(i,null,o,c):Ns(i,n.child,o,c)}function Ip(n,i,o,c,h){o=o.render;var v=i.ref;return Ds(i,h),c=uu(n,i,o,c,v,h),o=du(),n!==null&&!kn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~h,Wi(n,i,h)):(Ht&&o&&$c(i),i.flags|=1,bn(n,i,c,h),i.child)}function Up(n,i,o,c,h){if(n===null){var v=o.type;return typeof v=="function"&&!ju(v)&&v.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(i.tag=15,i.type=v,Fp(n,i,v,c,h)):(n=fl(o.type,null,c,i,i.mode,h),n.ref=i.ref,n.return=i,i.child=n)}if(v=n.child,(n.lanes&h)===0){var b=v.memoizedProps;if(o=o.compare,o=o!==null?o:bo,o(b,c)&&n.ref===i.ref)return Wi(n,i,h)}return i.flags|=1,n=Tr(v,c),n.ref=i.ref,n.return=i,i.child=n}function Fp(n,i,o,c,h){if(n!==null){var v=n.memoizedProps;if(bo(v,c)&&n.ref===i.ref)if(kn=!1,i.pendingProps=c=v,(n.lanes&h)!==0)(n.flags&131072)!==0&&(kn=!0);else return i.lanes=n.lanes,Wi(n,i,h)}return yu(n,i,o,c,h)}function Op(n,i,o){var c=i.pendingProps,h=c.children,v=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ot(Os,$n),$n|=o;else{if((o&1073741824)===0)return n=v!==null?v.baseLanes|o:o,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Ot(Os,$n),$n|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=v!==null?v.baseLanes:o,Ot(Os,$n),$n|=c}else v!==null?(c=v.baseLanes|o,i.memoizedState=null):c=o,Ot(Os,$n),$n|=c;return bn(n,i,h,o),i.child}function kp(n,i){var o=i.ref;(n===null&&o!==null||n!==null&&n.ref!==o)&&(i.flags|=512,i.flags|=2097152)}function yu(n,i,o,c,h){var v=On(o)?Vr:vn.current;return v=bs(i,v),Ds(i,h),o=uu(n,i,o,c,v,h),c=du(),n!==null&&!kn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~h,Wi(n,i,h)):(Ht&&c&&$c(i),i.flags|=1,bn(n,i,o,h),i.child)}function zp(n,i,o,c,h){if(On(o)){var v=!0;ka(i)}else v=!1;if(Ds(i,h),i.stateNode===null)nl(n,i),bp(i,o,c),_u(i,o,c,h),c=!0;else if(n===null){var b=i.stateNode,z=i.memoizedProps;b.props=z;var j=b.context,se=o.contextType;typeof se=="object"&&se!==null?se=ii(se):(se=On(o)?Vr:vn.current,se=bs(i,se));var Ee=o.getDerivedStateFromProps,we=typeof Ee=="function"||typeof b.getSnapshotBeforeUpdate=="function";we||typeof b.UNSAFE_componentWillReceiveProps!="function"&&typeof b.componentWillReceiveProps!="function"||(z!==c||j!==se)&&Rp(i,b,c,se),vr=!1;var Se=i.memoizedState;b.state=Se,$a(i,c,b,h),j=i.memoizedState,z!==c||Se!==j||Fn.current||vr?(typeof Ee=="function"&&(gu(i,o,Ee,c),j=i.memoizedState),(z=vr||Ap(i,o,z,c,Se,j,se))?(we||typeof b.UNSAFE_componentWillMount!="function"&&typeof b.componentWillMount!="function"||(typeof b.componentWillMount=="function"&&b.componentWillMount(),typeof b.UNSAFE_componentWillMount=="function"&&b.UNSAFE_componentWillMount()),typeof b.componentDidMount=="function"&&(i.flags|=4194308)):(typeof b.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=j),b.props=c,b.state=j,b.context=se,c=z):(typeof b.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{b=i.stateNode,tp(n,i),z=i.memoizedProps,se=i.type===i.elementType?z:mi(i.type,z),b.props=se,we=i.pendingProps,Se=b.context,j=o.contextType,typeof j=="object"&&j!==null?j=ii(j):(j=On(o)?Vr:vn.current,j=bs(i,j));var Fe=o.getDerivedStateFromProps;(Ee=typeof Fe=="function"||typeof b.getSnapshotBeforeUpdate=="function")||typeof b.UNSAFE_componentWillReceiveProps!="function"&&typeof b.componentWillReceiveProps!="function"||(z!==we||Se!==j)&&Rp(i,b,c,j),vr=!1,Se=i.memoizedState,b.state=Se,$a(i,c,b,h);var je=i.memoizedState;z!==we||Se!==je||Fn.current||vr?(typeof Fe=="function"&&(gu(i,o,Fe,c),je=i.memoizedState),(se=vr||Ap(i,o,se,c,Se,je,j)||!1)?(Ee||typeof b.UNSAFE_componentWillUpdate!="function"&&typeof b.componentWillUpdate!="function"||(typeof b.componentWillUpdate=="function"&&b.componentWillUpdate(c,je,j),typeof b.UNSAFE_componentWillUpdate=="function"&&b.UNSAFE_componentWillUpdate(c,je,j)),typeof b.componentDidUpdate=="function"&&(i.flags|=4),typeof b.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof b.componentDidUpdate!="function"||z===n.memoizedProps&&Se===n.memoizedState||(i.flags|=4),typeof b.getSnapshotBeforeUpdate!="function"||z===n.memoizedProps&&Se===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=je),b.props=c,b.state=je,b.context=j,c=se):(typeof b.componentDidUpdate!="function"||z===n.memoizedProps&&Se===n.memoizedState||(i.flags|=4),typeof b.getSnapshotBeforeUpdate!="function"||z===n.memoizedProps&&Se===n.memoizedState||(i.flags|=1024),c=!1)}return Su(n,i,o,c,v,h)}function Su(n,i,o,c,h,v){kp(n,i);var b=(i.flags&128)!==0;if(!c&&!b)return h&&Gf(i,o,!1),Wi(n,i,v);c=i.stateNode,Gv.current=i;var z=b&&typeof o.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&b?(i.child=Ns(i,n.child,null,v),i.child=Ns(i,null,z,v)):bn(n,i,z,v),i.memoizedState=c.state,h&&Gf(i,o,!0),i.child}function Bp(n){var i=n.stateNode;i.pendingContext?Hf(n,i.pendingContext,i.pendingContext!==i.context):i.context&&Hf(n,i.context,!1),ru(n,i.containerInfo)}function jp(n,i,o,c,h){return Ps(),Zc(h),i.flags|=256,bn(n,i,o,c),i.child}var Mu={dehydrated:null,treeContext:null,retryLane:0};function Eu(n){return{baseLanes:n,cachePool:null,transitions:null}}function Hp(n,i,o){var c=i.pendingProps,h=Vt.current,v=!1,b=(i.flags&128)!==0,z;if((z=b)||(z=n!==null&&n.memoizedState===null?!1:(h&2)!==0),z?(v=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(h|=1),Ot(Vt,h&1),n===null)return Kc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(b=c.children,n=c.fallback,v?(c=i.mode,v=i.child,b={mode:"hidden",children:b},(c&1)===0&&v!==null?(v.childLanes=0,v.pendingProps=b):v=pl(b,c,0,null),n=Jr(n,c,o,null),v.return=i,n.return=i,v.sibling=n,i.child=v,i.child.memoizedState=Eu(o),i.memoizedState=Mu,n):wu(i,b));if(h=n.memoizedState,h!==null&&(z=h.dehydrated,z!==null))return Wv(n,i,b,c,z,h,o);if(v){v=c.fallback,b=i.mode,h=n.child,z=h.sibling;var j={mode:"hidden",children:c.children};return(b&1)===0&&i.child!==h?(c=i.child,c.childLanes=0,c.pendingProps=j,i.deletions=null):(c=Tr(h,j),c.subtreeFlags=h.subtreeFlags&14680064),z!==null?v=Tr(z,v):(v=Jr(v,b,o,null),v.flags|=2),v.return=i,c.return=i,c.sibling=v,i.child=c,c=v,v=i.child,b=n.child.memoizedState,b=b===null?Eu(o):{baseLanes:b.baseLanes|o,cachePool:null,transitions:b.transitions},v.memoizedState=b,v.childLanes=n.childLanes&~o,i.memoizedState=Mu,c}return v=n.child,n=v.sibling,c=Tr(v,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=o),c.return=i,c.sibling=null,n!==null&&(o=i.deletions,o===null?(i.deletions=[n],i.flags|=16):o.push(n)),i.child=c,i.memoizedState=null,c}function wu(n,i){return i=pl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function tl(n,i,o,c){return c!==null&&Zc(c),Ns(i,n.child,null,o),n=wu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function Wv(n,i,o,c,h,v,b){if(o)return i.flags&256?(i.flags&=-257,c=vu(Error(t(422))),tl(n,i,b,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(v=c.fallback,h=i.mode,c=pl({mode:"visible",children:c.children},h,0,null),v=Jr(v,h,b,null),v.flags|=2,c.return=i,v.return=i,c.sibling=v,i.child=c,(i.mode&1)!==0&&Ns(i,n.child,null,b),i.child.memoizedState=Eu(b),i.memoizedState=Mu,v);if((i.mode&1)===0)return tl(n,i,b,null);if(h.data==="$!"){if(c=h.nextSibling&&h.nextSibling.dataset,c)var z=c.dgst;return c=z,v=Error(t(419)),c=vu(v,c,void 0),tl(n,i,b,c)}if(z=(b&n.childLanes)!==0,kn||z){if(c=dn,c!==null){switch(b&-b){case 4:h=2;break;case 16:h=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:h=32;break;case 536870912:h=268435456;break;default:h=0}h=(h&(c.suspendedLanes|b))!==0?0:h,h!==0&&h!==v.retryLane&&(v.retryLane=h,Vi(n,h),vi(c,n,h,-1))}return Bu(),c=vu(Error(t(421))),tl(n,i,b,c)}return h.data==="$?"?(i.flags|=128,i.child=n.child,i=r0.bind(null,n),h._reactRetry=i,null):(n=v.treeContext,Xn=pr(h.nextSibling),Wn=i,Ht=!0,pi=null,n!==null&&(ti[ni++]=ji,ti[ni++]=Hi,ti[ni++]=Gr,ji=n.id,Hi=n.overflow,Gr=i),i=wu(i,c.children),i.flags|=4096,i)}function Vp(n,i,o){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),tu(n.return,i,o)}function Tu(n,i,o,c,h){var v=n.memoizedState;v===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:o,tailMode:h}:(v.isBackwards=i,v.rendering=null,v.renderingStartTime=0,v.last=c,v.tail=o,v.tailMode=h)}function Gp(n,i,o){var c=i.pendingProps,h=c.revealOrder,v=c.tail;if(bn(n,i,c.children,o),c=Vt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Vp(n,o,i);else if(n.tag===19)Vp(n,o,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(Ot(Vt,c),(i.mode&1)===0)i.memoizedState=null;else switch(h){case"forwards":for(o=i.child,h=null;o!==null;)n=o.alternate,n!==null&&Ya(n)===null&&(h=o),o=o.sibling;o=h,o===null?(h=i.child,i.child=null):(h=o.sibling,o.sibling=null),Tu(i,!1,h,o,v);break;case"backwards":for(o=null,h=i.child,i.child=null;h!==null;){if(n=h.alternate,n!==null&&Ya(n)===null){i.child=h;break}n=h.sibling,h.sibling=o,o=h,h=n}Tu(i,!0,o,null,v);break;case"together":Tu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function nl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Wi(n,i,o){if(n!==null&&(i.dependencies=n.dependencies),qr|=i.lanes,(o&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,o=Tr(n,n.pendingProps),i.child=o,o.return=i;n.sibling!==null;)n=n.sibling,o=o.sibling=Tr(n,n.pendingProps),o.return=i;o.sibling=null}return i.child}function Xv(n,i,o){switch(i.tag){case 3:Bp(i),Ps();break;case 5:rp(i);break;case 1:On(i.type)&&ka(i);break;case 4:ru(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,h=i.memoizedProps.value;Ot(Ga,c._currentValue),c._currentValue=h;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Ot(Vt,Vt.current&1),i.flags|=128,null):(o&i.child.childLanes)!==0?Hp(n,i,o):(Ot(Vt,Vt.current&1),n=Wi(n,i,o),n!==null?n.sibling:null);Ot(Vt,Vt.current&1);break;case 19:if(c=(o&i.childLanes)!==0,(n.flags&128)!==0){if(c)return Gp(n,i,o);i.flags|=128}if(h=i.memoizedState,h!==null&&(h.rendering=null,h.tail=null,h.lastEffect=null),Ot(Vt,Vt.current),c)break;return null;case 22:case 23:return i.lanes=0,Op(n,i,o)}return Wi(n,i,o)}var Wp,Au,Xp,$p;Wp=function(n,i){for(var o=i.child;o!==null;){if(o.tag===5||o.tag===6)n.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},Au=function(){},Xp=function(n,i,o,c){var h=n.memoizedProps;if(h!==c){n=i.stateNode,$r(Pi.current);var v=null;switch(o){case"input":h=q(n,h),c=q(n,c),v=[];break;case"select":h=re({},h,{value:void 0}),c=re({},c,{value:void 0}),v=[];break;case"textarea":h=N(n,h),c=N(n,c),v=[];break;default:typeof h.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=Ua)}mt(o,c);var b;o=null;for(se in h)if(!c.hasOwnProperty(se)&&h.hasOwnProperty(se)&&h[se]!=null)if(se==="style"){var z=h[se];for(b in z)z.hasOwnProperty(b)&&(o||(o={}),o[b]="")}else se!=="dangerouslySetInnerHTML"&&se!=="children"&&se!=="suppressContentEditableWarning"&&se!=="suppressHydrationWarning"&&se!=="autoFocus"&&(a.hasOwnProperty(se)?v||(v=[]):(v=v||[]).push(se,null));for(se in c){var j=c[se];if(z=h!=null?h[se]:void 0,c.hasOwnProperty(se)&&j!==z&&(j!=null||z!=null))if(se==="style")if(z){for(b in z)!z.hasOwnProperty(b)||j&&j.hasOwnProperty(b)||(o||(o={}),o[b]="");for(b in j)j.hasOwnProperty(b)&&z[b]!==j[b]&&(o||(o={}),o[b]=j[b])}else o||(v||(v=[]),v.push(se,o)),o=j;else se==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,z=z?z.__html:void 0,j!=null&&z!==j&&(v=v||[]).push(se,j)):se==="children"?typeof j!="string"&&typeof j!="number"||(v=v||[]).push(se,""+j):se!=="suppressContentEditableWarning"&&se!=="suppressHydrationWarning"&&(a.hasOwnProperty(se)?(j!=null&&se==="onScroll"&&Bt("scroll",n),v||z===j||(v=[])):(v=v||[]).push(se,j))}o&&(v=v||[]).push("style",o);var se=v;(i.updateQueue=se)&&(i.flags|=4)}},$p=function(n,i,o,c){o!==c&&(i.flags|=4)};function Ho(n,i){if(!Ht)switch(n.tailMode){case"hidden":i=n.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?n.tail=null:o.sibling=null;break;case"collapsed":o=n.tail;for(var c=null;o!==null;)o.alternate!==null&&(c=o),o=o.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function yn(n){var i=n.alternate!==null&&n.alternate.child===n.child,o=0,c=0;if(i)for(var h=n.child;h!==null;)o|=h.lanes|h.childLanes,c|=h.subtreeFlags&14680064,c|=h.flags&14680064,h.return=n,h=h.sibling;else for(h=n.child;h!==null;)o|=h.lanes|h.childLanes,c|=h.subtreeFlags,c|=h.flags,h.return=n,h=h.sibling;return n.subtreeFlags|=c,n.childLanes=o,i}function $v(n,i,o){var c=i.pendingProps;switch(Yc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return yn(i),null;case 1:return On(i.type)&&Oa(),yn(i),null;case 3:return c=i.stateNode,Is(),jt(Fn),jt(vn),au(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(Ha(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,pi!==null&&(Ou(pi),pi=null))),Au(n,i),yn(i),null;case 5:su(i);var h=$r(Oo.current);if(o=i.type,n!==null&&i.stateNode!=null)Xp(n,i,o,c,h),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return yn(i),null}if(n=$r(Pi.current),Ha(i)){c=i.stateNode,o=i.type;var v=i.memoizedProps;switch(c[Ci]=i,c[Lo]=v,n=(i.mode&1)!==0,o){case"dialog":Bt("cancel",c),Bt("close",c);break;case"iframe":case"object":case"embed":Bt("load",c);break;case"video":case"audio":for(h=0;h<Co.length;h++)Bt(Co[h],c);break;case"source":Bt("error",c);break;case"img":case"image":case"link":Bt("error",c),Bt("load",c);break;case"details":Bt("toggle",c);break;case"input":cn(c,v),Bt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!v.multiple},Bt("invalid",c);break;case"textarea":ne(c,v),Bt("invalid",c)}mt(o,v),h=null;for(var b in v)if(v.hasOwnProperty(b)){var z=v[b];b==="children"?typeof z=="string"?c.textContent!==z&&(v.suppressHydrationWarning!==!0&&Ia(c.textContent,z,n),h=["children",z]):typeof z=="number"&&c.textContent!==""+z&&(v.suppressHydrationWarning!==!0&&Ia(c.textContent,z,n),h=["children",""+z]):a.hasOwnProperty(b)&&z!=null&&b==="onScroll"&&Bt("scroll",c)}switch(o){case"input":yt(c),Ze(c,v,!0);break;case"textarea":yt(c),Me(c);break;case"select":case"option":break;default:typeof v.onClick=="function"&&(c.onclick=Ua)}c=h,i.updateQueue=c,c!==null&&(i.flags|=4)}else{b=h.nodeType===9?h:h.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=ge(o)),n==="http://www.w3.org/1999/xhtml"?o==="script"?(n=b.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=b.createElement(o,{is:c.is}):(n=b.createElement(o),o==="select"&&(b=n,c.multiple?b.multiple=!0:c.size&&(b.size=c.size))):n=b.createElementNS(n,o),n[Ci]=i,n[Lo]=c,Wp(n,i,!1,!1),i.stateNode=n;e:{switch(b=lt(o,c),o){case"dialog":Bt("cancel",n),Bt("close",n),h=c;break;case"iframe":case"object":case"embed":Bt("load",n),h=c;break;case"video":case"audio":for(h=0;h<Co.length;h++)Bt(Co[h],n);h=c;break;case"source":Bt("error",n),h=c;break;case"img":case"image":case"link":Bt("error",n),Bt("load",n),h=c;break;case"details":Bt("toggle",n),h=c;break;case"input":cn(n,c),h=q(n,c),Bt("invalid",n);break;case"option":h=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},h=re({},c,{value:void 0}),Bt("invalid",n);break;case"textarea":ne(n,c),h=N(n,c),Bt("invalid",n);break;default:h=c}mt(o,h),z=h;for(v in z)if(z.hasOwnProperty(v)){var j=z[v];v==="style"?nt(n,j):v==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,j!=null&&Oe(n,j)):v==="children"?typeof j=="string"?(o!=="textarea"||j!=="")&&ft(n,j):typeof j=="number"&&ft(n,""+j):v!=="suppressContentEditableWarning"&&v!=="suppressHydrationWarning"&&v!=="autoFocus"&&(a.hasOwnProperty(v)?j!=null&&v==="onScroll"&&Bt("scroll",n):j!=null&&R(n,v,j,b))}switch(o){case"input":yt(n),Ze(n,c,!1);break;case"textarea":yt(n),Me(n);break;case"option":c.value!=null&&n.setAttribute("value",""+_e(c.value));break;case"select":n.multiple=!!c.multiple,v=c.value,v!=null?O(n,!!c.multiple,v,!1):c.defaultValue!=null&&O(n,!!c.multiple,c.defaultValue,!0);break;default:typeof h.onClick=="function"&&(n.onclick=Ua)}switch(o){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return yn(i),null;case 6:if(n&&i.stateNode!=null)$p(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(o=$r(Oo.current),$r(Pi.current),Ha(i)){if(c=i.stateNode,o=i.memoizedProps,c[Ci]=i,(v=c.nodeValue!==o)&&(n=Wn,n!==null))switch(n.tag){case 3:Ia(c.nodeValue,o,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Ia(c.nodeValue,o,(n.mode&1)!==0)}v&&(i.flags|=4)}else c=(o.nodeType===9?o:o.ownerDocument).createTextNode(c),c[Ci]=i,i.stateNode=c}return yn(i),null;case 13:if(jt(Vt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Ht&&Xn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Kf(),Ps(),i.flags|=98560,v=!1;else if(v=Ha(i),c!==null&&c.dehydrated!==null){if(n===null){if(!v)throw Error(t(318));if(v=i.memoizedState,v=v!==null?v.dehydrated:null,!v)throw Error(t(317));v[Ci]=i}else Ps(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;yn(i),v=!1}else pi!==null&&(Ou(pi),pi=null),v=!0;if(!v)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=o,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Vt.current&1)!==0?tn===0&&(tn=3):Bu())),i.updateQueue!==null&&(i.flags|=4),yn(i),null);case 4:return Is(),Au(n,i),n===null&&Po(i.stateNode.containerInfo),yn(i),null;case 10:return eu(i.type._context),yn(i),null;case 17:return On(i.type)&&Oa(),yn(i),null;case 19:if(jt(Vt),v=i.memoizedState,v===null)return yn(i),null;if(c=(i.flags&128)!==0,b=v.rendering,b===null)if(c)Ho(v,!1);else{if(tn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(b=Ya(n),b!==null){for(i.flags|=128,Ho(v,!1),c=b.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=o,o=i.child;o!==null;)v=o,n=c,v.flags&=14680066,b=v.alternate,b===null?(v.childLanes=0,v.lanes=n,v.child=null,v.subtreeFlags=0,v.memoizedProps=null,v.memoizedState=null,v.updateQueue=null,v.dependencies=null,v.stateNode=null):(v.childLanes=b.childLanes,v.lanes=b.lanes,v.child=b.child,v.subtreeFlags=0,v.deletions=null,v.memoizedProps=b.memoizedProps,v.memoizedState=b.memoizedState,v.updateQueue=b.updateQueue,v.type=b.type,n=b.dependencies,v.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),o=o.sibling;return Ot(Vt,Vt.current&1|2),i.child}n=n.sibling}v.tail!==null&&Ae()>ks&&(i.flags|=128,c=!0,Ho(v,!1),i.lanes=4194304)}else{if(!c)if(n=Ya(b),n!==null){if(i.flags|=128,c=!0,o=n.updateQueue,o!==null&&(i.updateQueue=o,i.flags|=4),Ho(v,!0),v.tail===null&&v.tailMode==="hidden"&&!b.alternate&&!Ht)return yn(i),null}else 2*Ae()-v.renderingStartTime>ks&&o!==1073741824&&(i.flags|=128,c=!0,Ho(v,!1),i.lanes=4194304);v.isBackwards?(b.sibling=i.child,i.child=b):(o=v.last,o!==null?o.sibling=b:i.child=b,v.last=b)}return v.tail!==null?(i=v.tail,v.rendering=i,v.tail=i.sibling,v.renderingStartTime=Ae(),i.sibling=null,o=Vt.current,Ot(Vt,c?o&1|2:o&1),i):(yn(i),null);case 22:case 23:return zu(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?($n&1073741824)!==0&&(yn(i),i.subtreeFlags&6&&(i.flags|=8192)):yn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function Yv(n,i){switch(Yc(i),i.tag){case 1:return On(i.type)&&Oa(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Is(),jt(Fn),jt(vn),au(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return su(i),null;case 13:if(jt(Vt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Ps()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return jt(Vt),null;case 4:return Is(),null;case 10:return eu(i.type._context),null;case 22:case 23:return zu(),null;case 24:return null;default:return null}}var il=!1,Sn=!1,qv=typeof WeakSet=="function"?WeakSet:Set,ke=null;function Fs(n,i){var o=n.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(c){Xt(n,i,c)}else o.current=null}function bu(n,i,o){try{o()}catch(c){Xt(n,i,c)}}var Yp=!1;function Kv(n,i){if(zc=Ea,n=Af(),Nc(n)){if("selectionStart"in n)var o={start:n.selectionStart,end:n.selectionEnd};else e:{o=(o=n.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var h=c.anchorOffset,v=c.focusNode;c=c.focusOffset;try{o.nodeType,v.nodeType}catch{o=null;break e}var b=0,z=-1,j=-1,se=0,Ee=0,we=n,Se=null;t:for(;;){for(var Fe;we!==o||h!==0&&we.nodeType!==3||(z=b+h),we!==v||c!==0&&we.nodeType!==3||(j=b+c),we.nodeType===3&&(b+=we.nodeValue.length),(Fe=we.firstChild)!==null;)Se=we,we=Fe;for(;;){if(we===n)break t;if(Se===o&&++se===h&&(z=b),Se===v&&++Ee===c&&(j=b),(Fe=we.nextSibling)!==null)break;we=Se,Se=we.parentNode}we=Fe}o=z===-1||j===-1?null:{start:z,end:j}}else o=null}o=o||{start:0,end:0}}else o=null;for(Bc={focusedElem:n,selectionRange:o},Ea=!1,ke=i;ke!==null;)if(i=ke,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,ke=n;else for(;ke!==null;){i=ke;try{var je=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(je!==null){var Ve=je.memoizedProps,$t=je.memoizedState,J=i.stateNode,W=J.getSnapshotBeforeUpdate(i.elementType===i.type?Ve:mi(i.type,Ve),$t);J.__reactInternalSnapshotBeforeUpdate=W}break;case 3:var ee=i.stateNode.containerInfo;ee.nodeType===1?ee.textContent="":ee.nodeType===9&&ee.documentElement&&ee.removeChild(ee.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(be){Xt(i,i.return,be)}if(n=i.sibling,n!==null){n.return=i.return,ke=n;break}ke=i.return}return je=Yp,Yp=!1,je}function Vo(n,i,o){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var h=c=c.next;do{if((h.tag&n)===n){var v=h.destroy;h.destroy=void 0,v!==void 0&&bu(i,o,v)}h=h.next}while(h!==c)}}function rl(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var o=i=i.next;do{if((o.tag&n)===n){var c=o.create;o.destroy=c()}o=o.next}while(o!==i)}}function Ru(n){var i=n.ref;if(i!==null){var o=n.stateNode;switch(n.tag){case 5:n=o;break;default:n=o}typeof i=="function"?i(n):i.current=n}}function qp(n){var i=n.alternate;i!==null&&(n.alternate=null,qp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Ci],delete i[Lo],delete i[Gc],delete i[Lv],delete i[Dv])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Kp(n){return n.tag===5||n.tag===3||n.tag===4}function Zp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Kp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Cu(n,i,o){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?o.nodeType===8?o.parentNode.insertBefore(n,i):o.insertBefore(n,i):(o.nodeType===8?(i=o.parentNode,i.insertBefore(n,o)):(i=o,i.appendChild(n)),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=Ua));else if(c!==4&&(n=n.child,n!==null))for(Cu(n,i,o),n=n.sibling;n!==null;)Cu(n,i,o),n=n.sibling}function Pu(n,i,o){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?o.insertBefore(n,i):o.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(Pu(n,i,o),n=n.sibling;n!==null;)Pu(n,i,o),n=n.sibling}var pn=null,gi=!1;function yr(n,i,o){for(o=o.child;o!==null;)Qp(n,i,o),o=o.sibling}function Qp(n,i,o){if(_t&&typeof _t.onCommitFiberUnmount=="function")try{_t.onCommitFiberUnmount(At,o)}catch{}switch(o.tag){case 5:Sn||Fs(o,i);case 6:var c=pn,h=gi;pn=null,yr(n,i,o),pn=c,gi=h,pn!==null&&(gi?(n=pn,o=o.stateNode,n.nodeType===8?n.parentNode.removeChild(o):n.removeChild(o)):pn.removeChild(o.stateNode));break;case 18:pn!==null&&(gi?(n=pn,o=o.stateNode,n.nodeType===8?Vc(n.parentNode,o):n.nodeType===1&&Vc(n,o),So(n)):Vc(pn,o.stateNode));break;case 4:c=pn,h=gi,pn=o.stateNode.containerInfo,gi=!0,yr(n,i,o),pn=c,gi=h;break;case 0:case 11:case 14:case 15:if(!Sn&&(c=o.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){h=c=c.next;do{var v=h,b=v.destroy;v=v.tag,b!==void 0&&((v&2)!==0||(v&4)!==0)&&bu(o,i,b),h=h.next}while(h!==c)}yr(n,i,o);break;case 1:if(!Sn&&(Fs(o,i),c=o.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=o.memoizedProps,c.state=o.memoizedState,c.componentWillUnmount()}catch(z){Xt(o,i,z)}yr(n,i,o);break;case 21:yr(n,i,o);break;case 22:o.mode&1?(Sn=(c=Sn)||o.memoizedState!==null,yr(n,i,o),Sn=c):yr(n,i,o);break;default:yr(n,i,o)}}function Jp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var o=n.stateNode;o===null&&(o=n.stateNode=new qv),i.forEach(function(c){var h=s0.bind(null,n,c);o.has(c)||(o.add(c),c.then(h,h))})}}function _i(n,i){var o=i.deletions;if(o!==null)for(var c=0;c<o.length;c++){var h=o[c];try{var v=n,b=i,z=b;e:for(;z!==null;){switch(z.tag){case 5:pn=z.stateNode,gi=!1;break e;case 3:pn=z.stateNode.containerInfo,gi=!0;break e;case 4:pn=z.stateNode.containerInfo,gi=!0;break e}z=z.return}if(pn===null)throw Error(t(160));Qp(v,b,h),pn=null,gi=!1;var j=h.alternate;j!==null&&(j.return=null),h.return=null}catch(se){Xt(h,i,se)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)em(i,n),i=i.sibling}function em(n,i){var o=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(_i(i,n),Li(n),c&4){try{Vo(3,n,n.return),rl(3,n)}catch(Ve){Xt(n,n.return,Ve)}try{Vo(5,n,n.return)}catch(Ve){Xt(n,n.return,Ve)}}break;case 1:_i(i,n),Li(n),c&512&&o!==null&&Fs(o,o.return);break;case 5:if(_i(i,n),Li(n),c&512&&o!==null&&Fs(o,o.return),n.flags&32){var h=n.stateNode;try{ft(h,"")}catch(Ve){Xt(n,n.return,Ve)}}if(c&4&&(h=n.stateNode,h!=null)){var v=n.memoizedProps,b=o!==null?o.memoizedProps:v,z=n.type,j=n.updateQueue;if(n.updateQueue=null,j!==null)try{z==="input"&&v.type==="radio"&&v.name!=null&&Ke(h,v),lt(z,b);var se=lt(z,v);for(b=0;b<j.length;b+=2){var Ee=j[b],we=j[b+1];Ee==="style"?nt(h,we):Ee==="dangerouslySetInnerHTML"?Oe(h,we):Ee==="children"?ft(h,we):R(h,Ee,we,se)}switch(z){case"input":Qe(h,v);break;case"textarea":xe(h,v);break;case"select":var Se=h._wrapperState.wasMultiple;h._wrapperState.wasMultiple=!!v.multiple;var Fe=v.value;Fe!=null?O(h,!!v.multiple,Fe,!1):Se!==!!v.multiple&&(v.defaultValue!=null?O(h,!!v.multiple,v.defaultValue,!0):O(h,!!v.multiple,v.multiple?[]:"",!1))}h[Lo]=v}catch(Ve){Xt(n,n.return,Ve)}}break;case 6:if(_i(i,n),Li(n),c&4){if(n.stateNode===null)throw Error(t(162));h=n.stateNode,v=n.memoizedProps;try{h.nodeValue=v}catch(Ve){Xt(n,n.return,Ve)}}break;case 3:if(_i(i,n),Li(n),c&4&&o!==null&&o.memoizedState.isDehydrated)try{So(i.containerInfo)}catch(Ve){Xt(n,n.return,Ve)}break;case 4:_i(i,n),Li(n);break;case 13:_i(i,n),Li(n),h=n.child,h.flags&8192&&(v=h.memoizedState!==null,h.stateNode.isHidden=v,!v||h.alternate!==null&&h.alternate.memoizedState!==null||(Du=Ae())),c&4&&Jp(n);break;case 22:if(Ee=o!==null&&o.memoizedState!==null,n.mode&1?(Sn=(se=Sn)||Ee,_i(i,n),Sn=se):_i(i,n),Li(n),c&8192){if(se=n.memoizedState!==null,(n.stateNode.isHidden=se)&&!Ee&&(n.mode&1)!==0)for(ke=n,Ee=n.child;Ee!==null;){for(we=ke=Ee;ke!==null;){switch(Se=ke,Fe=Se.child,Se.tag){case 0:case 11:case 14:case 15:Vo(4,Se,Se.return);break;case 1:Fs(Se,Se.return);var je=Se.stateNode;if(typeof je.componentWillUnmount=="function"){c=Se,o=Se.return;try{i=c,je.props=i.memoizedProps,je.state=i.memoizedState,je.componentWillUnmount()}catch(Ve){Xt(c,o,Ve)}}break;case 5:Fs(Se,Se.return);break;case 22:if(Se.memoizedState!==null){im(we);continue}}Fe!==null?(Fe.return=Se,ke=Fe):im(we)}Ee=Ee.sibling}e:for(Ee=null,we=n;;){if(we.tag===5){if(Ee===null){Ee=we;try{h=we.stateNode,se?(v=h.style,typeof v.setProperty=="function"?v.setProperty("display","none","important"):v.display="none"):(z=we.stateNode,j=we.memoizedProps.style,b=j!=null&&j.hasOwnProperty("display")?j.display:null,z.style.display=tt("display",b))}catch(Ve){Xt(n,n.return,Ve)}}}else if(we.tag===6){if(Ee===null)try{we.stateNode.nodeValue=se?"":we.memoizedProps}catch(Ve){Xt(n,n.return,Ve)}}else if((we.tag!==22&&we.tag!==23||we.memoizedState===null||we===n)&&we.child!==null){we.child.return=we,we=we.child;continue}if(we===n)break e;for(;we.sibling===null;){if(we.return===null||we.return===n)break e;Ee===we&&(Ee=null),we=we.return}Ee===we&&(Ee=null),we.sibling.return=we.return,we=we.sibling}}break;case 19:_i(i,n),Li(n),c&4&&Jp(n);break;case 21:break;default:_i(i,n),Li(n)}}function Li(n){var i=n.flags;if(i&2){try{e:{for(var o=n.return;o!==null;){if(Kp(o)){var c=o;break e}o=o.return}throw Error(t(160))}switch(c.tag){case 5:var h=c.stateNode;c.flags&32&&(ft(h,""),c.flags&=-33);var v=Zp(n);Pu(n,v,h);break;case 3:case 4:var b=c.stateNode.containerInfo,z=Zp(n);Cu(n,z,b);break;default:throw Error(t(161))}}catch(j){Xt(n,n.return,j)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function Zv(n,i,o){ke=n,tm(n)}function tm(n,i,o){for(var c=(n.mode&1)!==0;ke!==null;){var h=ke,v=h.child;if(h.tag===22&&c){var b=h.memoizedState!==null||il;if(!b){var z=h.alternate,j=z!==null&&z.memoizedState!==null||Sn;z=il;var se=Sn;if(il=b,(Sn=j)&&!se)for(ke=h;ke!==null;)b=ke,j=b.child,b.tag===22&&b.memoizedState!==null?rm(h):j!==null?(j.return=b,ke=j):rm(h);for(;v!==null;)ke=v,tm(v),v=v.sibling;ke=h,il=z,Sn=se}nm(n)}else(h.subtreeFlags&8772)!==0&&v!==null?(v.return=h,ke=v):nm(n)}}function nm(n){for(;ke!==null;){var i=ke;if((i.flags&8772)!==0){var o=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Sn||rl(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!Sn)if(o===null)c.componentDidMount();else{var h=i.elementType===i.type?o.memoizedProps:mi(i.type,o.memoizedProps);c.componentDidUpdate(h,o.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var v=i.updateQueue;v!==null&&ip(i,v,c);break;case 3:var b=i.updateQueue;if(b!==null){if(o=null,i.child!==null)switch(i.child.tag){case 5:o=i.child.stateNode;break;case 1:o=i.child.stateNode}ip(i,b,o)}break;case 5:var z=i.stateNode;if(o===null&&i.flags&4){o=z;var j=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":j.autoFocus&&o.focus();break;case"img":j.src&&(o.src=j.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var se=i.alternate;if(se!==null){var Ee=se.memoizedState;if(Ee!==null){var we=Ee.dehydrated;we!==null&&So(we)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Sn||i.flags&512&&Ru(i)}catch(Se){Xt(i,i.return,Se)}}if(i===n){ke=null;break}if(o=i.sibling,o!==null){o.return=i.return,ke=o;break}ke=i.return}}function im(n){for(;ke!==null;){var i=ke;if(i===n){ke=null;break}var o=i.sibling;if(o!==null){o.return=i.return,ke=o;break}ke=i.return}}function rm(n){for(;ke!==null;){var i=ke;try{switch(i.tag){case 0:case 11:case 15:var o=i.return;try{rl(4,i)}catch(j){Xt(i,o,j)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var h=i.return;try{c.componentDidMount()}catch(j){Xt(i,h,j)}}var v=i.return;try{Ru(i)}catch(j){Xt(i,v,j)}break;case 5:var b=i.return;try{Ru(i)}catch(j){Xt(i,b,j)}}}catch(j){Xt(i,i.return,j)}if(i===n){ke=null;break}var z=i.sibling;if(z!==null){z.return=i.return,ke=z;break}ke=i.return}}var Qv=Math.ceil,sl=A.ReactCurrentDispatcher,Nu=A.ReactCurrentOwner,si=A.ReactCurrentBatchConfig,Mt=0,dn=null,Kt=null,mn=0,$n=0,Os=mr(0),tn=0,Go=null,qr=0,ol=0,Lu=0,Wo=null,zn=null,Du=0,ks=1/0,Xi=null,al=!1,Iu=null,Sr=null,ll=!1,Mr=null,cl=0,Xo=0,Uu=null,ul=-1,dl=0;function Rn(){return(Mt&6)!==0?Ae():ul!==-1?ul:ul=Ae()}function Er(n){return(n.mode&1)===0?1:(Mt&2)!==0&&mn!==0?mn&-mn:Uv.transition!==null?(dl===0&&(dl=An()),dl):(n=Pt,n!==0||(n=window.event,n=n===void 0?16:of(n.type)),n)}function vi(n,i,o,c){if(50<Xo)throw Xo=0,Uu=null,Error(t(185));Un(n,o,c),((Mt&2)===0||n!==dn)&&(n===dn&&((Mt&2)===0&&(ol|=o),tn===4&&wr(n,mn)),Bn(n,c),o===1&&Mt===0&&(i.mode&1)===0&&(ks=Ae()+500,za&&_r()))}function Bn(n,i){var o=n.callbackNode;Jn(n,i);var c=Ri(n,n===dn?mn:0);if(c===0)o!==null&&ae(o),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(o!=null&&ae(o),i===1)n.tag===0?Iv(om.bind(null,n)):Wf(om.bind(null,n)),Pv(function(){(Mt&6)===0&&_r()}),o=null;else{switch(Zh(c)){case 1:o=He;break;case 4:o=it;break;case 16:o=ot;break;case 536870912:o=xt;break;default:o=ot}o=pm(o,sm.bind(null,n))}n.callbackPriority=i,n.callbackNode=o}}function sm(n,i){if(ul=-1,dl=0,(Mt&6)!==0)throw Error(t(327));var o=n.callbackNode;if(zs()&&n.callbackNode!==o)return null;var c=Ri(n,n===dn?mn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=hl(n,c);else{i=c;var h=Mt;Mt|=2;var v=lm();(dn!==n||mn!==i)&&(Xi=null,ks=Ae()+500,Zr(n,i));do try{t0();break}catch(z){am(n,z)}while(!0);Jc(),sl.current=v,Mt=h,Kt!==null?i=0:(dn=null,mn=0,i=tn)}if(i!==0){if(i===2&&(h=ki(n),h!==0&&(c=h,i=Fu(n,h))),i===1)throw o=Go,Zr(n,0),wr(n,c),Bn(n,Ae()),o;if(i===6)wr(n,c);else{if(h=n.current.alternate,(c&30)===0&&!Jv(h)&&(i=hl(n,c),i===2&&(v=ki(n),v!==0&&(c=v,i=Fu(n,v))),i===1))throw o=Go,Zr(n,0),wr(n,c),Bn(n,Ae()),o;switch(n.finishedWork=h,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:Qr(n,zn,Xi);break;case 3:if(wr(n,c),(c&130023424)===c&&(i=Du+500-Ae(),10<i)){if(Ri(n,0)!==0)break;if(h=n.suspendedLanes,(h&c)!==c){Rn(),n.pingedLanes|=n.suspendedLanes&h;break}n.timeoutHandle=Hc(Qr.bind(null,n,zn,Xi),i);break}Qr(n,zn,Xi);break;case 4:if(wr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,h=-1;0<c;){var b=31-ut(c);v=1<<b,b=i[b],b>h&&(h=b),c&=~v}if(c=h,c=Ae()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*Qv(c/1960))-c,10<c){n.timeoutHandle=Hc(Qr.bind(null,n,zn,Xi),c);break}Qr(n,zn,Xi);break;case 5:Qr(n,zn,Xi);break;default:throw Error(t(329))}}}return Bn(n,Ae()),n.callbackNode===o?sm.bind(null,n):null}function Fu(n,i){var o=Wo;return n.current.memoizedState.isDehydrated&&(Zr(n,i).flags|=256),n=hl(n,i),n!==2&&(i=zn,zn=o,i!==null&&Ou(i)),n}function Ou(n){zn===null?zn=n:zn.push.apply(zn,n)}function Jv(n){for(var i=n;;){if(i.flags&16384){var o=i.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var c=0;c<o.length;c++){var h=o[c],v=h.getSnapshot;h=h.value;try{if(!fi(v(),h))return!1}catch{return!1}}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function wr(n,i){for(i&=~Lu,i&=~ol,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var o=31-ut(i),c=1<<o;n[o]=-1,i&=~c}}function om(n){if((Mt&6)!==0)throw Error(t(327));zs();var i=Ri(n,0);if((i&1)===0)return Bn(n,Ae()),null;var o=hl(n,i);if(n.tag!==0&&o===2){var c=ki(n);c!==0&&(i=c,o=Fu(n,c))}if(o===1)throw o=Go,Zr(n,0),wr(n,i),Bn(n,Ae()),o;if(o===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Qr(n,zn,Xi),Bn(n,Ae()),null}function ku(n,i){var o=Mt;Mt|=1;try{return n(i)}finally{Mt=o,Mt===0&&(ks=Ae()+500,za&&_r())}}function Kr(n){Mr!==null&&Mr.tag===0&&(Mt&6)===0&&zs();var i=Mt;Mt|=1;var o=si.transition,c=Pt;try{if(si.transition=null,Pt=1,n)return n()}finally{Pt=c,si.transition=o,Mt=i,(Mt&6)===0&&_r()}}function zu(){$n=Os.current,jt(Os)}function Zr(n,i){n.finishedWork=null,n.finishedLanes=0;var o=n.timeoutHandle;if(o!==-1&&(n.timeoutHandle=-1,Cv(o)),Kt!==null)for(o=Kt.return;o!==null;){var c=o;switch(Yc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Oa();break;case 3:Is(),jt(Fn),jt(vn),au();break;case 5:su(c);break;case 4:Is();break;case 13:jt(Vt);break;case 19:jt(Vt);break;case 10:eu(c.type._context);break;case 22:case 23:zu()}o=o.return}if(dn=n,Kt=n=Tr(n.current,null),mn=$n=i,tn=0,Go=null,Lu=ol=qr=0,zn=Wo=null,Xr!==null){for(i=0;i<Xr.length;i++)if(o=Xr[i],c=o.interleaved,c!==null){o.interleaved=null;var h=c.next,v=o.pending;if(v!==null){var b=v.next;v.next=h,c.next=b}o.pending=c}Xr=null}return n}function am(n,i){do{var o=Kt;try{if(Jc(),qa.current=Ja,Ka){for(var c=Gt.memoizedState;c!==null;){var h=c.queue;h!==null&&(h.pending=null),c=c.next}Ka=!1}if(Yr=0,un=en=Gt=null,ko=!1,zo=0,Nu.current=null,o===null||o.return===null){tn=1,Go=i,Kt=null;break}e:{var v=n,b=o.return,z=o,j=i;if(i=mn,z.flags|=32768,j!==null&&typeof j=="object"&&typeof j.then=="function"){var se=j,Ee=z,we=Ee.tag;if((Ee.mode&1)===0&&(we===0||we===11||we===15)){var Se=Ee.alternate;Se?(Ee.updateQueue=Se.updateQueue,Ee.memoizedState=Se.memoizedState,Ee.lanes=Se.lanes):(Ee.updateQueue=null,Ee.memoizedState=null)}var Fe=Lp(b);if(Fe!==null){Fe.flags&=-257,Dp(Fe,b,z,v,i),Fe.mode&1&&Np(v,se,i),i=Fe,j=se;var je=i.updateQueue;if(je===null){var Ve=new Set;Ve.add(j),i.updateQueue=Ve}else je.add(j);break e}else{if((i&1)===0){Np(v,se,i),Bu();break e}j=Error(t(426))}}else if(Ht&&z.mode&1){var $t=Lp(b);if($t!==null){($t.flags&65536)===0&&($t.flags|=256),Dp($t,b,z,v,i),Zc(Us(j,z));break e}}v=j=Us(j,z),tn!==4&&(tn=2),Wo===null?Wo=[v]:Wo.push(v),v=b;do{switch(v.tag){case 3:v.flags|=65536,i&=-i,v.lanes|=i;var J=Cp(v,j,i);np(v,J);break e;case 1:z=j;var W=v.type,ee=v.stateNode;if((v.flags&128)===0&&(typeof W.getDerivedStateFromError=="function"||ee!==null&&typeof ee.componentDidCatch=="function"&&(Sr===null||!Sr.has(ee)))){v.flags|=65536,i&=-i,v.lanes|=i;var be=Pp(v,z,i);np(v,be);break e}}v=v.return}while(v!==null)}um(o)}catch($e){i=$e,Kt===o&&o!==null&&(Kt=o=o.return);continue}break}while(!0)}function lm(){var n=sl.current;return sl.current=Ja,n===null?Ja:n}function Bu(){(tn===0||tn===3||tn===2)&&(tn=4),dn===null||(qr&268435455)===0&&(ol&268435455)===0||wr(dn,mn)}function hl(n,i){var o=Mt;Mt|=2;var c=lm();(dn!==n||mn!==i)&&(Xi=null,Zr(n,i));do try{e0();break}catch(h){am(n,h)}while(!0);if(Jc(),Mt=o,sl.current=c,Kt!==null)throw Error(t(261));return dn=null,mn=0,tn}function e0(){for(;Kt!==null;)cm(Kt)}function t0(){for(;Kt!==null&&!Z();)cm(Kt)}function cm(n){var i=fm(n.alternate,n,$n);n.memoizedProps=n.pendingProps,i===null?um(n):Kt=i,Nu.current=null}function um(n){var i=n;do{var o=i.alternate;if(n=i.return,(i.flags&32768)===0){if(o=$v(o,i,$n),o!==null){Kt=o;return}}else{if(o=Yv(o,i),o!==null){o.flags&=32767,Kt=o;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{tn=6,Kt=null;return}}if(i=i.sibling,i!==null){Kt=i;return}Kt=i=n}while(i!==null);tn===0&&(tn=5)}function Qr(n,i,o){var c=Pt,h=si.transition;try{si.transition=null,Pt=1,n0(n,i,o,c)}finally{si.transition=h,Pt=c}return null}function n0(n,i,o,c){do zs();while(Mr!==null);if((Mt&6)!==0)throw Error(t(327));o=n.finishedWork;var h=n.finishedLanes;if(o===null)return null;if(n.finishedWork=null,n.finishedLanes=0,o===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var v=o.lanes|o.childLanes;if(ya(n,v),n===dn&&(Kt=dn=null,mn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||ll||(ll=!0,pm(ot,function(){return zs(),null})),v=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||v){v=si.transition,si.transition=null;var b=Pt;Pt=1;var z=Mt;Mt|=4,Nu.current=null,Kv(n,o),em(o,n),Mv(Bc),Ea=!!zc,Bc=zc=null,n.current=o,Zv(o),Re(),Mt=z,Pt=b,si.transition=v}else n.current=o;if(ll&&(ll=!1,Mr=n,cl=h),v=n.pendingLanes,v===0&&(Sr=null),gn(o.stateNode),Bn(n,Ae()),i!==null)for(c=n.onRecoverableError,o=0;o<i.length;o++)h=i[o],c(h.value,{componentStack:h.stack,digest:h.digest});if(al)throw al=!1,n=Iu,Iu=null,n;return(cl&1)!==0&&n.tag!==0&&zs(),v=n.pendingLanes,(v&1)!==0?n===Uu?Xo++:(Xo=0,Uu=n):Xo=0,_r(),null}function zs(){if(Mr!==null){var n=Zh(cl),i=si.transition,o=Pt;try{if(si.transition=null,Pt=16>n?16:n,Mr===null)var c=!1;else{if(n=Mr,Mr=null,cl=0,(Mt&6)!==0)throw Error(t(331));var h=Mt;for(Mt|=4,ke=n.current;ke!==null;){var v=ke,b=v.child;if((ke.flags&16)!==0){var z=v.deletions;if(z!==null){for(var j=0;j<z.length;j++){var se=z[j];for(ke=se;ke!==null;){var Ee=ke;switch(Ee.tag){case 0:case 11:case 15:Vo(8,Ee,v)}var we=Ee.child;if(we!==null)we.return=Ee,ke=we;else for(;ke!==null;){Ee=ke;var Se=Ee.sibling,Fe=Ee.return;if(qp(Ee),Ee===se){ke=null;break}if(Se!==null){Se.return=Fe,ke=Se;break}ke=Fe}}}var je=v.alternate;if(je!==null){var Ve=je.child;if(Ve!==null){je.child=null;do{var $t=Ve.sibling;Ve.sibling=null,Ve=$t}while(Ve!==null)}}ke=v}}if((v.subtreeFlags&2064)!==0&&b!==null)b.return=v,ke=b;else e:for(;ke!==null;){if(v=ke,(v.flags&2048)!==0)switch(v.tag){case 0:case 11:case 15:Vo(9,v,v.return)}var J=v.sibling;if(J!==null){J.return=v.return,ke=J;break e}ke=v.return}}var W=n.current;for(ke=W;ke!==null;){b=ke;var ee=b.child;if((b.subtreeFlags&2064)!==0&&ee!==null)ee.return=b,ke=ee;else e:for(b=W;ke!==null;){if(z=ke,(z.flags&2048)!==0)try{switch(z.tag){case 0:case 11:case 15:rl(9,z)}}catch($e){Xt(z,z.return,$e)}if(z===b){ke=null;break e}var be=z.sibling;if(be!==null){be.return=z.return,ke=be;break e}ke=z.return}}if(Mt=h,_r(),_t&&typeof _t.onPostCommitFiberRoot=="function")try{_t.onPostCommitFiberRoot(At,n)}catch{}c=!0}return c}finally{Pt=o,si.transition=i}}return!1}function dm(n,i,o){i=Us(o,i),i=Cp(n,i,1),n=xr(n,i,1),i=Rn(),n!==null&&(Un(n,1,i),Bn(n,i))}function Xt(n,i,o){if(n.tag===3)dm(n,n,o);else for(;i!==null;){if(i.tag===3){dm(i,n,o);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Sr===null||!Sr.has(c))){n=Us(o,n),n=Pp(i,n,1),i=xr(i,n,1),n=Rn(),i!==null&&(Un(i,1,n),Bn(i,n));break}}i=i.return}}function i0(n,i,o){var c=n.pingCache;c!==null&&c.delete(i),i=Rn(),n.pingedLanes|=n.suspendedLanes&o,dn===n&&(mn&o)===o&&(tn===4||tn===3&&(mn&130023424)===mn&&500>Ae()-Du?Zr(n,0):Lu|=o),Bn(n,i)}function hm(n,i){i===0&&((n.mode&1)===0?i=1:(i=hi,hi<<=1,(hi&130023424)===0&&(hi=4194304)));var o=Rn();n=Vi(n,i),n!==null&&(Un(n,i,o),Bn(n,o))}function r0(n){var i=n.memoizedState,o=0;i!==null&&(o=i.retryLane),hm(n,o)}function s0(n,i){var o=0;switch(n.tag){case 13:var c=n.stateNode,h=n.memoizedState;h!==null&&(o=h.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),hm(n,o)}var fm;fm=function(n,i,o){if(n!==null)if(n.memoizedProps!==i.pendingProps||Fn.current)kn=!0;else{if((n.lanes&o)===0&&(i.flags&128)===0)return kn=!1,Xv(n,i,o);kn=(n.flags&131072)!==0}else kn=!1,Ht&&(i.flags&1048576)!==0&&Xf(i,ja,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;nl(n,i),n=i.pendingProps;var h=bs(i,vn.current);Ds(i,o),h=uu(null,i,c,n,h,o);var v=du();return i.flags|=1,typeof h=="object"&&h!==null&&typeof h.render=="function"&&h.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,On(c)?(v=!0,ka(i)):v=!1,i.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,iu(i),h.updater=el,i.stateNode=h,h._reactInternals=i,_u(i,c,n,o),i=Su(null,i,c,!0,v,o)):(i.tag=0,Ht&&v&&$c(i),bn(null,i,h,o),i=i.child),i;case 16:c=i.elementType;e:{switch(nl(n,i),n=i.pendingProps,h=c._init,c=h(c._payload),i.type=c,h=i.tag=a0(c),n=mi(c,n),h){case 0:i=yu(null,i,c,n,o);break e;case 1:i=zp(null,i,c,n,o);break e;case 11:i=Ip(null,i,c,n,o);break e;case 14:i=Up(null,i,c,mi(c.type,n),o);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:mi(c,h),yu(n,i,c,h,o);case 1:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:mi(c,h),zp(n,i,c,h,o);case 3:e:{if(Bp(i),n===null)throw Error(t(387));c=i.pendingProps,v=i.memoizedState,h=v.element,tp(n,i),$a(i,c,null,o);var b=i.memoizedState;if(c=b.element,v.isDehydrated)if(v={element:c,isDehydrated:!1,cache:b.cache,pendingSuspenseBoundaries:b.pendingSuspenseBoundaries,transitions:b.transitions},i.updateQueue.baseState=v,i.memoizedState=v,i.flags&256){h=Us(Error(t(423)),i),i=jp(n,i,c,o,h);break e}else if(c!==h){h=Us(Error(t(424)),i),i=jp(n,i,c,o,h);break e}else for(Xn=pr(i.stateNode.containerInfo.firstChild),Wn=i,Ht=!0,pi=null,o=Jf(i,null,c,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(Ps(),c===h){i=Wi(n,i,o);break e}bn(n,i,c,o)}i=i.child}return i;case 5:return rp(i),n===null&&Kc(i),c=i.type,h=i.pendingProps,v=n!==null?n.memoizedProps:null,b=h.children,jc(c,h)?b=null:v!==null&&jc(c,v)&&(i.flags|=32),kp(n,i),bn(n,i,b,o),i.child;case 6:return n===null&&Kc(i),null;case 13:return Hp(n,i,o);case 4:return ru(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Ns(i,null,c,o):bn(n,i,c,o),i.child;case 11:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:mi(c,h),Ip(n,i,c,h,o);case 7:return bn(n,i,i.pendingProps,o),i.child;case 8:return bn(n,i,i.pendingProps.children,o),i.child;case 12:return bn(n,i,i.pendingProps.children,o),i.child;case 10:e:{if(c=i.type._context,h=i.pendingProps,v=i.memoizedProps,b=h.value,Ot(Ga,c._currentValue),c._currentValue=b,v!==null)if(fi(v.value,b)){if(v.children===h.children&&!Fn.current){i=Wi(n,i,o);break e}}else for(v=i.child,v!==null&&(v.return=i);v!==null;){var z=v.dependencies;if(z!==null){b=v.child;for(var j=z.firstContext;j!==null;){if(j.context===c){if(v.tag===1){j=Gi(-1,o&-o),j.tag=2;var se=v.updateQueue;if(se!==null){se=se.shared;var Ee=se.pending;Ee===null?j.next=j:(j.next=Ee.next,Ee.next=j),se.pending=j}}v.lanes|=o,j=v.alternate,j!==null&&(j.lanes|=o),tu(v.return,o,i),z.lanes|=o;break}j=j.next}}else if(v.tag===10)b=v.type===i.type?null:v.child;else if(v.tag===18){if(b=v.return,b===null)throw Error(t(341));b.lanes|=o,z=b.alternate,z!==null&&(z.lanes|=o),tu(b,o,i),b=v.sibling}else b=v.child;if(b!==null)b.return=v;else for(b=v;b!==null;){if(b===i){b=null;break}if(v=b.sibling,v!==null){v.return=b.return,b=v;break}b=b.return}v=b}bn(n,i,h.children,o),i=i.child}return i;case 9:return h=i.type,c=i.pendingProps.children,Ds(i,o),h=ii(h),c=c(h),i.flags|=1,bn(n,i,c,o),i.child;case 14:return c=i.type,h=mi(c,i.pendingProps),h=mi(c.type,h),Up(n,i,c,h,o);case 15:return Fp(n,i,i.type,i.pendingProps,o);case 17:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:mi(c,h),nl(n,i),i.tag=1,On(c)?(n=!0,ka(i)):n=!1,Ds(i,o),bp(i,c,h),_u(i,c,h,o),Su(null,i,c,!0,n,o);case 19:return Gp(n,i,o);case 22:return Op(n,i,o)}throw Error(t(156,i.tag))};function pm(n,i){return oe(n,i)}function o0(n,i,o,c){this.tag=n,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function oi(n,i,o,c){return new o0(n,i,o,c)}function ju(n){return n=n.prototype,!(!n||!n.isReactComponent)}function a0(n){if(typeof n=="function")return ju(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Y)return 11;if(n===he)return 14}return 2}function Tr(n,i){var o=n.alternate;return o===null?(o=oi(n.tag,i,n.key,n.mode),o.elementType=n.elementType,o.type=n.type,o.stateNode=n.stateNode,o.alternate=n,n.alternate=o):(o.pendingProps=i,o.type=n.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=n.flags&14680064,o.childLanes=n.childLanes,o.lanes=n.lanes,o.child=n.child,o.memoizedProps=n.memoizedProps,o.memoizedState=n.memoizedState,o.updateQueue=n.updateQueue,i=n.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=n.sibling,o.index=n.index,o.ref=n.ref,o}function fl(n,i,o,c,h,v){var b=2;if(c=n,typeof n=="function")ju(n)&&(b=1);else if(typeof n=="string")b=5;else e:switch(n){case I:return Jr(o.children,h,v,i);case k:b=8,h|=8;break;case P:return n=oi(12,o,i,h|2),n.elementType=P,n.lanes=v,n;case Q:return n=oi(13,o,i,h),n.elementType=Q,n.lanes=v,n;case ie:return n=oi(19,o,i,h),n.elementType=ie,n.lanes=v,n;case fe:return pl(o,h,v,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case T:b=10;break e;case B:b=9;break e;case Y:b=11;break e;case he:b=14;break e;case le:b=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=oi(b,o,i,h),i.elementType=n,i.type=c,i.lanes=v,i}function Jr(n,i,o,c){return n=oi(7,n,c,i),n.lanes=o,n}function pl(n,i,o,c){return n=oi(22,n,c,i),n.elementType=fe,n.lanes=o,n.stateNode={isHidden:!1},n}function Hu(n,i,o){return n=oi(6,n,null,i),n.lanes=o,n}function Vu(n,i,o){return i=oi(4,n.children!==null?n.children:[],n.key,i),i.lanes=o,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function l0(n,i,o,c,h){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ei(0),this.expirationTimes=ei(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ei(0),this.identifierPrefix=c,this.onRecoverableError=h,this.mutableSourceEagerHydrationData=null}function Gu(n,i,o,c,h,v,b,z,j){return n=new l0(n,i,o,z,j),i===1?(i=1,v===!0&&(i|=8)):i=0,v=oi(3,null,null,i),n.current=v,v.stateNode=n,v.memoizedState={element:c,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},iu(v),n}function c0(n,i,o){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:L,key:c==null?null:""+c,children:n,containerInfo:i,implementation:o}}function mm(n){if(!n)return gr;n=n._reactInternals;e:{if(bi(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(On(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var o=n.type;if(On(o))return Vf(n,o,i)}return i}function gm(n,i,o,c,h,v,b,z,j){return n=Gu(o,c,!0,n,h,v,b,z,j),n.context=mm(null),o=n.current,c=Rn(),h=Er(o),v=Gi(c,h),v.callback=i??null,xr(o,v,h),n.current.lanes=h,Un(n,h,c),Bn(n,c),n}function ml(n,i,o,c){var h=i.current,v=Rn(),b=Er(h);return o=mm(o),i.context===null?i.context=o:i.pendingContext=o,i=Gi(v,b),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=xr(h,i,b),n!==null&&(vi(n,h,b,v),Xa(n,h,b)),b}function gl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function _m(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var o=n.retryLane;n.retryLane=o!==0&&o<i?o:i}}function Wu(n,i){_m(n,i),(n=n.alternate)&&_m(n,i)}function u0(){return null}var vm=typeof reportError=="function"?reportError:function(n){console.error(n)};function Xu(n){this._internalRoot=n}_l.prototype.render=Xu.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));ml(n,i,null,null)},_l.prototype.unmount=Xu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Kr(function(){ml(null,n,null,null)}),i[zi]=null}};function _l(n){this._internalRoot=n}_l.prototype.unstable_scheduleHydration=function(n){if(n){var i=ef();n={blockedOn:null,target:n,priority:i};for(var o=0;o<dr.length&&i!==0&&i<dr[o].priority;o++);dr.splice(o,0,n),o===0&&rf(n)}};function $u(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function vl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function xm(){}function d0(n,i,o,c,h){if(h){if(typeof c=="function"){var v=c;c=function(){var se=gl(b);v.call(se)}}var b=gm(i,c,n,0,null,!1,!1,"",xm);return n._reactRootContainer=b,n[zi]=b.current,Po(n.nodeType===8?n.parentNode:n),Kr(),b}for(;h=n.lastChild;)n.removeChild(h);if(typeof c=="function"){var z=c;c=function(){var se=gl(j);z.call(se)}}var j=Gu(n,0,!1,null,null,!1,!1,"",xm);return n._reactRootContainer=j,n[zi]=j.current,Po(n.nodeType===8?n.parentNode:n),Kr(function(){ml(i,j,o,c)}),j}function xl(n,i,o,c,h){var v=o._reactRootContainer;if(v){var b=v;if(typeof h=="function"){var z=h;h=function(){var j=gl(b);z.call(j)}}ml(i,b,n,h)}else b=d0(o,i,n,h,c);return gl(b)}Qh=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var o=Jt(i.pendingLanes);o!==0&&(_c(i,o|1),Bn(i,Ae()),(Mt&6)===0&&(ks=Ae()+500,_r()))}break;case 13:Kr(function(){var c=Vi(n,1);if(c!==null){var h=Rn();vi(c,n,1,h)}}),Wu(n,1)}},vc=function(n){if(n.tag===13){var i=Vi(n,134217728);if(i!==null){var o=Rn();vi(i,n,134217728,o)}Wu(n,134217728)}},Jh=function(n){if(n.tag===13){var i=Er(n),o=Vi(n,i);if(o!==null){var c=Rn();vi(o,n,i,c)}Wu(n,i)}},ef=function(){return Pt},tf=function(n,i){var o=Pt;try{return Pt=n,i()}finally{Pt=o}},Ne=function(n,i,o){switch(i){case"input":if(Qe(n,o),i=o.name,o.type==="radio"&&i!=null){for(o=n;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<o.length;i++){var c=o[i];if(c!==n&&c.form===n.form){var h=Fa(c);if(!h)throw Error(t(90));pt(c),Qe(c,h)}}}break;case"textarea":xe(n,o);break;case"select":i=o.value,i!=null&&O(n,!!o.multiple,i,!1)}},zt=ku,Qt=Kr;var h0={usingClientEntryPoint:!1,Events:[Do,Ts,Fa,Ie,ct,ku]},$o={findFiberByHostInstance:Hr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},f0={bundleType:$o.bundleType,version:$o.version,rendererPackageName:$o.rendererPackageName,rendererConfig:$o.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:A.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=D(n),n===null?null:n.stateNode},findFiberByHostInstance:$o.findFiberByHostInstance||u0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var yl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!yl.isDisabled&&yl.supportsFiber)try{At=yl.inject(f0),_t=yl}catch{}}return jn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=h0,jn.createPortal=function(n,i){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!$u(i))throw Error(t(200));return c0(n,i,null,o)},jn.createRoot=function(n,i){if(!$u(n))throw Error(t(299));var o=!1,c="",h=vm;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(h=i.onRecoverableError)),i=Gu(n,1,!1,null,null,o,!1,c,h),n[zi]=i.current,Po(n.nodeType===8?n.parentNode:n),new Xu(i)},jn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=D(i),n=n===null?null:n.stateNode,n},jn.flushSync=function(n){return Kr(n)},jn.hydrate=function(n,i,o){if(!vl(i))throw Error(t(200));return xl(null,n,i,!0,o)},jn.hydrateRoot=function(n,i,o){if(!$u(n))throw Error(t(405));var c=o!=null&&o.hydratedSources||null,h=!1,v="",b=vm;if(o!=null&&(o.unstable_strictMode===!0&&(h=!0),o.identifierPrefix!==void 0&&(v=o.identifierPrefix),o.onRecoverableError!==void 0&&(b=o.onRecoverableError)),i=gm(i,null,n,1,o??null,h,!1,v,b),n[zi]=i.current,Po(n),c)for(n=0;n<c.length;n++)o=c[n],h=o._getVersion,h=h(o._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[o,h]:i.mutableSourceEagerHydrationData.push(o,h);return new _l(i)},jn.render=function(n,i,o){if(!vl(i))throw Error(t(200));return xl(null,n,i,!1,o)},jn.unmountComponentAtNode=function(n){if(!vl(n))throw Error(t(40));return n._reactRootContainer?(Kr(function(){xl(null,null,n,!1,function(){n._reactRootContainer=null,n[zi]=null})}),!0):!1},jn.unstable_batchedUpdates=ku,jn.unstable_renderSubtreeIntoContainer=function(n,i,o,c){if(!vl(o))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return xl(n,i,o,!1,c)},jn.version="18.3.1-next-f1338f8080-20240426",jn}var bm;function w0(){if(bm)return Zu.exports;bm=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Zu.exports=E0(),Zu.exports}var Rm;function T0(){if(Rm)return Sl;Rm=1;var s=w0();return Sl.createRoot=s.createRoot,Sl.hydrateRoot=s.hydrateRoot,Sl}var A0=T0();const b0=Qg(A0);class Hd extends Error{constructor(t,r,a){super(a);Yu(this,"status");Yu(this,"code");this.status=t,this.code=r}}async function nn(s,e){const t=await fetch(s,{...e,headers:{"Content-Type":"application/json",...(e==null?void 0:e.headers)||{}}});if(!t.ok){let r="http_error",a=`${t.status} ${t.statusText}`;try{const l=await t.json(),u=l==null?void 0:l.detail;typeof u=="string"?a=u:u&&typeof u=="object"?(r=u.code||r,a=u.message||a):l!=null&&l.message&&(a=l.message)}catch{}throw new Hd(t.status,r,a)}return await t.json()}const Yt={getState:()=>nn("/api/robots/panda_1/state"),getScenes:()=>nn("/api/scenes"),getRobotVisual:()=>nn("/api/robots/panda_1/visual"),getSystem:()=>nn("/api/system"),getTask:s=>nn(`/api/tasks/${s}`),listTasks:()=>nn("/api/tasks"),submitTask:s=>nn("/api/tasks",{method:"POST",body:JSON.stringify(s)}),cancelTask:s=>nn(`/api/tasks/${s}/cancel`,{method:"POST"}),clearStop:()=>nn("/api/simulation/clear-stop",{method:"POST"}),simStart:()=>nn("/api/simulation/start",{method:"POST"}),simPause:()=>nn("/api/simulation/pause",{method:"POST"}),simReset:s=>nn("/api/simulation/reset",{method:"POST",body:JSON.stringify({seed:s})}),stopRobot:s=>nn("/api/robots/panda_1/stop",{method:"POST",body:JSON.stringify({reason:s||"api_emergency_stop"})}),planPreview:s=>nn("/api/planning/preview",{method:"POST",body:JSON.stringify(s)}),parseInstruction:s=>nn("/api/agent/parse",{method:"POST",body:JSON.stringify({instruction:s})}),getRecordings:()=>nn("/api/recordings"),recordingDetail:s=>nn(`/api/recordings/${s}`),recordingReplay:(s,e=300)=>nn(`/api/recordings/${s}/replay?max_samples=${e}`),getRunsTrace:s=>nn(`/api/runs/${s}/trace`),cameraUrl:(s,e,t)=>`/api/cameras/${s}/frame?kind=${e}&t=${t}`};function R0(s){let e=!1,t=null,r;const a=()=>{if(e)return;const l=window.location.protocol==="https:"?"wss":"ws";t=new WebSocket(`${l}://${window.location.host}/ws/events`),t.onopen=()=>s.onConnection(!0),t.onmessage=u=>{try{const d=JSON.parse(u.data);d.type==="state"?s.onState(d.data):d.type==="event"&&s.onEvent(d.data)}catch{}},t.onclose=()=>{s.onConnection(!1),e||(r=window.setTimeout(a,1500))},t.onerror=()=>{try{t==null||t.close()}catch{}}};return a(),()=>{e=!0,r&&window.clearTimeout(r);try{t==null||t.close()}catch{}}}function qt(s,e=3){return s==null||Number.isNaN(s)?"—":Number(s).toFixed(e)}function ec(s){return s==null||Number.isNaN(s)?"—":s<1?`${(s*1e3).toFixed(1)} ms`:`${s.toFixed(2)} s`}function Jg(s){return s?new Date(s*1e3).toLocaleTimeString("zh-CN",{hour12:!1}):"—"}function C0(s){switch((s||"").toLowerCase()){case"succeeded":case"success":case"ok":case"running":return"good";case"failed":case"error":case"stopped":case"estopped":return"bad";case"paused":case"cancelled":case"missing":return"warn";default:return"muted"}}function Wt({text:s,tone:e}){return y.jsx("span",{className:`badge ${e||C0(s)}`,children:s})}function Nt({title:s,subtitle:e,actions:t,children:r,className:a}){return y.jsxs("section",{className:`card ${a||""}`,children:[(s||t)&&y.jsxs("header",{className:"card-head",children:[y.jsxs("div",{children:[s&&y.jsx("h3",{children:s}),e&&y.jsx("p",{className:"card-sub",children:e})]}),t&&y.jsx("div",{className:"card-actions",children:t})]}),y.jsx("div",{className:"card-body",children:r})]})}function wn({label:s,value:e,mono:t=!0}){return y.jsxs("div",{className:"kv",children:[y.jsx("span",{className:"kv-label",children:s}),y.jsx("span",{className:`kv-value ${t?"mono":""}`,children:e})]})}function e_(s){const e=s.data||{},t=[];return e.success!==void 0&&t.push(`success=${e.success}`),e.failure_reason&&t.push(`reason=${String(e.failure_reason)}`),e.skill&&t.push(`skill=${String(e.skill)}`),e.status&&t.push(`status=${String(e.status)}`),e.time!==void 0&&t.push(`plan=${ec(Number(e.time))}`),e.waypoints!==void 0&&t.push(`waypoints=${String(e.waypoints)}`),e.message&&t.push(String(e.message).slice(0,80)),t.join(" · ")}function t_(s){var e,t,r;return s.kind==="safety"?"bad":s.kind==="task"?s.name==="finished"||s.name==="step_finished"?(e=s.data)!=null&&e.success?"good":((t=s.data)==null?void 0:t.failure_reason)==="cancelled"?"warn":"bad":"info":s.kind==="skill"?(r=s.data)!=null&&r.success?"good":"bad":"muted"}const Cm=["找到桌面上的红色方块，绕开障碍物，将其抓取并放置到右侧容器中。","把蓝色方块放到左边容器","pick the red cube and put it in the right bin","检测红色方块","回到初始位置","帮我把天花板刷成蓝色"];function P0({currentTask:s,notify:e,runTask:t,busy:r}){const[a,l]=Ce.useState(Cm[0]),[u,d]=Ce.useState(null),[f,m]=Ce.useState(!1),[_,x]=Ce.useState(null),p=r||!!s&&["queued","running"].includes(s.status),S=async()=>{if(a.trim()){m(!0),d(null);try{await t({instruction:a})||d("指令被拒绝或提交失败（详见通知）")}finally{m(!1)}}},E=async()=>{d(null),x(null);try{const w=await Yt.parseInstruction(a);x(w),e(`解析成功：${w.task_type} (${w.parse_source})`,"success")}catch(w){d(w instanceof Error?w.message:String(w))}};return y.jsx("div",{className:"page-grid",children:y.jsxs("div",{className:"two-col",children:[y.jsxs(Nt,{title:"Natural Language Agent",subtitle:"Rule parser + optional LLM provider (whitelisted tasks only)",children:[y.jsx("textarea",{className:"agent-input",rows:4,value:a,onChange:w=>l(w.target.value)}),y.jsx("div",{className:"chip-row",children:Cm.map((w,M)=>y.jsx("button",{className:"chip-btn",onClick:()=>l(w),children:w.length>22?`${w.slice(0,20)}…`:w},M))}),y.jsxs("div",{className:"btn-row",children:[y.jsx("button",{className:"btn primary",onClick:S,disabled:f||p,children:f?"Submitting…":"Parse & Run"}),y.jsx("button",{className:"btn",onClick:E,disabled:f||p,children:"Parse only (no motion)"})]}),u&&y.jsx("div",{className:"error-text",children:u}),_&&y.jsxs("div",{className:"parse-preview box",children:[y.jsxs("div",{className:"kv-row",children:[y.jsx(Wt,{text:`parse: ${_.parse_source}`,tone:"info"}),y.jsx(Wt,{text:_.task_type,tone:"good"})]}),y.jsxs("div",{className:"mono tiny",children:["parameters = ",JSON.stringify(_.parameters)]}),y.jsx("div",{className:"hint",children:"仅解析，未驱动机器人。点击 Parse & Run 执行。"})]}),y.jsxs("div",{className:"hint",children:["支持中英文指令。LLM 输出仅允许任务白名单 ",y.jsx("span",{className:"mono",children:"pick_and_place / pick / detect / home / stop"})," 与字段"," ",y.jsx("span",{className:"mono",children:"object / destination / color"}),"；无法提供 API Key 时自动回退本地规则解析器，非法指令返回"," ",y.jsx("span",{className:"mono",children:"invalid_task"})," 且不产生任何运动。"]}),y.jsxs("div",{className:"hint dim",children:["API 文档：",y.jsx("a",{href:"/docs",target:"_blank",rel:"noreferrer",children:"/docs"})]})]}),y.jsx(Nt,{title:"Parse & Execution Result",subtitle:s?`${s.id}`:"no task yet",actions:s?y.jsx(Wt,{text:s.status}):void 0,children:s?y.jsxs(y.Fragment,{children:[y.jsxs("div",{className:"kv-row",children:[y.jsx(Wt,{text:s.status}),y.jsx(Wt,{text:`parse: ${s.parse_source||"—"}`,tone:"info"}),s.sim_duration!=null&&y.jsx(Wt,{text:`sim ${qt(s.sim_duration,2)} s`,tone:"muted"}),s.failure_reason&&y.jsx(Wt,{text:s.failure_reason,tone:"bad"})]}),s.instruction&&y.jsxs("div",{className:"instruction box",children:["“",s.instruction,"”"]}),y.jsxs("div",{className:"parse-grid",children:[y.jsxs("div",{children:[y.jsx("span",{className:"dim",children:"task_type"}),y.jsx("b",{className:"mono",children:s.task_type||"—"})]}),y.jsxs("div",{children:[y.jsx("span",{className:"dim",children:"parameters"}),y.jsx("b",{className:"mono",children:JSON.stringify(s.parameters)})]})]}),s.message&&y.jsx("div",{className:"hint",children:s.message}),y.jsx("div",{className:"step-list",children:(s.steps??[]).map((w,M)=>y.jsxs("div",{className:`step-row ${w.success?"ok":"fail"}`,children:[y.jsx("span",{className:"step-idx",children:String(M+1).padStart(2,"0")}),y.jsx("span",{className:"step-skill",children:w.skill}),y.jsx("span",{className:"step-ok",children:w.success?"OK":"FAIL"}),y.jsxs("span",{className:"step-time mono",children:[qt(w.sim_duration,2),"s"]}),y.jsx("span",{className:"step-msg",children:w.message})]},M))})]}):y.jsx("div",{className:"empty",children:"输入自然语言指令并点击 Parse & Run。"})})]})})}function N0({state:s,events:e,system:t,runTask:r,stopRobot:a,simAction:l,busy:u}){var p,S,E,w,M;const d=s==null?void 0:s.simulation,f=s==null?void 0:s.robot,m=(s==null?void 0:s.tasks)??[],_=((p=s==null?void 0:s.world)==null?void 0:p.objects)??[],x=[...e].slice(-14).reverse();return y.jsxs("div",{className:"page-grid",children:[y.jsxs("div",{className:"kpi-grid",children:[y.jsxs("div",{className:"kpi",children:[y.jsx("span",{className:"kpi-label",children:"SIM TIME"}),y.jsxs("span",{className:"kpi-value mono",children:[qt(d==null?void 0:d.sim_time,2),y.jsx("small",{children:"s"})]}),y.jsxs("span",{className:"kpi-foot",children:[d!=null&&d.realtime?"realtime pacing":"fast-forward"," · ",(d==null?void 0:d.physics_hz)??500," Hz physics / ",(d==null?void 0:d.control_hz)??100," Hz control"]})]}),y.jsxs("div",{className:"kpi",children:[y.jsx("span",{className:"kpi-label",children:"ROBOT MODE"}),y.jsx("span",{className:"kpi-value",children:((E=(S=s==null?void 0:s.world)==null?void 0:S.robot)==null?void 0:E.status)??"idle"}),y.jsxs("span",{className:"kpi-foot",children:[(M=(w=s==null?void 0:s.world)==null?void 0:w.robot)!=null&&M.holding_object?`holding ${s.world.robot.holding_object}`:"gripper empty"," · opening ",qt(f==null?void 0:f.gripper.opening,4)," m"]})]}),y.jsxs("div",{className:"kpi",children:[y.jsx("span",{className:"kpi-label",children:"END EFFECTOR"}),y.jsx("span",{className:"kpi-value mono small",children:f!=null&&f.ee?f.ee.position.map(g=>g.toFixed(3)).join("  "):"—"}),y.jsx("span",{className:"kpi-foot",children:"pinch centre · robot_base frame (m)"})]}),y.jsxs("div",{className:"kpi",children:[y.jsx("span",{className:"kpi-label",children:"WORLD MODEL"}),y.jsxs("span",{className:"kpi-value",children:[_.length,y.jsx("small",{children:" objects"})]}),y.jsx("span",{className:"kpi-foot",children:_.length?_.map(g=>`${g.id}:${g.status}`).join(" · "):"empty — run detection to populate"})]})]}),y.jsxs("div",{className:"two-col",children:[y.jsxs(Nt,{title:"Quick Actions",subtitle:"Vision mode · no LLM key required",children:[y.jsxs("div",{className:"btn-row",children:[y.jsx("button",{className:"btn primary",onClick:()=>r({instruction:"找到桌面上的红色方块，绕开障碍物，将其抓取并放置到右侧容器中。"}),disabled:u,children:"Run demo task (中文指令)"}),y.jsx("button",{className:"btn",onClick:()=>r({task_type:"detect",parameters:{object:"red_cube"}}),disabled:u,children:"Detect red cube"}),y.jsx("button",{className:"btn",onClick:()=>r({task_type:"detect",parameters:{object:"blue_cube"}}),disabled:u,children:"Detect blue cube"}),y.jsx("button",{className:"btn",onClick:()=>r({task_type:"home"}),disabled:u,children:"Home"}),y.jsx("button",{className:"btn ghost",onClick:()=>l("reset",null),children:"Reset scene"}),y.jsx("button",{className:"btn danger",onClick:()=>a(),children:"E-STOP"})]}),y.jsxs("div",{className:"hint",children:["当前感知模式 ",y.jsx("b",{children:(t==null?void 0:t.perception_mode)??(d==null?void 0:d.perception_mode)??"vision"}),"；LLM Provider 可选，默认使用本地规则解析器。 抓取放置成功后工作台不会自动复位场景，可点击 Reset scene 重新开始。"]})]}),y.jsxs(Nt,{title:"System",subtitle:t?`${t.name} v${t.version}`:"connecting…",children:[y.jsxs("div",{className:"chip-grid",children:[y.jsxs("div",{className:"chip",children:[y.jsx("span",{children:"Skills"}),y.jsx("b",{children:(t==null?void 0:t.skills.length)??0})]}),y.jsxs("div",{className:"chip",children:[y.jsx("span",{children:"Tasks"}),y.jsx("b",{children:(t==null?void 0:t.task_types.length)??0})]}),y.jsxs("div",{className:"chip",children:[y.jsx("span",{children:"Scene"}),y.jsx("b",{children:(d==null?void 0:d.scene)??"tabletop"})]}),y.jsxs("div",{className:"chip",children:[y.jsx("span",{children:"Recording"}),y.jsx("b",{children:t!=null&&t.record?"on":"off"})]}),y.jsxs("div",{className:"chip",children:[y.jsx("span",{children:"Perception"}),y.jsx("b",{children:(d==null?void 0:d.perception_mode)??"vision"})]}),y.jsxs("div",{className:"chip",children:[y.jsx("span",{children:"Layout seed"}),y.jsx("b",{children:(d==null?void 0:d.seed)===null||(d==null?void 0:d.seed)===void 0?"fixed":d.seed})]})]}),y.jsx("div",{className:"mono tiny dim wrap",children:(t==null?void 0:t.skills.join(" · "))??""})]})]}),y.jsxs("div",{className:"two-col",children:[y.jsx(Nt,{title:"Recent Tasks",subtitle:"Last 8 tasks from the runtime",children:m.length===0?y.jsx("div",{className:"empty",children:"No tasks yet. Run a task from Task Studio, Agent or Quick Actions."}):y.jsx("div",{className:"table-wrap",children:y.jsxs("table",{className:"table",children:[y.jsx("thead",{children:y.jsxs("tr",{children:[y.jsx("th",{children:"Task"}),y.jsx("th",{children:"Type"}),y.jsx("th",{children:"Status"}),y.jsx("th",{children:"Sim"}),y.jsx("th",{children:"Steps"}),y.jsx("th",{children:"Reason"})]})}),y.jsx("tbody",{children:m.map(g=>y.jsxs("tr",{children:[y.jsx("td",{className:"mono tiny",children:g.id}),y.jsx("td",{children:g.task_type}),y.jsx("td",{children:y.jsx(Wt,{text:g.status})}),y.jsx("td",{className:"mono",children:g.sim_duration!=null?`${qt(g.sim_duration,2)} s`:"—"}),y.jsx("td",{className:"mono",children:g.steps_count??"—"}),y.jsx("td",{className:"tiny",children:g.failure_reason||"—"})]},g.id))})]})})}),y.jsx(Nt,{title:"Live Event Stream",subtitle:"WebSocket /ws/events",children:x.length===0?y.jsx("div",{className:"empty",children:"等待事件——提交任务后会实时显示。"}):y.jsx("div",{className:"event-list",children:x.map((g,C)=>y.jsxs("div",{className:"event-row",children:[y.jsxs("span",{className:"event-t",children:[qt(g.timestamp,2),"s"]}),y.jsxs("span",{className:`badge ${t_(g)}`,children:[g.kind,".",g.name]}),y.jsx("span",{className:"event-desc",children:e_(g)}),y.jsx("span",{className:"event-wall",children:Jg(g.wall_time)})]},`${g.event_id??C}-${g.wall_time}`))})})]})]})}function L0({state:s,events:e,runTask:t,notify:r,busy:a}){var R,A;const[l,u]=Ce.useState("rgbd"),[d,f]=Ce.useState("rgb"),[m,_]=Ce.useState(Date.now()),[x,p]=Ce.useState("—"),S=((R=s==null?void 0:s.world)==null?void 0:R.objects)??[],E=e.filter(F=>F.kind==="perception").slice(-8).reverse(),w=e.filter(F=>F.kind==="perception"&&F.name==="detect").slice(-1)[0],M=((A=w==null?void 0:w.data)==null?void 0:A.objects)??[],g=l==="rgbd"&&d==="rgb"?M.filter(F=>Array.isArray(F.bbox)&&F.bbox.length===4):[];Ce.useEffect(()=>{const F=window.setInterval(()=>_(Date.now()),350);return()=>window.clearInterval(F)},[]),Ce.useEffect(()=>{let F=!1;return(async()=>{try{const I=await fetch(Yt.cameraUrl(l,d,Date.now()));!F&&I.ok&&p(I.headers.get("X-Sim-Time")||"—")}catch{}})(),()=>{F=!0}},[l,d,m]);const C=async F=>{await t({task_type:"detect",parameters:{object:F}})&&r(`视觉检测 ${F} 完成`)};return y.jsx("div",{className:"page-grid",children:y.jsxs("div",{className:"two-col wide-left",children:[y.jsxs(Nt,{title:"Camera Sensor",subtitle:`${l} · ${d==="rgb"?"RGB 640×480":"Depth (z-depth, 0.25–2.2 m colormap)"}`,actions:y.jsxs(y.Fragment,{children:[y.jsxs("div",{className:"seg",children:[y.jsx("button",{className:l==="rgbd"?"active":"",onClick:()=>u("rgbd"),children:"RGB-D"}),y.jsx("button",{className:l==="overview"?"active":"",onClick:()=>u("overview"),children:"Overview"})]}),y.jsxs("div",{className:"seg",children:[y.jsx("button",{className:d==="rgb"?"active":"",onClick:()=>f("rgb"),children:"RGB"}),y.jsx("button",{className:d==="depth"?"active":"",onClick:()=>f("depth"),children:"Depth"})]})]}),children:[y.jsxs("div",{className:"camera-frame",children:[y.jsx("img",{src:Yt.cameraUrl(l,d,m),alt:`${l} ${d}`,draggable:!1}),g.length>0&&y.jsx("div",{className:"camera-overlay",children:g.map((F,L)=>{const[I,k,P,T]=F.bbox,B=F.color==="red"?"#f87171":F.color==="blue"?"#60a5fa":"#34d399";return y.jsx("div",{className:"bbox",style:{left:`${I/640*100}%`,top:`${k/480*100}%`,width:`${P/640*100}%`,height:`${T/480*100}%`,borderColor:B},children:y.jsxs("span",{style:{background:B},children:[F.object_id??F.color," ",F.confidence!==void 0?`${Math.round(F.confidence*100)}%`:""]})},`${F.object_id}-${L}`)})}),y.jsxs("div",{className:"camera-meta mono",children:["sim_t = ",x," · live · ",g.length?`${g.length} detection(s)`:"no overlay"]})]}),y.jsx("div",{className:"hint",children:"RGB-D 相机光心位于 (1.02, 0.00, 1.02) 俯视工作区；正式模式全部感知来自该相机（无仿真真值）。"})]}),y.jsxs("div",{className:"stack",children:[y.jsxs(Nt,{title:"Detections",subtitle:"World model beliefs (vision)",children:[y.jsxs("div",{className:"btn-row",children:[y.jsx("button",{className:"btn",onClick:()=>C("red_cube"),disabled:a,children:"Detect red cube"}),y.jsx("button",{className:"btn",onClick:()=>C("blue_cube"),disabled:a,children:"Detect blue cube"})]}),S.length===0?y.jsx("div",{className:"empty",children:"尚未检测到物体。"}):y.jsx("div",{className:"object-list",children:S.map(F=>y.jsxs("div",{className:"object-row",children:[y.jsxs("div",{className:"obj-head",children:[y.jsx("span",{className:`swatch ${F.color||""}`}),y.jsx("b",{children:F.id}),y.jsx(Wt,{text:F.status}),y.jsx(Wt,{text:F.source,tone:"info"})]}),y.jsxs("div",{className:"mono tiny",children:["center = [",F.position.map(L=>L.toFixed(4)).join(", "),"]"]}),y.jsxs("div",{className:"mono tiny dim",children:["confidence ",F.confidence.toFixed(3)," · category ",F.category]})]},F.id))})]}),y.jsx(Nt,{title:"Perception Events",children:E.length===0?y.jsx("div",{className:"empty",children:"暂无感知事件。"}):y.jsx("div",{className:"event-list",children:E.map((F,L)=>{var I,k,P;return y.jsxs("div",{className:"event-row",children:[y.jsxs("span",{className:"event-t",children:[F.timestamp.toFixed(2),"s"]}),y.jsx("span",{className:"badge info",children:String(((I=F.data)==null?void 0:I.mode)??"vision")}),y.jsx("span",{className:"event-desc",children:JSON.stringify(((k=F.data)==null?void 0:k.objects)??((P=F.data)==null?void 0:P.detections)??"").slice(0,130)})]},L)})})})]})]})})}const ed=["#5b8def","#22d3ee","#34d399","#f59e0b","#f472b6","#a78bfa","#f87171"];function D0({path:s}){if(s.length<2)return null;const e=560,t=190,r=12,a=s[0].length,l=[];for(let u=0;u<a;u++){const d=s.map(p=>p[u]),f=Math.min(...d),m=Math.max(...d),_=Math.max(1e-6,m-f),x=d.map((p,S)=>{const E=r+S/(d.length-1)*(e-2*r),w=r+(1-(p-f)/_)*(t-2*r);return`${E.toFixed(1)},${w.toFixed(1)}`}).join(" ");l.push(y.jsx("polyline",{points:x,fill:"none",stroke:ed[u%ed.length],strokeWidth:2},u))}return y.jsxs("div",{className:"chart-wrap",children:[y.jsxs("svg",{viewBox:`0 0 ${e} ${t}`,className:"chart-svg",preserveAspectRatio:"none",children:[y.jsx("rect",{x:0,y:0,width:e,height:t,fill:"#0c141d",rx:8}),l]}),y.jsx("div",{className:"chart-legend",children:ed.map((u,d)=>y.jsxs("span",{children:[y.jsx("i",{style:{background:u}}),"J",d+1]},d))})]})}function I0({notify:s,busy:e}){const[t,r]=Ce.useState("0.50"),[a,l]=Ce.useState("0.08"),[u,d]=Ce.useState("0.60"),[f,m]=Ce.useState(!0),[_,x]=Ce.useState(!1),[p,S]=Ce.useState(null),[E,w]=Ce.useState(null),M=async()=>{x(!0),w(null);try{const g=await Yt.planPreview({x:Number(t),y:Number(a),z:Number(u),top_down:f,opening:.04});S(g),s(g.success?`规划成功：${g.waypoints} 个路点，${ec(g.planning_time)}`:`规划失败：${g.message}`,g.success?"success":"error")}catch(g){const C=g instanceof Error?g.message:String(g);w(C),s(C,"error")}finally{x(!1)}};return y.jsxs("div",{className:"page-grid",children:[y.jsxs("div",{className:"two-col",children:[y.jsxs(Nt,{title:"Motion Planning Preview",subtitle:"IK (multi-start DLS) + RRT-Connect + shortcut smoothing + collision checks",children:[y.jsxs("div",{className:"form-grid",children:[y.jsxs("label",{children:["x (m)",y.jsx("input",{value:t,onChange:g=>r(g.target.value)})]}),y.jsxs("label",{children:["y (m)",y.jsx("input",{value:a,onChange:g=>l(g.target.value)})]}),y.jsxs("label",{children:["z (m)",y.jsx("input",{value:u,onChange:g=>d(g.target.value)})]}),y.jsxs("label",{className:"check",children:[y.jsx("input",{type:"checkbox",checked:f,onChange:g=>m(g.target.checked)})," top-down orientation"]})]}),y.jsxs("div",{className:"btn-row",children:[y.jsx("button",{className:"btn primary",onClick:M,disabled:_||e,children:_?"Planning…":"Preview plan"}),y.jsx("button",{className:"btn ghost",onClick:()=>{r("0.50"),l("0.08"),d("0.60"),S(null),w(null)},children:"Reset"}),y.jsx("button",{className:"btn ghost",onClick:()=>{r("0.60"),l("-0.30"),d("0.56"),S(null)},children:"Place pose above bin"})]}),e&&y.jsx("div",{className:"hint warn",children:"当前有任务运行中，规划预览仅在机器人空闲时可用。"}),E&&y.jsx("div",{className:"error-text",children:E}),y.jsx("div",{className:"hint",children:"预览只计算路径，不驱动电机。触发成功的任务后，规划事件会实时出现在全局事件流中；执行阶段由 100 Hz 关节控制环跟踪。"})]}),y.jsx("div",{className:"stack",children:y.jsx(Nt,{title:"Plan Result",subtitle:"latest preview",children:p?y.jsxs(y.Fragment,{children:[y.jsxs("div",{className:"kv-row",children:[y.jsx(Wt,{text:p.success?"plan found":"no plan",tone:p.success?"good":"bad"}),y.jsx(Wt,{text:`${p.waypoints} waypoints`,tone:"muted"}),p.edges_valid!==void 0&&y.jsx(Wt,{text:p.edges_valid?"edges valid":"edge collision",tone:p.edges_valid?"good":"bad"})]}),y.jsx(wn,{label:"message",value:p.message,mono:!1}),y.jsx(wn,{label:"planning time",value:`${ec(p.planning_time)} (wall ${ec(p.planning_wall_time)})`}),y.jsx(wn,{label:"iterations",value:String(p.iterations)}),y.jsx(wn,{label:"tree nodes",value:String(p.tree_nodes)}),p.trajectory_duration!==void 0&&y.jsx(wn,{label:"trajectory duration",value:`${qt(p.trajectory_duration,3)} s`}),p.max_waypoint_step!==void 0&&y.jsx(wn,{label:"max waypoint step",value:`${qt(p.max_waypoint_step,3)} rad`}),p.goal_q&&y.jsx(wn,{label:"goal q",value:`[${p.goal_q.map(g=>g.toFixed(3)).join(", ")}]`})]}):y.jsx("div",{className:"empty",children:"尚未预览。设置目标位姿后点击 Preview plan。"})})})]}),(p==null?void 0:p.success)&&p.path.length>1&&y.jsx(Nt,{title:"Joint-Space Path",subtitle:"normalised joint values across path waypoints (rad)",children:y.jsx(D0,{path:p.path})}),(p==null?void 0:p.path)&&p.path.length>0&&y.jsx(Nt,{title:"Waypoints",subtitle:"rad per joint",children:y.jsx("div",{className:"table-wrap",children:y.jsxs("table",{className:"table compact",children:[y.jsx("thead",{children:y.jsxs("tr",{children:[y.jsx("th",{children:"#"}),y.jsx("th",{children:"j1"}),y.jsx("th",{children:"j2"}),y.jsx("th",{children:"j3"}),y.jsx("th",{children:"j4"}),y.jsx("th",{children:"j5"}),y.jsx("th",{children:"j6"}),y.jsx("th",{children:"j7"})]})}),y.jsx("tbody",{children:p.path.map((g,C)=>y.jsxs("tr",{children:[y.jsx("td",{className:"mono",children:C}),g.map((R,A)=>y.jsx("td",{className:"mono",children:R.toFixed(3)},A))]},C))})]})})})]})}const U0=[[-2.8973,2.8973],[-1.7628,1.7628],[-2.8973,2.8973],[-3.0718,-.0698],[-2.8973,2.8973],[-.0175,3.7525],[-2.8973,2.8973]],F0=[87,87,87,87,12,12,12];function O0({state:s,stopRobot:e}){var d,f,m;const t=s==null?void 0:s.robot,r=s==null?void 0:s.simulation,a=(t==null?void 0:t.q)??[],l=(t==null?void 0:t.qd)??[],u=(t==null?void 0:t.tau)??[];return y.jsx("div",{className:"page-grid",children:y.jsxs("div",{className:"two-col",children:[y.jsx(Nt,{title:"Joint Inspector",subtitle:"q / qd / tau @ 100 Hz control snapshot",children:y.jsx("div",{className:"joint-list",children:((d=t==null?void 0:t.joint_names)!=null&&d.length?t.joint_names:["joint1","joint2","joint3","joint4","joint5","joint6","joint7"]).map((_,x)=>{const[p,S]=U0[x]??[-3,3],E=a[x]??0,w=Math.min(1,Math.max(0,(E-p)/(S-p))),M=Math.min(1,Math.abs(u[x]??0)/(F0[x]||1));return y.jsxs("div",{className:"joint-row",children:[y.jsxs("div",{className:"joint-name",children:["J",x+1,y.jsx("span",{children:_})]}),y.jsxs("div",{className:"joint-bar",children:[y.jsx("div",{className:"joint-track",children:y.jsx("div",{className:"joint-fill",style:{left:`${w*100}%`}})}),y.jsxs("div",{className:"joint-scale mono",children:[y.jsx("span",{children:p.toFixed(2)}),y.jsx("span",{children:S.toFixed(2)})]})]}),y.jsxs("div",{className:"joint-nums mono",children:[y.jsxs("span",{className:"val",children:[qt(E,4),y.jsx("small",{children:"rad"})]}),y.jsxs("span",{className:"dim",children:[qt(l[x],3)," rad/s"]}),y.jsxs("span",{className:`tau ${M>.8?"hot":""}`,children:[qt(u[x],2)," N·m"]})]})]},_)})})}),y.jsxs("div",{className:"stack",children:[y.jsx(Nt,{title:"End Effector",subtitle:"gripper pinch centre",children:t!=null&&t.ee?y.jsxs(y.Fragment,{children:[y.jsx(wn,{label:"position",value:`[${t.ee.position.map(_=>_.toFixed(4)).join(", ")}]`}),y.jsx(wn,{label:"quaternion (wxyz)",value:`[${t.ee.quaternion.map(_=>_.toFixed(4)).join(", ")}]`}),y.jsx(wn,{label:"frame",value:t.ee.frame_id,mono:!1})]}):y.jsx("div",{className:"empty",children:"end-effector pose unavailable"})}),y.jsxs(Nt,{title:"Gripper",subtitle:"Franka hand · tendon position servo",children:[y.jsxs("div",{className:"gripper-row",children:[y.jsx("div",{className:"gripper-gauge",children:y.jsx("div",{className:"gauge-fill",style:{width:`${((t==null?void 0:t.gripper.opening)??0)/.04*100}%`}})}),y.jsxs("div",{className:"mono",children:[qt(t==null?void 0:t.gripper.opening,4)," m / 0.04 m"]})]}),y.jsxs("div",{className:"chip-grid three",children:[y.jsxs("div",{className:"chip",children:[y.jsx("span",{children:"grasping"}),y.jsx("b",{children:t!=null&&t.gripper.is_grasping?"true":"false"})]}),y.jsxs("div",{className:"chip",children:[y.jsx("span",{children:"effort"}),y.jsx("b",{children:qt(t==null?void 0:t.gripper.effort,2)})]}),y.jsxs("div",{className:"chip",children:[y.jsx("span",{children:"holding"}),y.jsx("b",{children:((m=(f=s==null?void 0:s.world)==null?void 0:f.robot)==null?void 0:m.holding_object)??"none"})]})]})]}),y.jsxs(Nt,{title:"Safety",subtitle:"latched on violation",children:[y.jsxs("div",{className:"kv-row",children:[y.jsx(Wt,{text:r!=null&&r.estopped?"E-STOP LATCHED":(r==null?void 0:r.state)==="paused"?"PAUSED":"NORMAL",tone:r!=null&&r.estopped?"bad":(r==null?void 0:r.state)==="paused"?"warn":"good"}),y.jsx(Wt,{text:`stop_count ${(r==null?void 0:r.stop_count)??0}`,tone:"muted"})]}),(r==null?void 0:r.stop_reason)&&y.jsxs("div",{className:"error-text",children:["stop reason: ",r.stop_reason]}),y.jsx("div",{className:"btn-row",children:y.jsx("button",{className:"btn danger",onClick:()=>e(),children:"Emergency stop"})}),y.jsx("div",{className:"hint",children:"安全监督检查关节位置软窗口、速度上限、力矩上限、指令 watchdog；急停锁存后控制周期内切换为重力+阻尼刹车并拒绝新任务。"})]})]})]})})}const qo={x:"#5b8def",y:"#34d399",z:"#f59e0b"};function k0({samples:s,current:e}){const t=s.filter(C=>C.ee_pos&&C.ee_pos.length===3);if(t.length<2)return y.jsx("div",{className:"empty",children:"该记录不包含末端轨迹样本。"});const r=640,a=200,l=14,u=t[0].t,d=t[t.length-1].t||1,f=t.flatMap(C=>C.ee_pos),m=Math.min(...f)-.02,_=Math.max(...f)+.02,x=Math.max(1e-6,_-m),p=C=>l+(C-u)/Math.max(1e-6,d-u)*(r-2*l),S=C=>l+(1-(C-m)/x)*(a-2*l),E=[0,1,2].map(C=>{const R=["x","y","z"][C],A=t.map(F=>`${p(F.t).toFixed(1)},${S(F.ee_pos[C]).toFixed(1)}`).join(" ");return y.jsx("polyline",{points:A,fill:"none",stroke:qo[R],strokeWidth:2},R)}),w=s[e],M=w?p(w.t):0,g=w==null?void 0:w.ee_pos;return y.jsxs("div",{className:"chart-wrap",children:[y.jsxs("svg",{viewBox:`0 0 ${r} ${a}`,className:"chart-svg",preserveAspectRatio:"none",children:[y.jsx("rect",{x:0,y:0,width:r,height:a,fill:"#0c141d",rx:8}),E,y.jsx("line",{x1:M,x2:M,y1:l,y2:a-l,stroke:"#e5edf7",strokeDasharray:"4 4",strokeWidth:1}),g&&[0,1,2].map(C=>y.jsx("circle",{cx:M,cy:S(g[C]),r:4,fill:qo[["x","y","z"][C]]},C))]}),y.jsxs("div",{className:"chart-legend",children:[y.jsxs("span",{children:[y.jsx("i",{style:{background:qo.x}}),"EE x"]}),y.jsxs("span",{children:[y.jsx("i",{style:{background:qo.y}}),"EE y"]}),y.jsxs("span",{children:[y.jsx("i",{style:{background:qo.z}}),"EE z"]}),y.jsxs("span",{className:"mono dim",children:["range [",m.toFixed(2),", ",_.toFixed(2),"] m"]})]})]})}function z0({state:s,notify:e,refresh:t}){var L,I,k,P;const[r,a]=Ce.useState([]),[l,u]=Ce.useState(null),[d,f]=Ce.useState(null),[m,_]=Ce.useState([]),[x,p]=Ce.useState([]),[S,E]=Ce.useState(!1),[w,M]=Ce.useState(0),g=async()=>{try{const T=await Yt.getRecordings();a(T),T.length&&(!l||!T.some(B=>B.name===l))&&u(T[0].name),T.length||e("暂无记录：确保服务端开启录制并运行过任务","info")}catch(T){e(T instanceof Error?T.message:String(T),"error")}};Ce.useEffect(()=>{g()},[(I=(L=s==null?void 0:s.tasks)==null?void 0:L[0])==null?void 0:I.id,(P=(k=s==null?void 0:s.tasks)==null?void 0:k[0])==null?void 0:P.status]),Ce.useEffect(()=>{if(!l)return;let T=!1;return E(!0),Promise.all([Yt.recordingDetail(l),Yt.recordingReplay(l,300)]).then(([B,Y])=>{T||(_(B.trace.events||[]),p(B.trace.steps||[]),f(Y),M(Math.max(0,Y.samples.length-1)))}).catch(B=>{T||e(B instanceof Error?B.message:String(B),"error")}).finally(()=>{T||E(!1)}),()=>{T=!0}},[l,e]);const C=r.find(T=>T.name===l)||null,R=(d==null?void 0:d.samples)??[],A=R[w],F=Ce.useMemo(()=>m.filter(T=>["task","safety"].includes(T.kind)).slice(0,80),[m]);return y.jsxs("div",{className:"runs-layout",children:[y.jsx("aside",{className:"runs-side",children:y.jsx(Nt,{title:"Recordings",subtitle:`${r.length} runs · recordings/`,actions:y.jsx("button",{className:"btn tiny-btn",onClick:g,children:"Refresh"}),children:r.length===0?y.jsx("div",{className:"empty",children:"还没有录制。运行任务（Task Studio / Agent）后即可在这里回放。"}):y.jsx("div",{className:"rec-list",children:r.map(T=>y.jsxs("button",{className:`rec-item ${l===T.name?"active":""}`,onClick:()=>u(T.name),children:[y.jsxs("div",{className:"rec-head",children:[y.jsx("b",{className:"mono",children:T.name}),y.jsx(Wt,{text:T.status||"unknown"})]}),y.jsxs("div",{className:"rec-sub",children:[T.task_type," · seed ",T.seed??"fixed"," · ",T.perception_mode]}),y.jsxs("div",{className:"rec-sub mono",children:[T.sim_duration>0?`${T.sim_duration.toFixed(2)} s sim`:""," · ",Jg(T.created_wall_time)]})]},T.name))})})}),y.jsxs("div",{className:"runs-main",children:[C?y.jsxs(y.Fragment,{children:[y.jsx(Nt,{title:`${C.name} · ${C.task_type}`,subtitle:C.instruction||"structured task",actions:y.jsx(Wt,{text:C.status||"unknown"}),children:y.jsxs("div",{className:"kpi-grid four",children:[y.jsxs("div",{className:"kpi",children:[y.jsx("span",{className:"kpi-label",children:"SUCCESS"}),y.jsx("span",{className:"kpi-value",children:C.success?"true":"false"}),y.jsx("span",{className:"kpi-foot",children:C.failure_reason||"no failure"})]}),y.jsxs("div",{className:"kpi",children:[y.jsx("span",{className:"kpi-label",children:"SIM DURATION"}),y.jsxs("span",{className:"kpi-value mono",children:[qt(C.sim_duration,2),y.jsx("small",{children:"s"})]}),y.jsxs("span",{className:"kpi-foot",children:[C.steps," steps · ",C.events??0," events"]})]}),y.jsxs("div",{className:"kpi",children:[y.jsx("span",{className:"kpi-label",children:"SAMPLES"}),y.jsx("span",{className:"kpi-value mono",children:(d==null?void 0:d.total_samples)??"—"}),y.jsx("span",{className:"kpi-foot",children:"100 Hz robot state"})]}),y.jsxs("div",{className:"kpi",children:[y.jsx("span",{className:"kpi-label",children:"LAYOUT / MODE"}),y.jsx("span",{className:"kpi-value mono small",children:C.seed===null||C.seed===void 0?"fixed":`seed ${C.seed}`}),y.jsxs("span",{className:"kpi-foot",children:[C.perception_mode," · ",C.recording_dir]})]})]})}),y.jsx(Nt,{title:"Replay Timeline",subtitle:S?"loading…":`${R.length} of ${(d==null?void 0:d.total_samples)??0} samples (downsampled)`,children:R.length===0?y.jsx("div",{className:"empty",children:"正在加载回放数据…"}):y.jsxs(y.Fragment,{children:[y.jsx("input",{className:"slider",type:"range",min:0,max:Math.max(0,R.length-1),value:w,onChange:T=>M(Number(T.target.value))}),y.jsxs("div",{className:"replay-strip",children:[y.jsxs("div",{className:"replay-readout",children:[y.jsx(wn,{label:"t",value:`${qt(A==null?void 0:A.t,2)} s`}),y.jsx(wn,{label:"EE position",value:A!=null&&A.ee_pos?`[${A.ee_pos.map(T=>T.toFixed(3)).join(", ")}]`:"—"}),y.jsx(wn,{label:"gripper",value:(A==null?void 0:A.gripper)!==void 0?`${qt(A.gripper,4)} m`:"—"}),y.jsx(wn,{label:"red cube",value:A!=null&&A.red_cube?`[${A.red_cube.map(T=>T.toFixed(3)).join(", ")}]`:"—"}),y.jsx(wn,{label:"blue cube",value:A!=null&&A.blue_cube?`[${A.blue_cube.map(T=>T.toFixed(3)).join(", ")}]`:"—"}),y.jsx(wn,{label:"q",value:A!=null&&A.q?`[${A.q.map(T=>T.toFixed(2)).join(", ")}]`:"—"})]}),y.jsx(k0,{samples:R,current:w})]})]})}),y.jsxs("div",{className:"two-col",children:[y.jsx(Nt,{title:"Execution Steps",subtitle:"from result.json",children:x.length===0?y.jsx("div",{className:"empty",children:"无步骤记录。"}):y.jsx("div",{className:"step-list",children:x.map((T,B)=>y.jsxs("div",{className:`step-row ${T.success?"ok":"fail"}`,children:[y.jsx("span",{className:"step-idx",children:String(B+1).padStart(2,"0")}),y.jsx("span",{className:"step-skill",children:T.skill}),y.jsx("span",{className:"step-ok",children:T.success?"OK":"FAIL"}),y.jsxs("span",{className:"step-time mono",children:[qt(T.sim_duration,2),"s"]}),y.jsx("span",{className:"step-msg",children:T.message})]},B))})}),y.jsxs(Nt,{title:"Task / Safety Events",subtitle:"trace events.jsonl",children:[F.length===0?y.jsx("div",{className:"empty",children:"无事件。"}):y.jsx("div",{className:"event-list tall",children:F.map((T,B)=>y.jsxs("div",{className:"event-row",children:[y.jsxs("span",{className:"event-t",children:[qt(T.timestamp,2),"s"]}),y.jsxs("span",{className:`badge ${t_(T)}`,children:[T.kind,".",T.name]}),y.jsx("span",{className:"event-desc",children:e_(T)})]},B))}),y.jsxs("div",{className:"hint",children:["原始记录位于 ",y.jsx("span",{className:"mono",children:C.recording_dir}),"（manifest.json / task.json / events.jsonl / robot_state.h5 / result.json）。"]})]})]})]}):y.jsx(Nt,{title:"Run Trace & Replay",children:y.jsx("div",{className:"empty",children:"从左侧选择一个录制。"})}),!C&&y.jsx("button",{className:"btn",onClick:()=>t(),children:"Refresh state"})]})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Dh="170",ro={ROTATE:0,DOLLY:1,PAN:2},no={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},B0=0,Pm=1,j0=2,n_=1,i_=2,Ji=3,Or=0,Ln=1,er=2,Ur=0,so=1,Nm=2,Lm=3,Dm=4,H0=5,as=100,V0=101,G0=102,W0=103,X0=104,$0=200,Y0=201,q0=202,K0=203,Vd=204,Gd=205,Z0=206,Q0=207,J0=208,ex=209,tx=210,nx=211,ix=212,rx=213,sx=214,Wd=0,Xd=1,$d=2,lo=3,Yd=4,qd=5,Kd=6,Zd=7,Ih=0,ox=1,ax=2,Fr=0,lx=1,cx=2,ux=3,r_=4,dx=5,hx=6,fx=7,s_=300,co=301,uo=302,Qd=303,Jd=304,hc=306,la=1e3,cs=1001,eh=1002,wi=1003,px=1004,Ml=1005,Ii=1006,td=1007,us=1008,sr=1009,o_=1010,a_=1011,ca=1012,Uh=1013,hs=1014,tr=1015,da=1016,Fh=1017,Oh=1018,ho=1020,l_=35902,c_=1021,u_=1022,Mi=1023,d_=1024,h_=1025,oo=1026,fo=1027,f_=1028,kh=1029,p_=1030,zh=1031,Bh=1033,tc=33776,nc=33777,ic=33778,rc=33779,th=35840,nh=35841,ih=35842,rh=35843,sh=36196,oh=37492,ah=37496,lh=37808,ch=37809,uh=37810,dh=37811,hh=37812,fh=37813,ph=37814,mh=37815,gh=37816,_h=37817,vh=37818,xh=37819,yh=37820,Sh=37821,sc=36492,Mh=36494,Eh=36495,m_=36283,wh=36284,Th=36285,Ah=36286,mx=3200,gx=3201,jh=0,_x=1,Ir="",Pn="srgb",mo="srgb-linear",fc="linear",Dt="srgb",Bs=7680,Im=519,vx=512,xx=513,yx=514,g_=515,Sx=516,Mx=517,Ex=518,wx=519,Um=35044,Fm="300 es",nr=2e3,ac=2001;class ps{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const l=a.indexOf(t);l!==-1&&a.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const a=r.slice(0);for(let l=0,u=a.length;l<u;l++)a[l].call(this,e);e.target=null}}}const Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],aa=Math.PI/180,bh=180/Math.PI;function ha(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Mn[s&255]+Mn[s>>8&255]+Mn[s>>16&255]+Mn[s>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[r&255]+Mn[r>>8&255]+Mn[r>>16&255]+Mn[r>>24&255]).toLowerCase()}function Nn(s,e,t){return Math.max(e,Math.min(t,s))}function Tx(s,e){return(s%e+e)%e}function nd(s,e,t){return(1-t)*s+t*e}function Ko(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Hn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ax={DEG2RAD:aa};class st{constructor(e=0,t=0){st.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6],this.y=a[1]*t+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Nn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),a=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*a+e.x,this.y=l*a+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class dt{constructor(e,t,r,a,l,u,d,f,m){dt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,u,d,f,m)}set(e,t,r,a,l,u,d,f,m){const _=this.elements;return _[0]=e,_[1]=a,_[2]=d,_[3]=t,_[4]=l,_[5]=f,_[6]=r,_[7]=u,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,u=r[0],d=r[3],f=r[6],m=r[1],_=r[4],x=r[7],p=r[2],S=r[5],E=r[8],w=a[0],M=a[3],g=a[6],C=a[1],R=a[4],A=a[7],F=a[2],L=a[5],I=a[8];return l[0]=u*w+d*C+f*F,l[3]=u*M+d*R+f*L,l[6]=u*g+d*A+f*I,l[1]=m*w+_*C+x*F,l[4]=m*M+_*R+x*L,l[7]=m*g+_*A+x*I,l[2]=p*w+S*C+E*F,l[5]=p*M+S*R+E*L,l[8]=p*g+S*A+E*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],f=e[6],m=e[7],_=e[8];return t*u*_-t*d*m-r*l*_+r*d*f+a*l*m-a*u*f}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],f=e[6],m=e[7],_=e[8],x=_*u-d*m,p=d*f-_*l,S=m*l-u*f,E=t*x+r*p+a*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/E;return e[0]=x*w,e[1]=(a*m-_*r)*w,e[2]=(d*r-a*u)*w,e[3]=p*w,e[4]=(_*t-a*f)*w,e[5]=(a*l-d*t)*w,e[6]=S*w,e[7]=(r*f-m*t)*w,e[8]=(u*t-r*l)*w,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,a,l,u,d){const f=Math.cos(l),m=Math.sin(l);return this.set(r*f,r*m,-r*(f*u+m*d)+u+e,-a*m,a*f,-a*(-m*u+f*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(id.makeScale(e,t)),this}rotate(e){return this.premultiply(id.makeRotation(-e)),this}translate(e,t){return this.premultiply(id.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<9;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const id=new dt;function __(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function lc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function bx(){const s=lc("canvas");return s.style.display="block",s}const Om={};function ra(s){s in Om||(Om[s]=!0,console.warn(s))}function Rx(s,e,t){return new Promise(function(r,a){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:a();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function Cx(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Px(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Et={enabled:!0,workingColorSpace:mo,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Dt&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Dt&&(s.r=ao(s.r),s.g=ao(s.g),s.b=ao(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ir?fc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function rr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ao(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const km=[.64,.33,.3,.6,.15,.06],zm=[.2126,.7152,.0722],Bm=[.3127,.329],jm=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hm=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Et.define({[mo]:{primaries:km,whitePoint:Bm,transfer:fc,toXYZ:jm,fromXYZ:Hm,luminanceCoefficients:zm,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:km,whitePoint:Bm,transfer:Dt,toXYZ:jm,fromXYZ:Hm,luminanceCoefficients:zm,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}});let js;class Nx{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{js===void 0&&(js=lc("canvas")),js.width=e.width,js.height=e.height;const r=js.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=js}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=lc("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const a=r.getImageData(0,0,e.width,e.height),l=a.data;for(let u=0;u<l.length;u++)l[u]=rr(l[u]/255)*255;return r.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(rr(t[r]/255)*255):t[r]=rr(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Lx=0;class v_{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=ha(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let l;if(Array.isArray(a)){l=[];for(let u=0,d=a.length;u<d;u++)a[u].isDataTexture?l.push(rd(a[u].image)):l.push(rd(a[u]))}else l=rd(a);r.url=l}return t||(e.images[this.uuid]=r),r}}function rd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Nx.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Dx=0;class Dn extends ps{constructor(e=Dn.DEFAULT_IMAGE,t=Dn.DEFAULT_MAPPING,r=cs,a=cs,l=Ii,u=us,d=Mi,f=sr,m=Dn.DEFAULT_ANISOTROPY,_=Ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=ha(),this.name="",this.source=new v_(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=l,this.minFilter=u,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=f,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==s_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case la:e.x=e.x-Math.floor(e.x);break;case cs:e.x=e.x<0?0:1;break;case eh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case la:e.y=e.y-Math.floor(e.y);break;case cs:e.y=e.y<0?0:1;break;case eh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=s_;Dn.DEFAULT_ANISOTROPY=1;class Ut{constructor(e=0,t=0,r=0,a=1){Ut.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,a){return this.x=e,this.y=t,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*a+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*a+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*a+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*a+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,a,l;const f=e.elements,m=f[0],_=f[4],x=f[8],p=f[1],S=f[5],E=f[9],w=f[2],M=f[6],g=f[10];if(Math.abs(_-p)<.01&&Math.abs(x-w)<.01&&Math.abs(E-M)<.01){if(Math.abs(_+p)<.1&&Math.abs(x+w)<.1&&Math.abs(E+M)<.1&&Math.abs(m+S+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(m+1)/2,A=(S+1)/2,F=(g+1)/2,L=(_+p)/4,I=(x+w)/4,k=(E+M)/4;return R>A&&R>F?R<.01?(r=0,a=.707106781,l=.707106781):(r=Math.sqrt(R),a=L/r,l=I/r):A>F?A<.01?(r=.707106781,a=0,l=.707106781):(a=Math.sqrt(A),r=L/a,l=k/a):F<.01?(r=.707106781,a=.707106781,l=0):(l=Math.sqrt(F),r=I/l,a=k/l),this.set(r,a,l,t),this}let C=Math.sqrt((M-E)*(M-E)+(x-w)*(x-w)+(p-_)*(p-_));return Math.abs(C)<.001&&(C=1),this.x=(M-E)/C,this.y=(x-w)/C,this.z=(p-_)/C,this.w=Math.acos((m+S+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ix extends ps{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t);const a={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new Dn(a,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let d=0;d<u;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let a=0,l=this.textures.length;a<l;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,a=e.textures.length;r<a;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new v_(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fs extends Ix{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class x_ extends Dn{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=wi,this.minFilter=wi,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ux extends Dn{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=wi,this.minFilter=wi,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kr{constructor(e=0,t=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=a}static slerpFlat(e,t,r,a,l,u,d){let f=r[a+0],m=r[a+1],_=r[a+2],x=r[a+3];const p=l[u+0],S=l[u+1],E=l[u+2],w=l[u+3];if(d===0){e[t+0]=f,e[t+1]=m,e[t+2]=_,e[t+3]=x;return}if(d===1){e[t+0]=p,e[t+1]=S,e[t+2]=E,e[t+3]=w;return}if(x!==w||f!==p||m!==S||_!==E){let M=1-d;const g=f*p+m*S+_*E+x*w,C=g>=0?1:-1,R=1-g*g;if(R>Number.EPSILON){const F=Math.sqrt(R),L=Math.atan2(F,g*C);M=Math.sin(M*L)/F,d=Math.sin(d*L)/F}const A=d*C;if(f=f*M+p*A,m=m*M+S*A,_=_*M+E*A,x=x*M+w*A,M===1-d){const F=1/Math.sqrt(f*f+m*m+_*_+x*x);f*=F,m*=F,_*=F,x*=F}}e[t]=f,e[t+1]=m,e[t+2]=_,e[t+3]=x}static multiplyQuaternionsFlat(e,t,r,a,l,u){const d=r[a],f=r[a+1],m=r[a+2],_=r[a+3],x=l[u],p=l[u+1],S=l[u+2],E=l[u+3];return e[t]=d*E+_*x+f*S-m*p,e[t+1]=f*E+_*p+m*x-d*S,e[t+2]=m*E+_*S+d*p-f*x,e[t+3]=_*E-d*x-f*p-m*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,a){return this._x=e,this._y=t,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,a=e._y,l=e._z,u=e._order,d=Math.cos,f=Math.sin,m=d(r/2),_=d(a/2),x=d(l/2),p=f(r/2),S=f(a/2),E=f(l/2);switch(u){case"XYZ":this._x=p*_*x+m*S*E,this._y=m*S*x-p*_*E,this._z=m*_*E+p*S*x,this._w=m*_*x-p*S*E;break;case"YXZ":this._x=p*_*x+m*S*E,this._y=m*S*x-p*_*E,this._z=m*_*E-p*S*x,this._w=m*_*x+p*S*E;break;case"ZXY":this._x=p*_*x-m*S*E,this._y=m*S*x+p*_*E,this._z=m*_*E+p*S*x,this._w=m*_*x-p*S*E;break;case"ZYX":this._x=p*_*x-m*S*E,this._y=m*S*x+p*_*E,this._z=m*_*E-p*S*x,this._w=m*_*x+p*S*E;break;case"YZX":this._x=p*_*x+m*S*E,this._y=m*S*x+p*_*E,this._z=m*_*E-p*S*x,this._w=m*_*x-p*S*E;break;case"XZY":this._x=p*_*x-m*S*E,this._y=m*S*x-p*_*E,this._z=m*_*E+p*S*x,this._w=m*_*x+p*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],a=t[4],l=t[8],u=t[1],d=t[5],f=t[9],m=t[2],_=t[6],x=t[10],p=r+d+x;if(p>0){const S=.5/Math.sqrt(p+1);this._w=.25/S,this._x=(_-f)*S,this._y=(l-m)*S,this._z=(u-a)*S}else if(r>d&&r>x){const S=2*Math.sqrt(1+r-d-x);this._w=(_-f)/S,this._x=.25*S,this._y=(a+u)/S,this._z=(l+m)/S}else if(d>x){const S=2*Math.sqrt(1+d-r-x);this._w=(l-m)/S,this._x=(a+u)/S,this._y=.25*S,this._z=(f+_)/S}else{const S=2*Math.sqrt(1+x-r-d);this._w=(u-a)/S,this._x=(l+m)/S,this._y=(f+_)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nn(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const a=Math.min(1,t/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,a=e._y,l=e._z,u=e._w,d=t._x,f=t._y,m=t._z,_=t._w;return this._x=r*_+u*d+a*m-l*f,this._y=a*_+u*f+l*d-r*m,this._z=l*_+u*m+r*f-a*d,this._w=u*_-r*d-a*f-l*m,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,a=this._y,l=this._z,u=this._w;let d=u*e._w+r*e._x+a*e._y+l*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=u,this._x=r,this._y=a,this._z=l,this;const f=1-d*d;if(f<=Number.EPSILON){const S=1-t;return this._w=S*u+t*this._w,this._x=S*r+t*this._x,this._y=S*a+t*this._y,this._z=S*l+t*this._z,this.normalize(),this}const m=Math.sqrt(f),_=Math.atan2(m,d),x=Math.sin((1-t)*_)/m,p=Math.sin(t*_)/m;return this._w=u*x+this._w*p,this._x=r*x+this._x*p,this._y=a*x+this._y*p,this._z=l*x+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(e=0,t=0,r=0){H.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*a,this.y=l[1]*t+l[4]*r+l[7]*a,this.z=l[2]*t+l[5]*r+l[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*a+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*a+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*a+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*a+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,a=this.z,l=e.x,u=e.y,d=e.z,f=e.w,m=2*(u*a-d*r),_=2*(d*t-l*a),x=2*(l*r-u*t);return this.x=t+f*m+u*x-d*_,this.y=r+f*_+d*m-l*x,this.z=a+f*x+l*_-u*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*a,this.y=l[1]*t+l[5]*r+l[9]*a,this.z=l[2]*t+l[6]*r+l[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,a=e.y,l=e.z,u=t.x,d=t.y,f=t.z;return this.x=a*f-l*d,this.y=l*u-r*f,this.z=r*d-a*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return sd.copy(this).projectOnVector(e),this.sub(sd)}reflect(e){return this.sub(sd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Nn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return t*t+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const a=Math.sin(t)*e;return this.x=a*Math.sin(r),this.y=Math.cos(t)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sd=new H,Vm=new kr;class fa{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,d=l.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,xi):xi.fromBufferAttribute(l,u),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),El.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),El.copy(r.boundingBox)),El.applyMatrix4(e.matrixWorld),this.union(El)}const a=e.children;for(let l=0,u=a.length;l<u;l++)this.expandByObject(a[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zo),wl.subVectors(this.max,Zo),Hs.subVectors(e.a,Zo),Vs.subVectors(e.b,Zo),Gs.subVectors(e.c,Zo),br.subVectors(Vs,Hs),Rr.subVectors(Gs,Vs),es.subVectors(Hs,Gs);let t=[0,-br.z,br.y,0,-Rr.z,Rr.y,0,-es.z,es.y,br.z,0,-br.x,Rr.z,0,-Rr.x,es.z,0,-es.x,-br.y,br.x,0,-Rr.y,Rr.x,0,-es.y,es.x,0];return!od(t,Hs,Vs,Gs,wl)||(t=[1,0,0,0,1,0,0,0,1],!od(t,Hs,Vs,Gs,wl))?!1:(Tl.crossVectors(br,Rr),t=[Tl.x,Tl.y,Tl.z],od(t,Hs,Vs,Gs,wl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const $i=[new H,new H,new H,new H,new H,new H,new H,new H],xi=new H,El=new fa,Hs=new H,Vs=new H,Gs=new H,br=new H,Rr=new H,es=new H,Zo=new H,wl=new H,Tl=new H,ts=new H;function od(s,e,t,r,a){for(let l=0,u=s.length-3;l<=u;l+=3){ts.fromArray(s,l);const d=a.x*Math.abs(ts.x)+a.y*Math.abs(ts.y)+a.z*Math.abs(ts.z),f=e.dot(ts),m=t.dot(ts),_=r.dot(ts);if(Math.max(-Math.max(f,m,_),Math.min(f,m,_))>d)return!1}return!0}const Fx=new fa,Qo=new H,ad=new H;class pa{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):Fx.setFromPoints(e).getCenter(r);let a=0;for(let l=0,u=e.length;l<u;l++)a=Math.max(a,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qo.subVectors(e,this.center);const t=Qo.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),a=(r-this.radius)*.5;this.center.addScaledVector(Qo,a/r),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ad.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qo.copy(e.center).add(ad)),this.expandByPoint(Qo.copy(e.center).sub(ad))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Yi=new H,ld=new H,Al=new H,Cr=new H,cd=new H,bl=new H,ud=new H;class pc{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,t),Yi.distanceToSquared(e))}distanceSqToSegment(e,t,r,a){ld.copy(e).add(t).multiplyScalar(.5),Al.copy(t).sub(e).normalize(),Cr.copy(this.origin).sub(ld);const l=e.distanceTo(t)*.5,u=-this.direction.dot(Al),d=Cr.dot(this.direction),f=-Cr.dot(Al),m=Cr.lengthSq(),_=Math.abs(1-u*u);let x,p,S,E;if(_>0)if(x=u*f-d,p=u*d-f,E=l*_,x>=0)if(p>=-E)if(p<=E){const w=1/_;x*=w,p*=w,S=x*(x+u*p+2*d)+p*(u*x+p+2*f)+m}else p=l,x=Math.max(0,-(u*p+d)),S=-x*x+p*(p+2*f)+m;else p=-l,x=Math.max(0,-(u*p+d)),S=-x*x+p*(p+2*f)+m;else p<=-E?(x=Math.max(0,-(-u*l+d)),p=x>0?-l:Math.min(Math.max(-l,-f),l),S=-x*x+p*(p+2*f)+m):p<=E?(x=0,p=Math.min(Math.max(-l,-f),l),S=p*(p+2*f)+m):(x=Math.max(0,-(u*l+d)),p=x>0?l:Math.min(Math.max(-l,-f),l),S=-x*x+p*(p+2*f)+m);else p=u>0?-l:l,x=Math.max(0,-(u*p+d)),S=-x*x+p*(p+2*f)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,x),a&&a.copy(ld).addScaledVector(Al,p),S}intersectSphere(e,t){Yi.subVectors(e.center,this.origin);const r=Yi.dot(this.direction),a=Yi.dot(Yi)-r*r,l=e.radius*e.radius;if(a>l)return null;const u=Math.sqrt(l-a),d=r-u,f=r+u;return f<0?null:d<0?this.at(f,t):this.at(d,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,a,l,u,d,f;const m=1/this.direction.x,_=1/this.direction.y,x=1/this.direction.z,p=this.origin;return m>=0?(r=(e.min.x-p.x)*m,a=(e.max.x-p.x)*m):(r=(e.max.x-p.x)*m,a=(e.min.x-p.x)*m),_>=0?(l=(e.min.y-p.y)*_,u=(e.max.y-p.y)*_):(l=(e.max.y-p.y)*_,u=(e.min.y-p.y)*_),r>u||l>a||((l>r||isNaN(r))&&(r=l),(u<a||isNaN(a))&&(a=u),x>=0?(d=(e.min.z-p.z)*x,f=(e.max.z-p.z)*x):(d=(e.max.z-p.z)*x,f=(e.min.z-p.z)*x),r>f||d>a)||((d>r||r!==r)&&(r=d),(f<a||a!==a)&&(a=f),a<0)?null:this.at(r>=0?r:a,t)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,t,r,a,l){cd.subVectors(t,e),bl.subVectors(r,e),ud.crossVectors(cd,bl);let u=this.direction.dot(ud),d;if(u>0){if(a)return null;d=1}else if(u<0)d=-1,u=-u;else return null;Cr.subVectors(this.origin,e);const f=d*this.direction.dot(bl.crossVectors(Cr,bl));if(f<0)return null;const m=d*this.direction.dot(cd.cross(Cr));if(m<0||f+m>u)return null;const _=-d*Cr.dot(ud);return _<0?null:this.at(_/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class kt{constructor(e,t,r,a,l,u,d,f,m,_,x,p,S,E,w,M){kt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,u,d,f,m,_,x,p,S,E,w,M)}set(e,t,r,a,l,u,d,f,m,_,x,p,S,E,w,M){const g=this.elements;return g[0]=e,g[4]=t,g[8]=r,g[12]=a,g[1]=l,g[5]=u,g[9]=d,g[13]=f,g[2]=m,g[6]=_,g[10]=x,g[14]=p,g[3]=S,g[7]=E,g[11]=w,g[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new kt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,a=1/Ws.setFromMatrixColumn(e,0).length(),l=1/Ws.setFromMatrixColumn(e,1).length(),u=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=r[0]*a,t[1]=r[1]*a,t[2]=r[2]*a,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,a=e.y,l=e.z,u=Math.cos(r),d=Math.sin(r),f=Math.cos(a),m=Math.sin(a),_=Math.cos(l),x=Math.sin(l);if(e.order==="XYZ"){const p=u*_,S=u*x,E=d*_,w=d*x;t[0]=f*_,t[4]=-f*x,t[8]=m,t[1]=S+E*m,t[5]=p-w*m,t[9]=-d*f,t[2]=w-p*m,t[6]=E+S*m,t[10]=u*f}else if(e.order==="YXZ"){const p=f*_,S=f*x,E=m*_,w=m*x;t[0]=p+w*d,t[4]=E*d-S,t[8]=u*m,t[1]=u*x,t[5]=u*_,t[9]=-d,t[2]=S*d-E,t[6]=w+p*d,t[10]=u*f}else if(e.order==="ZXY"){const p=f*_,S=f*x,E=m*_,w=m*x;t[0]=p-w*d,t[4]=-u*x,t[8]=E+S*d,t[1]=S+E*d,t[5]=u*_,t[9]=w-p*d,t[2]=-u*m,t[6]=d,t[10]=u*f}else if(e.order==="ZYX"){const p=u*_,S=u*x,E=d*_,w=d*x;t[0]=f*_,t[4]=E*m-S,t[8]=p*m+w,t[1]=f*x,t[5]=w*m+p,t[9]=S*m-E,t[2]=-m,t[6]=d*f,t[10]=u*f}else if(e.order==="YZX"){const p=u*f,S=u*m,E=d*f,w=d*m;t[0]=f*_,t[4]=w-p*x,t[8]=E*x+S,t[1]=x,t[5]=u*_,t[9]=-d*_,t[2]=-m*_,t[6]=S*x+E,t[10]=p-w*x}else if(e.order==="XZY"){const p=u*f,S=u*m,E=d*f,w=d*m;t[0]=f*_,t[4]=-x,t[8]=m*_,t[1]=p*x+w,t[5]=u*_,t[9]=S*x-E,t[2]=E*x-S,t[6]=d*_,t[10]=w*x+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ox,e,kx)}lookAt(e,t,r){const a=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),Pr.crossVectors(r,Yn),Pr.lengthSq()===0&&(Math.abs(r.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),Pr.crossVectors(r,Yn)),Pr.normalize(),Rl.crossVectors(Yn,Pr),a[0]=Pr.x,a[4]=Rl.x,a[8]=Yn.x,a[1]=Pr.y,a[5]=Rl.y,a[9]=Yn.y,a[2]=Pr.z,a[6]=Rl.z,a[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,u=r[0],d=r[4],f=r[8],m=r[12],_=r[1],x=r[5],p=r[9],S=r[13],E=r[2],w=r[6],M=r[10],g=r[14],C=r[3],R=r[7],A=r[11],F=r[15],L=a[0],I=a[4],k=a[8],P=a[12],T=a[1],B=a[5],Y=a[9],Q=a[13],ie=a[2],he=a[6],le=a[10],fe=a[14],V=a[3],ue=a[7],re=a[11],U=a[15];return l[0]=u*L+d*T+f*ie+m*V,l[4]=u*I+d*B+f*he+m*ue,l[8]=u*k+d*Y+f*le+m*re,l[12]=u*P+d*Q+f*fe+m*U,l[1]=_*L+x*T+p*ie+S*V,l[5]=_*I+x*B+p*he+S*ue,l[9]=_*k+x*Y+p*le+S*re,l[13]=_*P+x*Q+p*fe+S*U,l[2]=E*L+w*T+M*ie+g*V,l[6]=E*I+w*B+M*he+g*ue,l[10]=E*k+w*Y+M*le+g*re,l[14]=E*P+w*Q+M*fe+g*U,l[3]=C*L+R*T+A*ie+F*V,l[7]=C*I+R*B+A*he+F*ue,l[11]=C*k+R*Y+A*le+F*re,l[15]=C*P+R*Q+A*fe+F*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],a=e[8],l=e[12],u=e[1],d=e[5],f=e[9],m=e[13],_=e[2],x=e[6],p=e[10],S=e[14],E=e[3],w=e[7],M=e[11],g=e[15];return E*(+l*f*x-a*m*x-l*d*p+r*m*p+a*d*S-r*f*S)+w*(+t*f*S-t*m*p+l*u*p-a*u*S+a*m*_-l*f*_)+M*(+t*m*x-t*d*S-l*u*x+r*u*S+l*d*_-r*m*_)+g*(-a*d*_-t*f*x+t*d*p+a*u*x-r*u*p+r*f*_)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],f=e[6],m=e[7],_=e[8],x=e[9],p=e[10],S=e[11],E=e[12],w=e[13],M=e[14],g=e[15],C=x*M*m-w*p*m+w*f*S-d*M*S-x*f*g+d*p*g,R=E*p*m-_*M*m-E*f*S+u*M*S+_*f*g-u*p*g,A=_*w*m-E*x*m+E*d*S-u*w*S-_*d*g+u*x*g,F=E*x*f-_*w*f-E*d*p+u*w*p+_*d*M-u*x*M,L=t*C+r*R+a*A+l*F;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/L;return e[0]=C*I,e[1]=(w*p*l-x*M*l-w*a*S+r*M*S+x*a*g-r*p*g)*I,e[2]=(d*M*l-w*f*l+w*a*m-r*M*m-d*a*g+r*f*g)*I,e[3]=(x*f*l-d*p*l-x*a*m+r*p*m+d*a*S-r*f*S)*I,e[4]=R*I,e[5]=(_*M*l-E*p*l+E*a*S-t*M*S-_*a*g+t*p*g)*I,e[6]=(E*f*l-u*M*l-E*a*m+t*M*m+u*a*g-t*f*g)*I,e[7]=(u*p*l-_*f*l+_*a*m-t*p*m-u*a*S+t*f*S)*I,e[8]=A*I,e[9]=(E*x*l-_*w*l-E*r*S+t*w*S+_*r*g-t*x*g)*I,e[10]=(u*w*l-E*d*l+E*r*m-t*w*m-u*r*g+t*d*g)*I,e[11]=(_*d*l-u*x*l-_*r*m+t*x*m+u*r*S-t*d*S)*I,e[12]=F*I,e[13]=(_*w*a-E*x*a+E*r*p-t*w*p-_*r*M+t*x*M)*I,e[14]=(E*d*a-u*w*a-E*r*f+t*w*f+u*r*M-t*d*M)*I,e[15]=(u*x*a-_*d*a+_*r*f-t*x*f-u*r*p+t*d*p)*I,this}scale(e){const t=this.elements,r=e.x,a=e.y,l=e.z;return t[0]*=r,t[4]*=a,t[8]*=l,t[1]*=r,t[5]*=a,t[9]*=l,t[2]*=r,t[6]*=a,t[10]*=l,t[3]*=r,t[7]*=a,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,a))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),a=Math.sin(t),l=1-r,u=e.x,d=e.y,f=e.z,m=l*u,_=l*d;return this.set(m*u+r,m*d-a*f,m*f+a*d,0,m*d+a*f,_*d+r,_*f-a*u,0,m*f-a*d,_*f+a*u,l*f*f+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,a,l,u){return this.set(1,r,l,0,e,1,u,0,t,a,1,0,0,0,0,1),this}compose(e,t,r){const a=this.elements,l=t._x,u=t._y,d=t._z,f=t._w,m=l+l,_=u+u,x=d+d,p=l*m,S=l*_,E=l*x,w=u*_,M=u*x,g=d*x,C=f*m,R=f*_,A=f*x,F=r.x,L=r.y,I=r.z;return a[0]=(1-(w+g))*F,a[1]=(S+A)*F,a[2]=(E-R)*F,a[3]=0,a[4]=(S-A)*L,a[5]=(1-(p+g))*L,a[6]=(M+C)*L,a[7]=0,a[8]=(E+R)*I,a[9]=(M-C)*I,a[10]=(1-(p+w))*I,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,r){const a=this.elements;let l=Ws.set(a[0],a[1],a[2]).length();const u=Ws.set(a[4],a[5],a[6]).length(),d=Ws.set(a[8],a[9],a[10]).length();this.determinant()<0&&(l=-l),e.x=a[12],e.y=a[13],e.z=a[14],yi.copy(this);const m=1/l,_=1/u,x=1/d;return yi.elements[0]*=m,yi.elements[1]*=m,yi.elements[2]*=m,yi.elements[4]*=_,yi.elements[5]*=_,yi.elements[6]*=_,yi.elements[8]*=x,yi.elements[9]*=x,yi.elements[10]*=x,t.setFromRotationMatrix(yi),r.x=l,r.y=u,r.z=d,this}makePerspective(e,t,r,a,l,u,d=nr){const f=this.elements,m=2*l/(t-e),_=2*l/(r-a),x=(t+e)/(t-e),p=(r+a)/(r-a);let S,E;if(d===nr)S=-(u+l)/(u-l),E=-2*u*l/(u-l);else if(d===ac)S=-u/(u-l),E=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return f[0]=m,f[4]=0,f[8]=x,f[12]=0,f[1]=0,f[5]=_,f[9]=p,f[13]=0,f[2]=0,f[6]=0,f[10]=S,f[14]=E,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,r,a,l,u,d=nr){const f=this.elements,m=1/(t-e),_=1/(r-a),x=1/(u-l),p=(t+e)*m,S=(r+a)*_;let E,w;if(d===nr)E=(u+l)*x,w=-2*x;else if(d===ac)E=l*x,w=-1*x;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return f[0]=2*m,f[4]=0,f[8]=0,f[12]=-p,f[1]=0,f[5]=2*_,f[9]=0,f[13]=-S,f[2]=0,f[6]=0,f[10]=w,f[14]=-E,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<16;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const Ws=new H,yi=new kt,Ox=new H(0,0,0),kx=new H(1,1,1),Pr=new H,Rl=new H,Yn=new H,Gm=new kt,Wm=new kr;class Ai{constructor(e=0,t=0,r=0,a=Ai.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,a=this._order){return this._x=e,this._y=t,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const a=e.elements,l=a[0],u=a[4],d=a[8],f=a[1],m=a[5],_=a[9],x=a[2],p=a[6],S=a[10];switch(t){case"XYZ":this._y=Math.asin(Nn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,S),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(p,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Nn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(f,m)):(this._y=Math.atan2(-x,l),this._z=0);break;case"ZXY":this._x=Math.asin(Nn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-x,S),this._z=Math.atan2(-u,m)):(this._y=0,this._z=Math.atan2(f,l));break;case"ZYX":this._y=Math.asin(-Nn(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(p,S),this._z=Math.atan2(f,l)):(this._x=0,this._z=Math.atan2(-u,m));break;case"YZX":this._z=Math.asin(Nn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-x,l)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-Nn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,m),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-_,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Gm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wm.setFromEuler(this),this.setFromQuaternion(Wm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ai.DEFAULT_ORDER="XYZ";class y_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let zx=0;const Xm=new H,Xs=new kr,qi=new kt,Cl=new H,Jo=new H,Bx=new H,jx=new kr,$m=new H(1,0,0),Ym=new H(0,1,0),qm=new H(0,0,1),Km={type:"added"},Hx={type:"removed"},$s={type:"childadded",child:null},dd={type:"childremoved",child:null};class sn extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=ha(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=sn.DEFAULT_UP.clone();const e=new H,t=new Ai,r=new kr,a=new H(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new kt},normalMatrix:{value:new dt}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=sn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new y_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis($m,e)}rotateY(e){return this.rotateOnAxis(Ym,e)}rotateZ(e){return this.rotateOnAxis(qm,e)}translateOnAxis(e,t){return Xm.copy(e).applyQuaternion(this.quaternion),this.position.add(Xm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($m,e)}translateY(e){return this.translateOnAxis(Ym,e)}translateZ(e){return this.translateOnAxis(qm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?Cl.copy(e):Cl.set(e,t,r);const a=this.parent;this.updateWorldMatrix(!0,!1),Jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Jo,Cl,this.up):qi.lookAt(Cl,Jo,this.up),this.quaternion.setFromRotationMatrix(qi),a&&(qi.extractRotation(a.matrixWorld),Xs.setFromRotationMatrix(qi),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Km),$s.child=e,this.dispatchEvent($s),$s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hx),dd.child=e,this.dispatchEvent(dd),dd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Km),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,a=this.children.length;r<a;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,e,Bx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,jx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function l(d,f){return d[f.uuid]===void 0&&(d[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const f=d.shapes;if(Array.isArray(f))for(let m=0,_=f.length;m<_;m++){const x=f[m];l(e.shapes,x)}else l(e.shapes,f)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let f=0,m=this.material.length;f<m;f++)d.push(l(e.materials,this.material[f]));a.material=d}else a.material=l(e.materials,this.material);if(this.children.length>0){a.children=[];for(let d=0;d<this.children.length;d++)a.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let d=0;d<this.animations.length;d++){const f=this.animations[d];a.animations.push(l(e.animations,f))}}if(t){const d=u(e.geometries),f=u(e.materials),m=u(e.textures),_=u(e.images),x=u(e.shapes),p=u(e.skeletons),S=u(e.animations),E=u(e.nodes);d.length>0&&(r.geometries=d),f.length>0&&(r.materials=f),m.length>0&&(r.textures=m),_.length>0&&(r.images=_),x.length>0&&(r.shapes=x),p.length>0&&(r.skeletons=p),S.length>0&&(r.animations=S),E.length>0&&(r.nodes=E)}return r.object=a,r;function u(d){const f=[];for(const m in d){const _=d[m];delete _.metadata,f.push(_)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const a=e.children[r];this.add(a.clone())}return this}}sn.DEFAULT_UP=new H(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Si=new H,Ki=new H,hd=new H,Zi=new H,Ys=new H,qs=new H,Zm=new H,fd=new H,pd=new H,md=new H,gd=new Ut,_d=new Ut,vd=new Ut;class ui{constructor(e=new H,t=new H,r=new H){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,a){a.subVectors(r,t),Si.subVectors(e,t),a.cross(Si);const l=a.lengthSq();return l>0?a.multiplyScalar(1/Math.sqrt(l)):a.set(0,0,0)}static getBarycoord(e,t,r,a,l){Si.subVectors(a,t),Ki.subVectors(r,t),hd.subVectors(e,t);const u=Si.dot(Si),d=Si.dot(Ki),f=Si.dot(hd),m=Ki.dot(Ki),_=Ki.dot(hd),x=u*m-d*d;if(x===0)return l.set(0,0,0),null;const p=1/x,S=(m*f-d*_)*p,E=(u*_-d*f)*p;return l.set(1-S-E,E,S)}static containsPoint(e,t,r,a){return this.getBarycoord(e,t,r,a,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,r,a,l,u,d,f){return this.getBarycoord(e,t,r,a,Zi)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(l,Zi.x),f.addScaledVector(u,Zi.y),f.addScaledVector(d,Zi.z),f)}static getInterpolatedAttribute(e,t,r,a,l,u){return gd.setScalar(0),_d.setScalar(0),vd.setScalar(0),gd.fromBufferAttribute(e,t),_d.fromBufferAttribute(e,r),vd.fromBufferAttribute(e,a),u.setScalar(0),u.addScaledVector(gd,l.x),u.addScaledVector(_d,l.y),u.addScaledVector(vd,l.z),u}static isFrontFacing(e,t,r,a){return Si.subVectors(r,t),Ki.subVectors(e,t),Si.cross(Ki).dot(a)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,a){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,r,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),Si.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ui.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,a,l){return ui.getInterpolation(e,this.a,this.b,this.c,t,r,a,l)}containsPoint(e){return ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,a=this.b,l=this.c;let u,d;Ys.subVectors(a,r),qs.subVectors(l,r),fd.subVectors(e,r);const f=Ys.dot(fd),m=qs.dot(fd);if(f<=0&&m<=0)return t.copy(r);pd.subVectors(e,a);const _=Ys.dot(pd),x=qs.dot(pd);if(_>=0&&x<=_)return t.copy(a);const p=f*x-_*m;if(p<=0&&f>=0&&_<=0)return u=f/(f-_),t.copy(r).addScaledVector(Ys,u);md.subVectors(e,l);const S=Ys.dot(md),E=qs.dot(md);if(E>=0&&S<=E)return t.copy(l);const w=S*m-f*E;if(w<=0&&m>=0&&E<=0)return d=m/(m-E),t.copy(r).addScaledVector(qs,d);const M=_*E-S*x;if(M<=0&&x-_>=0&&S-E>=0)return Zm.subVectors(l,a),d=(x-_)/(x-_+(S-E)),t.copy(a).addScaledVector(Zm,d);const g=1/(M+w+p);return u=w*g,d=p*g,t.copy(r).addScaledVector(Ys,u).addScaledVector(qs,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const S_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nr={h:0,s:0,l:0},Pl={h:0,s:0,l:0};function xd(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class at{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.toWorkingColorSpace(this,t),this}setRGB(e,t,r,a=Et.workingColorSpace){return this.r=e,this.g=t,this.b=r,Et.toWorkingColorSpace(this,a),this}setHSL(e,t,r,a=Et.workingColorSpace){if(e=Tx(e,1),t=Nn(t,0,1),r=Nn(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=xd(u,l,e+1/3),this.g=xd(u,l,e),this.b=xd(u,l,e-1/3)}return Et.toWorkingColorSpace(this,a),this}setStyle(e,t=Pn){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=a[1],d=a[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=a[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pn){const r=S_[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}copyLinearToSRGB(e){return this.r=ao(e.r),this.g=ao(e.g),this.b=ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pn){return Et.fromWorkingColorSpace(En.copy(this),e),Math.round(Nn(En.r*255,0,255))*65536+Math.round(Nn(En.g*255,0,255))*256+Math.round(Nn(En.b*255,0,255))}getHexString(e=Pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.fromWorkingColorSpace(En.copy(this),t);const r=En.r,a=En.g,l=En.b,u=Math.max(r,a,l),d=Math.min(r,a,l);let f,m;const _=(d+u)/2;if(d===u)f=0,m=0;else{const x=u-d;switch(m=_<=.5?x/(u+d):x/(2-u-d),u){case r:f=(a-l)/x+(a<l?6:0);break;case a:f=(l-r)/x+2;break;case l:f=(r-a)/x+4;break}f/=6}return e.h=f,e.s=m,e.l=_,e}getRGB(e,t=Et.workingColorSpace){return Et.fromWorkingColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=Pn){Et.fromWorkingColorSpace(En.copy(this),e);const t=En.r,r=En.g,a=En.b;return e!==Pn?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(e,t,r){return this.getHSL(Nr),this.setHSL(Nr.h+e,Nr.s+t,Nr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Nr),e.getHSL(Pl);const r=nd(Nr.h,Pl.h,t),a=nd(Nr.s,Pl.s,t),l=nd(Nr.l,Pl.l,t);return this.setHSL(r,a,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,a=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*a,this.g=l[1]*t+l[4]*r+l[7]*a,this.b=l[2]*t+l[5]*r+l[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const En=new at;at.NAMES=S_;let Vx=0;class Ui extends ps{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vx++}),this.uuid=ha(),this.name="",this.blending=so,this.side=Or,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vd,this.blendDst=Gd,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=lo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Im,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==so&&(r.blending=this.blending),this.side!==Or&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Vd&&(r.blendSrc=this.blendSrc),this.blendDst!==Gd&&(r.blendDst=this.blendDst),this.blendEquation!==as&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==lo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Im&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(l){const u=[];for(const d in l){const f=l[d];delete f.metadata,u.push(f)}return u}if(t){const l=a(e.textures),u=a(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const a=t.length;r=new Array(a);for(let l=0;l!==a;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ua extends Ui{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Zt=new H,Nl=new st;class Ti{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Um,this.updateRanges=[],this.gpuType=tr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let a=0,l=this.itemSize;a<l;a++)this.array[e+a]=t.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Nl.fromBufferAttribute(this,t),Nl.applyMatrix3(e),this.setXY(t,Nl.x,Nl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Ko(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Hn(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ko(t,this.array)),t}setX(e,t){return this.normalized&&(t=Hn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ko(t,this.array)),t}setY(e,t){return this.normalized&&(t=Hn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ko(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Hn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ko(t,this.array)),t}setW(e,t){return this.normalized&&(t=Hn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Hn(t,this.array),r=Hn(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,a){return e*=this.itemSize,this.normalized&&(t=Hn(t,this.array),r=Hn(r,this.array),a=Hn(a,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,t,r,a,l){return e*=this.itemSize,this.normalized&&(t=Hn(t,this.array),r=Hn(r,this.array),a=Hn(a,this.array),l=Hn(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Um&&(e.usage=this.usage),e}}class M_ extends Ti{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class E_ extends Ti{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Lt extends Ti{constructor(e,t,r){super(new Float32Array(e),t,r)}}let Gx=0;const ai=new kt,yd=new sn,Ks=new H,qn=new fa,ea=new fa,fn=new H;class on extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gx++}),this.uuid=ha(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(__(e)?E_:M_)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new dt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,r){return ai.makeTranslation(e,t,r),this.applyMatrix4(ai),this}scale(e,t,r){return ai.makeScale(e,t,r),this.applyMatrix4(ai),this}lookAt(e){return yd.lookAt(e),yd.updateMatrix(),this.applyMatrix4(yd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Lt(r,3))}else{for(let r=0,a=t.count;r<a;r++){const l=e[r];t.setXYZ(r,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const l=t[r];qn.setFromBufferAttribute(l),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const r=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const d=t[l];ea.setFromBufferAttribute(d),this.morphTargetsRelative?(fn.addVectors(qn.min,ea.min),qn.expandByPoint(fn),fn.addVectors(qn.max,ea.max),qn.expandByPoint(fn)):(qn.expandByPoint(ea.min),qn.expandByPoint(ea.max))}qn.getCenter(r);let a=0;for(let l=0,u=e.count;l<u;l++)fn.fromBufferAttribute(e,l),a=Math.max(a,r.distanceToSquared(fn));if(t)for(let l=0,u=t.length;l<u;l++){const d=t[l],f=this.morphTargetsRelative;for(let m=0,_=d.count;m<_;m++)fn.fromBufferAttribute(d,m),f&&(Ks.fromBufferAttribute(e,m),fn.add(Ks)),a=Math.max(a,r.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,a=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ti(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),d=[],f=[];for(let k=0;k<r.count;k++)d[k]=new H,f[k]=new H;const m=new H,_=new H,x=new H,p=new st,S=new st,E=new st,w=new H,M=new H;function g(k,P,T){m.fromBufferAttribute(r,k),_.fromBufferAttribute(r,P),x.fromBufferAttribute(r,T),p.fromBufferAttribute(l,k),S.fromBufferAttribute(l,P),E.fromBufferAttribute(l,T),_.sub(m),x.sub(m),S.sub(p),E.sub(p);const B=1/(S.x*E.y-E.x*S.y);isFinite(B)&&(w.copy(_).multiplyScalar(E.y).addScaledVector(x,-S.y).multiplyScalar(B),M.copy(x).multiplyScalar(S.x).addScaledVector(_,-E.x).multiplyScalar(B),d[k].add(w),d[P].add(w),d[T].add(w),f[k].add(M),f[P].add(M),f[T].add(M))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let k=0,P=C.length;k<P;++k){const T=C[k],B=T.start,Y=T.count;for(let Q=B,ie=B+Y;Q<ie;Q+=3)g(e.getX(Q+0),e.getX(Q+1),e.getX(Q+2))}const R=new H,A=new H,F=new H,L=new H;function I(k){F.fromBufferAttribute(a,k),L.copy(F);const P=d[k];R.copy(P),R.sub(F.multiplyScalar(F.dot(P))).normalize(),A.crossVectors(L,P);const B=A.dot(f[k])<0?-1:1;u.setXYZW(k,R.x,R.y,R.z,B)}for(let k=0,P=C.length;k<P;++k){const T=C[k],B=T.start,Y=T.count;for(let Q=B,ie=B+Y;Q<ie;Q+=3)I(e.getX(Q+0)),I(e.getX(Q+1)),I(e.getX(Q+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ti(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let p=0,S=r.count;p<S;p++)r.setXYZ(p,0,0,0);const a=new H,l=new H,u=new H,d=new H,f=new H,m=new H,_=new H,x=new H;if(e)for(let p=0,S=e.count;p<S;p+=3){const E=e.getX(p+0),w=e.getX(p+1),M=e.getX(p+2);a.fromBufferAttribute(t,E),l.fromBufferAttribute(t,w),u.fromBufferAttribute(t,M),_.subVectors(u,l),x.subVectors(a,l),_.cross(x),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,M),d.add(_),f.add(_),m.add(_),r.setXYZ(E,d.x,d.y,d.z),r.setXYZ(w,f.x,f.y,f.z),r.setXYZ(M,m.x,m.y,m.z)}else for(let p=0,S=t.count;p<S;p+=3)a.fromBufferAttribute(t,p+0),l.fromBufferAttribute(t,p+1),u.fromBufferAttribute(t,p+2),_.subVectors(u,l),x.subVectors(a,l),_.cross(x),r.setXYZ(p+0,_.x,_.y,_.z),r.setXYZ(p+1,_.x,_.y,_.z),r.setXYZ(p+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(d,f){const m=d.array,_=d.itemSize,x=d.normalized,p=new m.constructor(f.length*_);let S=0,E=0;for(let w=0,M=f.length;w<M;w++){d.isInterleavedBufferAttribute?S=f[w]*d.data.stride+d.offset:S=f[w]*_;for(let g=0;g<_;g++)p[E++]=m[S++]}return new Ti(p,_,x)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new on,r=this.index.array,a=this.attributes;for(const d in a){const f=a[d],m=e(f,r);t.setAttribute(d,m)}const l=this.morphAttributes;for(const d in l){const f=[],m=l[d];for(let _=0,x=m.length;_<x;_++){const p=m[_],S=e(p,r);f.push(S)}t.morphAttributes[d]=f}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,f=u.length;d<f;d++){const m=u[d];t.addGroup(m.start,m.count,m.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const m in f)f[m]!==void 0&&(e[m]=f[m]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const f in r){const m=r[f];e.data.attributes[f]=m.toJSON(e.data)}const a={};let l=!1;for(const f in this.morphAttributes){const m=this.morphAttributes[f],_=[];for(let x=0,p=m.length;x<p;x++){const S=m[x];_.push(S.toJSON(e.data))}_.length>0&&(a[f]=_,l=!0)}l&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const a=e.attributes;for(const m in a){const _=a[m];this.setAttribute(m,_.clone(t))}const l=e.morphAttributes;for(const m in l){const _=[],x=l[m];for(let p=0,S=x.length;p<S;p++)_.push(x[p].clone(t));this.morphAttributes[m]=_}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let m=0,_=u.length;m<_;m++){const x=u[m];this.addGroup(x.start,x.count,x.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qm=new kt,ns=new pc,Ll=new pa,Jm=new H,Dl=new H,Il=new H,Ul=new H,Sd=new H,Fl=new H,eg=new H,Ol=new H;class vt extends sn{constructor(e=new on,t=new ua){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const r=this.geometry,a=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(a,e);const d=this.morphTargetInfluences;if(l&&d){Fl.set(0,0,0);for(let f=0,m=l.length;f<m;f++){const _=d[f],x=l[f];_!==0&&(Sd.fromBufferAttribute(x,e),u?Fl.addScaledVector(Sd,_):Fl.addScaledVector(Sd.sub(t),_))}t.add(Fl)}return t}raycast(e,t){const r=this.geometry,a=this.material,l=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Ll.copy(r.boundingSphere),Ll.applyMatrix4(l),ns.copy(e.ray).recast(e.near),!(Ll.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Ll,Jm)===null||ns.origin.distanceToSquared(Jm)>(e.far-e.near)**2))&&(Qm.copy(l).invert(),ns.copy(e.ray).applyMatrix4(Qm),!(r.boundingBox!==null&&ns.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,r){let a;const l=this.geometry,u=this.material,d=l.index,f=l.attributes.position,m=l.attributes.uv,_=l.attributes.uv1,x=l.attributes.normal,p=l.groups,S=l.drawRange;if(d!==null)if(Array.isArray(u))for(let E=0,w=p.length;E<w;E++){const M=p[E],g=u[M.materialIndex],C=Math.max(M.start,S.start),R=Math.min(d.count,Math.min(M.start+M.count,S.start+S.count));for(let A=C,F=R;A<F;A+=3){const L=d.getX(A),I=d.getX(A+1),k=d.getX(A+2);a=kl(this,g,e,r,m,_,x,L,I,k),a&&(a.faceIndex=Math.floor(A/3),a.face.materialIndex=M.materialIndex,t.push(a))}}else{const E=Math.max(0,S.start),w=Math.min(d.count,S.start+S.count);for(let M=E,g=w;M<g;M+=3){const C=d.getX(M),R=d.getX(M+1),A=d.getX(M+2);a=kl(this,u,e,r,m,_,x,C,R,A),a&&(a.faceIndex=Math.floor(M/3),t.push(a))}}else if(f!==void 0)if(Array.isArray(u))for(let E=0,w=p.length;E<w;E++){const M=p[E],g=u[M.materialIndex],C=Math.max(M.start,S.start),R=Math.min(f.count,Math.min(M.start+M.count,S.start+S.count));for(let A=C,F=R;A<F;A+=3){const L=A,I=A+1,k=A+2;a=kl(this,g,e,r,m,_,x,L,I,k),a&&(a.faceIndex=Math.floor(A/3),a.face.materialIndex=M.materialIndex,t.push(a))}}else{const E=Math.max(0,S.start),w=Math.min(f.count,S.start+S.count);for(let M=E,g=w;M<g;M+=3){const C=M,R=M+1,A=M+2;a=kl(this,u,e,r,m,_,x,C,R,A),a&&(a.faceIndex=Math.floor(M/3),t.push(a))}}}}function Wx(s,e,t,r,a,l,u,d){let f;if(e.side===Ln?f=r.intersectTriangle(u,l,a,!0,d):f=r.intersectTriangle(a,l,u,e.side===Or,d),f===null)return null;Ol.copy(d),Ol.applyMatrix4(s.matrixWorld);const m=t.ray.origin.distanceTo(Ol);return m<t.near||m>t.far?null:{distance:m,point:Ol.clone(),object:s}}function kl(s,e,t,r,a,l,u,d,f,m){s.getVertexPosition(d,Dl),s.getVertexPosition(f,Il),s.getVertexPosition(m,Ul);const _=Wx(s,e,t,r,Dl,Il,Ul,eg);if(_){const x=new H;ui.getBarycoord(eg,Dl,Il,Ul,x),a&&(_.uv=ui.getInterpolatedAttribute(a,d,f,m,x,new st)),l&&(_.uv1=ui.getInterpolatedAttribute(l,d,f,m,x,new st)),u&&(_.normal=ui.getInterpolatedAttribute(u,d,f,m,x,new H),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const p={a:d,b:f,c:m,normal:new H,materialIndex:0};ui.getNormal(Dl,Il,Ul,p.normal),_.face=p,_.barycoord=x}return _}class ms extends on{constructor(e=1,t=1,r=1,a=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:a,heightSegments:l,depthSegments:u};const d=this;a=Math.floor(a),l=Math.floor(l),u=Math.floor(u);const f=[],m=[],_=[],x=[];let p=0,S=0;E("z","y","x",-1,-1,r,t,e,u,l,0),E("z","y","x",1,-1,r,t,-e,u,l,1),E("x","z","y",1,1,e,r,t,a,u,2),E("x","z","y",1,-1,e,r,-t,a,u,3),E("x","y","z",1,-1,e,t,r,a,l,4),E("x","y","z",-1,-1,e,t,-r,a,l,5),this.setIndex(f),this.setAttribute("position",new Lt(m,3)),this.setAttribute("normal",new Lt(_,3)),this.setAttribute("uv",new Lt(x,2));function E(w,M,g,C,R,A,F,L,I,k,P){const T=A/I,B=F/k,Y=A/2,Q=F/2,ie=L/2,he=I+1,le=k+1;let fe=0,V=0;const ue=new H;for(let re=0;re<le;re++){const U=re*B-Q;for(let X=0;X<he;X++){const pe=X*T-Y;ue[w]=pe*C,ue[M]=U*R,ue[g]=ie,m.push(ue.x,ue.y,ue.z),ue[w]=0,ue[M]=0,ue[g]=L>0?1:-1,_.push(ue.x,ue.y,ue.z),x.push(X/I),x.push(1-re/k),fe+=1}}for(let re=0;re<k;re++)for(let U=0;U<I;U++){const X=p+U+he*re,pe=p+U+he*(re+1),G=p+(U+1)+he*(re+1),ce=p+(U+1)+he*re;f.push(X,pe,ce),f.push(pe,G,ce),V+=6}d.addGroup(S,V,P),S+=V,p+=fe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ms(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function po(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const a=s[t][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=a.clone():Array.isArray(a)?e[t][r]=a.slice():e[t][r]=a}}return e}function Cn(s){const e={};for(let t=0;t<s.length;t++){const r=po(s[t]);for(const a in r)e[a]=r[a]}return e}function Xx(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function w_(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}const $x={clone:po,merge:Cn};var Yx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zr extends Ui{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yx,this.fragmentShader=qx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=po(e.uniforms),this.uniformsGroups=Xx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const u=this.uniforms[a].value;u&&u.isTexture?t.uniforms[a]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[a]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[a]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[a]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[a]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[a]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[a]={type:"m4",value:u.toArray()}:t.uniforms[a]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class T_ extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=nr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Lr=new H,tg=new st,ng=new st;class Qn extends T_{constructor(e=50,t=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=bh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bh*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Lr.x,Lr.y).multiplyScalar(-e/Lr.z),Lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Lr.x,Lr.y).multiplyScalar(-e/Lr.z)}getViewSize(e,t){return this.getViewBounds(e,tg,ng),t.subVectors(ng,tg)}setViewOffset(e,t,r,a,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(aa*.5*this.fov)/this.zoom,r=2*t,a=this.aspect*r,l=-.5*a;const u=this.view;if(this.view!==null&&this.view.enabled){const f=u.fullWidth,m=u.fullHeight;l+=u.offsetX*a/f,t-=u.offsetY*r/m,a*=u.width/f,r*=u.height/m}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+a,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Zs=-90,Qs=1;class Kx extends sn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Qn(Zs,Qs,e,t);a.layers=this.layers,this.add(a);const l=new Qn(Zs,Qs,e,t);l.layers=this.layers,this.add(l);const u=new Qn(Zs,Qs,e,t);u.layers=this.layers,this.add(u);const d=new Qn(Zs,Qs,e,t);d.layers=this.layers,this.add(d);const f=new Qn(Zs,Qs,e,t);f.layers=this.layers,this.add(f);const m=new Qn(Zs,Qs,e,t);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,a,l,u,d,f]=t;for(const m of t)this.remove(m);if(e===nr)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===ac)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of t)this.add(m),m.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,d,f,m,_]=this.children,x=e.getRenderTarget(),p=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const w=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,a),e.render(t,l),e.setRenderTarget(r,1,a),e.render(t,u),e.setRenderTarget(r,2,a),e.render(t,d),e.setRenderTarget(r,3,a),e.render(t,f),e.setRenderTarget(r,4,a),e.render(t,m),r.texture.generateMipmaps=w,e.setRenderTarget(r,5,a),e.render(t,_),e.setRenderTarget(x,p,S),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class A_ extends Dn{constructor(e,t,r,a,l,u,d,f,m,_){e=e!==void 0?e:[],t=t!==void 0?t:co,super(e,t,r,a,l,u,d,f,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zx extends fs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},a=[r,r,r,r,r,r];this.texture=new A_(a,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ii}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new ms(5,5,5),l=new zr({name:"CubemapFromEquirect",uniforms:po(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Ln,blending:Ur});l.uniforms.tEquirect.value=t;const u=new vt(a,l),d=t.minFilter;return t.minFilter===us&&(t.minFilter=Ii),new Kx(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,r,a){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,a);e.setRenderTarget(l)}}const Md=new H,Qx=new H,Jx=new dt;class Dr{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,a){return this.normal.set(e,t,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const a=Md.subVectors(r,t).cross(Qx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(Md),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/a;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||Jx.getNormalMatrix(e),a=this.coplanarPoint(Md).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const is=new pa,zl=new H;class Hh{constructor(e=new Dr,t=new Dr,r=new Dr,a=new Dr,l=new Dr,u=new Dr){this.planes=[e,t,r,a,l,u]}set(e,t,r,a,l,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(a),d[4].copy(l),d[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=nr){const r=this.planes,a=e.elements,l=a[0],u=a[1],d=a[2],f=a[3],m=a[4],_=a[5],x=a[6],p=a[7],S=a[8],E=a[9],w=a[10],M=a[11],g=a[12],C=a[13],R=a[14],A=a[15];if(r[0].setComponents(f-l,p-m,M-S,A-g).normalize(),r[1].setComponents(f+l,p+m,M+S,A+g).normalize(),r[2].setComponents(f+u,p+_,M+E,A+C).normalize(),r[3].setComponents(f-u,p-_,M-E,A-C).normalize(),r[4].setComponents(f-d,p-x,M-w,A-R).normalize(),t===nr)r[5].setComponents(f+d,p+x,M+w,A+R).normalize();else if(t===ac)r[5].setComponents(d,x,w,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){return is.center.set(0,0,0),is.radius=.7071067811865476,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){const t=this.planes,r=e.center,a=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const a=t[r];if(zl.x=a.normal.x>0?e.max.x:e.min.x,zl.y=a.normal.y>0?e.max.y:e.min.y,zl.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(zl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function b_(){let s=null,e=!1,t=null,r=null;function a(l,u){t(l,u),r=s.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(a),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function ey(s){const e=new WeakMap;function t(d,f){const m=d.array,_=d.usage,x=m.byteLength,p=s.createBuffer();s.bindBuffer(f,p),s.bufferData(f,m,_),d.onUploadCallback();let S;if(m instanceof Float32Array)S=s.FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?S=s.HALF_FLOAT:S=s.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=s.SHORT;else if(m instanceof Uint32Array)S=s.UNSIGNED_INT;else if(m instanceof Int32Array)S=s.INT;else if(m instanceof Int8Array)S=s.BYTE;else if(m instanceof Uint8Array)S=s.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:p,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:x}}function r(d,f,m){const _=f.array,x=f.updateRanges;if(s.bindBuffer(m,d),x.length===0)s.bufferSubData(m,0,_);else{x.sort((S,E)=>S.start-E.start);let p=0;for(let S=1;S<x.length;S++){const E=x[p],w=x[S];w.start<=E.start+E.count+1?E.count=Math.max(E.count,w.start+w.count-E.start):(++p,x[p]=w)}x.length=p+1;for(let S=0,E=x.length;S<E;S++){const w=x[S];s.bufferSubData(m,w.start*_.BYTES_PER_ELEMENT,_,w.start,w.count)}f.clearUpdateRanges()}f.onUploadCallback()}function a(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const f=e.get(d);f&&(s.deleteBuffer(f.buffer),e.delete(d))}function u(d,f){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=e.get(d);(!_||_.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,t(d,f));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,d,f),m.version=d.version}}return{get:a,remove:l,update:u}}class ma extends on{constructor(e=1,t=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:a};const l=e/2,u=t/2,d=Math.floor(r),f=Math.floor(a),m=d+1,_=f+1,x=e/d,p=t/f,S=[],E=[],w=[],M=[];for(let g=0;g<_;g++){const C=g*p-u;for(let R=0;R<m;R++){const A=R*x-l;E.push(A,-C,0),w.push(0,0,1),M.push(R/d),M.push(1-g/f)}}for(let g=0;g<f;g++)for(let C=0;C<d;C++){const R=C+m*g,A=C+m*(g+1),F=C+1+m*(g+1),L=C+1+m*g;S.push(R,A,L),S.push(A,F,L)}this.setIndex(S),this.setAttribute("position",new Lt(E,3)),this.setAttribute("normal",new Lt(w,3)),this.setAttribute("uv",new Lt(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ma(e.width,e.height,e.widthSegments,e.heightSegments)}}var ty=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ny=`#ifdef USE_ALPHAHASH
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
#endif`,iy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ry=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,oy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ay=`#ifdef USE_AOMAP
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
#endif`,ly=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cy=`#ifdef USE_BATCHING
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
#endif`,uy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,py=`#ifdef USE_IRIDESCENCE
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
#endif`,my=`#ifdef USE_BUMPMAP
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
#endif`,gy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_y=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,My=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ey=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wy=`#define PI 3.141592653589793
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
} // validated`,Ty=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ay=`vec3 transformedNormal = objectNormal;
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
#endif`,by=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ry=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Py=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ny="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ly=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dy=`#ifdef USE_ENVMAP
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
#endif`,Iy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Uy=`#ifdef USE_ENVMAP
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
#endif`,Fy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Oy=`#ifdef USE_ENVMAP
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
#endif`,ky=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,By=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hy=`#ifdef USE_GRADIENTMAP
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
}`,Vy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xy=`uniform bool receiveShadow;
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
#endif`,$y=`#ifdef USE_ENVMAP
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
#endif`,Yy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ky=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qy=`PhysicalMaterial material;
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
#endif`,Jy=`struct PhysicalMaterial {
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
}`,eS=`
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
#endif`,tS=`#if defined( RE_IndirectDiffuse )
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
#endif`,nS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iS=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rS=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oS=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,aS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uS=`#if defined( USE_POINTS_UV )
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
#endif`,dS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gS=`#ifdef USE_MORPHTARGETS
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
#endif`,_S=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,SS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,MS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ES=`#ifdef USE_NORMALMAP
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
#endif`,wS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,TS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,AS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,RS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,CS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,PS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,NS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,LS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,DS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,IS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,US=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,FS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,OS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zS=`float getShadowMask() {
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
}`,BS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jS=`#ifdef USE_SKINNING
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
#endif`,HS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,VS=`#ifdef USE_SKINNING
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
#endif`,GS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,WS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,XS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$S=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,YS=`#ifdef USE_TRANSMISSION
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
#endif`,qS=`#ifdef USE_TRANSMISSION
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
#endif`,KS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,QS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const eM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tM=`uniform sampler2D t2D;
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
}`,nM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oM=`#include <common>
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
}`,aM=`#if DEPTH_PACKING == 3200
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
}`,lM=`#define DISTANCE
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
}`,cM=`#define DISTANCE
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
}`,uM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hM=`uniform float scale;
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
}`,fM=`uniform vec3 diffuse;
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
}`,pM=`#include <common>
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
}`,mM=`uniform vec3 diffuse;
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
}`,gM=`#define LAMBERT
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
}`,_M=`#define LAMBERT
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
}`,vM=`#define MATCAP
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
}`,xM=`#define MATCAP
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
}`,yM=`#define NORMAL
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
}`,SM=`#define NORMAL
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
}`,MM=`#define PHONG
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
}`,EM=`#define PHONG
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
}`,wM=`#define STANDARD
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
}`,TM=`#define STANDARD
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
}`,AM=`#define TOON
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
}`,bM=`#define TOON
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
}`,RM=`uniform float size;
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
}`,CM=`uniform vec3 diffuse;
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
}`,PM=`#include <common>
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
}`,NM=`uniform vec3 color;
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
}`,LM=`uniform float rotation;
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
}`,DM=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:ty,alphahash_pars_fragment:ny,alphamap_fragment:iy,alphamap_pars_fragment:ry,alphatest_fragment:sy,alphatest_pars_fragment:oy,aomap_fragment:ay,aomap_pars_fragment:ly,batching_pars_vertex:cy,batching_vertex:uy,begin_vertex:dy,beginnormal_vertex:hy,bsdfs:fy,iridescence_fragment:py,bumpmap_pars_fragment:my,clipping_planes_fragment:gy,clipping_planes_pars_fragment:_y,clipping_planes_pars_vertex:vy,clipping_planes_vertex:xy,color_fragment:yy,color_pars_fragment:Sy,color_pars_vertex:My,color_vertex:Ey,common:wy,cube_uv_reflection_fragment:Ty,defaultnormal_vertex:Ay,displacementmap_pars_vertex:by,displacementmap_vertex:Ry,emissivemap_fragment:Cy,emissivemap_pars_fragment:Py,colorspace_fragment:Ny,colorspace_pars_fragment:Ly,envmap_fragment:Dy,envmap_common_pars_fragment:Iy,envmap_pars_fragment:Uy,envmap_pars_vertex:Fy,envmap_physical_pars_fragment:$y,envmap_vertex:Oy,fog_vertex:ky,fog_pars_vertex:zy,fog_fragment:By,fog_pars_fragment:jy,gradientmap_pars_fragment:Hy,lightmap_pars_fragment:Vy,lights_lambert_fragment:Gy,lights_lambert_pars_fragment:Wy,lights_pars_begin:Xy,lights_toon_fragment:Yy,lights_toon_pars_fragment:qy,lights_phong_fragment:Ky,lights_phong_pars_fragment:Zy,lights_physical_fragment:Qy,lights_physical_pars_fragment:Jy,lights_fragment_begin:eS,lights_fragment_maps:tS,lights_fragment_end:nS,logdepthbuf_fragment:iS,logdepthbuf_pars_fragment:rS,logdepthbuf_pars_vertex:sS,logdepthbuf_vertex:oS,map_fragment:aS,map_pars_fragment:lS,map_particle_fragment:cS,map_particle_pars_fragment:uS,metalnessmap_fragment:dS,metalnessmap_pars_fragment:hS,morphinstance_vertex:fS,morphcolor_vertex:pS,morphnormal_vertex:mS,morphtarget_pars_vertex:gS,morphtarget_vertex:_S,normal_fragment_begin:vS,normal_fragment_maps:xS,normal_pars_fragment:yS,normal_pars_vertex:SS,normal_vertex:MS,normalmap_pars_fragment:ES,clearcoat_normal_fragment_begin:wS,clearcoat_normal_fragment_maps:TS,clearcoat_pars_fragment:AS,iridescence_pars_fragment:bS,opaque_fragment:RS,packing:CS,premultiplied_alpha_fragment:PS,project_vertex:NS,dithering_fragment:LS,dithering_pars_fragment:DS,roughnessmap_fragment:IS,roughnessmap_pars_fragment:US,shadowmap_pars_fragment:FS,shadowmap_pars_vertex:OS,shadowmap_vertex:kS,shadowmask_pars_fragment:zS,skinbase_vertex:BS,skinning_pars_vertex:jS,skinning_vertex:HS,skinnormal_vertex:VS,specularmap_fragment:GS,specularmap_pars_fragment:WS,tonemapping_fragment:XS,tonemapping_pars_fragment:$S,transmission_fragment:YS,transmission_pars_fragment:qS,uv_pars_fragment:KS,uv_pars_vertex:ZS,uv_vertex:QS,worldpos_vertex:JS,background_vert:eM,background_frag:tM,backgroundCube_vert:nM,backgroundCube_frag:iM,cube_vert:rM,cube_frag:sM,depth_vert:oM,depth_frag:aM,distanceRGBA_vert:lM,distanceRGBA_frag:cM,equirect_vert:uM,equirect_frag:dM,linedashed_vert:hM,linedashed_frag:fM,meshbasic_vert:pM,meshbasic_frag:mM,meshlambert_vert:gM,meshlambert_frag:_M,meshmatcap_vert:vM,meshmatcap_frag:xM,meshnormal_vert:yM,meshnormal_frag:SM,meshphong_vert:MM,meshphong_frag:EM,meshphysical_vert:wM,meshphysical_frag:TM,meshtoon_vert:AM,meshtoon_frag:bM,points_vert:RM,points_frag:CM,shadow_vert:PM,shadow_frag:NM,sprite_vert:LM,sprite_frag:DM},Le={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Di={basic:{uniforms:Cn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:Cn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new at(0)}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:Cn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:Cn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:Cn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new at(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:Cn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:Cn([Le.points,Le.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:Cn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:Cn([Le.common,Le.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:Cn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:Cn([Le.sprite,Le.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distanceRGBA:{uniforms:Cn([Le.common,Le.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distanceRGBA_vert,fragmentShader:ht.distanceRGBA_frag},shadow:{uniforms:Cn([Le.lights,Le.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Di.physical={uniforms:Cn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};const Bl={r:0,b:0,g:0},rs=new Ai,IM=new kt;function UM(s,e,t,r,a,l,u){const d=new at(0);let f=l===!0?0:1,m,_,x=null,p=0,S=null;function E(C){let R=C.isScene===!0?C.background:null;return R&&R.isTexture&&(R=(C.backgroundBlurriness>0?t:e).get(R)),R}function w(C){let R=!1;const A=E(C);A===null?g(d,f):A&&A.isColor&&(g(A,1),R=!0);const F=s.xr.getEnvironmentBlendMode();F==="additive"?r.buffers.color.setClear(0,0,0,1,u):F==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||R)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(C,R){const A=E(R);A&&(A.isCubeTexture||A.mapping===hc)?(_===void 0&&(_=new vt(new ms(1,1,1),new zr({name:"BackgroundCubeMaterial",uniforms:po(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(F,L,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(_)),rs.copy(R.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),_.material.uniforms.envMap.value=A,_.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(IM.makeRotationFromEuler(rs)),_.material.toneMapped=Et.getTransfer(A.colorSpace)!==Dt,(x!==A||p!==A.version||S!==s.toneMapping)&&(_.material.needsUpdate=!0,x=A,p=A.version,S=s.toneMapping),_.layers.enableAll(),C.unshift(_,_.geometry,_.material,0,0,null)):A&&A.isTexture&&(m===void 0&&(m=new vt(new ma(2,2),new zr({name:"BackgroundMaterial",uniforms:po(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Or,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(m)),m.material.uniforms.t2D.value=A,m.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,m.material.toneMapped=Et.getTransfer(A.colorSpace)!==Dt,A.matrixAutoUpdate===!0&&A.updateMatrix(),m.material.uniforms.uvTransform.value.copy(A.matrix),(x!==A||p!==A.version||S!==s.toneMapping)&&(m.material.needsUpdate=!0,x=A,p=A.version,S=s.toneMapping),m.layers.enableAll(),C.unshift(m,m.geometry,m.material,0,0,null))}function g(C,R){C.getRGB(Bl,w_(s)),r.buffers.color.setClear(Bl.r,Bl.g,Bl.b,R,u)}return{getClearColor:function(){return d},setClearColor:function(C,R=1){d.set(C),f=R,g(d,f)},getClearAlpha:function(){return f},setClearAlpha:function(C){f=C,g(d,f)},render:w,addToRenderList:M}}function FM(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},a=p(null);let l=a,u=!1;function d(T,B,Y,Q,ie){let he=!1;const le=x(Q,Y,B);l!==le&&(l=le,m(l.object)),he=S(T,Q,Y,ie),he&&E(T,Q,Y,ie),ie!==null&&e.update(ie,s.ELEMENT_ARRAY_BUFFER),(he||u)&&(u=!1,A(T,B,Y,Q),ie!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function f(){return s.createVertexArray()}function m(T){return s.bindVertexArray(T)}function _(T){return s.deleteVertexArray(T)}function x(T,B,Y){const Q=Y.wireframe===!0;let ie=r[T.id];ie===void 0&&(ie={},r[T.id]=ie);let he=ie[B.id];he===void 0&&(he={},ie[B.id]=he);let le=he[Q];return le===void 0&&(le=p(f()),he[Q]=le),le}function p(T){const B=[],Y=[],Q=[];for(let ie=0;ie<t;ie++)B[ie]=0,Y[ie]=0,Q[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:Y,attributeDivisors:Q,object:T,attributes:{},index:null}}function S(T,B,Y,Q){const ie=l.attributes,he=B.attributes;let le=0;const fe=Y.getAttributes();for(const V in fe)if(fe[V].location>=0){const re=ie[V];let U=he[V];if(U===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(U=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(U=T.instanceColor)),re===void 0||re.attribute!==U||U&&re.data!==U.data)return!0;le++}return l.attributesNum!==le||l.index!==Q}function E(T,B,Y,Q){const ie={},he=B.attributes;let le=0;const fe=Y.getAttributes();for(const V in fe)if(fe[V].location>=0){let re=he[V];re===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(re=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(re=T.instanceColor));const U={};U.attribute=re,re&&re.data&&(U.data=re.data),ie[V]=U,le++}l.attributes=ie,l.attributesNum=le,l.index=Q}function w(){const T=l.newAttributes;for(let B=0,Y=T.length;B<Y;B++)T[B]=0}function M(T){g(T,0)}function g(T,B){const Y=l.newAttributes,Q=l.enabledAttributes,ie=l.attributeDivisors;Y[T]=1,Q[T]===0&&(s.enableVertexAttribArray(T),Q[T]=1),ie[T]!==B&&(s.vertexAttribDivisor(T,B),ie[T]=B)}function C(){const T=l.newAttributes,B=l.enabledAttributes;for(let Y=0,Q=B.length;Y<Q;Y++)B[Y]!==T[Y]&&(s.disableVertexAttribArray(Y),B[Y]=0)}function R(T,B,Y,Q,ie,he,le){le===!0?s.vertexAttribIPointer(T,B,Y,ie,he):s.vertexAttribPointer(T,B,Y,Q,ie,he)}function A(T,B,Y,Q){w();const ie=Q.attributes,he=Y.getAttributes(),le=B.defaultAttributeValues;for(const fe in he){const V=he[fe];if(V.location>=0){let ue=ie[fe];if(ue===void 0&&(fe==="instanceMatrix"&&T.instanceMatrix&&(ue=T.instanceMatrix),fe==="instanceColor"&&T.instanceColor&&(ue=T.instanceColor)),ue!==void 0){const re=ue.normalized,U=ue.itemSize,X=e.get(ue);if(X===void 0)continue;const pe=X.buffer,G=X.type,ce=X.bytesPerElement,me=G===s.INT||G===s.UNSIGNED_INT||ue.gpuType===Uh;if(ue.isInterleavedBufferAttribute){const te=ue.data,_e=te.stride,ye=ue.offset;if(te.isInstancedInterleavedBuffer){for(let De=0;De<V.locationSize;De++)g(V.location+De,te.meshPerAttribute);T.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let De=0;De<V.locationSize;De++)M(V.location+De);s.bindBuffer(s.ARRAY_BUFFER,pe);for(let De=0;De<V.locationSize;De++)R(V.location+De,U/V.locationSize,G,re,_e*ce,(ye+U/V.locationSize*De)*ce,me)}else{if(ue.isInstancedBufferAttribute){for(let te=0;te<V.locationSize;te++)g(V.location+te,ue.meshPerAttribute);T.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let te=0;te<V.locationSize;te++)M(V.location+te);s.bindBuffer(s.ARRAY_BUFFER,pe);for(let te=0;te<V.locationSize;te++)R(V.location+te,U/V.locationSize,G,re,U*ce,U/V.locationSize*te*ce,me)}}else if(le!==void 0){const re=le[fe];if(re!==void 0)switch(re.length){case 2:s.vertexAttrib2fv(V.location,re);break;case 3:s.vertexAttrib3fv(V.location,re);break;case 4:s.vertexAttrib4fv(V.location,re);break;default:s.vertexAttrib1fv(V.location,re)}}}}C()}function F(){k();for(const T in r){const B=r[T];for(const Y in B){const Q=B[Y];for(const ie in Q)_(Q[ie].object),delete Q[ie];delete B[Y]}delete r[T]}}function L(T){if(r[T.id]===void 0)return;const B=r[T.id];for(const Y in B){const Q=B[Y];for(const ie in Q)_(Q[ie].object),delete Q[ie];delete B[Y]}delete r[T.id]}function I(T){for(const B in r){const Y=r[B];if(Y[T.id]===void 0)continue;const Q=Y[T.id];for(const ie in Q)_(Q[ie].object),delete Q[ie];delete Y[T.id]}}function k(){P(),u=!0,l!==a&&(l=a,m(l.object))}function P(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:d,reset:k,resetDefaultState:P,dispose:F,releaseStatesOfGeometry:L,releaseStatesOfProgram:I,initAttributes:w,enableAttribute:M,disableUnusedAttributes:C}}function OM(s,e,t){let r;function a(m){r=m}function l(m,_){s.drawArrays(r,m,_),t.update(_,r,1)}function u(m,_,x){x!==0&&(s.drawArraysInstanced(r,m,_,x),t.update(_,r,x))}function d(m,_,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,_,0,x);let S=0;for(let E=0;E<x;E++)S+=_[E];t.update(S,r,1)}function f(m,_,x,p){if(x===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<m.length;E++)u(m[E],_[E],p[E]);else{S.multiDrawArraysInstancedWEBGL(r,m,0,_,0,p,0,x);let E=0;for(let w=0;w<x;w++)E+=_[w]*p[w];t.update(E,r,1)}}this.setMode=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function kM(s,e,t,r){let a;function l(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");a=s.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function u(I){return!(I!==Mi&&r.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(I){const k=I===da&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==sr&&r.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==tr&&!k)}function f(I){if(I==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=t.precision!==void 0?t.precision:"highp";const _=f(m);_!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const x=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),M=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),C=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),R=s.getParameter(s.MAX_VARYING_VECTORS),A=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),F=E>0,L=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:f,textureFormatReadable:u,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:x,reverseDepthBuffer:p,maxTextures:S,maxVertexTextures:E,maxTextureSize:w,maxCubemapSize:M,maxAttributes:g,maxVertexUniforms:C,maxVaryings:R,maxFragmentUniforms:A,vertexTextures:F,maxSamples:L}}function zM(s){const e=this;let t=null,r=0,a=!1,l=!1;const u=new Dr,d=new dt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(x,p){const S=x.length!==0||p||r!==0||a;return a=p,r=x.length,S},this.beginShadows=function(){l=!0,_(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(x,p){t=_(x,p,0)},this.setState=function(x,p,S){const E=x.clippingPlanes,w=x.clipIntersection,M=x.clipShadows,g=s.get(x);if(!a||E===null||E.length===0||l&&!M)l?_(null):m();else{const C=l?0:r,R=C*4;let A=g.clippingState||null;f.value=A,A=_(E,p,R,S);for(let F=0;F!==R;++F)A[F]=t[F];g.clippingState=A,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=C}};function m(){f.value!==t&&(f.value=t,f.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function _(x,p,S,E){const w=x!==null?x.length:0;let M=null;if(w!==0){if(M=f.value,E!==!0||M===null){const g=S+w*4,C=p.matrixWorldInverse;d.getNormalMatrix(C),(M===null||M.length<g)&&(M=new Float32Array(g));for(let R=0,A=S;R!==w;++R,A+=4)u.copy(x[R]).applyMatrix4(C,d),u.normal.toArray(M,A),M[A+3]=u.constant}f.value=M,f.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,M}}function BM(s){let e=new WeakMap;function t(u,d){return d===Qd?u.mapping=co:d===Jd&&(u.mapping=uo),u}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===Qd||d===Jd)if(e.has(u)){const f=e.get(u).texture;return t(f,u.mapping)}else{const f=u.image;if(f&&f.height>0){const m=new Zx(f.height);return m.fromEquirectangularTexture(s,u),e.set(u,m),u.addEventListener("dispose",a),t(m.texture,u.mapping)}else return null}}return u}function a(u){const d=u.target;d.removeEventListener("dispose",a);const f=e.get(d);f!==void 0&&(e.delete(d),f.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class R_ extends T_{constructor(e=-1,t=1,r=1,a=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=a,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,a,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let l=r-e,u=r+e,d=a+t,f=a-t;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=m*this.view.offsetX,u=l+m*this.view.width,d-=_*this.view.offsetY,f=d-_*this.view.height}this.projectionMatrix.makeOrthographic(l,u,d,f,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const io=4,ig=[.125,.215,.35,.446,.526,.582],ls=20,Ed=new R_,rg=new at;let wd=null,Td=0,Ad=0,bd=!1;const os=(1+Math.sqrt(5))/2,Js=1/os,sg=[new H(-os,Js,0),new H(os,Js,0),new H(-Js,0,os),new H(Js,0,os),new H(0,os,-Js),new H(0,os,Js),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)];class Rh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,a=100){wd=this._renderer.getRenderTarget(),Td=this._renderer.getActiveCubeFace(),Ad=this._renderer.getActiveMipmapLevel(),bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,a,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ag(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wd,Td,Ad),this._renderer.xr.enabled=bd,e.scissorTest=!1,jl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===co||e.mapping===uo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wd=this._renderer.getRenderTarget(),Td=this._renderer.getActiveCubeFace(),Ad=this._renderer.getActiveMipmapLevel(),bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Ii,minFilter:Ii,generateMipmaps:!1,type:da,format:Mi,colorSpace:mo,depthBuffer:!1},a=og(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=og(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jM(l)),this._blurMaterial=HM(l,e,t)}return a}_compileMaterial(e){const t=new vt(this._lodPlanes[0],e);this._renderer.compile(t,Ed)}_sceneToCubeUV(e,t,r,a){const d=new Qn(90,1,t,r),f=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],_=this._renderer,x=_.autoClear,p=_.toneMapping;_.getClearColor(rg),_.toneMapping=Fr,_.autoClear=!1;const S=new ua({name:"PMREM.Background",side:Ln,depthWrite:!1,depthTest:!1}),E=new vt(new ms,S);let w=!1;const M=e.background;M?M.isColor&&(S.color.copy(M),e.background=null,w=!0):(S.color.copy(rg),w=!0);for(let g=0;g<6;g++){const C=g%3;C===0?(d.up.set(0,f[g],0),d.lookAt(m[g],0,0)):C===1?(d.up.set(0,0,f[g]),d.lookAt(0,m[g],0)):(d.up.set(0,f[g],0),d.lookAt(0,0,m[g]));const R=this._cubeSize;jl(a,C*R,g>2?R:0,R,R),_.setRenderTarget(a),w&&_.render(E,d),_.render(e,d)}E.geometry.dispose(),E.material.dispose(),_.toneMapping=p,_.autoClear=x,e.background=M}_textureToCubeUV(e,t){const r=this._renderer,a=e.mapping===co||e.mapping===uo;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=lg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ag());const l=a?this._cubemapMaterial:this._equirectMaterial,u=new vt(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=e;const f=this._cubeSize;jl(t,0,0,3*f,2*f),r.setRenderTarget(t),r.render(u,Ed)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let l=1;l<a;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=sg[(a-l-1)%sg.length];this._blur(e,l-1,l,u,d)}t.autoClear=r}_blur(e,t,r,a,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,a,"latitudinal",l),this._halfBlur(u,e,r,r,a,"longitudinal",l)}_halfBlur(e,t,r,a,l,u,d){const f=this._renderer,m=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,x=new vt(this._lodPlanes[a],m),p=m.uniforms,S=this._sizeLods[r]-1,E=isFinite(l)?Math.PI/(2*S):2*Math.PI/(2*ls-1),w=l/E,M=isFinite(l)?1+Math.floor(_*w):ls;M>ls&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${ls}`);const g=[];let C=0;for(let I=0;I<ls;++I){const k=I/w,P=Math.exp(-k*k/2);g.push(P),I===0?C+=P:I<M&&(C+=2*P)}for(let I=0;I<g.length;I++)g[I]=g[I]/C;p.envMap.value=e.texture,p.samples.value=M,p.weights.value=g,p.latitudinal.value=u==="latitudinal",d&&(p.poleAxis.value=d);const{_lodMax:R}=this;p.dTheta.value=E,p.mipInt.value=R-r;const A=this._sizeLods[a],F=3*A*(a>R-io?a-R+io:0),L=4*(this._cubeSize-A);jl(t,F,L,3*A,2*A),f.setRenderTarget(t),f.render(x,Ed)}}function jM(s){const e=[],t=[],r=[];let a=s;const l=s-io+1+ig.length;for(let u=0;u<l;u++){const d=Math.pow(2,a);t.push(d);let f=1/d;u>s-io?f=ig[u-s+io-1]:u===0&&(f=0),r.push(f);const m=1/(d-2),_=-m,x=1+m,p=[_,_,x,_,x,x,_,_,x,x,_,x],S=6,E=6,w=3,M=2,g=1,C=new Float32Array(w*E*S),R=new Float32Array(M*E*S),A=new Float32Array(g*E*S);for(let L=0;L<S;L++){const I=L%3*2/3-1,k=L>2?0:-1,P=[I,k,0,I+2/3,k,0,I+2/3,k+1,0,I,k,0,I+2/3,k+1,0,I,k+1,0];C.set(P,w*E*L),R.set(p,M*E*L);const T=[L,L,L,L,L,L];A.set(T,g*E*L)}const F=new on;F.setAttribute("position",new Ti(C,w)),F.setAttribute("uv",new Ti(R,M)),F.setAttribute("faceIndex",new Ti(A,g)),e.push(F),a>io&&a--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function og(s,e,t){const r=new fs(s,e,t);return r.texture.mapping=hc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function jl(s,e,t,r,a){s.viewport.set(e,t,r,a),s.scissor.set(e,t,r,a)}function HM(s,e,t){const r=new Float32Array(ls),a=new H(0,1,0);return new zr({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Vh(),fragmentShader:`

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
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function ag(){return new zr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vh(),fragmentShader:`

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
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function lg(){return new zr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function Vh(){return`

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
	`}function VM(s){let e=new WeakMap,t=null;function r(d){if(d&&d.isTexture){const f=d.mapping,m=f===Qd||f===Jd,_=f===co||f===uo;if(m||_){let x=e.get(d);const p=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return t===null&&(t=new Rh(s)),x=m?t.fromEquirectangular(d,x):t.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),x.texture;if(x!==void 0)return x.texture;{const S=d.image;return m&&S&&S.height>0||_&&S&&a(S)?(t===null&&(t=new Rh(s)),x=m?t.fromEquirectangular(d):t.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),d.addEventListener("dispose",l),x.texture):null}}}return d}function a(d){let f=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&f++;return f===m}function l(d){const f=d.target;f.removeEventListener("dispose",l);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:u}}function GM(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let a;switch(r){case"WEBGL_depth_texture":a=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=s.getExtension(r)}return e[r]=a,a}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const a=t(r);return a===null&&ra("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function WM(s,e,t,r){const a={},l=new WeakMap;function u(x){const p=x.target;p.index!==null&&e.remove(p.index);for(const E in p.attributes)e.remove(p.attributes[E]);for(const E in p.morphAttributes){const w=p.morphAttributes[E];for(let M=0,g=w.length;M<g;M++)e.remove(w[M])}p.removeEventListener("dispose",u),delete a[p.id];const S=l.get(p);S&&(e.remove(S),l.delete(p)),r.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function d(x,p){return a[p.id]===!0||(p.addEventListener("dispose",u),a[p.id]=!0,t.memory.geometries++),p}function f(x){const p=x.attributes;for(const E in p)e.update(p[E],s.ARRAY_BUFFER);const S=x.morphAttributes;for(const E in S){const w=S[E];for(let M=0,g=w.length;M<g;M++)e.update(w[M],s.ARRAY_BUFFER)}}function m(x){const p=[],S=x.index,E=x.attributes.position;let w=0;if(S!==null){const C=S.array;w=S.version;for(let R=0,A=C.length;R<A;R+=3){const F=C[R+0],L=C[R+1],I=C[R+2];p.push(F,L,L,I,I,F)}}else if(E!==void 0){const C=E.array;w=E.version;for(let R=0,A=C.length/3-1;R<A;R+=3){const F=R+0,L=R+1,I=R+2;p.push(F,L,L,I,I,F)}}else return;const M=new(__(p)?E_:M_)(p,1);M.version=w;const g=l.get(x);g&&e.remove(g),l.set(x,M)}function _(x){const p=l.get(x);if(p){const S=x.index;S!==null&&p.version<S.version&&m(x)}else m(x);return l.get(x)}return{get:d,update:f,getWireframeAttribute:_}}function XM(s,e,t){let r;function a(p){r=p}let l,u;function d(p){l=p.type,u=p.bytesPerElement}function f(p,S){s.drawElements(r,S,l,p*u),t.update(S,r,1)}function m(p,S,E){E!==0&&(s.drawElementsInstanced(r,S,l,p*u,E),t.update(S,r,E))}function _(p,S,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,l,p,0,E);let M=0;for(let g=0;g<E;g++)M+=S[g];t.update(M,r,1)}function x(p,S,E,w){if(E===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let g=0;g<p.length;g++)m(p[g]/u,S[g],w[g]);else{M.multiDrawElementsInstancedWEBGL(r,S,0,l,p,0,w,0,E);let g=0;for(let C=0;C<E;C++)g+=S[C]*w[C];t.update(g,r,1)}}this.setMode=a,this.setIndex=d,this.render=f,this.renderInstances=m,this.renderMultiDraw=_,this.renderMultiDrawInstances=x}function $M(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,d){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=d*(l/3);break;case s.LINES:t.lines+=d*(l/2);break;case s.LINE_STRIP:t.lines+=d*(l-1);break;case s.LINE_LOOP:t.lines+=d*l;break;case s.POINTS:t.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:r}}function YM(s,e,t){const r=new WeakMap,a=new Ut;function l(u,d,f){const m=u.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,x=_!==void 0?_.length:0;let p=r.get(d);if(p===void 0||p.count!==x){let T=function(){k.dispose(),r.delete(d),d.removeEventListener("dispose",T)};var S=T;p!==void 0&&p.texture.dispose();const E=d.morphAttributes.position!==void 0,w=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,g=d.morphAttributes.position||[],C=d.morphAttributes.normal||[],R=d.morphAttributes.color||[];let A=0;E===!0&&(A=1),w===!0&&(A=2),M===!0&&(A=3);let F=d.attributes.position.count*A,L=1;F>e.maxTextureSize&&(L=Math.ceil(F/e.maxTextureSize),F=e.maxTextureSize);const I=new Float32Array(F*L*4*x),k=new x_(I,F,L,x);k.type=tr,k.needsUpdate=!0;const P=A*4;for(let B=0;B<x;B++){const Y=g[B],Q=C[B],ie=R[B],he=F*L*4*B;for(let le=0;le<Y.count;le++){const fe=le*P;E===!0&&(a.fromBufferAttribute(Y,le),I[he+fe+0]=a.x,I[he+fe+1]=a.y,I[he+fe+2]=a.z,I[he+fe+3]=0),w===!0&&(a.fromBufferAttribute(Q,le),I[he+fe+4]=a.x,I[he+fe+5]=a.y,I[he+fe+6]=a.z,I[he+fe+7]=0),M===!0&&(a.fromBufferAttribute(ie,le),I[he+fe+8]=a.x,I[he+fe+9]=a.y,I[he+fe+10]=a.z,I[he+fe+11]=ie.itemSize===4?a.w:1)}}p={count:x,texture:k,size:new st(F,L)},r.set(d,p),d.addEventListener("dispose",T)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)f.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let E=0;for(let M=0;M<m.length;M++)E+=m[M];const w=d.morphTargetsRelative?1:1-E;f.getUniforms().setValue(s,"morphTargetBaseInfluence",w),f.getUniforms().setValue(s,"morphTargetInfluences",m)}f.getUniforms().setValue(s,"morphTargetsTexture",p.texture,t),f.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:l}}function qM(s,e,t,r){let a=new WeakMap;function l(f){const m=r.render.frame,_=f.geometry,x=e.get(f,_);if(a.get(x)!==m&&(e.update(x),a.set(x,m)),f.isInstancedMesh&&(f.hasEventListener("dispose",d)===!1&&f.addEventListener("dispose",d),a.get(f)!==m&&(t.update(f.instanceMatrix,s.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,s.ARRAY_BUFFER),a.set(f,m))),f.isSkinnedMesh){const p=f.skeleton;a.get(p)!==m&&(p.update(),a.set(p,m))}return x}function u(){a=new WeakMap}function d(f){const m=f.target;m.removeEventListener("dispose",d),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:l,dispose:u}}class C_ extends Dn{constructor(e,t,r,a,l,u,d,f,m,_=oo){if(_!==oo&&_!==fo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&_===oo&&(r=hs),r===void 0&&_===fo&&(r=ho),super(null,a,l,u,d,f,_,r,m),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=d!==void 0?d:wi,this.minFilter=f!==void 0?f:wi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const P_=new Dn,cg=new C_(1,1),N_=new x_,L_=new Ux,D_=new A_,ug=[],dg=[],hg=new Float32Array(16),fg=new Float32Array(9),pg=new Float32Array(4);function go(s,e,t){const r=s[0];if(r<=0||r>0)return s;const a=e*t;let l=ug[a];if(l===void 0&&(l=new Float32Array(a),ug[a]=l),e!==0){r.toArray(l,0);for(let u=1,d=0;u!==e;++u)d+=t,s[u].toArray(l,d)}return l}function an(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function ln(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function mc(s,e){let t=dg[e];t===void 0&&(t=new Int32Array(e),dg[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function KM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function ZM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;s.uniform2fv(this.addr,e),ln(t,e)}}function QM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;s.uniform3fv(this.addr,e),ln(t,e)}}function JM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;s.uniform4fv(this.addr,e),ln(t,e)}}function eE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(an(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(an(t,r))return;pg.set(r),s.uniformMatrix2fv(this.addr,!1,pg),ln(t,r)}}function tE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(an(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(an(t,r))return;fg.set(r),s.uniformMatrix3fv(this.addr,!1,fg),ln(t,r)}}function nE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(an(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(an(t,r))return;hg.set(r),s.uniformMatrix4fv(this.addr,!1,hg),ln(t,r)}}function iE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function rE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;s.uniform2iv(this.addr,e),ln(t,e)}}function sE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;s.uniform3iv(this.addr,e),ln(t,e)}}function oE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;s.uniform4iv(this.addr,e),ln(t,e)}}function aE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function lE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;s.uniform2uiv(this.addr,e),ln(t,e)}}function cE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;s.uniform3uiv(this.addr,e),ln(t,e)}}function uE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;s.uniform4uiv(this.addr,e),ln(t,e)}}function dE(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a);let l;this.type===s.SAMPLER_2D_SHADOW?(cg.compareFunction=g_,l=cg):l=P_,t.setTexture2D(e||l,a)}function hE(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture3D(e||L_,a)}function fE(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTextureCube(e||D_,a)}function pE(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture2DArray(e||N_,a)}function mE(s){switch(s){case 5126:return KM;case 35664:return ZM;case 35665:return QM;case 35666:return JM;case 35674:return eE;case 35675:return tE;case 35676:return nE;case 5124:case 35670:return iE;case 35667:case 35671:return rE;case 35668:case 35672:return sE;case 35669:case 35673:return oE;case 5125:return aE;case 36294:return lE;case 36295:return cE;case 36296:return uE;case 35678:case 36198:case 36298:case 36306:case 35682:return dE;case 35679:case 36299:case 36307:return hE;case 35680:case 36300:case 36308:case 36293:return fE;case 36289:case 36303:case 36311:case 36292:return pE}}function gE(s,e){s.uniform1fv(this.addr,e)}function _E(s,e){const t=go(e,this.size,2);s.uniform2fv(this.addr,t)}function vE(s,e){const t=go(e,this.size,3);s.uniform3fv(this.addr,t)}function xE(s,e){const t=go(e,this.size,4);s.uniform4fv(this.addr,t)}function yE(s,e){const t=go(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function SE(s,e){const t=go(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function ME(s,e){const t=go(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function EE(s,e){s.uniform1iv(this.addr,e)}function wE(s,e){s.uniform2iv(this.addr,e)}function TE(s,e){s.uniform3iv(this.addr,e)}function AE(s,e){s.uniform4iv(this.addr,e)}function bE(s,e){s.uniform1uiv(this.addr,e)}function RE(s,e){s.uniform2uiv(this.addr,e)}function CE(s,e){s.uniform3uiv(this.addr,e)}function PE(s,e){s.uniform4uiv(this.addr,e)}function NE(s,e,t){const r=this.cache,a=e.length,l=mc(t,a);an(r,l)||(s.uniform1iv(this.addr,l),ln(r,l));for(let u=0;u!==a;++u)t.setTexture2D(e[u]||P_,l[u])}function LE(s,e,t){const r=this.cache,a=e.length,l=mc(t,a);an(r,l)||(s.uniform1iv(this.addr,l),ln(r,l));for(let u=0;u!==a;++u)t.setTexture3D(e[u]||L_,l[u])}function DE(s,e,t){const r=this.cache,a=e.length,l=mc(t,a);an(r,l)||(s.uniform1iv(this.addr,l),ln(r,l));for(let u=0;u!==a;++u)t.setTextureCube(e[u]||D_,l[u])}function IE(s,e,t){const r=this.cache,a=e.length,l=mc(t,a);an(r,l)||(s.uniform1iv(this.addr,l),ln(r,l));for(let u=0;u!==a;++u)t.setTexture2DArray(e[u]||N_,l[u])}function UE(s){switch(s){case 5126:return gE;case 35664:return _E;case 35665:return vE;case 35666:return xE;case 35674:return yE;case 35675:return SE;case 35676:return ME;case 5124:case 35670:return EE;case 35667:case 35671:return wE;case 35668:case 35672:return TE;case 35669:case 35673:return AE;case 5125:return bE;case 36294:return RE;case 36295:return CE;case 36296:return PE;case 35678:case 36198:case 36298:case 36306:case 35682:return NE;case 35679:case 36299:case 36307:return LE;case 35680:case 36300:case 36308:case 36293:return DE;case 36289:case 36303:case 36311:case 36292:return IE}}class FE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=mE(t.type)}}class OE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=UE(t.type)}}class kE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const a=this.seq;for(let l=0,u=a.length;l!==u;++l){const d=a[l];d.setValue(e,t[d.id],r)}}}const Rd=/(\w+)(\])?(\[|\.)?/g;function mg(s,e){s.seq.push(e),s.map[e.id]=e}function zE(s,e,t){const r=s.name,a=r.length;for(Rd.lastIndex=0;;){const l=Rd.exec(r),u=Rd.lastIndex;let d=l[1];const f=l[2]==="]",m=l[3];if(f&&(d=d|0),m===void 0||m==="["&&u+2===a){mg(t,m===void 0?new FE(d,s,e):new OE(d,s,e));break}else{let x=t.map[d];x===void 0&&(x=new kE(d),mg(t,x)),t=x}}}class oc{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<r;++a){const l=e.getActiveUniform(t,a),u=e.getUniformLocation(t,l.name);zE(l,u,this)}}setValue(e,t,r,a){const l=this.map[t];l!==void 0&&l.setValue(e,r,a)}setOptional(e,t,r){const a=t[r];a!==void 0&&this.setValue(e,r,a)}static upload(e,t,r,a){for(let l=0,u=t.length;l!==u;++l){const d=t[l],f=r[d.id];f.needsUpdate!==!1&&d.setValue(e,f.value,a)}}static seqWithValue(e,t){const r=[];for(let a=0,l=e.length;a!==l;++a){const u=e[a];u.id in t&&r.push(u)}return r}}function gg(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const BE=37297;let jE=0;function HE(s,e){const t=s.split(`
`),r=[],a=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=a;u<l;u++){const d=u+1;r.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return r.join(`
`)}const _g=new dt;function VE(s){Et._getMatrix(_g,Et.workingColorSpace,s);const e=`mat3( ${_g.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(s)){case fc:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function vg(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),a=s.getShaderInfoLog(e).trim();if(r&&a==="")return"";const l=/ERROR: 0:(\d+)/.exec(a);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+a+`

`+HE(s.getShaderSource(e),u)}else return a}function GE(s,e){const t=VE(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function WE(s,e){let t;switch(e){case lx:t="Linear";break;case cx:t="Reinhard";break;case ux:t="Cineon";break;case r_:t="ACESFilmic";break;case hx:t="AgX";break;case fx:t="Neutral";break;case dx:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Hl=new H;function XE(){Et.getLuminanceCoefficients(Hl);const s=Hl.x.toFixed(4),e=Hl.y.toFixed(4),t=Hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $E(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function YE(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function qE(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){const l=s.getActiveAttrib(e,a),u=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:d}}return t}function sa(s){return s!==""}function xg(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const KE=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ch(s){return s.replace(KE,QE)}const ZE=new Map;function QE(s,e){let t=ht[e];if(t===void 0){const r=ZE.get(e);if(r!==void 0)t=ht[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Ch(t)}const JE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sg(s){return s.replace(JE,ew)}function ew(s,e,t,r){let a="";for(let l=parseInt(e);l<parseInt(t);l++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function Mg(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function tw(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===n_?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===i_?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ji&&(e="SHADOWMAP_TYPE_VSM"),e}function nw(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case co:case uo:e="ENVMAP_TYPE_CUBE";break;case hc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function iw(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case uo:e="ENVMAP_MODE_REFRACTION";break}return e}function rw(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ih:e="ENVMAP_BLENDING_MULTIPLY";break;case ox:e="ENVMAP_BLENDING_MIX";break;case ax:e="ENVMAP_BLENDING_ADD";break}return e}function sw(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function ow(s,e,t,r){const a=s.getContext(),l=t.defines;let u=t.vertexShader,d=t.fragmentShader;const f=tw(t),m=nw(t),_=iw(t),x=rw(t),p=sw(t),S=$E(t),E=YE(l),w=a.createProgram();let M,g,C=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(sa).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(sa).join(`
`),g.length>0&&(g+=`
`)):(M=[Mg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+_:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),g=[Mg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.envMap?"#define "+_:"",t.envMap?"#define "+x:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fr?"#define TONE_MAPPING":"",t.toneMapping!==Fr?ht.tonemapping_pars_fragment:"",t.toneMapping!==Fr?WE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,GE("linearToOutputTexel",t.outputColorSpace),XE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sa).join(`
`)),u=Ch(u),u=xg(u,t),u=yg(u,t),d=Ch(d),d=xg(d,t),d=yg(d,t),u=Sg(u),d=Sg(d),t.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",t.glslVersion===Fm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const R=C+M+u,A=C+g+d,F=gg(a,a.VERTEX_SHADER,R),L=gg(a,a.FRAGMENT_SHADER,A);a.attachShader(w,F),a.attachShader(w,L),t.index0AttributeName!==void 0?a.bindAttribLocation(w,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(w,0,"position"),a.linkProgram(w);function I(B){if(s.debug.checkShaderErrors){const Y=a.getProgramInfoLog(w).trim(),Q=a.getShaderInfoLog(F).trim(),ie=a.getShaderInfoLog(L).trim();let he=!0,le=!0;if(a.getProgramParameter(w,a.LINK_STATUS)===!1)if(he=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(a,w,F,L);else{const fe=vg(a,F,"vertex"),V=vg(a,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(w,a.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+Y+`
`+fe+`
`+V)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(Q===""||ie==="")&&(le=!1);le&&(B.diagnostics={runnable:he,programLog:Y,vertexShader:{log:Q,prefix:M},fragmentShader:{log:ie,prefix:g}})}a.deleteShader(F),a.deleteShader(L),k=new oc(a,w),P=qE(a,w)}let k;this.getUniforms=function(){return k===void 0&&I(this),k};let P;this.getAttributes=function(){return P===void 0&&I(this),P};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=a.getProgramParameter(w,BE)),T},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jE++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=F,this.fragmentShader=L,this}let aw=0;class lw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,a=this._getShaderStage(t),l=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(a)===!1&&(u.add(a),a.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new cw(e),t.set(e,r)),r}}class cw{constructor(e){this.id=aw++,this.code=e,this.usedTimes=0}}function uw(s,e,t,r,a,l,u){const d=new y_,f=new lw,m=new Set,_=[],x=a.logarithmicDepthBuffer,p=a.vertexTextures;let S=a.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(P){return m.add(P),P===0?"uv":`uv${P}`}function M(P,T,B,Y,Q){const ie=Y.fog,he=Q.geometry,le=P.isMeshStandardMaterial?Y.environment:null,fe=(P.isMeshStandardMaterial?t:e).get(P.envMap||le),V=fe&&fe.mapping===hc?fe.image.height:null,ue=E[P.type];P.precision!==null&&(S=a.getMaxPrecision(P.precision),S!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",S,"instead."));const re=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,U=re!==void 0?re.length:0;let X=0;he.morphAttributes.position!==void 0&&(X=1),he.morphAttributes.normal!==void 0&&(X=2),he.morphAttributes.color!==void 0&&(X=3);let pe,G,ce,me;if(ue){const St=Di[ue];pe=St.vertexShader,G=St.fragmentShader}else pe=P.vertexShader,G=P.fragmentShader,f.update(P),ce=f.getVertexShaderID(P),me=f.getFragmentShaderID(P);const te=s.getRenderTarget(),_e=s.state.buffers.depth.getReversed(),ye=Q.isInstancedMesh===!0,De=Q.isBatchedMesh===!0,yt=!!P.map,pt=!!P.matcap,Rt=!!fe,q=!!P.aoMap,cn=!!P.lightMap,Ke=!!P.bumpMap,Qe=!!P.normalMap,Ze=!!P.displacementMap,Ct=!!P.emissiveMap,qe=!!P.metalnessMap,O=!!P.roughnessMap,N=P.anisotropy>0,ne=P.clearcoat>0,xe=P.dispersion>0,Me=P.iridescence>0,ge=P.sheen>0,Ge=P.transmission>0,Pe=N&&!!P.anisotropyMap,Oe=ne&&!!P.clearcoatMap,ft=ne&&!!P.clearcoatNormalMap,Te=ne&&!!P.clearcoatRoughnessMap,ze=Me&&!!P.iridescenceMap,tt=Me&&!!P.iridescenceThicknessMap,nt=ge&&!!P.sheenColorMap,Be=ge&&!!P.sheenRoughnessMap,mt=!!P.specularMap,lt=!!P.specularColorMap,bt=!!P.specularIntensityMap,$=Ge&&!!P.transmissionMap,Ne=Ge&&!!P.thicknessMap,de=!!P.gradientMap,ve=!!P.alphaMap,Ue=P.alphaTest>0,Ie=!!P.alphaHash,ct=!!P.extensions;let zt=Fr;P.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(zt=s.toneMapping);const Qt={shaderID:ue,shaderType:P.type,shaderName:P.name,vertexShader:pe,fragmentShader:G,defines:P.defines,customVertexShaderID:ce,customFragmentShaderID:me,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:S,batching:De,batchingColor:De&&Q._colorsTexture!==null,instancing:ye,instancingColor:ye&&Q.instanceColor!==null,instancingMorph:ye&&Q.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:te===null?s.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:mo,alphaToCoverage:!!P.alphaToCoverage,map:yt,matcap:pt,envMap:Rt,envMapMode:Rt&&fe.mapping,envMapCubeUVHeight:V,aoMap:q,lightMap:cn,bumpMap:Ke,normalMap:Qe,displacementMap:p&&Ze,emissiveMap:Ct,normalMapObjectSpace:Qe&&P.normalMapType===_x,normalMapTangentSpace:Qe&&P.normalMapType===jh,metalnessMap:qe,roughnessMap:O,anisotropy:N,anisotropyMap:Pe,clearcoat:ne,clearcoatMap:Oe,clearcoatNormalMap:ft,clearcoatRoughnessMap:Te,dispersion:xe,iridescence:Me,iridescenceMap:ze,iridescenceThicknessMap:tt,sheen:ge,sheenColorMap:nt,sheenRoughnessMap:Be,specularMap:mt,specularColorMap:lt,specularIntensityMap:bt,transmission:Ge,transmissionMap:$,thicknessMap:Ne,gradientMap:de,opaque:P.transparent===!1&&P.blending===so&&P.alphaToCoverage===!1,alphaMap:ve,alphaTest:Ue,alphaHash:Ie,combine:P.combine,mapUv:yt&&w(P.map.channel),aoMapUv:q&&w(P.aoMap.channel),lightMapUv:cn&&w(P.lightMap.channel),bumpMapUv:Ke&&w(P.bumpMap.channel),normalMapUv:Qe&&w(P.normalMap.channel),displacementMapUv:Ze&&w(P.displacementMap.channel),emissiveMapUv:Ct&&w(P.emissiveMap.channel),metalnessMapUv:qe&&w(P.metalnessMap.channel),roughnessMapUv:O&&w(P.roughnessMap.channel),anisotropyMapUv:Pe&&w(P.anisotropyMap.channel),clearcoatMapUv:Oe&&w(P.clearcoatMap.channel),clearcoatNormalMapUv:ft&&w(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&w(P.clearcoatRoughnessMap.channel),iridescenceMapUv:ze&&w(P.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&w(P.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&w(P.sheenColorMap.channel),sheenRoughnessMapUv:Be&&w(P.sheenRoughnessMap.channel),specularMapUv:mt&&w(P.specularMap.channel),specularColorMapUv:lt&&w(P.specularColorMap.channel),specularIntensityMapUv:bt&&w(P.specularIntensityMap.channel),transmissionMapUv:$&&w(P.transmissionMap.channel),thicknessMapUv:Ne&&w(P.thicknessMap.channel),alphaMapUv:ve&&w(P.alphaMap.channel),vertexTangents:!!he.attributes.tangent&&(Qe||N),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!he.attributes.uv&&(yt||ve),fog:!!ie,useFog:P.fog===!0,fogExp2:!!ie&&ie.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:x,reverseDepthBuffer:_e,skinning:Q.isSkinnedMesh===!0,morphTargets:he.morphAttributes.position!==void 0,morphNormals:he.morphAttributes.normal!==void 0,morphColors:he.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:X,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:P.dithering,shadowMapEnabled:s.shadowMap.enabled&&B.length>0,shadowMapType:s.shadowMap.type,toneMapping:zt,decodeVideoTexture:yt&&P.map.isVideoTexture===!0&&Et.getTransfer(P.map.colorSpace)===Dt,decodeVideoTextureEmissive:Ct&&P.emissiveMap.isVideoTexture===!0&&Et.getTransfer(P.emissiveMap.colorSpace)===Dt,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===er,flipSided:P.side===Ln,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:ct&&P.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&P.extensions.multiDraw===!0||De)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return Qt.vertexUv1s=m.has(1),Qt.vertexUv2s=m.has(2),Qt.vertexUv3s=m.has(3),m.clear(),Qt}function g(P){const T=[];if(P.shaderID?T.push(P.shaderID):(T.push(P.customVertexShaderID),T.push(P.customFragmentShaderID)),P.defines!==void 0)for(const B in P.defines)T.push(B),T.push(P.defines[B]);return P.isRawShaderMaterial===!1&&(C(T,P),R(T,P),T.push(s.outputColorSpace)),T.push(P.customProgramCacheKey),T.join()}function C(P,T){P.push(T.precision),P.push(T.outputColorSpace),P.push(T.envMapMode),P.push(T.envMapCubeUVHeight),P.push(T.mapUv),P.push(T.alphaMapUv),P.push(T.lightMapUv),P.push(T.aoMapUv),P.push(T.bumpMapUv),P.push(T.normalMapUv),P.push(T.displacementMapUv),P.push(T.emissiveMapUv),P.push(T.metalnessMapUv),P.push(T.roughnessMapUv),P.push(T.anisotropyMapUv),P.push(T.clearcoatMapUv),P.push(T.clearcoatNormalMapUv),P.push(T.clearcoatRoughnessMapUv),P.push(T.iridescenceMapUv),P.push(T.iridescenceThicknessMapUv),P.push(T.sheenColorMapUv),P.push(T.sheenRoughnessMapUv),P.push(T.specularMapUv),P.push(T.specularColorMapUv),P.push(T.specularIntensityMapUv),P.push(T.transmissionMapUv),P.push(T.thicknessMapUv),P.push(T.combine),P.push(T.fogExp2),P.push(T.sizeAttenuation),P.push(T.morphTargetsCount),P.push(T.morphAttributeCount),P.push(T.numDirLights),P.push(T.numPointLights),P.push(T.numSpotLights),P.push(T.numSpotLightMaps),P.push(T.numHemiLights),P.push(T.numRectAreaLights),P.push(T.numDirLightShadows),P.push(T.numPointLightShadows),P.push(T.numSpotLightShadows),P.push(T.numSpotLightShadowsWithMaps),P.push(T.numLightProbes),P.push(T.shadowMapType),P.push(T.toneMapping),P.push(T.numClippingPlanes),P.push(T.numClipIntersection),P.push(T.depthPacking)}function R(P,T){d.disableAll(),T.supportsVertexTextures&&d.enable(0),T.instancing&&d.enable(1),T.instancingColor&&d.enable(2),T.instancingMorph&&d.enable(3),T.matcap&&d.enable(4),T.envMap&&d.enable(5),T.normalMapObjectSpace&&d.enable(6),T.normalMapTangentSpace&&d.enable(7),T.clearcoat&&d.enable(8),T.iridescence&&d.enable(9),T.alphaTest&&d.enable(10),T.vertexColors&&d.enable(11),T.vertexAlphas&&d.enable(12),T.vertexUv1s&&d.enable(13),T.vertexUv2s&&d.enable(14),T.vertexUv3s&&d.enable(15),T.vertexTangents&&d.enable(16),T.anisotropy&&d.enable(17),T.alphaHash&&d.enable(18),T.batching&&d.enable(19),T.dispersion&&d.enable(20),T.batchingColor&&d.enable(21),P.push(d.mask),d.disableAll(),T.fog&&d.enable(0),T.useFog&&d.enable(1),T.flatShading&&d.enable(2),T.logarithmicDepthBuffer&&d.enable(3),T.reverseDepthBuffer&&d.enable(4),T.skinning&&d.enable(5),T.morphTargets&&d.enable(6),T.morphNormals&&d.enable(7),T.morphColors&&d.enable(8),T.premultipliedAlpha&&d.enable(9),T.shadowMapEnabled&&d.enable(10),T.doubleSided&&d.enable(11),T.flipSided&&d.enable(12),T.useDepthPacking&&d.enable(13),T.dithering&&d.enable(14),T.transmission&&d.enable(15),T.sheen&&d.enable(16),T.opaque&&d.enable(17),T.pointsUvs&&d.enable(18),T.decodeVideoTexture&&d.enable(19),T.decodeVideoTextureEmissive&&d.enable(20),T.alphaToCoverage&&d.enable(21),P.push(d.mask)}function A(P){const T=E[P.type];let B;if(T){const Y=Di[T];B=$x.clone(Y.uniforms)}else B=P.uniforms;return B}function F(P,T){let B;for(let Y=0,Q=_.length;Y<Q;Y++){const ie=_[Y];if(ie.cacheKey===T){B=ie,++B.usedTimes;break}}return B===void 0&&(B=new ow(s,T,P,l),_.push(B)),B}function L(P){if(--P.usedTimes===0){const T=_.indexOf(P);_[T]=_[_.length-1],_.pop(),P.destroy()}}function I(P){f.remove(P)}function k(){f.dispose()}return{getParameters:M,getProgramCacheKey:g,getUniforms:A,acquireProgram:F,releaseProgram:L,releaseShaderCache:I,programs:_,dispose:k}}function dw(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let d=s.get(u);return d===void 0&&(d={},s.set(u,d)),d}function r(u){s.delete(u)}function a(u,d,f){s.get(u)[d]=f}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:a,dispose:l}}function hw(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Eg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function wg(){const s=[];let e=0;const t=[],r=[],a=[];function l(){e=0,t.length=0,r.length=0,a.length=0}function u(x,p,S,E,w,M){let g=s[e];return g===void 0?(g={id:x.id,object:x,geometry:p,material:S,groupOrder:E,renderOrder:x.renderOrder,z:w,group:M},s[e]=g):(g.id=x.id,g.object=x,g.geometry=p,g.material=S,g.groupOrder=E,g.renderOrder=x.renderOrder,g.z=w,g.group=M),e++,g}function d(x,p,S,E,w,M){const g=u(x,p,S,E,w,M);S.transmission>0?r.push(g):S.transparent===!0?a.push(g):t.push(g)}function f(x,p,S,E,w,M){const g=u(x,p,S,E,w,M);S.transmission>0?r.unshift(g):S.transparent===!0?a.unshift(g):t.unshift(g)}function m(x,p){t.length>1&&t.sort(x||hw),r.length>1&&r.sort(p||Eg),a.length>1&&a.sort(p||Eg)}function _(){for(let x=e,p=s.length;x<p;x++){const S=s[x];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:r,transparent:a,init:l,push:d,unshift:f,finish:_,sort:m}}function fw(){let s=new WeakMap;function e(r,a){const l=s.get(r);let u;return l===void 0?(u=new wg,s.set(r,[u])):a>=l.length?(u=new wg,l.push(u)):u=l[a],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function pw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new at};break;case"SpotLight":t={position:new H,direction:new H,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new H,halfWidth:new H,halfHeight:new H};break}return s[e.id]=t,t}}}function mw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let gw=0;function _w(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function vw(s){const e=new pw,t=mw(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new H);const a=new H,l=new kt,u=new kt;function d(m){let _=0,x=0,p=0;for(let P=0;P<9;P++)r.probe[P].set(0,0,0);let S=0,E=0,w=0,M=0,g=0,C=0,R=0,A=0,F=0,L=0,I=0;m.sort(_w);for(let P=0,T=m.length;P<T;P++){const B=m[P],Y=B.color,Q=B.intensity,ie=B.distance,he=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)_+=Y.r*Q,x+=Y.g*Q,p+=Y.b*Q;else if(B.isLightProbe){for(let le=0;le<9;le++)r.probe[le].addScaledVector(B.sh.coefficients[le],Q);I++}else if(B.isDirectionalLight){const le=e.get(B);if(le.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const fe=B.shadow,V=t.get(B);V.shadowIntensity=fe.intensity,V.shadowBias=fe.bias,V.shadowNormalBias=fe.normalBias,V.shadowRadius=fe.radius,V.shadowMapSize=fe.mapSize,r.directionalShadow[S]=V,r.directionalShadowMap[S]=he,r.directionalShadowMatrix[S]=B.shadow.matrix,C++}r.directional[S]=le,S++}else if(B.isSpotLight){const le=e.get(B);le.position.setFromMatrixPosition(B.matrixWorld),le.color.copy(Y).multiplyScalar(Q),le.distance=ie,le.coneCos=Math.cos(B.angle),le.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),le.decay=B.decay,r.spot[w]=le;const fe=B.shadow;if(B.map&&(r.spotLightMap[F]=B.map,F++,fe.updateMatrices(B),B.castShadow&&L++),r.spotLightMatrix[w]=fe.matrix,B.castShadow){const V=t.get(B);V.shadowIntensity=fe.intensity,V.shadowBias=fe.bias,V.shadowNormalBias=fe.normalBias,V.shadowRadius=fe.radius,V.shadowMapSize=fe.mapSize,r.spotShadow[w]=V,r.spotShadowMap[w]=he,A++}w++}else if(B.isRectAreaLight){const le=e.get(B);le.color.copy(Y).multiplyScalar(Q),le.halfWidth.set(B.width*.5,0,0),le.halfHeight.set(0,B.height*.5,0),r.rectArea[M]=le,M++}else if(B.isPointLight){const le=e.get(B);if(le.color.copy(B.color).multiplyScalar(B.intensity),le.distance=B.distance,le.decay=B.decay,B.castShadow){const fe=B.shadow,V=t.get(B);V.shadowIntensity=fe.intensity,V.shadowBias=fe.bias,V.shadowNormalBias=fe.normalBias,V.shadowRadius=fe.radius,V.shadowMapSize=fe.mapSize,V.shadowCameraNear=fe.camera.near,V.shadowCameraFar=fe.camera.far,r.pointShadow[E]=V,r.pointShadowMap[E]=he,r.pointShadowMatrix[E]=B.shadow.matrix,R++}r.point[E]=le,E++}else if(B.isHemisphereLight){const le=e.get(B);le.skyColor.copy(B.color).multiplyScalar(Q),le.groundColor.copy(B.groundColor).multiplyScalar(Q),r.hemi[g]=le,g++}}M>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Le.LTC_FLOAT_1,r.rectAreaLTC2=Le.LTC_FLOAT_2):(r.rectAreaLTC1=Le.LTC_HALF_1,r.rectAreaLTC2=Le.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=x,r.ambient[2]=p;const k=r.hash;(k.directionalLength!==S||k.pointLength!==E||k.spotLength!==w||k.rectAreaLength!==M||k.hemiLength!==g||k.numDirectionalShadows!==C||k.numPointShadows!==R||k.numSpotShadows!==A||k.numSpotMaps!==F||k.numLightProbes!==I)&&(r.directional.length=S,r.spot.length=w,r.rectArea.length=M,r.point.length=E,r.hemi.length=g,r.directionalShadow.length=C,r.directionalShadowMap.length=C,r.pointShadow.length=R,r.pointShadowMap.length=R,r.spotShadow.length=A,r.spotShadowMap.length=A,r.directionalShadowMatrix.length=C,r.pointShadowMatrix.length=R,r.spotLightMatrix.length=A+F-L,r.spotLightMap.length=F,r.numSpotLightShadowsWithMaps=L,r.numLightProbes=I,k.directionalLength=S,k.pointLength=E,k.spotLength=w,k.rectAreaLength=M,k.hemiLength=g,k.numDirectionalShadows=C,k.numPointShadows=R,k.numSpotShadows=A,k.numSpotMaps=F,k.numLightProbes=I,r.version=gw++)}function f(m,_){let x=0,p=0,S=0,E=0,w=0;const M=_.matrixWorldInverse;for(let g=0,C=m.length;g<C;g++){const R=m[g];if(R.isDirectionalLight){const A=r.directional[x];A.direction.setFromMatrixPosition(R.matrixWorld),a.setFromMatrixPosition(R.target.matrixWorld),A.direction.sub(a),A.direction.transformDirection(M),x++}else if(R.isSpotLight){const A=r.spot[S];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(M),A.direction.setFromMatrixPosition(R.matrixWorld),a.setFromMatrixPosition(R.target.matrixWorld),A.direction.sub(a),A.direction.transformDirection(M),S++}else if(R.isRectAreaLight){const A=r.rectArea[E];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(M),u.identity(),l.copy(R.matrixWorld),l.premultiply(M),u.extractRotation(l),A.halfWidth.set(R.width*.5,0,0),A.halfHeight.set(0,R.height*.5,0),A.halfWidth.applyMatrix4(u),A.halfHeight.applyMatrix4(u),E++}else if(R.isPointLight){const A=r.point[p];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(M),p++}else if(R.isHemisphereLight){const A=r.hemi[w];A.direction.setFromMatrixPosition(R.matrixWorld),A.direction.transformDirection(M),w++}}}return{setup:d,setupView:f,state:r}}function Tg(s){const e=new vw(s),t=[],r=[];function a(_){m.camera=_,t.length=0,r.length=0}function l(_){t.push(_)}function u(_){r.push(_)}function d(){e.setup(t)}function f(_){e.setupView(t,_)}const m={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:m,setupLights:d,setupLightsView:f,pushLight:l,pushShadow:u}}function xw(s){let e=new WeakMap;function t(a,l=0){const u=e.get(a);let d;return u===void 0?(d=new Tg(s),e.set(a,[d])):l>=u.length?(d=new Tg(s),u.push(d)):d=u[l],d}function r(){e=new WeakMap}return{get:t,dispose:r}}class yw extends Ui{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=mx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Sw extends Ui{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Mw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ew=`uniform sampler2D shadow_pass;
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
}`;function ww(s,e,t){let r=new Hh;const a=new st,l=new st,u=new Ut,d=new yw({depthPacking:gx}),f=new Sw,m={},_=t.maxTextureSize,x={[Or]:Ln,[Ln]:Or,[er]:er},p=new zr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Mw,fragmentShader:Ew}),S=p.clone();S.defines.HORIZONTAL_PASS=1;const E=new on;E.setAttribute("position",new Ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new vt(E,p),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=n_;let g=this.type;this.render=function(L,I,k){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||L.length===0)return;const P=s.getRenderTarget(),T=s.getActiveCubeFace(),B=s.getActiveMipmapLevel(),Y=s.state;Y.setBlending(Ur),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const Q=g!==Ji&&this.type===Ji,ie=g===Ji&&this.type!==Ji;for(let he=0,le=L.length;he<le;he++){const fe=L[he],V=fe.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",fe,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;a.copy(V.mapSize);const ue=V.getFrameExtents();if(a.multiply(ue),l.copy(V.mapSize),(a.x>_||a.y>_)&&(a.x>_&&(l.x=Math.floor(_/ue.x),a.x=l.x*ue.x,V.mapSize.x=l.x),a.y>_&&(l.y=Math.floor(_/ue.y),a.y=l.y*ue.y,V.mapSize.y=l.y)),V.map===null||Q===!0||ie===!0){const U=this.type!==Ji?{minFilter:wi,magFilter:wi}:{};V.map!==null&&V.map.dispose(),V.map=new fs(a.x,a.y,U),V.map.texture.name=fe.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();const re=V.getViewportCount();for(let U=0;U<re;U++){const X=V.getViewport(U);u.set(l.x*X.x,l.y*X.y,l.x*X.z,l.y*X.w),Y.viewport(u),V.updateMatrices(fe,U),r=V.getFrustum(),A(I,k,V.camera,fe,this.type)}V.isPointLightShadow!==!0&&this.type===Ji&&C(V,k),V.needsUpdate=!1}g=this.type,M.needsUpdate=!1,s.setRenderTarget(P,T,B)};function C(L,I){const k=e.update(w);p.defines.VSM_SAMPLES!==L.blurSamples&&(p.defines.VSM_SAMPLES=L.blurSamples,S.defines.VSM_SAMPLES=L.blurSamples,p.needsUpdate=!0,S.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new fs(a.x,a.y)),p.uniforms.shadow_pass.value=L.map.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,s.setRenderTarget(L.mapPass),s.clear(),s.renderBufferDirect(I,null,k,p,w,null),S.uniforms.shadow_pass.value=L.mapPass.texture,S.uniforms.resolution.value=L.mapSize,S.uniforms.radius.value=L.radius,s.setRenderTarget(L.map),s.clear(),s.renderBufferDirect(I,null,k,S,w,null)}function R(L,I,k,P){let T=null;const B=k.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(B!==void 0)T=B;else if(T=k.isPointLight===!0?f:d,s.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const Y=T.uuid,Q=I.uuid;let ie=m[Y];ie===void 0&&(ie={},m[Y]=ie);let he=ie[Q];he===void 0&&(he=T.clone(),ie[Q]=he,I.addEventListener("dispose",F)),T=he}if(T.visible=I.visible,T.wireframe=I.wireframe,P===Ji?T.side=I.shadowSide!==null?I.shadowSide:I.side:T.side=I.shadowSide!==null?I.shadowSide:x[I.side],T.alphaMap=I.alphaMap,T.alphaTest=I.alphaTest,T.map=I.map,T.clipShadows=I.clipShadows,T.clippingPlanes=I.clippingPlanes,T.clipIntersection=I.clipIntersection,T.displacementMap=I.displacementMap,T.displacementScale=I.displacementScale,T.displacementBias=I.displacementBias,T.wireframeLinewidth=I.wireframeLinewidth,T.linewidth=I.linewidth,k.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const Y=s.properties.get(T);Y.light=k}return T}function A(L,I,k,P,T){if(L.visible===!1)return;if(L.layers.test(I.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&T===Ji)&&(!L.frustumCulled||r.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,L.matrixWorld);const Q=e.update(L),ie=L.material;if(Array.isArray(ie)){const he=Q.groups;for(let le=0,fe=he.length;le<fe;le++){const V=he[le],ue=ie[V.materialIndex];if(ue&&ue.visible){const re=R(L,ue,P,T);L.onBeforeShadow(s,L,I,k,Q,re,V),s.renderBufferDirect(k,null,Q,re,L,V),L.onAfterShadow(s,L,I,k,Q,re,V)}}}else if(ie.visible){const he=R(L,ie,P,T);L.onBeforeShadow(s,L,I,k,Q,he,null),s.renderBufferDirect(k,null,Q,he,L,null),L.onAfterShadow(s,L,I,k,Q,he,null)}}const Y=L.children;for(let Q=0,ie=Y.length;Q<ie;Q++)A(Y[Q],I,k,P,T)}function F(L){L.target.removeEventListener("dispose",F);for(const k in m){const P=m[k],T=L.target.uuid;T in P&&(P[T].dispose(),delete P[T])}}}const Tw={[Wd]:Xd,[$d]:Kd,[Yd]:Zd,[lo]:qd,[Xd]:Wd,[Kd]:$d,[Zd]:Yd,[qd]:lo};function Aw(s,e){function t(){let $=!1;const Ne=new Ut;let de=null;const ve=new Ut(0,0,0,0);return{setMask:function(Ue){de!==Ue&&!$&&(s.colorMask(Ue,Ue,Ue,Ue),de=Ue)},setLocked:function(Ue){$=Ue},setClear:function(Ue,Ie,ct,zt,Qt){Qt===!0&&(Ue*=zt,Ie*=zt,ct*=zt),Ne.set(Ue,Ie,ct,zt),ve.equals(Ne)===!1&&(s.clearColor(Ue,Ie,ct,zt),ve.copy(Ne))},reset:function(){$=!1,de=null,ve.set(-1,0,0,0)}}}function r(){let $=!1,Ne=!1,de=null,ve=null,Ue=null;return{setReversed:function(Ie){if(Ne!==Ie){const ct=e.get("EXT_clip_control");Ne?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT);const zt=Ue;Ue=null,this.setClear(zt)}Ne=Ie},getReversed:function(){return Ne},setTest:function(Ie){Ie?te(s.DEPTH_TEST):_e(s.DEPTH_TEST)},setMask:function(Ie){de!==Ie&&!$&&(s.depthMask(Ie),de=Ie)},setFunc:function(Ie){if(Ne&&(Ie=Tw[Ie]),ve!==Ie){switch(Ie){case Wd:s.depthFunc(s.NEVER);break;case Xd:s.depthFunc(s.ALWAYS);break;case $d:s.depthFunc(s.LESS);break;case lo:s.depthFunc(s.LEQUAL);break;case Yd:s.depthFunc(s.EQUAL);break;case qd:s.depthFunc(s.GEQUAL);break;case Kd:s.depthFunc(s.GREATER);break;case Zd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ve=Ie}},setLocked:function(Ie){$=Ie},setClear:function(Ie){Ue!==Ie&&(Ne&&(Ie=1-Ie),s.clearDepth(Ie),Ue=Ie)},reset:function(){$=!1,de=null,ve=null,Ue=null,Ne=!1}}}function a(){let $=!1,Ne=null,de=null,ve=null,Ue=null,Ie=null,ct=null,zt=null,Qt=null;return{setTest:function(St){$||(St?te(s.STENCIL_TEST):_e(s.STENCIL_TEST))},setMask:function(St){Ne!==St&&!$&&(s.stencilMask(St),Ne=St)},setFunc:function(St,In,Tn){(de!==St||ve!==In||Ue!==Tn)&&(s.stencilFunc(St,In,Tn),de=St,ve=In,Ue=Tn)},setOp:function(St,In,Tn){(Ie!==St||ct!==In||zt!==Tn)&&(s.stencilOp(St,In,Tn),Ie=St,ct=In,zt=Tn)},setLocked:function(St){$=St},setClear:function(St){Qt!==St&&(s.clearStencil(St),Qt=St)},reset:function(){$=!1,Ne=null,de=null,ve=null,Ue=null,Ie=null,ct=null,zt=null,Qt=null}}}const l=new t,u=new r,d=new a,f=new WeakMap,m=new WeakMap;let _={},x={},p=new WeakMap,S=[],E=null,w=!1,M=null,g=null,C=null,R=null,A=null,F=null,L=null,I=new at(0,0,0),k=0,P=!1,T=null,B=null,Y=null,Q=null,ie=null;const he=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let le=!1,fe=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(V)[1]),le=fe>=1):V.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),le=fe>=2);let ue=null,re={};const U=s.getParameter(s.SCISSOR_BOX),X=s.getParameter(s.VIEWPORT),pe=new Ut().fromArray(U),G=new Ut().fromArray(X);function ce($,Ne,de,ve){const Ue=new Uint8Array(4),Ie=s.createTexture();s.bindTexture($,Ie),s.texParameteri($,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri($,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ct=0;ct<de;ct++)$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?s.texImage3D(Ne,0,s.RGBA,1,1,ve,0,s.RGBA,s.UNSIGNED_BYTE,Ue):s.texImage2D(Ne+ct,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ue);return Ie}const me={};me[s.TEXTURE_2D]=ce(s.TEXTURE_2D,s.TEXTURE_2D,1),me[s.TEXTURE_CUBE_MAP]=ce(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[s.TEXTURE_2D_ARRAY]=ce(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),me[s.TEXTURE_3D]=ce(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),d.setClear(0),te(s.DEPTH_TEST),u.setFunc(lo),Ke(!1),Qe(Pm),te(s.CULL_FACE),q(Ur);function te($){_[$]!==!0&&(s.enable($),_[$]=!0)}function _e($){_[$]!==!1&&(s.disable($),_[$]=!1)}function ye($,Ne){return x[$]!==Ne?(s.bindFramebuffer($,Ne),x[$]=Ne,$===s.DRAW_FRAMEBUFFER&&(x[s.FRAMEBUFFER]=Ne),$===s.FRAMEBUFFER&&(x[s.DRAW_FRAMEBUFFER]=Ne),!0):!1}function De($,Ne){let de=S,ve=!1;if($){de=p.get(Ne),de===void 0&&(de=[],p.set(Ne,de));const Ue=$.textures;if(de.length!==Ue.length||de[0]!==s.COLOR_ATTACHMENT0){for(let Ie=0,ct=Ue.length;Ie<ct;Ie++)de[Ie]=s.COLOR_ATTACHMENT0+Ie;de.length=Ue.length,ve=!0}}else de[0]!==s.BACK&&(de[0]=s.BACK,ve=!0);ve&&s.drawBuffers(de)}function yt($){return E!==$?(s.useProgram($),E=$,!0):!1}const pt={[as]:s.FUNC_ADD,[V0]:s.FUNC_SUBTRACT,[G0]:s.FUNC_REVERSE_SUBTRACT};pt[W0]=s.MIN,pt[X0]=s.MAX;const Rt={[$0]:s.ZERO,[Y0]:s.ONE,[q0]:s.SRC_COLOR,[Vd]:s.SRC_ALPHA,[tx]:s.SRC_ALPHA_SATURATE,[J0]:s.DST_COLOR,[Z0]:s.DST_ALPHA,[K0]:s.ONE_MINUS_SRC_COLOR,[Gd]:s.ONE_MINUS_SRC_ALPHA,[ex]:s.ONE_MINUS_DST_COLOR,[Q0]:s.ONE_MINUS_DST_ALPHA,[nx]:s.CONSTANT_COLOR,[ix]:s.ONE_MINUS_CONSTANT_COLOR,[rx]:s.CONSTANT_ALPHA,[sx]:s.ONE_MINUS_CONSTANT_ALPHA};function q($,Ne,de,ve,Ue,Ie,ct,zt,Qt,St){if($===Ur){w===!0&&(_e(s.BLEND),w=!1);return}if(w===!1&&(te(s.BLEND),w=!0),$!==H0){if($!==M||St!==P){if((g!==as||A!==as)&&(s.blendEquation(s.FUNC_ADD),g=as,A=as),St)switch($){case so:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Nm:s.blendFunc(s.ONE,s.ONE);break;case Lm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Dm:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case so:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Nm:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Lm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Dm:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}C=null,R=null,F=null,L=null,I.set(0,0,0),k=0,M=$,P=St}return}Ue=Ue||Ne,Ie=Ie||de,ct=ct||ve,(Ne!==g||Ue!==A)&&(s.blendEquationSeparate(pt[Ne],pt[Ue]),g=Ne,A=Ue),(de!==C||ve!==R||Ie!==F||ct!==L)&&(s.blendFuncSeparate(Rt[de],Rt[ve],Rt[Ie],Rt[ct]),C=de,R=ve,F=Ie,L=ct),(zt.equals(I)===!1||Qt!==k)&&(s.blendColor(zt.r,zt.g,zt.b,Qt),I.copy(zt),k=Qt),M=$,P=!1}function cn($,Ne){$.side===er?_e(s.CULL_FACE):te(s.CULL_FACE);let de=$.side===Ln;Ne&&(de=!de),Ke(de),$.blending===so&&$.transparent===!1?q(Ur):q($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),u.setFunc($.depthFunc),u.setTest($.depthTest),u.setMask($.depthWrite),l.setMask($.colorWrite);const ve=$.stencilWrite;d.setTest(ve),ve&&(d.setMask($.stencilWriteMask),d.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),d.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Ct($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?te(s.SAMPLE_ALPHA_TO_COVERAGE):_e(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ke($){T!==$&&($?s.frontFace(s.CW):s.frontFace(s.CCW),T=$)}function Qe($){$!==B0?(te(s.CULL_FACE),$!==B&&($===Pm?s.cullFace(s.BACK):$===j0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):_e(s.CULL_FACE),B=$}function Ze($){$!==Y&&(le&&s.lineWidth($),Y=$)}function Ct($,Ne,de){$?(te(s.POLYGON_OFFSET_FILL),(Q!==Ne||ie!==de)&&(s.polygonOffset(Ne,de),Q=Ne,ie=de)):_e(s.POLYGON_OFFSET_FILL)}function qe($){$?te(s.SCISSOR_TEST):_e(s.SCISSOR_TEST)}function O($){$===void 0&&($=s.TEXTURE0+he-1),ue!==$&&(s.activeTexture($),ue=$)}function N($,Ne,de){de===void 0&&(ue===null?de=s.TEXTURE0+he-1:de=ue);let ve=re[de];ve===void 0&&(ve={type:void 0,texture:void 0},re[de]=ve),(ve.type!==$||ve.texture!==Ne)&&(ue!==de&&(s.activeTexture(de),ue=de),s.bindTexture($,Ne||me[$]),ve.type=$,ve.texture=Ne)}function ne(){const $=re[ue];$!==void 0&&$.type!==void 0&&(s.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function xe(){try{s.compressedTexImage2D.apply(s,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Me(){try{s.compressedTexImage3D.apply(s,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ge(){try{s.texSubImage2D.apply(s,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ge(){try{s.texSubImage3D.apply(s,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Pe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Oe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ft(){try{s.texStorage2D.apply(s,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Te(){try{s.texStorage3D.apply(s,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ze(){try{s.texImage2D.apply(s,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function tt(){try{s.texImage3D.apply(s,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function nt($){pe.equals($)===!1&&(s.scissor($.x,$.y,$.z,$.w),pe.copy($))}function Be($){G.equals($)===!1&&(s.viewport($.x,$.y,$.z,$.w),G.copy($))}function mt($,Ne){let de=m.get(Ne);de===void 0&&(de=new WeakMap,m.set(Ne,de));let ve=de.get($);ve===void 0&&(ve=s.getUniformBlockIndex(Ne,$.name),de.set($,ve))}function lt($,Ne){const ve=m.get(Ne).get($);f.get(Ne)!==ve&&(s.uniformBlockBinding(Ne,ve,$.__bindingPointIndex),f.set(Ne,ve))}function bt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),_={},ue=null,re={},x={},p=new WeakMap,S=[],E=null,w=!1,M=null,g=null,C=null,R=null,A=null,F=null,L=null,I=new at(0,0,0),k=0,P=!1,T=null,B=null,Y=null,Q=null,ie=null,pe.set(0,0,s.canvas.width,s.canvas.height),G.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),d.reset()}return{buffers:{color:l,depth:u,stencil:d},enable:te,disable:_e,bindFramebuffer:ye,drawBuffers:De,useProgram:yt,setBlending:q,setMaterial:cn,setFlipSided:Ke,setCullFace:Qe,setLineWidth:Ze,setPolygonOffset:Ct,setScissorTest:qe,activeTexture:O,bindTexture:N,unbindTexture:ne,compressedTexImage2D:xe,compressedTexImage3D:Me,texImage2D:ze,texImage3D:tt,updateUBOMapping:mt,uniformBlockBinding:lt,texStorage2D:ft,texStorage3D:Te,texSubImage2D:ge,texSubImage3D:Ge,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Oe,scissor:nt,viewport:Be,reset:bt}}function Ag(s,e,t,r){const a=bw(r);switch(t){case c_:return s*e;case d_:return s*e;case h_:return s*e*2;case f_:return s*e/a.components*a.byteLength;case kh:return s*e/a.components*a.byteLength;case p_:return s*e*2/a.components*a.byteLength;case zh:return s*e*2/a.components*a.byteLength;case u_:return s*e*3/a.components*a.byteLength;case Mi:return s*e*4/a.components*a.byteLength;case Bh:return s*e*4/a.components*a.byteLength;case tc:case nc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ic:case rc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case nh:case rh:return Math.max(s,16)*Math.max(e,8)/4;case th:case ih:return Math.max(s,8)*Math.max(e,8)/2;case sh:case oh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ah:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case lh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ch:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case uh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case dh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case hh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case fh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ph:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case mh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case gh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case _h:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case vh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case xh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case yh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Sh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case sc:case Mh:case Eh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case m_:case wh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Th:case Ah:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bw(s){switch(s){case sr:case o_:return{byteLength:1,components:1};case ca:case a_:case da:return{byteLength:2,components:1};case Fh:case Oh:return{byteLength:2,components:4};case hs:case Uh:case tr:return{byteLength:4,components:1};case l_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Rw(s,e,t,r,a,l,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new st,_=new WeakMap;let x;const p=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(O,N){return S?new OffscreenCanvas(O,N):lc("canvas")}function w(O,N,ne){let xe=1;const Me=qe(O);if((Me.width>ne||Me.height>ne)&&(xe=ne/Math.max(Me.width,Me.height)),xe<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const ge=Math.floor(xe*Me.width),Ge=Math.floor(xe*Me.height);x===void 0&&(x=E(ge,Ge));const Pe=N?E(ge,Ge):x;return Pe.width=ge,Pe.height=Ge,Pe.getContext("2d").drawImage(O,0,0,ge,Ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Me.width+"x"+Me.height+") to ("+ge+"x"+Ge+")."),Pe}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Me.width+"x"+Me.height+")."),O;return O}function M(O){return O.generateMipmaps}function g(O){s.generateMipmap(O)}function C(O){return O.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?s.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function R(O,N,ne,xe,Me=!1){if(O!==null){if(s[O]!==void 0)return s[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ge=N;if(N===s.RED&&(ne===s.FLOAT&&(ge=s.R32F),ne===s.HALF_FLOAT&&(ge=s.R16F),ne===s.UNSIGNED_BYTE&&(ge=s.R8)),N===s.RED_INTEGER&&(ne===s.UNSIGNED_BYTE&&(ge=s.R8UI),ne===s.UNSIGNED_SHORT&&(ge=s.R16UI),ne===s.UNSIGNED_INT&&(ge=s.R32UI),ne===s.BYTE&&(ge=s.R8I),ne===s.SHORT&&(ge=s.R16I),ne===s.INT&&(ge=s.R32I)),N===s.RG&&(ne===s.FLOAT&&(ge=s.RG32F),ne===s.HALF_FLOAT&&(ge=s.RG16F),ne===s.UNSIGNED_BYTE&&(ge=s.RG8)),N===s.RG_INTEGER&&(ne===s.UNSIGNED_BYTE&&(ge=s.RG8UI),ne===s.UNSIGNED_SHORT&&(ge=s.RG16UI),ne===s.UNSIGNED_INT&&(ge=s.RG32UI),ne===s.BYTE&&(ge=s.RG8I),ne===s.SHORT&&(ge=s.RG16I),ne===s.INT&&(ge=s.RG32I)),N===s.RGB_INTEGER&&(ne===s.UNSIGNED_BYTE&&(ge=s.RGB8UI),ne===s.UNSIGNED_SHORT&&(ge=s.RGB16UI),ne===s.UNSIGNED_INT&&(ge=s.RGB32UI),ne===s.BYTE&&(ge=s.RGB8I),ne===s.SHORT&&(ge=s.RGB16I),ne===s.INT&&(ge=s.RGB32I)),N===s.RGBA_INTEGER&&(ne===s.UNSIGNED_BYTE&&(ge=s.RGBA8UI),ne===s.UNSIGNED_SHORT&&(ge=s.RGBA16UI),ne===s.UNSIGNED_INT&&(ge=s.RGBA32UI),ne===s.BYTE&&(ge=s.RGBA8I),ne===s.SHORT&&(ge=s.RGBA16I),ne===s.INT&&(ge=s.RGBA32I)),N===s.RGB&&ne===s.UNSIGNED_INT_5_9_9_9_REV&&(ge=s.RGB9_E5),N===s.RGBA){const Ge=Me?fc:Et.getTransfer(xe);ne===s.FLOAT&&(ge=s.RGBA32F),ne===s.HALF_FLOAT&&(ge=s.RGBA16F),ne===s.UNSIGNED_BYTE&&(ge=Ge===Dt?s.SRGB8_ALPHA8:s.RGBA8),ne===s.UNSIGNED_SHORT_4_4_4_4&&(ge=s.RGBA4),ne===s.UNSIGNED_SHORT_5_5_5_1&&(ge=s.RGB5_A1)}return(ge===s.R16F||ge===s.R32F||ge===s.RG16F||ge===s.RG32F||ge===s.RGBA16F||ge===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function A(O,N){let ne;return O?N===null||N===hs||N===ho?ne=s.DEPTH24_STENCIL8:N===tr?ne=s.DEPTH32F_STENCIL8:N===ca&&(ne=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):N===null||N===hs||N===ho?ne=s.DEPTH_COMPONENT24:N===tr?ne=s.DEPTH_COMPONENT32F:N===ca&&(ne=s.DEPTH_COMPONENT16),ne}function F(O,N){return M(O)===!0||O.isFramebufferTexture&&O.minFilter!==wi&&O.minFilter!==Ii?Math.log2(Math.max(N.width,N.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?N.mipmaps.length:1}function L(O){const N=O.target;N.removeEventListener("dispose",L),k(N),N.isVideoTexture&&_.delete(N)}function I(O){const N=O.target;N.removeEventListener("dispose",I),T(N)}function k(O){const N=r.get(O);if(N.__webglInit===void 0)return;const ne=O.source,xe=p.get(ne);if(xe){const Me=xe[N.__cacheKey];Me.usedTimes--,Me.usedTimes===0&&P(O),Object.keys(xe).length===0&&p.delete(ne)}r.remove(O)}function P(O){const N=r.get(O);s.deleteTexture(N.__webglTexture);const ne=O.source,xe=p.get(ne);delete xe[N.__cacheKey],u.memory.textures--}function T(O){const N=r.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),r.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(N.__webglFramebuffer[xe]))for(let Me=0;Me<N.__webglFramebuffer[xe].length;Me++)s.deleteFramebuffer(N.__webglFramebuffer[xe][Me]);else s.deleteFramebuffer(N.__webglFramebuffer[xe]);N.__webglDepthbuffer&&s.deleteRenderbuffer(N.__webglDepthbuffer[xe])}else{if(Array.isArray(N.__webglFramebuffer))for(let xe=0;xe<N.__webglFramebuffer.length;xe++)s.deleteFramebuffer(N.__webglFramebuffer[xe]);else s.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&s.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&s.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let xe=0;xe<N.__webglColorRenderbuffer.length;xe++)N.__webglColorRenderbuffer[xe]&&s.deleteRenderbuffer(N.__webglColorRenderbuffer[xe]);N.__webglDepthRenderbuffer&&s.deleteRenderbuffer(N.__webglDepthRenderbuffer)}const ne=O.textures;for(let xe=0,Me=ne.length;xe<Me;xe++){const ge=r.get(ne[xe]);ge.__webglTexture&&(s.deleteTexture(ge.__webglTexture),u.memory.textures--),r.remove(ne[xe])}r.remove(O)}let B=0;function Y(){B=0}function Q(){const O=B;return O>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+a.maxTextures),B+=1,O}function ie(O){const N=[];return N.push(O.wrapS),N.push(O.wrapT),N.push(O.wrapR||0),N.push(O.magFilter),N.push(O.minFilter),N.push(O.anisotropy),N.push(O.internalFormat),N.push(O.format),N.push(O.type),N.push(O.generateMipmaps),N.push(O.premultiplyAlpha),N.push(O.flipY),N.push(O.unpackAlignment),N.push(O.colorSpace),N.join()}function he(O,N){const ne=r.get(O);if(O.isVideoTexture&&Ze(O),O.isRenderTargetTexture===!1&&O.version>0&&ne.__version!==O.version){const xe=O.image;if(xe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(ne,O,N);return}}t.bindTexture(s.TEXTURE_2D,ne.__webglTexture,s.TEXTURE0+N)}function le(O,N){const ne=r.get(O);if(O.version>0&&ne.__version!==O.version){G(ne,O,N);return}t.bindTexture(s.TEXTURE_2D_ARRAY,ne.__webglTexture,s.TEXTURE0+N)}function fe(O,N){const ne=r.get(O);if(O.version>0&&ne.__version!==O.version){G(ne,O,N);return}t.bindTexture(s.TEXTURE_3D,ne.__webglTexture,s.TEXTURE0+N)}function V(O,N){const ne=r.get(O);if(O.version>0&&ne.__version!==O.version){ce(ne,O,N);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture,s.TEXTURE0+N)}const ue={[la]:s.REPEAT,[cs]:s.CLAMP_TO_EDGE,[eh]:s.MIRRORED_REPEAT},re={[wi]:s.NEAREST,[px]:s.NEAREST_MIPMAP_NEAREST,[Ml]:s.NEAREST_MIPMAP_LINEAR,[Ii]:s.LINEAR,[td]:s.LINEAR_MIPMAP_NEAREST,[us]:s.LINEAR_MIPMAP_LINEAR},U={[vx]:s.NEVER,[wx]:s.ALWAYS,[xx]:s.LESS,[g_]:s.LEQUAL,[yx]:s.EQUAL,[Ex]:s.GEQUAL,[Sx]:s.GREATER,[Mx]:s.NOTEQUAL};function X(O,N){if(N.type===tr&&e.has("OES_texture_float_linear")===!1&&(N.magFilter===Ii||N.magFilter===td||N.magFilter===Ml||N.magFilter===us||N.minFilter===Ii||N.minFilter===td||N.minFilter===Ml||N.minFilter===us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(O,s.TEXTURE_WRAP_S,ue[N.wrapS]),s.texParameteri(O,s.TEXTURE_WRAP_T,ue[N.wrapT]),(O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY)&&s.texParameteri(O,s.TEXTURE_WRAP_R,ue[N.wrapR]),s.texParameteri(O,s.TEXTURE_MAG_FILTER,re[N.magFilter]),s.texParameteri(O,s.TEXTURE_MIN_FILTER,re[N.minFilter]),N.compareFunction&&(s.texParameteri(O,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(O,s.TEXTURE_COMPARE_FUNC,U[N.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(N.magFilter===wi||N.minFilter!==Ml&&N.minFilter!==us||N.type===tr&&e.has("OES_texture_float_linear")===!1)return;if(N.anisotropy>1||r.get(N).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");s.texParameterf(O,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,a.getMaxAnisotropy())),r.get(N).__currentAnisotropy=N.anisotropy}}}function pe(O,N){let ne=!1;O.__webglInit===void 0&&(O.__webglInit=!0,N.addEventListener("dispose",L));const xe=N.source;let Me=p.get(xe);Me===void 0&&(Me={},p.set(xe,Me));const ge=ie(N);if(ge!==O.__cacheKey){Me[ge]===void 0&&(Me[ge]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,ne=!0),Me[ge].usedTimes++;const Ge=Me[O.__cacheKey];Ge!==void 0&&(Me[O.__cacheKey].usedTimes--,Ge.usedTimes===0&&P(N)),O.__cacheKey=ge,O.__webglTexture=Me[ge].texture}return ne}function G(O,N,ne){let xe=s.TEXTURE_2D;(N.isDataArrayTexture||N.isCompressedArrayTexture)&&(xe=s.TEXTURE_2D_ARRAY),N.isData3DTexture&&(xe=s.TEXTURE_3D);const Me=pe(O,N),ge=N.source;t.bindTexture(xe,O.__webglTexture,s.TEXTURE0+ne);const Ge=r.get(ge);if(ge.version!==Ge.__version||Me===!0){t.activeTexture(s.TEXTURE0+ne);const Pe=Et.getPrimaries(Et.workingColorSpace),Oe=N.colorSpace===Ir?null:Et.getPrimaries(N.colorSpace),ft=N.colorSpace===Ir||Pe===Oe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,N.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,N.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Te=w(N.image,!1,a.maxTextureSize);Te=Ct(N,Te);const ze=l.convert(N.format,N.colorSpace),tt=l.convert(N.type);let nt=R(N.internalFormat,ze,tt,N.colorSpace,N.isVideoTexture);X(xe,N);let Be;const mt=N.mipmaps,lt=N.isVideoTexture!==!0,bt=Ge.__version===void 0||Me===!0,$=ge.dataReady,Ne=F(N,Te);if(N.isDepthTexture)nt=A(N.format===fo,N.type),bt&&(lt?t.texStorage2D(s.TEXTURE_2D,1,nt,Te.width,Te.height):t.texImage2D(s.TEXTURE_2D,0,nt,Te.width,Te.height,0,ze,tt,null));else if(N.isDataTexture)if(mt.length>0){lt&&bt&&t.texStorage2D(s.TEXTURE_2D,Ne,nt,mt[0].width,mt[0].height);for(let de=0,ve=mt.length;de<ve;de++)Be=mt[de],lt?$&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,Be.width,Be.height,ze,tt,Be.data):t.texImage2D(s.TEXTURE_2D,de,nt,Be.width,Be.height,0,ze,tt,Be.data);N.generateMipmaps=!1}else lt?(bt&&t.texStorage2D(s.TEXTURE_2D,Ne,nt,Te.width,Te.height),$&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Te.width,Te.height,ze,tt,Te.data)):t.texImage2D(s.TEXTURE_2D,0,nt,Te.width,Te.height,0,ze,tt,Te.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){lt&&bt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,nt,mt[0].width,mt[0].height,Te.depth);for(let de=0,ve=mt.length;de<ve;de++)if(Be=mt[de],N.format!==Mi)if(ze!==null)if(lt){if($)if(N.layerUpdates.size>0){const Ue=Ag(Be.width,Be.height,N.format,N.type);for(const Ie of N.layerUpdates){const ct=Be.data.subarray(Ie*Ue/Be.data.BYTES_PER_ELEMENT,(Ie+1)*Ue/Be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,Ie,Be.width,Be.height,1,ze,ct)}N.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,Be.width,Be.height,Te.depth,ze,Be.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,de,nt,Be.width,Be.height,Te.depth,0,Be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?$&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,Be.width,Be.height,Te.depth,ze,tt,Be.data):t.texImage3D(s.TEXTURE_2D_ARRAY,de,nt,Be.width,Be.height,Te.depth,0,ze,tt,Be.data)}else{lt&&bt&&t.texStorage2D(s.TEXTURE_2D,Ne,nt,mt[0].width,mt[0].height);for(let de=0,ve=mt.length;de<ve;de++)Be=mt[de],N.format!==Mi?ze!==null?lt?$&&t.compressedTexSubImage2D(s.TEXTURE_2D,de,0,0,Be.width,Be.height,ze,Be.data):t.compressedTexImage2D(s.TEXTURE_2D,de,nt,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?$&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,Be.width,Be.height,ze,tt,Be.data):t.texImage2D(s.TEXTURE_2D,de,nt,Be.width,Be.height,0,ze,tt,Be.data)}else if(N.isDataArrayTexture)if(lt){if(bt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,nt,Te.width,Te.height,Te.depth),$)if(N.layerUpdates.size>0){const de=Ag(Te.width,Te.height,N.format,N.type);for(const ve of N.layerUpdates){const Ue=Te.data.subarray(ve*de/Te.data.BYTES_PER_ELEMENT,(ve+1)*de/Te.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ve,Te.width,Te.height,1,ze,tt,Ue)}N.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Te.width,Te.height,Te.depth,ze,tt,Te.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,nt,Te.width,Te.height,Te.depth,0,ze,tt,Te.data);else if(N.isData3DTexture)lt?(bt&&t.texStorage3D(s.TEXTURE_3D,Ne,nt,Te.width,Te.height,Te.depth),$&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Te.width,Te.height,Te.depth,ze,tt,Te.data)):t.texImage3D(s.TEXTURE_3D,0,nt,Te.width,Te.height,Te.depth,0,ze,tt,Te.data);else if(N.isFramebufferTexture){if(bt)if(lt)t.texStorage2D(s.TEXTURE_2D,Ne,nt,Te.width,Te.height);else{let de=Te.width,ve=Te.height;for(let Ue=0;Ue<Ne;Ue++)t.texImage2D(s.TEXTURE_2D,Ue,nt,de,ve,0,ze,tt,null),de>>=1,ve>>=1}}else if(mt.length>0){if(lt&&bt){const de=qe(mt[0]);t.texStorage2D(s.TEXTURE_2D,Ne,nt,de.width,de.height)}for(let de=0,ve=mt.length;de<ve;de++)Be=mt[de],lt?$&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,ze,tt,Be):t.texImage2D(s.TEXTURE_2D,de,nt,ze,tt,Be);N.generateMipmaps=!1}else if(lt){if(bt){const de=qe(Te);t.texStorage2D(s.TEXTURE_2D,Ne,nt,de.width,de.height)}$&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ze,tt,Te)}else t.texImage2D(s.TEXTURE_2D,0,nt,ze,tt,Te);M(N)&&g(xe),Ge.__version=ge.version,N.onUpdate&&N.onUpdate(N)}O.__version=N.version}function ce(O,N,ne){if(N.image.length!==6)return;const xe=pe(O,N),Me=N.source;t.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+ne);const ge=r.get(Me);if(Me.version!==ge.__version||xe===!0){t.activeTexture(s.TEXTURE0+ne);const Ge=Et.getPrimaries(Et.workingColorSpace),Pe=N.colorSpace===Ir?null:Et.getPrimaries(N.colorSpace),Oe=N.colorSpace===Ir||Ge===Pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,N.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,N.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);const ft=N.isCompressedTexture||N.image[0].isCompressedTexture,Te=N.image[0]&&N.image[0].isDataTexture,ze=[];for(let ve=0;ve<6;ve++)!ft&&!Te?ze[ve]=w(N.image[ve],!0,a.maxCubemapSize):ze[ve]=Te?N.image[ve].image:N.image[ve],ze[ve]=Ct(N,ze[ve]);const tt=ze[0],nt=l.convert(N.format,N.colorSpace),Be=l.convert(N.type),mt=R(N.internalFormat,nt,Be,N.colorSpace),lt=N.isVideoTexture!==!0,bt=ge.__version===void 0||xe===!0,$=Me.dataReady;let Ne=F(N,tt);X(s.TEXTURE_CUBE_MAP,N);let de;if(ft){lt&&bt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,mt,tt.width,tt.height);for(let ve=0;ve<6;ve++){de=ze[ve].mipmaps;for(let Ue=0;Ue<de.length;Ue++){const Ie=de[Ue];N.format!==Mi?nt!==null?lt?$&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue,0,0,Ie.width,Ie.height,nt,Ie.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue,mt,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):lt?$&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue,0,0,Ie.width,Ie.height,nt,Be,Ie.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue,mt,Ie.width,Ie.height,0,nt,Be,Ie.data)}}}else{if(de=N.mipmaps,lt&&bt){de.length>0&&Ne++;const ve=qe(ze[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,mt,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(Te){lt?$&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ze[ve].width,ze[ve].height,nt,Be,ze[ve].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,mt,ze[ve].width,ze[ve].height,0,nt,Be,ze[ve].data);for(let Ue=0;Ue<de.length;Ue++){const ct=de[Ue].image[ve].image;lt?$&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue+1,0,0,ct.width,ct.height,nt,Be,ct.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue+1,mt,ct.width,ct.height,0,nt,Be,ct.data)}}else{lt?$&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,nt,Be,ze[ve]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,mt,nt,Be,ze[ve]);for(let Ue=0;Ue<de.length;Ue++){const Ie=de[Ue];lt?$&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue+1,0,0,nt,Be,Ie.image[ve]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ue+1,mt,nt,Be,Ie.image[ve])}}}M(N)&&g(s.TEXTURE_CUBE_MAP),ge.__version=Me.version,N.onUpdate&&N.onUpdate(N)}O.__version=N.version}function me(O,N,ne,xe,Me,ge){const Ge=l.convert(ne.format,ne.colorSpace),Pe=l.convert(ne.type),Oe=R(ne.internalFormat,Ge,Pe,ne.colorSpace),ft=r.get(N),Te=r.get(ne);if(Te.__renderTarget=N,!ft.__hasExternalTextures){const ze=Math.max(1,N.width>>ge),tt=Math.max(1,N.height>>ge);Me===s.TEXTURE_3D||Me===s.TEXTURE_2D_ARRAY?t.texImage3D(Me,ge,Oe,ze,tt,N.depth,0,Ge,Pe,null):t.texImage2D(Me,ge,Oe,ze,tt,0,Ge,Pe,null)}t.bindFramebuffer(s.FRAMEBUFFER,O),Qe(N)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xe,Me,Te.__webglTexture,0,Ke(N)):(Me===s.TEXTURE_2D||Me>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Me<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,xe,Me,Te.__webglTexture,ge),t.bindFramebuffer(s.FRAMEBUFFER,null)}function te(O,N,ne){if(s.bindRenderbuffer(s.RENDERBUFFER,O),N.depthBuffer){const xe=N.depthTexture,Me=xe&&xe.isDepthTexture?xe.type:null,ge=A(N.stencilBuffer,Me),Ge=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=Ke(N);Qe(N)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pe,ge,N.width,N.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,ge,N.width,N.height):s.renderbufferStorage(s.RENDERBUFFER,ge,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ge,s.RENDERBUFFER,O)}else{const xe=N.textures;for(let Me=0;Me<xe.length;Me++){const ge=xe[Me],Ge=l.convert(ge.format,ge.colorSpace),Pe=l.convert(ge.type),Oe=R(ge.internalFormat,Ge,Pe,ge.colorSpace),ft=Ke(N);ne&&Qe(N)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ft,Oe,N.width,N.height):Qe(N)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ft,Oe,N.width,N.height):s.renderbufferStorage(s.RENDERBUFFER,Oe,N.width,N.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function _e(O,N){if(N&&N.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,O),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const xe=r.get(N.depthTexture);xe.__renderTarget=N,(!xe.__webglTexture||N.depthTexture.image.width!==N.width||N.depthTexture.image.height!==N.height)&&(N.depthTexture.image.width=N.width,N.depthTexture.image.height=N.height,N.depthTexture.needsUpdate=!0),he(N.depthTexture,0);const Me=xe.__webglTexture,ge=Ke(N);if(N.depthTexture.format===oo)Qe(N)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Me,0,ge):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Me,0);else if(N.depthTexture.format===fo)Qe(N)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Me,0,ge):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Me,0);else throw new Error("Unknown depthTexture format")}function ye(O){const N=r.get(O),ne=O.isWebGLCubeRenderTarget===!0;if(N.__boundDepthTexture!==O.depthTexture){const xe=O.depthTexture;if(N.__depthDisposeCallback&&N.__depthDisposeCallback(),xe){const Me=()=>{delete N.__boundDepthTexture,delete N.__depthDisposeCallback,xe.removeEventListener("dispose",Me)};xe.addEventListener("dispose",Me),N.__depthDisposeCallback=Me}N.__boundDepthTexture=xe}if(O.depthTexture&&!N.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");_e(N.__webglFramebuffer,O)}else if(ne){N.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(s.FRAMEBUFFER,N.__webglFramebuffer[xe]),N.__webglDepthbuffer[xe]===void 0)N.__webglDepthbuffer[xe]=s.createRenderbuffer(),te(N.__webglDepthbuffer[xe],O,!1);else{const Me=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=N.__webglDepthbuffer[xe];s.bindRenderbuffer(s.RENDERBUFFER,ge),s.framebufferRenderbuffer(s.FRAMEBUFFER,Me,s.RENDERBUFFER,ge)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer===void 0)N.__webglDepthbuffer=s.createRenderbuffer(),te(N.__webglDepthbuffer,O,!1);else{const xe=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=N.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Me),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,Me)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function De(O,N,ne){const xe=r.get(O);N!==void 0&&me(xe.__webglFramebuffer,O,O.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ne!==void 0&&ye(O)}function yt(O){const N=O.texture,ne=r.get(O),xe=r.get(N);O.addEventListener("dispose",I);const Me=O.textures,ge=O.isWebGLCubeRenderTarget===!0,Ge=Me.length>1;if(Ge||(xe.__webglTexture===void 0&&(xe.__webglTexture=s.createTexture()),xe.__version=N.version,u.memory.textures++),ge){ne.__webglFramebuffer=[];for(let Pe=0;Pe<6;Pe++)if(N.mipmaps&&N.mipmaps.length>0){ne.__webglFramebuffer[Pe]=[];for(let Oe=0;Oe<N.mipmaps.length;Oe++)ne.__webglFramebuffer[Pe][Oe]=s.createFramebuffer()}else ne.__webglFramebuffer[Pe]=s.createFramebuffer()}else{if(N.mipmaps&&N.mipmaps.length>0){ne.__webglFramebuffer=[];for(let Pe=0;Pe<N.mipmaps.length;Pe++)ne.__webglFramebuffer[Pe]=s.createFramebuffer()}else ne.__webglFramebuffer=s.createFramebuffer();if(Ge)for(let Pe=0,Oe=Me.length;Pe<Oe;Pe++){const ft=r.get(Me[Pe]);ft.__webglTexture===void 0&&(ft.__webglTexture=s.createTexture(),u.memory.textures++)}if(O.samples>0&&Qe(O)===!1){ne.__webglMultisampledFramebuffer=s.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let Pe=0;Pe<Me.length;Pe++){const Oe=Me[Pe];ne.__webglColorRenderbuffer[Pe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ne.__webglColorRenderbuffer[Pe]);const ft=l.convert(Oe.format,Oe.colorSpace),Te=l.convert(Oe.type),ze=R(Oe.internalFormat,ft,Te,Oe.colorSpace,O.isXRRenderTarget===!0),tt=Ke(O);s.renderbufferStorageMultisample(s.RENDERBUFFER,tt,ze,O.width,O.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,ne.__webglColorRenderbuffer[Pe])}s.bindRenderbuffer(s.RENDERBUFFER,null),O.depthBuffer&&(ne.__webglDepthRenderbuffer=s.createRenderbuffer(),te(ne.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ge){t.bindTexture(s.TEXTURE_CUBE_MAP,xe.__webglTexture),X(s.TEXTURE_CUBE_MAP,N);for(let Pe=0;Pe<6;Pe++)if(N.mipmaps&&N.mipmaps.length>0)for(let Oe=0;Oe<N.mipmaps.length;Oe++)me(ne.__webglFramebuffer[Pe][Oe],O,N,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Oe);else me(ne.__webglFramebuffer[Pe],O,N,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0);M(N)&&g(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ge){for(let Pe=0,Oe=Me.length;Pe<Oe;Pe++){const ft=Me[Pe],Te=r.get(ft);t.bindTexture(s.TEXTURE_2D,Te.__webglTexture),X(s.TEXTURE_2D,ft),me(ne.__webglFramebuffer,O,ft,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,0),M(ft)&&g(s.TEXTURE_2D)}t.unbindTexture()}else{let Pe=s.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Pe=O.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Pe,xe.__webglTexture),X(Pe,N),N.mipmaps&&N.mipmaps.length>0)for(let Oe=0;Oe<N.mipmaps.length;Oe++)me(ne.__webglFramebuffer[Oe],O,N,s.COLOR_ATTACHMENT0,Pe,Oe);else me(ne.__webglFramebuffer,O,N,s.COLOR_ATTACHMENT0,Pe,0);M(N)&&g(Pe),t.unbindTexture()}O.depthBuffer&&ye(O)}function pt(O){const N=O.textures;for(let ne=0,xe=N.length;ne<xe;ne++){const Me=N[ne];if(M(Me)){const ge=C(O),Ge=r.get(Me).__webglTexture;t.bindTexture(ge,Ge),g(ge),t.unbindTexture()}}}const Rt=[],q=[];function cn(O){if(O.samples>0){if(Qe(O)===!1){const N=O.textures,ne=O.width,xe=O.height;let Me=s.COLOR_BUFFER_BIT;const ge=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ge=r.get(O),Pe=N.length>1;if(Pe)for(let Oe=0;Oe<N.length;Oe++)t.bindFramebuffer(s.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let Oe=0;Oe<N.length;Oe++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(Me|=s.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(Me|=s.STENCIL_BUFFER_BIT)),Pe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ge.__webglColorRenderbuffer[Oe]);const ft=r.get(N[Oe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ft,0)}s.blitFramebuffer(0,0,ne,xe,0,0,ne,xe,Me,s.NEAREST),f===!0&&(Rt.length=0,q.length=0,Rt.push(s.COLOR_ATTACHMENT0+Oe),O.depthBuffer&&O.resolveDepthBuffer===!1&&(Rt.push(ge),q.push(ge),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,q)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Rt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Pe)for(let Oe=0;Oe<N.length;Oe++){t.bindFramebuffer(s.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.RENDERBUFFER,Ge.__webglColorRenderbuffer[Oe]);const ft=r.get(N[Oe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Oe,s.TEXTURE_2D,ft,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&f){const N=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[N])}}}function Ke(O){return Math.min(a.maxSamples,O.samples)}function Qe(O){const N=r.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function Ze(O){const N=u.render.frame;_.get(O)!==N&&(_.set(O,N),O.update())}function Ct(O,N){const ne=O.colorSpace,xe=O.format,Me=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||ne!==mo&&ne!==Ir&&(Et.getTransfer(ne)===Dt?(xe!==Mi||Me!==sr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),N}function qe(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(m.width=O.naturalWidth||O.width,m.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(m.width=O.displayWidth,m.height=O.displayHeight):(m.width=O.width,m.height=O.height),m}this.allocateTextureUnit=Q,this.resetTextureUnits=Y,this.setTexture2D=he,this.setTexture2DArray=le,this.setTexture3D=fe,this.setTextureCube=V,this.rebindTextures=De,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=cn,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=me,this.useMultisampledRTT=Qe}function Cw(s,e){function t(r,a=Ir){let l;const u=Et.getTransfer(a);if(r===sr)return s.UNSIGNED_BYTE;if(r===Fh)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Oh)return s.UNSIGNED_SHORT_5_5_5_1;if(r===l_)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===o_)return s.BYTE;if(r===a_)return s.SHORT;if(r===ca)return s.UNSIGNED_SHORT;if(r===Uh)return s.INT;if(r===hs)return s.UNSIGNED_INT;if(r===tr)return s.FLOAT;if(r===da)return s.HALF_FLOAT;if(r===c_)return s.ALPHA;if(r===u_)return s.RGB;if(r===Mi)return s.RGBA;if(r===d_)return s.LUMINANCE;if(r===h_)return s.LUMINANCE_ALPHA;if(r===oo)return s.DEPTH_COMPONENT;if(r===fo)return s.DEPTH_STENCIL;if(r===f_)return s.RED;if(r===kh)return s.RED_INTEGER;if(r===p_)return s.RG;if(r===zh)return s.RG_INTEGER;if(r===Bh)return s.RGBA_INTEGER;if(r===tc||r===nc||r===ic||r===rc)if(u===Dt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===tc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===nc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ic)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===rc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===tc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===nc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ic)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===rc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===th||r===nh||r===ih||r===rh)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===th)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===nh)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ih)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===rh)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===sh||r===oh||r===ah)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===sh||r===oh)return u===Dt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===ah)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===lh||r===ch||r===uh||r===dh||r===hh||r===fh||r===ph||r===mh||r===gh||r===_h||r===vh||r===xh||r===yh||r===Sh)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===lh)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ch)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===uh)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===dh)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===hh)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===fh)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ph)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===mh)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===gh)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===_h)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===vh)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===xh)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===yh)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Sh)return u===Dt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===sc||r===Mh||r===Eh)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===sc)return u===Dt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Mh)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Eh)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===m_||r===wh||r===Th||r===Ah)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===sc)return l.COMPRESSED_RED_RGTC1_EXT;if(r===wh)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Th)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ah)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ho?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}class Pw extends Qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ir extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Nw={type:"move"};class Cd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ir,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ir,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ir,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let a=null,l=null,u=null;const d=this._targetRay,f=this._grip,m=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(m&&e.hand){u=!0;for(const w of e.hand.values()){const M=t.getJointPose(w,r),g=this._getHandJoint(m,w);M!==null&&(g.matrix.fromArray(M.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=M.radius),g.visible=M!==null}const _=m.joints["index-finger-tip"],x=m.joints["thumb-tip"],p=_.position.distanceTo(x.position),S=.02,E=.005;m.inputState.pinching&&p>S+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&p<=S-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(f.matrix.fromArray(l.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,l.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(l.linearVelocity)):f.hasLinearVelocity=!1,l.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(l.angularVelocity)):f.hasAngularVelocity=!1));d!==null&&(a=t.getPose(e.targetRaySpace,r),a===null&&l!==null&&(a=l),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(Nw)))}return d!==null&&(d.visible=a!==null),f!==null&&(f.visible=l!==null),m!==null&&(m.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new ir;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const Lw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dw=`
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

}`;class Iw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const a=new Dn,l=e.properties.get(a);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new zr({vertexShader:Lw,fragmentShader:Dw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new ma(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Uw extends ps{constructor(e,t){super();const r=this;let a=null,l=1,u=null,d="local-floor",f=1,m=null,_=null,x=null,p=null,S=null,E=null;const w=new Iw,M=t.getContextAttributes();let g=null,C=null;const R=[],A=[],F=new st;let L=null;const I=new Qn;I.viewport=new Ut;const k=new Qn;k.viewport=new Ut;const P=[I,k],T=new Pw;let B=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ce=R[G];return ce===void 0&&(ce=new Cd,R[G]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(G){let ce=R[G];return ce===void 0&&(ce=new Cd,R[G]=ce),ce.getGripSpace()},this.getHand=function(G){let ce=R[G];return ce===void 0&&(ce=new Cd,R[G]=ce),ce.getHandSpace()};function Q(G){const ce=A.indexOf(G.inputSource);if(ce===-1)return;const me=R[ce];me!==void 0&&(me.update(G.inputSource,G.frame,m||u),me.dispatchEvent({type:G.type,data:G.inputSource}))}function ie(){a.removeEventListener("select",Q),a.removeEventListener("selectstart",Q),a.removeEventListener("selectend",Q),a.removeEventListener("squeeze",Q),a.removeEventListener("squeezestart",Q),a.removeEventListener("squeezeend",Q),a.removeEventListener("end",ie),a.removeEventListener("inputsourceschange",he);for(let G=0;G<R.length;G++){const ce=A[G];ce!==null&&(A[G]=null,R[G].disconnect(ce))}B=null,Y=null,w.reset(),e.setRenderTarget(g),S=null,p=null,x=null,a=null,C=null,pe.stop(),r.isPresenting=!1,e.setPixelRatio(L),e.setSize(F.width,F.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){l=G,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){d=G,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||u},this.setReferenceSpace=function(G){m=G},this.getBaseLayer=function(){return p!==null?p:S},this.getBinding=function(){return x},this.getFrame=function(){return E},this.getSession=function(){return a},this.setSession=async function(G){if(a=G,a!==null){if(g=e.getRenderTarget(),a.addEventListener("select",Q),a.addEventListener("selectstart",Q),a.addEventListener("selectend",Q),a.addEventListener("squeeze",Q),a.addEventListener("squeezestart",Q),a.addEventListener("squeezeend",Q),a.addEventListener("end",ie),a.addEventListener("inputsourceschange",he),M.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(F),a.renderState.layers===void 0){const ce={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:l};S=new XRWebGLLayer(a,t,ce),a.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),C=new fs(S.framebufferWidth,S.framebufferHeight,{format:Mi,type:sr,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}else{let ce=null,me=null,te=null;M.depth&&(te=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=M.stencil?fo:oo,me=M.stencil?ho:hs);const _e={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:l};x=new XRWebGLBinding(a,t),p=x.createProjectionLayer(_e),a.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),C=new fs(p.textureWidth,p.textureHeight,{format:Mi,type:sr,depthTexture:new C_(p.textureWidth,p.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(f),m=null,u=await a.requestReferenceSpace(d),pe.setContext(a),pe.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function he(G){for(let ce=0;ce<G.removed.length;ce++){const me=G.removed[ce],te=A.indexOf(me);te>=0&&(A[te]=null,R[te].disconnect(me))}for(let ce=0;ce<G.added.length;ce++){const me=G.added[ce];let te=A.indexOf(me);if(te===-1){for(let ye=0;ye<R.length;ye++)if(ye>=A.length){A.push(me),te=ye;break}else if(A[ye]===null){A[ye]=me,te=ye;break}if(te===-1)break}const _e=R[te];_e&&_e.connect(me)}}const le=new H,fe=new H;function V(G,ce,me){le.setFromMatrixPosition(ce.matrixWorld),fe.setFromMatrixPosition(me.matrixWorld);const te=le.distanceTo(fe),_e=ce.projectionMatrix.elements,ye=me.projectionMatrix.elements,De=_e[14]/(_e[10]-1),yt=_e[14]/(_e[10]+1),pt=(_e[9]+1)/_e[5],Rt=(_e[9]-1)/_e[5],q=(_e[8]-1)/_e[0],cn=(ye[8]+1)/ye[0],Ke=De*q,Qe=De*cn,Ze=te/(-q+cn),Ct=Ze*-q;if(ce.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Ct),G.translateZ(Ze),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),_e[10]===-1)G.projectionMatrix.copy(ce.projectionMatrix),G.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{const qe=De+Ze,O=yt+Ze,N=Ke-Ct,ne=Qe+(te-Ct),xe=pt*yt/O*qe,Me=Rt*yt/O*qe;G.projectionMatrix.makePerspective(N,ne,xe,Me,qe,O),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function ue(G,ce){ce===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ce.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(a===null)return;let ce=G.near,me=G.far;w.texture!==null&&(w.depthNear>0&&(ce=w.depthNear),w.depthFar>0&&(me=w.depthFar)),T.near=k.near=I.near=ce,T.far=k.far=I.far=me,(B!==T.near||Y!==T.far)&&(a.updateRenderState({depthNear:T.near,depthFar:T.far}),B=T.near,Y=T.far),I.layers.mask=G.layers.mask|2,k.layers.mask=G.layers.mask|4,T.layers.mask=I.layers.mask|k.layers.mask;const te=G.parent,_e=T.cameras;ue(T,te);for(let ye=0;ye<_e.length;ye++)ue(_e[ye],te);_e.length===2?V(T,I,k):T.projectionMatrix.copy(I.projectionMatrix),re(G,T,te)};function re(G,ce,me){me===null?G.matrix.copy(ce.matrixWorld):(G.matrix.copy(me.matrixWorld),G.matrix.invert(),G.matrix.multiply(ce.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ce.projectionMatrix),G.projectionMatrixInverse.copy(ce.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=bh*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(p===null&&S===null))return f},this.setFoveation=function(G){f=G,p!==null&&(p.fixedFoveation=G),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=G)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(T)};let U=null;function X(G,ce){if(_=ce.getViewerPose(m||u),E=ce,_!==null){const me=_.views;S!==null&&(e.setRenderTargetFramebuffer(C,S.framebuffer),e.setRenderTarget(C));let te=!1;me.length!==T.cameras.length&&(T.cameras.length=0,te=!0);for(let ye=0;ye<me.length;ye++){const De=me[ye];let yt=null;if(S!==null)yt=S.getViewport(De);else{const Rt=x.getViewSubImage(p,De);yt=Rt.viewport,ye===0&&(e.setRenderTargetTextures(C,Rt.colorTexture,p.ignoreDepthValues?void 0:Rt.depthStencilTexture),e.setRenderTarget(C))}let pt=P[ye];pt===void 0&&(pt=new Qn,pt.layers.enable(ye),pt.viewport=new Ut,P[ye]=pt),pt.matrix.fromArray(De.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(De.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(yt.x,yt.y,yt.width,yt.height),ye===0&&(T.matrix.copy(pt.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),te===!0&&T.cameras.push(pt)}const _e=a.enabledFeatures;if(_e&&_e.includes("depth-sensing")){const ye=x.getDepthInformation(me[0]);ye&&ye.isValid&&ye.texture&&w.init(e,ye,a.renderState)}}for(let me=0;me<R.length;me++){const te=A[me],_e=R[me];te!==null&&_e!==void 0&&_e.update(te,ce,m||u)}U&&U(G,ce),ce.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ce}),E=null}const pe=new b_;pe.setAnimationLoop(X),this.setAnimationLoop=function(G){U=G},this.dispose=function(){}}}const ss=new Ai,Fw=new kt;function Ow(s,e){function t(M,g){M.matrixAutoUpdate===!0&&M.updateMatrix(),g.value.copy(M.matrix)}function r(M,g){g.color.getRGB(M.fogColor.value,w_(s)),g.isFog?(M.fogNear.value=g.near,M.fogFar.value=g.far):g.isFogExp2&&(M.fogDensity.value=g.density)}function a(M,g,C,R,A){g.isMeshBasicMaterial||g.isMeshLambertMaterial?l(M,g):g.isMeshToonMaterial?(l(M,g),x(M,g)):g.isMeshPhongMaterial?(l(M,g),_(M,g)):g.isMeshStandardMaterial?(l(M,g),p(M,g),g.isMeshPhysicalMaterial&&S(M,g,A)):g.isMeshMatcapMaterial?(l(M,g),E(M,g)):g.isMeshDepthMaterial?l(M,g):g.isMeshDistanceMaterial?(l(M,g),w(M,g)):g.isMeshNormalMaterial?l(M,g):g.isLineBasicMaterial?(u(M,g),g.isLineDashedMaterial&&d(M,g)):g.isPointsMaterial?f(M,g,C,R):g.isSpriteMaterial?m(M,g):g.isShadowMaterial?(M.color.value.copy(g.color),M.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function l(M,g){M.opacity.value=g.opacity,g.color&&M.diffuse.value.copy(g.color),g.emissive&&M.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(M.map.value=g.map,t(g.map,M.mapTransform)),g.alphaMap&&(M.alphaMap.value=g.alphaMap,t(g.alphaMap,M.alphaMapTransform)),g.bumpMap&&(M.bumpMap.value=g.bumpMap,t(g.bumpMap,M.bumpMapTransform),M.bumpScale.value=g.bumpScale,g.side===Ln&&(M.bumpScale.value*=-1)),g.normalMap&&(M.normalMap.value=g.normalMap,t(g.normalMap,M.normalMapTransform),M.normalScale.value.copy(g.normalScale),g.side===Ln&&M.normalScale.value.negate()),g.displacementMap&&(M.displacementMap.value=g.displacementMap,t(g.displacementMap,M.displacementMapTransform),M.displacementScale.value=g.displacementScale,M.displacementBias.value=g.displacementBias),g.emissiveMap&&(M.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,M.emissiveMapTransform)),g.specularMap&&(M.specularMap.value=g.specularMap,t(g.specularMap,M.specularMapTransform)),g.alphaTest>0&&(M.alphaTest.value=g.alphaTest);const C=e.get(g),R=C.envMap,A=C.envMapRotation;R&&(M.envMap.value=R,ss.copy(A),ss.x*=-1,ss.y*=-1,ss.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),M.envMapRotation.value.setFromMatrix4(Fw.makeRotationFromEuler(ss)),M.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=g.reflectivity,M.ior.value=g.ior,M.refractionRatio.value=g.refractionRatio),g.lightMap&&(M.lightMap.value=g.lightMap,M.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,M.lightMapTransform)),g.aoMap&&(M.aoMap.value=g.aoMap,M.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,M.aoMapTransform))}function u(M,g){M.diffuse.value.copy(g.color),M.opacity.value=g.opacity,g.map&&(M.map.value=g.map,t(g.map,M.mapTransform))}function d(M,g){M.dashSize.value=g.dashSize,M.totalSize.value=g.dashSize+g.gapSize,M.scale.value=g.scale}function f(M,g,C,R){M.diffuse.value.copy(g.color),M.opacity.value=g.opacity,M.size.value=g.size*C,M.scale.value=R*.5,g.map&&(M.map.value=g.map,t(g.map,M.uvTransform)),g.alphaMap&&(M.alphaMap.value=g.alphaMap,t(g.alphaMap,M.alphaMapTransform)),g.alphaTest>0&&(M.alphaTest.value=g.alphaTest)}function m(M,g){M.diffuse.value.copy(g.color),M.opacity.value=g.opacity,M.rotation.value=g.rotation,g.map&&(M.map.value=g.map,t(g.map,M.mapTransform)),g.alphaMap&&(M.alphaMap.value=g.alphaMap,t(g.alphaMap,M.alphaMapTransform)),g.alphaTest>0&&(M.alphaTest.value=g.alphaTest)}function _(M,g){M.specular.value.copy(g.specular),M.shininess.value=Math.max(g.shininess,1e-4)}function x(M,g){g.gradientMap&&(M.gradientMap.value=g.gradientMap)}function p(M,g){M.metalness.value=g.metalness,g.metalnessMap&&(M.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,M.metalnessMapTransform)),M.roughness.value=g.roughness,g.roughnessMap&&(M.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,M.roughnessMapTransform)),g.envMap&&(M.envMapIntensity.value=g.envMapIntensity)}function S(M,g,C){M.ior.value=g.ior,g.sheen>0&&(M.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),M.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(M.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,M.sheenColorMapTransform)),g.sheenRoughnessMap&&(M.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,M.sheenRoughnessMapTransform))),g.clearcoat>0&&(M.clearcoat.value=g.clearcoat,M.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(M.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,M.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(M.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ln&&M.clearcoatNormalScale.value.negate())),g.dispersion>0&&(M.dispersion.value=g.dispersion),g.iridescence>0&&(M.iridescence.value=g.iridescence,M.iridescenceIOR.value=g.iridescenceIOR,M.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(M.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,M.iridescenceMapTransform)),g.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),g.transmission>0&&(M.transmission.value=g.transmission,M.transmissionSamplerMap.value=C.texture,M.transmissionSamplerSize.value.set(C.width,C.height),g.transmissionMap&&(M.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,M.transmissionMapTransform)),M.thickness.value=g.thickness,g.thicknessMap&&(M.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=g.attenuationDistance,M.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(M.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(M.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=g.specularIntensity,M.specularColor.value.copy(g.specularColor),g.specularColorMap&&(M.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,M.specularColorMapTransform)),g.specularIntensityMap&&(M.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,g){g.matcap&&(M.matcap.value=g.matcap)}function w(M,g){const C=e.get(g).light;M.referencePosition.value.setFromMatrixPosition(C.matrixWorld),M.nearDistance.value=C.shadow.camera.near,M.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function kw(s,e,t,r){let a={},l={},u=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function f(C,R){const A=R.program;r.uniformBlockBinding(C,A)}function m(C,R){let A=a[C.id];A===void 0&&(E(C),A=_(C),a[C.id]=A,C.addEventListener("dispose",M));const F=R.program;r.updateUBOMapping(C,F);const L=e.render.frame;l[C.id]!==L&&(p(C),l[C.id]=L)}function _(C){const R=x();C.__bindingPointIndex=R;const A=s.createBuffer(),F=C.__size,L=C.usage;return s.bindBuffer(s.UNIFORM_BUFFER,A),s.bufferData(s.UNIFORM_BUFFER,F,L),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,R,A),A}function x(){for(let C=0;C<d;C++)if(u.indexOf(C)===-1)return u.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(C){const R=a[C.id],A=C.uniforms,F=C.__cache;s.bindBuffer(s.UNIFORM_BUFFER,R);for(let L=0,I=A.length;L<I;L++){const k=Array.isArray(A[L])?A[L]:[A[L]];for(let P=0,T=k.length;P<T;P++){const B=k[P];if(S(B,L,P,F)===!0){const Y=B.__offset,Q=Array.isArray(B.value)?B.value:[B.value];let ie=0;for(let he=0;he<Q.length;he++){const le=Q[he],fe=w(le);typeof le=="number"||typeof le=="boolean"?(B.__data[0]=le,s.bufferSubData(s.UNIFORM_BUFFER,Y+ie,B.__data)):le.isMatrix3?(B.__data[0]=le.elements[0],B.__data[1]=le.elements[1],B.__data[2]=le.elements[2],B.__data[3]=0,B.__data[4]=le.elements[3],B.__data[5]=le.elements[4],B.__data[6]=le.elements[5],B.__data[7]=0,B.__data[8]=le.elements[6],B.__data[9]=le.elements[7],B.__data[10]=le.elements[8],B.__data[11]=0):(le.toArray(B.__data,ie),ie+=fe.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,Y,B.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function S(C,R,A,F){const L=C.value,I=R+"_"+A;if(F[I]===void 0)return typeof L=="number"||typeof L=="boolean"?F[I]=L:F[I]=L.clone(),!0;{const k=F[I];if(typeof L=="number"||typeof L=="boolean"){if(k!==L)return F[I]=L,!0}else if(k.equals(L)===!1)return k.copy(L),!0}return!1}function E(C){const R=C.uniforms;let A=0;const F=16;for(let I=0,k=R.length;I<k;I++){const P=Array.isArray(R[I])?R[I]:[R[I]];for(let T=0,B=P.length;T<B;T++){const Y=P[T],Q=Array.isArray(Y.value)?Y.value:[Y.value];for(let ie=0,he=Q.length;ie<he;ie++){const le=Q[ie],fe=w(le),V=A%F,ue=V%fe.boundary,re=V+ue;A+=ue,re!==0&&F-re<fe.storage&&(A+=F-re),Y.__data=new Float32Array(fe.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=A,A+=fe.storage}}}const L=A%F;return L>0&&(A+=F-L),C.__size=A,C.__cache={},this}function w(C){const R={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(R.boundary=4,R.storage=4):C.isVector2?(R.boundary=8,R.storage=8):C.isVector3||C.isColor?(R.boundary=16,R.storage=12):C.isVector4?(R.boundary=16,R.storage=16):C.isMatrix3?(R.boundary=48,R.storage=48):C.isMatrix4?(R.boundary=64,R.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),R}function M(C){const R=C.target;R.removeEventListener("dispose",M);const A=u.indexOf(R.__bindingPointIndex);u.splice(A,1),s.deleteBuffer(a[R.id]),delete a[R.id],delete l[R.id]}function g(){for(const C in a)s.deleteBuffer(a[C]);u=[],a={},l={}}return{bind:f,update:m,dispose:g}}class zw{constructor(e={}){const{canvas:t=bx(),context:r=null,depth:a=!0,stencil:l=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:x=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let S;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=r.getContextAttributes().alpha}else S=u;const E=new Uint32Array(4),w=new Int32Array(4);let M=null,g=null;const C=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pn,this.toneMapping=Fr,this.toneMappingExposure=1;const A=this;let F=!1,L=0,I=0,k=null,P=-1,T=null;const B=new Ut,Y=new Ut;let Q=null;const ie=new at(0);let he=0,le=t.width,fe=t.height,V=1,ue=null,re=null;const U=new Ut(0,0,le,fe),X=new Ut(0,0,le,fe);let pe=!1;const G=new Hh;let ce=!1,me=!1;const te=new kt,_e=new kt,ye=new H,De=new Ut,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pt=!1;function Rt(){return k===null?V:1}let q=r;function cn(D,K){return t.getContext(D,K)}try{const D={alpha:!0,depth:a,stencil:l,antialias:d,premultipliedAlpha:f,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:x};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Dh}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),q===null){const K="webgl2";if(q=cn(K,D),q===null)throw cn(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Ke,Qe,Ze,Ct,qe,O,N,ne,xe,Me,ge,Ge,Pe,Oe,ft,Te,ze,tt,nt,Be,mt,lt,bt,$;function Ne(){Ke=new GM(q),Ke.init(),lt=new Cw(q,Ke),Qe=new kM(q,Ke,e,lt),Ze=new Aw(q,Ke),Qe.reverseDepthBuffer&&p&&Ze.buffers.depth.setReversed(!0),Ct=new $M(q),qe=new dw,O=new Rw(q,Ke,Ze,qe,Qe,lt,Ct),N=new BM(A),ne=new VM(A),xe=new ey(q),bt=new FM(q,xe),Me=new WM(q,xe,Ct,bt),ge=new qM(q,Me,xe,Ct),nt=new YM(q,Qe,O),Te=new zM(qe),Ge=new uw(A,N,ne,Ke,Qe,bt,Te),Pe=new Ow(A,qe),Oe=new fw,ft=new xw(Ke),tt=new UM(A,N,ne,Ze,ge,S,f),ze=new ww(A,ge,Qe),$=new kw(q,Ct,Qe,Ze),Be=new OM(q,Ke,Ct),mt=new XM(q,Ke,Ct),Ct.programs=Ge.programs,A.capabilities=Qe,A.extensions=Ke,A.properties=qe,A.renderLists=Oe,A.shadowMap=ze,A.state=Ze,A.info=Ct}Ne();const de=new Uw(A,q);this.xr=de,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const D=Ke.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=Ke.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(D){D!==void 0&&(V=D,this.setSize(le,fe,!1))},this.getSize=function(D){return D.set(le,fe)},this.setSize=function(D,K,oe=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}le=D,fe=K,t.width=Math.floor(D*V),t.height=Math.floor(K*V),oe===!0&&(t.style.width=D+"px",t.style.height=K+"px"),this.setViewport(0,0,D,K)},this.getDrawingBufferSize=function(D){return D.set(le*V,fe*V).floor()},this.setDrawingBufferSize=function(D,K,oe){le=D,fe=K,V=oe,t.width=Math.floor(D*oe),t.height=Math.floor(K*oe),this.setViewport(0,0,D,K)},this.getCurrentViewport=function(D){return D.copy(B)},this.getViewport=function(D){return D.copy(U)},this.setViewport=function(D,K,oe,ae){D.isVector4?U.set(D.x,D.y,D.z,D.w):U.set(D,K,oe,ae),Ze.viewport(B.copy(U).multiplyScalar(V).round())},this.getScissor=function(D){return D.copy(X)},this.setScissor=function(D,K,oe,ae){D.isVector4?X.set(D.x,D.y,D.z,D.w):X.set(D,K,oe,ae),Ze.scissor(Y.copy(X).multiplyScalar(V).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(D){Ze.setScissorTest(pe=D)},this.setOpaqueSort=function(D){ue=D},this.setTransparentSort=function(D){re=D},this.getClearColor=function(D){return D.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor.apply(tt,arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha.apply(tt,arguments)},this.clear=function(D=!0,K=!0,oe=!0){let ae=0;if(D){let Z=!1;if(k!==null){const Re=k.texture.format;Z=Re===Bh||Re===zh||Re===kh}if(Z){const Re=k.texture.type,Ae=Re===sr||Re===hs||Re===ca||Re===ho||Re===Fh||Re===Oh,We=tt.getClearColor(),He=tt.getClearAlpha(),it=We.r,ot=We.g,Xe=We.b;Ae?(E[0]=it,E[1]=ot,E[2]=Xe,E[3]=He,q.clearBufferuiv(q.COLOR,0,E)):(w[0]=it,w[1]=ot,w[2]=Xe,w[3]=He,q.clearBufferiv(q.COLOR,0,w))}else ae|=q.COLOR_BUFFER_BIT}K&&(ae|=q.DEPTH_BUFFER_BIT),oe&&(ae|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),Oe.dispose(),ft.dispose(),qe.dispose(),N.dispose(),ne.dispose(),ge.dispose(),bt.dispose(),$.dispose(),Ge.dispose(),de.dispose(),de.removeEventListener("sessionstart",gs),de.removeEventListener("sessionend",or),Fi.stop()};function ve(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const D=Ct.autoReset,K=ze.enabled,oe=ze.autoUpdate,ae=ze.needsUpdate,Z=ze.type;Ne(),Ct.autoReset=D,ze.enabled=K,ze.autoUpdate=oe,ze.needsUpdate=ae,ze.type=Z}function Ie(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ct(D){const K=D.target;K.removeEventListener("dispose",ct),zt(K)}function zt(D){Qt(D),qe.remove(D)}function Qt(D){const K=qe.get(D).programs;K!==void 0&&(K.forEach(function(oe){Ge.releaseProgram(oe)}),D.isShaderMaterial&&Ge.releaseShaderCache(D))}this.renderBufferDirect=function(D,K,oe,ae,Z,Re){K===null&&(K=yt);const Ae=Z.isMesh&&Z.matrixWorld.determinant()<0,We=va(D,K,oe,ae,Z);Ze.setMaterial(ae,Ae);let He=oe.index,it=1;if(ae.wireframe===!0){if(He=Me.getWireframeAttribute(oe),He===void 0)return;it=2}const ot=oe.drawRange,Xe=oe.attributes.position;let xt=ot.start*it,At=(ot.start+ot.count)*it;Re!==null&&(xt=Math.max(xt,Re.start*it),At=Math.min(At,(Re.start+Re.count)*it)),He!==null?(xt=Math.max(xt,0),At=Math.min(At,He.count)):Xe!=null&&(xt=Math.max(xt,0),At=Math.min(At,Xe.count));const _t=At-xt;if(_t<0||_t===1/0)return;bt.setup(Z,ae,We,oe,He);let gn,ut=Be;if(He!==null&&(gn=xe.get(He),ut=mt,ut.setIndex(gn)),Z.isMesh)ae.wireframe===!0?(Ze.setLineWidth(ae.wireframeLinewidth*Rt()),ut.setMode(q.LINES)):ut.setMode(q.TRIANGLES);else if(Z.isLine){let Ye=ae.linewidth;Ye===void 0&&(Ye=1),Ze.setLineWidth(Ye*Rt()),Z.isLineSegments?ut.setMode(q.LINES):Z.isLineLoop?ut.setMode(q.LINE_LOOP):ut.setMode(q.LINE_STRIP)}else Z.isPoints?ut.setMode(q.POINTS):Z.isSprite&&ut.setMode(q.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)ut.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Ke.get("WEBGL_multi_draw"))ut.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const Ye=Z._multiDrawStarts,di=Z._multiDrawCounts,wt=Z._multiDrawCount,_n=He?xe.get(He).bytesPerElement:1,hi=qe.get(ae).currentProgram.getUniforms();for(let Jt=0;Jt<wt;Jt++)hi.setValue(q,"_gl_DrawID",Jt),ut.render(Ye[Jt]/_n,di[Jt])}else if(Z.isInstancedMesh)ut.renderInstances(xt,_t,Z.count);else if(oe.isInstancedBufferGeometry){const Ye=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,di=Math.min(oe.instanceCount,Ye);ut.renderInstances(xt,_t,di)}else ut.render(xt,_t)};function St(D,K,oe){D.transparent===!0&&D.side===er&&D.forceSinglePass===!1?(D.side=Ln,D.needsUpdate=!0,_s(D,K,oe),D.side=Or,D.needsUpdate=!0,_s(D,K,oe),D.side=er):_s(D,K,oe)}this.compile=function(D,K,oe=null){oe===null&&(oe=D),g=ft.get(oe),g.init(K),R.push(g),oe.traverseVisible(function(Z){Z.isLight&&Z.layers.test(K.layers)&&(g.pushLight(Z),Z.castShadow&&g.pushShadow(Z))}),D!==oe&&D.traverseVisible(function(Z){Z.isLight&&Z.layers.test(K.layers)&&(g.pushLight(Z),Z.castShadow&&g.pushShadow(Z))}),g.setupLights();const ae=new Set;return D.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Re=Z.material;if(Re)if(Array.isArray(Re))for(let Ae=0;Ae<Re.length;Ae++){const We=Re[Ae];St(We,oe,Z),ae.add(We)}else St(Re,oe,Z),ae.add(Re)}),R.pop(),g=null,ae},this.compileAsync=function(D,K,oe=null){const ae=this.compile(D,K,oe);return new Promise(Z=>{function Re(){if(ae.forEach(function(Ae){qe.get(Ae).currentProgram.isReady()&&ae.delete(Ae)}),ae.size===0){Z(D);return}setTimeout(Re,10)}Ke.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let In=null;function Tn(D){In&&In(D)}function gs(){Fi.stop()}function or(){Fi.start()}const Fi=new b_;Fi.setAnimationLoop(Tn),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(D){In=D,de.setAnimationLoop(D),D===null?Fi.stop():Fi.start()},de.addEventListener("sessionstart",gs),de.addEventListener("sessionend",or),this.render=function(D,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(K),K=de.getCamera()),D.isScene===!0&&D.onBeforeRender(A,D,K,k),g=ft.get(D,R.length),g.init(K),R.push(g),_e.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),G.setFromProjectionMatrix(_e),me=this.localClippingEnabled,ce=Te.init(this.clippingPlanes,me),M=Oe.get(D,C.length),M.init(),C.push(M),de.enabled===!0&&de.isPresenting===!0){const Re=A.xr.getDepthSensingMesh();Re!==null&&Oi(Re,K,-1/0,A.sortObjects)}Oi(D,K,0,A.sortObjects),M.finish(),A.sortObjects===!0&&M.sort(ue,re),pt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,pt&&tt.addToRenderList(M,D),this.info.render.frame++,ce===!0&&Te.beginShadows();const oe=g.state.shadowsArray;ze.render(oe,D,K),ce===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();const ae=M.opaque,Z=M.transmissive;if(g.setupLights(),K.isArrayCamera){const Re=K.cameras;if(Z.length>0)for(let Ae=0,We=Re.length;Ae<We;Ae++){const He=Re[Ae];jr(ae,Z,D,He)}pt&&tt.render(D);for(let Ae=0,We=Re.length;Ae<We;Ae++){const He=Re[Ae];Br(M,D,He,He.viewport)}}else Z.length>0&&jr(ae,Z,D,K),pt&&tt.render(D),Br(M,D,K);k!==null&&(O.updateMultisampleRenderTarget(k),O.updateRenderTargetMipmap(k)),D.isScene===!0&&D.onAfterRender(A,D,K),bt.resetDefaultState(),P=-1,T=null,R.pop(),R.length>0?(g=R[R.length-1],ce===!0&&Te.setGlobalState(A.clippingPlanes,g.state.camera)):g=null,C.pop(),C.length>0?M=C[C.length-1]:M=null};function Oi(D,K,oe,ae){if(D.visible===!1)return;if(D.layers.test(K.layers)){if(D.isGroup)oe=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(K);else if(D.isLight)g.pushLight(D),D.castShadow&&g.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||G.intersectsSprite(D)){ae&&De.setFromMatrixPosition(D.matrixWorld).applyMatrix4(_e);const Ae=ge.update(D),We=D.material;We.visible&&M.push(D,Ae,We,oe,De.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||G.intersectsObject(D))){const Ae=ge.update(D),We=D.material;if(ae&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),De.copy(D.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),De.copy(Ae.boundingSphere.center)),De.applyMatrix4(D.matrixWorld).applyMatrix4(_e)),Array.isArray(We)){const He=Ae.groups;for(let it=0,ot=He.length;it<ot;it++){const Xe=He[it],xt=We[Xe.materialIndex];xt&&xt.visible&&M.push(D,Ae,xt,oe,De.z,Xe)}}else We.visible&&M.push(D,Ae,We,oe,De.z,null)}}const Re=D.children;for(let Ae=0,We=Re.length;Ae<We;Ae++)Oi(Re[Ae],K,oe,ae)}function Br(D,K,oe,ae){const Z=D.opaque,Re=D.transmissive,Ae=D.transparent;g.setupLightsView(oe),ce===!0&&Te.setGlobalState(A.clippingPlanes,oe),ae&&Ze.viewport(B.copy(ae)),Z.length>0&&ar(Z,K,oe),Re.length>0&&ar(Re,K,oe),Ae.length>0&&ar(Ae,K,oe),Ze.buffers.depth.setTest(!0),Ze.buffers.depth.setMask(!0),Ze.buffers.color.setMask(!0),Ze.setPolygonOffset(!1)}function jr(D,K,oe,ae){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ae.id]===void 0&&(g.state.transmissionRenderTarget[ae.id]=new fs(1,1,{generateMipmaps:!0,type:Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float")?da:sr,minFilter:us,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Et.workingColorSpace}));const Re=g.state.transmissionRenderTarget[ae.id],Ae=ae.viewport||B;Re.setSize(Ae.z,Ae.w);const We=A.getRenderTarget();A.setRenderTarget(Re),A.getClearColor(ie),he=A.getClearAlpha(),he<1&&A.setClearColor(16777215,.5),A.clear(),pt&&tt.render(oe);const He=A.toneMapping;A.toneMapping=Fr;const it=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),g.setupLightsView(ae),ce===!0&&Te.setGlobalState(A.clippingPlanes,ae),ar(D,oe,ae),O.updateMultisampleRenderTarget(Re),O.updateRenderTargetMipmap(Re),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let Xe=0,xt=K.length;Xe<xt;Xe++){const At=K[Xe],_t=At.object,gn=At.geometry,ut=At.material,Ye=At.group;if(ut.side===er&&_t.layers.test(ae.layers)){const di=ut.side;ut.side=Ln,ut.needsUpdate=!0,ga(_t,oe,ae,gn,ut,Ye),ut.side=di,ut.needsUpdate=!0,ot=!0}}ot===!0&&(O.updateMultisampleRenderTarget(Re),O.updateRenderTargetMipmap(Re))}A.setRenderTarget(We),A.setClearColor(ie,he),it!==void 0&&(ae.viewport=it),A.toneMapping=He}function ar(D,K,oe){const ae=K.isScene===!0?K.overrideMaterial:null;for(let Z=0,Re=D.length;Z<Re;Z++){const Ae=D[Z],We=Ae.object,He=Ae.geometry,it=ae===null?Ae.material:ae,ot=Ae.group;We.layers.test(oe.layers)&&ga(We,K,oe,He,it,ot)}}function ga(D,K,oe,ae,Z,Re){D.onBeforeRender(A,K,oe,ae,Z,Re),D.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),Z.onBeforeRender(A,K,oe,ae,D,Re),Z.transparent===!0&&Z.side===er&&Z.forceSinglePass===!1?(Z.side=Ln,Z.needsUpdate=!0,A.renderBufferDirect(oe,K,ae,Z,D,Re),Z.side=Or,Z.needsUpdate=!0,A.renderBufferDirect(oe,K,ae,Z,D,Re),Z.side=er):A.renderBufferDirect(oe,K,ae,Z,D,Re),D.onAfterRender(A,K,oe,ae,Z,Re)}function _s(D,K,oe){K.isScene!==!0&&(K=yt);const ae=qe.get(D),Z=g.state.lights,Re=g.state.shadowsArray,Ae=Z.state.version,We=Ge.getParameters(D,Z.state,Re,K,oe),He=Ge.getProgramCacheKey(We);let it=ae.programs;ae.environment=D.isMeshStandardMaterial?K.environment:null,ae.fog=K.fog,ae.envMap=(D.isMeshStandardMaterial?ne:N).get(D.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&D.envMap===null?K.environmentRotation:D.envMapRotation,it===void 0&&(D.addEventListener("dispose",ct),it=new Map,ae.programs=it);let ot=it.get(He);if(ot!==void 0){if(ae.currentProgram===ot&&ae.lightsStateVersion===Ae)return bi(D,We),ot}else We.uniforms=Ge.getUniforms(D),D.onBeforeCompile(We,A),ot=Ge.acquireProgram(We,He),it.set(He,ot),ae.uniforms=We.uniforms;const Xe=ae.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Xe.clippingPlanes=Te.uniform),bi(D,We),ae.needsLights=gc(D),ae.lightsStateVersion=Ae,ae.needsLights&&(Xe.ambientLightColor.value=Z.state.ambient,Xe.lightProbe.value=Z.state.probe,Xe.directionalLights.value=Z.state.directional,Xe.directionalLightShadows.value=Z.state.directionalShadow,Xe.spotLights.value=Z.state.spot,Xe.spotLightShadows.value=Z.state.spotShadow,Xe.rectAreaLights.value=Z.state.rectArea,Xe.ltc_1.value=Z.state.rectAreaLTC1,Xe.ltc_2.value=Z.state.rectAreaLTC2,Xe.pointLights.value=Z.state.point,Xe.pointLightShadows.value=Z.state.pointShadow,Xe.hemisphereLights.value=Z.state.hemi,Xe.directionalShadowMap.value=Z.state.directionalShadowMap,Xe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Xe.spotShadowMap.value=Z.state.spotShadowMap,Xe.spotLightMatrix.value=Z.state.spotLightMatrix,Xe.spotLightMap.value=Z.state.spotLightMap,Xe.pointShadowMap.value=Z.state.pointShadowMap,Xe.pointShadowMatrix.value=Z.state.pointShadowMatrix),ae.currentProgram=ot,ae.uniformsList=null,ot}function _a(D){if(D.uniformsList===null){const K=D.currentProgram.getUniforms();D.uniformsList=oc.seqWithValue(K.seq,D.uniforms)}return D.uniformsList}function bi(D,K){const oe=qe.get(D);oe.outputColorSpace=K.outputColorSpace,oe.batching=K.batching,oe.batchingColor=K.batchingColor,oe.instancing=K.instancing,oe.instancingColor=K.instancingColor,oe.instancingMorph=K.instancingMorph,oe.skinning=K.skinning,oe.morphTargets=K.morphTargets,oe.morphNormals=K.morphNormals,oe.morphColors=K.morphColors,oe.morphTargetsCount=K.morphTargetsCount,oe.numClippingPlanes=K.numClippingPlanes,oe.numIntersection=K.numClipIntersection,oe.vertexAlphas=K.vertexAlphas,oe.vertexTangents=K.vertexTangents,oe.toneMapping=K.toneMapping}function va(D,K,oe,ae,Z){K.isScene!==!0&&(K=yt),O.resetTextureUnits();const Re=K.fog,Ae=ae.isMeshStandardMaterial?K.environment:null,We=k===null?A.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:mo,He=(ae.isMeshStandardMaterial?ne:N).get(ae.envMap||Ae),it=ae.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,ot=!!oe.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Xe=!!oe.morphAttributes.position,xt=!!oe.morphAttributes.normal,At=!!oe.morphAttributes.color;let _t=Fr;ae.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(_t=A.toneMapping);const gn=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,ut=gn!==void 0?gn.length:0,Ye=qe.get(ae),di=g.state.lights;if(ce===!0&&(me===!0||D!==T)){const An=D===T&&ae.id===P;Te.setState(ae,D,An)}let wt=!1;ae.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==di.state.version||Ye.outputColorSpace!==We||Z.isBatchedMesh&&Ye.batching===!1||!Z.isBatchedMesh&&Ye.batching===!0||Z.isBatchedMesh&&Ye.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Ye.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Ye.instancing===!1||!Z.isInstancedMesh&&Ye.instancing===!0||Z.isSkinnedMesh&&Ye.skinning===!1||!Z.isSkinnedMesh&&Ye.skinning===!0||Z.isInstancedMesh&&Ye.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ye.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ye.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ye.instancingMorph===!1&&Z.morphTexture!==null||Ye.envMap!==He||ae.fog===!0&&Ye.fog!==Re||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Te.numPlanes||Ye.numIntersection!==Te.numIntersection)||Ye.vertexAlphas!==it||Ye.vertexTangents!==ot||Ye.morphTargets!==Xe||Ye.morphNormals!==xt||Ye.morphColors!==At||Ye.toneMapping!==_t||Ye.morphTargetsCount!==ut)&&(wt=!0):(wt=!0,Ye.__version=ae.version);let _n=Ye.currentProgram;wt===!0&&(_n=_s(ae,K,Z));let hi=!1,Jt=!1,Ri=!1;const Ft=_n.getUniforms(),Jn=Ye.uniforms;if(Ze.useProgram(_n.program)&&(hi=!0,Jt=!0,Ri=!0),ae.id!==P&&(P=ae.id,Jt=!0),hi||T!==D){Ze.buffers.depth.getReversed()?(te.copy(D.projectionMatrix),Cx(te),Px(te),Ft.setValue(q,"projectionMatrix",te)):Ft.setValue(q,"projectionMatrix",D.projectionMatrix),Ft.setValue(q,"viewMatrix",D.matrixWorldInverse);const ei=Ft.map.cameraPosition;ei!==void 0&&ei.setValue(q,ye.setFromMatrixPosition(D.matrixWorld)),Qe.logarithmicDepthBuffer&&Ft.setValue(q,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Ft.setValue(q,"isOrthographic",D.isOrthographicCamera===!0),T!==D&&(T=D,Jt=!0,Ri=!0)}if(Z.isSkinnedMesh){Ft.setOptional(q,Z,"bindMatrix"),Ft.setOptional(q,Z,"bindMatrixInverse");const An=Z.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),Ft.setValue(q,"boneTexture",An.boneTexture,O))}Z.isBatchedMesh&&(Ft.setOptional(q,Z,"batchingTexture"),Ft.setValue(q,"batchingTexture",Z._matricesTexture,O),Ft.setOptional(q,Z,"batchingIdTexture"),Ft.setValue(q,"batchingIdTexture",Z._indirectTexture,O),Ft.setOptional(q,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ft.setValue(q,"batchingColorTexture",Z._colorsTexture,O));const ki=oe.morphAttributes;if((ki.position!==void 0||ki.normal!==void 0||ki.color!==void 0)&&nt.update(Z,oe,_n),(Jt||Ye.receiveShadow!==Z.receiveShadow)&&(Ye.receiveShadow=Z.receiveShadow,Ft.setValue(q,"receiveShadow",Z.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(Jn.envMap.value=He,Jn.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&K.environment!==null&&(Jn.envMapIntensity.value=K.environmentIntensity),Jt&&(Ft.setValue(q,"toneMappingExposure",A.toneMappingExposure),Ye.needsLights&&xa(Jn,Ri),Re&&ae.fog===!0&&Pe.refreshFogUniforms(Jn,Re),Pe.refreshMaterialUniforms(Jn,ae,V,fe,g.state.transmissionRenderTarget[D.id]),oc.upload(q,_a(Ye),Jn,O)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(oc.upload(q,_a(Ye),Jn,O),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Ft.setValue(q,"center",Z.center),Ft.setValue(q,"modelViewMatrix",Z.modelViewMatrix),Ft.setValue(q,"normalMatrix",Z.normalMatrix),Ft.setValue(q,"modelMatrix",Z.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){const An=ae.uniformsGroups;for(let ei=0,Un=An.length;ei<Un;ei++){const ya=An[ei];$.update(ya,_n),$.bind(ya,_n)}}return _n}function xa(D,K){D.ambientLightColor.needsUpdate=K,D.lightProbe.needsUpdate=K,D.directionalLights.needsUpdate=K,D.directionalLightShadows.needsUpdate=K,D.pointLights.needsUpdate=K,D.pointLightShadows.needsUpdate=K,D.spotLights.needsUpdate=K,D.spotLightShadows.needsUpdate=K,D.rectAreaLights.needsUpdate=K,D.hemisphereLights.needsUpdate=K}function gc(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(D,K,oe){qe.get(D.texture).__webglTexture=K,qe.get(D.depthTexture).__webglTexture=oe;const ae=qe.get(D);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=oe===void 0,ae.__autoAllocateDepthBuffer||Ke.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,K){const oe=qe.get(D);oe.__webglFramebuffer=K,oe.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(D,K=0,oe=0){k=D,L=K,I=oe;let ae=!0,Z=null,Re=!1,Ae=!1;if(D){const He=qe.get(D);if(He.__useDefaultFramebuffer!==void 0)Ze.bindFramebuffer(q.FRAMEBUFFER,null),ae=!1;else if(He.__webglFramebuffer===void 0)O.setupRenderTarget(D);else if(He.__hasExternalTextures)O.rebindTextures(D,qe.get(D.texture).__webglTexture,qe.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Xe=D.depthTexture;if(He.__boundDepthTexture!==Xe){if(Xe!==null&&qe.has(Xe)&&(D.width!==Xe.image.width||D.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(D)}}const it=D.texture;(it.isData3DTexture||it.isDataArrayTexture||it.isCompressedArrayTexture)&&(Ae=!0);const ot=qe.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(ot[K])?Z=ot[K][oe]:Z=ot[K],Re=!0):D.samples>0&&O.useMultisampledRTT(D)===!1?Z=qe.get(D).__webglMultisampledFramebuffer:Array.isArray(ot)?Z=ot[oe]:Z=ot,B.copy(D.viewport),Y.copy(D.scissor),Q=D.scissorTest}else B.copy(U).multiplyScalar(V).floor(),Y.copy(X).multiplyScalar(V).floor(),Q=pe;if(Ze.bindFramebuffer(q.FRAMEBUFFER,Z)&&ae&&Ze.drawBuffers(D,Z),Ze.viewport(B),Ze.scissor(Y),Ze.setScissorTest(Q),Re){const He=qe.get(D.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+K,He.__webglTexture,oe)}else if(Ae){const He=qe.get(D.texture),it=K||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,He.__webglTexture,oe||0,it)}P=-1},this.readRenderTargetPixels=function(D,K,oe,ae,Z,Re,Ae){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=qe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ae!==void 0&&(We=We[Ae]),We){Ze.bindFramebuffer(q.FRAMEBUFFER,We);try{const He=D.texture,it=He.format,ot=He.type;if(!Qe.textureFormatReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qe.textureTypeReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=D.width-ae&&oe>=0&&oe<=D.height-Z&&q.readPixels(K,oe,ae,Z,lt.convert(it),lt.convert(ot),Re)}finally{const He=k!==null?qe.get(k).__webglFramebuffer:null;Ze.bindFramebuffer(q.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(D,K,oe,ae,Z,Re,Ae){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=qe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ae!==void 0&&(We=We[Ae]),We){const He=D.texture,it=He.format,ot=He.type;if(!Qe.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qe.textureTypeReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=D.width-ae&&oe>=0&&oe<=D.height-Z){Ze.bindFramebuffer(q.FRAMEBUFFER,We);const Xe=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Xe),q.bufferData(q.PIXEL_PACK_BUFFER,Re.byteLength,q.STREAM_READ),q.readPixels(K,oe,ae,Z,lt.convert(it),lt.convert(ot),0);const xt=k!==null?qe.get(k).__webglFramebuffer:null;Ze.bindFramebuffer(q.FRAMEBUFFER,xt);const At=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Rx(q,At,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Xe),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Re),q.deleteBuffer(Xe),q.deleteSync(At),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,K=null,oe=0){D.isTexture!==!0&&(ra("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,D=arguments[1]);const ae=Math.pow(2,-oe),Z=Math.floor(D.image.width*ae),Re=Math.floor(D.image.height*ae),Ae=K!==null?K.x:0,We=K!==null?K.y:0;O.setTexture2D(D,0),q.copyTexSubImage2D(q.TEXTURE_2D,oe,0,0,Ae,We,Z,Re),Ze.unbindTexture()},this.copyTextureToTexture=function(D,K,oe=null,ae=null,Z=0){D.isTexture!==!0&&(ra("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,D=arguments[1],K=arguments[2],Z=arguments[3]||0,oe=null);let Re,Ae,We,He,it,ot,Xe,xt,At;const _t=D.isCompressedTexture?D.mipmaps[Z]:D.image;oe!==null?(Re=oe.max.x-oe.min.x,Ae=oe.max.y-oe.min.y,We=oe.isBox3?oe.max.z-oe.min.z:1,He=oe.min.x,it=oe.min.y,ot=oe.isBox3?oe.min.z:0):(Re=_t.width,Ae=_t.height,We=_t.depth||1,He=0,it=0,ot=0),ae!==null?(Xe=ae.x,xt=ae.y,At=ae.z):(Xe=0,xt=0,At=0);const gn=lt.convert(K.format),ut=lt.convert(K.type);let Ye;K.isData3DTexture?(O.setTexture3D(K,0),Ye=q.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(O.setTexture2DArray(K,0),Ye=q.TEXTURE_2D_ARRAY):(O.setTexture2D(K,0),Ye=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,K.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,K.unpackAlignment);const di=q.getParameter(q.UNPACK_ROW_LENGTH),wt=q.getParameter(q.UNPACK_IMAGE_HEIGHT),_n=q.getParameter(q.UNPACK_SKIP_PIXELS),hi=q.getParameter(q.UNPACK_SKIP_ROWS),Jt=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,_t.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,_t.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,He),q.pixelStorei(q.UNPACK_SKIP_ROWS,it),q.pixelStorei(q.UNPACK_SKIP_IMAGES,ot);const Ri=D.isDataArrayTexture||D.isData3DTexture,Ft=K.isDataArrayTexture||K.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){const Jn=qe.get(D),ki=qe.get(K),An=qe.get(Jn.__renderTarget),ei=qe.get(ki.__renderTarget);Ze.bindFramebuffer(q.READ_FRAMEBUFFER,An.__webglFramebuffer),Ze.bindFramebuffer(q.DRAW_FRAMEBUFFER,ei.__webglFramebuffer);for(let Un=0;Un<We;Un++)Ri&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,qe.get(D).__webglTexture,Z,ot+Un),D.isDepthTexture?(Ft&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,qe.get(K).__webglTexture,Z,At+Un),q.blitFramebuffer(He,it,Re,Ae,Xe,xt,Re,Ae,q.DEPTH_BUFFER_BIT,q.NEAREST)):Ft?q.copyTexSubImage3D(Ye,Z,Xe,xt,At+Un,He,it,Re,Ae):q.copyTexSubImage2D(Ye,Z,Xe,xt,At+Un,He,it,Re,Ae);Ze.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ze.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Ft?D.isDataTexture||D.isData3DTexture?q.texSubImage3D(Ye,Z,Xe,xt,At,Re,Ae,We,gn,ut,_t.data):K.isCompressedArrayTexture?q.compressedTexSubImage3D(Ye,Z,Xe,xt,At,Re,Ae,We,gn,_t.data):q.texSubImage3D(Ye,Z,Xe,xt,At,Re,Ae,We,gn,ut,_t):D.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Z,Xe,xt,Re,Ae,gn,ut,_t.data):D.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Z,Xe,xt,_t.width,_t.height,gn,_t.data):q.texSubImage2D(q.TEXTURE_2D,Z,Xe,xt,Re,Ae,gn,ut,_t);q.pixelStorei(q.UNPACK_ROW_LENGTH,di),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,wt),q.pixelStorei(q.UNPACK_SKIP_PIXELS,_n),q.pixelStorei(q.UNPACK_SKIP_ROWS,hi),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Jt),Z===0&&K.generateMipmaps&&q.generateMipmap(Ye),Ze.unbindTexture()},this.copyTextureToTexture3D=function(D,K,oe=null,ae=null,Z=0){return D.isTexture!==!0&&(ra("WebGLRenderer: copyTextureToTexture3D function signature has changed."),oe=arguments[0]||null,ae=arguments[1]||null,D=arguments[2],K=arguments[3],Z=arguments[4]||0),ra('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,K,oe,ae,Z)},this.initRenderTarget=function(D){qe.get(D).__webglFramebuffer===void 0&&O.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?O.setTextureCube(D,0):D.isData3DTexture?O.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?O.setTexture2DArray(D,0):O.setTexture2D(D,0),Ze.unbindTexture()},this.resetState=function(){L=0,I=0,k=null,Ze.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}}class Gh{constructor(e,t=1,r=1e3){this.isFog=!0,this.name="",this.color=new at(e),this.near=t,this.far=r}clone(){return new Gh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class I_ extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ei extends Ui{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new at(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const cc=new H,uc=new H,bg=new kt,ta=new pc,Vl=new pa,Pd=new H,Rg=new H;class Ph extends sn{constructor(e=new on,t=new Ei){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let a=1,l=t.count;a<l;a++)cc.fromBufferAttribute(t,a-1),uc.fromBufferAttribute(t,a),r[a]=r[a-1],r[a]+=cc.distanceTo(uc);e.setAttribute("lineDistance",new Lt(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const r=this.geometry,a=this.matrixWorld,l=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Vl.copy(r.boundingSphere),Vl.applyMatrix4(a),Vl.radius+=l,e.ray.intersectsSphere(Vl)===!1)return;bg.copy(a).invert(),ta.copy(e.ray).applyMatrix4(bg);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),f=d*d,m=this.isLineSegments?2:1,_=r.index,p=r.attributes.position;if(_!==null){const S=Math.max(0,u.start),E=Math.min(_.count,u.start+u.count);for(let w=S,M=E-1;w<M;w+=m){const g=_.getX(w),C=_.getX(w+1),R=Gl(this,e,ta,f,g,C);R&&t.push(R)}if(this.isLineLoop){const w=_.getX(E-1),M=_.getX(S),g=Gl(this,e,ta,f,w,M);g&&t.push(g)}}else{const S=Math.max(0,u.start),E=Math.min(p.count,u.start+u.count);for(let w=S,M=E-1;w<M;w+=m){const g=Gl(this,e,ta,f,w,w+1);g&&t.push(g)}if(this.isLineLoop){const w=Gl(this,e,ta,f,E-1,S);w&&t.push(w)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function Gl(s,e,t,r,a,l){const u=s.geometry.attributes.position;if(cc.fromBufferAttribute(u,a),uc.fromBufferAttribute(u,l),t.distanceSqToSegment(cc,uc,Pd,Rg)>r)return;Pd.applyMatrix4(s.matrixWorld);const f=e.ray.origin.distanceTo(Pd);if(!(f<e.near||f>e.far))return{distance:f,point:Rg.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const Cg=new H,Pg=new H;class ds extends Ph{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[];for(let a=0,l=t.count;a<l;a+=2)Cg.fromBufferAttribute(t,a),Pg.fromBufferAttribute(t,a+1),r[a]=a===0?0:r[a-1],r[a+1]=r[a]+Cg.distanceTo(Pg);e.setAttribute("lineDistance",new Lt(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class oa extends Ui{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new at(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ng=new kt,Nh=new pc,Wl=new pa,Xl=new H;class Nd extends sn{constructor(e=new on,t=new oa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const r=this.geometry,a=this.matrixWorld,l=e.params.Points.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Wl.copy(r.boundingSphere),Wl.applyMatrix4(a),Wl.radius+=l,e.ray.intersectsSphere(Wl)===!1)return;Ng.copy(a).invert(),Nh.copy(e.ray).applyMatrix4(Ng);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),f=d*d,m=r.index,x=r.attributes.position;if(m!==null){const p=Math.max(0,u.start),S=Math.min(m.count,u.start+u.count);for(let E=p,w=S;E<w;E++){const M=m.getX(E);Xl.fromBufferAttribute(x,M),Lg(Xl,M,f,a,e,t,this)}}else{const p=Math.max(0,u.start),S=Math.min(x.count,u.start+u.count);for(let E=p,w=S;E<w;E++)Xl.fromBufferAttribute(x,E),Lg(Xl,E,f,a,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function Lg(s,e,t,r,a,l,u){const d=Nh.distanceSqToPoint(s);if(d<t){const f=new H;Nh.closestPointToPoint(s,f),f.applyMatrix4(r);const m=a.ray.origin.distanceTo(f);if(m<a.near||m>a.far)return;l.push({distance:m,distanceToRay:Math.sqrt(d),point:f,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class Bw extends Dn{constructor(e,t,r,a,l,u,d,f,m){super(e,t,r,a,l,u,d,f,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wh extends on{constructor(e=1,t=1,r=1,a=32,l=1,u=!1,d=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:a,heightSegments:l,openEnded:u,thetaStart:d,thetaLength:f};const m=this;a=Math.floor(a),l=Math.floor(l);const _=[],x=[],p=[],S=[];let E=0;const w=[],M=r/2;let g=0;C(),u===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(_),this.setAttribute("position",new Lt(x,3)),this.setAttribute("normal",new Lt(p,3)),this.setAttribute("uv",new Lt(S,2));function C(){const A=new H,F=new H;let L=0;const I=(t-e)/r;for(let k=0;k<=l;k++){const P=[],T=k/l,B=T*(t-e)+e;for(let Y=0;Y<=a;Y++){const Q=Y/a,ie=Q*f+d,he=Math.sin(ie),le=Math.cos(ie);F.x=B*he,F.y=-T*r+M,F.z=B*le,x.push(F.x,F.y,F.z),A.set(he,I,le).normalize(),p.push(A.x,A.y,A.z),S.push(Q,1-T),P.push(E++)}w.push(P)}for(let k=0;k<a;k++)for(let P=0;P<l;P++){const T=w[P][k],B=w[P+1][k],Y=w[P+1][k+1],Q=w[P][k+1];(e>0||P!==0)&&(_.push(T,B,Q),L+=3),(t>0||P!==l-1)&&(_.push(B,Y,Q),L+=3)}m.addGroup(g,L,0),g+=L}function R(A){const F=E,L=new st,I=new H;let k=0;const P=A===!0?e:t,T=A===!0?1:-1;for(let Y=1;Y<=a;Y++)x.push(0,M*T,0),p.push(0,T,0),S.push(.5,.5),E++;const B=E;for(let Y=0;Y<=a;Y++){const ie=Y/a*f+d,he=Math.cos(ie),le=Math.sin(ie);I.x=P*le,I.y=M*T,I.z=P*he,x.push(I.x,I.y,I.z),p.push(0,T,0),L.x=he*.5+.5,L.y=le*.5*T+.5,S.push(L.x,L.y),E++}for(let Y=0;Y<a;Y++){const Q=F+Y,ie=B+Y;A===!0?_.push(ie,ie+1,Q):_.push(ie+1,ie,Q),k+=3}m.addGroup(g,k,A===!0?1:2),g+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wh(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Xh extends on{constructor(e=[],t=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:r,detail:a};const l=[],u=[];d(a),m(r),_(),this.setAttribute("position",new Lt(l,3)),this.setAttribute("normal",new Lt(l.slice(),3)),this.setAttribute("uv",new Lt(u,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function d(C){const R=new H,A=new H,F=new H;for(let L=0;L<t.length;L+=3)S(t[L+0],R),S(t[L+1],A),S(t[L+2],F),f(R,A,F,C)}function f(C,R,A,F){const L=F+1,I=[];for(let k=0;k<=L;k++){I[k]=[];const P=C.clone().lerp(A,k/L),T=R.clone().lerp(A,k/L),B=L-k;for(let Y=0;Y<=B;Y++)Y===0&&k===L?I[k][Y]=P:I[k][Y]=P.clone().lerp(T,Y/B)}for(let k=0;k<L;k++)for(let P=0;P<2*(L-k)-1;P++){const T=Math.floor(P/2);P%2===0?(p(I[k][T+1]),p(I[k+1][T]),p(I[k][T])):(p(I[k][T+1]),p(I[k+1][T+1]),p(I[k+1][T]))}}function m(C){const R=new H;for(let A=0;A<l.length;A+=3)R.x=l[A+0],R.y=l[A+1],R.z=l[A+2],R.normalize().multiplyScalar(C),l[A+0]=R.x,l[A+1]=R.y,l[A+2]=R.z}function _(){const C=new H;for(let R=0;R<l.length;R+=3){C.x=l[R+0],C.y=l[R+1],C.z=l[R+2];const A=M(C)/2/Math.PI+.5,F=g(C)/Math.PI+.5;u.push(A,1-F)}E(),x()}function x(){for(let C=0;C<u.length;C+=6){const R=u[C+0],A=u[C+2],F=u[C+4],L=Math.max(R,A,F),I=Math.min(R,A,F);L>.9&&I<.1&&(R<.2&&(u[C+0]+=1),A<.2&&(u[C+2]+=1),F<.2&&(u[C+4]+=1))}}function p(C){l.push(C.x,C.y,C.z)}function S(C,R){const A=C*3;R.x=e[A+0],R.y=e[A+1],R.z=e[A+2]}function E(){const C=new H,R=new H,A=new H,F=new H,L=new st,I=new st,k=new st;for(let P=0,T=0;P<l.length;P+=9,T+=6){C.set(l[P+0],l[P+1],l[P+2]),R.set(l[P+3],l[P+4],l[P+5]),A.set(l[P+6],l[P+7],l[P+8]),L.set(u[T+0],u[T+1]),I.set(u[T+2],u[T+3]),k.set(u[T+4],u[T+5]),F.copy(C).add(R).add(A).divideScalar(3);const B=M(F);w(L,T+0,C,B),w(I,T+2,R,B),w(k,T+4,A,B)}}function w(C,R,A,F){F<0&&C.x===1&&(u[R]=C.x-1),A.x===0&&A.z===0&&(u[R]=F/2/Math.PI+.5)}function M(C){return Math.atan2(C.z,-C.x)}function g(C){return Math.atan2(-C.y,Math.sqrt(C.x*C.x+C.z*C.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xh(e.vertices,e.indices,e.radius,e.details)}}const $l=new H,Yl=new H,Ld=new H,ql=new ui;class Dd extends on{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const a=Math.pow(10,4),l=Math.cos(aa*t),u=e.getIndex(),d=e.getAttribute("position"),f=u?u.count:d.count,m=[0,0,0],_=["a","b","c"],x=new Array(3),p={},S=[];for(let E=0;E<f;E+=3){u?(m[0]=u.getX(E),m[1]=u.getX(E+1),m[2]=u.getX(E+2)):(m[0]=E,m[1]=E+1,m[2]=E+2);const{a:w,b:M,c:g}=ql;if(w.fromBufferAttribute(d,m[0]),M.fromBufferAttribute(d,m[1]),g.fromBufferAttribute(d,m[2]),ql.getNormal(Ld),x[0]=`${Math.round(w.x*a)},${Math.round(w.y*a)},${Math.round(w.z*a)}`,x[1]=`${Math.round(M.x*a)},${Math.round(M.y*a)},${Math.round(M.z*a)}`,x[2]=`${Math.round(g.x*a)},${Math.round(g.y*a)},${Math.round(g.z*a)}`,!(x[0]===x[1]||x[1]===x[2]||x[2]===x[0]))for(let C=0;C<3;C++){const R=(C+1)%3,A=x[C],F=x[R],L=ql[_[C]],I=ql[_[R]],k=`${A}_${F}`,P=`${F}_${A}`;P in p&&p[P]?(Ld.dot(p[P].normal)<=l&&(S.push(L.x,L.y,L.z),S.push(I.x,I.y,I.z)),p[P]=null):k in p||(p[k]={index0:m[C],index1:m[R],normal:Ld.clone()})}}for(const E in p)if(p[E]){const{index0:w,index1:M}=p[E];$l.fromBufferAttribute(d,w),Yl.fromBufferAttribute(d,M),S.push($l.x,$l.y,$l.z),S.push(Yl.x,Yl.y,Yl.z)}this.setAttribute("position",new Lt(S,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class $h extends Xh{constructor(e=1,t=0){const r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,a,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new $h(e.radius,e.detail)}}class dc extends on{constructor(e=1,t=32,r=16,a=0,l=Math.PI*2,u=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:a,phiLength:l,thetaStart:u,thetaLength:d},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const f=Math.min(u+d,Math.PI);let m=0;const _=[],x=new H,p=new H,S=[],E=[],w=[],M=[];for(let g=0;g<=r;g++){const C=[],R=g/r;let A=0;g===0&&u===0?A=.5/t:g===r&&f===Math.PI&&(A=-.5/t);for(let F=0;F<=t;F++){const L=F/t;x.x=-e*Math.cos(a+L*l)*Math.sin(u+R*d),x.y=e*Math.cos(u+R*d),x.z=e*Math.sin(a+L*l)*Math.sin(u+R*d),E.push(x.x,x.y,x.z),p.copy(x).normalize(),w.push(p.x,p.y,p.z),M.push(L+A,1-R),C.push(m++)}_.push(C)}for(let g=0;g<r;g++)for(let C=0;C<t;C++){const R=_[g][C+1],A=_[g][C],F=_[g+1][C],L=_[g+1][C+1];(g!==0||u>0)&&S.push(R,A,L),(g!==r-1||f<Math.PI)&&S.push(A,F,L)}this.setIndex(S),this.setAttribute("position",new Lt(E,3)),this.setAttribute("normal",new Lt(w,3)),this.setAttribute("uv",new Lt(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Zn extends Ui{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jh,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class jw extends Ui{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new at(16777215),this.specular=new at(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jh,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Hw extends Ei{static get type(){return"LineDashedMaterial"}constructor(e){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}const Dg={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Vw{constructor(e,t,r){const a=this;let l=!1,u=0,d=0,f;const m=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this.itemStart=function(_){d++,l===!1&&a.onStart!==void 0&&a.onStart(_,u,d),l=!0},this.itemEnd=function(_){u++,a.onProgress!==void 0&&a.onProgress(_,u,d),u===d&&(l=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(_){a.onError!==void 0&&a.onError(_)},this.resolveURL=function(_){return f?f(_):_},this.setURLModifier=function(_){return f=_,this},this.addHandler=function(_,x){return m.push(_,x),this},this.removeHandler=function(_){const x=m.indexOf(_);return x!==-1&&m.splice(x,2),this},this.getHandler=function(_){for(let x=0,p=m.length;x<p;x+=2){const S=m[x],E=m[x+1];if(S.global&&(S.lastIndex=0),S.test(_))return E}return null}}}const Gw=new Vw;class Yh{constructor(e){this.manager=e!==void 0?e:Gw,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const r=this;return new Promise(function(a,l){r.load(e,a,t,l)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Yh.DEFAULT_MATERIAL_NAME="__DEFAULT";const Qi={};class Ww extends Error{constructor(e,t){super(e),this.response=t}}class Xw extends Yh{constructor(e){super(e)}load(e,t,r,a){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const l=Dg.get(e);if(l!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(l),this.manager.itemEnd(e)},0),l;if(Qi[e]!==void 0){Qi[e].push({onLoad:t,onProgress:r,onError:a});return}Qi[e]=[],Qi[e].push({onLoad:t,onProgress:r,onError:a});const u=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),d=this.mimeType,f=this.responseType;fetch(u).then(m=>{if(m.status===200||m.status===0){if(m.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||m.body===void 0||m.body.getReader===void 0)return m;const _=Qi[e],x=m.body.getReader(),p=m.headers.get("X-File-Size")||m.headers.get("Content-Length"),S=p?parseInt(p):0,E=S!==0;let w=0;const M=new ReadableStream({start(g){C();function C(){x.read().then(({done:R,value:A})=>{if(R)g.close();else{w+=A.byteLength;const F=new ProgressEvent("progress",{lengthComputable:E,loaded:w,total:S});for(let L=0,I=_.length;L<I;L++){const k=_[L];k.onProgress&&k.onProgress(F)}g.enqueue(A),C()}},R=>{g.error(R)})}}});return new Response(M)}else throw new Ww(`fetch for "${m.url}" responded with ${m.status}: ${m.statusText}`,m)}).then(m=>{switch(f){case"arraybuffer":return m.arrayBuffer();case"blob":return m.blob();case"document":return m.text().then(_=>new DOMParser().parseFromString(_,d));case"json":return m.json();default:if(d===void 0)return m.text();{const x=/charset="?([^;"\s]*)"?/i.exec(d),p=x&&x[1]?x[1].toLowerCase():void 0,S=new TextDecoder(p);return m.arrayBuffer().then(E=>S.decode(E))}}}).then(m=>{Dg.add(e,m);const _=Qi[e];delete Qi[e];for(let x=0,p=_.length;x<p;x++){const S=_[x];S.onLoad&&S.onLoad(m)}}).catch(m=>{const _=Qi[e];if(_===void 0)throw this.manager.itemError(e),m;delete Qi[e];for(let x=0,p=_.length;x<p;x++){const S=_[x];S.onError&&S.onError(m)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class qh extends sn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new at(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class $w extends qh{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new at(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Id=new kt,Ig=new H,Ug=new H;class U_{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hh,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;Ig.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ig),Ug.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ug),t.updateMatrixWorld(),Id.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Id),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Id)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Fg=new kt,na=new H,Ud=new H;class Yw extends U_{constructor(){super(new Qn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new st(4,2),this._viewportCount=6,this._viewports=[new Ut(2,1,1,1),new Ut(0,1,1,1),new Ut(3,1,1,1),new Ut(1,1,1,1),new Ut(3,0,1,1),new Ut(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){const r=this.camera,a=this.matrix,l=e.distance||r.far;l!==r.far&&(r.far=l,r.updateProjectionMatrix()),na.setFromMatrixPosition(e.matrixWorld),r.position.copy(na),Ud.copy(r.position),Ud.add(this._cubeDirections[t]),r.up.copy(this._cubeUps[t]),r.lookAt(Ud),r.updateMatrixWorld(),a.makeTranslation(-na.x,-na.y,-na.z),Fg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fg)}}class qw extends qh{constructor(e,t,r=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=a,this.shadow=new Yw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Kw extends U_{constructor(){super(new R_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Fd extends qh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new Kw}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Og{constructor(e=1,t=0,r=0){return this.radius=e,this.phi=t,this.theta=r,this}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(Nn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Zw extends ds{constructor(e=10,t=10,r=4473924,a=8947848){r=new at(r),a=new at(a);const l=t/2,u=e/t,d=e/2,f=[],m=[];for(let p=0,S=0,E=-d;p<=t;p++,E+=u){f.push(-d,0,E,d,0,E),f.push(E,0,-d,E,0,d);const w=p===l?r:a;w.toArray(m,S),S+=3,w.toArray(m,S),S+=3,w.toArray(m,S),S+=3,w.toArray(m,S),S+=3}const _=new on;_.setAttribute("position",new Lt(f,3)),_.setAttribute("color",new Lt(m,3));const x=new Ei({vertexColors:!0,toneMapped:!1});super(_,x),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Od extends ds{constructor(e=1){const t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],r=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],a=new on;a.setAttribute("position",new Lt(t,3)),a.setAttribute("color",new Lt(r,3));const l=new Ei({vertexColors:!0,toneMapped:!1});super(a,l),this.type="AxesHelper"}setColors(e,t,r){const a=new at,l=this.geometry.attributes.color.array;return a.set(e),a.toArray(l,0),a.toArray(l,3),a.set(t),a.toArray(l,6),a.toArray(l,9),a.set(r),a.toArray(l,12),a.toArray(l,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class Qw extends ps{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Dh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Dh);const kg={type:"change"},Kh={type:"start"},F_={type:"end"},Kl=new pc,zg=new Dr,Jw=Math.cos(70*Ax.DEG2RAD),rn=new H,Vn=2*Math.PI,It={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},kd=1e-6;class e1 extends Qw{constructor(e,t=null){super(e,t),this.state=It.NONE,this.enabled=!0,this.target=new H,this.cursor=new H,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ro.ROTATE,MIDDLE:ro.DOLLY,RIGHT:ro.PAN},this.touches={ONE:no.ROTATE,TWO:no.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new H,this._lastQuaternion=new kr,this._lastTargetPosition=new H,this._quat=new kr().setFromUnitVectors(e.up,new H(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Og,this._sphericalDelta=new Og,this._scale=1,this._panOffset=new H,this._rotateStart=new st,this._rotateEnd=new st,this._rotateDelta=new st,this._panStart=new st,this._panEnd=new st,this._panDelta=new st,this._dollyStart=new st,this._dollyEnd=new st,this._dollyDelta=new st,this._dollyDirection=new H,this._mouse=new st,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=n1.bind(this),this._onPointerDown=t1.bind(this),this._onPointerUp=i1.bind(this),this._onContextMenu=u1.bind(this),this._onMouseWheel=o1.bind(this),this._onKeyDown=a1.bind(this),this._onTouchStart=l1.bind(this),this._onTouchMove=c1.bind(this),this._onMouseDown=r1.bind(this),this._onMouseMove=s1.bind(this),this._interceptControlDown=d1.bind(this),this._interceptControlUp=h1.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(kg),this.update(),this.state=It.NONE}update(e=null){const t=this.object.position;rn.copy(t).sub(this.target),rn.applyQuaternion(this._quat),this._spherical.setFromVector3(rn),this.autoRotate&&this.state===It.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(r)&&isFinite(a)&&(r<-Math.PI?r+=Vn:r>Math.PI&&(r-=Vn),a<-Math.PI?a+=Vn:a>Math.PI&&(a-=Vn),r<=a?this._spherical.theta=Math.max(r,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+a)/2?Math.max(r,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=u!=this._spherical.radius}if(rn.setFromSpherical(this._spherical),rn.applyQuaternion(this._quatInverse),t.copy(this.target).add(rn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const d=rn.length();u=this._clampDistance(d*this._scale);const f=d-u;this.object.position.addScaledVector(this._dollyDirection,f),this.object.updateMatrixWorld(),l=!!f}else if(this.object.isOrthographicCamera){const d=new H(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=f!==this.object.zoom;const m=new H(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(d),this.object.updateMatrixWorld(),u=rn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(Kl.origin.copy(this.object.position),Kl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Kl.direction))<Jw?this.object.lookAt(this.target):(zg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Kl.intersectPlane(zg,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>kd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>kd||this._lastTargetPosition.distanceToSquared(this.target)>kd?(this.dispatchEvent(kg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Vn/60*this.autoRotateSpeed*e:Vn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){rn.setFromMatrixColumn(t,0),rn.multiplyScalar(-e),this._panOffset.add(rn)}_panUp(e,t){this.screenSpacePanning===!0?rn.setFromMatrixColumn(t,1):(rn.setFromMatrixColumn(t,0),rn.crossVectors(this.object.up,rn)),rn.multiplyScalar(e),this._panOffset.add(rn)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const a=this.object.position;rn.copy(a).sub(this.target);let l=rn.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/r.clientHeight,this.object.matrix),this._panUp(2*t*l/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),a=e-r.left,l=t-r.top,u=r.width,d=r.height;this._mouse.x=a/u*2-1,this._mouse.y=-(l/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._rotateStart.set(r,a)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panStart.set(r,a)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,a=e.pageY-t.y,l=Math.sqrt(r*r+a*a);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),a=.5*(e.pageX+r.x),l=.5*(e.pageY+r.y);this._rotateEnd.set(a,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panEnd.set(r,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,a=e.pageY-t.y,l=Math.sqrt(r*r+a*a);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(e.pageX+t.x)*.5,d=(e.pageY+t.y)*.5;this._updateZoomParameters(u,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new st,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function t1(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function n1(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function i1(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(F_),this.state=It.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function r1(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ro.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=It.DOLLY;break;case ro.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=It.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=It.ROTATE}break;case ro.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=It.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=It.PAN}break;default:this.state=It.NONE}this.state!==It.NONE&&this.dispatchEvent(Kh)}function s1(s){switch(this.state){case It.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case It.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case It.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function o1(s){this.enabled===!1||this.enableZoom===!1||this.state!==It.NONE||(s.preventDefault(),this.dispatchEvent(Kh),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(F_))}function a1(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function l1(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case no.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=It.TOUCH_ROTATE;break;case no.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=It.TOUCH_PAN;break;default:this.state=It.NONE}break;case 2:switch(this.touches.TWO){case no.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=It.TOUCH_DOLLY_PAN;break;case no.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=It.TOUCH_DOLLY_ROTATE;break;default:this.state=It.NONE}break;default:this.state=It.NONE}this.state!==It.NONE&&this.dispatchEvent(Kh)}function c1(s){switch(this._trackPointer(s),this.state){case It.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case It.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case It.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case It.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=It.NONE}}function u1(s){this.enabled!==!1&&s.preventDefault()}function d1(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function h1(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class f1 extends I_{constructor(){super();const e=new ms;e.deleteAttribute("uv");const t=new Zn({side:Ln}),r=new Zn,a=new qw(16777215,900,28,2);a.position.set(.418,16.199,.3),this.add(a);const l=new vt(e,t);l.position.set(-.757,13.219,.717),l.scale.set(31.713,28.305,28.591),this.add(l);const u=new vt(e,r);u.position.set(-10.906,2.009,1.846),u.rotation.set(0,-.195,0),u.scale.set(2.328,7.905,4.651),this.add(u);const d=new vt(e,r);d.position.set(-5.607,-.754,-.758),d.rotation.set(0,.994,0),d.scale.set(1.97,1.534,3.955),this.add(d);const f=new vt(e,r);f.position.set(6.167,.857,7.803),f.rotation.set(0,.561,0),f.scale.set(3.927,6.285,3.687),this.add(f);const m=new vt(e,r);m.position.set(-2.017,.018,6.124),m.rotation.set(0,.333,0),m.scale.set(2.002,4.566,2.064),this.add(m);const _=new vt(e,r);_.position.set(2.291,-.756,-2.621),_.rotation.set(0,-.286,0),_.scale.set(1.546,1.552,1.496),this.add(_);const x=new vt(e,r);x.position.set(-2.193,-.369,-5.547),x.rotation.set(0,.516,0),x.scale.set(3.875,3.487,2.986),this.add(x);const p=new vt(e,eo(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);const S=new vt(e,eo(50));S.position.set(-16.109,18.021,-8.207),S.scale.set(.1,2.425,2.751),this.add(S);const E=new vt(e,eo(17));E.position.set(14.904,12.198,-1.832),E.scale.set(.15,4.265,6.331),this.add(E);const w=new vt(e,eo(43));w.position.set(-.462,8.89,14.52),w.scale.set(4.38,5.441,.088),this.add(w);const M=new vt(e,eo(20));M.position.set(3.235,11.486,-12.541),M.scale.set(2.5,2,.1),this.add(M);const g=new vt(e,eo(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function eo(s){const e=new ua;return e.color.setScalar(s),e}const ia=new H;function li(s,e,t,r,a,l){const u=2*Math.PI*a/4,d=Math.max(l-2*a,0),f=Math.PI/4;ia.copy(e),ia[r]=0,ia.normalize();const m=.5*u/(u+d),_=1-ia.angleTo(s)/f;return Math.sign(ia[t])===1?_*m:d/(u+d)+m+m*(1-_)}class to extends ms{constructor(e=1,t=1,r=1,a=2,l=.1){if(a=a*2+1,l=Math.min(e/2,t/2,r/2,l),super(1,1,1,a,a,a),a===1)return;const u=this.toNonIndexed();this.index=null,this.attributes.position=u.attributes.position,this.attributes.normal=u.attributes.normal,this.attributes.uv=u.attributes.uv;const d=new H,f=new H,m=new H(e,t,r).divideScalar(2).subScalar(l),_=this.attributes.position.array,x=this.attributes.normal.array,p=this.attributes.uv.array,S=_.length/6,E=new H,w=.5/a;for(let M=0,g=0;M<_.length;M+=3,g+=2)switch(d.fromArray(_,M),f.copy(d),f.x-=Math.sign(f.x)*w,f.y-=Math.sign(f.y)*w,f.z-=Math.sign(f.z)*w,f.normalize(),_[M+0]=m.x*Math.sign(d.x)+f.x*l,_[M+1]=m.y*Math.sign(d.y)+f.y*l,_[M+2]=m.z*Math.sign(d.z)+f.z*l,x[M+0]=f.x,x[M+1]=f.y,x[M+2]=f.z,Math.floor(M/S)){case 0:E.set(1,0,0),p[g+0]=li(E,f,"z","y",l,r),p[g+1]=1-li(E,f,"y","z",l,t);break;case 1:E.set(-1,0,0),p[g+0]=1-li(E,f,"z","y",l,r),p[g+1]=1-li(E,f,"y","z",l,t);break;case 2:E.set(0,1,0),p[g+0]=1-li(E,f,"x","z",l,e),p[g+1]=li(E,f,"z","x",l,r);break;case 3:E.set(0,-1,0),p[g+0]=1-li(E,f,"x","z",l,e),p[g+1]=1-li(E,f,"z","x",l,r);break;case 4:E.set(0,0,1),p[g+0]=1-li(E,f,"x","y",l,e),p[g+1]=1-li(E,f,"y","x",l,t);break;case 5:E.set(0,0,-1),p[g+0]=li(E,f,"x","y",l,e),p[g+1]=1-li(E,f,"y","x",l,t);break}}}const p1=/^[og]\s*(.+)?/,m1=/^mtllib /,g1=/^usemtl /,_1=/^usemap /,Bg=/\s+/,jg=new H,zd=new H,Hg=new H,Vg=new H,ci=new H,Zl=new at;function v1(){const s={objects:[],object:{},vertices:[],normals:[],colors:[],uvs:[],materials:{},materialLibraries:[],startObject:function(e,t){if(this.object&&this.object.fromDeclaration===!1){this.object.name=e,this.object.fromDeclaration=t!==!1;return}const r=this.object&&typeof this.object.currentMaterial=="function"?this.object.currentMaterial():void 0;if(this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0),this.object={name:e||"",fromDeclaration:t!==!1,geometry:{vertices:[],normals:[],colors:[],uvs:[],hasUVIndices:!1},materials:[],smooth:!0,startMaterial:function(a,l){const u=this._finalize(!1);u&&(u.inherited||u.groupCount<=0)&&this.materials.splice(u.index,1);const d={index:this.materials.length,name:a||"",mtllib:Array.isArray(l)&&l.length>0?l[l.length-1]:"",smooth:u!==void 0?u.smooth:this.smooth,groupStart:u!==void 0?u.groupEnd:0,groupEnd:-1,groupCount:-1,inherited:!1,clone:function(f){const m={index:typeof f=="number"?f:this.index,name:this.name,mtllib:this.mtllib,smooth:this.smooth,groupStart:0,groupEnd:-1,groupCount:-1,inherited:!1};return m.clone=this.clone.bind(m),m}};return this.materials.push(d),d},currentMaterial:function(){if(this.materials.length>0)return this.materials[this.materials.length-1]},_finalize:function(a){const l=this.currentMaterial();if(l&&l.groupEnd===-1&&(l.groupEnd=this.geometry.vertices.length/3,l.groupCount=l.groupEnd-l.groupStart,l.inherited=!1),a&&this.materials.length>1)for(let u=this.materials.length-1;u>=0;u--)this.materials[u].groupCount<=0&&this.materials.splice(u,1);return a&&this.materials.length===0&&this.materials.push({name:"",smooth:this.smooth}),l}},r&&r.name&&typeof r.clone=="function"){const a=r.clone(0);a.inherited=!0,this.object.materials.push(a)}this.objects.push(this.object)},finalize:function(){this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0)},parseVertexIndex:function(e,t){const r=parseInt(e,10);return(r>=0?r-1:r+t/3)*3},parseNormalIndex:function(e,t){const r=parseInt(e,10);return(r>=0?r-1:r+t/3)*3},parseUVIndex:function(e,t){const r=parseInt(e,10);return(r>=0?r-1:r+t/2)*2},addVertex:function(e,t,r){const a=this.vertices,l=this.object.geometry.vertices;l.push(a[e+0],a[e+1],a[e+2]),l.push(a[t+0],a[t+1],a[t+2]),l.push(a[r+0],a[r+1],a[r+2])},addVertexPoint:function(e){const t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addVertexLine:function(e){const t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addNormal:function(e,t,r){const a=this.normals,l=this.object.geometry.normals;l.push(a[e+0],a[e+1],a[e+2]),l.push(a[t+0],a[t+1],a[t+2]),l.push(a[r+0],a[r+1],a[r+2])},addFaceNormal:function(e,t,r){const a=this.vertices,l=this.object.geometry.normals;jg.fromArray(a,e),zd.fromArray(a,t),Hg.fromArray(a,r),ci.subVectors(Hg,zd),Vg.subVectors(jg,zd),ci.cross(Vg),ci.normalize(),l.push(ci.x,ci.y,ci.z),l.push(ci.x,ci.y,ci.z),l.push(ci.x,ci.y,ci.z)},addColor:function(e,t,r){const a=this.colors,l=this.object.geometry.colors;a[e]!==void 0&&l.push(a[e+0],a[e+1],a[e+2]),a[t]!==void 0&&l.push(a[t+0],a[t+1],a[t+2]),a[r]!==void 0&&l.push(a[r+0],a[r+1],a[r+2])},addUV:function(e,t,r){const a=this.uvs,l=this.object.geometry.uvs;l.push(a[e+0],a[e+1]),l.push(a[t+0],a[t+1]),l.push(a[r+0],a[r+1])},addDefaultUV:function(){const e=this.object.geometry.uvs;e.push(0,0),e.push(0,0),e.push(0,0)},addUVLine:function(e){const t=this.uvs;this.object.geometry.uvs.push(t[e+0],t[e+1])},addFace:function(e,t,r,a,l,u,d,f,m){const _=this.vertices.length;let x=this.parseVertexIndex(e,_),p=this.parseVertexIndex(t,_),S=this.parseVertexIndex(r,_);if(this.addVertex(x,p,S),this.addColor(x,p,S),d!==void 0&&d!==""){const E=this.normals.length;x=this.parseNormalIndex(d,E),p=this.parseNormalIndex(f,E),S=this.parseNormalIndex(m,E),this.addNormal(x,p,S)}else this.addFaceNormal(x,p,S);if(a!==void 0&&a!==""){const E=this.uvs.length;x=this.parseUVIndex(a,E),p=this.parseUVIndex(l,E),S=this.parseUVIndex(u,E),this.addUV(x,p,S),this.object.geometry.hasUVIndices=!0}else this.addDefaultUV()},addPointGeometry:function(e){this.object.geometry.type="Points";const t=this.vertices.length;for(let r=0,a=e.length;r<a;r++){const l=this.parseVertexIndex(e[r],t);this.addVertexPoint(l),this.addColor(l)}},addLineGeometry:function(e,t){this.object.geometry.type="Line";const r=this.vertices.length,a=this.uvs.length;for(let l=0,u=e.length;l<u;l++)this.addVertexLine(this.parseVertexIndex(e[l],r));for(let l=0,u=t.length;l<u;l++)this.addUVLine(this.parseUVIndex(t[l],a))}};return s.startObject("",!1),s}class x1 extends Yh{constructor(e){super(e),this.materials=null}load(e,t,r,a){const l=this,u=new Xw(this.manager);u.setPath(this.path),u.setRequestHeader(this.requestHeader),u.setWithCredentials(this.withCredentials),u.load(e,function(d){try{t(l.parse(d))}catch(f){a?a(f):console.error(f),l.manager.itemError(e)}},r,a)}setMaterials(e){return this.materials=e,this}parse(e){const t=new v1;e.indexOf(`\r
`)!==-1&&(e=e.replace(/\r\n/g,`
`)),e.indexOf(`\\
`)!==-1&&(e=e.replace(/\\\n/g,""));const r=e.split(`
`);let a=[];for(let d=0,f=r.length;d<f;d++){const m=r[d].trimStart();if(m.length===0)continue;const _=m.charAt(0);if(_!=="#")if(_==="v"){const x=m.split(Bg);switch(x[0]){case"v":t.vertices.push(parseFloat(x[1]),parseFloat(x[2]),parseFloat(x[3])),x.length>=7?(Zl.setRGB(parseFloat(x[4]),parseFloat(x[5]),parseFloat(x[6]),Pn),t.colors.push(Zl.r,Zl.g,Zl.b)):t.colors.push(void 0,void 0,void 0);break;case"vn":t.normals.push(parseFloat(x[1]),parseFloat(x[2]),parseFloat(x[3]));break;case"vt":t.uvs.push(parseFloat(x[1]),parseFloat(x[2]));break}}else if(_==="f"){const p=m.slice(1).trim().split(Bg),S=[];for(let w=0,M=p.length;w<M;w++){const g=p[w];if(g.length>0){const C=g.split("/");S.push(C)}}const E=S[0];for(let w=1,M=S.length-1;w<M;w++){const g=S[w],C=S[w+1];t.addFace(E[0],g[0],C[0],E[1],g[1],C[1],E[2],g[2],C[2])}}else if(_==="l"){const x=m.substring(1).trim().split(" ");let p=[];const S=[];if(m.indexOf("/")===-1)p=x;else for(let E=0,w=x.length;E<w;E++){const M=x[E].split("/");M[0]!==""&&p.push(M[0]),M[1]!==""&&S.push(M[1])}t.addLineGeometry(p,S)}else if(_==="p"){const p=m.slice(1).trim().split(" ");t.addPointGeometry(p)}else if((a=p1.exec(m))!==null){const x=(" "+a[0].slice(1).trim()).slice(1);t.startObject(x)}else if(g1.test(m))t.object.startMaterial(m.substring(7).trim(),t.materialLibraries);else if(m1.test(m))t.materialLibraries.push(m.substring(7).trim());else if(_1.test(m))console.warn('THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.');else if(_==="s"){if(a=m.split(" "),a.length>1){const p=a[1].trim().toLowerCase();t.object.smooth=p!=="0"&&p!=="off"}else t.object.smooth=!0;const x=t.object.currentMaterial();x&&(x.smooth=t.object.smooth)}else{if(m==="\0")continue;console.warn('THREE.OBJLoader: Unexpected line: "'+m+'"')}}t.finalize();const l=new ir;if(l.materialLibraries=[].concat(t.materialLibraries),!(t.objects.length===1&&t.objects[0].geometry.vertices.length===0)===!0)for(let d=0,f=t.objects.length;d<f;d++){const m=t.objects[d],_=m.geometry,x=m.materials,p=_.type==="Line",S=_.type==="Points";let E=!1;if(_.vertices.length===0)continue;const w=new on;w.setAttribute("position",new Lt(_.vertices,3)),_.normals.length>0&&w.setAttribute("normal",new Lt(_.normals,3)),_.colors.length>0&&(E=!0,w.setAttribute("color",new Lt(_.colors,3))),_.hasUVIndices===!0&&w.setAttribute("uv",new Lt(_.uvs,2));const M=[];for(let C=0,R=x.length;C<R;C++){const A=x[C],F=A.name+"_"+A.smooth+"_"+E;let L=t.materials[F];if(this.materials!==null){if(L=this.materials.create(A.name),p&&L&&!(L instanceof Ei)){const I=new Ei;Ui.prototype.copy.call(I,L),I.color.copy(L.color),L=I}else if(S&&L&&!(L instanceof oa)){const I=new oa({size:10,sizeAttenuation:!1});Ui.prototype.copy.call(I,L),I.color.copy(L.color),I.map=L.map,L=I}}L===void 0&&(p?L=new Ei:S?L=new oa({size:1,sizeAttenuation:!1}):L=new jw,L.name=A.name,L.flatShading=!A.smooth,L.vertexColors=E,t.materials[F]=L),M.push(L)}let g;if(M.length>1){for(let C=0,R=x.length;C<R;C++){const A=x[C];w.addGroup(A.groupStart,A.groupCount,C)}p?g=new ds(w,M):S?g=new Nd(w,M):g=new vt(w,M)}else p?g=new ds(w,M[0]):S?g=new Nd(w,M[0]):g=new vt(w,M[0]);g.name=m.name,l.add(g)}else if(t.vertices.length>0){const d=new oa({size:1,sizeAttenuation:!1}),f=new on;f.setAttribute("position",new Lt(t.vertices,3)),t.colors.length>0&&t.colors[0]!==void 0&&(f.setAttribute("color",new Lt(t.colors,3)),d.vertexColors=!0);const m=new Nd(f,d);l.add(m)}return l}}const Gg=Math.SQRT1_2,Wg=[Gg,-Gg,0,0];function Xg(s,e){const[t,r,a,l]=s,[u,d,f,m]=e;return[t*u-r*d-a*f-l*m,t*d+r*u+a*m-l*f,t*f-r*m+a*u+l*d,t*m+r*f-a*d+l*u]}function y1(s){return[s[0],-s[1],-s[2],-s[3]]}function S1(s){const e=Math.hypot(s[0],s[1],s[2],s[3])||1;return[s[0]/e,s[1]/e,s[2]/e,s[3]/e]}function Ql(s){const e=S1([s[0],s[1],s[2],s[3]]),t=Xg(Xg(Wg,e),y1(Wg));return new kr(t[1],t[2],t[3],t[0])}function Kn(s){const e=s instanceof H?s:new H(s[0],s[1],s[2]);return new H(e.x,e.z,-e.y)}function M1(s){return new H(s[0],s[2],-s[1])}const $g=new Map,Yg=new Map,E1=new x1,w1=new kt().set(1,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,1);function T1(s){const e=$g.get(s);if(e)return e;const t=new Promise((r,a)=>{E1.load(s,l=>{const u=[];l.traverse(d=>{const f=d;if(f.isMesh&&f.geometry){const m=f.geometry;m.getAttribute("normal")||m.computeVertexNormals(),m.applyMatrix4(w1),m.computeBoundingSphere(),u.push(m)}}),u.length===0?a(new Error(`no mesh geometry in ${s}`)):r(u)},void 0,l=>a(l instanceof Error?l:new Error(String(l))))});return $g.set(s,t),t}function A1(s){const e=`${s[0].toFixed(3)}:${s[1].toFixed(3)}:${s[2].toFixed(3)}`,t=Yg.get(e);if(t)return t;const r=Math.min(1,Math.max(0,s[0])),a=Math.min(1,Math.max(0,s[1])),l=Math.min(1,Math.max(0,s[2])),u=new Zn({color:new at(r,a,l),roughness:.36,metalness:.22,envMapIntensity:.9});return a>.8&&r<.2&&l<.2&&(u.emissive=new at(1031994),u.emissiveIntensity=.8,u.roughness=.3),Yg.set(e,u),u}const qg=[.055,.052,.052,.048,.042,.038,.034,.03,.022,.02,.02],Kg=["link0","link1","link2","link3","link4","link5","link6","link7","hand","left_finger","right_finger"],Jl={red:"#d93a3a",blue:"#3b74e8",green:"#22c55e",yellow:"#eab308"};function b1(){const s=document.createElement("canvas");s.width=512,s.height=512;const e=s.getContext("2d");if(e){const r=e.createLinearGradient(0,0,512,0);r.addColorStop(0,"#a88964"),r.addColorStop(.35,"#94764f"),r.addColorStop(.65,"#a68761"),r.addColorStop(1,"#8f714c"),e.fillStyle=r,e.fillRect(0,0,512,512);let a=20261221;const l=()=>(a=a*1664525+1013904223>>>0,a/4294967296);for(let u=0;u<180;u++){const d=l()*512,f=3+l()*8,m=.006+l()*.012,_=l()*Math.PI*2;e.beginPath(),e.strokeStyle=`rgba(${70+Math.floor(l()*35)}, ${48+Math.floor(l()*25)}, ${26+Math.floor(l()*15)}, ${.04+l()*.09})`,e.lineWidth=.6+l()*1.8;for(let x=0;x<=512;x+=8){const p=d+Math.sin(x*m*6.283+_)*f;x===0?e.moveTo(p,x):e.lineTo(p,x)}e.stroke()}for(let u=0;u<3;u++){const d=80+u*170+l()*30;e.fillStyle=`rgba(60, 40, 22, ${.05+l()*.04})`,e.fillRect(0,d,512,2+l()*3)}}const t=new Bw(s);return t.colorSpace=Pn,t.wrapS=la,t.wrapT=la,t.anisotropy=4,t}const Bd=900;function R1({state:s,scene:e,height:t="100%",layers:r}){const a=Ce.useRef(null),[l,u]=Ce.useState(null),[d,f]=Ce.useState(0),m=Ce.useRef(s);m.current=s;const _=Ce.useRef(r??{});_.current=r??{};const x=Ce.useRef({renderer:null,scene:null,camera:null,controls:null,staticGroup:null,objectGroup:null,layerGroup:null,bodyGroups:new Map,spheres:[],rods:[],objects:new Map,objectAxes:new Map,ghosts:new Map,tcpAxes:null,tcpMarker:null,trail:null,trailPoints:[],raf:0,container:null,cubeSize:.04,meshesLoaded:!1,useFallback:!1,disposed:!1,envRT:null,woodTexture:null});return Ce.useEffect(()=>{const p=a.current;if(!p)return;const S=x.current;S.container=p,S.disposed=!1,S.meshesLoaded=!1,S.useFallback=!1;const E=new zw({antialias:!0,alpha:!1});E.setPixelRatio(Math.min(window.devicePixelRatio,2)),E.setSize(p.clientWidth||800,p.clientHeight||520),E.setClearColor(659479,1),E.toneMapping=r_,E.toneMappingExposure=1,E.outputColorSpace=Pn,E.shadowMap.enabled=!0,E.shadowMap.type=i_,p.appendChild(E.domElement);const w=new I_;w.background=new at(659479),w.fog=new Gh(659479,3.4,8);const M=new Qn(40,(p.clientWidth||800)/(p.clientHeight||520),.02,30);M.position.set(1.66,1.62,.12);const g=new e1(M,E.domElement);g.target.set(.3,.38,0),g.enableDamping=!0,g.dampingFactor=.08,g.minDistance=.4,g.maxDistance=5,g.maxPolarAngle=Math.PI*.495,g.update();const C=new Rh(E),R=C.fromScene(new f1,.04);w.environment=R.texture,C.dispose(),S.envRT=R,w.add(new $w(13623551,1712684,.45));const A=new Fd(16773599,2.3);A.position.set(1.45,2.35,1.35),A.castShadow=!0,A.shadow.mapSize.set(2048,2048),A.shadow.camera.near=.2,A.shadow.camera.far=7,A.shadow.camera.left=-1.2,A.shadow.camera.right=1.2,A.shadow.camera.top=1.2,A.shadow.camera.bottom=-1.2,A.shadow.bias=-4e-4,A.shadow.normalBias=.015,A.target.position.set(.5,.25,0),w.add(A),w.add(A.target);const F=new Fd(8037119,.32);F.position.set(-1.6,1.4,-1.5),w.add(F);const L=new Fd(16766888,.28);L.position.set(.1,1.1,-1.9),w.add(L);const I=new vt(new ma(6,6),new Zn({color:1055010,roughness:.88,metalness:.06}));I.rotation.x=-Math.PI/2,I.position.set(.4,-.012,0),I.receiveShadow=!0,w.add(I);const k=new Zw(3.6,36,2373194,1450543);k.position.set(.45,-.006,0),k.material.transparent=!0,k.material.opacity=.38,w.add(k);const P=new Od(.16);P.position.set(0,.004,0),w.add(P);const T=new ir;w.add(T);const B=new ir;w.add(B);const Y=new ir;w.add(Y);const Q=new Od(.07);Q.visible=!1,Y.add(Q);const ie=new vt(new dc(.009,18,12),new ua({color:3718648,transparent:!0,opacity:.92}));ie.visible=!1,Y.add(ie);const he=new on;he.setAttribute("position",new Ti(new Float32Array(Bd*3),3));const le=new Ph(he,new Ei({color:3718648,transparent:!0,opacity:.8}));le.frustumCulled=!1,le.visible=!1,Y.add(le);const fe=new Zn({color:14147046,roughness:.5,metalness:.2}),V=new Zn({color:3107800,roughness:.4,metalness:.3});for(let pe=0;pe<Kg.length;pe++){const G=new vt(new dc(1,16,12),pe%2===0?V:fe);G.visible=!1,G.castShadow=!0,w.add(G),S.spheres.push(G)}const ue=new Wh(1,1,1,12);for(let pe=0;pe<Kg.length-1;pe++){const G=new vt(ue,fe);G.visible=!1,G.castShadow=!0,w.add(G),S.rods.push(G)}S.renderer=E,S.scene=w,S.camera=M,S.controls=g,S.staticGroup=T,S.objectGroup=B,S.layerGroup=Y,S.tcpAxes=Q,S.tcpMarker=ie,S.trail=le,S.trailPoints=[];const re=()=>{if(!p)return;const pe=p.clientWidth||800,G=p.clientHeight||520;E.setSize(pe,G),M.aspect=pe/G,M.updateProjectionMatrix()},U=new ResizeObserver(re);U.observe(p);const X=()=>{S.raf=requestAnimationFrame(X),g.update(),E.render(w,M)};return X(),()=>{S.disposed=!0,cancelAnimationFrame(S.raf),U.disconnect(),g.dispose(),E.dispose(),E.domElement.parentElement===p&&p.removeChild(E.domElement),S.objects.clear(),S.bodyGroups.clear(),S.objectAxes.clear(),S.ghosts.clear(),S.spheres=[],S.rods=[],S.trailPoints=[],S.meshesLoaded=!1,S.useFallback=!1,S.envRT&&(S.envRT.dispose(),S.envRT=null),S.woodTexture&&(S.woodTexture.dispose(),S.woodTexture=null)}},[]),Ce.useEffect(()=>{const p=x.current;let S=!1;return Yt.getRobotVisual().then(async E=>{if(S||p.disposed||!p.scene)return;const w=Array.from(new Set(E.geoms.map(g=>g.mesh)));u({loaded:0,total:w.length});let M=0;await Promise.all(w.map(async g=>{var C;try{const R=await T1(`${E.asset_base}/${g}`);if(S||p.disposed)return;for(const A of E.geoms.filter(F=>F.mesh===g)){let F=p.bodyGroups.get(A.body);F||(F=new ir,F.name=A.body,(C=p.scene)==null||C.add(F),p.bodyGroups.set(A.body,F));const L=A1(A.color),I=M1(A.pos),k=Ql(A.quat);for(const P of R){const T=new vt(P,L);T.position.copy(I),T.quaternion.copy(k),T.castShadow=!0,T.receiveShadow=!0,F.add(T)}}}catch(R){console.warn(`failed to load robot mesh ${g}`,R)}finally{M+=1,!S&&!p.disposed&&u({loaded:M,total:w.length})}})),!(S||p.disposed)&&(p.meshesLoaded=p.bodyGroups.size>0,u(null),f(g=>g+1))}).catch(E=>{console.warn("robot visual manifest unavailable, falling back to simple skeleton",E),!(S||p.disposed)&&(p.useFallback=!0,u(null),f(w=>w+1))}),()=>{S=!0}},[]),Ce.useEffect(()=>{const p=x.current;if(!p.staticGroup||!e)return;const S=p.staticGroup;for(;S.children.length;){const I=S.children.pop();I==null||I.traverse(k=>{const P=k;P.geometry&&P.geometry.dispose()})}p.cubeSize=e.cube_size,p.woodTexture&&(p.woodTexture.dispose(),p.woodTexture=null);const E=(I,k,P,T=.004,B=!1)=>{const Y=Math.min(T,Math.min(k[0],k[1],k[2])*.45),Q=new to(k[0],k[2],k[1],2,Y),ie=new vt(Q,P);if(ie.position.copy(Kn(I)),ie.castShadow=!0,ie.receiveShadow=!0,S.add(ie),B){const he=new ds(new Dd(Q),new Ei({color:725272,transparent:!0,opacity:.28}));he.position.copy(ie.position),S.add(he)}return ie},w=b1();p.woodTexture=w;const M=new Zn({map:w,roughness:.62,metalness:.04}),g=new Zn({color:2765889,roughness:.4,metalness:.72}),C=new vt(new to(.84,.04,1.1,3,.012),M);C.position.copy(Kn([.6,0,.38])),C.castShadow=!0,C.receiveShadow=!0,S.add(C);const R=new vt(new to(.72,.035,.96,2,.008),g);R.position.copy(Kn([.6,0,.342])),R.castShadow=!0,R.receiveShadow=!0,S.add(R);for(const I of[-1,1])for(const k of[-1,1]){const P=new vt(new to(.045,.372,.045,2,.006),g);P.position.copy(Kn([.6+I*.36,k*.49,.174])),P.castShadow=!0,P.receiveShadow=!0,S.add(P)}const A=new Zn({color:3115592,roughness:.38,metalness:.12}),F=new Zn({color:7831951,roughness:.4,metalness:.28});for(const[I,k]of Object.entries(e.bins)){const P=I==="right_bin"?A:F,T=k.center,B=k.floor_top_z-T[2];E([T[0],T[1],T[2]+B/2],[.16,.16,B],P,.002);const Y=k.wall_top_z-k.floor_top_z,Q=k.floor_top_z+Y/2,ie=k.inner_half,he=2*ie;E([T[0]+ie,T[1],Q],[.008,he+.008,Y],P,.002),E([T[0]-ie,T[1],Q],[.008,he+.008,Y],P,.002),E([T[0],T[1]+ie,Q],[he,.008,Y],P,.002),E([T[0],T[1]-ie,Q],[he,.008,Y],P,.002)}const L=new Zn({color:9279142,roughness:.62,metalness:.18});for(const I of Object.values(e.obstacles))E(I.position,[2*I.half_extents[0],2*I.half_extents[1],2*I.half_extents[2]],L,.008,!0)},[e]),Ce.useEffect(()=>{var L,I,k,P,T,B,Y,Q,ie,he,le,fe,V,ue,re;const p=x.current;if(!p.scene)return;const S=(s==null?void 0:s.robot)??((L=m.current)==null?void 0:L.robot)??null,E=(S==null?void 0:S.links)??[];if(p.meshesLoaded){for(const U of p.spheres)U.visible=!1;for(const U of p.rods)U.visible=!1;for(const U of E){const X=p.bodyGroups.get(U.name);X&&(X.position.copy(Kn(U.position)),X.quaternion.copy(Ql(U.quaternion)))}}else if(p.useFallback){const U=E.map(X=>Kn(X.position));for(let X=0;X<p.spheres.length;X++){const pe=p.spheres[X];X<U.length?(pe.visible=!0,pe.position.copy(U[X]),pe.scale.setScalar(qg[X]??.03)):pe.visible=!1}for(let X=0;X<p.rods.length;X++){const pe=p.rods[X];if(X+1<U.length){const G=U[X],ce=U[X+1],me=new H().subVectors(ce,G),te=me.length();if(te>1e-5){pe.visible=!0,pe.position.copy(G).addScaledVector(me,.5),pe.quaternion.setFromUnitVectors(new H(0,1,0),me.clone().normalize());const _e=Math.max(.016,(qg[X]||.04)*.5);pe.scale.set(_e,te,_e)}else pe.visible=!1}else pe.visible=!1}}const w=((I=s==null?void 0:s.world)==null?void 0:I.objects)??((P=(k=m.current)==null?void 0:k.world)==null?void 0:P.objects)??[],M=((T=s==null?void 0:s.physics)==null?void 0:T.objects)??((Y=(B=m.current)==null?void 0:B.physics)==null?void 0:Y.objects)??[],g=new Map(M.map(U=>[U.id,U])),C=new Map(w.map(U=>[U.id,U])),R=new Set;for(const[U,X]of g){R.add(U);let pe=p.objects.get(U);if(!pe){const me=p.cubeSize||.04,te=new to(me,me,me,2,.0035),_e=new Zn({color:Jl[X.color||""]||10265519,roughness:.32,metalness:.06,transparent:!0,opacity:1}),ye=new vt(te,_e);ye.castShadow=!0,ye.receiveShadow=!0;const De=new ds(new Dd(te),new Ei({color:725272,transparent:!0,opacity:.4}));(Q=p.objectGroup)==null||Q.add(ye),(ie=p.objectGroup)==null||ie.add(De),pe={mesh:ye,edges:De,axes:null},p.objects.set(U,pe)}pe.mesh.position.copy(Kn(X.position)),pe.mesh.quaternion.copy(Ql(X.quaternion)),pe.edges.position.copy(pe.mesh.position),pe.edges.quaternion.copy(pe.mesh.quaternion);const G=C.get(U),ce=pe.mesh.material;if(ce.color.set(Jl[X.color||(G==null?void 0:G.color)||""]||10265519),ce.opacity=(G==null?void 0:G.status)==="missing"?.35:1,pe.mesh.visible=!0,pe.edges.visible=(G==null?void 0:G.status)!=="missing",_.current.objectAxes){let me=p.objectAxes.get(U);me||(me=new Od(.045),(he=p.layerGroup)==null||he.add(me),p.objectAxes.set(U,me)),me.position.copy(pe.mesh.position),me.quaternion.copy(pe.mesh.quaternion),me.visible=!0}else{const me=p.objectAxes.get(U);me&&(me.visible=!1)}}for(const U of w){if(R.has(U.id))continue;R.add(U.id);let X=p.objects.get(U.id);if(!X){const G=p.cubeSize||.04,ce=new to(G,G,G,2,.0035),me=new Zn({color:Jl[U.color||""]||10265519,roughness:.32,metalness:.06,transparent:!0,opacity:.45}),te=new vt(ce,me);te.castShadow=!0;const _e=new ds(new Dd(ce),new Ei({color:725272,transparent:!0,opacity:.4}));(le=p.objectGroup)==null||le.add(te),(fe=p.objectGroup)==null||fe.add(_e),X={mesh:te,edges:_e,axes:null},p.objects.set(U.id,X)}X.mesh.position.copy(Kn(U.position)),X.edges.position.copy(X.mesh.position);const pe=X.mesh.material;pe.color.set(Jl[U.color||""]||10265519),pe.opacity=.45,X.mesh.visible=!0,X.edges.visible=!0}for(const[U,X]of p.objects)R.has(U)||(X.mesh.visible=!1,X.edges.visible=!1);const A=_.current,F=(S==null?void 0:S.ee)??null;if(p.tcpAxes&&(p.tcpAxes.visible=!!(A.tcpAxes&&F),F&&(p.tcpAxes.position.copy(Kn(F.position)),p.tcpAxes.quaternion.copy(Ql(F.quaternion)))),p.tcpMarker&&(p.tcpMarker.visible=!!(A.tcpAxes&&F),F)){p.tcpMarker.position.copy(Kn(F.position));const U=!!((V=S==null?void 0:S.gripper)!=null&&V.is_grasping);p.tcpMarker.material.color.set(U?2278750:3718648)}if(p.trail&&(p.trail.visible=!!A.tcpTrail,A.tcpTrail&&F)){const U=Kn(F.position),X=p.trailPoints[p.trailPoints.length-1];(!X||X.distanceTo(U)>.002)&&(p.trailPoints.push(U.clone()),p.trailPoints.length>Bd&&p.trailPoints.shift());const pe=p.trail.geometry.getAttribute("position");for(let G=0;G<Bd;G++){const ce=p.trailPoints[Math.min(G,p.trailPoints.length-1)]??U;pe.setXYZ(G,ce.x,ce.y,ce.z)}pe.needsUpdate=!0,p.trail.geometry.setDrawRange(0,Math.max(p.trailPoints.length,1))}for(const[U,X]of g){const pe=C.get(U);let G=p.ghosts.get(U);if(!pe){G&&(G.marker.visible=!1,G.link.visible=!1);continue}if(!G){const ce=new vt(new $h(.016,0),new ua({color:16096779,transparent:!0,opacity:.95})),me=new Ph(new on().setFromPoints([new H,new H]),new Hw({color:16096779,dashSize:.012,gapSize:.008}));(ue=p.layerGroup)==null||ue.add(ce),(re=p.layerGroup)==null||re.add(me),G={marker:ce,link:me},p.ghosts.set(U,G)}if(G.marker.visible=!!A.visionGhost,G.link.visible=!!A.visionGhost,A.visionGhost){G.marker.position.copy(Kn(pe.position));const ce=G.link.geometry.getAttribute("position");ce.setXYZ(0,G.marker.position.x,G.marker.position.y,G.marker.position.z),ce.setXYZ(1,...Kn(X.position).toArray()),ce.needsUpdate=!0,G.link.computeLineDistances()}}},[s==null?void 0:s.robot,s==null?void 0:s.world,s==null?void 0:s.physics,d]),y.jsxs("div",{className:"scene-root",style:{height:t},children:[y.jsx("div",{className:"scene-canvas",ref:a}),l&&y.jsxs("div",{className:"mesh-loading",children:[y.jsx("span",{className:"spinner small"})," 正在加载 Panda 三维模型 ",l.loaded,"/",l.total]})]})}const C1="找到桌面上的红色方块，绕开障碍物，将其抓取并放置到右侧容器中。",P1=[{key:"tcpAxes",label:"TCP 坐标系",hint:"末端夹爪坐标系（青点为夹持中心，绿点表示已夹持）"},{key:"objectAxes",label:"物体坐标系",hint:"每个方块的刚体坐标系（来自 MuJoCo 物理真值）"},{key:"tcpTrail",label:"实际轨迹",hint:"最近执行过的 TCP 轨迹（实际走过的路径）"},{key:"visionGhost",label:"视觉估计",hint:"橙色标记为视觉估计位置，虚线连接物理真值（估计误差）"}];function N1({state:s,scene:e,runTask:t,runTaskAndWait:r,notify:a,busy:l,simAction:u}){var A,F;const d=((A=s==null?void 0:s.world)==null?void 0:A.objects)??[],[f,m]=Ce.useState("three"),[_,x]=Ce.useState(!1),[p,S]=Ce.useState({tcpAxes:!0,objectAxes:!0,tcpTrail:!0,visionGhost:!1}),[E,w]=Ce.useState(Date.now()),M=(s==null?void 0:s.simulation.state)!=="running";Ce.useEffect(()=>{s!=null&&s.simulation.estopped&&x(!1)},[s==null?void 0:s.simulation.estopped]),Ce.useEffect(()=>{if(f!=="mujoco")return;const L=window.setInterval(()=>w(Date.now()),350);return()=>window.clearInterval(L)},[f]),Ce.useEffect(()=>{if(!_||l||M)return;const L=window.setTimeout(async()=>{await u("reset",null);const I=await r({task_type:"pick_and_place",parameters:{object:"red_cube",destination:"right_bin"}});(!I||!I.success)&&(x(!1),a(`自动演示已停止：${(I==null?void 0:I.failure_reason)||"任务未成功"}`,"error"))},900);return()=>window.clearTimeout(L)},[_,l,M,r,u,a]);const g=async()=>{const L=await r({task_type:"detect",parameters:{object:"red_cube"}});if(L!=null&&L.success){const I=await r({task_type:"detect",parameters:{object:"blue_cube"}});I!=null&&I.success?a("视觉检测已更新世界模型","success"):I&&a(`检测 blue_cube 失败：${I.failure_reason||I.message}`,"error")}else L&&a(`检测 red_cube 失败：${L.failure_reason||L.message}`,"error")},C=((F=s==null?void 0:s.physics)==null?void 0:F.objects)??[];new Map(C.map(L=>[L.id,L]));const R=L=>S(I=>({...I,[L]:!I[L]}));return y.jsxs("div",{className:"scene-layout",children:[y.jsxs("div",{className:"scene-stage",children:[y.jsxs("div",{className:"scene-toolbar",children:[y.jsxs("div",{children:[y.jsx("span",{className:"overlay-title",children:f==="three"?"WORLD MODEL VIEW":"MUJOCO RENDER"}),y.jsx("span",{className:"overlay-sub",children:f==="three"?"Panda mesh · robot_base frame · units m · drag to orbit · scroll to zoom":"实时 MuJoCo 离屏渲染 · overview 相机 640×480 · 约 3 Hz 刷新"})]}),y.jsxs("div",{className:"scene-toolbar-right",children:[y.jsxs("div",{className:"seg",children:[y.jsx("button",{className:f==="three"?"active":"",onClick:()=>m("three"),children:"3D 场景"}),y.jsx("button",{className:f==="mujoco"?"active":"",onClick:()=>m("mujoco"),children:"MuJoCo 渲染"})]}),y.jsx("div",{className:"seg layer-seg",title:"可解释可视化图层",children:P1.map(L=>y.jsx("button",{className:p[L.key]?"active":"",onClick:()=>R(L.key),title:L.hint,children:L.label},L.key))}),y.jsx("span",{className:"badge info",children:(s==null?void 0:s.simulation.state)??"—"}),y.jsxs("span",{className:"badge muted",children:["t = ",(s==null?void 0:s.simulation.sim_time.toFixed(2))??"—"," s"]}),y.jsxs("button",{className:`btn ${_?"active":""}`,onClick:()=>x(L=>!L),title:"连续执行抓取演示：复位 → 抓取 → 放置 → 复位 …（离开 Scene 页自动停止）",children:["自动演示: ",_?"开":"关"]}),y.jsx("button",{className:"btn primary",disabled:l,onClick:()=>t({instruction:C1}),children:l?"执行中…":"运行抓取演示"}),y.jsx("button",{className:"btn",disabled:l||(s==null?void 0:s.simulation.estopped),onClick:()=>u("reset",(s==null?void 0:s.simulation.seed)??null),children:"复位"})]})]}),y.jsxs("div",{className:"scene-viewport",children:[y.jsx("div",{className:`scene-view-layer ${f==="three"?"":"hidden"}`,children:y.jsx(R1,{state:s,scene:e,layers:p})}),f==="mujoco"&&y.jsxs("div",{className:"mujoco-view",children:[y.jsx("img",{src:Yt.cameraUrl("overview","rgb",E),alt:"MuJoCo overview render",draggable:!1}),y.jsxs("div",{className:"mujoco-meta mono",children:["MuJoCo offscreen · overview · sim_t = ",(s==null?void 0:s.simulation.sim_time.toFixed(2))??"—"," s"]})]})]}),y.jsxs("div",{className:"scene-legend",children:[y.jsxs("span",{children:[y.jsx("i",{className:"dot robot"})," Panda mesh"]}),y.jsxs("span",{children:[y.jsx("i",{className:"dot red"})," Red cube"]}),y.jsxs("span",{children:[y.jsx("i",{className:"dot blue"})," Blue cube"]}),y.jsxs("span",{children:[y.jsx("i",{className:"dot green"})," Right bin"]}),y.jsxs("span",{children:[y.jsx("i",{className:"dot gray"})," Left bin / obstacle"]}),p.tcpAxes&&y.jsxs("span",{children:[y.jsx("i",{className:"dot tcp"})," TCP frame"]}),p.tcpTrail&&y.jsxs("span",{children:[y.jsx("i",{className:"dot trail"})," Executed TCP trail"]}),p.visionGhost&&y.jsxs("span",{children:[y.jsx("i",{className:"dot ghost"})," Vision estimate"]}),_&&y.jsx("span",{className:"badge info",children:"AUTO DEMO"})]})]}),y.jsxs("aside",{className:"scene-side",children:[y.jsxs(Nt,{title:"Scene Objects",subtitle:"Beliefs from vision pipeline (not ground truth)",children:[!l&&y.jsx("div",{className:"hint",style:{marginTop:0,marginBottom:10},children:"当前机器人处于空闲保持（home 位姿），不会自动运动。点击「运行抓取演示」或开启「自动演示」循环；也可切换到「MuJoCo 渲染」查看与仿真器一致的真实渲染画面。"}),d.length===0?y.jsx("div",{className:"empty",children:"世界模型为空。点击下方按钮执行视觉检测，或运行任意抓取任务后查看物体。"}):y.jsx("div",{className:"object-list",children:d.map(L=>y.jsxs("div",{className:`object-row status-${L.status}`,children:[y.jsxs("div",{className:"obj-head",children:[y.jsx("span",{className:`swatch ${L.color||""}`}),y.jsx("b",{children:L.id}),y.jsx("span",{className:"badge muted",children:L.status})]}),y.jsxs("div",{className:"mono tiny",children:["[",L.position.map(I=>I.toFixed(3)).join(", "),"] · conf ",L.confidence.toFixed(3)," · ",L.source]})]},L.id))}),y.jsx("div",{className:"btn-row",children:y.jsx("button",{className:"btn primary",onClick:g,disabled:l,children:"Detect all objects"})})]}),y.jsxs(Nt,{title:"物理真值 vs 视觉估计",subtitle:"3D 渲染使用物理真值；决策只使用视觉估计",children:[C.length===0?y.jsx("div",{className:"empty",children:"暂无物理快照。"}):y.jsx("div",{className:"object-list",children:C.map(L=>{const I=d.find(P=>P.id===L.id),k=I?Math.hypot(I.position[0]-L.position[0],I.position[1]-L.position[1],I.position[2]-L.position[2])*1e3:null;return y.jsxs("div",{className:"object-row",children:[y.jsxs("div",{className:"obj-head",children:[y.jsx("span",{className:`swatch ${L.color||""}`}),y.jsx("b",{children:L.id}),y.jsx("span",{className:"badge muted",children:"physics"}),I&&y.jsx("span",{className:"badge info",children:"vision"})]}),y.jsxs("div",{className:"mono tiny",children:["truth [",L.position.map(P=>P.toFixed(3)).join(", "),"]",I&&` · est [${I.position.map(P=>P.toFixed(3)).join(", ")}]`,k!==null&&` · Δ ${k.toFixed(1)} mm`]})]},L.id)})}),y.jsx("div",{className:"hint",children:"橙色标记（开启「视觉估计」图层）显示视觉估计位置，虚线连到物理真值，两者的差值即感知误差；机器人自身从不读取物理真值做决策。"})]}),y.jsxs(Nt,{title:"Bins",children:[y.jsx("div",{className:"table-wrap",children:y.jsxs("table",{className:"table compact",children:[y.jsx("thead",{children:y.jsxs("tr",{children:[y.jsx("th",{children:"Bin"}),y.jsx("th",{children:"Center (x, y, z)"}),y.jsx("th",{children:"Inner half"})]})}),y.jsx("tbody",{children:e&&Object.entries(e.bins).map(([L,I])=>y.jsxs("tr",{children:[y.jsx("td",{children:L}),y.jsxs("td",{className:"mono",children:["[",I.center.map(k=>k.toFixed(2)).join(", "),"]"]}),y.jsxs("td",{className:"mono",children:[I.inner_half.toFixed(3)," m"]})]},L))})]})}),y.jsxs("div",{className:"hint",children:["相机：",(e==null?void 0:e.cameras.join(" / "))??"—","；方块边长 ",(e==null?void 0:e.cube_size)??.04," m。"]})]})]})]})}const jd={pick_and_place:{object:"red_cube",destination:"right_bin"},pick:{object:"red_cube"},detect:{object:"red_cube"},move_pose:{x:"0.50",y:"0.10",z:"0.62"},move_joint:{q:"0, -0.9, 0, -1.9, 0, 1.0, -0.785"},home:{},stop:{}};function L1({state:s,system:e,notify:t,runTask:r,trackTask:a,currentTask:l,busy:u}){var C;const[d,f]=Ce.useState("pick_and_place"),[m,_]=Ce.useState(jd.pick_and_place),[x,p]=Ce.useState(!0),S=(C=e==null?void 0:e.task_definitions)==null?void 0:C[d];Ce.useEffect(()=>{_(jd[d]??{})},[d]);const E=R=>{f(R),_(jd[R]??{})},w=async()=>{const R={};for(const[A,F]of Object.entries(m))if(A==="x"||A==="y"||A==="z")R[A]=Number(F);else if(A==="q"){const L=F.split(",").map(I=>Number(I.trim()));if(L.length!==7||L.some(Number.isNaN)){t("move_joint 需要 7 个以逗号分隔的数值","error");return}R.q=L}else R[A]=F;await r({task_type:d,parameters:R,record:x})},M=async()=>{if(l)try{const R=await Yt.cancelTask(l.id);t(R.cancel_requested?`已请求取消 ${l.id}`:`任务状态为 ${R.status}，无法取消`)}catch(R){t(R instanceof Error?R.message:String(R),"error")}},g=(l==null?void 0:l.steps)??[];return y.jsxs("div",{className:"page-grid",children:[y.jsxs("div",{className:"two-col",children:[y.jsxs(Nt,{title:"Task Studio",subtitle:"Structured task definition → skill pipeline",children:[y.jsxs("div",{className:"form-grid",children:[y.jsxs("label",{children:["task type",y.jsx("select",{value:d,onChange:R=>E(R.target.value),children:((e==null?void 0:e.task_types)??["pick_and_place","pick","detect","home","move_pose","move_joint","stop"]).map(R=>y.jsx("option",{value:R,children:R},R))})]}),Object.entries(m).map(([R,A])=>y.jsxs("label",{children:[R,R==="object"||R==="destination"?y.jsx("select",{value:A,onChange:F=>_({...m,[R]:F.target.value}),children:(R==="object"?["red_cube","blue_cube"]:["right_bin","left_bin"]).map(F=>y.jsx("option",{value:F,children:F},F))}):y.jsx("input",{value:A,onChange:F=>_({...m,[R]:F.target.value})})]},R)),y.jsxs("label",{className:"check",children:[y.jsx("input",{type:"checkbox",checked:x,onChange:R=>p(R.target.checked)})," record run to disk"]})]}),y.jsxs("div",{className:"btn-row",children:[y.jsx("button",{className:"btn primary",onClick:w,disabled:u,children:u?"Robot busy…":"Submit task"}),y.jsx("button",{className:"btn danger",onClick:M,disabled:!l||!["queued","running"].includes(l.status),children:"Cancel active task"})]}),S&&y.jsxs("div",{className:"hint",children:[S.description,y.jsx("br",{}),y.jsx("span",{className:"mono",children:S.steps.join(" → ")})]})]}),y.jsx(Nt,{title:"Active Task",subtitle:l?`${l.id} · ${l.task_type}`:"no task selected",actions:l?y.jsx(Wt,{text:l.status}):void 0,children:l?y.jsxs(y.Fragment,{children:[y.jsxs("div",{className:"kv-row",children:[y.jsx(Wt,{text:l.status}),l.parse_source&&y.jsx(Wt,{text:`parsed: ${l.parse_source}`,tone:"muted"}),l.sim_duration!=null&&y.jsx(Wt,{text:`sim ${qt(l.sim_duration,2)} s`,tone:"muted"}),l.failure_reason&&y.jsx(Wt,{text:l.failure_reason,tone:"bad"})]}),l.instruction&&y.jsx("div",{className:"instruction box",children:l.instruction}),y.jsxs("div",{className:"mono tiny dim wrap",children:["params: ",JSON.stringify(l.parameters)]}),l.message&&y.jsx("div",{className:"hint",children:l.message}),y.jsxs("div",{className:"step-list",children:[g.length===0&&y.jsx("div",{className:"empty",children:"等待步骤执行…"}),g.map((R,A)=>y.jsxs("div",{className:`step-row ${R.success?"ok":"fail"}`,children:[y.jsx("span",{className:"step-idx",children:String(A+1).padStart(2,"0")}),y.jsx("span",{className:"step-skill",children:R.recovery?`${R.skill} (recovery)`:R.skill}),y.jsx("span",{className:"step-ok",children:R.success?"OK":"FAIL"}),y.jsxs("span",{className:"step-time mono",children:[qt(R.sim_duration,2),"s"]}),y.jsx("span",{className:"step-msg",children:R.message})]},A))]}),l.metrics&&Object.keys(l.metrics).length>0&&y.jsxs("div",{className:"mono tiny dim",children:["metrics: ",JSON.stringify(l.metrics)]})]}):y.jsx("div",{className:"empty",children:"提交任务后这里实时显示技能步骤。也可从 Recent Tasks 选择历史任务查看。"})})]}),y.jsx(Nt,{title:"Recent Tasks",subtitle:"Click a task to inspect its steps",children:((s==null?void 0:s.tasks)??[]).length===0?y.jsx("div",{className:"empty",children:"尚无任务。"}):y.jsx("div",{className:"table-wrap",children:y.jsxs("table",{className:"table",children:[y.jsx("thead",{children:y.jsxs("tr",{children:[y.jsx("th",{children:"Task"}),y.jsx("th",{children:"Type"}),y.jsx("th",{children:"Status"}),y.jsx("th",{children:"Sim"}),y.jsx("th",{children:"Reason"}),y.jsx("th",{})]})}),y.jsx("tbody",{children:((s==null?void 0:s.tasks)??[]).map(R=>y.jsxs("tr",{children:[y.jsx("td",{className:"mono tiny",children:R.id}),y.jsx("td",{children:R.task_type}),y.jsx("td",{children:y.jsx(Wt,{text:R.status})}),y.jsx("td",{className:"mono",children:R.sim_duration!=null?`${qt(R.sim_duration,2)} s`:"—"}),y.jsx("td",{className:"tiny",children:R.failure_reason||"—"}),y.jsx("td",{children:y.jsx("button",{className:"btn tiny-btn",onClick:()=>a(R.id),children:"Inspect"})})]},R.id))})]})})})]})}const Zg=[{id:"overview",label:"Overview",hint:"系统概览与实时事件"},{id:"scene",label:"Scene",hint:"三维工作区与世界模型"},{id:"robot",label:"Robot Inspector",hint:"关节、末端与安全状态"},{id:"perception",label:"Perception",hint:"RGB-D 相机与检测"},{id:"planning",label:"Motion Planning",hint:"IK + RRT-Connect 预览"},{id:"studio",label:"Task Studio",hint:"结构化任务与步骤"},{id:"agent",label:"Agent",hint:"自然语言指令"},{id:"runs",label:"Runs / Replay",hint:"记录、追踪与回放"}];function D1(){var G,ce,me;const[s,e]=Ce.useState("overview"),[t,r]=Ce.useState(null),[a,l]=Ce.useState(null),[u,d]=Ce.useState(null),[f,m]=Ce.useState([]),[_,x]=Ce.useState(!1),[p,S]=Ce.useState([]),[E,w]=Ce.useState(null),[M,g]=Ce.useState(null),[C,R]=Ce.useState(null),[A,F]=Ce.useState(!1),L=Ce.useRef(0),I=Ce.useRef(!1),k=Ce.useRef(null),P=Ce.useRef(null),T=!!E&&(E.status==="queued"||E.status==="running"),B=Ce.useRef(null),Y=Ce.useCallback((te,_e="info")=>{const ye=++L.current;S(De=>[...De.slice(-4),{id:ye,message:te,kind:_e}]),window.setTimeout(()=>S(De=>De.filter(yt=>yt.id!==ye)),4500)},[]),Q=Ce.useCallback(async()=>{try{const te=await Yt.getState();r(te)}catch{}},[]);Ce.useEffect(()=>(Yt.getSystem().then(l).catch(()=>{}),Yt.getScenes().then(_e=>d(_e[0]||null)).catch(()=>{}),Q(),R0({onState:_e=>r(_e),onEvent:_e=>m(ye=>[...ye.slice(-199),_e]),onConnection:x})),[Q]),Ce.useEffect(()=>{B.current&&(B.current.scrollTop=0)},[s]),Ce.useEffect(()=>{k.current=t},[t]),Ce.useEffect(()=>{P.current=E},[E]),Ce.useEffect(()=>{var _e;const te=(_e=t==null?void 0:t.active_task)==null?void 0:_e.id;te&&te!==M&&g(te)},[(G=t==null?void 0:t.active_task)==null?void 0:G.id,M]),Ce.useEffect(()=>{if(!M)return;let te=!1,_e;const ye=async()=>{try{const De=await Yt.getTask(M);if(te)return;P.current=De,w(De),De.status==="queued"||De.status==="running"?_e=window.setTimeout(ye,250):Q()}catch{te||(_e=window.setTimeout(ye,700))}};return ye(),()=>{te=!0,_e&&window.clearTimeout(_e)}},[M,Q]);const ie=Ce.useCallback(async te=>{var Rt,q,cn;const _e=(q=(Rt=k.current)==null?void 0:Rt.active_task)==null?void 0:q.id,ye=P.current,De=!!ye&&(ye.status==="queued"||ye.status==="running"),pt=!!_e&&!!ye&&ye.id===_e&&!De?null:_e;if(I.current||pt||De)return Y(_e||De&&ye!=null&&ye.id?`机器人正在执行任务 ${_e||(ye==null?void 0:ye.id)}，请等待完成或先取消`:"任务提交中，请稍候","info"),null;I.current=!0,F(!0);try{const Ke=await Yt.submitTask(te);return g(Ke.id),w(Qe=>{const Ze={...Qe&&Qe.id===Ke.id?Qe:{},...Ke,steps:[],metrics:{}};return P.current=Ze,Ze}),Y(`任务 ${Ke.id} 已提交 · ${Ke.task_type}${Ke.parse_source?` (${Ke.parse_source})`:""}`,"info"),Ke}catch(Ke){if(Ke instanceof Hd&&Ke.code==="robot_busy"){const Qe=(cn=k.current)==null?void 0:cn.active_task;Qe!=null&&Qe.id&&g(Qe.id),Y(`机器人正忙${Qe!=null&&Qe.id?`（当前任务 ${Qe.id}）`:""}，请等待完成或取消后再提交`,"info")}else{const Qe=Ke instanceof Hd?`${Ke.code}: ${Ke.message}`:Ke instanceof Error?Ke.message:String(Ke);Y(Qe,"error")}return null}finally{I.current=!1,F(!1)}},[Y]),he=Ce.useCallback(async te=>{const _e=await ie(te);if(!_e)return null;for(let ye=0;ye<1500;ye++){const De=await Yt.getTask(_e.id);if(w(De),P.current=De,De.status==="succeeded"||De.status==="failed"||De.status==="cancelled")return Q(),De;await new Promise(yt=>window.setTimeout(yt,120))}return null},[ie,Q]),le=Ce.useCallback(async()=>{try{const te=await Yt.stopRobot();r(te),Y("急停已触发并锁存；请先解除急停，再单独恢复运行","error")}catch(te){Y(te instanceof Error?te.message:String(te),"error")}},[Y]),fe=Ce.useCallback(async(te,_e)=>{R(te);try{let ye;te==="clear"?ye=await Yt.clearStop():te==="start"?ye=await Yt.simStart():te==="pause"?ye=await Yt.simPause():(ye=await Yt.simReset(_e===void 0?(t==null?void 0:t.simulation.seed)??null:_e),m([])),r(ye),te==="clear"&&Y("急停已解除，仿真保持暂停","info"),te==="reset"&&Y(`场景已重置（seed=${ye.simulation.seed??"fixed"}）`,"success"),te==="pause"&&Y("仿真已暂停，可点击 Resume 继续","info"),te==="start"&&Y("仿真运行中","success")}catch(ye){Y(ye instanceof Error?ye.message:String(ye),"error")}finally{R(null)}},[Y,t==null?void 0:t.simulation.seed]),V=!!(t!=null&&t.active_task)||T||A||C!==null,ue={state:t,events:f,system:a,scene:u,notify:Y,refresh:Q,runTask:ie,runTaskAndWait:he,busy:V,stopRobot:le,simAction:fe,trackTask:g,currentTask:E},re=t==null?void 0:t.simulation,U=!!(re!=null&&re.estopped),X=!!(re!=null&&re.paused),pe=(t==null?void 0:t.active_task)??null;return y.jsxs("div",{className:"app",children:[y.jsxs("aside",{className:"sidebar",children:[y.jsxs("div",{className:"brand",children:[y.jsx("div",{className:"brand-mark",children:"ERL"}),y.jsxs("div",{children:[y.jsx("div",{className:"brand-name",children:"Embodied Robotics Lab"}),y.jsx("div",{className:"brand-sub",children:"Workbench · V2.1"})]})]}),y.jsx("nav",{className:"nav",children:Zg.map(te=>y.jsxs("button",{className:`nav-item ${s===te.id?"active":""}`,onClick:()=>e(te.id),children:[y.jsx("span",{className:"nav-label",children:te.label}),y.jsx("span",{className:"nav-hint",children:te.hint})]},te.id))}),y.jsxs("div",{className:"sidebar-foot",children:[y.jsxs("div",{className:"mono tiny",children:["ERL ",(a==null?void 0:a.version)??"0.3.0"]}),y.jsxs("div",{className:"tiny dim",children:[((ce=a==null?void 0:a.robot)==null?void 0:ce.name)??"Franka Panda"," · 7-DoF · MuJoCo"]}),y.jsxs("div",{className:"tiny dim",children:["mode: ",(a==null?void 0:a.perception_mode)??"vision"," · record: ",a!=null&&a.record?"on":"off"]}),y.jsx("a",{className:"tiny link",href:"/docs",target:"_blank",rel:"noreferrer",children:"REST / OpenAPI docs"})]})]}),y.jsxs("header",{className:"topbar",children:[y.jsxs("div",{className:"crumbs",children:[y.jsx("span",{className:"crumb-dim",children:"Workspace"}),y.jsx("span",{className:"crumb-sep",children:"/"}),y.jsx("span",{children:"Tabletop"}),y.jsx("span",{className:"crumb-sep",children:"/"}),y.jsx("span",{className:"crumb-active",children:(me=Zg.find(te=>te.id===s))==null?void 0:me.label})]}),y.jsxs("div",{className:"status-cluster",children:[y.jsxs("span",{className:`pill ${U?"bad":X?"warn":pe||T?"info":"good"}`,children:[y.jsx("i",{className:"dot-live"})," ",U?"E-STOP":X?"PAUSED":pe||T?"TASK RUNNING":"SIM LIVE · IDLE"]}),y.jsxs("span",{className:"pill mono",children:["t = ",(re==null?void 0:re.sim_time.toFixed(2))??"—"," s"]}),pe&&y.jsxs("span",{className:"pill info mono",children:["TASK ",pe.id," · ",pe.status]}),y.jsx("span",{className:`pill ${_?"good":"bad"}`,children:_?"WS ONLINE":"WS OFFLINE"})]}),y.jsxs("div",{className:"controls",children:[U&&y.jsx("button",{className:"btn",disabled:V,onClick:()=>fe("clear"),children:"Clear Stop"}),y.jsx("button",{className:"btn primary",disabled:C!==null||U||!X,onClick:()=>fe("start"),children:"Resume"}),y.jsx("button",{className:"btn",disabled:C!==null||U||X,onClick:()=>fe("pause"),children:"Pause"}),y.jsx("button",{className:"btn",disabled:U||C!==null,onClick:()=>fe("reset",(re==null?void 0:re.seed)??null),children:"Reset"}),y.jsx("button",{className:"btn danger",onClick:le,children:"E-STOP"})]})]}),y.jsxs("main",{className:"main",ref:B,children:[t?y.jsxs(y.Fragment,{children:[s==="overview"&&y.jsx(N0,{...ue}),s==="scene"&&y.jsx(N1,{...ue}),s==="robot"&&y.jsx(O0,{...ue}),s==="perception"&&y.jsx(L0,{...ue}),s==="planning"&&y.jsx(I0,{...ue}),s==="studio"&&y.jsx(L1,{...ue}),s==="agent"&&y.jsx(P0,{...ue}),s==="runs"&&y.jsx(z0,{...ue}),s!=="scene"&&y.jsxs("footer",{className:"page-foot tiny dim",children:[y.jsx("span",{children:"Embodied Robotics Lab · vision-only perception · deterministic physics · REST + WebSocket API"}),y.jsx("span",{className:"mono",children:"workspace: apps/web-console"})]})]}):y.jsxs("div",{className:"loading-screen",children:[y.jsx("div",{className:"spinner"}),y.jsx("div",{children:"连接仿真服务中…"}),y.jsx("div",{className:"tiny dim",children:"如果长时间停留在此，请确认后端是否运行（make serve / erl serve）"})]}),y.jsx("div",{className:"toast-stack",children:p.map(te=>y.jsx("div",{className:`toast ${te.kind}`,children:te.message},te.id))})]})]})}b0.createRoot(document.getElementById("root")).render(y.jsx(y0.StrictMode,{children:y.jsx(D1,{})}));
