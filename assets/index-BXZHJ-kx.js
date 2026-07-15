(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const c of o)if(c.type==="childList")for(const u of c.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&a(u)}).observe(document,{childList:!0,subtree:!0});function n(o){const c={};return o.integrity&&(c.integrity=o.integrity),o.referrerPolicy&&(c.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?c.credentials="include":o.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function a(o){if(o.ep)return;o.ep=!0;const c=n(o);fetch(o.href,c)}})();var qh={exports:{}},jo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vv;function oM(){if(Vv)return jo;Vv=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function n(a,o,c){var u=null;if(c!==void 0&&(u=""+c),o.key!==void 0&&(u=""+o.key),"key"in o){c={};for(var d in o)d!=="key"&&(c[d]=o[d])}else c=o;return o=c.ref,{$$typeof:r,type:a,key:u,ref:o!==void 0?o:null,props:c}}return jo.Fragment=t,jo.jsx=n,jo.jsxs=n,jo}var kv;function lM(){return kv||(kv=1,qh.exports=oM()),qh.exports}var ds=lM(),Yh={exports:{}},$o={},Zh={exports:{}},Kh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xv;function cM(){return Xv||(Xv=1,(function(r){function t(B,F){var Q=B.length;B.push(F);t:for(;0<Q;){var nt=Q-1>>>1,St=B[nt];if(0<o(St,F))B[nt]=F,B[Q]=St,Q=nt;else break t}}function n(B){return B.length===0?null:B[0]}function a(B){if(B.length===0)return null;var F=B[0],Q=B.pop();if(Q!==F){B[0]=Q;t:for(var nt=0,St=B.length,z=St>>>1;nt<z;){var j=2*(nt+1)-1,yt=B[j],Ct=j+1,pt=B[Ct];if(0>o(yt,Q))Ct<St&&0>o(pt,yt)?(B[nt]=pt,B[Ct]=Q,nt=Ct):(B[nt]=yt,B[j]=Q,nt=j);else if(Ct<St&&0>o(pt,Q))B[nt]=pt,B[Ct]=Q,nt=Ct;else break t}}return F}function o(B,F){var Q=B.sortIndex-F.sortIndex;return Q!==0?Q:B.id-F.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;r.unstable_now=function(){return c.now()}}else{var u=Date,d=u.now();r.unstable_now=function(){return u.now()-d}}var m=[],p=[],v=1,_=null,g=3,x=!1,E=!1,R=!1,S=!1,y=typeof setTimeout=="function"?setTimeout:null,w=typeof clearTimeout=="function"?clearTimeout:null,D=typeof setImmediate<"u"?setImmediate:null;function A(B){for(var F=n(p);F!==null;){if(F.callback===null)a(p);else if(F.startTime<=B)a(p),F.sortIndex=F.expirationTime,t(m,F);else break;F=n(p)}}function N(B){if(R=!1,A(B),!E)if(n(m)!==null)E=!0,L||(L=!0,Z());else{var F=n(p);F!==null&&k(N,F.startTime-B)}}var L=!1,O=-1,b=5,P=-1;function G(){return S?!0:!(r.unstable_now()-P<b)}function H(){if(S=!1,L){var B=r.unstable_now();P=B;var F=!0;try{t:{E=!1,R&&(R=!1,w(O),O=-1),x=!0;var Q=g;try{e:{for(A(B),_=n(m);_!==null&&!(_.expirationTime>B&&G());){var nt=_.callback;if(typeof nt=="function"){_.callback=null,g=_.priorityLevel;var St=nt(_.expirationTime<=B);if(B=r.unstable_now(),typeof St=="function"){_.callback=St,A(B),F=!0;break e}_===n(m)&&a(m),A(B)}else a(m);_=n(m)}if(_!==null)F=!0;else{var z=n(p);z!==null&&k(N,z.startTime-B),F=!1}}break t}finally{_=null,g=Q,x=!1}F=void 0}}finally{F?Z():L=!1}}}var Z;if(typeof D=="function")Z=function(){D(H)};else if(typeof MessageChannel<"u"){var ut=new MessageChannel,et=ut.port2;ut.port1.onmessage=H,Z=function(){et.postMessage(null)}}else Z=function(){y(H,0)};function k(B,F){O=y(function(){B(r.unstable_now())},F)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(B){B.callback=null},r.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<B?Math.floor(1e3/B):5},r.unstable_getCurrentPriorityLevel=function(){return g},r.unstable_next=function(B){switch(g){case 1:case 2:case 3:var F=3;break;default:F=g}var Q=g;g=F;try{return B()}finally{g=Q}},r.unstable_requestPaint=function(){S=!0},r.unstable_runWithPriority=function(B,F){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var Q=g;g=B;try{return F()}finally{g=Q}},r.unstable_scheduleCallback=function(B,F,Q){var nt=r.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?nt+Q:nt):Q=nt,B){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=Q+St,B={id:v++,callback:F,priorityLevel:B,startTime:Q,expirationTime:St,sortIndex:-1},Q>nt?(B.sortIndex=Q,t(p,B),n(m)===null&&B===n(p)&&(R?(w(O),O=-1):R=!0,k(N,Q-nt))):(B.sortIndex=St,t(m,B),E||x||(E=!0,L||(L=!0,Z()))),B},r.unstable_shouldYield=G,r.unstable_wrapCallback=function(B){var F=g;return function(){var Q=g;g=F;try{return B.apply(this,arguments)}finally{g=Q}}}})(Kh)),Kh}var Wv;function uM(){return Wv||(Wv=1,Zh.exports=cM()),Zh.exports}var Jh={exports:{}},me={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qv;function fM(){if(qv)return me;qv=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),g=Symbol.iterator;function x(z){return z===null||typeof z!="object"?null:(z=g&&z[g]||z["@@iterator"],typeof z=="function"?z:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},R=Object.assign,S={};function y(z,j,yt){this.props=z,this.context=j,this.refs=S,this.updater=yt||E}y.prototype.isReactComponent={},y.prototype.setState=function(z,j){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,j,"setState")},y.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function w(){}w.prototype=y.prototype;function D(z,j,yt){this.props=z,this.context=j,this.refs=S,this.updater=yt||E}var A=D.prototype=new w;A.constructor=D,R(A,y.prototype),A.isPureReactComponent=!0;var N=Array.isArray;function L(){}var O={H:null,A:null,T:null,S:null},b=Object.prototype.hasOwnProperty;function P(z,j,yt){var Ct=yt.ref;return{$$typeof:r,type:z,key:j,ref:Ct!==void 0?Ct:null,props:yt}}function G(z,j){return P(z.type,j,z.props)}function H(z){return typeof z=="object"&&z!==null&&z.$$typeof===r}function Z(z){var j={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(yt){return j[yt]})}var ut=/\/+/g;function et(z,j){return typeof z=="object"&&z!==null&&z.key!=null?Z(""+z.key):j.toString(36)}function k(z){switch(z.status){case"fulfilled":return z.value;case"rejected":throw z.reason;default:switch(typeof z.status=="string"?z.then(L,L):(z.status="pending",z.then(function(j){z.status==="pending"&&(z.status="fulfilled",z.value=j)},function(j){z.status==="pending"&&(z.status="rejected",z.reason=j)})),z.status){case"fulfilled":return z.value;case"rejected":throw z.reason}}throw z}function B(z,j,yt,Ct,pt){var K=typeof z;(K==="undefined"||K==="boolean")&&(z=null);var mt=!1;if(z===null)mt=!0;else switch(K){case"bigint":case"string":case"number":mt=!0;break;case"object":switch(z.$$typeof){case r:case t:mt=!0;break;case v:return mt=z._init,B(mt(z._payload),j,yt,Ct,pt)}}if(mt)return pt=pt(z),mt=Ct===""?"."+et(z,0):Ct,N(pt)?(yt="",mt!=null&&(yt=mt.replace(ut,"$&/")+"/"),B(pt,j,yt,"",function($t){return $t})):pt!=null&&(H(pt)&&(pt=G(pt,yt+(pt.key==null||z&&z.key===pt.key?"":(""+pt.key).replace(ut,"$&/")+"/")+mt)),j.push(pt)),1;mt=0;var vt=Ct===""?".":Ct+":";if(N(z))for(var wt=0;wt<z.length;wt++)Ct=z[wt],K=vt+et(Ct,wt),mt+=B(Ct,j,yt,K,pt);else if(wt=x(z),typeof wt=="function")for(z=wt.call(z),wt=0;!(Ct=z.next()).done;)Ct=Ct.value,K=vt+et(Ct,wt++),mt+=B(Ct,j,yt,K,pt);else if(K==="object"){if(typeof z.then=="function")return B(k(z),j,yt,Ct,pt);throw j=String(z),Error("Objects are not valid as a React child (found: "+(j==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":j)+"). If you meant to render a collection of children, use an array instead.")}return mt}function F(z,j,yt){if(z==null)return z;var Ct=[],pt=0;return B(z,Ct,"","",function(K){return j.call(yt,K,pt++)}),Ct}function Q(z){if(z._status===-1){var j=z._result;j=j(),j.then(function(yt){(z._status===0||z._status===-1)&&(z._status=1,z._result=yt)},function(yt){(z._status===0||z._status===-1)&&(z._status=2,z._result=yt)}),z._status===-1&&(z._status=0,z._result=j)}if(z._status===1)return z._result.default;throw z._result}var nt=typeof reportError=="function"?reportError:function(z){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var j=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof z=="object"&&z!==null&&typeof z.message=="string"?String(z.message):String(z),error:z});if(!window.dispatchEvent(j))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",z);return}console.error(z)},St={map:F,forEach:function(z,j,yt){F(z,function(){j.apply(this,arguments)},yt)},count:function(z){var j=0;return F(z,function(){j++}),j},toArray:function(z){return F(z,function(j){return j})||[]},only:function(z){if(!H(z))throw Error("React.Children.only expected to receive a single React element child.");return z}};return me.Activity=_,me.Children=St,me.Component=y,me.Fragment=n,me.Profiler=o,me.PureComponent=D,me.StrictMode=a,me.Suspense=m,me.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=O,me.__COMPILER_RUNTIME={__proto__:null,c:function(z){return O.H.useMemoCache(z)}},me.cache=function(z){return function(){return z.apply(null,arguments)}},me.cacheSignal=function(){return null},me.cloneElement=function(z,j,yt){if(z==null)throw Error("The argument must be a React element, but you passed "+z+".");var Ct=R({},z.props),pt=z.key;if(j!=null)for(K in j.key!==void 0&&(pt=""+j.key),j)!b.call(j,K)||K==="key"||K==="__self"||K==="__source"||K==="ref"&&j.ref===void 0||(Ct[K]=j[K]);var K=arguments.length-2;if(K===1)Ct.children=yt;else if(1<K){for(var mt=Array(K),vt=0;vt<K;vt++)mt[vt]=arguments[vt+2];Ct.children=mt}return P(z.type,pt,Ct)},me.createContext=function(z){return z={$$typeof:u,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null},z.Provider=z,z.Consumer={$$typeof:c,_context:z},z},me.createElement=function(z,j,yt){var Ct,pt={},K=null;if(j!=null)for(Ct in j.key!==void 0&&(K=""+j.key),j)b.call(j,Ct)&&Ct!=="key"&&Ct!=="__self"&&Ct!=="__source"&&(pt[Ct]=j[Ct]);var mt=arguments.length-2;if(mt===1)pt.children=yt;else if(1<mt){for(var vt=Array(mt),wt=0;wt<mt;wt++)vt[wt]=arguments[wt+2];pt.children=vt}if(z&&z.defaultProps)for(Ct in mt=z.defaultProps,mt)pt[Ct]===void 0&&(pt[Ct]=mt[Ct]);return P(z,K,pt)},me.createRef=function(){return{current:null}},me.forwardRef=function(z){return{$$typeof:d,render:z}},me.isValidElement=H,me.lazy=function(z){return{$$typeof:v,_payload:{_status:-1,_result:z},_init:Q}},me.memo=function(z,j){return{$$typeof:p,type:z,compare:j===void 0?null:j}},me.startTransition=function(z){var j=O.T,yt={};O.T=yt;try{var Ct=z(),pt=O.S;pt!==null&&pt(yt,Ct),typeof Ct=="object"&&Ct!==null&&typeof Ct.then=="function"&&Ct.then(L,nt)}catch(K){nt(K)}finally{j!==null&&yt.types!==null&&(j.types=yt.types),O.T=j}},me.unstable_useCacheRefresh=function(){return O.H.useCacheRefresh()},me.use=function(z){return O.H.use(z)},me.useActionState=function(z,j,yt){return O.H.useActionState(z,j,yt)},me.useCallback=function(z,j){return O.H.useCallback(z,j)},me.useContext=function(z){return O.H.useContext(z)},me.useDebugValue=function(){},me.useDeferredValue=function(z,j){return O.H.useDeferredValue(z,j)},me.useEffect=function(z,j){return O.H.useEffect(z,j)},me.useEffectEvent=function(z){return O.H.useEffectEvent(z)},me.useId=function(){return O.H.useId()},me.useImperativeHandle=function(z,j,yt){return O.H.useImperativeHandle(z,j,yt)},me.useInsertionEffect=function(z,j){return O.H.useInsertionEffect(z,j)},me.useLayoutEffect=function(z,j){return O.H.useLayoutEffect(z,j)},me.useMemo=function(z,j){return O.H.useMemo(z,j)},me.useOptimistic=function(z,j){return O.H.useOptimistic(z,j)},me.useReducer=function(z,j,yt){return O.H.useReducer(z,j,yt)},me.useRef=function(z){return O.H.useRef(z)},me.useState=function(z){return O.H.useState(z)},me.useSyncExternalStore=function(z,j,yt){return O.H.useSyncExternalStore(z,j,yt)},me.useTransition=function(){return O.H.useTransition()},me.version="19.2.0",me}var Yv;function Np(){return Yv||(Yv=1,Jh.exports=fM()),Jh.exports}var Qh={exports:{}},Fn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zv;function hM(){if(Zv)return Fn;Zv=1;var r=Np();function t(m){var p="https://react.dev/errors/"+m;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)p+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+m+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function n(){}var a={d:{f:n,r:function(){throw Error(t(522))},D:n,C:n,L:n,m:n,X:n,S:n,M:n},p:0,findDOMNode:null},o=Symbol.for("react.portal");function c(m,p,v){var _=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:_==null?null:""+_,children:m,containerInfo:p,implementation:v}}var u=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(m,p){if(m==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Fn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,Fn.createPortal=function(m,p){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(t(299));return c(m,p,null,v)},Fn.flushSync=function(m){var p=u.T,v=a.p;try{if(u.T=null,a.p=2,m)return m()}finally{u.T=p,a.p=v,a.d.f()}},Fn.preconnect=function(m,p){typeof m=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,a.d.C(m,p))},Fn.prefetchDNS=function(m){typeof m=="string"&&a.d.D(m)},Fn.preinit=function(m,p){if(typeof m=="string"&&p&&typeof p.as=="string"){var v=p.as,_=d(v,p.crossOrigin),g=typeof p.integrity=="string"?p.integrity:void 0,x=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;v==="style"?a.d.S(m,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:_,integrity:g,fetchPriority:x}):v==="script"&&a.d.X(m,{crossOrigin:_,integrity:g,fetchPriority:x,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Fn.preinitModule=function(m,p){if(typeof m=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var v=d(p.as,p.crossOrigin);a.d.M(m,{crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&a.d.M(m)},Fn.preload=function(m,p){if(typeof m=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var v=p.as,_=d(v,p.crossOrigin);a.d.L(m,v,{crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Fn.preloadModule=function(m,p){if(typeof m=="string")if(p){var v=d(p.as,p.crossOrigin);a.d.m(m,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else a.d.m(m)},Fn.requestFormReset=function(m){a.d.r(m)},Fn.unstable_batchedUpdates=function(m,p){return m(p)},Fn.useFormState=function(m,p,v){return u.H.useFormState(m,p,v)},Fn.useFormStatus=function(){return u.H.useHostTransitionStatus()},Fn.version="19.2.0",Fn}var Kv;function dM(){if(Kv)return Qh.exports;Kv=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),Qh.exports=hM(),Qh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jv;function pM(){if(Jv)return $o;Jv=1;var r=uM(),t=Np(),n=dM();function a(e){var i="https://react.dev/errors/"+e;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var s=2;s<arguments.length;s++)i+="&args[]="+encodeURIComponent(arguments[s])}return"Minified React error #"+e+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var i=e,s=e;if(e.alternate)for(;i.return;)i=i.return;else{e=i;do i=e,(i.flags&4098)!==0&&(s=i.return),e=i.return;while(e)}return i.tag===3?s:null}function u(e){if(e.tag===13){var i=e.memoizedState;if(i===null&&(e=e.alternate,e!==null&&(i=e.memoizedState)),i!==null)return i.dehydrated}return null}function d(e){if(e.tag===31){var i=e.memoizedState;if(i===null&&(e=e.alternate,e!==null&&(i=e.memoizedState)),i!==null)return i.dehydrated}return null}function m(e){if(c(e)!==e)throw Error(a(188))}function p(e){var i=e.alternate;if(!i){if(i=c(e),i===null)throw Error(a(188));return i!==e?null:e}for(var s=e,l=i;;){var f=s.return;if(f===null)break;var h=f.alternate;if(h===null){if(l=f.return,l!==null){s=l;continue}break}if(f.child===h.child){for(h=f.child;h;){if(h===s)return m(f),e;if(h===l)return m(f),i;h=h.sibling}throw Error(a(188))}if(s.return!==l.return)s=f,l=h;else{for(var M=!1,U=f.child;U;){if(U===s){M=!0,s=f,l=h;break}if(U===l){M=!0,l=f,s=h;break}U=U.sibling}if(!M){for(U=h.child;U;){if(U===s){M=!0,s=h,l=f;break}if(U===l){M=!0,l=h,s=f;break}U=U.sibling}if(!M)throw Error(a(189))}}if(s.alternate!==l)throw Error(a(190))}if(s.tag!==3)throw Error(a(188));return s.stateNode.current===s?e:i}function v(e){var i=e.tag;if(i===5||i===26||i===27||i===6)return e;for(e=e.child;e!==null;){if(i=v(e),i!==null)return i;e=e.sibling}return null}var _=Object.assign,g=Symbol.for("react.element"),x=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),R=Symbol.for("react.fragment"),S=Symbol.for("react.strict_mode"),y=Symbol.for("react.profiler"),w=Symbol.for("react.consumer"),D=Symbol.for("react.context"),A=Symbol.for("react.forward_ref"),N=Symbol.for("react.suspense"),L=Symbol.for("react.suspense_list"),O=Symbol.for("react.memo"),b=Symbol.for("react.lazy"),P=Symbol.for("react.activity"),G=Symbol.for("react.memo_cache_sentinel"),H=Symbol.iterator;function Z(e){return e===null||typeof e!="object"?null:(e=H&&e[H]||e["@@iterator"],typeof e=="function"?e:null)}var ut=Symbol.for("react.client.reference");function et(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ut?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case R:return"Fragment";case y:return"Profiler";case S:return"StrictMode";case N:return"Suspense";case L:return"SuspenseList";case P:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case E:return"Portal";case D:return e.displayName||"Context";case w:return(e._context.displayName||"Context")+".Consumer";case A:var i=e.render;return e=e.displayName,e||(e=i.displayName||i.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case O:return i=e.displayName||null,i!==null?i:et(e.type)||"Memo";case b:i=e._payload,e=e._init;try{return et(e(i))}catch{}}return null}var k=Array.isArray,B=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,F=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q={pending:!1,data:null,method:null,action:null},nt=[],St=-1;function z(e){return{current:e}}function j(e){0>St||(e.current=nt[St],nt[St]=null,St--)}function yt(e,i){St++,nt[St]=e.current,e.current=i}var Ct=z(null),pt=z(null),K=z(null),mt=z(null);function vt(e,i){switch(yt(K,i),yt(pt,e),yt(Ct,null),i.nodeType){case 9:case 11:e=(e=i.documentElement)&&(e=e.namespaceURI)?fv(e):0;break;default:if(e=i.tagName,i=i.namespaceURI)i=fv(i),e=hv(i,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}j(Ct),yt(Ct,e)}function wt(){j(Ct),j(pt),j(K)}function $t(e){e.memoizedState!==null&&yt(mt,e);var i=Ct.current,s=hv(i,e.type);i!==s&&(yt(pt,e),yt(Ct,s))}function Qt(e){pt.current===e&&(j(Ct),j(pt)),mt.current===e&&(j(mt),Zo._currentValue=Q)}var ye,ce;function Et(e){if(ye===void 0)try{throw Error()}catch(s){var i=s.stack.trim().match(/\n( *(at )?)/);ye=i&&i[1]||"",ce=-1<s.stack.indexOf(`
    at`)?" (<anonymous>)":-1<s.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ye+e+ce}var Rt=!1;function At(e,i){if(!e||Rt)return"";Rt=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(i){var bt=function(){throw Error()};if(Object.defineProperty(bt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(bt,[])}catch(ft){var ct=ft}Reflect.construct(e,[],bt)}else{try{bt.call()}catch(ft){ct=ft}e.call(bt.prototype)}}else{try{throw Error()}catch(ft){ct=ft}(bt=e())&&typeof bt.catch=="function"&&bt.catch(function(){})}}catch(ft){if(ft&&ct&&typeof ft.stack=="string")return[ft.stack,ct.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var f=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");f&&f.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var h=l.DetermineComponentFrameRoot(),M=h[0],U=h[1];if(M&&U){var V=M.split(`
`),at=U.split(`
`);for(f=l=0;l<V.length&&!V[l].includes("DetermineComponentFrameRoot");)l++;for(;f<at.length&&!at[f].includes("DetermineComponentFrameRoot");)f++;if(l===V.length||f===at.length)for(l=V.length-1,f=at.length-1;1<=l&&0<=f&&V[l]!==at[f];)f--;for(;1<=l&&0<=f;l--,f--)if(V[l]!==at[f]){if(l!==1||f!==1)do if(l--,f--,0>f||V[l]!==at[f]){var _t=`
`+V[l].replace(" at new "," at ");return e.displayName&&_t.includes("<anonymous>")&&(_t=_t.replace("<anonymous>",e.displayName)),_t}while(1<=l&&0<=f);break}}}finally{Rt=!1,Error.prepareStackTrace=s}return(s=e?e.displayName||e.name:"")?Et(s):""}function Ht(e,i){switch(e.tag){case 26:case 27:case 5:return Et(e.type);case 16:return Et("Lazy");case 13:return e.child!==i&&i!==null?Et("Suspense Fallback"):Et("Suspense");case 19:return Et("SuspenseList");case 0:case 15:return At(e.type,!1);case 11:return At(e.type.render,!1);case 1:return At(e.type,!0);case 31:return Et("Activity");default:return""}}function Bt(e){try{var i="",s=null;do i+=Ht(e,s),s=e,e=e.return;while(e);return i}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var se=Object.prototype.hasOwnProperty,ee=r.unstable_scheduleCallback,ue=r.unstable_cancelCallback,pe=r.unstable_shouldYield,W=r.unstable_requestPaint,ve=r.unstable_now,be=r.unstable_getCurrentPriorityLevel,I=r.unstable_ImmediatePriority,T=r.unstable_UserBlockingPriority,tt=r.unstable_NormalPriority,ot=r.unstable_LowPriority,dt=r.unstable_IdlePriority,Dt=r.log,Ot=r.unstable_setDisableYieldValue,ht=null,gt=null;function Nt(e){if(typeof Dt=="function"&&Ot(e),gt&&typeof gt.setStrictMode=="function")try{gt.setStrictMode(ht,e)}catch{}}var Xt=Math.clz32?Math.clz32:ae,Ft=Math.log,zt=Math.LN2;function ae(e){return e>>>=0,e===0?32:31-(Ft(e)/zt|0)|0}var re=256,de=262144,Y=4194304;function Ut(e){var i=e&42;if(i!==0)return i;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function xt(e,i,s){var l=e.pendingLanes;if(l===0)return 0;var f=0,h=e.suspendedLanes,M=e.pingedLanes;e=e.warmLanes;var U=l&134217727;return U!==0?(l=U&~h,l!==0?f=Ut(l):(M&=U,M!==0?f=Ut(M):s||(s=U&~e,s!==0&&(f=Ut(s))))):(U=l&~h,U!==0?f=Ut(U):M!==0?f=Ut(M):s||(s=l&~e,s!==0&&(f=Ut(s)))),f===0?0:i!==0&&i!==f&&(i&h)===0&&(h=f&-f,s=i&-i,h>=s||h===32&&(s&4194048)!==0)?i:f}function Pt(e,i){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&i)===0}function kt(e,i){switch(e){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Tt(){var e=Y;return Y<<=1,(Y&62914560)===0&&(Y=4194304),e}function te(e){for(var i=[],s=0;31>s;s++)i.push(e);return i}function Yt(e,i){e.pendingLanes|=i,i!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function an(e,i,s,l,f,h){var M=e.pendingLanes;e.pendingLanes=s,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=s,e.entangledLanes&=s,e.errorRecoveryDisabledLanes&=s,e.shellSuspendCounter=0;var U=e.entanglements,V=e.expirationTimes,at=e.hiddenUpdates;for(s=M&~s;0<s;){var _t=31-Xt(s),bt=1<<_t;U[_t]=0,V[_t]=-1;var ct=at[_t];if(ct!==null)for(at[_t]=null,_t=0;_t<ct.length;_t++){var ft=ct[_t];ft!==null&&(ft.lane&=-536870913)}s&=~bt}l!==0&&He(e,l,0),h!==0&&f===0&&e.tag!==0&&(e.suspendedLanes|=h&~(M&~i))}function He(e,i,s){e.pendingLanes|=i,e.suspendedLanes&=~i;var l=31-Xt(i);e.entangledLanes|=i,e.entanglements[l]=e.entanglements[l]|1073741824|s&261930}function ni(e,i){var s=e.entangledLanes|=i;for(e=e.entanglements;s;){var l=31-Xt(s),f=1<<l;f&i|e[l]&i&&(e[l]|=i),s&=~f}}function ii(e,i){var s=i&-i;return s=(s&42)!==0?1:oo(s),(s&(e.suspendedLanes|i))!==0?0:s}function oo(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function lo(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function co(){var e=F.p;return e!==0?e:(e=window.event,e===void 0?32:Pv(e.type))}function nr(e,i){var s=F.p;try{return F.p=e,i()}finally{F.p=s}}var Vi=Math.random().toString(36).slice(2),gn="__reactFiber$"+Vi,Un="__reactProps$"+Vi,Zn="__reactContainer$"+Vi,_s="__reactEvents$"+Vi,Tl="__reactListeners$"+Vi,Al="__reactHandles$"+Vi,xs="__reactResources$"+Vi,Oa="__reactMarker$"+Vi;function Pa(e){delete e[gn],delete e[Un],delete e[_s],delete e[Tl],delete e[Al]}function ea(e){var i=e[gn];if(i)return i;for(var s=e.parentNode;s;){if(i=s[Zn]||s[gn]){if(s=i.alternate,i.child!==null||s!==null&&s.child!==null)for(e=xv(e);e!==null;){if(s=e[gn])return s;e=xv(e)}return i}e=s,s=e.parentNode}return null}function na(e){if(e=e[gn]||e[Zn]){var i=e.tag;if(i===5||i===6||i===13||i===31||i===26||i===27||i===3)return e}return null}function ys(e){var i=e.tag;if(i===5||i===26||i===27||i===6)return e.stateNode;throw Error(a(33))}function za(e){var i=e[xs];return i||(i=e[xs]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function vn(e){e[Oa]=!0}var Rl=new Set,C={};function J(e,i){lt(e,i),lt(e+"Capture",i)}function lt(e,i){for(C[e]=i,e=0;e<i.length;e++)Rl.add(i[e])}var st=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),rt={},Gt={};function qt(e){return se.call(Gt,e)?!0:se.call(rt,e)?!1:st.test(e)?Gt[e]=!0:(rt[e]=!0,!1)}function It(e,i,s){if(qt(i))if(s===null)e.removeAttribute(i);else{switch(typeof s){case"undefined":case"function":case"symbol":e.removeAttribute(i);return;case"boolean":var l=i.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(i);return}}e.setAttribute(i,""+s)}}function Kt(e,i,s){if(s===null)e.removeAttribute(i);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(i);return}e.setAttribute(i,""+s)}}function Zt(e,i,s,l){if(l===null)e.removeAttribute(s);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(s);return}e.setAttributeNS(i,s,""+l)}}function oe(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function _e(e){var i=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function ie(e,i,s){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,i);if(!e.hasOwnProperty(i)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var f=l.get,h=l.set;return Object.defineProperty(e,i,{configurable:!0,get:function(){return f.call(this)},set:function(M){s=""+M,h.call(this,M)}}),Object.defineProperty(e,i,{enumerable:l.enumerable}),{getValue:function(){return s},setValue:function(M){s=""+M},stopTracking:function(){e._valueTracker=null,delete e[i]}}}}function Pe(e){if(!e._valueTracker){var i=_e(e)?"checked":"value";e._valueTracker=ie(e,i,""+e[i])}}function sn(e){if(!e)return!1;var i=e._valueTracker;if(!i)return!0;var s=i.getValue(),l="";return e&&(l=_e(e)?e.checked?"true":"false":e.value),e=l,e!==s?(i.setValue(e),!0):!1}function je(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Ge=/[\n"\\]/g;function Ve(e){return e.replace(Ge,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function Wt(e,i,s,l,f,h,M,U){e.name="",M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"?e.type=M:e.removeAttribute("type"),i!=null?M==="number"?(i===0&&e.value===""||e.value!=i)&&(e.value=""+oe(i)):e.value!==""+oe(i)&&(e.value=""+oe(i)):M!=="submit"&&M!=="reset"||e.removeAttribute("value"),i!=null?Ae(e,M,oe(i)):s!=null?Ae(e,M,oe(s)):l!=null&&e.removeAttribute("value"),f==null&&h!=null&&(e.defaultChecked=!!h),f!=null&&(e.checked=f&&typeof f!="function"&&typeof f!="symbol"),U!=null&&typeof U!="function"&&typeof U!="symbol"&&typeof U!="boolean"?e.name=""+oe(U):e.removeAttribute("name")}function Bn(e,i,s,l,f,h,M,U){if(h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"&&(e.type=h),i!=null||s!=null){if(!(h!=="submit"&&h!=="reset"||i!=null)){Pe(e);return}s=s!=null?""+oe(s):"",i=i!=null?""+oe(i):s,U||i===e.value||(e.value=i),e.defaultValue=i}l=l??f,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=U?e.checked:!!l,e.defaultChecked=!!l,M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"&&(e.name=M),Pe(e)}function Ae(e,i,s){i==="number"&&je(e.ownerDocument)===e||e.defaultValue===""+s||(e.defaultValue=""+s)}function bn(e,i,s,l){if(e=e.options,i){i={};for(var f=0;f<s.length;f++)i["$"+s[f]]=!0;for(s=0;s<e.length;s++)f=i.hasOwnProperty("$"+e[s].value),e[s].selected!==f&&(e[s].selected=f),f&&l&&(e[s].defaultSelected=!0)}else{for(s=""+oe(s),i=null,f=0;f<e.length;f++){if(e[f].value===s){e[f].selected=!0,l&&(e[f].defaultSelected=!0);return}i!==null||e[f].disabled||(i=e[f])}i!==null&&(i.selected=!0)}}function ai(e,i,s){if(i!=null&&(i=""+oe(i),i!==e.value&&(e.value=i),s==null)){e.defaultValue!==i&&(e.defaultValue=i);return}e.defaultValue=s!=null?""+oe(s):""}function Ci(e,i,s,l){if(i==null){if(l!=null){if(s!=null)throw Error(a(92));if(k(l)){if(1<l.length)throw Error(a(93));l=l[0]}s=l}s==null&&(s=""),i=s}s=oe(i),e.defaultValue=s,l=e.textContent,l===s&&l!==""&&l!==null&&(e.value=l),Pe(e)}function si(e,i){if(i){var s=e.firstChild;if(s&&s===e.lastChild&&s.nodeType===3){s.nodeValue=i;return}}e.textContent=i}var ke=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function rn(e,i,s){var l=i.indexOf("--")===0;s==null||typeof s=="boolean"||s===""?l?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="":l?e.setProperty(i,s):typeof s!="number"||s===0||ke.has(i)?i==="float"?e.cssFloat=s:e[i]=(""+s).trim():e[i]=s+"px"}function Di(e,i,s){if(i!=null&&typeof i!="object")throw Error(a(62));if(e=e.style,s!=null){for(var l in s)!s.hasOwnProperty(l)||i!=null&&i.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="");for(var f in i)l=i[f],i.hasOwnProperty(f)&&s[f]!==l&&rn(e,f,l)}else for(var h in i)i.hasOwnProperty(h)&&rn(e,h,i[h])}function Fe(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ki=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ia=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ss(e){return Ia.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ia(){}var Vu=null;function ku(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ir=null,ar=null;function um(e){var i=na(e);if(i&&(e=i.stateNode)){var s=e[Un]||null;t:switch(e=i.stateNode,i.type){case"input":if(Wt(e,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name),i=s.name,s.type==="radio"&&i!=null){for(s=e;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll('input[name="'+Ve(""+i)+'"][type="radio"]'),i=0;i<s.length;i++){var l=s[i];if(l!==e&&l.form===e.form){var f=l[Un]||null;if(!f)throw Error(a(90));Wt(l,f.value,f.defaultValue,f.defaultValue,f.checked,f.defaultChecked,f.type,f.name)}}for(i=0;i<s.length;i++)l=s[i],l.form===e.form&&sn(l)}break t;case"textarea":ai(e,s.value,s.defaultValue);break t;case"select":i=s.value,i!=null&&bn(e,!!s.multiple,i,!1)}}}var Xu=!1;function fm(e,i,s){if(Xu)return e(i,s);Xu=!0;try{var l=e(i);return l}finally{if(Xu=!1,(ir!==null||ar!==null)&&(pc(),ir&&(i=ir,e=ar,ar=ir=null,um(i),e)))for(i=0;i<e.length;i++)um(e[i])}}function uo(e,i){var s=e.stateNode;if(s===null)return null;var l=s[Un]||null;if(l===null)return null;s=l[i];t:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break t;default:e=!1}if(e)return null;if(s&&typeof s!="function")throw Error(a(231,i,typeof s));return s}var aa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Wu=!1;if(aa)try{var fo={};Object.defineProperty(fo,"passive",{get:function(){Wu=!0}}),window.addEventListener("test",fo,fo),window.removeEventListener("test",fo,fo)}catch{Wu=!1}var Ba=null,qu=null,wl=null;function hm(){if(wl)return wl;var e,i=qu,s=i.length,l,f="value"in Ba?Ba.value:Ba.textContent,h=f.length;for(e=0;e<s&&i[e]===f[e];e++);var M=s-e;for(l=1;l<=M&&i[s-l]===f[h-l];l++);return wl=f.slice(e,1<l?1-l:void 0)}function Cl(e){var i=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&i===13&&(e=13)):e=i,e===10&&(e=13),32<=e||e===13?e:0}function Dl(){return!0}function dm(){return!1}function Kn(e){function i(s,l,f,h,M){this._reactName=s,this._targetInst=f,this.type=l,this.nativeEvent=h,this.target=M,this.currentTarget=null;for(var U in e)e.hasOwnProperty(U)&&(s=e[U],this[U]=s?s(h):h[U]);return this.isDefaultPrevented=(h.defaultPrevented!=null?h.defaultPrevented:h.returnValue===!1)?Dl:dm,this.isPropagationStopped=dm,this}return _(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=Dl)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=Dl)},persist:function(){},isPersistent:Dl}),i}var Ms={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ul=Kn(Ms),ho=_({},Ms,{view:0,detail:0}),sy=Kn(ho),Yu,Zu,po,Ll=_({},ho,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ju,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==po&&(po&&e.type==="mousemove"?(Yu=e.screenX-po.screenX,Zu=e.screenY-po.screenY):Zu=Yu=0,po=e),Yu)},movementY:function(e){return"movementY"in e?e.movementY:Zu}}),pm=Kn(Ll),ry=_({},Ll,{dataTransfer:0}),oy=Kn(ry),ly=_({},ho,{relatedTarget:0}),Ku=Kn(ly),cy=_({},Ms,{animationName:0,elapsedTime:0,pseudoElement:0}),uy=Kn(cy),fy=_({},Ms,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),hy=Kn(fy),dy=_({},Ms,{data:0}),mm=Kn(dy),py={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},my={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},gy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function vy(e){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(e):(e=gy[e])?!!i[e]:!1}function Ju(){return vy}var _y=_({},ho,{key:function(e){if(e.key){var i=py[e.key]||e.key;if(i!=="Unidentified")return i}return e.type==="keypress"?(e=Cl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?my[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ju,charCode:function(e){return e.type==="keypress"?Cl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Cl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),xy=Kn(_y),yy=_({},Ll,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gm=Kn(yy),Sy=_({},ho,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ju}),My=Kn(Sy),Ey=_({},Ms,{propertyName:0,elapsedTime:0,pseudoElement:0}),by=Kn(Ey),Ty=_({},Ll,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Ay=Kn(Ty),Ry=_({},Ms,{newState:0,oldState:0}),wy=Kn(Ry),Cy=[9,13,27,32],Qu=aa&&"CompositionEvent"in window,mo=null;aa&&"documentMode"in document&&(mo=document.documentMode);var Dy=aa&&"TextEvent"in window&&!mo,vm=aa&&(!Qu||mo&&8<mo&&11>=mo),_m=" ",xm=!1;function ym(e,i){switch(e){case"keyup":return Cy.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Sm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var sr=!1;function Uy(e,i){switch(e){case"compositionend":return Sm(i);case"keypress":return i.which!==32?null:(xm=!0,_m);case"textInput":return e=i.data,e===_m&&xm?null:e;default:return null}}function Ly(e,i){if(sr)return e==="compositionend"||!Qu&&ym(e,i)?(e=hm(),wl=qu=Ba=null,sr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return vm&&i.locale!=="ko"?null:i.data;default:return null}}var Ny={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Mm(e){var i=e&&e.nodeName&&e.nodeName.toLowerCase();return i==="input"?!!Ny[e.type]:i==="textarea"}function Em(e,i,s,l){ir?ar?ar.push(l):ar=[l]:ir=l,i=Sc(i,"onChange"),0<i.length&&(s=new Ul("onChange","change",null,s,l),e.push({event:s,listeners:i}))}var go=null,vo=null;function Oy(e){sv(e,0)}function Nl(e){var i=ys(e);if(sn(i))return e}function bm(e,i){if(e==="change")return i}var Tm=!1;if(aa){var ju;if(aa){var $u="oninput"in document;if(!$u){var Am=document.createElement("div");Am.setAttribute("oninput","return;"),$u=typeof Am.oninput=="function"}ju=$u}else ju=!1;Tm=ju&&(!document.documentMode||9<document.documentMode)}function Rm(){go&&(go.detachEvent("onpropertychange",wm),vo=go=null)}function wm(e){if(e.propertyName==="value"&&Nl(vo)){var i=[];Em(i,vo,e,ku(e)),fm(Oy,i)}}function Py(e,i,s){e==="focusin"?(Rm(),go=i,vo=s,go.attachEvent("onpropertychange",wm)):e==="focusout"&&Rm()}function zy(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Nl(vo)}function Iy(e,i){if(e==="click")return Nl(i)}function By(e,i){if(e==="input"||e==="change")return Nl(i)}function Fy(e,i){return e===i&&(e!==0||1/e===1/i)||e!==e&&i!==i}var ri=typeof Object.is=="function"?Object.is:Fy;function _o(e,i){if(ri(e,i))return!0;if(typeof e!="object"||e===null||typeof i!="object"||i===null)return!1;var s=Object.keys(e),l=Object.keys(i);if(s.length!==l.length)return!1;for(l=0;l<s.length;l++){var f=s[l];if(!se.call(i,f)||!ri(e[f],i[f]))return!1}return!0}function Cm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Dm(e,i){var s=Cm(e);e=0;for(var l;s;){if(s.nodeType===3){if(l=e+s.textContent.length,e<=i&&l>=i)return{node:s,offset:i-e};e=l}t:{for(;s;){if(s.nextSibling){s=s.nextSibling;break t}s=s.parentNode}s=void 0}s=Cm(s)}}function Um(e,i){return e&&i?e===i?!0:e&&e.nodeType===3?!1:i&&i.nodeType===3?Um(e,i.parentNode):"contains"in e?e.contains(i):e.compareDocumentPosition?!!(e.compareDocumentPosition(i)&16):!1:!1}function Lm(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var i=je(e.document);i instanceof e.HTMLIFrameElement;){try{var s=typeof i.contentWindow.location.href=="string"}catch{s=!1}if(s)e=i.contentWindow;else break;i=je(e.document)}return i}function tf(e){var i=e&&e.nodeName&&e.nodeName.toLowerCase();return i&&(i==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||i==="textarea"||e.contentEditable==="true")}var Hy=aa&&"documentMode"in document&&11>=document.documentMode,rr=null,ef=null,xo=null,nf=!1;function Nm(e,i,s){var l=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;nf||rr==null||rr!==je(l)||(l=rr,"selectionStart"in l&&tf(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),xo&&_o(xo,l)||(xo=l,l=Sc(ef,"onSelect"),0<l.length&&(i=new Ul("onSelect","select",null,i,s),e.push({event:i,listeners:l}),i.target=rr)))}function Es(e,i){var s={};return s[e.toLowerCase()]=i.toLowerCase(),s["Webkit"+e]="webkit"+i,s["Moz"+e]="moz"+i,s}var or={animationend:Es("Animation","AnimationEnd"),animationiteration:Es("Animation","AnimationIteration"),animationstart:Es("Animation","AnimationStart"),transitionrun:Es("Transition","TransitionRun"),transitionstart:Es("Transition","TransitionStart"),transitioncancel:Es("Transition","TransitionCancel"),transitionend:Es("Transition","TransitionEnd")},af={},Om={};aa&&(Om=document.createElement("div").style,"AnimationEvent"in window||(delete or.animationend.animation,delete or.animationiteration.animation,delete or.animationstart.animation),"TransitionEvent"in window||delete or.transitionend.transition);function bs(e){if(af[e])return af[e];if(!or[e])return e;var i=or[e],s;for(s in i)if(i.hasOwnProperty(s)&&s in Om)return af[e]=i[s];return e}var Pm=bs("animationend"),zm=bs("animationiteration"),Im=bs("animationstart"),Gy=bs("transitionrun"),Vy=bs("transitionstart"),ky=bs("transitioncancel"),Bm=bs("transitionend"),Fm=new Map,sf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");sf.push("scrollEnd");function Ui(e,i){Fm.set(e,i),J(i,[e])}var Ol=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},vi=[],lr=0,rf=0;function Pl(){for(var e=lr,i=rf=lr=0;i<e;){var s=vi[i];vi[i++]=null;var l=vi[i];vi[i++]=null;var f=vi[i];vi[i++]=null;var h=vi[i];if(vi[i++]=null,l!==null&&f!==null){var M=l.pending;M===null?f.next=f:(f.next=M.next,M.next=f),l.pending=f}h!==0&&Hm(s,f,h)}}function zl(e,i,s,l){vi[lr++]=e,vi[lr++]=i,vi[lr++]=s,vi[lr++]=l,rf|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function of(e,i,s,l){return zl(e,i,s,l),Il(e)}function Ts(e,i){return zl(e,null,null,i),Il(e)}function Hm(e,i,s){e.lanes|=s;var l=e.alternate;l!==null&&(l.lanes|=s);for(var f=!1,h=e.return;h!==null;)h.childLanes|=s,l=h.alternate,l!==null&&(l.childLanes|=s),h.tag===22&&(e=h.stateNode,e===null||e._visibility&1||(f=!0)),e=h,h=h.return;return e.tag===3?(h=e.stateNode,f&&i!==null&&(f=31-Xt(s),e=h.hiddenUpdates,l=e[f],l===null?e[f]=[i]:l.push(i),i.lane=s|536870912),h):null}function Il(e){if(50<Go)throw Go=0,gh=null,Error(a(185));for(var i=e.return;i!==null;)e=i,i=e.return;return e.tag===3?e.stateNode:null}var cr={};function Xy(e,i,s,l){this.tag=e,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function oi(e,i,s,l){return new Xy(e,i,s,l)}function lf(e){return e=e.prototype,!(!e||!e.isReactComponent)}function sa(e,i){var s=e.alternate;return s===null?(s=oi(e.tag,i,e.key,e.mode),s.elementType=e.elementType,s.type=e.type,s.stateNode=e.stateNode,s.alternate=e,e.alternate=s):(s.pendingProps=i,s.type=e.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=e.flags&65011712,s.childLanes=e.childLanes,s.lanes=e.lanes,s.child=e.child,s.memoizedProps=e.memoizedProps,s.memoizedState=e.memoizedState,s.updateQueue=e.updateQueue,i=e.dependencies,s.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},s.sibling=e.sibling,s.index=e.index,s.ref=e.ref,s.refCleanup=e.refCleanup,s}function Gm(e,i){e.flags&=65011714;var s=e.alternate;return s===null?(e.childLanes=0,e.lanes=i,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=s.childLanes,e.lanes=s.lanes,e.child=s.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=s.memoizedProps,e.memoizedState=s.memoizedState,e.updateQueue=s.updateQueue,e.type=s.type,i=s.dependencies,e.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),e}function Bl(e,i,s,l,f,h){var M=0;if(l=e,typeof e=="function")lf(e)&&(M=1);else if(typeof e=="string")M=KS(e,s,Ct.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case P:return e=oi(31,s,i,f),e.elementType=P,e.lanes=h,e;case R:return As(s.children,f,h,i);case S:M=8,f|=24;break;case y:return e=oi(12,s,i,f|2),e.elementType=y,e.lanes=h,e;case N:return e=oi(13,s,i,f),e.elementType=N,e.lanes=h,e;case L:return e=oi(19,s,i,f),e.elementType=L,e.lanes=h,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case D:M=10;break t;case w:M=9;break t;case A:M=11;break t;case O:M=14;break t;case b:M=16,l=null;break t}M=29,s=Error(a(130,e===null?"null":typeof e,"")),l=null}return i=oi(M,s,i,f),i.elementType=e,i.type=l,i.lanes=h,i}function As(e,i,s,l){return e=oi(7,e,l,i),e.lanes=s,e}function cf(e,i,s){return e=oi(6,e,null,i),e.lanes=s,e}function Vm(e){var i=oi(18,null,null,0);return i.stateNode=e,i}function uf(e,i,s){return i=oi(4,e.children!==null?e.children:[],e.key,i),i.lanes=s,i.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},i}var km=new WeakMap;function _i(e,i){if(typeof e=="object"&&e!==null){var s=km.get(e);return s!==void 0?s:(i={value:e,source:i,stack:Bt(i)},km.set(e,i),i)}return{value:e,source:i,stack:Bt(i)}}var ur=[],fr=0,Fl=null,yo=0,xi=[],yi=0,Fa=null,Xi=1,Wi="";function ra(e,i){ur[fr++]=yo,ur[fr++]=Fl,Fl=e,yo=i}function Xm(e,i,s){xi[yi++]=Xi,xi[yi++]=Wi,xi[yi++]=Fa,Fa=e;var l=Xi;e=Wi;var f=32-Xt(l)-1;l&=~(1<<f),s+=1;var h=32-Xt(i)+f;if(30<h){var M=f-f%5;h=(l&(1<<M)-1).toString(32),l>>=M,f-=M,Xi=1<<32-Xt(i)+f|s<<f|l,Wi=h+e}else Xi=1<<h|s<<f|l,Wi=e}function ff(e){e.return!==null&&(ra(e,1),Xm(e,1,0))}function hf(e){for(;e===Fl;)Fl=ur[--fr],ur[fr]=null,yo=ur[--fr],ur[fr]=null;for(;e===Fa;)Fa=xi[--yi],xi[yi]=null,Wi=xi[--yi],xi[yi]=null,Xi=xi[--yi],xi[yi]=null}function Wm(e,i){xi[yi++]=Xi,xi[yi++]=Wi,xi[yi++]=Fa,Xi=i.id,Wi=i.overflow,Fa=e}var Ln=null,en=null,Le=!1,Ha=null,Si=!1,df=Error(a(519));function Ga(e){var i=Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw So(_i(i,e)),df}function qm(e){var i=e.stateNode,s=e.type,l=e.memoizedProps;switch(i[gn]=e,i[Un]=l,s){case"dialog":we("cancel",i),we("close",i);break;case"iframe":case"object":case"embed":we("load",i);break;case"video":case"audio":for(s=0;s<ko.length;s++)we(ko[s],i);break;case"source":we("error",i);break;case"img":case"image":case"link":we("error",i),we("load",i);break;case"details":we("toggle",i);break;case"input":we("invalid",i),Bn(i,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":we("invalid",i);break;case"textarea":we("invalid",i),Ci(i,l.value,l.defaultValue,l.children)}s=l.children,typeof s!="string"&&typeof s!="number"&&typeof s!="bigint"||i.textContent===""+s||l.suppressHydrationWarning===!0||cv(i.textContent,s)?(l.popover!=null&&(we("beforetoggle",i),we("toggle",i)),l.onScroll!=null&&we("scroll",i),l.onScrollEnd!=null&&we("scrollend",i),l.onClick!=null&&(i.onclick=ia),i=!0):i=!1,i||Ga(e,!0)}function Ym(e){for(Ln=e.return;Ln;)switch(Ln.tag){case 5:case 31:case 13:Si=!1;return;case 27:case 3:Si=!0;return;default:Ln=Ln.return}}function hr(e){if(e!==Ln)return!1;if(!Le)return Ym(e),Le=!0,!1;var i=e.tag,s;if((s=i!==3&&i!==27)&&((s=i===5)&&(s=e.type,s=!(s!=="form"&&s!=="button")||Uh(e.type,e.memoizedProps)),s=!s),s&&en&&Ga(e),Ym(e),i===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));en=_v(e)}else if(i===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));en=_v(e)}else i===27?(i=en,es(e.type)?(e=zh,zh=null,en=e):en=i):en=Ln?Ei(e.stateNode.nextSibling):null;return!0}function Rs(){en=Ln=null,Le=!1}function pf(){var e=Ha;return e!==null&&($n===null?$n=e:$n.push.apply($n,e),Ha=null),e}function So(e){Ha===null?Ha=[e]:Ha.push(e)}var mf=z(null),ws=null,oa=null;function Va(e,i,s){yt(mf,i._currentValue),i._currentValue=s}function la(e){e._currentValue=mf.current,j(mf)}function gf(e,i,s){for(;e!==null;){var l=e.alternate;if((e.childLanes&i)!==i?(e.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),e===s)break;e=e.return}}function vf(e,i,s,l){var f=e.child;for(f!==null&&(f.return=e);f!==null;){var h=f.dependencies;if(h!==null){var M=f.child;h=h.firstContext;t:for(;h!==null;){var U=h;h=f;for(var V=0;V<i.length;V++)if(U.context===i[V]){h.lanes|=s,U=h.alternate,U!==null&&(U.lanes|=s),gf(h.return,s,e),l||(M=null);break t}h=U.next}}else if(f.tag===18){if(M=f.return,M===null)throw Error(a(341));M.lanes|=s,h=M.alternate,h!==null&&(h.lanes|=s),gf(M,s,e),M=null}else M=f.child;if(M!==null)M.return=f;else for(M=f;M!==null;){if(M===e){M=null;break}if(f=M.sibling,f!==null){f.return=M.return,M=f;break}M=M.return}f=M}}function dr(e,i,s,l){e=null;for(var f=i,h=!1;f!==null;){if(!h){if((f.flags&524288)!==0)h=!0;else if((f.flags&262144)!==0)break}if(f.tag===10){var M=f.alternate;if(M===null)throw Error(a(387));if(M=M.memoizedProps,M!==null){var U=f.type;ri(f.pendingProps.value,M.value)||(e!==null?e.push(U):e=[U])}}else if(f===mt.current){if(M=f.alternate,M===null)throw Error(a(387));M.memoizedState.memoizedState!==f.memoizedState.memoizedState&&(e!==null?e.push(Zo):e=[Zo])}f=f.return}e!==null&&vf(i,e,s,l),i.flags|=262144}function Hl(e){for(e=e.firstContext;e!==null;){if(!ri(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Cs(e){ws=e,oa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Nn(e){return Zm(ws,e)}function Gl(e,i){return ws===null&&Cs(e),Zm(e,i)}function Zm(e,i){var s=i._currentValue;if(i={context:i,memoizedValue:s,next:null},oa===null){if(e===null)throw Error(a(308));oa=i,e.dependencies={lanes:0,firstContext:i},e.flags|=524288}else oa=oa.next=i;return s}var Wy=typeof AbortController<"u"?AbortController:function(){var e=[],i=this.signal={aborted:!1,addEventListener:function(s,l){e.push(l)}};this.abort=function(){i.aborted=!0,e.forEach(function(s){return s()})}},qy=r.unstable_scheduleCallback,Yy=r.unstable_NormalPriority,_n={$$typeof:D,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function _f(){return{controller:new Wy,data:new Map,refCount:0}}function Mo(e){e.refCount--,e.refCount===0&&qy(Yy,function(){e.controller.abort()})}var Eo=null,xf=0,pr=0,mr=null;function Zy(e,i){if(Eo===null){var s=Eo=[];xf=0,pr=Mh(),mr={status:"pending",value:void 0,then:function(l){s.push(l)}}}return xf++,i.then(Km,Km),i}function Km(){if(--xf===0&&Eo!==null){mr!==null&&(mr.status="fulfilled");var e=Eo;Eo=null,pr=0,mr=null;for(var i=0;i<e.length;i++)(0,e[i])()}}function Ky(e,i){var s=[],l={status:"pending",value:null,reason:null,then:function(f){s.push(f)}};return e.then(function(){l.status="fulfilled",l.value=i;for(var f=0;f<s.length;f++)(0,s[f])(i)},function(f){for(l.status="rejected",l.reason=f,f=0;f<s.length;f++)(0,s[f])(void 0)}),l}var Jm=B.S;B.S=function(e,i){Ng=ve(),typeof i=="object"&&i!==null&&typeof i.then=="function"&&Zy(e,i),Jm!==null&&Jm(e,i)};var Ds=z(null);function yf(){var e=Ds.current;return e!==null?e:$e.pooledCache}function Vl(e,i){i===null?yt(Ds,Ds.current):yt(Ds,i.pool)}function Qm(){var e=yf();return e===null?null:{parent:_n._currentValue,pool:e}}var gr=Error(a(460)),Sf=Error(a(474)),kl=Error(a(542)),Xl={then:function(){}};function jm(e){return e=e.status,e==="fulfilled"||e==="rejected"}function $m(e,i,s){switch(s=e[s],s===void 0?e.push(i):s!==i&&(i.then(ia,ia),i=s),i.status){case"fulfilled":return i.value;case"rejected":throw e=i.reason,e0(e),e;default:if(typeof i.status=="string")i.then(ia,ia);else{if(e=$e,e!==null&&100<e.shellSuspendCounter)throw Error(a(482));e=i,e.status="pending",e.then(function(l){if(i.status==="pending"){var f=i;f.status="fulfilled",f.value=l}},function(l){if(i.status==="pending"){var f=i;f.status="rejected",f.reason=l}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw e=i.reason,e0(e),e}throw Ls=i,gr}}function Us(e){try{var i=e._init;return i(e._payload)}catch(s){throw s!==null&&typeof s=="object"&&typeof s.then=="function"?(Ls=s,gr):s}}var Ls=null;function t0(){if(Ls===null)throw Error(a(459));var e=Ls;return Ls=null,e}function e0(e){if(e===gr||e===kl)throw Error(a(483))}var vr=null,bo=0;function Wl(e){var i=bo;return bo+=1,vr===null&&(vr=[]),$m(vr,e,i)}function To(e,i){i=i.props.ref,e.ref=i!==void 0?i:null}function ql(e,i){throw i.$$typeof===g?Error(a(525)):(e=Object.prototype.toString.call(i),Error(a(31,e==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":e)))}function n0(e){function i($,q){if(e){var it=$.deletions;it===null?($.deletions=[q],$.flags|=16):it.push(q)}}function s($,q){if(!e)return null;for(;q!==null;)i($,q),q=q.sibling;return null}function l($){for(var q=new Map;$!==null;)$.key!==null?q.set($.key,$):q.set($.index,$),$=$.sibling;return q}function f($,q){return $=sa($,q),$.index=0,$.sibling=null,$}function h($,q,it){return $.index=it,e?(it=$.alternate,it!==null?(it=it.index,it<q?($.flags|=67108866,q):it):($.flags|=67108866,q)):($.flags|=1048576,q)}function M($){return e&&$.alternate===null&&($.flags|=67108866),$}function U($,q,it,Mt){return q===null||q.tag!==6?(q=cf(it,$.mode,Mt),q.return=$,q):(q=f(q,it),q.return=$,q)}function V($,q,it,Mt){var le=it.type;return le===R?_t($,q,it.props.children,Mt,it.key):q!==null&&(q.elementType===le||typeof le=="object"&&le!==null&&le.$$typeof===b&&Us(le)===q.type)?(q=f(q,it.props),To(q,it),q.return=$,q):(q=Bl(it.type,it.key,it.props,null,$.mode,Mt),To(q,it),q.return=$,q)}function at($,q,it,Mt){return q===null||q.tag!==4||q.stateNode.containerInfo!==it.containerInfo||q.stateNode.implementation!==it.implementation?(q=uf(it,$.mode,Mt),q.return=$,q):(q=f(q,it.children||[]),q.return=$,q)}function _t($,q,it,Mt,le){return q===null||q.tag!==7?(q=As(it,$.mode,Mt,le),q.return=$,q):(q=f(q,it),q.return=$,q)}function bt($,q,it){if(typeof q=="string"&&q!==""||typeof q=="number"||typeof q=="bigint")return q=cf(""+q,$.mode,it),q.return=$,q;if(typeof q=="object"&&q!==null){switch(q.$$typeof){case x:return it=Bl(q.type,q.key,q.props,null,$.mode,it),To(it,q),it.return=$,it;case E:return q=uf(q,$.mode,it),q.return=$,q;case b:return q=Us(q),bt($,q,it)}if(k(q)||Z(q))return q=As(q,$.mode,it,null),q.return=$,q;if(typeof q.then=="function")return bt($,Wl(q),it);if(q.$$typeof===D)return bt($,Gl($,q),it);ql($,q)}return null}function ct($,q,it,Mt){var le=q!==null?q.key:null;if(typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint")return le!==null?null:U($,q,""+it,Mt);if(typeof it=="object"&&it!==null){switch(it.$$typeof){case x:return it.key===le?V($,q,it,Mt):null;case E:return it.key===le?at($,q,it,Mt):null;case b:return it=Us(it),ct($,q,it,Mt)}if(k(it)||Z(it))return le!==null?null:_t($,q,it,Mt,null);if(typeof it.then=="function")return ct($,q,Wl(it),Mt);if(it.$$typeof===D)return ct($,q,Gl($,it),Mt);ql($,it)}return null}function ft($,q,it,Mt,le){if(typeof Mt=="string"&&Mt!==""||typeof Mt=="number"||typeof Mt=="bigint")return $=$.get(it)||null,U(q,$,""+Mt,le);if(typeof Mt=="object"&&Mt!==null){switch(Mt.$$typeof){case x:return $=$.get(Mt.key===null?it:Mt.key)||null,V(q,$,Mt,le);case E:return $=$.get(Mt.key===null?it:Mt.key)||null,at(q,$,Mt,le);case b:return Mt=Us(Mt),ft($,q,it,Mt,le)}if(k(Mt)||Z(Mt))return $=$.get(it)||null,_t(q,$,Mt,le,null);if(typeof Mt.then=="function")return ft($,q,it,Wl(Mt),le);if(Mt.$$typeof===D)return ft($,q,it,Gl(q,Mt),le);ql(q,Mt)}return null}function Jt($,q,it,Mt){for(var le=null,ze=null,ne=q,Se=q=0,De=null;ne!==null&&Se<it.length;Se++){ne.index>Se?(De=ne,ne=null):De=ne.sibling;var Ie=ct($,ne,it[Se],Mt);if(Ie===null){ne===null&&(ne=De);break}e&&ne&&Ie.alternate===null&&i($,ne),q=h(Ie,q,Se),ze===null?le=Ie:ze.sibling=Ie,ze=Ie,ne=De}if(Se===it.length)return s($,ne),Le&&ra($,Se),le;if(ne===null){for(;Se<it.length;Se++)ne=bt($,it[Se],Mt),ne!==null&&(q=h(ne,q,Se),ze===null?le=ne:ze.sibling=ne,ze=ne);return Le&&ra($,Se),le}for(ne=l(ne);Se<it.length;Se++)De=ft(ne,$,Se,it[Se],Mt),De!==null&&(e&&De.alternate!==null&&ne.delete(De.key===null?Se:De.key),q=h(De,q,Se),ze===null?le=De:ze.sibling=De,ze=De);return e&&ne.forEach(function(rs){return i($,rs)}),Le&&ra($,Se),le}function fe($,q,it,Mt){if(it==null)throw Error(a(151));for(var le=null,ze=null,ne=q,Se=q=0,De=null,Ie=it.next();ne!==null&&!Ie.done;Se++,Ie=it.next()){ne.index>Se?(De=ne,ne=null):De=ne.sibling;var rs=ct($,ne,Ie.value,Mt);if(rs===null){ne===null&&(ne=De);break}e&&ne&&rs.alternate===null&&i($,ne),q=h(rs,q,Se),ze===null?le=rs:ze.sibling=rs,ze=rs,ne=De}if(Ie.done)return s($,ne),Le&&ra($,Se),le;if(ne===null){for(;!Ie.done;Se++,Ie=it.next())Ie=bt($,Ie.value,Mt),Ie!==null&&(q=h(Ie,q,Se),ze===null?le=Ie:ze.sibling=Ie,ze=Ie);return Le&&ra($,Se),le}for(ne=l(ne);!Ie.done;Se++,Ie=it.next())Ie=ft(ne,$,Se,Ie.value,Mt),Ie!==null&&(e&&Ie.alternate!==null&&ne.delete(Ie.key===null?Se:Ie.key),q=h(Ie,q,Se),ze===null?le=Ie:ze.sibling=Ie,ze=Ie);return e&&ne.forEach(function(rM){return i($,rM)}),Le&&ra($,Se),le}function Ke($,q,it,Mt){if(typeof it=="object"&&it!==null&&it.type===R&&it.key===null&&(it=it.props.children),typeof it=="object"&&it!==null){switch(it.$$typeof){case x:t:{for(var le=it.key;q!==null;){if(q.key===le){if(le=it.type,le===R){if(q.tag===7){s($,q.sibling),Mt=f(q,it.props.children),Mt.return=$,$=Mt;break t}}else if(q.elementType===le||typeof le=="object"&&le!==null&&le.$$typeof===b&&Us(le)===q.type){s($,q.sibling),Mt=f(q,it.props),To(Mt,it),Mt.return=$,$=Mt;break t}s($,q);break}else i($,q);q=q.sibling}it.type===R?(Mt=As(it.props.children,$.mode,Mt,it.key),Mt.return=$,$=Mt):(Mt=Bl(it.type,it.key,it.props,null,$.mode,Mt),To(Mt,it),Mt.return=$,$=Mt)}return M($);case E:t:{for(le=it.key;q!==null;){if(q.key===le)if(q.tag===4&&q.stateNode.containerInfo===it.containerInfo&&q.stateNode.implementation===it.implementation){s($,q.sibling),Mt=f(q,it.children||[]),Mt.return=$,$=Mt;break t}else{s($,q);break}else i($,q);q=q.sibling}Mt=uf(it,$.mode,Mt),Mt.return=$,$=Mt}return M($);case b:return it=Us(it),Ke($,q,it,Mt)}if(k(it))return Jt($,q,it,Mt);if(Z(it)){if(le=Z(it),typeof le!="function")throw Error(a(150));return it=le.call(it),fe($,q,it,Mt)}if(typeof it.then=="function")return Ke($,q,Wl(it),Mt);if(it.$$typeof===D)return Ke($,q,Gl($,it),Mt);ql($,it)}return typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint"?(it=""+it,q!==null&&q.tag===6?(s($,q.sibling),Mt=f(q,it),Mt.return=$,$=Mt):(s($,q),Mt=cf(it,$.mode,Mt),Mt.return=$,$=Mt),M($)):s($,q)}return function($,q,it,Mt){try{bo=0;var le=Ke($,q,it,Mt);return vr=null,le}catch(ne){if(ne===gr||ne===kl)throw ne;var ze=oi(29,ne,null,$.mode);return ze.lanes=Mt,ze.return=$,ze}finally{}}}var Ns=n0(!0),i0=n0(!1),ka=!1;function Mf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ef(e,i){e=e.updateQueue,i.updateQueue===e&&(i.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Xa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Wa(e,i,s){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(Be&2)!==0){var f=l.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),l.pending=i,i=Il(e),Hm(e,null,s),i}return zl(e,l,i,s),Il(e)}function Ao(e,i,s){if(i=i.updateQueue,i!==null&&(i=i.shared,(s&4194048)!==0)){var l=i.lanes;l&=e.pendingLanes,s|=l,i.lanes=s,ni(e,s)}}function bf(e,i){var s=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,s===l)){var f=null,h=null;if(s=s.firstBaseUpdate,s!==null){do{var M={lane:s.lane,tag:s.tag,payload:s.payload,callback:null,next:null};h===null?f=h=M:h=h.next=M,s=s.next}while(s!==null);h===null?f=h=i:h=h.next=i}else f=h=i;s={baseState:l.baseState,firstBaseUpdate:f,lastBaseUpdate:h,shared:l.shared,callbacks:l.callbacks},e.updateQueue=s;return}e=s.lastBaseUpdate,e===null?s.firstBaseUpdate=i:e.next=i,s.lastBaseUpdate=i}var Tf=!1;function Ro(){if(Tf){var e=mr;if(e!==null)throw e}}function wo(e,i,s,l){Tf=!1;var f=e.updateQueue;ka=!1;var h=f.firstBaseUpdate,M=f.lastBaseUpdate,U=f.shared.pending;if(U!==null){f.shared.pending=null;var V=U,at=V.next;V.next=null,M===null?h=at:M.next=at,M=V;var _t=e.alternate;_t!==null&&(_t=_t.updateQueue,U=_t.lastBaseUpdate,U!==M&&(U===null?_t.firstBaseUpdate=at:U.next=at,_t.lastBaseUpdate=V))}if(h!==null){var bt=f.baseState;M=0,_t=at=V=null,U=h;do{var ct=U.lane&-536870913,ft=ct!==U.lane;if(ft?(Ce&ct)===ct:(l&ct)===ct){ct!==0&&ct===pr&&(Tf=!0),_t!==null&&(_t=_t.next={lane:0,tag:U.tag,payload:U.payload,callback:null,next:null});t:{var Jt=e,fe=U;ct=i;var Ke=s;switch(fe.tag){case 1:if(Jt=fe.payload,typeof Jt=="function"){bt=Jt.call(Ke,bt,ct);break t}bt=Jt;break t;case 3:Jt.flags=Jt.flags&-65537|128;case 0:if(Jt=fe.payload,ct=typeof Jt=="function"?Jt.call(Ke,bt,ct):Jt,ct==null)break t;bt=_({},bt,ct);break t;case 2:ka=!0}}ct=U.callback,ct!==null&&(e.flags|=64,ft&&(e.flags|=8192),ft=f.callbacks,ft===null?f.callbacks=[ct]:ft.push(ct))}else ft={lane:ct,tag:U.tag,payload:U.payload,callback:U.callback,next:null},_t===null?(at=_t=ft,V=bt):_t=_t.next=ft,M|=ct;if(U=U.next,U===null){if(U=f.shared.pending,U===null)break;ft=U,U=ft.next,ft.next=null,f.lastBaseUpdate=ft,f.shared.pending=null}}while(!0);_t===null&&(V=bt),f.baseState=V,f.firstBaseUpdate=at,f.lastBaseUpdate=_t,h===null&&(f.shared.lanes=0),Ja|=M,e.lanes=M,e.memoizedState=bt}}function a0(e,i){if(typeof e!="function")throw Error(a(191,e));e.call(i)}function s0(e,i){var s=e.callbacks;if(s!==null)for(e.callbacks=null,e=0;e<s.length;e++)a0(s[e],i)}var _r=z(null),Yl=z(0);function r0(e,i){e=va,yt(Yl,e),yt(_r,i),va=e|i.baseLanes}function Af(){yt(Yl,va),yt(_r,_r.current)}function Rf(){va=Yl.current,j(_r),j(Yl)}var li=z(null),Mi=null;function qa(e){var i=e.alternate;yt(hn,hn.current&1),yt(li,e),Mi===null&&(i===null||_r.current!==null||i.memoizedState!==null)&&(Mi=e)}function wf(e){yt(hn,hn.current),yt(li,e),Mi===null&&(Mi=e)}function o0(e){e.tag===22?(yt(hn,hn.current),yt(li,e),Mi===null&&(Mi=e)):Ya()}function Ya(){yt(hn,hn.current),yt(li,li.current)}function ci(e){j(li),Mi===e&&(Mi=null),j(hn)}var hn=z(0);function Zl(e){for(var i=e;i!==null;){if(i.tag===13){var s=i.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||Oh(s)||Ph(s)))return i}else if(i.tag===19&&(i.memoizedProps.revealOrder==="forwards"||i.memoizedProps.revealOrder==="backwards"||i.memoizedProps.revealOrder==="unstable_legacy-backwards"||i.memoizedProps.revealOrder==="together")){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break;for(;i.sibling===null;){if(i.return===null||i.return===e)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var ca=0,xe=null,Ye=null,xn=null,Kl=!1,xr=!1,Os=!1,Jl=0,Co=0,yr=null,Jy=0;function un(){throw Error(a(321))}function Cf(e,i){if(i===null)return!1;for(var s=0;s<i.length&&s<e.length;s++)if(!ri(e[s],i[s]))return!1;return!0}function Df(e,i,s,l,f,h){return ca=h,xe=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,B.H=e===null||e.memoizedState===null?X0:Wf,Os=!1,h=s(l,f),Os=!1,xr&&(h=c0(i,s,l,f)),l0(e),h}function l0(e){B.H=Lo;var i=Ye!==null&&Ye.next!==null;if(ca=0,xn=Ye=xe=null,Kl=!1,Co=0,yr=null,i)throw Error(a(300));e===null||yn||(e=e.dependencies,e!==null&&Hl(e)&&(yn=!0))}function c0(e,i,s,l){xe=e;var f=0;do{if(xr&&(yr=null),Co=0,xr=!1,25<=f)throw Error(a(301));if(f+=1,xn=Ye=null,e.updateQueue!=null){var h=e.updateQueue;h.lastEffect=null,h.events=null,h.stores=null,h.memoCache!=null&&(h.memoCache.index=0)}B.H=W0,h=i(s,l)}while(xr);return h}function Qy(){var e=B.H,i=e.useState()[0];return i=typeof i.then=="function"?Do(i):i,e=e.useState()[0],(Ye!==null?Ye.memoizedState:null)!==e&&(xe.flags|=1024),i}function Uf(){var e=Jl!==0;return Jl=0,e}function Lf(e,i,s){i.updateQueue=e.updateQueue,i.flags&=-2053,e.lanes&=~s}function Nf(e){if(Kl){for(e=e.memoizedState;e!==null;){var i=e.queue;i!==null&&(i.pending=null),e=e.next}Kl=!1}ca=0,xn=Ye=xe=null,xr=!1,Co=Jl=0,yr=null}function Xn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return xn===null?xe.memoizedState=xn=e:xn=xn.next=e,xn}function dn(){if(Ye===null){var e=xe.alternate;e=e!==null?e.memoizedState:null}else e=Ye.next;var i=xn===null?xe.memoizedState:xn.next;if(i!==null)xn=i,Ye=e;else{if(e===null)throw xe.alternate===null?Error(a(467)):Error(a(310));Ye=e,e={memoizedState:Ye.memoizedState,baseState:Ye.baseState,baseQueue:Ye.baseQueue,queue:Ye.queue,next:null},xn===null?xe.memoizedState=xn=e:xn=xn.next=e}return xn}function Ql(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Do(e){var i=Co;return Co+=1,yr===null&&(yr=[]),e=$m(yr,e,i),i=xe,(xn===null?i.memoizedState:xn.next)===null&&(i=i.alternate,B.H=i===null||i.memoizedState===null?X0:Wf),e}function jl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Do(e);if(e.$$typeof===D)return Nn(e)}throw Error(a(438,String(e)))}function Of(e){var i=null,s=xe.updateQueue;if(s!==null&&(i=s.memoCache),i==null){var l=xe.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(i={data:l.data.map(function(f){return f.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),s===null&&(s=Ql(),xe.updateQueue=s),s.memoCache=i,s=i.data[i.index],s===void 0)for(s=i.data[i.index]=Array(e),l=0;l<e;l++)s[l]=G;return i.index++,s}function ua(e,i){return typeof i=="function"?i(e):i}function $l(e){var i=dn();return Pf(i,Ye,e)}function Pf(e,i,s){var l=e.queue;if(l===null)throw Error(a(311));l.lastRenderedReducer=s;var f=e.baseQueue,h=l.pending;if(h!==null){if(f!==null){var M=f.next;f.next=h.next,h.next=M}i.baseQueue=f=h,l.pending=null}if(h=e.baseState,f===null)e.memoizedState=h;else{i=f.next;var U=M=null,V=null,at=i,_t=!1;do{var bt=at.lane&-536870913;if(bt!==at.lane?(Ce&bt)===bt:(ca&bt)===bt){var ct=at.revertLane;if(ct===0)V!==null&&(V=V.next={lane:0,revertLane:0,gesture:null,action:at.action,hasEagerState:at.hasEagerState,eagerState:at.eagerState,next:null}),bt===pr&&(_t=!0);else if((ca&ct)===ct){at=at.next,ct===pr&&(_t=!0);continue}else bt={lane:0,revertLane:at.revertLane,gesture:null,action:at.action,hasEagerState:at.hasEagerState,eagerState:at.eagerState,next:null},V===null?(U=V=bt,M=h):V=V.next=bt,xe.lanes|=ct,Ja|=ct;bt=at.action,Os&&s(h,bt),h=at.hasEagerState?at.eagerState:s(h,bt)}else ct={lane:bt,revertLane:at.revertLane,gesture:at.gesture,action:at.action,hasEagerState:at.hasEagerState,eagerState:at.eagerState,next:null},V===null?(U=V=ct,M=h):V=V.next=ct,xe.lanes|=bt,Ja|=bt;at=at.next}while(at!==null&&at!==i);if(V===null?M=h:V.next=U,!ri(h,e.memoizedState)&&(yn=!0,_t&&(s=mr,s!==null)))throw s;e.memoizedState=h,e.baseState=M,e.baseQueue=V,l.lastRenderedState=h}return f===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function zf(e){var i=dn(),s=i.queue;if(s===null)throw Error(a(311));s.lastRenderedReducer=e;var l=s.dispatch,f=s.pending,h=i.memoizedState;if(f!==null){s.pending=null;var M=f=f.next;do h=e(h,M.action),M=M.next;while(M!==f);ri(h,i.memoizedState)||(yn=!0),i.memoizedState=h,i.baseQueue===null&&(i.baseState=h),s.lastRenderedState=h}return[h,l]}function u0(e,i,s){var l=xe,f=dn(),h=Le;if(h){if(s===void 0)throw Error(a(407));s=s()}else s=i();var M=!ri((Ye||f).memoizedState,s);if(M&&(f.memoizedState=s,yn=!0),f=f.queue,Ff(d0.bind(null,l,f,e),[e]),f.getSnapshot!==i||M||xn!==null&&xn.memoizedState.tag&1){if(l.flags|=2048,Sr(9,{destroy:void 0},h0.bind(null,l,f,s,i),null),$e===null)throw Error(a(349));h||(ca&127)!==0||f0(l,i,s)}return s}function f0(e,i,s){e.flags|=16384,e={getSnapshot:i,value:s},i=xe.updateQueue,i===null?(i=Ql(),xe.updateQueue=i,i.stores=[e]):(s=i.stores,s===null?i.stores=[e]:s.push(e))}function h0(e,i,s,l){i.value=s,i.getSnapshot=l,p0(i)&&m0(e)}function d0(e,i,s){return s(function(){p0(i)&&m0(e)})}function p0(e){var i=e.getSnapshot;e=e.value;try{var s=i();return!ri(e,s)}catch{return!0}}function m0(e){var i=Ts(e,2);i!==null&&ti(i,e,2)}function If(e){var i=Xn();if(typeof e=="function"){var s=e;if(e=s(),Os){Nt(!0);try{s()}finally{Nt(!1)}}}return i.memoizedState=i.baseState=e,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ua,lastRenderedState:e},i}function g0(e,i,s,l){return e.baseState=s,Pf(e,Ye,typeof l=="function"?l:ua)}function jy(e,i,s,l,f){if(nc(e))throw Error(a(485));if(e=i.action,e!==null){var h={payload:f,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(M){h.listeners.push(M)}};B.T!==null?s(!0):h.isTransition=!1,l(h),s=i.pending,s===null?(h.next=i.pending=h,v0(i,h)):(h.next=s.next,i.pending=s.next=h)}}function v0(e,i){var s=i.action,l=i.payload,f=e.state;if(i.isTransition){var h=B.T,M={};B.T=M;try{var U=s(f,l),V=B.S;V!==null&&V(M,U),_0(e,i,U)}catch(at){Bf(e,i,at)}finally{h!==null&&M.types!==null&&(h.types=M.types),B.T=h}}else try{h=s(f,l),_0(e,i,h)}catch(at){Bf(e,i,at)}}function _0(e,i,s){s!==null&&typeof s=="object"&&typeof s.then=="function"?s.then(function(l){x0(e,i,l)},function(l){return Bf(e,i,l)}):x0(e,i,s)}function x0(e,i,s){i.status="fulfilled",i.value=s,y0(i),e.state=s,i=e.pending,i!==null&&(s=i.next,s===i?e.pending=null:(s=s.next,i.next=s,v0(e,s)))}function Bf(e,i,s){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do i.status="rejected",i.reason=s,y0(i),i=i.next;while(i!==l)}e.action=null}function y0(e){e=e.listeners;for(var i=0;i<e.length;i++)(0,e[i])()}function S0(e,i){return i}function M0(e,i){if(Le){var s=$e.formState;if(s!==null){t:{var l=xe;if(Le){if(en){e:{for(var f=en,h=Si;f.nodeType!==8;){if(!h){f=null;break e}if(f=Ei(f.nextSibling),f===null){f=null;break e}}h=f.data,f=h==="F!"||h==="F"?f:null}if(f){en=Ei(f.nextSibling),l=f.data==="F!";break t}}Ga(l)}l=!1}l&&(i=s[0])}}return s=Xn(),s.memoizedState=s.baseState=i,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:S0,lastRenderedState:i},s.queue=l,s=G0.bind(null,xe,l),l.dispatch=s,l=If(!1),h=Xf.bind(null,xe,!1,l.queue),l=Xn(),f={state:i,dispatch:null,action:e,pending:null},l.queue=f,s=jy.bind(null,xe,f,h,s),f.dispatch=s,l.memoizedState=e,[i,s,!1]}function E0(e){var i=dn();return b0(i,Ye,e)}function b0(e,i,s){if(i=Pf(e,i,S0)[0],e=$l(ua)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var l=Do(i)}catch(M){throw M===gr?kl:M}else l=i;i=dn();var f=i.queue,h=f.dispatch;return s!==i.memoizedState&&(xe.flags|=2048,Sr(9,{destroy:void 0},$y.bind(null,f,s),null)),[l,h,e]}function $y(e,i){e.action=i}function T0(e){var i=dn(),s=Ye;if(s!==null)return b0(i,s,e);dn(),i=i.memoizedState,s=dn();var l=s.queue.dispatch;return s.memoizedState=e,[i,l,!1]}function Sr(e,i,s,l){return e={tag:e,create:s,deps:l,inst:i,next:null},i=xe.updateQueue,i===null&&(i=Ql(),xe.updateQueue=i),s=i.lastEffect,s===null?i.lastEffect=e.next=e:(l=s.next,s.next=e,e.next=l,i.lastEffect=e),e}function A0(){return dn().memoizedState}function tc(e,i,s,l){var f=Xn();xe.flags|=e,f.memoizedState=Sr(1|i,{destroy:void 0},s,l===void 0?null:l)}function ec(e,i,s,l){var f=dn();l=l===void 0?null:l;var h=f.memoizedState.inst;Ye!==null&&l!==null&&Cf(l,Ye.memoizedState.deps)?f.memoizedState=Sr(i,h,s,l):(xe.flags|=e,f.memoizedState=Sr(1|i,h,s,l))}function R0(e,i){tc(8390656,8,e,i)}function Ff(e,i){ec(2048,8,e,i)}function tS(e){xe.flags|=4;var i=xe.updateQueue;if(i===null)i=Ql(),xe.updateQueue=i,i.events=[e];else{var s=i.events;s===null?i.events=[e]:s.push(e)}}function w0(e){var i=dn().memoizedState;return tS({ref:i,nextImpl:e}),function(){if((Be&2)!==0)throw Error(a(440));return i.impl.apply(void 0,arguments)}}function C0(e,i){return ec(4,2,e,i)}function D0(e,i){return ec(4,4,e,i)}function U0(e,i){if(typeof i=="function"){e=e();var s=i(e);return function(){typeof s=="function"?s():i(null)}}if(i!=null)return e=e(),i.current=e,function(){i.current=null}}function L0(e,i,s){s=s!=null?s.concat([e]):null,ec(4,4,U0.bind(null,i,e),s)}function Hf(){}function N0(e,i){var s=dn();i=i===void 0?null:i;var l=s.memoizedState;return i!==null&&Cf(i,l[1])?l[0]:(s.memoizedState=[e,i],e)}function O0(e,i){var s=dn();i=i===void 0?null:i;var l=s.memoizedState;if(i!==null&&Cf(i,l[1]))return l[0];if(l=e(),Os){Nt(!0);try{e()}finally{Nt(!1)}}return s.memoizedState=[l,i],l}function Gf(e,i,s){return s===void 0||(ca&1073741824)!==0&&(Ce&261930)===0?e.memoizedState=i:(e.memoizedState=s,e=Pg(),xe.lanes|=e,Ja|=e,s)}function P0(e,i,s,l){return ri(s,i)?s:_r.current!==null?(e=Gf(e,s,l),ri(e,i)||(yn=!0),e):(ca&42)===0||(ca&1073741824)!==0&&(Ce&261930)===0?(yn=!0,e.memoizedState=s):(e=Pg(),xe.lanes|=e,Ja|=e,i)}function z0(e,i,s,l,f){var h=F.p;F.p=h!==0&&8>h?h:8;var M=B.T,U={};B.T=U,Xf(e,!1,i,s);try{var V=f(),at=B.S;if(at!==null&&at(U,V),V!==null&&typeof V=="object"&&typeof V.then=="function"){var _t=Ky(V,l);Uo(e,i,_t,hi(e))}else Uo(e,i,l,hi(e))}catch(bt){Uo(e,i,{then:function(){},status:"rejected",reason:bt},hi())}finally{F.p=h,M!==null&&U.types!==null&&(M.types=U.types),B.T=M}}function eS(){}function Vf(e,i,s,l){if(e.tag!==5)throw Error(a(476));var f=I0(e).queue;z0(e,f,i,Q,s===null?eS:function(){return B0(e),s(l)})}function I0(e){var i=e.memoizedState;if(i!==null)return i;i={memoizedState:Q,baseState:Q,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ua,lastRenderedState:Q},next:null};var s={};return i.next={memoizedState:s,baseState:s,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ua,lastRenderedState:s},next:null},e.memoizedState=i,e=e.alternate,e!==null&&(e.memoizedState=i),i}function B0(e){var i=I0(e);i.next===null&&(i=e.alternate.memoizedState),Uo(e,i.next.queue,{},hi())}function kf(){return Nn(Zo)}function F0(){return dn().memoizedState}function H0(){return dn().memoizedState}function nS(e){for(var i=e.return;i!==null;){switch(i.tag){case 24:case 3:var s=hi();e=Xa(s);var l=Wa(i,e,s);l!==null&&(ti(l,i,s),Ao(l,i,s)),i={cache:_f()},e.payload=i;return}i=i.return}}function iS(e,i,s){var l=hi();s={lane:l,revertLane:0,gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},nc(e)?V0(i,s):(s=of(e,i,s,l),s!==null&&(ti(s,e,l),k0(s,i,l)))}function G0(e,i,s){var l=hi();Uo(e,i,s,l)}function Uo(e,i,s,l){var f={lane:l,revertLane:0,gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null};if(nc(e))V0(i,f);else{var h=e.alternate;if(e.lanes===0&&(h===null||h.lanes===0)&&(h=i.lastRenderedReducer,h!==null))try{var M=i.lastRenderedState,U=h(M,s);if(f.hasEagerState=!0,f.eagerState=U,ri(U,M))return zl(e,i,f,0),$e===null&&Pl(),!1}catch{}finally{}if(s=of(e,i,f,l),s!==null)return ti(s,e,l),k0(s,i,l),!0}return!1}function Xf(e,i,s,l){if(l={lane:2,revertLane:Mh(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},nc(e)){if(i)throw Error(a(479))}else i=of(e,s,l,2),i!==null&&ti(i,e,2)}function nc(e){var i=e.alternate;return e===xe||i!==null&&i===xe}function V0(e,i){xr=Kl=!0;var s=e.pending;s===null?i.next=i:(i.next=s.next,s.next=i),e.pending=i}function k0(e,i,s){if((s&4194048)!==0){var l=i.lanes;l&=e.pendingLanes,s|=l,i.lanes=s,ni(e,s)}}var Lo={readContext:Nn,use:jl,useCallback:un,useContext:un,useEffect:un,useImperativeHandle:un,useLayoutEffect:un,useInsertionEffect:un,useMemo:un,useReducer:un,useRef:un,useState:un,useDebugValue:un,useDeferredValue:un,useTransition:un,useSyncExternalStore:un,useId:un,useHostTransitionStatus:un,useFormState:un,useActionState:un,useOptimistic:un,useMemoCache:un,useCacheRefresh:un};Lo.useEffectEvent=un;var X0={readContext:Nn,use:jl,useCallback:function(e,i){return Xn().memoizedState=[e,i===void 0?null:i],e},useContext:Nn,useEffect:R0,useImperativeHandle:function(e,i,s){s=s!=null?s.concat([e]):null,tc(4194308,4,U0.bind(null,i,e),s)},useLayoutEffect:function(e,i){return tc(4194308,4,e,i)},useInsertionEffect:function(e,i){tc(4,2,e,i)},useMemo:function(e,i){var s=Xn();i=i===void 0?null:i;var l=e();if(Os){Nt(!0);try{e()}finally{Nt(!1)}}return s.memoizedState=[l,i],l},useReducer:function(e,i,s){var l=Xn();if(s!==void 0){var f=s(i);if(Os){Nt(!0);try{s(i)}finally{Nt(!1)}}}else f=i;return l.memoizedState=l.baseState=f,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:f},l.queue=e,e=e.dispatch=iS.bind(null,xe,e),[l.memoizedState,e]},useRef:function(e){var i=Xn();return e={current:e},i.memoizedState=e},useState:function(e){e=If(e);var i=e.queue,s=G0.bind(null,xe,i);return i.dispatch=s,[e.memoizedState,s]},useDebugValue:Hf,useDeferredValue:function(e,i){var s=Xn();return Gf(s,e,i)},useTransition:function(){var e=If(!1);return e=z0.bind(null,xe,e.queue,!0,!1),Xn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,i,s){var l=xe,f=Xn();if(Le){if(s===void 0)throw Error(a(407));s=s()}else{if(s=i(),$e===null)throw Error(a(349));(Ce&127)!==0||f0(l,i,s)}f.memoizedState=s;var h={value:s,getSnapshot:i};return f.queue=h,R0(d0.bind(null,l,h,e),[e]),l.flags|=2048,Sr(9,{destroy:void 0},h0.bind(null,l,h,s,i),null),s},useId:function(){var e=Xn(),i=$e.identifierPrefix;if(Le){var s=Wi,l=Xi;s=(l&~(1<<32-Xt(l)-1)).toString(32)+s,i="_"+i+"R_"+s,s=Jl++,0<s&&(i+="H"+s.toString(32)),i+="_"}else s=Jy++,i="_"+i+"r_"+s.toString(32)+"_";return e.memoizedState=i},useHostTransitionStatus:kf,useFormState:M0,useActionState:M0,useOptimistic:function(e){var i=Xn();i.memoizedState=i.baseState=e;var s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=s,i=Xf.bind(null,xe,!0,s),s.dispatch=i,[e,i]},useMemoCache:Of,useCacheRefresh:function(){return Xn().memoizedState=nS.bind(null,xe)},useEffectEvent:function(e){var i=Xn(),s={impl:e};return i.memoizedState=s,function(){if((Be&2)!==0)throw Error(a(440));return s.impl.apply(void 0,arguments)}}},Wf={readContext:Nn,use:jl,useCallback:N0,useContext:Nn,useEffect:Ff,useImperativeHandle:L0,useInsertionEffect:C0,useLayoutEffect:D0,useMemo:O0,useReducer:$l,useRef:A0,useState:function(){return $l(ua)},useDebugValue:Hf,useDeferredValue:function(e,i){var s=dn();return P0(s,Ye.memoizedState,e,i)},useTransition:function(){var e=$l(ua)[0],i=dn().memoizedState;return[typeof e=="boolean"?e:Do(e),i]},useSyncExternalStore:u0,useId:F0,useHostTransitionStatus:kf,useFormState:E0,useActionState:E0,useOptimistic:function(e,i){var s=dn();return g0(s,Ye,e,i)},useMemoCache:Of,useCacheRefresh:H0};Wf.useEffectEvent=w0;var W0={readContext:Nn,use:jl,useCallback:N0,useContext:Nn,useEffect:Ff,useImperativeHandle:L0,useInsertionEffect:C0,useLayoutEffect:D0,useMemo:O0,useReducer:zf,useRef:A0,useState:function(){return zf(ua)},useDebugValue:Hf,useDeferredValue:function(e,i){var s=dn();return Ye===null?Gf(s,e,i):P0(s,Ye.memoizedState,e,i)},useTransition:function(){var e=zf(ua)[0],i=dn().memoizedState;return[typeof e=="boolean"?e:Do(e),i]},useSyncExternalStore:u0,useId:F0,useHostTransitionStatus:kf,useFormState:T0,useActionState:T0,useOptimistic:function(e,i){var s=dn();return Ye!==null?g0(s,Ye,e,i):(s.baseState=e,[e,s.queue.dispatch])},useMemoCache:Of,useCacheRefresh:H0};W0.useEffectEvent=w0;function qf(e,i,s,l){i=e.memoizedState,s=s(l,i),s=s==null?i:_({},i,s),e.memoizedState=s,e.lanes===0&&(e.updateQueue.baseState=s)}var Yf={enqueueSetState:function(e,i,s){e=e._reactInternals;var l=hi(),f=Xa(l);f.payload=i,s!=null&&(f.callback=s),i=Wa(e,f,l),i!==null&&(ti(i,e,l),Ao(i,e,l))},enqueueReplaceState:function(e,i,s){e=e._reactInternals;var l=hi(),f=Xa(l);f.tag=1,f.payload=i,s!=null&&(f.callback=s),i=Wa(e,f,l),i!==null&&(ti(i,e,l),Ao(i,e,l))},enqueueForceUpdate:function(e,i){e=e._reactInternals;var s=hi(),l=Xa(s);l.tag=2,i!=null&&(l.callback=i),i=Wa(e,l,s),i!==null&&(ti(i,e,s),Ao(i,e,s))}};function q0(e,i,s,l,f,h,M){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,h,M):i.prototype&&i.prototype.isPureReactComponent?!_o(s,l)||!_o(f,h):!0}function Y0(e,i,s,l){e=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(s,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(s,l),i.state!==e&&Yf.enqueueReplaceState(i,i.state,null)}function Ps(e,i){var s=i;if("ref"in i){s={};for(var l in i)l!=="ref"&&(s[l]=i[l])}if(e=e.defaultProps){s===i&&(s=_({},s));for(var f in e)s[f]===void 0&&(s[f]=e[f])}return s}function Z0(e){Ol(e)}function K0(e){console.error(e)}function J0(e){Ol(e)}function ic(e,i){try{var s=e.onUncaughtError;s(i.value,{componentStack:i.stack})}catch(l){setTimeout(function(){throw l})}}function Q0(e,i,s){try{var l=e.onCaughtError;l(s.value,{componentStack:s.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(f){setTimeout(function(){throw f})}}function Zf(e,i,s){return s=Xa(s),s.tag=3,s.payload={element:null},s.callback=function(){ic(e,i)},s}function j0(e){return e=Xa(e),e.tag=3,e}function $0(e,i,s,l){var f=s.type.getDerivedStateFromError;if(typeof f=="function"){var h=l.value;e.payload=function(){return f(h)},e.callback=function(){Q0(i,s,l)}}var M=s.stateNode;M!==null&&typeof M.componentDidCatch=="function"&&(e.callback=function(){Q0(i,s,l),typeof f!="function"&&(Qa===null?Qa=new Set([this]):Qa.add(this));var U=l.stack;this.componentDidCatch(l.value,{componentStack:U!==null?U:""})})}function aS(e,i,s,l,f){if(s.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(i=s.alternate,i!==null&&dr(i,s,f,!0),s=li.current,s!==null){switch(s.tag){case 31:case 13:return Mi===null?mc():s.alternate===null&&fn===0&&(fn=3),s.flags&=-257,s.flags|=65536,s.lanes=f,l===Xl?s.flags|=16384:(i=s.updateQueue,i===null?s.updateQueue=new Set([l]):i.add(l),xh(e,l,f)),!1;case 22:return s.flags|=65536,l===Xl?s.flags|=16384:(i=s.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([l])},s.updateQueue=i):(s=i.retryQueue,s===null?i.retryQueue=new Set([l]):s.add(l)),xh(e,l,f)),!1}throw Error(a(435,s.tag))}return xh(e,l,f),mc(),!1}if(Le)return i=li.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=f,l!==df&&(e=Error(a(422),{cause:l}),So(_i(e,s)))):(l!==df&&(i=Error(a(423),{cause:l}),So(_i(i,s))),e=e.current.alternate,e.flags|=65536,f&=-f,e.lanes|=f,l=_i(l,s),f=Zf(e.stateNode,l,f),bf(e,f),fn!==4&&(fn=2)),!1;var h=Error(a(520),{cause:l});if(h=_i(h,s),Ho===null?Ho=[h]:Ho.push(h),fn!==4&&(fn=2),i===null)return!0;l=_i(l,s),s=i;do{switch(s.tag){case 3:return s.flags|=65536,e=f&-f,s.lanes|=e,e=Zf(s.stateNode,l,e),bf(s,e),!1;case 1:if(i=s.type,h=s.stateNode,(s.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(Qa===null||!Qa.has(h))))return s.flags|=65536,f&=-f,s.lanes|=f,f=j0(f),$0(f,e,s,l),bf(s,f),!1}s=s.return}while(s!==null);return!1}var Kf=Error(a(461)),yn=!1;function On(e,i,s,l){i.child=e===null?i0(i,null,s,l):Ns(i,e.child,s,l)}function tg(e,i,s,l,f){s=s.render;var h=i.ref;if("ref"in l){var M={};for(var U in l)U!=="ref"&&(M[U]=l[U])}else M=l;return Cs(i),l=Df(e,i,s,M,h,f),U=Uf(),e!==null&&!yn?(Lf(e,i,f),fa(e,i,f)):(Le&&U&&ff(i),i.flags|=1,On(e,i,l,f),i.child)}function eg(e,i,s,l,f){if(e===null){var h=s.type;return typeof h=="function"&&!lf(h)&&h.defaultProps===void 0&&s.compare===null?(i.tag=15,i.type=h,ng(e,i,h,l,f)):(e=Bl(s.type,null,l,i,i.mode,f),e.ref=i.ref,e.return=i,i.child=e)}if(h=e.child,!ih(e,f)){var M=h.memoizedProps;if(s=s.compare,s=s!==null?s:_o,s(M,l)&&e.ref===i.ref)return fa(e,i,f)}return i.flags|=1,e=sa(h,l),e.ref=i.ref,e.return=i,i.child=e}function ng(e,i,s,l,f){if(e!==null){var h=e.memoizedProps;if(_o(h,l)&&e.ref===i.ref)if(yn=!1,i.pendingProps=l=h,ih(e,f))(e.flags&131072)!==0&&(yn=!0);else return i.lanes=e.lanes,fa(e,i,f)}return Jf(e,i,s,l,f)}function ig(e,i,s,l){var f=l.children,h=e!==null?e.memoizedState:null;if(e===null&&i.stateNode===null&&(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((i.flags&128)!==0){if(h=h!==null?h.baseLanes|s:s,e!==null){for(l=i.child=e.child,f=0;l!==null;)f=f|l.lanes|l.childLanes,l=l.sibling;l=f&~h}else l=0,i.child=null;return ag(e,i,h,s,l)}if((s&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},e!==null&&Vl(i,h!==null?h.cachePool:null),h!==null?r0(i,h):Af(),o0(i);else return l=i.lanes=536870912,ag(e,i,h!==null?h.baseLanes|s:s,s,l)}else h!==null?(Vl(i,h.cachePool),r0(i,h),Ya(),i.memoizedState=null):(e!==null&&Vl(i,null),Af(),Ya());return On(e,i,f,s),i.child}function No(e,i){return e!==null&&e.tag===22||i.stateNode!==null||(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.sibling}function ag(e,i,s,l,f){var h=yf();return h=h===null?null:{parent:_n._currentValue,pool:h},i.memoizedState={baseLanes:s,cachePool:h},e!==null&&Vl(i,null),Af(),o0(i),e!==null&&dr(e,i,l,!0),i.childLanes=f,null}function ac(e,i){return i=rc({mode:i.mode,children:i.children},e.mode),i.ref=e.ref,e.child=i,i.return=e,i}function sg(e,i,s){return Ns(i,e.child,null,s),e=ac(i,i.pendingProps),e.flags|=2,ci(i),i.memoizedState=null,e}function sS(e,i,s){var l=i.pendingProps,f=(i.flags&128)!==0;if(i.flags&=-129,e===null){if(Le){if(l.mode==="hidden")return e=ac(i,l),i.lanes=536870912,No(null,e);if(wf(i),(e=en)?(e=vv(e,Si),e=e!==null&&e.data==="&"?e:null,e!==null&&(i.memoizedState={dehydrated:e,treeContext:Fa!==null?{id:Xi,overflow:Wi}:null,retryLane:536870912,hydrationErrors:null},s=Vm(e),s.return=i,i.child=s,Ln=i,en=null)):e=null,e===null)throw Ga(i);return i.lanes=536870912,null}return ac(i,l)}var h=e.memoizedState;if(h!==null){var M=h.dehydrated;if(wf(i),f)if(i.flags&256)i.flags&=-257,i=sg(e,i,s);else if(i.memoizedState!==null)i.child=e.child,i.flags|=128,i=null;else throw Error(a(558));else if(yn||dr(e,i,s,!1),f=(s&e.childLanes)!==0,yn||f){if(l=$e,l!==null&&(M=ii(l,s),M!==0&&M!==h.retryLane))throw h.retryLane=M,Ts(e,M),ti(l,e,M),Kf;mc(),i=sg(e,i,s)}else e=h.treeContext,en=Ei(M.nextSibling),Ln=i,Le=!0,Ha=null,Si=!1,e!==null&&Wm(i,e),i=ac(i,l),i.flags|=4096;return i}return e=sa(e.child,{mode:l.mode,children:l.children}),e.ref=i.ref,i.child=e,e.return=i,e}function sc(e,i){var s=i.ref;if(s===null)e!==null&&e.ref!==null&&(i.flags|=4194816);else{if(typeof s!="function"&&typeof s!="object")throw Error(a(284));(e===null||e.ref!==s)&&(i.flags|=4194816)}}function Jf(e,i,s,l,f){return Cs(i),s=Df(e,i,s,l,void 0,f),l=Uf(),e!==null&&!yn?(Lf(e,i,f),fa(e,i,f)):(Le&&l&&ff(i),i.flags|=1,On(e,i,s,f),i.child)}function rg(e,i,s,l,f,h){return Cs(i),i.updateQueue=null,s=c0(i,l,s,f),l0(e),l=Uf(),e!==null&&!yn?(Lf(e,i,h),fa(e,i,h)):(Le&&l&&ff(i),i.flags|=1,On(e,i,s,h),i.child)}function og(e,i,s,l,f){if(Cs(i),i.stateNode===null){var h=cr,M=s.contextType;typeof M=="object"&&M!==null&&(h=Nn(M)),h=new s(l,h),i.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,h.updater=Yf,i.stateNode=h,h._reactInternals=i,h=i.stateNode,h.props=l,h.state=i.memoizedState,h.refs={},Mf(i),M=s.contextType,h.context=typeof M=="object"&&M!==null?Nn(M):cr,h.state=i.memoizedState,M=s.getDerivedStateFromProps,typeof M=="function"&&(qf(i,s,M,l),h.state=i.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(M=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),M!==h.state&&Yf.enqueueReplaceState(h,h.state,null),wo(i,l,h,f),Ro(),h.state=i.memoizedState),typeof h.componentDidMount=="function"&&(i.flags|=4194308),l=!0}else if(e===null){h=i.stateNode;var U=i.memoizedProps,V=Ps(s,U);h.props=V;var at=h.context,_t=s.contextType;M=cr,typeof _t=="object"&&_t!==null&&(M=Nn(_t));var bt=s.getDerivedStateFromProps;_t=typeof bt=="function"||typeof h.getSnapshotBeforeUpdate=="function",U=i.pendingProps!==U,_t||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(U||at!==M)&&Y0(i,h,l,M),ka=!1;var ct=i.memoizedState;h.state=ct,wo(i,l,h,f),Ro(),at=i.memoizedState,U||ct!==at||ka?(typeof bt=="function"&&(qf(i,s,bt,l),at=i.memoizedState),(V=ka||q0(i,s,V,l,ct,at,M))?(_t||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount()),typeof h.componentDidMount=="function"&&(i.flags|=4194308)):(typeof h.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=at),h.props=l,h.state=at,h.context=M,l=V):(typeof h.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{h=i.stateNode,Ef(e,i),M=i.memoizedProps,_t=Ps(s,M),h.props=_t,bt=i.pendingProps,ct=h.context,at=s.contextType,V=cr,typeof at=="object"&&at!==null&&(V=Nn(at)),U=s.getDerivedStateFromProps,(at=typeof U=="function"||typeof h.getSnapshotBeforeUpdate=="function")||typeof h.UNSAFE_componentWillReceiveProps!="function"&&typeof h.componentWillReceiveProps!="function"||(M!==bt||ct!==V)&&Y0(i,h,l,V),ka=!1,ct=i.memoizedState,h.state=ct,wo(i,l,h,f),Ro();var ft=i.memoizedState;M!==bt||ct!==ft||ka||e!==null&&e.dependencies!==null&&Hl(e.dependencies)?(typeof U=="function"&&(qf(i,s,U,l),ft=i.memoizedState),(_t=ka||q0(i,s,_t,l,ct,ft,V)||e!==null&&e.dependencies!==null&&Hl(e.dependencies))?(at||typeof h.UNSAFE_componentWillUpdate!="function"&&typeof h.componentWillUpdate!="function"||(typeof h.componentWillUpdate=="function"&&h.componentWillUpdate(l,ft,V),typeof h.UNSAFE_componentWillUpdate=="function"&&h.UNSAFE_componentWillUpdate(l,ft,V)),typeof h.componentDidUpdate=="function"&&(i.flags|=4),typeof h.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof h.componentDidUpdate!="function"||M===e.memoizedProps&&ct===e.memoizedState||(i.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||M===e.memoizedProps&&ct===e.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=ft),h.props=l,h.state=ft,h.context=V,l=_t):(typeof h.componentDidUpdate!="function"||M===e.memoizedProps&&ct===e.memoizedState||(i.flags|=4),typeof h.getSnapshotBeforeUpdate!="function"||M===e.memoizedProps&&ct===e.memoizedState||(i.flags|=1024),l=!1)}return h=l,sc(e,i),l=(i.flags&128)!==0,h||l?(h=i.stateNode,s=l&&typeof s.getDerivedStateFromError!="function"?null:h.render(),i.flags|=1,e!==null&&l?(i.child=Ns(i,e.child,null,f),i.child=Ns(i,null,s,f)):On(e,i,s,f),i.memoizedState=h.state,e=i.child):e=fa(e,i,f),e}function lg(e,i,s,l){return Rs(),i.flags|=256,On(e,i,s,l),i.child}var Qf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function jf(e){return{baseLanes:e,cachePool:Qm()}}function $f(e,i,s){return e=e!==null?e.childLanes&~s:0,i&&(e|=fi),e}function cg(e,i,s){var l=i.pendingProps,f=!1,h=(i.flags&128)!==0,M;if((M=h)||(M=e!==null&&e.memoizedState===null?!1:(hn.current&2)!==0),M&&(f=!0,i.flags&=-129),M=(i.flags&32)!==0,i.flags&=-33,e===null){if(Le){if(f?qa(i):Ya(),(e=en)?(e=vv(e,Si),e=e!==null&&e.data!=="&"?e:null,e!==null&&(i.memoizedState={dehydrated:e,treeContext:Fa!==null?{id:Xi,overflow:Wi}:null,retryLane:536870912,hydrationErrors:null},s=Vm(e),s.return=i,i.child=s,Ln=i,en=null)):e=null,e===null)throw Ga(i);return Ph(e)?i.lanes=32:i.lanes=536870912,null}var U=l.children;return l=l.fallback,f?(Ya(),f=i.mode,U=rc({mode:"hidden",children:U},f),l=As(l,f,s,null),U.return=i,l.return=i,U.sibling=l,i.child=U,l=i.child,l.memoizedState=jf(s),l.childLanes=$f(e,M,s),i.memoizedState=Qf,No(null,l)):(qa(i),th(i,U))}var V=e.memoizedState;if(V!==null&&(U=V.dehydrated,U!==null)){if(h)i.flags&256?(qa(i),i.flags&=-257,i=eh(e,i,s)):i.memoizedState!==null?(Ya(),i.child=e.child,i.flags|=128,i=null):(Ya(),U=l.fallback,f=i.mode,l=rc({mode:"visible",children:l.children},f),U=As(U,f,s,null),U.flags|=2,l.return=i,U.return=i,l.sibling=U,i.child=l,Ns(i,e.child,null,s),l=i.child,l.memoizedState=jf(s),l.childLanes=$f(e,M,s),i.memoizedState=Qf,i=No(null,l));else if(qa(i),Ph(U)){if(M=U.nextSibling&&U.nextSibling.dataset,M)var at=M.dgst;M=at,l=Error(a(419)),l.stack="",l.digest=M,So({value:l,source:null,stack:null}),i=eh(e,i,s)}else if(yn||dr(e,i,s,!1),M=(s&e.childLanes)!==0,yn||M){if(M=$e,M!==null&&(l=ii(M,s),l!==0&&l!==V.retryLane))throw V.retryLane=l,Ts(e,l),ti(M,e,l),Kf;Oh(U)||mc(),i=eh(e,i,s)}else Oh(U)?(i.flags|=192,i.child=e.child,i=null):(e=V.treeContext,en=Ei(U.nextSibling),Ln=i,Le=!0,Ha=null,Si=!1,e!==null&&Wm(i,e),i=th(i,l.children),i.flags|=4096);return i}return f?(Ya(),U=l.fallback,f=i.mode,V=e.child,at=V.sibling,l=sa(V,{mode:"hidden",children:l.children}),l.subtreeFlags=V.subtreeFlags&65011712,at!==null?U=sa(at,U):(U=As(U,f,s,null),U.flags|=2),U.return=i,l.return=i,l.sibling=U,i.child=l,No(null,l),l=i.child,U=e.child.memoizedState,U===null?U=jf(s):(f=U.cachePool,f!==null?(V=_n._currentValue,f=f.parent!==V?{parent:V,pool:V}:f):f=Qm(),U={baseLanes:U.baseLanes|s,cachePool:f}),l.memoizedState=U,l.childLanes=$f(e,M,s),i.memoizedState=Qf,No(e.child,l)):(qa(i),s=e.child,e=s.sibling,s=sa(s,{mode:"visible",children:l.children}),s.return=i,s.sibling=null,e!==null&&(M=i.deletions,M===null?(i.deletions=[e],i.flags|=16):M.push(e)),i.child=s,i.memoizedState=null,s)}function th(e,i){return i=rc({mode:"visible",children:i},e.mode),i.return=e,e.child=i}function rc(e,i){return e=oi(22,e,null,i),e.lanes=0,e}function eh(e,i,s){return Ns(i,e.child,null,s),e=th(i,i.pendingProps.children),e.flags|=2,i.memoizedState=null,e}function ug(e,i,s){e.lanes|=i;var l=e.alternate;l!==null&&(l.lanes|=i),gf(e.return,i,s)}function nh(e,i,s,l,f,h){var M=e.memoizedState;M===null?e.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:s,tailMode:f,treeForkCount:h}:(M.isBackwards=i,M.rendering=null,M.renderingStartTime=0,M.last=l,M.tail=s,M.tailMode=f,M.treeForkCount=h)}function fg(e,i,s){var l=i.pendingProps,f=l.revealOrder,h=l.tail;l=l.children;var M=hn.current,U=(M&2)!==0;if(U?(M=M&1|2,i.flags|=128):M&=1,yt(hn,M),On(e,i,l,s),l=Le?yo:0,!U&&e!==null&&(e.flags&128)!==0)t:for(e=i.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ug(e,s,i);else if(e.tag===19)ug(e,s,i);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===i)break t;for(;e.sibling===null;){if(e.return===null||e.return===i)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(f){case"forwards":for(s=i.child,f=null;s!==null;)e=s.alternate,e!==null&&Zl(e)===null&&(f=s),s=s.sibling;s=f,s===null?(f=i.child,i.child=null):(f=s.sibling,s.sibling=null),nh(i,!1,f,s,h,l);break;case"backwards":case"unstable_legacy-backwards":for(s=null,f=i.child,i.child=null;f!==null;){if(e=f.alternate,e!==null&&Zl(e)===null){i.child=f;break}e=f.sibling,f.sibling=s,s=f,f=e}nh(i,!0,s,null,h,l);break;case"together":nh(i,!1,null,null,void 0,l);break;default:i.memoizedState=null}return i.child}function fa(e,i,s){if(e!==null&&(i.dependencies=e.dependencies),Ja|=i.lanes,(s&i.childLanes)===0)if(e!==null){if(dr(e,i,s,!1),(s&i.childLanes)===0)return null}else return null;if(e!==null&&i.child!==e.child)throw Error(a(153));if(i.child!==null){for(e=i.child,s=sa(e,e.pendingProps),i.child=s,s.return=i;e.sibling!==null;)e=e.sibling,s=s.sibling=sa(e,e.pendingProps),s.return=i;s.sibling=null}return i.child}function ih(e,i){return(e.lanes&i)!==0?!0:(e=e.dependencies,!!(e!==null&&Hl(e)))}function rS(e,i,s){switch(i.tag){case 3:vt(i,i.stateNode.containerInfo),Va(i,_n,e.memoizedState.cache),Rs();break;case 27:case 5:$t(i);break;case 4:vt(i,i.stateNode.containerInfo);break;case 10:Va(i,i.type,i.memoizedProps.value);break;case 31:if(i.memoizedState!==null)return i.flags|=128,wf(i),null;break;case 13:var l=i.memoizedState;if(l!==null)return l.dehydrated!==null?(qa(i),i.flags|=128,null):(s&i.child.childLanes)!==0?cg(e,i,s):(qa(i),e=fa(e,i,s),e!==null?e.sibling:null);qa(i);break;case 19:var f=(e.flags&128)!==0;if(l=(s&i.childLanes)!==0,l||(dr(e,i,s,!1),l=(s&i.childLanes)!==0),f){if(l)return fg(e,i,s);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),yt(hn,hn.current),l)break;return null;case 22:return i.lanes=0,ig(e,i,s,i.pendingProps);case 24:Va(i,_n,e.memoizedState.cache)}return fa(e,i,s)}function hg(e,i,s){if(e!==null)if(e.memoizedProps!==i.pendingProps)yn=!0;else{if(!ih(e,s)&&(i.flags&128)===0)return yn=!1,rS(e,i,s);yn=(e.flags&131072)!==0}else yn=!1,Le&&(i.flags&1048576)!==0&&Xm(i,yo,i.index);switch(i.lanes=0,i.tag){case 16:t:{var l=i.pendingProps;if(e=Us(i.elementType),i.type=e,typeof e=="function")lf(e)?(l=Ps(e,l),i.tag=1,i=og(null,i,e,l,s)):(i.tag=0,i=Jf(null,i,e,l,s));else{if(e!=null){var f=e.$$typeof;if(f===A){i.tag=11,i=tg(null,i,e,l,s);break t}else if(f===O){i.tag=14,i=eg(null,i,e,l,s);break t}}throw i=et(e)||e,Error(a(306,i,""))}}return i;case 0:return Jf(e,i,i.type,i.pendingProps,s);case 1:return l=i.type,f=Ps(l,i.pendingProps),og(e,i,l,f,s);case 3:t:{if(vt(i,i.stateNode.containerInfo),e===null)throw Error(a(387));l=i.pendingProps;var h=i.memoizedState;f=h.element,Ef(e,i),wo(i,l,null,s);var M=i.memoizedState;if(l=M.cache,Va(i,_n,l),l!==h.cache&&vf(i,[_n],s,!0),Ro(),l=M.element,h.isDehydrated)if(h={element:l,isDehydrated:!1,cache:M.cache},i.updateQueue.baseState=h,i.memoizedState=h,i.flags&256){i=lg(e,i,l,s);break t}else if(l!==f){f=_i(Error(a(424)),i),So(f),i=lg(e,i,l,s);break t}else{switch(e=i.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(en=Ei(e.firstChild),Ln=i,Le=!0,Ha=null,Si=!0,s=i0(i,null,l,s),i.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling}else{if(Rs(),l===f){i=fa(e,i,s);break t}On(e,i,l,s)}i=i.child}return i;case 26:return sc(e,i),e===null?(s=Ev(i.type,null,i.pendingProps,null))?i.memoizedState=s:Le||(s=i.type,e=i.pendingProps,l=Mc(K.current).createElement(s),l[gn]=i,l[Un]=e,Pn(l,s,e),vn(l),i.stateNode=l):i.memoizedState=Ev(i.type,e.memoizedProps,i.pendingProps,e.memoizedState),null;case 27:return $t(i),e===null&&Le&&(l=i.stateNode=yv(i.type,i.pendingProps,K.current),Ln=i,Si=!0,f=en,es(i.type)?(zh=f,en=Ei(l.firstChild)):en=f),On(e,i,i.pendingProps.children,s),sc(e,i),e===null&&(i.flags|=4194304),i.child;case 5:return e===null&&Le&&((f=l=en)&&(l=zS(l,i.type,i.pendingProps,Si),l!==null?(i.stateNode=l,Ln=i,en=Ei(l.firstChild),Si=!1,f=!0):f=!1),f||Ga(i)),$t(i),f=i.type,h=i.pendingProps,M=e!==null?e.memoizedProps:null,l=h.children,Uh(f,h)?l=null:M!==null&&Uh(f,M)&&(i.flags|=32),i.memoizedState!==null&&(f=Df(e,i,Qy,null,null,s),Zo._currentValue=f),sc(e,i),On(e,i,l,s),i.child;case 6:return e===null&&Le&&((e=s=en)&&(s=IS(s,i.pendingProps,Si),s!==null?(i.stateNode=s,Ln=i,en=null,e=!0):e=!1),e||Ga(i)),null;case 13:return cg(e,i,s);case 4:return vt(i,i.stateNode.containerInfo),l=i.pendingProps,e===null?i.child=Ns(i,null,l,s):On(e,i,l,s),i.child;case 11:return tg(e,i,i.type,i.pendingProps,s);case 7:return On(e,i,i.pendingProps,s),i.child;case 8:return On(e,i,i.pendingProps.children,s),i.child;case 12:return On(e,i,i.pendingProps.children,s),i.child;case 10:return l=i.pendingProps,Va(i,i.type,l.value),On(e,i,l.children,s),i.child;case 9:return f=i.type._context,l=i.pendingProps.children,Cs(i),f=Nn(f),l=l(f),i.flags|=1,On(e,i,l,s),i.child;case 14:return eg(e,i,i.type,i.pendingProps,s);case 15:return ng(e,i,i.type,i.pendingProps,s);case 19:return fg(e,i,s);case 31:return sS(e,i,s);case 22:return ig(e,i,s,i.pendingProps);case 24:return Cs(i),l=Nn(_n),e===null?(f=yf(),f===null&&(f=$e,h=_f(),f.pooledCache=h,h.refCount++,h!==null&&(f.pooledCacheLanes|=s),f=h),i.memoizedState={parent:l,cache:f},Mf(i),Va(i,_n,f)):((e.lanes&s)!==0&&(Ef(e,i),wo(i,null,null,s),Ro()),f=e.memoizedState,h=i.memoizedState,f.parent!==l?(f={parent:l,cache:l},i.memoizedState=f,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=f),Va(i,_n,l)):(l=h.cache,Va(i,_n,l),l!==f.cache&&vf(i,[_n],s,!0))),On(e,i,i.pendingProps.children,s),i.child;case 29:throw i.pendingProps}throw Error(a(156,i.tag))}function ha(e){e.flags|=4}function ah(e,i,s,l,f){if((i=(e.mode&32)!==0)&&(i=!1),i){if(e.flags|=16777216,(f&335544128)===f)if(e.stateNode.complete)e.flags|=8192;else if(Fg())e.flags|=8192;else throw Ls=Xl,Sf}else e.flags&=-16777217}function dg(e,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!wv(i))if(Fg())e.flags|=8192;else throw Ls=Xl,Sf}function oc(e,i){i!==null&&(e.flags|=4),e.flags&16384&&(i=e.tag!==22?Tt():536870912,e.lanes|=i,Tr|=i)}function Oo(e,i){if(!Le)switch(e.tailMode){case"hidden":i=e.tail;for(var s=null;i!==null;)i.alternate!==null&&(s=i),i=i.sibling;s===null?e.tail=null:s.sibling=null;break;case"collapsed":s=e.tail;for(var l=null;s!==null;)s.alternate!==null&&(l=s),s=s.sibling;l===null?i||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null}}function nn(e){var i=e.alternate!==null&&e.alternate.child===e.child,s=0,l=0;if(i)for(var f=e.child;f!==null;)s|=f.lanes|f.childLanes,l|=f.subtreeFlags&65011712,l|=f.flags&65011712,f.return=e,f=f.sibling;else for(f=e.child;f!==null;)s|=f.lanes|f.childLanes,l|=f.subtreeFlags,l|=f.flags,f.return=e,f=f.sibling;return e.subtreeFlags|=l,e.childLanes=s,i}function oS(e,i,s){var l=i.pendingProps;switch(hf(i),i.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return nn(i),null;case 1:return nn(i),null;case 3:return s=i.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),i.memoizedState.cache!==l&&(i.flags|=2048),la(_n),wt(),s.pendingContext&&(s.context=s.pendingContext,s.pendingContext=null),(e===null||e.child===null)&&(hr(i)?ha(i):e===null||e.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,pf())),nn(i),null;case 26:var f=i.type,h=i.memoizedState;return e===null?(ha(i),h!==null?(nn(i),dg(i,h)):(nn(i),ah(i,f,null,l,s))):h?h!==e.memoizedState?(ha(i),nn(i),dg(i,h)):(nn(i),i.flags&=-16777217):(e=e.memoizedProps,e!==l&&ha(i),nn(i),ah(i,f,e,l,s)),null;case 27:if(Qt(i),s=K.current,f=i.type,e!==null&&i.stateNode!=null)e.memoizedProps!==l&&ha(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return nn(i),null}e=Ct.current,hr(i)?qm(i):(e=yv(f,l,s),i.stateNode=e,ha(i))}return nn(i),null;case 5:if(Qt(i),f=i.type,e!==null&&i.stateNode!=null)e.memoizedProps!==l&&ha(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return nn(i),null}if(h=Ct.current,hr(i))qm(i);else{var M=Mc(K.current);switch(h){case 1:h=M.createElementNS("http://www.w3.org/2000/svg",f);break;case 2:h=M.createElementNS("http://www.w3.org/1998/Math/MathML",f);break;default:switch(f){case"svg":h=M.createElementNS("http://www.w3.org/2000/svg",f);break;case"math":h=M.createElementNS("http://www.w3.org/1998/Math/MathML",f);break;case"script":h=M.createElement("div"),h.innerHTML="<script><\/script>",h=h.removeChild(h.firstChild);break;case"select":h=typeof l.is=="string"?M.createElement("select",{is:l.is}):M.createElement("select"),l.multiple?h.multiple=!0:l.size&&(h.size=l.size);break;default:h=typeof l.is=="string"?M.createElement(f,{is:l.is}):M.createElement(f)}}h[gn]=i,h[Un]=l;t:for(M=i.child;M!==null;){if(M.tag===5||M.tag===6)h.appendChild(M.stateNode);else if(M.tag!==4&&M.tag!==27&&M.child!==null){M.child.return=M,M=M.child;continue}if(M===i)break t;for(;M.sibling===null;){if(M.return===null||M.return===i)break t;M=M.return}M.sibling.return=M.return,M=M.sibling}i.stateNode=h;t:switch(Pn(h,f,l),f){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break t;case"img":l=!0;break t;default:l=!1}l&&ha(i)}}return nn(i),ah(i,i.type,e===null?null:e.memoizedProps,i.pendingProps,s),null;case 6:if(e&&i.stateNode!=null)e.memoizedProps!==l&&ha(i);else{if(typeof l!="string"&&i.stateNode===null)throw Error(a(166));if(e=K.current,hr(i)){if(e=i.stateNode,s=i.memoizedProps,l=null,f=Ln,f!==null)switch(f.tag){case 27:case 5:l=f.memoizedProps}e[gn]=i,e=!!(e.nodeValue===s||l!==null&&l.suppressHydrationWarning===!0||cv(e.nodeValue,s)),e||Ga(i,!0)}else e=Mc(e).createTextNode(l),e[gn]=i,i.stateNode=e}return nn(i),null;case 31:if(s=i.memoizedState,e===null||e.memoizedState!==null){if(l=hr(i),s!==null){if(e===null){if(!l)throw Error(a(318));if(e=i.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(557));e[gn]=i}else Rs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;nn(i),e=!1}else s=pf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),e=!0;if(!e)return i.flags&256?(ci(i),i):(ci(i),null);if((i.flags&128)!==0)throw Error(a(558))}return nn(i),null;case 13:if(l=i.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(f=hr(i),l!==null&&l.dehydrated!==null){if(e===null){if(!f)throw Error(a(318));if(f=i.memoizedState,f=f!==null?f.dehydrated:null,!f)throw Error(a(317));f[gn]=i}else Rs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;nn(i),f=!1}else f=pf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=f),f=!0;if(!f)return i.flags&256?(ci(i),i):(ci(i),null)}return ci(i),(i.flags&128)!==0?(i.lanes=s,i):(s=l!==null,e=e!==null&&e.memoizedState!==null,s&&(l=i.child,f=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(f=l.alternate.memoizedState.cachePool.pool),h=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(h=l.memoizedState.cachePool.pool),h!==f&&(l.flags|=2048)),s!==e&&s&&(i.child.flags|=8192),oc(i,i.updateQueue),nn(i),null);case 4:return wt(),e===null&&Ah(i.stateNode.containerInfo),nn(i),null;case 10:return la(i.type),nn(i),null;case 19:if(j(hn),l=i.memoizedState,l===null)return nn(i),null;if(f=(i.flags&128)!==0,h=l.rendering,h===null)if(f)Oo(l,!1);else{if(fn!==0||e!==null&&(e.flags&128)!==0)for(e=i.child;e!==null;){if(h=Zl(e),h!==null){for(i.flags|=128,Oo(l,!1),e=h.updateQueue,i.updateQueue=e,oc(i,e),i.subtreeFlags=0,e=s,s=i.child;s!==null;)Gm(s,e),s=s.sibling;return yt(hn,hn.current&1|2),Le&&ra(i,l.treeForkCount),i.child}e=e.sibling}l.tail!==null&&ve()>hc&&(i.flags|=128,f=!0,Oo(l,!1),i.lanes=4194304)}else{if(!f)if(e=Zl(h),e!==null){if(i.flags|=128,f=!0,e=e.updateQueue,i.updateQueue=e,oc(i,e),Oo(l,!0),l.tail===null&&l.tailMode==="hidden"&&!h.alternate&&!Le)return nn(i),null}else 2*ve()-l.renderingStartTime>hc&&s!==536870912&&(i.flags|=128,f=!0,Oo(l,!1),i.lanes=4194304);l.isBackwards?(h.sibling=i.child,i.child=h):(e=l.last,e!==null?e.sibling=h:i.child=h,l.last=h)}return l.tail!==null?(e=l.tail,l.rendering=e,l.tail=e.sibling,l.renderingStartTime=ve(),e.sibling=null,s=hn.current,yt(hn,f?s&1|2:s&1),Le&&ra(i,l.treeForkCount),e):(nn(i),null);case 22:case 23:return ci(i),Rf(),l=i.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(i.flags|=8192):l&&(i.flags|=8192),l?(s&536870912)!==0&&(i.flags&128)===0&&(nn(i),i.subtreeFlags&6&&(i.flags|=8192)):nn(i),s=i.updateQueue,s!==null&&oc(i,s.retryQueue),s=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(s=e.memoizedState.cachePool.pool),l=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(l=i.memoizedState.cachePool.pool),l!==s&&(i.flags|=2048),e!==null&&j(Ds),null;case 24:return s=null,e!==null&&(s=e.memoizedState.cache),i.memoizedState.cache!==s&&(i.flags|=2048),la(_n),nn(i),null;case 25:return null;case 30:return null}throw Error(a(156,i.tag))}function lS(e,i){switch(hf(i),i.tag){case 1:return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 3:return la(_n),wt(),e=i.flags,(e&65536)!==0&&(e&128)===0?(i.flags=e&-65537|128,i):null;case 26:case 27:case 5:return Qt(i),null;case 31:if(i.memoizedState!==null){if(ci(i),i.alternate===null)throw Error(a(340));Rs()}return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 13:if(ci(i),e=i.memoizedState,e!==null&&e.dehydrated!==null){if(i.alternate===null)throw Error(a(340));Rs()}return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 19:return j(hn),null;case 4:return wt(),null;case 10:return la(i.type),null;case 22:case 23:return ci(i),Rf(),e!==null&&j(Ds),e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 24:return la(_n),null;case 25:return null;default:return null}}function pg(e,i){switch(hf(i),i.tag){case 3:la(_n),wt();break;case 26:case 27:case 5:Qt(i);break;case 4:wt();break;case 31:i.memoizedState!==null&&ci(i);break;case 13:ci(i);break;case 19:j(hn);break;case 10:la(i.type);break;case 22:case 23:ci(i),Rf(),e!==null&&j(Ds);break;case 24:la(_n)}}function Po(e,i){try{var s=i.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var f=l.next;s=f;do{if((s.tag&e)===e){l=void 0;var h=s.create,M=s.inst;l=h(),M.destroy=l}s=s.next}while(s!==f)}}catch(U){We(i,i.return,U)}}function Za(e,i,s){try{var l=i.updateQueue,f=l!==null?l.lastEffect:null;if(f!==null){var h=f.next;l=h;do{if((l.tag&e)===e){var M=l.inst,U=M.destroy;if(U!==void 0){M.destroy=void 0,f=i;var V=s,at=U;try{at()}catch(_t){We(f,V,_t)}}}l=l.next}while(l!==h)}}catch(_t){We(i,i.return,_t)}}function mg(e){var i=e.updateQueue;if(i!==null){var s=e.stateNode;try{s0(i,s)}catch(l){We(e,e.return,l)}}}function gg(e,i,s){s.props=Ps(e.type,e.memoizedProps),s.state=e.memoizedState;try{s.componentWillUnmount()}catch(l){We(e,i,l)}}function zo(e,i){try{var s=e.ref;if(s!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:l=e.stateNode;break;default:l=e.stateNode}typeof s=="function"?e.refCleanup=s(l):s.current=l}}catch(f){We(e,i,f)}}function qi(e,i){var s=e.ref,l=e.refCleanup;if(s!==null)if(typeof l=="function")try{l()}catch(f){We(e,i,f)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof s=="function")try{s(null)}catch(f){We(e,i,f)}else s.current=null}function vg(e){var i=e.type,s=e.memoizedProps,l=e.stateNode;try{t:switch(i){case"button":case"input":case"select":case"textarea":s.autoFocus&&l.focus();break t;case"img":s.src?l.src=s.src:s.srcSet&&(l.srcset=s.srcSet)}}catch(f){We(e,e.return,f)}}function sh(e,i,s){try{var l=e.stateNode;DS(l,e.type,s,i),l[Un]=i}catch(f){We(e,e.return,f)}}function _g(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&es(e.type)||e.tag===4}function rh(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||_g(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&es(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function oh(e,i,s){var l=e.tag;if(l===5||l===6)e=e.stateNode,i?(s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s).insertBefore(e,i):(i=s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s,i.appendChild(e),s=s._reactRootContainer,s!=null||i.onclick!==null||(i.onclick=ia));else if(l!==4&&(l===27&&es(e.type)&&(s=e.stateNode,i=null),e=e.child,e!==null))for(oh(e,i,s),e=e.sibling;e!==null;)oh(e,i,s),e=e.sibling}function lc(e,i,s){var l=e.tag;if(l===5||l===6)e=e.stateNode,i?s.insertBefore(e,i):s.appendChild(e);else if(l!==4&&(l===27&&es(e.type)&&(s=e.stateNode),e=e.child,e!==null))for(lc(e,i,s),e=e.sibling;e!==null;)lc(e,i,s),e=e.sibling}function xg(e){var i=e.stateNode,s=e.memoizedProps;try{for(var l=e.type,f=i.attributes;f.length;)i.removeAttributeNode(f[0]);Pn(i,l,s),i[gn]=e,i[Un]=s}catch(h){We(e,e.return,h)}}var da=!1,Sn=!1,lh=!1,yg=typeof WeakSet=="function"?WeakSet:Set,wn=null;function cS(e,i){if(e=e.containerInfo,Ch=Cc,e=Lm(e),tf(e)){if("selectionStart"in e)var s={start:e.selectionStart,end:e.selectionEnd};else t:{s=(s=e.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var f=l.anchorOffset,h=l.focusNode;l=l.focusOffset;try{s.nodeType,h.nodeType}catch{s=null;break t}var M=0,U=-1,V=-1,at=0,_t=0,bt=e,ct=null;e:for(;;){for(var ft;bt!==s||f!==0&&bt.nodeType!==3||(U=M+f),bt!==h||l!==0&&bt.nodeType!==3||(V=M+l),bt.nodeType===3&&(M+=bt.nodeValue.length),(ft=bt.firstChild)!==null;)ct=bt,bt=ft;for(;;){if(bt===e)break e;if(ct===s&&++at===f&&(U=M),ct===h&&++_t===l&&(V=M),(ft=bt.nextSibling)!==null)break;bt=ct,ct=bt.parentNode}bt=ft}s=U===-1||V===-1?null:{start:U,end:V}}else s=null}s=s||{start:0,end:0}}else s=null;for(Dh={focusedElem:e,selectionRange:s},Cc=!1,wn=i;wn!==null;)if(i=wn,e=i.child,(i.subtreeFlags&1028)!==0&&e!==null)e.return=i,wn=e;else for(;wn!==null;){switch(i=wn,h=i.alternate,e=i.flags,i.tag){case 0:if((e&4)!==0&&(e=i.updateQueue,e=e!==null?e.events:null,e!==null))for(s=0;s<e.length;s++)f=e[s],f.ref.impl=f.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&h!==null){e=void 0,s=i,f=h.memoizedProps,h=h.memoizedState,l=s.stateNode;try{var Jt=Ps(s.type,f);e=l.getSnapshotBeforeUpdate(Jt,h),l.__reactInternalSnapshotBeforeUpdate=e}catch(fe){We(s,s.return,fe)}}break;case 3:if((e&1024)!==0){if(e=i.stateNode.containerInfo,s=e.nodeType,s===9)Nh(e);else if(s===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Nh(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(a(163))}if(e=i.sibling,e!==null){e.return=i.return,wn=e;break}wn=i.return}}function Sg(e,i,s){var l=s.flags;switch(s.tag){case 0:case 11:case 15:ma(e,s),l&4&&Po(5,s);break;case 1:if(ma(e,s),l&4)if(e=s.stateNode,i===null)try{e.componentDidMount()}catch(M){We(s,s.return,M)}else{var f=Ps(s.type,i.memoizedProps);i=i.memoizedState;try{e.componentDidUpdate(f,i,e.__reactInternalSnapshotBeforeUpdate)}catch(M){We(s,s.return,M)}}l&64&&mg(s),l&512&&zo(s,s.return);break;case 3:if(ma(e,s),l&64&&(e=s.updateQueue,e!==null)){if(i=null,s.child!==null)switch(s.child.tag){case 27:case 5:i=s.child.stateNode;break;case 1:i=s.child.stateNode}try{s0(e,i)}catch(M){We(s,s.return,M)}}break;case 27:i===null&&l&4&&xg(s);case 26:case 5:ma(e,s),i===null&&l&4&&vg(s),l&512&&zo(s,s.return);break;case 12:ma(e,s);break;case 31:ma(e,s),l&4&&bg(e,s);break;case 13:ma(e,s),l&4&&Tg(e,s),l&64&&(e=s.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(s=_S.bind(null,s),BS(e,s))));break;case 22:if(l=s.memoizedState!==null||da,!l){i=i!==null&&i.memoizedState!==null||Sn,f=da;var h=Sn;da=l,(Sn=i)&&!h?ga(e,s,(s.subtreeFlags&8772)!==0):ma(e,s),da=f,Sn=h}break;case 30:break;default:ma(e,s)}}function Mg(e){var i=e.alternate;i!==null&&(e.alternate=null,Mg(i)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(i=e.stateNode,i!==null&&Pa(i)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var on=null,Jn=!1;function pa(e,i,s){for(s=s.child;s!==null;)Eg(e,i,s),s=s.sibling}function Eg(e,i,s){if(gt&&typeof gt.onCommitFiberUnmount=="function")try{gt.onCommitFiberUnmount(ht,s)}catch{}switch(s.tag){case 26:Sn||qi(s,i),pa(e,i,s),s.memoizedState?s.memoizedState.count--:s.stateNode&&(s=s.stateNode,s.parentNode.removeChild(s));break;case 27:Sn||qi(s,i);var l=on,f=Jn;es(s.type)&&(on=s.stateNode,Jn=!1),pa(e,i,s),Wo(s.stateNode),on=l,Jn=f;break;case 5:Sn||qi(s,i);case 6:if(l=on,f=Jn,on=null,pa(e,i,s),on=l,Jn=f,on!==null)if(Jn)try{(on.nodeType===9?on.body:on.nodeName==="HTML"?on.ownerDocument.body:on).removeChild(s.stateNode)}catch(h){We(s,i,h)}else try{on.removeChild(s.stateNode)}catch(h){We(s,i,h)}break;case 18:on!==null&&(Jn?(e=on,mv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,s.stateNode),Nr(e)):mv(on,s.stateNode));break;case 4:l=on,f=Jn,on=s.stateNode.containerInfo,Jn=!0,pa(e,i,s),on=l,Jn=f;break;case 0:case 11:case 14:case 15:Za(2,s,i),Sn||Za(4,s,i),pa(e,i,s);break;case 1:Sn||(qi(s,i),l=s.stateNode,typeof l.componentWillUnmount=="function"&&gg(s,i,l)),pa(e,i,s);break;case 21:pa(e,i,s);break;case 22:Sn=(l=Sn)||s.memoizedState!==null,pa(e,i,s),Sn=l;break;default:pa(e,i,s)}}function bg(e,i){if(i.memoizedState===null&&(e=i.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Nr(e)}catch(s){We(i,i.return,s)}}}function Tg(e,i){if(i.memoizedState===null&&(e=i.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Nr(e)}catch(s){We(i,i.return,s)}}function uS(e){switch(e.tag){case 31:case 13:case 19:var i=e.stateNode;return i===null&&(i=e.stateNode=new yg),i;case 22:return e=e.stateNode,i=e._retryCache,i===null&&(i=e._retryCache=new yg),i;default:throw Error(a(435,e.tag))}}function cc(e,i){var s=uS(e);i.forEach(function(l){if(!s.has(l)){s.add(l);var f=xS.bind(null,e,l);l.then(f,f)}})}function Qn(e,i){var s=i.deletions;if(s!==null)for(var l=0;l<s.length;l++){var f=s[l],h=e,M=i,U=M;t:for(;U!==null;){switch(U.tag){case 27:if(es(U.type)){on=U.stateNode,Jn=!1;break t}break;case 5:on=U.stateNode,Jn=!1;break t;case 3:case 4:on=U.stateNode.containerInfo,Jn=!0;break t}U=U.return}if(on===null)throw Error(a(160));Eg(h,M,f),on=null,Jn=!1,h=f.alternate,h!==null&&(h.return=null),f.return=null}if(i.subtreeFlags&13886)for(i=i.child;i!==null;)Ag(i,e),i=i.sibling}var Li=null;function Ag(e,i){var s=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Qn(i,e),jn(e),l&4&&(Za(3,e,e.return),Po(3,e),Za(5,e,e.return));break;case 1:Qn(i,e),jn(e),l&512&&(Sn||s===null||qi(s,s.return)),l&64&&da&&(e=e.updateQueue,e!==null&&(l=e.callbacks,l!==null&&(s=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=s===null?l:s.concat(l))));break;case 26:var f=Li;if(Qn(i,e),jn(e),l&512&&(Sn||s===null||qi(s,s.return)),l&4){var h=s!==null?s.memoizedState:null;if(l=e.memoizedState,s===null)if(l===null)if(e.stateNode===null){t:{l=e.type,s=e.memoizedProps,f=f.ownerDocument||f;e:switch(l){case"title":h=f.getElementsByTagName("title")[0],(!h||h[Oa]||h[gn]||h.namespaceURI==="http://www.w3.org/2000/svg"||h.hasAttribute("itemprop"))&&(h=f.createElement(l),f.head.insertBefore(h,f.querySelector("head > title"))),Pn(h,l,s),h[gn]=e,vn(h),l=h;break t;case"link":var M=Av("link","href",f).get(l+(s.href||""));if(M){for(var U=0;U<M.length;U++)if(h=M[U],h.getAttribute("href")===(s.href==null||s.href===""?null:s.href)&&h.getAttribute("rel")===(s.rel==null?null:s.rel)&&h.getAttribute("title")===(s.title==null?null:s.title)&&h.getAttribute("crossorigin")===(s.crossOrigin==null?null:s.crossOrigin)){M.splice(U,1);break e}}h=f.createElement(l),Pn(h,l,s),f.head.appendChild(h);break;case"meta":if(M=Av("meta","content",f).get(l+(s.content||""))){for(U=0;U<M.length;U++)if(h=M[U],h.getAttribute("content")===(s.content==null?null:""+s.content)&&h.getAttribute("name")===(s.name==null?null:s.name)&&h.getAttribute("property")===(s.property==null?null:s.property)&&h.getAttribute("http-equiv")===(s.httpEquiv==null?null:s.httpEquiv)&&h.getAttribute("charset")===(s.charSet==null?null:s.charSet)){M.splice(U,1);break e}}h=f.createElement(l),Pn(h,l,s),f.head.appendChild(h);break;default:throw Error(a(468,l))}h[gn]=e,vn(h),l=h}e.stateNode=l}else Rv(f,e.type,e.stateNode);else e.stateNode=Tv(f,l,e.memoizedProps);else h!==l?(h===null?s.stateNode!==null&&(s=s.stateNode,s.parentNode.removeChild(s)):h.count--,l===null?Rv(f,e.type,e.stateNode):Tv(f,l,e.memoizedProps)):l===null&&e.stateNode!==null&&sh(e,e.memoizedProps,s.memoizedProps)}break;case 27:Qn(i,e),jn(e),l&512&&(Sn||s===null||qi(s,s.return)),s!==null&&l&4&&sh(e,e.memoizedProps,s.memoizedProps);break;case 5:if(Qn(i,e),jn(e),l&512&&(Sn||s===null||qi(s,s.return)),e.flags&32){f=e.stateNode;try{si(f,"")}catch(Jt){We(e,e.return,Jt)}}l&4&&e.stateNode!=null&&(f=e.memoizedProps,sh(e,f,s!==null?s.memoizedProps:f)),l&1024&&(lh=!0);break;case 6:if(Qn(i,e),jn(e),l&4){if(e.stateNode===null)throw Error(a(162));l=e.memoizedProps,s=e.stateNode;try{s.nodeValue=l}catch(Jt){We(e,e.return,Jt)}}break;case 3:if(Tc=null,f=Li,Li=Ec(i.containerInfo),Qn(i,e),Li=f,jn(e),l&4&&s!==null&&s.memoizedState.isDehydrated)try{Nr(i.containerInfo)}catch(Jt){We(e,e.return,Jt)}lh&&(lh=!1,Rg(e));break;case 4:l=Li,Li=Ec(e.stateNode.containerInfo),Qn(i,e),jn(e),Li=l;break;case 12:Qn(i,e),jn(e);break;case 31:Qn(i,e),jn(e),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,cc(e,l)));break;case 13:Qn(i,e),jn(e),e.child.flags&8192&&e.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(fc=ve()),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,cc(e,l)));break;case 22:f=e.memoizedState!==null;var V=s!==null&&s.memoizedState!==null,at=da,_t=Sn;if(da=at||f,Sn=_t||V,Qn(i,e),Sn=_t,da=at,jn(e),l&8192)t:for(i=e.stateNode,i._visibility=f?i._visibility&-2:i._visibility|1,f&&(s===null||V||da||Sn||zs(e)),s=null,i=e;;){if(i.tag===5||i.tag===26){if(s===null){V=s=i;try{if(h=V.stateNode,f)M=h.style,typeof M.setProperty=="function"?M.setProperty("display","none","important"):M.display="none";else{U=V.stateNode;var bt=V.memoizedProps.style,ct=bt!=null&&bt.hasOwnProperty("display")?bt.display:null;U.style.display=ct==null||typeof ct=="boolean"?"":(""+ct).trim()}}catch(Jt){We(V,V.return,Jt)}}}else if(i.tag===6){if(s===null){V=i;try{V.stateNode.nodeValue=f?"":V.memoizedProps}catch(Jt){We(V,V.return,Jt)}}}else if(i.tag===18){if(s===null){V=i;try{var ft=V.stateNode;f?gv(ft,!0):gv(V.stateNode,!1)}catch(Jt){We(V,V.return,Jt)}}}else if((i.tag!==22&&i.tag!==23||i.memoizedState===null||i===e)&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break t;for(;i.sibling===null;){if(i.return===null||i.return===e)break t;s===i&&(s=null),i=i.return}s===i&&(s=null),i.sibling.return=i.return,i=i.sibling}l&4&&(l=e.updateQueue,l!==null&&(s=l.retryQueue,s!==null&&(l.retryQueue=null,cc(e,s))));break;case 19:Qn(i,e),jn(e),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,cc(e,l)));break;case 30:break;case 21:break;default:Qn(i,e),jn(e)}}function jn(e){var i=e.flags;if(i&2){try{for(var s,l=e.return;l!==null;){if(_g(l)){s=l;break}l=l.return}if(s==null)throw Error(a(160));switch(s.tag){case 27:var f=s.stateNode,h=rh(e);lc(e,h,f);break;case 5:var M=s.stateNode;s.flags&32&&(si(M,""),s.flags&=-33);var U=rh(e);lc(e,U,M);break;case 3:case 4:var V=s.stateNode.containerInfo,at=rh(e);oh(e,at,V);break;default:throw Error(a(161))}}catch(_t){We(e,e.return,_t)}e.flags&=-3}i&4096&&(e.flags&=-4097)}function Rg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var i=e;Rg(i),i.tag===5&&i.flags&1024&&i.stateNode.reset(),e=e.sibling}}function ma(e,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)Sg(e,i.alternate,i),i=i.sibling}function zs(e){for(e=e.child;e!==null;){var i=e;switch(i.tag){case 0:case 11:case 14:case 15:Za(4,i,i.return),zs(i);break;case 1:qi(i,i.return);var s=i.stateNode;typeof s.componentWillUnmount=="function"&&gg(i,i.return,s),zs(i);break;case 27:Wo(i.stateNode);case 26:case 5:qi(i,i.return),zs(i);break;case 22:i.memoizedState===null&&zs(i);break;case 30:zs(i);break;default:zs(i)}e=e.sibling}}function ga(e,i,s){for(s=s&&(i.subtreeFlags&8772)!==0,i=i.child;i!==null;){var l=i.alternate,f=e,h=i,M=h.flags;switch(h.tag){case 0:case 11:case 15:ga(f,h,s),Po(4,h);break;case 1:if(ga(f,h,s),l=h,f=l.stateNode,typeof f.componentDidMount=="function")try{f.componentDidMount()}catch(at){We(l,l.return,at)}if(l=h,f=l.updateQueue,f!==null){var U=l.stateNode;try{var V=f.shared.hiddenCallbacks;if(V!==null)for(f.shared.hiddenCallbacks=null,f=0;f<V.length;f++)a0(V[f],U)}catch(at){We(l,l.return,at)}}s&&M&64&&mg(h),zo(h,h.return);break;case 27:xg(h);case 26:case 5:ga(f,h,s),s&&l===null&&M&4&&vg(h),zo(h,h.return);break;case 12:ga(f,h,s);break;case 31:ga(f,h,s),s&&M&4&&bg(f,h);break;case 13:ga(f,h,s),s&&M&4&&Tg(f,h);break;case 22:h.memoizedState===null&&ga(f,h,s),zo(h,h.return);break;case 30:break;default:ga(f,h,s)}i=i.sibling}}function ch(e,i){var s=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(s=e.memoizedState.cachePool.pool),e=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(e=i.memoizedState.cachePool.pool),e!==s&&(e!=null&&e.refCount++,s!=null&&Mo(s))}function uh(e,i){e=null,i.alternate!==null&&(e=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==e&&(i.refCount++,e!=null&&Mo(e))}function Ni(e,i,s,l){if(i.subtreeFlags&10256)for(i=i.child;i!==null;)wg(e,i,s,l),i=i.sibling}function wg(e,i,s,l){var f=i.flags;switch(i.tag){case 0:case 11:case 15:Ni(e,i,s,l),f&2048&&Po(9,i);break;case 1:Ni(e,i,s,l);break;case 3:Ni(e,i,s,l),f&2048&&(e=null,i.alternate!==null&&(e=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==e&&(i.refCount++,e!=null&&Mo(e)));break;case 12:if(f&2048){Ni(e,i,s,l),e=i.stateNode;try{var h=i.memoizedProps,M=h.id,U=h.onPostCommit;typeof U=="function"&&U(M,i.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(V){We(i,i.return,V)}}else Ni(e,i,s,l);break;case 31:Ni(e,i,s,l);break;case 13:Ni(e,i,s,l);break;case 23:break;case 22:h=i.stateNode,M=i.alternate,i.memoizedState!==null?h._visibility&2?Ni(e,i,s,l):Io(e,i):h._visibility&2?Ni(e,i,s,l):(h._visibility|=2,Mr(e,i,s,l,(i.subtreeFlags&10256)!==0||!1)),f&2048&&ch(M,i);break;case 24:Ni(e,i,s,l),f&2048&&uh(i.alternate,i);break;default:Ni(e,i,s,l)}}function Mr(e,i,s,l,f){for(f=f&&((i.subtreeFlags&10256)!==0||!1),i=i.child;i!==null;){var h=e,M=i,U=s,V=l,at=M.flags;switch(M.tag){case 0:case 11:case 15:Mr(h,M,U,V,f),Po(8,M);break;case 23:break;case 22:var _t=M.stateNode;M.memoizedState!==null?_t._visibility&2?Mr(h,M,U,V,f):Io(h,M):(_t._visibility|=2,Mr(h,M,U,V,f)),f&&at&2048&&ch(M.alternate,M);break;case 24:Mr(h,M,U,V,f),f&&at&2048&&uh(M.alternate,M);break;default:Mr(h,M,U,V,f)}i=i.sibling}}function Io(e,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var s=e,l=i,f=l.flags;switch(l.tag){case 22:Io(s,l),f&2048&&ch(l.alternate,l);break;case 24:Io(s,l),f&2048&&uh(l.alternate,l);break;default:Io(s,l)}i=i.sibling}}var Bo=8192;function Er(e,i,s){if(e.subtreeFlags&Bo)for(e=e.child;e!==null;)Cg(e,i,s),e=e.sibling}function Cg(e,i,s){switch(e.tag){case 26:Er(e,i,s),e.flags&Bo&&e.memoizedState!==null&&JS(s,Li,e.memoizedState,e.memoizedProps);break;case 5:Er(e,i,s);break;case 3:case 4:var l=Li;Li=Ec(e.stateNode.containerInfo),Er(e,i,s),Li=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=Bo,Bo=16777216,Er(e,i,s),Bo=l):Er(e,i,s));break;default:Er(e,i,s)}}function Dg(e){var i=e.alternate;if(i!==null&&(e=i.child,e!==null)){i.child=null;do i=e.sibling,e.sibling=null,e=i;while(e!==null)}}function Fo(e){var i=e.deletions;if((e.flags&16)!==0){if(i!==null)for(var s=0;s<i.length;s++){var l=i[s];wn=l,Lg(l,e)}Dg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Ug(e),e=e.sibling}function Ug(e){switch(e.tag){case 0:case 11:case 15:Fo(e),e.flags&2048&&Za(9,e,e.return);break;case 3:Fo(e);break;case 12:Fo(e);break;case 22:var i=e.stateNode;e.memoizedState!==null&&i._visibility&2&&(e.return===null||e.return.tag!==13)?(i._visibility&=-3,uc(e)):Fo(e);break;default:Fo(e)}}function uc(e){var i=e.deletions;if((e.flags&16)!==0){if(i!==null)for(var s=0;s<i.length;s++){var l=i[s];wn=l,Lg(l,e)}Dg(e)}for(e=e.child;e!==null;){switch(i=e,i.tag){case 0:case 11:case 15:Za(8,i,i.return),uc(i);break;case 22:s=i.stateNode,s._visibility&2&&(s._visibility&=-3,uc(i));break;default:uc(i)}e=e.sibling}}function Lg(e,i){for(;wn!==null;){var s=wn;switch(s.tag){case 0:case 11:case 15:Za(8,s,i);break;case 23:case 22:if(s.memoizedState!==null&&s.memoizedState.cachePool!==null){var l=s.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Mo(s.memoizedState.cache)}if(l=s.child,l!==null)l.return=s,wn=l;else t:for(s=e;wn!==null;){l=wn;var f=l.sibling,h=l.return;if(Mg(l),l===s){wn=null;break t}if(f!==null){f.return=h,wn=f;break t}wn=h}}}var fS={getCacheForType:function(e){var i=Nn(_n),s=i.data.get(e);return s===void 0&&(s=e(),i.data.set(e,s)),s},cacheSignal:function(){return Nn(_n).controller.signal}},hS=typeof WeakMap=="function"?WeakMap:Map,Be=0,$e=null,Re=null,Ce=0,Xe=0,ui=null,Ka=!1,br=!1,fh=!1,va=0,fn=0,Ja=0,Is=0,hh=0,fi=0,Tr=0,Ho=null,$n=null,dh=!1,fc=0,Ng=0,hc=1/0,dc=null,Qa=null,Tn=0,ja=null,Ar=null,_a=0,ph=0,mh=null,Og=null,Go=0,gh=null;function hi(){return(Be&2)!==0&&Ce!==0?Ce&-Ce:B.T!==null?Mh():co()}function Pg(){if(fi===0)if((Ce&536870912)===0||Le){var e=de;de<<=1,(de&3932160)===0&&(de=262144),fi=e}else fi=536870912;return e=li.current,e!==null&&(e.flags|=32),fi}function ti(e,i,s){(e===$e&&(Xe===2||Xe===9)||e.cancelPendingCommit!==null)&&(Rr(e,0),$a(e,Ce,fi,!1)),Yt(e,s),((Be&2)===0||e!==$e)&&(e===$e&&((Be&2)===0&&(Is|=s),fn===4&&$a(e,Ce,fi,!1)),Yi(e))}function zg(e,i,s){if((Be&6)!==0)throw Error(a(327));var l=!s&&(i&127)===0&&(i&e.expiredLanes)===0||Pt(e,i),f=l?mS(e,i):_h(e,i,!0),h=l;do{if(f===0){br&&!l&&$a(e,i,0,!1);break}else{if(s=e.current.alternate,h&&!dS(s)){f=_h(e,i,!1),h=!1;continue}if(f===2){if(h=i,e.errorRecoveryDisabledLanes&h)var M=0;else M=e.pendingLanes&-536870913,M=M!==0?M:M&536870912?536870912:0;if(M!==0){i=M;t:{var U=e;f=Ho;var V=U.current.memoizedState.isDehydrated;if(V&&(Rr(U,M).flags|=256),M=_h(U,M,!1),M!==2){if(fh&&!V){U.errorRecoveryDisabledLanes|=h,Is|=h,f=4;break t}h=$n,$n=f,h!==null&&($n===null?$n=h:$n.push.apply($n,h))}f=M}if(h=!1,f!==2)continue}}if(f===1){Rr(e,0),$a(e,i,0,!0);break}t:{switch(l=e,h=f,h){case 0:case 1:throw Error(a(345));case 4:if((i&4194048)!==i)break;case 6:$a(l,i,fi,!Ka);break t;case 2:$n=null;break;case 3:case 5:break;default:throw Error(a(329))}if((i&62914560)===i&&(f=fc+300-ve(),10<f)){if($a(l,i,fi,!Ka),xt(l,0,!0)!==0)break t;_a=i,l.timeoutHandle=dv(Ig.bind(null,l,s,$n,dc,dh,i,fi,Is,Tr,Ka,h,"Throttled",-0,0),f);break t}Ig(l,s,$n,dc,dh,i,fi,Is,Tr,Ka,h,null,-0,0)}}break}while(!0);Yi(e)}function Ig(e,i,s,l,f,h,M,U,V,at,_t,bt,ct,ft){if(e.timeoutHandle=-1,bt=i.subtreeFlags,bt&8192||(bt&16785408)===16785408){bt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ia},Cg(i,h,bt);var Jt=(h&62914560)===h?fc-ve():(h&4194048)===h?Ng-ve():0;if(Jt=QS(bt,Jt),Jt!==null){_a=h,e.cancelPendingCommit=Jt(Wg.bind(null,e,i,h,s,l,f,M,U,V,_t,bt,null,ct,ft)),$a(e,h,M,!at);return}}Wg(e,i,h,s,l,f,M,U,V)}function dS(e){for(var i=e;;){var s=i.tag;if((s===0||s===11||s===15)&&i.flags&16384&&(s=i.updateQueue,s!==null&&(s=s.stores,s!==null)))for(var l=0;l<s.length;l++){var f=s[l],h=f.getSnapshot;f=f.value;try{if(!ri(h(),f))return!1}catch{return!1}}if(s=i.child,i.subtreeFlags&16384&&s!==null)s.return=i,i=s;else{if(i===e)break;for(;i.sibling===null;){if(i.return===null||i.return===e)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function $a(e,i,s,l){i&=~hh,i&=~Is,e.suspendedLanes|=i,e.pingedLanes&=~i,l&&(e.warmLanes|=i),l=e.expirationTimes;for(var f=i;0<f;){var h=31-Xt(f),M=1<<h;l[h]=-1,f&=~M}s!==0&&He(e,s,i)}function pc(){return(Be&6)===0?(Vo(0),!1):!0}function vh(){if(Re!==null){if(Xe===0)var e=Re.return;else e=Re,oa=ws=null,Nf(e),vr=null,bo=0,e=Re;for(;e!==null;)pg(e.alternate,e),e=e.return;Re=null}}function Rr(e,i){var s=e.timeoutHandle;s!==-1&&(e.timeoutHandle=-1,NS(s)),s=e.cancelPendingCommit,s!==null&&(e.cancelPendingCommit=null,s()),_a=0,vh(),$e=e,Re=s=sa(e.current,null),Ce=i,Xe=0,ui=null,Ka=!1,br=Pt(e,i),fh=!1,Tr=fi=hh=Is=Ja=fn=0,$n=Ho=null,dh=!1,(i&8)!==0&&(i|=i&32);var l=e.entangledLanes;if(l!==0)for(e=e.entanglements,l&=i;0<l;){var f=31-Xt(l),h=1<<f;i|=e[f],l&=~h}return va=i,Pl(),s}function Bg(e,i){xe=null,B.H=Lo,i===gr||i===kl?(i=t0(),Xe=3):i===Sf?(i=t0(),Xe=4):Xe=i===Kf?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,ui=i,Re===null&&(fn=1,ic(e,_i(i,e.current)))}function Fg(){var e=li.current;return e===null?!0:(Ce&4194048)===Ce?Mi===null:(Ce&62914560)===Ce||(Ce&536870912)!==0?e===Mi:!1}function Hg(){var e=B.H;return B.H=Lo,e===null?Lo:e}function Gg(){var e=B.A;return B.A=fS,e}function mc(){fn=4,Ka||(Ce&4194048)!==Ce&&li.current!==null||(br=!0),(Ja&134217727)===0&&(Is&134217727)===0||$e===null||$a($e,Ce,fi,!1)}function _h(e,i,s){var l=Be;Be|=2;var f=Hg(),h=Gg();($e!==e||Ce!==i)&&(dc=null,Rr(e,i)),i=!1;var M=fn;t:do try{if(Xe!==0&&Re!==null){var U=Re,V=ui;switch(Xe){case 8:vh(),M=6;break t;case 3:case 2:case 9:case 6:li.current===null&&(i=!0);var at=Xe;if(Xe=0,ui=null,wr(e,U,V,at),s&&br){M=0;break t}break;default:at=Xe,Xe=0,ui=null,wr(e,U,V,at)}}pS(),M=fn;break}catch(_t){Bg(e,_t)}while(!0);return i&&e.shellSuspendCounter++,oa=ws=null,Be=l,B.H=f,B.A=h,Re===null&&($e=null,Ce=0,Pl()),M}function pS(){for(;Re!==null;)Vg(Re)}function mS(e,i){var s=Be;Be|=2;var l=Hg(),f=Gg();$e!==e||Ce!==i?(dc=null,hc=ve()+500,Rr(e,i)):br=Pt(e,i);t:do try{if(Xe!==0&&Re!==null){i=Re;var h=ui;e:switch(Xe){case 1:Xe=0,ui=null,wr(e,i,h,1);break;case 2:case 9:if(jm(h)){Xe=0,ui=null,kg(i);break}i=function(){Xe!==2&&Xe!==9||$e!==e||(Xe=7),Yi(e)},h.then(i,i);break t;case 3:Xe=7;break t;case 4:Xe=5;break t;case 7:jm(h)?(Xe=0,ui=null,kg(i)):(Xe=0,ui=null,wr(e,i,h,7));break;case 5:var M=null;switch(Re.tag){case 26:M=Re.memoizedState;case 5:case 27:var U=Re;if(M?wv(M):U.stateNode.complete){Xe=0,ui=null;var V=U.sibling;if(V!==null)Re=V;else{var at=U.return;at!==null?(Re=at,gc(at)):Re=null}break e}}Xe=0,ui=null,wr(e,i,h,5);break;case 6:Xe=0,ui=null,wr(e,i,h,6);break;case 8:vh(),fn=6;break t;default:throw Error(a(462))}}gS();break}catch(_t){Bg(e,_t)}while(!0);return oa=ws=null,B.H=l,B.A=f,Be=s,Re!==null?0:($e=null,Ce=0,Pl(),fn)}function gS(){for(;Re!==null&&!pe();)Vg(Re)}function Vg(e){var i=hg(e.alternate,e,va);e.memoizedProps=e.pendingProps,i===null?gc(e):Re=i}function kg(e){var i=e,s=i.alternate;switch(i.tag){case 15:case 0:i=rg(s,i,i.pendingProps,i.type,void 0,Ce);break;case 11:i=rg(s,i,i.pendingProps,i.type.render,i.ref,Ce);break;case 5:Nf(i);default:pg(s,i),i=Re=Gm(i,va),i=hg(s,i,va)}e.memoizedProps=e.pendingProps,i===null?gc(e):Re=i}function wr(e,i,s,l){oa=ws=null,Nf(i),vr=null,bo=0;var f=i.return;try{if(aS(e,f,i,s,Ce)){fn=1,ic(e,_i(s,e.current)),Re=null;return}}catch(h){if(f!==null)throw Re=f,h;fn=1,ic(e,_i(s,e.current)),Re=null;return}i.flags&32768?(Le||l===1?e=!0:br||(Ce&536870912)!==0?e=!1:(Ka=e=!0,(l===2||l===9||l===3||l===6)&&(l=li.current,l!==null&&l.tag===13&&(l.flags|=16384))),Xg(i,e)):gc(i)}function gc(e){var i=e;do{if((i.flags&32768)!==0){Xg(i,Ka);return}e=i.return;var s=oS(i.alternate,i,va);if(s!==null){Re=s;return}if(i=i.sibling,i!==null){Re=i;return}Re=i=e}while(i!==null);fn===0&&(fn=5)}function Xg(e,i){do{var s=lS(e.alternate,e);if(s!==null){s.flags&=32767,Re=s;return}if(s=e.return,s!==null&&(s.flags|=32768,s.subtreeFlags=0,s.deletions=null),!i&&(e=e.sibling,e!==null)){Re=e;return}Re=e=s}while(e!==null);fn=6,Re=null}function Wg(e,i,s,l,f,h,M,U,V){e.cancelPendingCommit=null;do vc();while(Tn!==0);if((Be&6)!==0)throw Error(a(327));if(i!==null){if(i===e.current)throw Error(a(177));if(h=i.lanes|i.childLanes,h|=rf,an(e,s,h,M,U,V),e===$e&&(Re=$e=null,Ce=0),Ar=i,ja=e,_a=s,ph=h,mh=f,Og=l,(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,yS(tt,function(){return Jg(),null})):(e.callbackNode=null,e.callbackPriority=0),l=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||l){l=B.T,B.T=null,f=F.p,F.p=2,M=Be,Be|=4;try{cS(e,i,s)}finally{Be=M,F.p=f,B.T=l}}Tn=1,qg(),Yg(),Zg()}}function qg(){if(Tn===1){Tn=0;var e=ja,i=Ar,s=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||s){s=B.T,B.T=null;var l=F.p;F.p=2;var f=Be;Be|=4;try{Ag(i,e);var h=Dh,M=Lm(e.containerInfo),U=h.focusedElem,V=h.selectionRange;if(M!==U&&U&&U.ownerDocument&&Um(U.ownerDocument.documentElement,U)){if(V!==null&&tf(U)){var at=V.start,_t=V.end;if(_t===void 0&&(_t=at),"selectionStart"in U)U.selectionStart=at,U.selectionEnd=Math.min(_t,U.value.length);else{var bt=U.ownerDocument||document,ct=bt&&bt.defaultView||window;if(ct.getSelection){var ft=ct.getSelection(),Jt=U.textContent.length,fe=Math.min(V.start,Jt),Ke=V.end===void 0?fe:Math.min(V.end,Jt);!ft.extend&&fe>Ke&&(M=Ke,Ke=fe,fe=M);var $=Dm(U,fe),q=Dm(U,Ke);if($&&q&&(ft.rangeCount!==1||ft.anchorNode!==$.node||ft.anchorOffset!==$.offset||ft.focusNode!==q.node||ft.focusOffset!==q.offset)){var it=bt.createRange();it.setStart($.node,$.offset),ft.removeAllRanges(),fe>Ke?(ft.addRange(it),ft.extend(q.node,q.offset)):(it.setEnd(q.node,q.offset),ft.addRange(it))}}}}for(bt=[],ft=U;ft=ft.parentNode;)ft.nodeType===1&&bt.push({element:ft,left:ft.scrollLeft,top:ft.scrollTop});for(typeof U.focus=="function"&&U.focus(),U=0;U<bt.length;U++){var Mt=bt[U];Mt.element.scrollLeft=Mt.left,Mt.element.scrollTop=Mt.top}}Cc=!!Ch,Dh=Ch=null}finally{Be=f,F.p=l,B.T=s}}e.current=i,Tn=2}}function Yg(){if(Tn===2){Tn=0;var e=ja,i=Ar,s=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||s){s=B.T,B.T=null;var l=F.p;F.p=2;var f=Be;Be|=4;try{Sg(e,i.alternate,i)}finally{Be=f,F.p=l,B.T=s}}Tn=3}}function Zg(){if(Tn===4||Tn===3){Tn=0,W();var e=ja,i=Ar,s=_a,l=Og;(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?Tn=5:(Tn=0,Ar=ja=null,Kg(e,e.pendingLanes));var f=e.pendingLanes;if(f===0&&(Qa=null),lo(s),i=i.stateNode,gt&&typeof gt.onCommitFiberRoot=="function")try{gt.onCommitFiberRoot(ht,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=B.T,f=F.p,F.p=2,B.T=null;try{for(var h=e.onRecoverableError,M=0;M<l.length;M++){var U=l[M];h(U.value,{componentStack:U.stack})}}finally{B.T=i,F.p=f}}(_a&3)!==0&&vc(),Yi(e),f=e.pendingLanes,(s&261930)!==0&&(f&42)!==0?e===gh?Go++:(Go=0,gh=e):Go=0,Vo(0)}}function Kg(e,i){(e.pooledCacheLanes&=i)===0&&(i=e.pooledCache,i!=null&&(e.pooledCache=null,Mo(i)))}function vc(){return qg(),Yg(),Zg(),Jg()}function Jg(){if(Tn!==5)return!1;var e=ja,i=ph;ph=0;var s=lo(_a),l=B.T,f=F.p;try{F.p=32>s?32:s,B.T=null,s=mh,mh=null;var h=ja,M=_a;if(Tn=0,Ar=ja=null,_a=0,(Be&6)!==0)throw Error(a(331));var U=Be;if(Be|=4,Ug(h.current),wg(h,h.current,M,s),Be=U,Vo(0,!1),gt&&typeof gt.onPostCommitFiberRoot=="function")try{gt.onPostCommitFiberRoot(ht,h)}catch{}return!0}finally{F.p=f,B.T=l,Kg(e,i)}}function Qg(e,i,s){i=_i(s,i),i=Zf(e.stateNode,i,2),e=Wa(e,i,2),e!==null&&(Yt(e,2),Yi(e))}function We(e,i,s){if(e.tag===3)Qg(e,e,s);else for(;i!==null;){if(i.tag===3){Qg(i,e,s);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Qa===null||!Qa.has(l))){e=_i(s,e),s=j0(2),l=Wa(i,s,2),l!==null&&($0(s,l,i,e),Yt(l,2),Yi(l));break}}i=i.return}}function xh(e,i,s){var l=e.pingCache;if(l===null){l=e.pingCache=new hS;var f=new Set;l.set(i,f)}else f=l.get(i),f===void 0&&(f=new Set,l.set(i,f));f.has(s)||(fh=!0,f.add(s),e=vS.bind(null,e,i,s),i.then(e,e))}function vS(e,i,s){var l=e.pingCache;l!==null&&l.delete(i),e.pingedLanes|=e.suspendedLanes&s,e.warmLanes&=~s,$e===e&&(Ce&s)===s&&(fn===4||fn===3&&(Ce&62914560)===Ce&&300>ve()-fc?(Be&2)===0&&Rr(e,0):hh|=s,Tr===Ce&&(Tr=0)),Yi(e)}function jg(e,i){i===0&&(i=Tt()),e=Ts(e,i),e!==null&&(Yt(e,i),Yi(e))}function _S(e){var i=e.memoizedState,s=0;i!==null&&(s=i.retryLane),jg(e,s)}function xS(e,i){var s=0;switch(e.tag){case 31:case 13:var l=e.stateNode,f=e.memoizedState;f!==null&&(s=f.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(a(314))}l!==null&&l.delete(i),jg(e,s)}function yS(e,i){return ee(e,i)}var _c=null,Cr=null,yh=!1,xc=!1,Sh=!1,ts=0;function Yi(e){e!==Cr&&e.next===null&&(Cr===null?_c=Cr=e:Cr=Cr.next=e),xc=!0,yh||(yh=!0,MS())}function Vo(e,i){if(!Sh&&xc){Sh=!0;do for(var s=!1,l=_c;l!==null;){if(e!==0){var f=l.pendingLanes;if(f===0)var h=0;else{var M=l.suspendedLanes,U=l.pingedLanes;h=(1<<31-Xt(42|e)+1)-1,h&=f&~(M&~U),h=h&201326741?h&201326741|1:h?h|2:0}h!==0&&(s=!0,nv(l,h))}else h=Ce,h=xt(l,l===$e?h:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(h&3)===0||Pt(l,h)||(s=!0,nv(l,h));l=l.next}while(s);Sh=!1}}function SS(){$g()}function $g(){xc=yh=!1;var e=0;ts!==0&&LS()&&(e=ts);for(var i=ve(),s=null,l=_c;l!==null;){var f=l.next,h=tv(l,i);h===0?(l.next=null,s===null?_c=f:s.next=f,f===null&&(Cr=s)):(s=l,(e!==0||(h&3)!==0)&&(xc=!0)),l=f}Tn!==0&&Tn!==5||Vo(e),ts!==0&&(ts=0)}function tv(e,i){for(var s=e.suspendedLanes,l=e.pingedLanes,f=e.expirationTimes,h=e.pendingLanes&-62914561;0<h;){var M=31-Xt(h),U=1<<M,V=f[M];V===-1?((U&s)===0||(U&l)!==0)&&(f[M]=kt(U,i)):V<=i&&(e.expiredLanes|=U),h&=~U}if(i=$e,s=Ce,s=xt(e,e===i?s:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,s===0||e===i&&(Xe===2||Xe===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&ue(l),e.callbackNode=null,e.callbackPriority=0;if((s&3)===0||Pt(e,s)){if(i=s&-s,i===e.callbackPriority)return i;switch(l!==null&&ue(l),lo(s)){case 2:case 8:s=T;break;case 32:s=tt;break;case 268435456:s=dt;break;default:s=tt}return l=ev.bind(null,e),s=ee(s,l),e.callbackPriority=i,e.callbackNode=s,i}return l!==null&&l!==null&&ue(l),e.callbackPriority=2,e.callbackNode=null,2}function ev(e,i){if(Tn!==0&&Tn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var s=e.callbackNode;if(vc()&&e.callbackNode!==s)return null;var l=Ce;return l=xt(e,e===$e?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(zg(e,l,i),tv(e,ve()),e.callbackNode!=null&&e.callbackNode===s?ev.bind(null,e):null)}function nv(e,i){if(vc())return null;zg(e,i,!0)}function MS(){OS(function(){(Be&6)!==0?ee(I,SS):$g()})}function Mh(){if(ts===0){var e=pr;e===0&&(e=re,re<<=1,(re&261888)===0&&(re=256)),ts=e}return ts}function iv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Ss(""+e)}function av(e,i){var s=i.ownerDocument.createElement("input");return s.name=i.name,s.value=i.value,e.id&&s.setAttribute("form",e.id),i.parentNode.insertBefore(s,i),e=new FormData(e),s.parentNode.removeChild(s),e}function ES(e,i,s,l,f){if(i==="submit"&&s&&s.stateNode===f){var h=iv((f[Un]||null).action),M=l.submitter;M&&(i=(i=M[Un]||null)?iv(i.formAction):M.getAttribute("formAction"),i!==null&&(h=i,M=null));var U=new Ul("action","action",null,l,f);e.push({event:U,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(ts!==0){var V=M?av(f,M):new FormData(f);Vf(s,{pending:!0,data:V,method:f.method,action:h},null,V)}}else typeof h=="function"&&(U.preventDefault(),V=M?av(f,M):new FormData(f),Vf(s,{pending:!0,data:V,method:f.method,action:h},h,V))},currentTarget:f}]})}}for(var Eh=0;Eh<sf.length;Eh++){var bh=sf[Eh],bS=bh.toLowerCase(),TS=bh[0].toUpperCase()+bh.slice(1);Ui(bS,"on"+TS)}Ui(Pm,"onAnimationEnd"),Ui(zm,"onAnimationIteration"),Ui(Im,"onAnimationStart"),Ui("dblclick","onDoubleClick"),Ui("focusin","onFocus"),Ui("focusout","onBlur"),Ui(Gy,"onTransitionRun"),Ui(Vy,"onTransitionStart"),Ui(ky,"onTransitionCancel"),Ui(Bm,"onTransitionEnd"),lt("onMouseEnter",["mouseout","mouseover"]),lt("onMouseLeave",["mouseout","mouseover"]),lt("onPointerEnter",["pointerout","pointerover"]),lt("onPointerLeave",["pointerout","pointerover"]),J("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),J("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),J("onBeforeInput",["compositionend","keypress","textInput","paste"]),J("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),J("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),J("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ko="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),AS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ko));function sv(e,i){i=(i&4)!==0;for(var s=0;s<e.length;s++){var l=e[s],f=l.event;l=l.listeners;t:{var h=void 0;if(i)for(var M=l.length-1;0<=M;M--){var U=l[M],V=U.instance,at=U.currentTarget;if(U=U.listener,V!==h&&f.isPropagationStopped())break t;h=U,f.currentTarget=at;try{h(f)}catch(_t){Ol(_t)}f.currentTarget=null,h=V}else for(M=0;M<l.length;M++){if(U=l[M],V=U.instance,at=U.currentTarget,U=U.listener,V!==h&&f.isPropagationStopped())break t;h=U,f.currentTarget=at;try{h(f)}catch(_t){Ol(_t)}f.currentTarget=null,h=V}}}}function we(e,i){var s=i[_s];s===void 0&&(s=i[_s]=new Set);var l=e+"__bubble";s.has(l)||(rv(i,e,2,!1),s.add(l))}function Th(e,i,s){var l=0;i&&(l|=4),rv(s,e,l,i)}var yc="_reactListening"+Math.random().toString(36).slice(2);function Ah(e){if(!e[yc]){e[yc]=!0,Rl.forEach(function(s){s!=="selectionchange"&&(AS.has(s)||Th(s,!1,e),Th(s,!0,e))});var i=e.nodeType===9?e:e.ownerDocument;i===null||i[yc]||(i[yc]=!0,Th("selectionchange",!1,i))}}function rv(e,i,s,l){switch(Pv(i)){case 2:var f=tM;break;case 8:f=eM;break;default:f=Gh}s=f.bind(null,i,s,e),f=void 0,!Wu||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),l?f!==void 0?e.addEventListener(i,s,{capture:!0,passive:f}):e.addEventListener(i,s,!0):f!==void 0?e.addEventListener(i,s,{passive:f}):e.addEventListener(i,s,!1)}function Rh(e,i,s,l,f){var h=l;if((i&1)===0&&(i&2)===0&&l!==null)t:for(;;){if(l===null)return;var M=l.tag;if(M===3||M===4){var U=l.stateNode.containerInfo;if(U===f)break;if(M===4)for(M=l.return;M!==null;){var V=M.tag;if((V===3||V===4)&&M.stateNode.containerInfo===f)return;M=M.return}for(;U!==null;){if(M=ea(U),M===null)return;if(V=M.tag,V===5||V===6||V===26||V===27){l=h=M;continue t}U=U.parentNode}}l=l.return}fm(function(){var at=h,_t=ku(s),bt=[];t:{var ct=Fm.get(e);if(ct!==void 0){var ft=Ul,Jt=e;switch(e){case"keypress":if(Cl(s)===0)break t;case"keydown":case"keyup":ft=xy;break;case"focusin":Jt="focus",ft=Ku;break;case"focusout":Jt="blur",ft=Ku;break;case"beforeblur":case"afterblur":ft=Ku;break;case"click":if(s.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ft=pm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ft=oy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ft=My;break;case Pm:case zm:case Im:ft=uy;break;case Bm:ft=by;break;case"scroll":case"scrollend":ft=sy;break;case"wheel":ft=Ay;break;case"copy":case"cut":case"paste":ft=hy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ft=gm;break;case"toggle":case"beforetoggle":ft=wy}var fe=(i&4)!==0,Ke=!fe&&(e==="scroll"||e==="scrollend"),$=fe?ct!==null?ct+"Capture":null:ct;fe=[];for(var q=at,it;q!==null;){var Mt=q;if(it=Mt.stateNode,Mt=Mt.tag,Mt!==5&&Mt!==26&&Mt!==27||it===null||$===null||(Mt=uo(q,$),Mt!=null&&fe.push(Xo(q,Mt,it))),Ke)break;q=q.return}0<fe.length&&(ct=new ft(ct,Jt,null,s,_t),bt.push({event:ct,listeners:fe}))}}if((i&7)===0){t:{if(ct=e==="mouseover"||e==="pointerover",ft=e==="mouseout"||e==="pointerout",ct&&s!==Vu&&(Jt=s.relatedTarget||s.fromElement)&&(ea(Jt)||Jt[Zn]))break t;if((ft||ct)&&(ct=_t.window===_t?_t:(ct=_t.ownerDocument)?ct.defaultView||ct.parentWindow:window,ft?(Jt=s.relatedTarget||s.toElement,ft=at,Jt=Jt?ea(Jt):null,Jt!==null&&(Ke=c(Jt),fe=Jt.tag,Jt!==Ke||fe!==5&&fe!==27&&fe!==6)&&(Jt=null)):(ft=null,Jt=at),ft!==Jt)){if(fe=pm,Mt="onMouseLeave",$="onMouseEnter",q="mouse",(e==="pointerout"||e==="pointerover")&&(fe=gm,Mt="onPointerLeave",$="onPointerEnter",q="pointer"),Ke=ft==null?ct:ys(ft),it=Jt==null?ct:ys(Jt),ct=new fe(Mt,q+"leave",ft,s,_t),ct.target=Ke,ct.relatedTarget=it,Mt=null,ea(_t)===at&&(fe=new fe($,q+"enter",Jt,s,_t),fe.target=it,fe.relatedTarget=Ke,Mt=fe),Ke=Mt,ft&&Jt)e:{for(fe=RS,$=ft,q=Jt,it=0,Mt=$;Mt;Mt=fe(Mt))it++;Mt=0;for(var le=q;le;le=fe(le))Mt++;for(;0<it-Mt;)$=fe($),it--;for(;0<Mt-it;)q=fe(q),Mt--;for(;it--;){if($===q||q!==null&&$===q.alternate){fe=$;break e}$=fe($),q=fe(q)}fe=null}else fe=null;ft!==null&&ov(bt,ct,ft,fe,!1),Jt!==null&&Ke!==null&&ov(bt,Ke,Jt,fe,!0)}}t:{if(ct=at?ys(at):window,ft=ct.nodeName&&ct.nodeName.toLowerCase(),ft==="select"||ft==="input"&&ct.type==="file")var ze=bm;else if(Mm(ct))if(Tm)ze=By;else{ze=zy;var ne=Py}else ft=ct.nodeName,!ft||ft.toLowerCase()!=="input"||ct.type!=="checkbox"&&ct.type!=="radio"?at&&Fe(at.elementType)&&(ze=bm):ze=Iy;if(ze&&(ze=ze(e,at))){Em(bt,ze,s,_t);break t}ne&&ne(e,ct,at),e==="focusout"&&at&&ct.type==="number"&&at.memoizedProps.value!=null&&Ae(ct,"number",ct.value)}switch(ne=at?ys(at):window,e){case"focusin":(Mm(ne)||ne.contentEditable==="true")&&(rr=ne,ef=at,xo=null);break;case"focusout":xo=ef=rr=null;break;case"mousedown":nf=!0;break;case"contextmenu":case"mouseup":case"dragend":nf=!1,Nm(bt,s,_t);break;case"selectionchange":if(Hy)break;case"keydown":case"keyup":Nm(bt,s,_t)}var Se;if(Qu)t:{switch(e){case"compositionstart":var De="onCompositionStart";break t;case"compositionend":De="onCompositionEnd";break t;case"compositionupdate":De="onCompositionUpdate";break t}De=void 0}else sr?ym(e,s)&&(De="onCompositionEnd"):e==="keydown"&&s.keyCode===229&&(De="onCompositionStart");De&&(vm&&s.locale!=="ko"&&(sr||De!=="onCompositionStart"?De==="onCompositionEnd"&&sr&&(Se=hm()):(Ba=_t,qu="value"in Ba?Ba.value:Ba.textContent,sr=!0)),ne=Sc(at,De),0<ne.length&&(De=new mm(De,e,null,s,_t),bt.push({event:De,listeners:ne}),Se?De.data=Se:(Se=Sm(s),Se!==null&&(De.data=Se)))),(Se=Dy?Uy(e,s):Ly(e,s))&&(De=Sc(at,"onBeforeInput"),0<De.length&&(ne=new mm("onBeforeInput","beforeinput",null,s,_t),bt.push({event:ne,listeners:De}),ne.data=Se)),ES(bt,e,at,s,_t)}sv(bt,i)})}function Xo(e,i,s){return{instance:e,listener:i,currentTarget:s}}function Sc(e,i){for(var s=i+"Capture",l=[];e!==null;){var f=e,h=f.stateNode;if(f=f.tag,f!==5&&f!==26&&f!==27||h===null||(f=uo(e,s),f!=null&&l.unshift(Xo(e,f,h)),f=uo(e,i),f!=null&&l.push(Xo(e,f,h))),e.tag===3)return l;e=e.return}return[]}function RS(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function ov(e,i,s,l,f){for(var h=i._reactName,M=[];s!==null&&s!==l;){var U=s,V=U.alternate,at=U.stateNode;if(U=U.tag,V!==null&&V===l)break;U!==5&&U!==26&&U!==27||at===null||(V=at,f?(at=uo(s,h),at!=null&&M.unshift(Xo(s,at,V))):f||(at=uo(s,h),at!=null&&M.push(Xo(s,at,V)))),s=s.return}M.length!==0&&e.push({event:i,listeners:M})}var wS=/\r\n?/g,CS=/\u0000|\uFFFD/g;function lv(e){return(typeof e=="string"?e:""+e).replace(wS,`
`).replace(CS,"")}function cv(e,i){return i=lv(i),lv(e)===i}function Ze(e,i,s,l,f,h){switch(s){case"children":typeof l=="string"?i==="body"||i==="textarea"&&l===""||si(e,l):(typeof l=="number"||typeof l=="bigint")&&i!=="body"&&si(e,""+l);break;case"className":Kt(e,"class",l);break;case"tabIndex":Kt(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Kt(e,s,l);break;case"style":Di(e,l,h);break;case"data":if(i!=="object"){Kt(e,"data",l);break}case"src":case"href":if(l===""&&(i!=="a"||s!=="href")){e.removeAttribute(s);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(s);break}l=Ss(""+l),e.setAttribute(s,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(s,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof h=="function"&&(s==="formAction"?(i!=="input"&&Ze(e,i,"name",f.name,f,null),Ze(e,i,"formEncType",f.formEncType,f,null),Ze(e,i,"formMethod",f.formMethod,f,null),Ze(e,i,"formTarget",f.formTarget,f,null)):(Ze(e,i,"encType",f.encType,f,null),Ze(e,i,"method",f.method,f,null),Ze(e,i,"target",f.target,f,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(s);break}l=Ss(""+l),e.setAttribute(s,l);break;case"onClick":l!=null&&(e.onclick=ia);break;case"onScroll":l!=null&&we("scroll",e);break;case"onScrollEnd":l!=null&&we("scrollend",e);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(s=l.__html,s!=null){if(f.children!=null)throw Error(a(60));e.innerHTML=s}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}s=Ss(""+l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",s);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(s,""+l):e.removeAttribute(s);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(s,""):e.removeAttribute(s);break;case"capture":case"download":l===!0?e.setAttribute(s,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(s,l):e.removeAttribute(s);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(s,l):e.removeAttribute(s);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(s):e.setAttribute(s,l);break;case"popover":we("beforetoggle",e),we("toggle",e),It(e,"popover",l);break;case"xlinkActuate":Zt(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Zt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Zt(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Zt(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Zt(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Zt(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Zt(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Zt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Zt(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":It(e,"is",l);break;case"innerText":case"textContent":break;default:(!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(s=ki.get(s)||s,It(e,s,l))}}function wh(e,i,s,l,f,h){switch(s){case"style":Di(e,l,h);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(s=l.__html,s!=null){if(f.children!=null)throw Error(a(60));e.innerHTML=s}}break;case"children":typeof l=="string"?si(e,l):(typeof l=="number"||typeof l=="bigint")&&si(e,""+l);break;case"onScroll":l!=null&&we("scroll",e);break;case"onScrollEnd":l!=null&&we("scrollend",e);break;case"onClick":l!=null&&(e.onclick=ia);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!C.hasOwnProperty(s))t:{if(s[0]==="o"&&s[1]==="n"&&(f=s.endsWith("Capture"),i=s.slice(2,f?s.length-7:void 0),h=e[Un]||null,h=h!=null?h[s]:null,typeof h=="function"&&e.removeEventListener(i,h,f),typeof l=="function")){typeof h!="function"&&h!==null&&(s in e?e[s]=null:e.hasAttribute(s)&&e.removeAttribute(s)),e.addEventListener(i,l,f);break t}s in e?e[s]=l:l===!0?e.setAttribute(s,""):It(e,s,l)}}}function Pn(e,i,s){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":we("error",e),we("load",e);var l=!1,f=!1,h;for(h in s)if(s.hasOwnProperty(h)){var M=s[h];if(M!=null)switch(h){case"src":l=!0;break;case"srcSet":f=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Ze(e,i,h,M,s,null)}}f&&Ze(e,i,"srcSet",s.srcSet,s,null),l&&Ze(e,i,"src",s.src,s,null);return;case"input":we("invalid",e);var U=h=M=f=null,V=null,at=null;for(l in s)if(s.hasOwnProperty(l)){var _t=s[l];if(_t!=null)switch(l){case"name":f=_t;break;case"type":M=_t;break;case"checked":V=_t;break;case"defaultChecked":at=_t;break;case"value":h=_t;break;case"defaultValue":U=_t;break;case"children":case"dangerouslySetInnerHTML":if(_t!=null)throw Error(a(137,i));break;default:Ze(e,i,l,_t,s,null)}}Bn(e,h,U,V,at,M,f,!1);return;case"select":we("invalid",e),l=M=h=null;for(f in s)if(s.hasOwnProperty(f)&&(U=s[f],U!=null))switch(f){case"value":h=U;break;case"defaultValue":M=U;break;case"multiple":l=U;default:Ze(e,i,f,U,s,null)}i=h,s=M,e.multiple=!!l,i!=null?bn(e,!!l,i,!1):s!=null&&bn(e,!!l,s,!0);return;case"textarea":we("invalid",e),h=f=l=null;for(M in s)if(s.hasOwnProperty(M)&&(U=s[M],U!=null))switch(M){case"value":l=U;break;case"defaultValue":f=U;break;case"children":h=U;break;case"dangerouslySetInnerHTML":if(U!=null)throw Error(a(91));break;default:Ze(e,i,M,U,s,null)}Ci(e,l,f,h);return;case"option":for(V in s)if(s.hasOwnProperty(V)&&(l=s[V],l!=null))switch(V){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:Ze(e,i,V,l,s,null)}return;case"dialog":we("beforetoggle",e),we("toggle",e),we("cancel",e),we("close",e);break;case"iframe":case"object":we("load",e);break;case"video":case"audio":for(l=0;l<ko.length;l++)we(ko[l],e);break;case"image":we("error",e),we("load",e);break;case"details":we("toggle",e);break;case"embed":case"source":case"link":we("error",e),we("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(at in s)if(s.hasOwnProperty(at)&&(l=s[at],l!=null))switch(at){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Ze(e,i,at,l,s,null)}return;default:if(Fe(i)){for(_t in s)s.hasOwnProperty(_t)&&(l=s[_t],l!==void 0&&wh(e,i,_t,l,s,void 0));return}}for(U in s)s.hasOwnProperty(U)&&(l=s[U],l!=null&&Ze(e,i,U,l,s,null))}function DS(e,i,s,l){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var f=null,h=null,M=null,U=null,V=null,at=null,_t=null;for(ft in s){var bt=s[ft];if(s.hasOwnProperty(ft)&&bt!=null)switch(ft){case"checked":break;case"value":break;case"defaultValue":V=bt;default:l.hasOwnProperty(ft)||Ze(e,i,ft,null,l,bt)}}for(var ct in l){var ft=l[ct];if(bt=s[ct],l.hasOwnProperty(ct)&&(ft!=null||bt!=null))switch(ct){case"type":h=ft;break;case"name":f=ft;break;case"checked":at=ft;break;case"defaultChecked":_t=ft;break;case"value":M=ft;break;case"defaultValue":U=ft;break;case"children":case"dangerouslySetInnerHTML":if(ft!=null)throw Error(a(137,i));break;default:ft!==bt&&Ze(e,i,ct,ft,l,bt)}}Wt(e,M,U,V,at,_t,h,f);return;case"select":ft=M=U=ct=null;for(h in s)if(V=s[h],s.hasOwnProperty(h)&&V!=null)switch(h){case"value":break;case"multiple":ft=V;default:l.hasOwnProperty(h)||Ze(e,i,h,null,l,V)}for(f in l)if(h=l[f],V=s[f],l.hasOwnProperty(f)&&(h!=null||V!=null))switch(f){case"value":ct=h;break;case"defaultValue":U=h;break;case"multiple":M=h;default:h!==V&&Ze(e,i,f,h,l,V)}i=U,s=M,l=ft,ct!=null?bn(e,!!s,ct,!1):!!l!=!!s&&(i!=null?bn(e,!!s,i,!0):bn(e,!!s,s?[]:"",!1));return;case"textarea":ft=ct=null;for(U in s)if(f=s[U],s.hasOwnProperty(U)&&f!=null&&!l.hasOwnProperty(U))switch(U){case"value":break;case"children":break;default:Ze(e,i,U,null,l,f)}for(M in l)if(f=l[M],h=s[M],l.hasOwnProperty(M)&&(f!=null||h!=null))switch(M){case"value":ct=f;break;case"defaultValue":ft=f;break;case"children":break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(a(91));break;default:f!==h&&Ze(e,i,M,f,l,h)}ai(e,ct,ft);return;case"option":for(var Jt in s)if(ct=s[Jt],s.hasOwnProperty(Jt)&&ct!=null&&!l.hasOwnProperty(Jt))switch(Jt){case"selected":e.selected=!1;break;default:Ze(e,i,Jt,null,l,ct)}for(V in l)if(ct=l[V],ft=s[V],l.hasOwnProperty(V)&&ct!==ft&&(ct!=null||ft!=null))switch(V){case"selected":e.selected=ct&&typeof ct!="function"&&typeof ct!="symbol";break;default:Ze(e,i,V,ct,l,ft)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var fe in s)ct=s[fe],s.hasOwnProperty(fe)&&ct!=null&&!l.hasOwnProperty(fe)&&Ze(e,i,fe,null,l,ct);for(at in l)if(ct=l[at],ft=s[at],l.hasOwnProperty(at)&&ct!==ft&&(ct!=null||ft!=null))switch(at){case"children":case"dangerouslySetInnerHTML":if(ct!=null)throw Error(a(137,i));break;default:Ze(e,i,at,ct,l,ft)}return;default:if(Fe(i)){for(var Ke in s)ct=s[Ke],s.hasOwnProperty(Ke)&&ct!==void 0&&!l.hasOwnProperty(Ke)&&wh(e,i,Ke,void 0,l,ct);for(_t in l)ct=l[_t],ft=s[_t],!l.hasOwnProperty(_t)||ct===ft||ct===void 0&&ft===void 0||wh(e,i,_t,ct,l,ft);return}}for(var $ in s)ct=s[$],s.hasOwnProperty($)&&ct!=null&&!l.hasOwnProperty($)&&Ze(e,i,$,null,l,ct);for(bt in l)ct=l[bt],ft=s[bt],!l.hasOwnProperty(bt)||ct===ft||ct==null&&ft==null||Ze(e,i,bt,ct,l,ft)}function uv(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function US(){if(typeof performance.getEntriesByType=="function"){for(var e=0,i=0,s=performance.getEntriesByType("resource"),l=0;l<s.length;l++){var f=s[l],h=f.transferSize,M=f.initiatorType,U=f.duration;if(h&&U&&uv(M)){for(M=0,U=f.responseEnd,l+=1;l<s.length;l++){var V=s[l],at=V.startTime;if(at>U)break;var _t=V.transferSize,bt=V.initiatorType;_t&&uv(bt)&&(V=V.responseEnd,M+=_t*(V<U?1:(U-at)/(V-at)))}if(--l,i+=8*(h+M)/(f.duration/1e3),e++,10<e)break}}if(0<e)return i/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Ch=null,Dh=null;function Mc(e){return e.nodeType===9?e:e.ownerDocument}function fv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function hv(e,i){if(e===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&i==="foreignObject"?0:e}function Uh(e,i){return e==="textarea"||e==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Lh=null;function LS(){var e=window.event;return e&&e.type==="popstate"?e===Lh?!1:(Lh=e,!0):(Lh=null,!1)}var dv=typeof setTimeout=="function"?setTimeout:void 0,NS=typeof clearTimeout=="function"?clearTimeout:void 0,pv=typeof Promise=="function"?Promise:void 0,OS=typeof queueMicrotask=="function"?queueMicrotask:typeof pv<"u"?function(e){return pv.resolve(null).then(e).catch(PS)}:dv;function PS(e){setTimeout(function(){throw e})}function es(e){return e==="head"}function mv(e,i){var s=i,l=0;do{var f=s.nextSibling;if(e.removeChild(s),f&&f.nodeType===8)if(s=f.data,s==="/$"||s==="/&"){if(l===0){e.removeChild(f),Nr(i);return}l--}else if(s==="$"||s==="$?"||s==="$~"||s==="$!"||s==="&")l++;else if(s==="html")Wo(e.ownerDocument.documentElement);else if(s==="head"){s=e.ownerDocument.head,Wo(s);for(var h=s.firstChild;h;){var M=h.nextSibling,U=h.nodeName;h[Oa]||U==="SCRIPT"||U==="STYLE"||U==="LINK"&&h.rel.toLowerCase()==="stylesheet"||s.removeChild(h),h=M}}else s==="body"&&Wo(e.ownerDocument.body);s=f}while(s);Nr(i)}function gv(e,i){var s=e;e=0;do{var l=s.nextSibling;if(s.nodeType===1?i?(s._stashedDisplay=s.style.display,s.style.display="none"):(s.style.display=s._stashedDisplay||"",s.getAttribute("style")===""&&s.removeAttribute("style")):s.nodeType===3&&(i?(s._stashedText=s.nodeValue,s.nodeValue=""):s.nodeValue=s._stashedText||""),l&&l.nodeType===8)if(s=l.data,s==="/$"){if(e===0)break;e--}else s!=="$"&&s!=="$?"&&s!=="$~"&&s!=="$!"||e++;s=l}while(s)}function Nh(e){var i=e.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var s=i;switch(i=i.nextSibling,s.nodeName){case"HTML":case"HEAD":case"BODY":Nh(s),Pa(s);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(s.rel.toLowerCase()==="stylesheet")continue}e.removeChild(s)}}function zS(e,i,s,l){for(;e.nodeType===1;){var f=s;if(e.nodeName.toLowerCase()!==i.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[Oa])switch(i){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(h=e.getAttribute("rel"),h==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(h!==f.rel||e.getAttribute("href")!==(f.href==null||f.href===""?null:f.href)||e.getAttribute("crossorigin")!==(f.crossOrigin==null?null:f.crossOrigin)||e.getAttribute("title")!==(f.title==null?null:f.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(h=e.getAttribute("src"),(h!==(f.src==null?null:f.src)||e.getAttribute("type")!==(f.type==null?null:f.type)||e.getAttribute("crossorigin")!==(f.crossOrigin==null?null:f.crossOrigin))&&h&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(i==="input"&&e.type==="hidden"){var h=f.name==null?null:""+f.name;if(f.type==="hidden"&&e.getAttribute("name")===h)return e}else return e;if(e=Ei(e.nextSibling),e===null)break}return null}function IS(e,i,s){if(i==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!s||(e=Ei(e.nextSibling),e===null))return null;return e}function vv(e,i){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!i||(e=Ei(e.nextSibling),e===null))return null;return e}function Oh(e){return e.data==="$?"||e.data==="$~"}function Ph(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function BS(e,i){var s=e.ownerDocument;if(e.data==="$~")e._reactRetry=i;else if(e.data!=="$?"||s.readyState!=="loading")i();else{var l=function(){i(),s.removeEventListener("DOMContentLoaded",l)};s.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function Ei(e){for(;e!=null;e=e.nextSibling){var i=e.nodeType;if(i===1||i===3)break;if(i===8){if(i=e.data,i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"||i==="F!"||i==="F")break;if(i==="/$"||i==="/&")return null}}return e}var zh=null;function _v(e){e=e.nextSibling;for(var i=0;e;){if(e.nodeType===8){var s=e.data;if(s==="/$"||s==="/&"){if(i===0)return Ei(e.nextSibling);i--}else s!=="$"&&s!=="$!"&&s!=="$?"&&s!=="$~"&&s!=="&"||i++}e=e.nextSibling}return null}function xv(e){e=e.previousSibling;for(var i=0;e;){if(e.nodeType===8){var s=e.data;if(s==="$"||s==="$!"||s==="$?"||s==="$~"||s==="&"){if(i===0)return e;i--}else s!=="/$"&&s!=="/&"||i++}e=e.previousSibling}return null}function yv(e,i,s){switch(i=Mc(s),e){case"html":if(e=i.documentElement,!e)throw Error(a(452));return e;case"head":if(e=i.head,!e)throw Error(a(453));return e;case"body":if(e=i.body,!e)throw Error(a(454));return e;default:throw Error(a(451))}}function Wo(e){for(var i=e.attributes;i.length;)e.removeAttributeNode(i[0]);Pa(e)}var bi=new Map,Sv=new Set;function Ec(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var xa=F.d;F.d={f:FS,r:HS,D:GS,C:VS,L:kS,m:XS,X:qS,S:WS,M:YS};function FS(){var e=xa.f(),i=pc();return e||i}function HS(e){var i=na(e);i!==null&&i.tag===5&&i.type==="form"?B0(i):xa.r(e)}var Dr=typeof document>"u"?null:document;function Mv(e,i,s){var l=Dr;if(l&&typeof i=="string"&&i){var f=Ve(i);f='link[rel="'+e+'"][href="'+f+'"]',typeof s=="string"&&(f+='[crossorigin="'+s+'"]'),Sv.has(f)||(Sv.add(f),e={rel:e,crossOrigin:s,href:i},l.querySelector(f)===null&&(i=l.createElement("link"),Pn(i,"link",e),vn(i),l.head.appendChild(i)))}}function GS(e){xa.D(e),Mv("dns-prefetch",e,null)}function VS(e,i){xa.C(e,i),Mv("preconnect",e,i)}function kS(e,i,s){xa.L(e,i,s);var l=Dr;if(l&&e&&i){var f='link[rel="preload"][as="'+Ve(i)+'"]';i==="image"&&s&&s.imageSrcSet?(f+='[imagesrcset="'+Ve(s.imageSrcSet)+'"]',typeof s.imageSizes=="string"&&(f+='[imagesizes="'+Ve(s.imageSizes)+'"]')):f+='[href="'+Ve(e)+'"]';var h=f;switch(i){case"style":h=Ur(e);break;case"script":h=Lr(e)}bi.has(h)||(e=_({rel:"preload",href:i==="image"&&s&&s.imageSrcSet?void 0:e,as:i},s),bi.set(h,e),l.querySelector(f)!==null||i==="style"&&l.querySelector(qo(h))||i==="script"&&l.querySelector(Yo(h))||(i=l.createElement("link"),Pn(i,"link",e),vn(i),l.head.appendChild(i)))}}function XS(e,i){xa.m(e,i);var s=Dr;if(s&&e){var l=i&&typeof i.as=="string"?i.as:"script",f='link[rel="modulepreload"][as="'+Ve(l)+'"][href="'+Ve(e)+'"]',h=f;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":h=Lr(e)}if(!bi.has(h)&&(e=_({rel:"modulepreload",href:e},i),bi.set(h,e),s.querySelector(f)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(s.querySelector(Yo(h)))return}l=s.createElement("link"),Pn(l,"link",e),vn(l),s.head.appendChild(l)}}}function WS(e,i,s){xa.S(e,i,s);var l=Dr;if(l&&e){var f=za(l).hoistableStyles,h=Ur(e);i=i||"default";var M=f.get(h);if(!M){var U={loading:0,preload:null};if(M=l.querySelector(qo(h)))U.loading=5;else{e=_({rel:"stylesheet",href:e,"data-precedence":i},s),(s=bi.get(h))&&Ih(e,s);var V=M=l.createElement("link");vn(V),Pn(V,"link",e),V._p=new Promise(function(at,_t){V.onload=at,V.onerror=_t}),V.addEventListener("load",function(){U.loading|=1}),V.addEventListener("error",function(){U.loading|=2}),U.loading|=4,bc(M,i,l)}M={type:"stylesheet",instance:M,count:1,state:U},f.set(h,M)}}}function qS(e,i){xa.X(e,i);var s=Dr;if(s&&e){var l=za(s).hoistableScripts,f=Lr(e),h=l.get(f);h||(h=s.querySelector(Yo(f)),h||(e=_({src:e,async:!0},i),(i=bi.get(f))&&Bh(e,i),h=s.createElement("script"),vn(h),Pn(h,"link",e),s.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},l.set(f,h))}}function YS(e,i){xa.M(e,i);var s=Dr;if(s&&e){var l=za(s).hoistableScripts,f=Lr(e),h=l.get(f);h||(h=s.querySelector(Yo(f)),h||(e=_({src:e,async:!0,type:"module"},i),(i=bi.get(f))&&Bh(e,i),h=s.createElement("script"),vn(h),Pn(h,"link",e),s.head.appendChild(h)),h={type:"script",instance:h,count:1,state:null},l.set(f,h))}}function Ev(e,i,s,l){var f=(f=K.current)?Ec(f):null;if(!f)throw Error(a(446));switch(e){case"meta":case"title":return null;case"style":return typeof s.precedence=="string"&&typeof s.href=="string"?(i=Ur(s.href),s=za(f).hoistableStyles,l=s.get(i),l||(l={type:"style",instance:null,count:0,state:null},s.set(i,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(s.rel==="stylesheet"&&typeof s.href=="string"&&typeof s.precedence=="string"){e=Ur(s.href);var h=za(f).hoistableStyles,M=h.get(e);if(M||(f=f.ownerDocument||f,M={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},h.set(e,M),(h=f.querySelector(qo(e)))&&!h._p&&(M.instance=h,M.state.loading=5),bi.has(e)||(s={rel:"preload",as:"style",href:s.href,crossOrigin:s.crossOrigin,integrity:s.integrity,media:s.media,hrefLang:s.hrefLang,referrerPolicy:s.referrerPolicy},bi.set(e,s),h||ZS(f,e,s,M.state))),i&&l===null)throw Error(a(528,""));return M}if(i&&l!==null)throw Error(a(529,""));return null;case"script":return i=s.async,s=s.src,typeof s=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(i=Lr(s),s=za(f).hoistableScripts,l=s.get(i),l||(l={type:"script",instance:null,count:0,state:null},s.set(i,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,e))}}function Ur(e){return'href="'+Ve(e)+'"'}function qo(e){return'link[rel="stylesheet"]['+e+"]"}function bv(e){return _({},e,{"data-precedence":e.precedence,precedence:null})}function ZS(e,i,s,l){e.querySelector('link[rel="preload"][as="style"]['+i+"]")?l.loading=1:(i=e.createElement("link"),l.preload=i,i.addEventListener("load",function(){return l.loading|=1}),i.addEventListener("error",function(){return l.loading|=2}),Pn(i,"link",s),vn(i),e.head.appendChild(i))}function Lr(e){return'[src="'+Ve(e)+'"]'}function Yo(e){return"script[async]"+e}function Tv(e,i,s){if(i.count++,i.instance===null)switch(i.type){case"style":var l=e.querySelector('style[data-href~="'+Ve(s.href)+'"]');if(l)return i.instance=l,vn(l),l;var f=_({},s,{"data-href":s.href,"data-precedence":s.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),vn(l),Pn(l,"style",f),bc(l,s.precedence,e),i.instance=l;case"stylesheet":f=Ur(s.href);var h=e.querySelector(qo(f));if(h)return i.state.loading|=4,i.instance=h,vn(h),h;l=bv(s),(f=bi.get(f))&&Ih(l,f),h=(e.ownerDocument||e).createElement("link"),vn(h);var M=h;return M._p=new Promise(function(U,V){M.onload=U,M.onerror=V}),Pn(h,"link",l),i.state.loading|=4,bc(h,s.precedence,e),i.instance=h;case"script":return h=Lr(s.src),(f=e.querySelector(Yo(h)))?(i.instance=f,vn(f),f):(l=s,(f=bi.get(h))&&(l=_({},s),Bh(l,f)),e=e.ownerDocument||e,f=e.createElement("script"),vn(f),Pn(f,"link",l),e.head.appendChild(f),i.instance=f);case"void":return null;default:throw Error(a(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(l=i.instance,i.state.loading|=4,bc(l,s.precedence,e));return i.instance}function bc(e,i,s){for(var l=s.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),f=l.length?l[l.length-1]:null,h=f,M=0;M<l.length;M++){var U=l[M];if(U.dataset.precedence===i)h=U;else if(h!==f)break}h?h.parentNode.insertBefore(e,h.nextSibling):(i=s.nodeType===9?s.head:s,i.insertBefore(e,i.firstChild))}function Ih(e,i){e.crossOrigin==null&&(e.crossOrigin=i.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=i.referrerPolicy),e.title==null&&(e.title=i.title)}function Bh(e,i){e.crossOrigin==null&&(e.crossOrigin=i.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=i.referrerPolicy),e.integrity==null&&(e.integrity=i.integrity)}var Tc=null;function Av(e,i,s){if(Tc===null){var l=new Map,f=Tc=new Map;f.set(s,l)}else f=Tc,l=f.get(s),l||(l=new Map,f.set(s,l));if(l.has(e))return l;for(l.set(e,null),s=s.getElementsByTagName(e),f=0;f<s.length;f++){var h=s[f];if(!(h[Oa]||h[gn]||e==="link"&&h.getAttribute("rel")==="stylesheet")&&h.namespaceURI!=="http://www.w3.org/2000/svg"){var M=h.getAttribute(i)||"";M=e+M;var U=l.get(M);U?U.push(h):l.set(M,[h])}}return l}function Rv(e,i,s){e=e.ownerDocument||e,e.head.insertBefore(s,i==="title"?e.querySelector("head > title"):null)}function KS(e,i,s){if(s===1||i.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;switch(i.rel){case"stylesheet":return e=i.disabled,typeof i.precedence=="string"&&e==null;default:return!0}case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function wv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function JS(e,i,s,l){if(s.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(s.state.loading&4)===0){if(s.instance===null){var f=Ur(l.href),h=i.querySelector(qo(f));if(h){i=h._p,i!==null&&typeof i=="object"&&typeof i.then=="function"&&(e.count++,e=Ac.bind(e),i.then(e,e)),s.state.loading|=4,s.instance=h,vn(h);return}h=i.ownerDocument||i,l=bv(l),(f=bi.get(f))&&Ih(l,f),h=h.createElement("link"),vn(h);var M=h;M._p=new Promise(function(U,V){M.onload=U,M.onerror=V}),Pn(h,"link",l),s.instance=h}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(s,i),(i=s.state.preload)&&(s.state.loading&3)===0&&(e.count++,s=Ac.bind(e),i.addEventListener("load",s),i.addEventListener("error",s))}}var Fh=0;function QS(e,i){return e.stylesheets&&e.count===0&&wc(e,e.stylesheets),0<e.count||0<e.imgCount?function(s){var l=setTimeout(function(){if(e.stylesheets&&wc(e,e.stylesheets),e.unsuspend){var h=e.unsuspend;e.unsuspend=null,h()}},6e4+i);0<e.imgBytes&&Fh===0&&(Fh=62500*US());var f=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&wc(e,e.stylesheets),e.unsuspend)){var h=e.unsuspend;e.unsuspend=null,h()}},(e.imgBytes>Fh?50:800)+i);return e.unsuspend=s,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(f)}}:null}function Ac(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)wc(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Rc=null;function wc(e,i){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Rc=new Map,i.forEach(jS,e),Rc=null,Ac.call(e))}function jS(e,i){if(!(i.state.loading&4)){var s=Rc.get(e);if(s)var l=s.get(null);else{s=new Map,Rc.set(e,s);for(var f=e.querySelectorAll("link[data-precedence],style[data-precedence]"),h=0;h<f.length;h++){var M=f[h];(M.nodeName==="LINK"||M.getAttribute("media")!=="not all")&&(s.set(M.dataset.precedence,M),l=M)}l&&s.set(null,l)}f=i.instance,M=f.getAttribute("data-precedence"),h=s.get(M)||l,h===l&&s.set(null,f),s.set(M,f),this.count++,l=Ac.bind(this),f.addEventListener("load",l),f.addEventListener("error",l),h?h.parentNode.insertBefore(f,h.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(f,e.firstChild)),i.state.loading|=4}}var Zo={$$typeof:D,Provider:null,Consumer:null,_currentValue:Q,_currentValue2:Q,_threadCount:0};function $S(e,i,s,l,f,h,M,U,V){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=te(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=te(0),this.hiddenUpdates=te(null),this.identifierPrefix=l,this.onUncaughtError=f,this.onCaughtError=h,this.onRecoverableError=M,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=V,this.incompleteTransitions=new Map}function Cv(e,i,s,l,f,h,M,U,V,at,_t,bt){return e=new $S(e,i,s,M,V,at,_t,bt,U),i=1,h===!0&&(i|=24),h=oi(3,null,null,i),e.current=h,h.stateNode=e,i=_f(),i.refCount++,e.pooledCache=i,i.refCount++,h.memoizedState={element:l,isDehydrated:s,cache:i},Mf(h),e}function Dv(e){return e?(e=cr,e):cr}function Uv(e,i,s,l,f,h){f=Dv(f),l.context===null?l.context=f:l.pendingContext=f,l=Xa(i),l.payload={element:s},h=h===void 0?null:h,h!==null&&(l.callback=h),s=Wa(e,l,i),s!==null&&(ti(s,e,i),Ao(s,e,i))}function Lv(e,i){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var s=e.retryLane;e.retryLane=s!==0&&s<i?s:i}}function Hh(e,i){Lv(e,i),(e=e.alternate)&&Lv(e,i)}function Nv(e){if(e.tag===13||e.tag===31){var i=Ts(e,67108864);i!==null&&ti(i,e,67108864),Hh(e,67108864)}}function Ov(e){if(e.tag===13||e.tag===31){var i=hi();i=oo(i);var s=Ts(e,i);s!==null&&ti(s,e,i),Hh(e,i)}}var Cc=!0;function tM(e,i,s,l){var f=B.T;B.T=null;var h=F.p;try{F.p=2,Gh(e,i,s,l)}finally{F.p=h,B.T=f}}function eM(e,i,s,l){var f=B.T;B.T=null;var h=F.p;try{F.p=8,Gh(e,i,s,l)}finally{F.p=h,B.T=f}}function Gh(e,i,s,l){if(Cc){var f=Vh(l);if(f===null)Rh(e,i,l,Dc,s),zv(e,l);else if(iM(f,e,i,s,l))l.stopPropagation();else if(zv(e,l),i&4&&-1<nM.indexOf(e)){for(;f!==null;){var h=na(f);if(h!==null)switch(h.tag){case 3:if(h=h.stateNode,h.current.memoizedState.isDehydrated){var M=Ut(h.pendingLanes);if(M!==0){var U=h;for(U.pendingLanes|=2,U.entangledLanes|=2;M;){var V=1<<31-Xt(M);U.entanglements[1]|=V,M&=~V}Yi(h),(Be&6)===0&&(hc=ve()+500,Vo(0))}}break;case 31:case 13:U=Ts(h,2),U!==null&&ti(U,h,2),pc(),Hh(h,2)}if(h=Vh(l),h===null&&Rh(e,i,l,Dc,s),h===f)break;f=h}f!==null&&l.stopPropagation()}else Rh(e,i,l,null,s)}}function Vh(e){return e=ku(e),kh(e)}var Dc=null;function kh(e){if(Dc=null,e=ea(e),e!==null){var i=c(e);if(i===null)e=null;else{var s=i.tag;if(s===13){if(e=u(i),e!==null)return e;e=null}else if(s===31){if(e=d(i),e!==null)return e;e=null}else if(s===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;e=null}else i!==e&&(e=null)}}return Dc=e,null}function Pv(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(be()){case I:return 2;case T:return 8;case tt:case ot:return 32;case dt:return 268435456;default:return 32}default:return 32}}var Xh=!1,ns=null,is=null,as=null,Ko=new Map,Jo=new Map,ss=[],nM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function zv(e,i){switch(e){case"focusin":case"focusout":ns=null;break;case"dragenter":case"dragleave":is=null;break;case"mouseover":case"mouseout":as=null;break;case"pointerover":case"pointerout":Ko.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Jo.delete(i.pointerId)}}function Qo(e,i,s,l,f,h){return e===null||e.nativeEvent!==h?(e={blockedOn:i,domEventName:s,eventSystemFlags:l,nativeEvent:h,targetContainers:[f]},i!==null&&(i=na(i),i!==null&&Nv(i)),e):(e.eventSystemFlags|=l,i=e.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),e)}function iM(e,i,s,l,f){switch(i){case"focusin":return ns=Qo(ns,e,i,s,l,f),!0;case"dragenter":return is=Qo(is,e,i,s,l,f),!0;case"mouseover":return as=Qo(as,e,i,s,l,f),!0;case"pointerover":var h=f.pointerId;return Ko.set(h,Qo(Ko.get(h)||null,e,i,s,l,f)),!0;case"gotpointercapture":return h=f.pointerId,Jo.set(h,Qo(Jo.get(h)||null,e,i,s,l,f)),!0}return!1}function Iv(e){var i=ea(e.target);if(i!==null){var s=c(i);if(s!==null){if(i=s.tag,i===13){if(i=u(s),i!==null){e.blockedOn=i,nr(e.priority,function(){Ov(s)});return}}else if(i===31){if(i=d(s),i!==null){e.blockedOn=i,nr(e.priority,function(){Ov(s)});return}}else if(i===3&&s.stateNode.current.memoizedState.isDehydrated){e.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Uc(e){if(e.blockedOn!==null)return!1;for(var i=e.targetContainers;0<i.length;){var s=Vh(e.nativeEvent);if(s===null){s=e.nativeEvent;var l=new s.constructor(s.type,s);Vu=l,s.target.dispatchEvent(l),Vu=null}else return i=na(s),i!==null&&Nv(i),e.blockedOn=s,!1;i.shift()}return!0}function Bv(e,i,s){Uc(e)&&s.delete(i)}function aM(){Xh=!1,ns!==null&&Uc(ns)&&(ns=null),is!==null&&Uc(is)&&(is=null),as!==null&&Uc(as)&&(as=null),Ko.forEach(Bv),Jo.forEach(Bv)}function Lc(e,i){e.blockedOn===i&&(e.blockedOn=null,Xh||(Xh=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,aM)))}var Nc=null;function Fv(e){Nc!==e&&(Nc=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){Nc===e&&(Nc=null);for(var i=0;i<e.length;i+=3){var s=e[i],l=e[i+1],f=e[i+2];if(typeof l!="function"){if(kh(l||s)===null)continue;break}var h=na(s);h!==null&&(e.splice(i,3),i-=3,Vf(h,{pending:!0,data:f,method:s.method,action:l},l,f))}}))}function Nr(e){function i(V){return Lc(V,e)}ns!==null&&Lc(ns,e),is!==null&&Lc(is,e),as!==null&&Lc(as,e),Ko.forEach(i),Jo.forEach(i);for(var s=0;s<ss.length;s++){var l=ss[s];l.blockedOn===e&&(l.blockedOn=null)}for(;0<ss.length&&(s=ss[0],s.blockedOn===null);)Iv(s),s.blockedOn===null&&ss.shift();if(s=(e.ownerDocument||e).$$reactFormReplay,s!=null)for(l=0;l<s.length;l+=3){var f=s[l],h=s[l+1],M=f[Un]||null;if(typeof h=="function")M||Fv(s);else if(M){var U=null;if(h&&h.hasAttribute("formAction")){if(f=h,M=h[Un]||null)U=M.formAction;else if(kh(f)!==null)continue}else U=M.action;typeof U=="function"?s[l+1]=U:(s.splice(l,3),l-=3),Fv(s)}}}function Hv(){function e(h){h.canIntercept&&h.info==="react-transition"&&h.intercept({handler:function(){return new Promise(function(M){return f=M})},focusReset:"manual",scroll:"manual"})}function i(){f!==null&&(f(),f=null),l||setTimeout(s,20)}function s(){if(!l&&!navigation.transition){var h=navigation.currentEntry;h&&h.url!=null&&navigation.navigate(h.url,{state:h.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,f=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",i),navigation.addEventListener("navigateerror",i),setTimeout(s,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",i),navigation.removeEventListener("navigateerror",i),f!==null&&(f(),f=null)}}}function Wh(e){this._internalRoot=e}Oc.prototype.render=Wh.prototype.render=function(e){var i=this._internalRoot;if(i===null)throw Error(a(409));var s=i.current,l=hi();Uv(s,l,e,i,null,null)},Oc.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var i=e.containerInfo;Uv(e.current,2,null,e,null,null),pc(),i[Zn]=null}};function Oc(e){this._internalRoot=e}Oc.prototype.unstable_scheduleHydration=function(e){if(e){var i=co();e={blockedOn:null,target:e,priority:i};for(var s=0;s<ss.length&&i!==0&&i<ss[s].priority;s++);ss.splice(s,0,e),s===0&&Iv(e)}};var Gv=t.version;if(Gv!=="19.2.0")throw Error(a(527,Gv,"19.2.0"));F.findDOMNode=function(e){var i=e._reactInternals;if(i===void 0)throw typeof e.render=="function"?Error(a(188)):(e=Object.keys(e).join(","),Error(a(268,e)));return e=p(i),e=e!==null?v(e):null,e=e===null?null:e.stateNode,e};var sM={bundleType:0,version:"19.2.0",rendererPackageName:"react-dom",currentDispatcherRef:B,reconcilerVersion:"19.2.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Pc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Pc.isDisabled&&Pc.supportsFiber)try{ht=Pc.inject(sM),gt=Pc}catch{}}return $o.createRoot=function(e,i){if(!o(e))throw Error(a(299));var s=!1,l="",f=Z0,h=K0,M=J0;return i!=null&&(i.unstable_strictMode===!0&&(s=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(f=i.onUncaughtError),i.onCaughtError!==void 0&&(h=i.onCaughtError),i.onRecoverableError!==void 0&&(M=i.onRecoverableError)),i=Cv(e,1,!1,null,null,s,l,null,f,h,M,Hv),e[Zn]=i.current,Ah(e),new Wh(i)},$o.hydrateRoot=function(e,i,s){if(!o(e))throw Error(a(299));var l=!1,f="",h=Z0,M=K0,U=J0,V=null;return s!=null&&(s.unstable_strictMode===!0&&(l=!0),s.identifierPrefix!==void 0&&(f=s.identifierPrefix),s.onUncaughtError!==void 0&&(h=s.onUncaughtError),s.onCaughtError!==void 0&&(M=s.onCaughtError),s.onRecoverableError!==void 0&&(U=s.onRecoverableError),s.formState!==void 0&&(V=s.formState)),i=Cv(e,1,!0,i,s??null,l,f,V,h,M,U,Hv),i.context=Dv(null),s=i.current,l=hi(),l=oo(l),f=Xa(l),f.callback=null,Wa(s,f,l),s=l,i.current.lanes=s,Yt(i,s),Yi(i),e[Zn]=i.current,Ah(e),new Oc(i)},$o.version="19.2.0",$o}var Qv;function mM(){if(Qv)return Yh.exports;Qv=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),Yh.exports=pM(),Yh.exports}var gM=mM(),zc=Np();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Op="185",vM=0,jv=1,_M=2,pl=1,xM=2,ul=3,Da=0,kn=1,Ii=2,wa=0,Zs=1,Gi=2,$v=3,t_=4,yM=5,Xs=100,SM=101,MM=102,EM=103,bM=104,TM=200,AM=201,RM=202,wM=203,Id=204,Bd=205,CM=206,DM=207,UM=208,LM=209,NM=210,OM=211,PM=212,zM=213,IM=214,Fd=0,Hd=1,Gd=2,jr=3,Vd=4,kd=5,Xd=6,Wd=7,Pp=0,BM=1,FM=2,ji=0,hx=1,dx=2,px=3,zp=4,mx=5,gx=6,vx=7,_x=300,Ks=301,$r=302,jh=303,$h=304,Lu=306,qd=1e3,Aa=1001,Yd=1002,zn=1003,HM=1004,Ic=1005,Dn=1006,td=1007,qs=1008,gi=1009,xx=1010,yx=1011,vl=1012,Ip=1013,$i=1014,Bi=1015,Ua=1016,Bp=1017,Fp=1018,_l=1020,Sx=35902,Mx=35899,Ex=1021,bx=1022,Fi=1023,La=1026,Ys=1027,Hp=1028,Gp=1029,Js=1030,Vp=1031,kp=1033,mu=33776,gu=33777,vu=33778,_u=33779,Zd=35840,Kd=35841,Jd=35842,Qd=35843,jd=36196,$d=37492,tp=37496,ep=37488,np=37489,Su=37490,ip=37491,ap=37808,sp=37809,rp=37810,op=37811,lp=37812,cp=37813,up=37814,fp=37815,hp=37816,dp=37817,pp=37818,mp=37819,gp=37820,vp=37821,_p=36492,xp=36494,yp=36495,Sp=36283,Mp=36284,Mu=36285,Ep=36286,GM=3200,Eu=0,VM=1,ps="",mi="srgb",bu="srgb-linear",Tu="linear",qe="srgb",Or=7680,e_=519,kM=512,XM=513,WM=514,Xp=515,qM=516,YM=517,Wp=518,ZM=519,n_=35044,i_="300 es",Qi=2e3,xl=2001;function KM(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Au(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function JM(){const r=Au("canvas");return r.style.display="block",r}const a_={};function s_(...r){const t="THREE."+r.shift();console.log(t,...r)}function Tx(r){const t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){const n=r[1];n&&n.isStackTrace?r[0]+=" "+n.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function he(...r){r=Tx(r);const t="THREE."+r.shift();{const n=r[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...r)}}function Oe(...r){r=Tx(r);const t="THREE."+r.shift();{const n=r[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...r)}}function Jr(...r){const t=r.join(" ");t in a_||(a_[t]=!0,he(...r))}function QM(r,t,n){return new Promise(function(a,o){function c(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:o();break;case r.TIMEOUT_EXPIRED:setTimeout(c,n);break;default:a()}}setTimeout(c,n)})}const jM={[Fd]:Hd,[Gd]:Xd,[Vd]:Wd,[jr]:kd,[Hd]:Fd,[Xd]:Gd,[Wd]:Vd,[kd]:jr};class js{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const a=this._listeners;a[t]===void 0&&(a[t]=[]),a[t].indexOf(n)===-1&&a[t].push(n)}hasEventListener(t,n){const a=this._listeners;return a===void 0?!1:a[t]!==void 0&&a[t].indexOf(n)!==-1}removeEventListener(t,n){const a=this._listeners;if(a===void 0)return;const o=a[t];if(o!==void 0){const c=o.indexOf(n);c!==-1&&o.splice(c,1)}}dispatchEvent(t){const n=this._listeners;if(n===void 0)return;const a=n[t.type];if(a!==void 0){t.target=this;const o=a.slice(0);for(let c=0,u=o.length;c<u;c++)o[c].call(this,t);t.target=null}}}const Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xu=Math.PI/180,bp=180/Math.PI;function io(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(Hn[r&255]+Hn[r>>8&255]+Hn[r>>16&255]+Hn[r>>24&255]+"-"+Hn[t&255]+Hn[t>>8&255]+"-"+Hn[t>>16&15|64]+Hn[t>>24&255]+"-"+Hn[n&63|128]+Hn[n>>8&255]+"-"+Hn[n>>16&255]+Hn[n>>24&255]+Hn[a&255]+Hn[a>>8&255]+Hn[a>>16&255]+Hn[a>>24&255]).toLowerCase()}function Te(r,t,n){return Math.max(t,Math.min(n,r))}function $M(r,t){return(r%t+t)%t}function ed(r,t,n){return(1-n)*r+n*t}function tl(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ei(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const sm=class sm{constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,a=this.y,o=t.elements;return this.x=o[0]*n+o[3]*a+o[6],this.y=o[1]*n+o[4]*a+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Te(this.x,t.x,n.x),this.y=Te(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=Te(this.x,t,n),this.y=Te(this.y,t,n),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Te(a,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(t)/n;return Math.acos(Te(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,a=this.y-t.y;return n*n+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const a=Math.cos(n),o=Math.sin(n),c=this.x-t.x,u=this.y-t.y;return this.x=c*a-u*o+t.x,this.y=c*o+u*a+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sm.prototype.isVector2=!0;let Lt=sm;class ao{constructor(t=0,n=0,a=0,o=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=a,this._w=o}static slerpFlat(t,n,a,o,c,u,d){let m=a[o+0],p=a[o+1],v=a[o+2],_=a[o+3],g=c[u+0],x=c[u+1],E=c[u+2],R=c[u+3];if(_!==R||m!==g||p!==x||v!==E){let S=m*g+p*x+v*E+_*R;S<0&&(g=-g,x=-x,E=-E,R=-R,S=-S);let y=1-d;if(S<.9995){const w=Math.acos(S),D=Math.sin(w);y=Math.sin(y*w)/D,d=Math.sin(d*w)/D,m=m*y+g*d,p=p*y+x*d,v=v*y+E*d,_=_*y+R*d}else{m=m*y+g*d,p=p*y+x*d,v=v*y+E*d,_=_*y+R*d;const w=1/Math.sqrt(m*m+p*p+v*v+_*_);m*=w,p*=w,v*=w,_*=w}}t[n]=m,t[n+1]=p,t[n+2]=v,t[n+3]=_}static multiplyQuaternionsFlat(t,n,a,o,c,u){const d=a[o],m=a[o+1],p=a[o+2],v=a[o+3],_=c[u],g=c[u+1],x=c[u+2],E=c[u+3];return t[n]=d*E+v*_+m*x-p*g,t[n+1]=m*E+v*g+p*_-d*x,t[n+2]=p*E+v*x+d*g-m*_,t[n+3]=v*E-d*_-m*g-p*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,a,o){return this._x=t,this._y=n,this._z=a,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const a=t._x,o=t._y,c=t._z,u=t._order,d=Math.cos,m=Math.sin,p=d(a/2),v=d(o/2),_=d(c/2),g=m(a/2),x=m(o/2),E=m(c/2);switch(u){case"XYZ":this._x=g*v*_+p*x*E,this._y=p*x*_-g*v*E,this._z=p*v*E+g*x*_,this._w=p*v*_-g*x*E;break;case"YXZ":this._x=g*v*_+p*x*E,this._y=p*x*_-g*v*E,this._z=p*v*E-g*x*_,this._w=p*v*_+g*x*E;break;case"ZXY":this._x=g*v*_-p*x*E,this._y=p*x*_+g*v*E,this._z=p*v*E+g*x*_,this._w=p*v*_-g*x*E;break;case"ZYX":this._x=g*v*_-p*x*E,this._y=p*x*_+g*v*E,this._z=p*v*E-g*x*_,this._w=p*v*_+g*x*E;break;case"YZX":this._x=g*v*_+p*x*E,this._y=p*x*_+g*v*E,this._z=p*v*E-g*x*_,this._w=p*v*_-g*x*E;break;case"XZY":this._x=g*v*_-p*x*E,this._y=p*x*_-g*v*E,this._z=p*v*E+g*x*_,this._w=p*v*_+g*x*E;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const a=n/2,o=Math.sin(a);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,a=n[0],o=n[4],c=n[8],u=n[1],d=n[5],m=n[9],p=n[2],v=n[6],_=n[10],g=a+d+_;if(g>0){const x=.5/Math.sqrt(g+1);this._w=.25/x,this._x=(v-m)*x,this._y=(c-p)*x,this._z=(u-o)*x}else if(a>d&&a>_){const x=2*Math.sqrt(1+a-d-_);this._w=(v-m)/x,this._x=.25*x,this._y=(o+u)/x,this._z=(c+p)/x}else if(d>_){const x=2*Math.sqrt(1+d-a-_);this._w=(c-p)/x,this._x=(o+u)/x,this._y=.25*x,this._z=(m+v)/x}else{const x=2*Math.sqrt(1+_-a-d);this._w=(u-o)/x,this._x=(c+p)/x,this._y=(m+v)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let a=t.dot(n)+1;return a<1e-8?(a=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=a):(this._x=0,this._y=-t.z,this._z=t.y,this._w=a)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=a),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,n){const a=this.angleTo(t);if(a===0)return this;const o=Math.min(1,n/a);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const a=t._x,o=t._y,c=t._z,u=t._w,d=n._x,m=n._y,p=n._z,v=n._w;return this._x=a*v+u*d+o*p-c*m,this._y=o*v+u*m+c*d-a*p,this._z=c*v+u*p+a*m-o*d,this._w=u*v-a*d-o*m-c*p,this._onChangeCallback(),this}slerp(t,n){let a=t._x,o=t._y,c=t._z,u=t._w,d=this.dot(t);d<0&&(a=-a,o=-o,c=-c,u=-u,d=-d);let m=1-n;if(d<.9995){const p=Math.acos(d),v=Math.sin(p);m=Math.sin(m*p)/v,n=Math.sin(n*p)/v,this._x=this._x*m+a*n,this._y=this._y*m+o*n,this._z=this._z*m+c*n,this._w=this._w*m+u*n,this._onChangeCallback()}else this._x=this._x*m+a*n,this._y=this._y*m+o*n,this._z=this._z*m+c*n,this._w=this._w*m+u*n,this.normalize();return this}slerpQuaternions(t,n,a){return this.copy(t).slerp(n,a)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),a=Math.random(),o=Math.sqrt(1-a),c=Math.sqrt(a);return this.set(o*Math.sin(t),o*Math.cos(t),c*Math.sin(n),c*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const rm=class rm{constructor(t=0,n=0,a=0){this.x=t,this.y=n,this.z=a}set(t,n,a){return a===void 0&&(a=this.z),this.x=t,this.y=n,this.z=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(r_.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(r_.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,a=this.y,o=this.z,c=t.elements;return this.x=c[0]*n+c[3]*a+c[6]*o,this.y=c[1]*n+c[4]*a+c[7]*o,this.z=c[2]*n+c[5]*a+c[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,a=this.y,o=this.z,c=t.elements,u=1/(c[3]*n+c[7]*a+c[11]*o+c[15]);return this.x=(c[0]*n+c[4]*a+c[8]*o+c[12])*u,this.y=(c[1]*n+c[5]*a+c[9]*o+c[13])*u,this.z=(c[2]*n+c[6]*a+c[10]*o+c[14])*u,this}applyQuaternion(t){const n=this.x,a=this.y,o=this.z,c=t.x,u=t.y,d=t.z,m=t.w,p=2*(u*o-d*a),v=2*(d*n-c*o),_=2*(c*a-u*n);return this.x=n+m*p+u*_-d*v,this.y=a+m*v+d*p-c*_,this.z=o+m*_+c*v-u*p,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,a=this.y,o=this.z,c=t.elements;return this.x=c[0]*n+c[4]*a+c[8]*o,this.y=c[1]*n+c[5]*a+c[9]*o,this.z=c[2]*n+c[6]*a+c[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Te(this.x,t.x,n.x),this.y=Te(this.y,t.y,n.y),this.z=Te(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=Te(this.x,t,n),this.y=Te(this.y,t,n),this.z=Te(this.z,t,n),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Te(a,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this.z=t.z+(n.z-t.z)*a,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const a=t.x,o=t.y,c=t.z,u=n.x,d=n.y,m=n.z;return this.x=o*m-c*d,this.y=c*u-a*m,this.z=a*d-o*u,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const a=t.dot(this)/n;return this.copy(t).multiplyScalar(a)}projectOnPlane(t){return nd.copy(this).projectOnVector(t),this.sub(nd)}reflect(t){return this.sub(nd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(t)/n;return Math.acos(Te(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,a=this.y-t.y,o=this.z-t.z;return n*n+a*a+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,a){const o=Math.sin(n)*t;return this.x=o*Math.sin(a),this.y=Math.cos(n)*t,this.z=o*Math.cos(a),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,a){return this.x=t*Math.sin(n),this.y=a,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),a=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=a,this.z=o,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,a=Math.sqrt(1-n*n);return this.x=a*Math.cos(t),this.y=n,this.z=a*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};rm.prototype.isVector3=!0;let X=rm;const nd=new X,r_=new ao,om=class om{constructor(t,n,a,o,c,u,d,m,p){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,a,o,c,u,d,m,p)}set(t,n,a,o,c,u,d,m,p){const v=this.elements;return v[0]=t,v[1]=o,v[2]=d,v[3]=n,v[4]=c,v[5]=m,v[6]=a,v[7]=u,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,a=t.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],this}extractBasis(t,n,a){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const a=t.elements,o=n.elements,c=this.elements,u=a[0],d=a[3],m=a[6],p=a[1],v=a[4],_=a[7],g=a[2],x=a[5],E=a[8],R=o[0],S=o[3],y=o[6],w=o[1],D=o[4],A=o[7],N=o[2],L=o[5],O=o[8];return c[0]=u*R+d*w+m*N,c[3]=u*S+d*D+m*L,c[6]=u*y+d*A+m*O,c[1]=p*R+v*w+_*N,c[4]=p*S+v*D+_*L,c[7]=p*y+v*A+_*O,c[2]=g*R+x*w+E*N,c[5]=g*S+x*D+E*L,c[8]=g*y+x*A+E*O,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],a=t[1],o=t[2],c=t[3],u=t[4],d=t[5],m=t[6],p=t[7],v=t[8];return n*u*v-n*d*p-a*c*v+a*d*m+o*c*p-o*u*m}invert(){const t=this.elements,n=t[0],a=t[1],o=t[2],c=t[3],u=t[4],d=t[5],m=t[6],p=t[7],v=t[8],_=v*u-d*p,g=d*m-v*c,x=p*c-u*m,E=n*_+a*g+o*x;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/E;return t[0]=_*R,t[1]=(o*p-v*a)*R,t[2]=(d*a-o*u)*R,t[3]=g*R,t[4]=(v*n-o*m)*R,t[5]=(o*c-d*n)*R,t[6]=x*R,t[7]=(a*m-p*n)*R,t[8]=(u*n-a*c)*R,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,a,o,c,u,d){const m=Math.cos(c),p=Math.sin(c);return this.set(a*m,a*p,-a*(m*u+p*d)+u+t,-o*p,o*m,-o*(-p*u+m*d)+d+n,0,0,1),this}scale(t,n){return Jr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(id.makeScale(t,n)),this}rotate(t){return Jr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(id.makeRotation(-t)),this}translate(t,n){return Jr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(id.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,-a,0,a,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,a=t.elements;for(let o=0;o<9;o++)if(n[o]!==a[o])return!1;return!0}fromArray(t,n=0){for(let a=0;a<9;a++)this.elements[a]=t[a+n];return this}toArray(t=[],n=0){const a=this.elements;return t[n]=a[0],t[n+1]=a[1],t[n+2]=a[2],t[n+3]=a[3],t[n+4]=a[4],t[n+5]=a[5],t[n+6]=a[6],t[n+7]=a[7],t[n+8]=a[8],t}clone(){return new this.constructor().fromArray(this.elements)}};om.prototype.isMatrix3=!0;let ge=om;const id=new ge,o_=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),l_=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function t1(){const r={enabled:!0,workingColorSpace:bu,spaces:{},convert:function(o,c,u){return this.enabled===!1||c===u||!c||!u||(this.spaces[c].transfer===qe&&(o.r=Ca(o.r),o.g=Ca(o.g),o.b=Ca(o.b)),this.spaces[c].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[c].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===qe&&(o.r=Qr(o.r),o.g=Qr(o.g),o.b=Qr(o.b))),o},workingToColorSpace:function(o,c){return this.convert(o,this.workingColorSpace,c)},colorSpaceToWorking:function(o,c){return this.convert(o,c,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===ps?Tu:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,c=this.workingColorSpace){return o.fromArray(this.spaces[c].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,c,u){return o.copy(this.spaces[c].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,c){return Jr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(o,c)},toWorkingColorSpace:function(o,c){return Jr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(o,c)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],a=[.3127,.329];return r.define({[bu]:{primaries:t,whitePoint:a,transfer:Tu,toXYZ:o_,fromXYZ:l_,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:mi},outputColorSpaceConfig:{drawingBufferColorSpace:mi}},[mi]:{primaries:t,whitePoint:a,transfer:qe,toXYZ:o_,fromXYZ:l_,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:mi}}}),r}const Ne=t1();function Ca(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Qr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Pr;class e1{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let a;if(t instanceof HTMLCanvasElement)a=t;else{Pr===void 0&&(Pr=Au("canvas")),Pr.width=t.width,Pr.height=t.height;const o=Pr.getContext("2d");t instanceof ImageData?o.putImageData(t,0,0):o.drawImage(t,0,0,t.width,t.height),a=Pr}return a.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=Au("canvas");n.width=t.width,n.height=t.height;const a=n.getContext("2d");a.drawImage(t,0,0,t.width,t.height);const o=a.getImageData(0,0,t.width,t.height),c=o.data;for(let u=0;u<c.length;u++)c[u]=Ca(c[u]/255)*255;return a.putImageData(o,0,0),n}else if(t.data){const n=t.data.slice(0);for(let a=0;a<n.length;a++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[a]=Math.floor(Ca(n[a]/255)*255):n[a]=Ca(n[a]);return{data:n,width:t.width,height:t.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let n1=0;class qp{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=io(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const a={uuid:this.uuid,url:""},o=this.data;if(o!==null){let c;if(Array.isArray(o)){c=[];for(let u=0,d=o.length;u<d;u++)o[u].isDataTexture?c.push(ad(o[u].image)):c.push(ad(o[u]))}else c=ad(o);a.url=c}return n||(t.images[this.uuid]=a),a}}function ad(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?e1.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}let i1=0;const sd=new X;class Yn extends js{constructor(t=Yn.DEFAULT_IMAGE,n=Yn.DEFAULT_MAPPING,a=Aa,o=Aa,c=Dn,u=qs,d=Fi,m=gi,p=Yn.DEFAULT_ANISOTROPY,v=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=io(),this.name="",this.source=new qp(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=a,this.wrapT=o,this.magFilter=c,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=m,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(sd).x}get height(){return this.source.getSize(sd).y}get depth(){return this.source.getSize(sd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const n in t){const a=t[n];if(a===void 0){he(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){he(`Texture.setValues(): property '${n}' does not exist.`);continue}o&&a&&o.isVector2&&a.isVector2||o&&a&&o.isVector3&&a.isVector3||o&&a&&o.isMatrix3&&a.isMatrix3?o.copy(a):this[n]=a}}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),n||(t.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_x)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qd:t.x=t.x-Math.floor(t.x);break;case Aa:t.x=t.x<0?0:1;break;case Yd:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qd:t.y=t.y-Math.floor(t.y);break;case Aa:t.y=t.y<0?0:1;break;case Yd:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=_x;Yn.DEFAULT_ANISOTROPY=1;const lm=class lm{constructor(t=0,n=0,a=0,o=1){this.x=t,this.y=n,this.z=a,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,a,o){return this.x=t,this.y=n,this.z=a,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,a=this.y,o=this.z,c=this.w,u=t.elements;return this.x=u[0]*n+u[4]*a+u[8]*o+u[12]*c,this.y=u[1]*n+u[5]*a+u[9]*o+u[13]*c,this.z=u[2]*n+u[6]*a+u[10]*o+u[14]*c,this.w=u[3]*n+u[7]*a+u[11]*o+u[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,a,o,c;const m=t.elements,p=m[0],v=m[4],_=m[8],g=m[1],x=m[5],E=m[9],R=m[2],S=m[6],y=m[10];if(Math.abs(v-g)<.01&&Math.abs(_-R)<.01&&Math.abs(E-S)<.01){if(Math.abs(v+g)<.1&&Math.abs(_+R)<.1&&Math.abs(E+S)<.1&&Math.abs(p+x+y-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const D=(p+1)/2,A=(x+1)/2,N=(y+1)/2,L=(v+g)/4,O=(_+R)/4,b=(E+S)/4;return D>A&&D>N?D<.01?(a=0,o=.707106781,c=.707106781):(a=Math.sqrt(D),o=L/a,c=O/a):A>N?A<.01?(a=.707106781,o=0,c=.707106781):(o=Math.sqrt(A),a=L/o,c=b/o):N<.01?(a=.707106781,o=.707106781,c=0):(c=Math.sqrt(N),a=O/c,o=b/c),this.set(a,o,c,n),this}let w=Math.sqrt((S-E)*(S-E)+(_-R)*(_-R)+(g-v)*(g-v));return Math.abs(w)<.001&&(w=1),this.x=(S-E)/w,this.y=(_-R)/w,this.z=(g-v)/w,this.w=Math.acos((p+x+y-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Te(this.x,t.x,n.x),this.y=Te(this.y,t.y,n.y),this.z=Te(this.z,t.z,n.z),this.w=Te(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=Te(this.x,t,n),this.y=Te(this.y,t,n),this.z=Te(this.z,t,n),this.w=Te(this.w,t,n),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Te(a,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this.z=t.z+(n.z-t.z)*a,this.w=t.w+(n.w-t.w)*a,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lm.prototype.isVector4=!0;let ln=lm;class a1 extends js{constructor(t=1,n=1,a={}){super(),a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},a),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=a.depth,this.scissor=new ln(0,0,t,n),this.scissorTest=!1,this.viewport=new ln(0,0,t,n),this.textures=[];const o={width:t,height:n,depth:a.depth},c=new Yn(o),u=a.count;for(let d=0;d<u;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview,this.useArrayDepthTexture=a.useArrayDepthTexture}_setTextureOptions(t={}){const n={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,a=1){if(this.width!==t||this.height!==n||this.depth!==a){this.width=t,this.height=n,this.depth=a;for(let o=0,c=this.textures.length;o<c;o++)this.textures[o].image.width=t,this.textures[o].image.height=n,this.textures[o].image.depth=a,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,a=t.textures.length;n<a;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const o=Object.assign({},t.textures[n].image);this.textures[n].source=new qp(o)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hi extends a1{constructor(t=1,n=1,a={}){super(t,n,a),this.isWebGLRenderTarget=!0}}class Ax extends Yn{constructor(t=null,n=1,a=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:a,depth:o},this.magFilter=zn,this.minFilter=zn,this.wrapR=Aa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class s1 extends Yn{constructor(t=null,n=1,a=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:a,depth:o},this.magFilter=zn,this.minFilter=zn,this.wrapR=Aa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Uu=class Uu{constructor(t,n,a,o,c,u,d,m,p,v,_,g,x,E,R,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,a,o,c,u,d,m,p,v,_,g,x,E,R,S)}set(t,n,a,o,c,u,d,m,p,v,_,g,x,E,R,S){const y=this.elements;return y[0]=t,y[4]=n,y[8]=a,y[12]=o,y[1]=c,y[5]=u,y[9]=d,y[13]=m,y[2]=p,y[6]=v,y[10]=_,y[14]=g,y[3]=x,y[7]=E,y[11]=R,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Uu().fromArray(this.elements)}copy(t){const n=this.elements,a=t.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],n[9]=a[9],n[10]=a[10],n[11]=a[11],n[12]=a[12],n[13]=a[13],n[14]=a[14],n[15]=a[15],this}copyPosition(t){const n=this.elements,a=t.elements;return n[12]=a[12],n[13]=a[13],n[14]=a[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,a){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),a.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this)}makeBasis(t,n,a){return this.set(t.x,n.x,a.x,0,t.y,n.y,a.y,0,t.z,n.z,a.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const n=this.elements,a=t.elements,o=1/zr.setFromMatrixColumn(t,0).length(),c=1/zr.setFromMatrixColumn(t,1).length(),u=1/zr.setFromMatrixColumn(t,2).length();return n[0]=a[0]*o,n[1]=a[1]*o,n[2]=a[2]*o,n[3]=0,n[4]=a[4]*c,n[5]=a[5]*c,n[6]=a[6]*c,n[7]=0,n[8]=a[8]*u,n[9]=a[9]*u,n[10]=a[10]*u,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,a=t.x,o=t.y,c=t.z,u=Math.cos(a),d=Math.sin(a),m=Math.cos(o),p=Math.sin(o),v=Math.cos(c),_=Math.sin(c);if(t.order==="XYZ"){const g=u*v,x=u*_,E=d*v,R=d*_;n[0]=m*v,n[4]=-m*_,n[8]=p,n[1]=x+E*p,n[5]=g-R*p,n[9]=-d*m,n[2]=R-g*p,n[6]=E+x*p,n[10]=u*m}else if(t.order==="YXZ"){const g=m*v,x=m*_,E=p*v,R=p*_;n[0]=g+R*d,n[4]=E*d-x,n[8]=u*p,n[1]=u*_,n[5]=u*v,n[9]=-d,n[2]=x*d-E,n[6]=R+g*d,n[10]=u*m}else if(t.order==="ZXY"){const g=m*v,x=m*_,E=p*v,R=p*_;n[0]=g-R*d,n[4]=-u*_,n[8]=E+x*d,n[1]=x+E*d,n[5]=u*v,n[9]=R-g*d,n[2]=-u*p,n[6]=d,n[10]=u*m}else if(t.order==="ZYX"){const g=u*v,x=u*_,E=d*v,R=d*_;n[0]=m*v,n[4]=E*p-x,n[8]=g*p+R,n[1]=m*_,n[5]=R*p+g,n[9]=x*p-E,n[2]=-p,n[6]=d*m,n[10]=u*m}else if(t.order==="YZX"){const g=u*m,x=u*p,E=d*m,R=d*p;n[0]=m*v,n[4]=R-g*_,n[8]=E*_+x,n[1]=_,n[5]=u*v,n[9]=-d*v,n[2]=-p*v,n[6]=x*_+E,n[10]=g-R*_}else if(t.order==="XZY"){const g=u*m,x=u*p,E=d*m,R=d*p;n[0]=m*v,n[4]=-_,n[8]=p*v,n[1]=g*_+R,n[5]=u*v,n[9]=x*_-E,n[2]=E*_-x,n[6]=d*v,n[10]=R*_+g}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(r1,t,o1)}lookAt(t,n,a){const o=this.elements;return di.subVectors(t,n),di.lengthSq()===0&&(di.z=1),di.normalize(),os.crossVectors(a,di),os.lengthSq()===0&&(Math.abs(a.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),os.crossVectors(a,di)),os.normalize(),Bc.crossVectors(di,os),o[0]=os.x,o[4]=Bc.x,o[8]=di.x,o[1]=os.y,o[5]=Bc.y,o[9]=di.y,o[2]=os.z,o[6]=Bc.z,o[10]=di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const a=t.elements,o=n.elements,c=this.elements,u=a[0],d=a[4],m=a[8],p=a[12],v=a[1],_=a[5],g=a[9],x=a[13],E=a[2],R=a[6],S=a[10],y=a[14],w=a[3],D=a[7],A=a[11],N=a[15],L=o[0],O=o[4],b=o[8],P=o[12],G=o[1],H=o[5],Z=o[9],ut=o[13],et=o[2],k=o[6],B=o[10],F=o[14],Q=o[3],nt=o[7],St=o[11],z=o[15];return c[0]=u*L+d*G+m*et+p*Q,c[4]=u*O+d*H+m*k+p*nt,c[8]=u*b+d*Z+m*B+p*St,c[12]=u*P+d*ut+m*F+p*z,c[1]=v*L+_*G+g*et+x*Q,c[5]=v*O+_*H+g*k+x*nt,c[9]=v*b+_*Z+g*B+x*St,c[13]=v*P+_*ut+g*F+x*z,c[2]=E*L+R*G+S*et+y*Q,c[6]=E*O+R*H+S*k+y*nt,c[10]=E*b+R*Z+S*B+y*St,c[14]=E*P+R*ut+S*F+y*z,c[3]=w*L+D*G+A*et+N*Q,c[7]=w*O+D*H+A*k+N*nt,c[11]=w*b+D*Z+A*B+N*St,c[15]=w*P+D*ut+A*F+N*z,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],a=t[4],o=t[8],c=t[12],u=t[1],d=t[5],m=t[9],p=t[13],v=t[2],_=t[6],g=t[10],x=t[14],E=t[3],R=t[7],S=t[11],y=t[15],w=m*x-p*g,D=d*x-p*_,A=d*g-m*_,N=u*x-p*v,L=u*g-m*v,O=u*_-d*v;return n*(R*w-S*D+y*A)-a*(E*w-S*N+y*L)+o*(E*D-R*N+y*O)-c*(E*A-R*L+S*O)}determinantAffine(){const t=this.elements,n=t[0],a=t[4],o=t[8],c=t[1],u=t[5],d=t[9],m=t[2],p=t[6],v=t[10];return n*(u*v-d*p)-a*(c*v-d*m)+o*(c*p-u*m)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,a){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=n,o[14]=a),this}invert(){const t=this.elements,n=t[0],a=t[1],o=t[2],c=t[3],u=t[4],d=t[5],m=t[6],p=t[7],v=t[8],_=t[9],g=t[10],x=t[11],E=t[12],R=t[13],S=t[14],y=t[15],w=n*d-a*u,D=n*m-o*u,A=n*p-c*u,N=a*m-o*d,L=a*p-c*d,O=o*p-c*m,b=v*R-_*E,P=v*S-g*E,G=v*y-x*E,H=_*S-g*R,Z=_*y-x*R,ut=g*y-x*S,et=w*ut-D*Z+A*H+N*G-L*P+O*b;if(et===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/et;return t[0]=(d*ut-m*Z+p*H)*k,t[1]=(o*Z-a*ut-c*H)*k,t[2]=(R*O-S*L+y*N)*k,t[3]=(g*L-_*O-x*N)*k,t[4]=(m*G-u*ut-p*P)*k,t[5]=(n*ut-o*G+c*P)*k,t[6]=(S*A-E*O-y*D)*k,t[7]=(v*O-g*A+x*D)*k,t[8]=(u*Z-d*G+p*b)*k,t[9]=(a*G-n*Z-c*b)*k,t[10]=(E*L-R*A+y*w)*k,t[11]=(_*A-v*L-x*w)*k,t[12]=(d*P-u*H-m*b)*k,t[13]=(n*H-a*P+o*b)*k,t[14]=(R*D-E*N-S*w)*k,t[15]=(v*N-_*D+g*w)*k,this}scale(t){const n=this.elements,a=t.x,o=t.y,c=t.z;return n[0]*=a,n[4]*=o,n[8]*=c,n[1]*=a,n[5]*=o,n[9]*=c,n[2]*=a,n[6]*=o,n[10]*=c,n[3]*=a,n[7]*=o,n[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,a,o))}makeTranslation(t,n,a){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,a,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),a=Math.sin(t);return this.set(1,0,0,0,0,n,-a,0,0,a,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,0,a,0,0,1,0,0,-a,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,-a,0,0,a,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const a=Math.cos(n),o=Math.sin(n),c=1-a,u=t.x,d=t.y,m=t.z,p=c*u,v=c*d;return this.set(p*u+a,p*d-o*m,p*m+o*d,0,p*d+o*m,v*d+a,v*m-o*u,0,p*m-o*d,v*m+o*u,c*m*m+a,0,0,0,0,1),this}makeScale(t,n,a){return this.set(t,0,0,0,0,n,0,0,0,0,a,0,0,0,0,1),this}makeShear(t,n,a,o,c,u){return this.set(1,a,c,0,t,1,u,0,n,o,1,0,0,0,0,1),this}compose(t,n,a){const o=this.elements,c=n._x,u=n._y,d=n._z,m=n._w,p=c+c,v=u+u,_=d+d,g=c*p,x=c*v,E=c*_,R=u*v,S=u*_,y=d*_,w=m*p,D=m*v,A=m*_,N=a.x,L=a.y,O=a.z;return o[0]=(1-(R+y))*N,o[1]=(x+A)*N,o[2]=(E-D)*N,o[3]=0,o[4]=(x-A)*L,o[5]=(1-(g+y))*L,o[6]=(S+w)*L,o[7]=0,o[8]=(E+D)*O,o[9]=(S-w)*O,o[10]=(1-(g+R))*O,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,n,a){const o=this.elements;t.x=o[12],t.y=o[13],t.z=o[14];const c=this.determinantAffine();if(c===0)return a.set(1,1,1),n.identity(),this;let u=zr.set(o[0],o[1],o[2]).length();const d=zr.set(o[4],o[5],o[6]).length(),m=zr.set(o[8],o[9],o[10]).length();c<0&&(u=-u),Oi.copy(this);const p=1/u,v=1/d,_=1/m;return Oi.elements[0]*=p,Oi.elements[1]*=p,Oi.elements[2]*=p,Oi.elements[4]*=v,Oi.elements[5]*=v,Oi.elements[6]*=v,Oi.elements[8]*=_,Oi.elements[9]*=_,Oi.elements[10]*=_,n.setFromRotationMatrix(Oi),a.x=u,a.y=d,a.z=m,this}makePerspective(t,n,a,o,c,u,d=Qi,m=!1){const p=this.elements,v=2*c/(n-t),_=2*c/(a-o),g=(n+t)/(n-t),x=(a+o)/(a-o);let E,R;if(m)E=c/(u-c),R=u*c/(u-c);else if(d===Qi)E=-(u+c)/(u-c),R=-2*u*c/(u-c);else if(d===xl)E=-u/(u-c),R=-u*c/(u-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=_,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=R,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,n,a,o,c,u,d=Qi,m=!1){const p=this.elements,v=2/(n-t),_=2/(a-o),g=-(n+t)/(n-t),x=-(a+o)/(a-o);let E,R;if(m)E=1/(u-c),R=u/(u-c);else if(d===Qi)E=-2/(u-c),R=-(u+c)/(u-c);else if(d===xl)E=-1/(u-c),R=-c/(u-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=0,p[12]=g,p[1]=0,p[5]=_,p[9]=0,p[13]=x,p[2]=0,p[6]=0,p[10]=E,p[14]=R,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const n=this.elements,a=t.elements;for(let o=0;o<16;o++)if(n[o]!==a[o])return!1;return!0}fromArray(t,n=0){for(let a=0;a<16;a++)this.elements[a]=t[a+n];return this}toArray(t=[],n=0){const a=this.elements;return t[n]=a[0],t[n+1]=a[1],t[n+2]=a[2],t[n+3]=a[3],t[n+4]=a[4],t[n+5]=a[5],t[n+6]=a[6],t[n+7]=a[7],t[n+8]=a[8],t[n+9]=a[9],t[n+10]=a[10],t[n+11]=a[11],t[n+12]=a[12],t[n+13]=a[13],t[n+14]=a[14],t[n+15]=a[15],t}};Uu.prototype.isMatrix4=!0;let Je=Uu;const zr=new X,Oi=new Je,r1=new X(0,0,0),o1=new X(1,1,1),os=new X,Bc=new X,di=new X,c_=new Je,u_=new ao;class Na{constructor(t=0,n=0,a=0,o=Na.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=a,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,a,o=this._order){return this._x=t,this._y=n,this._z=a,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,a=!0){const o=t.elements,c=o[0],u=o[4],d=o[8],m=o[1],p=o[5],v=o[9],_=o[2],g=o[6],x=o[10];switch(n){case"XYZ":this._y=Math.asin(Te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,x),this._z=Math.atan2(-u,c)):(this._x=Math.atan2(g,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,x),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-_,c),this._z=0);break;case"ZXY":this._x=Math.asin(Te(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-_,x),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-Te(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(g,x),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(Te(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-_,c)):(this._x=0,this._y=Math.atan2(d,x));break;case"XZY":this._z=Math.asin(-Te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(g,p),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-v,x),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,a===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,a){return c_.makeRotationFromQuaternion(t),this.setFromRotationMatrix(c_,n,a)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return u_.setFromEuler(this),this.setFromQuaternion(u_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Na.DEFAULT_ORDER="XYZ";class Rx{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let l1=0;const f_=new X,Ir=new ao,ya=new Je,Fc=new X,el=new X,c1=new X,u1=new ao,h_=new X(1,0,0),d_=new X(0,1,0),p_=new X(0,0,1),m_={type:"added"},f1={type:"removed"},Br={type:"childadded",child:null},rd={type:"childremoved",child:null};class pn extends js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=io(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pn.DEFAULT_UP.clone();const t=new X,n=new Na,a=new ao,o=new X(1,1,1);function c(){a.setFromEuler(n,!1)}function u(){n.setFromQuaternion(a,void 0,!1)}n._onChange(c),a._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Je},normalMatrix:{value:new ge}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=pn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Ir.setFromAxisAngle(t,n),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(t,n){return Ir.setFromAxisAngle(t,n),this.quaternion.premultiply(Ir),this}rotateX(t){return this.rotateOnAxis(h_,t)}rotateY(t){return this.rotateOnAxis(d_,t)}rotateZ(t){return this.rotateOnAxis(p_,t)}translateOnAxis(t,n){return f_.copy(t).applyQuaternion(this.quaternion),this.position.add(f_.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(h_,t)}translateY(t){return this.translateOnAxis(d_,t)}translateZ(t){return this.translateOnAxis(p_,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ya.copy(this.matrixWorld).invert())}lookAt(t,n,a){t.isVector3?Fc.copy(t):Fc.set(t,n,a);const o=this.parent;this.updateWorldMatrix(!0,!1),el.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ya.lookAt(el,Fc,this.up):ya.lookAt(Fc,el,this.up),this.quaternion.setFromRotationMatrix(ya),o&&(ya.extractRotation(o.matrixWorld),Ir.setFromRotationMatrix(ya),this.quaternion.premultiply(Ir.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(Oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(m_),Br.child=t,this.dispatchEvent(Br),Br.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(f1),rd.child=t,this.dispatchEvent(rd),rd.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ya.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ya.multiply(t.parent.matrixWorld)),t.applyMatrix4(ya),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(m_),Br.child=t,this.dispatchEvent(Br),Br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let a=0,o=this.children.length;a<o;a++){const u=this.children[a].getObjectByProperty(t,n);if(u!==void 0)return u}}getObjectsByProperty(t,n,a=[]){this[t]===n&&a.push(this);const o=this.children;for(let c=0,u=o.length;c<u;c++)o[c].getObjectsByProperty(t,n,a);return a}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(el,t,c1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(el,u1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const n=t.x,a=t.y,o=t.z,c=this.matrix.elements;c[12]+=n-c[0]*n-c[4]*a-c[8]*o,c[13]+=a-c[1]*n-c[5]*a-c[9]*o,c[14]+=o-c[2]*n-c[6]*a-c[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].updateMatrixWorld(t)}updateWorldMatrix(t,n,a=!1){const o=this.parent;if(t===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||a)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,a=!0),n===!0){const c=this.children;for(let u=0,d=c.length;u<d;u++)c[u].updateWorldMatrix(!1,!0,a)}}toJSON(t){const n=t===void 0||typeof t=="string",a={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),this.static!==!1&&(o.static=this.static),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(d=>({...d})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(t),o.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function c(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(t)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=c(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let p=0,v=m.length;p<v;p++){const _=m[p];c(t.shapes,_)}else c(t.shapes,m)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,p=this.material.length;m<p;m++)d.push(c(t.materials,this.material[m]));o.material=d}else o.material=c(t.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];o.animations.push(c(t.animations,m))}}if(n){const d=u(t.geometries),m=u(t.materials),p=u(t.textures),v=u(t.images),_=u(t.shapes),g=u(t.skeletons),x=u(t.animations),E=u(t.nodes);d.length>0&&(a.geometries=d),m.length>0&&(a.materials=m),p.length>0&&(a.textures=p),v.length>0&&(a.images=v),_.length>0&&(a.shapes=_),g.length>0&&(a.skeletons=g),x.length>0&&(a.animations=x),E.length>0&&(a.nodes=E)}return a.object=o,a;function u(d){const m=[];for(const p in d){const v=d[p];delete v.metadata,m.push(v)}return m}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let a=0;a<t.children.length;a++){const o=t.children[a];this.add(o.clone())}return this}}pn.DEFAULT_UP=new X(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class wi extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const h1={type:"move"};class od{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const a of t.hand.values())this._getHandJoint(n,a)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,a){let o=null,c=null,u=null;const d=this._targetRay,m=this._grip,p=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(p&&t.hand){u=!0;for(const R of t.hand.values()){const S=n.getJointPose(R,a),y=this._getHandJoint(p,R);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const v=p.joints["index-finger-tip"],_=p.joints["thumb-tip"],g=v.position.distanceTo(_.position),x=.02,E=.005;p.inputState.pinching&&g>x+E?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!p.inputState.pinching&&g<=x-E&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else m!==null&&t.gripSpace&&(c=n.getPose(t.gripSpace,a),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:t,target:this})));d!==null&&(o=n.getPose(t.targetRaySpace,a),o===null&&c!==null&&(o=c),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(h1)))}return d!==null&&(d.visible=o!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const a=new wi;a.matrixAutoUpdate=!1,a.visible=!1,t.joints[n.jointName]=a,t.add(a)}return t.joints[n.jointName]}}const wx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},Hc={h:0,s:0,l:0};function ld(r,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?r+(t-r)*6*n:n<1/2?t:n<2/3?r+(t-r)*6*(2/3-n):r}class jt{constructor(t,n,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,a)}set(t,n,a){if(n===void 0&&a===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,n,a);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=mi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,n),this}setRGB(t,n,a,o=Ne.workingColorSpace){return this.r=t,this.g=n,this.b=a,Ne.colorSpaceToWorking(this,o),this}setHSL(t,n,a,o=Ne.workingColorSpace){if(t=$M(t,1),n=Te(n,0,1),a=Te(a,0,1),n===0)this.r=this.g=this.b=a;else{const c=a<=.5?a*(1+n):a+n-a*n,u=2*a-c;this.r=ld(u,c,t+1/3),this.g=ld(u,c,t),this.b=ld(u,c,t-1/3)}return Ne.colorSpaceToWorking(this,o),this}setStyle(t,n=mi){function a(c){c!==void 0&&parseFloat(c)<1&&he("Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const u=o[1],d=o[2];switch(u){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return a(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,n);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return a(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,n);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return a(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,n);break;default:he("Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=o[1],u=c.length;if(u===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,n);if(u===6)return this.setHex(parseInt(c,16),n);he("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=mi){const a=wx[t.toLowerCase()];return a!==void 0?this.setHex(a,n):he("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ca(t.r),this.g=Ca(t.g),this.b=Ca(t.b),this}copyLinearToSRGB(t){return this.r=Qr(t.r),this.g=Qr(t.g),this.b=Qr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mi){return Ne.workingToColorSpace(Gn.copy(this),t),Math.round(Te(Gn.r*255,0,255))*65536+Math.round(Te(Gn.g*255,0,255))*256+Math.round(Te(Gn.b*255,0,255))}getHexString(t=mi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Ne.workingColorSpace){Ne.workingToColorSpace(Gn.copy(this),n);const a=Gn.r,o=Gn.g,c=Gn.b,u=Math.max(a,o,c),d=Math.min(a,o,c);let m,p;const v=(d+u)/2;if(d===u)m=0,p=0;else{const _=u-d;switch(p=v<=.5?_/(u+d):_/(2-u-d),u){case a:m=(o-c)/_+(o<c?6:0);break;case o:m=(c-a)/_+2;break;case c:m=(a-o)/_+4;break}m/=6}return t.h=m,t.s=p,t.l=v,t}getRGB(t,n=Ne.workingColorSpace){return Ne.workingToColorSpace(Gn.copy(this),n),t.r=Gn.r,t.g=Gn.g,t.b=Gn.b,t}getStyle(t=mi){Ne.workingToColorSpace(Gn.copy(this),t);const n=Gn.r,a=Gn.g,o=Gn.b;return t!==mi?`color(${t} ${n.toFixed(3)} ${a.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(a*255)},${Math.round(o*255)})`}offsetHSL(t,n,a){return this.getHSL(ls),this.setHSL(ls.h+t,ls.s+n,ls.l+a)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,a){return this.r=t.r+(n.r-t.r)*a,this.g=t.g+(n.g-t.g)*a,this.b=t.b+(n.b-t.b)*a,this}lerpHSL(t,n){this.getHSL(ls),t.getHSL(Hc);const a=ed(ls.h,Hc.h,n),o=ed(ls.s,Hc.s,n),c=ed(ls.l,Hc.l,n);return this.setHSL(a,o,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,a=this.g,o=this.b,c=t.elements;return this.r=c[0]*n+c[3]*a+c[6]*o,this.g=c[1]*n+c[4]*a+c[7]*o,this.b=c[2]*n+c[5]*a+c[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gn=new jt;jt.NAMES=wx;class Yp{constructor(t,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new jt(t),this.density=n}clone(){return new Yp(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Zp{constructor(t,n=1,a=1e3){this.isFog=!0,this.name="",this.color=new jt(t),this.near=n,this.far=a}clone(){return new Zp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class bl extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Na,this.environmentIntensity=1,this.environmentRotation=new Na,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Pi=new X,Sa=new X,cd=new X,Ma=new X,Fr=new X,Hr=new X,g_=new X,ud=new X,fd=new X,hd=new X,dd=new ln,pd=new ln,md=new ln;class Ai{constructor(t=new X,n=new X,a=new X){this.a=t,this.b=n,this.c=a}static getNormal(t,n,a,o){o.subVectors(a,n),Pi.subVectors(t,n),o.cross(Pi);const c=o.lengthSq();return c>0?o.multiplyScalar(1/Math.sqrt(c)):o.set(0,0,0)}static getBarycoord(t,n,a,o,c){Pi.subVectors(o,n),Sa.subVectors(a,n),cd.subVectors(t,n);const u=Pi.dot(Pi),d=Pi.dot(Sa),m=Pi.dot(cd),p=Sa.dot(Sa),v=Sa.dot(cd),_=u*p-d*d;if(_===0)return c.set(0,0,0),null;const g=1/_,x=(p*m-d*v)*g,E=(u*v-d*m)*g;return c.set(1-x-E,E,x)}static containsPoint(t,n,a,o){return this.getBarycoord(t,n,a,o,Ma)===null?!1:Ma.x>=0&&Ma.y>=0&&Ma.x+Ma.y<=1}static getInterpolation(t,n,a,o,c,u,d,m){return this.getBarycoord(t,n,a,o,Ma)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,Ma.x),m.addScaledVector(u,Ma.y),m.addScaledVector(d,Ma.z),m)}static getInterpolatedAttribute(t,n,a,o,c,u){return dd.setScalar(0),pd.setScalar(0),md.setScalar(0),dd.fromBufferAttribute(t,n),pd.fromBufferAttribute(t,a),md.fromBufferAttribute(t,o),u.setScalar(0),u.addScaledVector(dd,c.x),u.addScaledVector(pd,c.y),u.addScaledVector(md,c.z),u}static isFrontFacing(t,n,a,o){return Pi.subVectors(a,n),Sa.subVectors(t,n),Pi.cross(Sa).dot(o)<0}set(t,n,a){return this.a.copy(t),this.b.copy(n),this.c.copy(a),this}setFromPointsAndIndices(t,n,a,o){return this.a.copy(t[n]),this.b.copy(t[a]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,n,a,o){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,a),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pi.subVectors(this.c,this.b),Sa.subVectors(this.a,this.b),Pi.cross(Sa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ai.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return Ai.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,a,o,c){return Ai.getInterpolation(t,this.a,this.b,this.c,n,a,o,c)}containsPoint(t){return Ai.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ai.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const a=this.a,o=this.b,c=this.c;let u,d;Fr.subVectors(o,a),Hr.subVectors(c,a),ud.subVectors(t,a);const m=Fr.dot(ud),p=Hr.dot(ud);if(m<=0&&p<=0)return n.copy(a);fd.subVectors(t,o);const v=Fr.dot(fd),_=Hr.dot(fd);if(v>=0&&_<=v)return n.copy(o);const g=m*_-v*p;if(g<=0&&m>=0&&v<=0)return u=m/(m-v),n.copy(a).addScaledVector(Fr,u);hd.subVectors(t,c);const x=Fr.dot(hd),E=Hr.dot(hd);if(E>=0&&x<=E)return n.copy(c);const R=x*p-m*E;if(R<=0&&p>=0&&E<=0)return d=p/(p-E),n.copy(a).addScaledVector(Hr,d);const S=v*E-x*_;if(S<=0&&_-v>=0&&x-E>=0)return g_.subVectors(c,o),d=(_-v)/(_-v+(x-E)),n.copy(o).addScaledVector(g_,d);const y=1/(S+R+g);return u=R*y,d=g*y,n.copy(a).addScaledVector(Fr,u).addScaledVector(Hr,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class $s{constructor(t=new X(1/0,1/0,1/0),n=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,a=t.length;n<a;n+=3)this.expandByPoint(zi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,a=t.count;n<a;n++)this.expandByPoint(zi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,a=t.length;n<a;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const a=zi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(a),this.max.copy(t).add(a),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const a=t.geometry;if(a!==void 0){const c=a.getAttribute("position");if(n===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let u=0,d=c.count;u<d;u++)t.isMesh===!0?t.getVertexPosition(u,zi):zi.fromBufferAttribute(c,u),zi.applyMatrix4(t.matrixWorld),this.expandByPoint(zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gc.copy(t.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),Gc.copy(a.boundingBox)),Gc.applyMatrix4(t.matrixWorld),this.union(Gc)}const o=t.children;for(let c=0,u=o.length;c<u;c++)this.expandByObject(o[c],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zi),zi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,a;return t.normal.x>0?(n=t.normal.x*this.min.x,a=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,a=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,a+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,a+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,a+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,a+=t.normal.z*this.min.z),n<=-t.constant&&a>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nl),Vc.subVectors(this.max,nl),Gr.subVectors(t.a,nl),Vr.subVectors(t.b,nl),kr.subVectors(t.c,nl),cs.subVectors(Vr,Gr),us.subVectors(kr,Vr),Bs.subVectors(Gr,kr);let n=[0,-cs.z,cs.y,0,-us.z,us.y,0,-Bs.z,Bs.y,cs.z,0,-cs.x,us.z,0,-us.x,Bs.z,0,-Bs.x,-cs.y,cs.x,0,-us.y,us.x,0,-Bs.y,Bs.x,0];return!gd(n,Gr,Vr,kr,Vc)||(n=[1,0,0,0,1,0,0,0,1],!gd(n,Gr,Vr,kr,Vc))?!1:(kc.crossVectors(cs,us),n=[kc.x,kc.y,kc.z],gd(n,Gr,Vr,kr,Vc))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ea[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ea[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ea[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ea[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ea[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ea[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ea[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ea[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ea),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ea=[new X,new X,new X,new X,new X,new X,new X,new X],zi=new X,Gc=new $s,Gr=new X,Vr=new X,kr=new X,cs=new X,us=new X,Bs=new X,nl=new X,Vc=new X,kc=new X,Fs=new X;function gd(r,t,n,a,o){for(let c=0,u=r.length-3;c<=u;c+=3){Fs.fromArray(r,c);const d=o.x*Math.abs(Fs.x)+o.y*Math.abs(Fs.y)+o.z*Math.abs(Fs.z),m=t.dot(Fs),p=n.dot(Fs),v=a.dot(Fs);if(Math.max(-Math.max(m,p,v),Math.min(m,p,v))>d)return!1}return!0}const Mn=new X,Xc=new Lt;let d1=0;class En extends js{constructor(t,n,a=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d1++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=a,this.usage=n_,this.updateRanges=[],this.gpuType=Bi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,a){t*=this.itemSize,a*=n.itemSize;for(let o=0,c=this.itemSize;o<c;o++)this.array[t+o]=n.array[a+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,a=this.count;n<a;n++)Xc.fromBufferAttribute(this,n),Xc.applyMatrix3(t),this.setXY(n,Xc.x,Xc.y);else if(this.itemSize===3)for(let n=0,a=this.count;n<a;n++)Mn.fromBufferAttribute(this,n),Mn.applyMatrix3(t),this.setXYZ(n,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(t){for(let n=0,a=this.count;n<a;n++)Mn.fromBufferAttribute(this,n),Mn.applyMatrix4(t),this.setXYZ(n,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let n=0,a=this.count;n<a;n++)Mn.fromBufferAttribute(this,n),Mn.applyNormalMatrix(t),this.setXYZ(n,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let n=0,a=this.count;n<a;n++)Mn.fromBufferAttribute(this,n),Mn.transformDirection(t),this.setXYZ(n,Mn.x,Mn.y,Mn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let a=this.array[t*this.itemSize+n];return this.normalized&&(a=tl(a,this.array)),a}setComponent(t,n,a){return this.normalized&&(a=ei(a,this.array)),this.array[t*this.itemSize+n]=a,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=tl(n,this.array)),n}setX(t,n){return this.normalized&&(n=ei(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=tl(n,this.array)),n}setY(t,n){return this.normalized&&(n=ei(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=tl(n,this.array)),n}setZ(t,n){return this.normalized&&(n=ei(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=tl(n,this.array)),n}setW(t,n){return this.normalized&&(n=ei(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,a){return t*=this.itemSize,this.normalized&&(n=ei(n,this.array),a=ei(a,this.array)),this.array[t+0]=n,this.array[t+1]=a,this}setXYZ(t,n,a,o){return t*=this.itemSize,this.normalized&&(n=ei(n,this.array),a=ei(a,this.array),o=ei(o,this.array)),this.array[t+0]=n,this.array[t+1]=a,this.array[t+2]=o,this}setXYZW(t,n,a,o,c){return t*=this.itemSize,this.normalized&&(n=ei(n,this.array),a=ei(a,this.array),o=ei(o,this.array),c=ei(c,this.array)),this.array[t+0]=n,this.array[t+1]=a,this.array[t+2]=o,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==n_&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}}class Cx extends En{constructor(t,n,a){super(new Uint16Array(t),n,a)}}class Dx extends En{constructor(t,n,a){super(new Uint32Array(t),n,a)}}class Qe extends En{constructor(t,n,a){super(new Float32Array(t),n,a)}}const p1=new $s,il=new X,vd=new X;class tr{constructor(t=new X,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const a=this.center;n!==void 0?a.copy(n):p1.setFromPoints(t).getCenter(a);let o=0;for(let c=0,u=t.length;c<u;c++)o=Math.max(o,a.distanceToSquared(t[c]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const a=this.center.distanceToSquared(t);return n.copy(t),a>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;il.subVectors(t,this.center);const n=il.lengthSq();if(n>this.radius*this.radius){const a=Math.sqrt(n),o=(a-this.radius)*.5;this.center.addScaledVector(il,o/a),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(il.copy(t.center).add(vd)),this.expandByPoint(il.copy(t.center).sub(vd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let m1=0;const Ti=new Je,_d=new pn,Xr=new X,pi=new $s,al=new $s,Cn=new X;class mn extends js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=io(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(KM(t)?Dx:Cx)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,a=0){this.groups.push({start:t,count:n,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const a=this.attributes.normal;if(a!==void 0){const c=new ge().getNormalMatrix(t);a.applyNormalMatrix(c),a.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ti.makeRotationFromQuaternion(t),this.applyMatrix4(Ti),this}rotateX(t){return Ti.makeRotationX(t),this.applyMatrix4(Ti),this}rotateY(t){return Ti.makeRotationY(t),this.applyMatrix4(Ti),this}rotateZ(t){return Ti.makeRotationZ(t),this.applyMatrix4(Ti),this}translate(t,n,a){return Ti.makeTranslation(t,n,a),this.applyMatrix4(Ti),this}scale(t,n,a){return Ti.makeScale(t,n,a),this.applyMatrix4(Ti),this}lookAt(t){return _d.lookAt(t),_d.updateMatrix(),this.applyMatrix4(_d.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const a=[];for(let o=0,c=t.length;o<c;o++){const u=t[o];a.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Qe(a,3))}else{const a=Math.min(t.length,n.count);for(let o=0;o<a;o++){const c=t[o];n.setXYZ(o,c.x,c.y,c.z||0)}t.length>n.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $s);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let a=0,o=n.length;a<o;a++){const c=n[a];pi.setFromBufferAttribute(c),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tr);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){const a=this.boundingSphere.center;if(pi.setFromBufferAttribute(t),n)for(let c=0,u=n.length;c<u;c++){const d=n[c];al.setFromBufferAttribute(d),this.morphTargetsRelative?(Cn.addVectors(pi.min,al.min),pi.expandByPoint(Cn),Cn.addVectors(pi.max,al.max),pi.expandByPoint(Cn)):(pi.expandByPoint(al.min),pi.expandByPoint(al.max))}pi.getCenter(a);let o=0;for(let c=0,u=t.count;c<u;c++)Cn.fromBufferAttribute(t,c),o=Math.max(o,a.distanceToSquared(Cn));if(n)for(let c=0,u=n.length;c<u;c++){const d=n[c],m=this.morphTargetsRelative;for(let p=0,v=d.count;p<v;p++)Cn.fromBufferAttribute(d,p),m&&(Xr.fromBufferAttribute(t,p),Cn.add(Xr)),o=Math.max(o,a.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const a=n.position,o=n.normal,c=n.uv;let u=this.getAttribute("tangent");(u===void 0||u.count!==a.count)&&(u=new En(new Float32Array(4*a.count),4),this.setAttribute("tangent",u));const d=[],m=[];for(let b=0;b<a.count;b++)d[b]=new X,m[b]=new X;const p=new X,v=new X,_=new X,g=new Lt,x=new Lt,E=new Lt,R=new X,S=new X;function y(b,P,G){p.fromBufferAttribute(a,b),v.fromBufferAttribute(a,P),_.fromBufferAttribute(a,G),g.fromBufferAttribute(c,b),x.fromBufferAttribute(c,P),E.fromBufferAttribute(c,G),v.sub(p),_.sub(p),x.sub(g),E.sub(g);const H=1/(x.x*E.y-E.x*x.y);isFinite(H)&&(R.copy(v).multiplyScalar(E.y).addScaledVector(_,-x.y).multiplyScalar(H),S.copy(_).multiplyScalar(x.x).addScaledVector(v,-E.x).multiplyScalar(H),d[b].add(R),d[P].add(R),d[G].add(R),m[b].add(S),m[P].add(S),m[G].add(S))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let b=0,P=w.length;b<P;++b){const G=w[b],H=G.start,Z=G.count;for(let ut=H,et=H+Z;ut<et;ut+=3)y(t.getX(ut+0),t.getX(ut+1),t.getX(ut+2))}const D=new X,A=new X,N=new X,L=new X;function O(b){N.fromBufferAttribute(o,b),L.copy(N);const P=d[b];D.copy(P),D.sub(N.multiplyScalar(N.dot(P))).normalize(),A.crossVectors(L,P);const H=A.dot(m[b])<0?-1:1;u.setXYZW(b,D.x,D.y,D.z,H)}for(let b=0,P=w.length;b<P;++b){const G=w[b],H=G.start,Z=G.count;for(let ut=H,et=H+Z;ut<et;ut+=3)O(t.getX(ut+0)),O(t.getX(ut+1)),O(t.getX(ut+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let a=this.getAttribute("normal");if(a===void 0||a.count!==n.count)a=new En(new Float32Array(n.count*3),3),this.setAttribute("normal",a);else for(let g=0,x=a.count;g<x;g++)a.setXYZ(g,0,0,0);const o=new X,c=new X,u=new X,d=new X,m=new X,p=new X,v=new X,_=new X;if(t)for(let g=0,x=t.count;g<x;g+=3){const E=t.getX(g+0),R=t.getX(g+1),S=t.getX(g+2);o.fromBufferAttribute(n,E),c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,S),v.subVectors(u,c),_.subVectors(o,c),v.cross(_),d.fromBufferAttribute(a,E),m.fromBufferAttribute(a,R),p.fromBufferAttribute(a,S),d.add(v),m.add(v),p.add(v),a.setXYZ(E,d.x,d.y,d.z),a.setXYZ(R,m.x,m.y,m.z),a.setXYZ(S,p.x,p.y,p.z)}else for(let g=0,x=n.count;g<x;g+=3)o.fromBufferAttribute(n,g+0),c.fromBufferAttribute(n,g+1),u.fromBufferAttribute(n,g+2),v.subVectors(u,c),_.subVectors(o,c),v.cross(_),a.setXYZ(g+0,v.x,v.y,v.z),a.setXYZ(g+1,v.x,v.y,v.z),a.setXYZ(g+2,v.x,v.y,v.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,a=t.count;n<a;n++)Cn.fromBufferAttribute(t,n),Cn.normalize(),t.setXYZ(n,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function t(d,m){const p=d.array,v=d.itemSize,_=d.normalized,g=new p.constructor(m.length*v);let x=0,E=0;for(let R=0,S=m.length;R<S;R++){d.isInterleavedBufferAttribute?x=m[R]*d.data.stride+d.offset:x=m[R]*v;for(let y=0;y<v;y++)g[E++]=p[x++]}return new En(g,v,_)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new mn,a=this.index.array,o=this.attributes;for(const d in o){const m=o[d],p=t(m,a);n.setAttribute(d,p)}const c=this.morphAttributes;for(const d in c){const m=[],p=c[d];for(let v=0,_=p.length;v<_;v++){const g=p[v],x=t(g,a);m.push(x)}n.morphAttributes[d]=m}n.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,m=u.length;d<m;d++){const p=u[d];n.addGroup(p.start,p.count,p.materialIndex)}return n}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(t[p]=m[p]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const a=this.attributes;for(const m in a){const p=a[m];t.data.attributes[m]=p.toJSON(t.data)}const o={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],v=[];for(let _=0,g=p.length;_<g;_++){const x=p[_];v.push(x.toJSON(t.data))}v.length>0&&(o[m]=v,c=!0)}c&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(t.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere=d.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const a=t.index;a!==null&&this.setIndex(a.clone());const o=t.attributes;for(const p in o){const v=o[p];this.setAttribute(p,v.clone(n))}const c=t.morphAttributes;for(const p in c){const v=[],_=c[p];for(let g=0,x=_.length;g<x;g++)v.push(_[g].clone(n));this.morphAttributes[p]=v}this.morphTargetsRelative=t.morphTargetsRelative;const u=t.groups;for(let p=0,v=u.length;p<v;p++){const _=u[p];this.addGroup(_.start,_.count,_.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=t.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}let g1=0;class vs extends js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=io(),this.name="",this.type="Material",this.blending=Zs,this.side=Da,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Id,this.blendDst=Bd,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=e_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Or,this.stencilZFail=Or,this.stencilZPass=Or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const a=t[n];if(a===void 0){he(`Material: parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){he(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(a):o&&o.isVector2&&a&&a.isVector2||o&&o.isEuler&&a&&a.isEuler||o&&o.isVector3&&a&&a.isVector3?o.copy(a):this[n]=a}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(a.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(a.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(t).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(t).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(t).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(t).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(t).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.shadowSide!==null&&(a.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),this.blending!==Zs&&(a.blending=this.blending),this.side!==Da&&(a.side=this.side),this.vertexColors===!0&&(a.vertexColors=!0),this.opacity<1&&(a.opacity=this.opacity),this.transparent===!0&&(a.transparent=!0),this.blendSrc!==Id&&(a.blendSrc=this.blendSrc),this.blendDst!==Bd&&(a.blendDst=this.blendDst),this.blendEquation!==Xs&&(a.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(a.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(a.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(a.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(a.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(a.blendAlpha=this.blendAlpha),this.depthFunc!==jr&&(a.depthFunc=this.depthFunc),this.depthTest===!1&&(a.depthTest=this.depthTest),this.depthWrite===!1&&(a.depthWrite=this.depthWrite),this.colorWrite===!1&&(a.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(a.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==e_&&(a.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(a.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(a.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Or&&(a.stencilFail=this.stencilFail),this.stencilZFail!==Or&&(a.stencilZFail=this.stencilZFail),this.stencilZPass!==Or&&(a.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(a.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(a.rotation=this.rotation),this.polygonOffset===!0&&(a.polygonOffset=!0),this.polygonOffsetFactor!==0&&(a.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(a.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(a.linewidth=this.linewidth),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.dithering===!0&&(a.dithering=!0),this.alphaTest>0&&(a.alphaTest=this.alphaTest),this.alphaHash===!0&&(a.alphaHash=!0),this.alphaToCoverage===!0&&(a.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(a.premultipliedAlpha=!0),this.forceSinglePass===!0&&(a.forceSinglePass=!0),this.allowOverride===!1&&(a.allowOverride=!1),this.wireframe===!0&&(a.wireframe=!0),this.wireframeLinewidth>1&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(a.flatShading=!0),this.visible===!1&&(a.visible=!1),this.toneMapped===!1&&(a.toneMapped=!1),this.fog===!1&&(a.fog=!1),Object.keys(this.userData).length>0&&(a.userData=this.userData);function o(c){const u=[];for(const d in c){const m=c[d];delete m.metadata,u.push(m)}return u}if(n){const c=o(t.textures),u=o(t.images);c.length>0&&(a.textures=c),u.length>0&&(a.images=u)}return a}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let a=t.normalScale;Array.isArray(a)===!1&&(a=[a,a]),this.normalScale=new Lt().fromArray(a)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Lt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let a=null;if(n!==null){const o=n.length;a=new Array(o);for(let c=0;c!==o;++c)a[c]=n[c].clone()}return this.clippingPlanes=a,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const ba=new X,xd=new X,Wc=new X,fs=new X,yd=new X,qc=new X,Sd=new X;class Kp{constructor(t=new X,n=new X(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ba)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const a=n.dot(this.direction);return a<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=ba.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(ba.copy(this.origin).addScaledVector(this.direction,n),ba.distanceToSquared(t))}distanceSqToSegment(t,n,a,o){xd.copy(t).add(n).multiplyScalar(.5),Wc.copy(n).sub(t).normalize(),fs.copy(this.origin).sub(xd);const c=t.distanceTo(n)*.5,u=-this.direction.dot(Wc),d=fs.dot(this.direction),m=-fs.dot(Wc),p=fs.lengthSq(),v=Math.abs(1-u*u);let _,g,x,E;if(v>0)if(_=u*m-d,g=u*d-m,E=c*v,_>=0)if(g>=-E)if(g<=E){const R=1/v;_*=R,g*=R,x=_*(_+u*g+2*d)+g*(u*_+g+2*m)+p}else g=c,_=Math.max(0,-(u*g+d)),x=-_*_+g*(g+2*m)+p;else g=-c,_=Math.max(0,-(u*g+d)),x=-_*_+g*(g+2*m)+p;else g<=-E?(_=Math.max(0,-(-u*c+d)),g=_>0?-c:Math.min(Math.max(-c,-m),c),x=-_*_+g*(g+2*m)+p):g<=E?(_=0,g=Math.min(Math.max(-c,-m),c),x=g*(g+2*m)+p):(_=Math.max(0,-(u*c+d)),g=_>0?c:Math.min(Math.max(-c,-m),c),x=-_*_+g*(g+2*m)+p);else g=u>0?-c:c,_=Math.max(0,-(u*g+d)),x=-_*_+g*(g+2*m)+p;return a&&a.copy(this.origin).addScaledVector(this.direction,_),o&&o.copy(xd).addScaledVector(Wc,g),x}intersectSphere(t,n){ba.subVectors(t.center,this.origin);const a=ba.dot(this.direction),o=ba.dot(ba)-a*a,c=t.radius*t.radius;if(o>c)return null;const u=Math.sqrt(c-o),d=a-u,m=a+u;return m<0?null:d<0?this.at(m,n):this.at(d,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const a=-(this.origin.dot(t.normal)+t.constant)/n;return a>=0?a:null}intersectPlane(t,n){const a=this.distanceToPlane(t);return a===null?null:this.at(a,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let a,o,c,u,d,m;const p=1/this.direction.x,v=1/this.direction.y,_=1/this.direction.z,g=this.origin;return p>=0?(a=(t.min.x-g.x)*p,o=(t.max.x-g.x)*p):(a=(t.max.x-g.x)*p,o=(t.min.x-g.x)*p),v>=0?(c=(t.min.y-g.y)*v,u=(t.max.y-g.y)*v):(c=(t.max.y-g.y)*v,u=(t.min.y-g.y)*v),a>u||c>o||((c>a||isNaN(a))&&(a=c),(u<o||isNaN(o))&&(o=u),_>=0?(d=(t.min.z-g.z)*_,m=(t.max.z-g.z)*_):(d=(t.max.z-g.z)*_,m=(t.min.z-g.z)*_),a>m||d>o)||((d>a||a!==a)&&(a=d),(m<o||o!==o)&&(o=m),o<0)?null:this.at(a>=0?a:o,n)}intersectsBox(t){return this.intersectBox(t,ba)!==null}intersectTriangle(t,n,a,o,c){yd.subVectors(n,t),qc.subVectors(a,t),Sd.crossVectors(yd,qc);let u=this.direction.dot(Sd),d;if(u>0){if(o)return null;d=1}else if(u<0)d=-1,u=-u;else return null;fs.subVectors(this.origin,t);const m=d*this.direction.dot(qc.crossVectors(fs,qc));if(m<0)return null;const p=d*this.direction.dot(yd.cross(fs));if(p<0||m+p>u)return null;const v=-d*fs.dot(Sd);return v<0?null:this.at(v/u,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ta extends vs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Na,this.combine=Pp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const v_=new Je,Hs=new Kp,Yc=new tr,__=new X,Zc=new X,Kc=new X,Jc=new X,Md=new X,Qc=new X,x_=new X,jc=new X;class Ue extends pn{constructor(t=new mn,n=new Ta){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const o=n[a[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=o.length;c<u;c++){const d=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(t,n){const a=this.geometry,o=a.attributes.position,c=a.morphAttributes.position,u=a.morphTargetsRelative;n.fromBufferAttribute(o,t);const d=this.morphTargetInfluences;if(c&&d){Qc.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const v=d[m],_=c[m];v!==0&&(Md.fromBufferAttribute(_,t),u?Qc.addScaledVector(Md,v):Qc.addScaledVector(Md.sub(n),v))}n.add(Qc)}return n}raycast(t,n){const a=this.geometry,o=this.material,c=this.matrixWorld;o!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),Yc.copy(a.boundingSphere),Yc.applyMatrix4(c),Hs.copy(t.ray).recast(t.near),!(Yc.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(Yc,__)===null||Hs.origin.distanceToSquared(__)>(t.far-t.near)**2))&&(v_.copy(c).invert(),Hs.copy(t.ray).applyMatrix4(v_),!(a.boundingBox!==null&&Hs.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(t,n,Hs)))}_computeIntersections(t,n,a){let o;const c=this.geometry,u=this.material,d=c.index,m=c.attributes.position,p=c.attributes.uv,v=c.attributes.uv1,_=c.attributes.normal,g=c.groups,x=c.drawRange;if(d!==null)if(Array.isArray(u))for(let E=0,R=g.length;E<R;E++){const S=g[E],y=u[S.materialIndex],w=Math.max(S.start,x.start),D=Math.min(d.count,Math.min(S.start+S.count,x.start+x.count));for(let A=w,N=D;A<N;A+=3){const L=d.getX(A),O=d.getX(A+1),b=d.getX(A+2);o=$c(this,y,t,a,p,v,_,L,O,b),o&&(o.faceIndex=Math.floor(A/3),o.face.materialIndex=S.materialIndex,n.push(o))}}else{const E=Math.max(0,x.start),R=Math.min(d.count,x.start+x.count);for(let S=E,y=R;S<y;S+=3){const w=d.getX(S),D=d.getX(S+1),A=d.getX(S+2);o=$c(this,u,t,a,p,v,_,w,D,A),o&&(o.faceIndex=Math.floor(S/3),n.push(o))}}else if(m!==void 0)if(Array.isArray(u))for(let E=0,R=g.length;E<R;E++){const S=g[E],y=u[S.materialIndex],w=Math.max(S.start,x.start),D=Math.min(m.count,Math.min(S.start+S.count,x.start+x.count));for(let A=w,N=D;A<N;A+=3){const L=A,O=A+1,b=A+2;o=$c(this,y,t,a,p,v,_,L,O,b),o&&(o.faceIndex=Math.floor(A/3),o.face.materialIndex=S.materialIndex,n.push(o))}}else{const E=Math.max(0,x.start),R=Math.min(m.count,x.start+x.count);for(let S=E,y=R;S<y;S+=3){const w=S,D=S+1,A=S+2;o=$c(this,u,t,a,p,v,_,w,D,A),o&&(o.faceIndex=Math.floor(S/3),n.push(o))}}}}function v1(r,t,n,a,o,c,u,d){let m;if(t.side===kn?m=a.intersectTriangle(u,c,o,!0,d):m=a.intersectTriangle(o,c,u,t.side===Da,d),m===null)return null;jc.copy(d),jc.applyMatrix4(r.matrixWorld);const p=n.ray.origin.distanceTo(jc);return p<n.near||p>n.far?null:{distance:p,point:jc.clone(),object:r}}function $c(r,t,n,a,o,c,u,d,m,p){r.getVertexPosition(d,Zc),r.getVertexPosition(m,Kc),r.getVertexPosition(p,Jc);const v=v1(r,t,n,a,Zc,Kc,Jc,x_);if(v){const _=new X;Ai.getBarycoord(x_,Zc,Kc,Jc,_),o&&(v.uv=Ai.getInterpolatedAttribute(o,d,m,p,_,new Lt)),c&&(v.uv1=Ai.getInterpolatedAttribute(c,d,m,p,_,new Lt)),u&&(v.normal=Ai.getInterpolatedAttribute(u,d,m,p,_,new X),v.normal.dot(a.direction)>0&&v.normal.multiplyScalar(-1));const g={a:d,b:m,c:p,normal:new X,materialIndex:0};Ai.getNormal(Zc,Kc,Jc,g.normal),v.face=g,v.barycoord=_}return v}class Ux extends Yn{constructor(t=null,n=1,a=1,o,c,u,d,m,p=zn,v=zn,_,g){super(null,u,d,m,p,v,o,c,_,g),this.isDataTexture=!0,this.image={data:t,width:n,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class y_ extends En{constructor(t,n,a,o=1){super(t,n,a),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Wr=new Je,S_=new Je,tu=[],M_=new $s,_1=new Je,sl=new Ue,rl=new tr;class Lx extends Ue{constructor(t,n,a){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new y_(new Float32Array(a*16),16),this.instanceColor=null,this.morphTexture=null,this.count=a,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<a;o++)this.setMatrixAt(o,_1)}computeBoundingBox(){const t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new $s),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let a=0;a<n;a++)this.getMatrixAt(a,Wr),M_.copy(t.boundingBox).applyMatrix4(Wr),this.boundingBox.union(M_)}computeBoundingSphere(){const t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new tr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let a=0;a<n;a++)this.getMatrixAt(a,Wr),rl.copy(t.boundingSphere).applyMatrix4(Wr),this.boundingSphere.union(rl)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){return n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){const a=n.morphTargetInfluences,o=this.morphTexture.source.data.data,c=a.length+1,u=t*c+1;for(let d=0;d<a.length;d++)a[d]=o[u+d]}raycast(t,n){const a=this.matrixWorld,o=this.count;if(sl.geometry=this.geometry,sl.material=this.material,sl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rl.copy(this.boundingSphere),rl.applyMatrix4(a),t.ray.intersectsSphere(rl)!==!1))for(let c=0;c<o;c++){this.getMatrixAt(c,Wr),S_.multiplyMatrices(a,Wr),sl.matrixWorld=S_,sl.raycast(t,tu);for(let u=0,d=tu.length;u<d;u++){const m=tu[u];m.instanceId=c,m.object=this,n.push(m)}tu.length=0}}setColorAt(t,n){return this.instanceColor===null&&(this.instanceColor=new y_(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,n){return n.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,n){const a=n.morphTargetInfluences,o=a.length+1;this.morphTexture===null&&(this.morphTexture=new Ux(new Float32Array(o*this.count),o,this.count,Hp,Bi));const c=this.morphTexture.source.data.data;let u=0;for(let p=0;p<a.length;p++)u+=a[p];const d=this.geometry.morphTargetsRelative?1:1-u,m=o*t;return c[m]=d,c.set(a,m+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ed=new X,x1=new X,y1=new ge;class Vs{constructor(t=new X(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,a,o){return this.normal.set(t,n,a),this.constant=o,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,a){const o=Ed.subVectors(a,n).cross(x1.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,a=!0){const o=t.delta(Ed),c=this.normal.dot(o);if(c===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const u=-(t.start.dot(this.normal)+this.constant)/c;return a===!0&&(u<0||u>1)?null:n.copy(t.start).addScaledVector(o,u)}intersectsLine(t){const n=this.distanceToPoint(t.start),a=this.distanceToPoint(t.end);return n<0&&a>0||a<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const a=n||y1.getNormalMatrix(t),o=this.coplanarPoint(Ed).applyMatrix4(t),c=this.normal.applyMatrix3(a).normalize();return this.constant=-o.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gs=new tr,S1=new Lt(.5,.5),eu=new X;class Jp{constructor(t=new Vs,n=new Vs,a=new Vs,o=new Vs,c=new Vs,u=new Vs){this.planes=[t,n,a,o,c,u]}set(t,n,a,o,c,u){const d=this.planes;return d[0].copy(t),d[1].copy(n),d[2].copy(a),d[3].copy(o),d[4].copy(c),d[5].copy(u),this}copy(t){const n=this.planes;for(let a=0;a<6;a++)n[a].copy(t.planes[a]);return this}setFromProjectionMatrix(t,n=Qi,a=!1){const o=this.planes,c=t.elements,u=c[0],d=c[1],m=c[2],p=c[3],v=c[4],_=c[5],g=c[6],x=c[7],E=c[8],R=c[9],S=c[10],y=c[11],w=c[12],D=c[13],A=c[14],N=c[15];if(o[0].setComponents(p-u,x-v,y-E,N-w).normalize(),o[1].setComponents(p+u,x+v,y+E,N+w).normalize(),o[2].setComponents(p+d,x+_,y+R,N+D).normalize(),o[3].setComponents(p-d,x-_,y-R,N-D).normalize(),a)o[4].setComponents(m,g,S,A).normalize(),o[5].setComponents(p-m,x-g,y-S,N-A).normalize();else if(o[4].setComponents(p-m,x-g,y-S,N-A).normalize(),n===Qi)o[5].setComponents(p+m,x+g,y+S,N+A).normalize();else if(n===xl)o[5].setComponents(m,g,S,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Gs.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(t){Gs.center.set(0,0,0);const n=S1.distanceTo(t.center);return Gs.radius=.7071067811865476+n,Gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(t){const n=this.planes,a=t.center,o=-t.radius;for(let c=0;c<6;c++)if(n[c].distanceToPoint(a)<o)return!1;return!0}intersectsBox(t){const n=this.planes;for(let a=0;a<6;a++){const o=n[a];if(eu.x=o.normal.x>0?t.max.x:t.min.x,eu.y=o.normal.y>0?t.max.y:t.min.y,eu.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(eu)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let a=0;a<6;a++)if(n[a].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Nx extends vs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ru=new X,wu=new X,E_=new Je,ol=new Kp,nu=new tr,bd=new X,b_=new X;class M1 extends pn{constructor(t=new mn,n=new Nx){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,a=[0];for(let o=1,c=n.count;o<c;o++)Ru.fromBufferAttribute(n,o-1),wu.fromBufferAttribute(n,o),a[o]=a[o-1],a[o]+=Ru.distanceTo(wu);t.setAttribute("lineDistance",new Qe(a,1))}else he("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){const a=this.geometry,o=this.matrixWorld,c=t.params.Line.threshold,u=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),nu.copy(a.boundingSphere),nu.applyMatrix4(o),nu.radius+=c,t.ray.intersectsSphere(nu)===!1)return;E_.copy(o).invert(),ol.copy(t.ray).applyMatrix4(E_);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=d*d,p=this.isLineSegments?2:1,v=a.index,g=a.attributes.position;if(v!==null){const x=Math.max(0,u.start),E=Math.min(v.count,u.start+u.count);for(let R=x,S=E-1;R<S;R+=p){const y=v.getX(R),w=v.getX(R+1),D=iu(this,t,ol,m,y,w,R);D&&n.push(D)}if(this.isLineLoop){const R=v.getX(E-1),S=v.getX(x),y=iu(this,t,ol,m,R,S,E-1);y&&n.push(y)}}else{const x=Math.max(0,u.start),E=Math.min(g.count,u.start+u.count);for(let R=x,S=E-1;R<S;R+=p){const y=iu(this,t,ol,m,R,R+1,R);y&&n.push(y)}if(this.isLineLoop){const R=iu(this,t,ol,m,E-1,x,E-1);R&&n.push(R)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const o=n[a[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=o.length;c<u;c++){const d=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function iu(r,t,n,a,o,c,u){const d=r.geometry.attributes.position;if(Ru.fromBufferAttribute(d,o),wu.fromBufferAttribute(d,c),n.distanceSqToSegment(Ru,wu,bd,b_)>a)return;bd.applyMatrix4(r.matrixWorld);const p=t.ray.origin.distanceTo(bd);if(!(p<t.near||p>t.far))return{distance:p,point:b_.clone().applyMatrix4(r.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:r}}const T_=new X,A_=new X;class E1 extends M1{constructor(t,n){super(t,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,a=[];for(let o=0,c=n.count;o<c;o+=2)T_.fromBufferAttribute(n,o),A_.fromBufferAttribute(n,o+1),a[o]=o===0?0:a[o-1],a[o+1]=a[o]+T_.distanceTo(A_);t.setAttribute("lineDistance",new Qe(a,1))}else he("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class b1 extends vs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const R_=new Je,Tp=new Kp,au=new tr,su=new X;class Ox extends pn{constructor(t=new mn,n=new b1){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){const a=this.geometry,o=this.matrixWorld,c=t.params.Points.threshold,u=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),au.copy(a.boundingSphere),au.applyMatrix4(o),au.radius+=c,t.ray.intersectsSphere(au)===!1)return;R_.copy(o).invert(),Tp.copy(t.ray).applyMatrix4(R_);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=d*d,p=a.index,_=a.attributes.position;if(p!==null){const g=Math.max(0,u.start),x=Math.min(p.count,u.start+u.count);for(let E=g,R=x;E<R;E++){const S=p.getX(E);su.fromBufferAttribute(_,S),w_(su,S,m,o,t,n,this)}}else{const g=Math.max(0,u.start),x=Math.min(_.count,u.start+u.count);for(let E=g,R=x;E<R;E++)su.fromBufferAttribute(_,E),w_(su,E,m,o,t,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const o=n[a[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=o.length;c<u;c++){const d=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function w_(r,t,n,a,o,c,u){const d=Tp.distanceSqToPoint(r);if(d<n){const m=new X;Tp.closestPointToPoint(r,m),m.applyMatrix4(a);const p=o.ray.origin.distanceTo(m);if(p<o.near||p>o.far)return;c.push({distance:p,distanceToRay:Math.sqrt(d),point:m,index:t,face:null,faceIndex:null,barycoord:null,object:u})}}class Px extends Yn{constructor(t=[],n=Ks,a,o,c,u,d,m,p,v){super(t,n,a,o,c,u,d,m,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class to extends Yn{constructor(t,n,a=$i,o,c,u,d=zn,m=zn,p,v=La,_=1){if(v!==La&&v!==Ys)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:t,height:n,depth:_};super(g,o,c,u,d,m,v,a,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qp(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class T1 extends to{constructor(t,n=$i,a=Ks,o,c,u=zn,d=zn,m,p=La){const v={width:t,height:t,depth:1},_=[v,v,v,v,v,v];super(t,t,n,a,o,c,u,d,m,p),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class zx extends Yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class so extends mn{constructor(t=1,n=1,a=1,o=1,c=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:a,widthSegments:o,heightSegments:c,depthSegments:u};const d=this;o=Math.floor(o),c=Math.floor(c),u=Math.floor(u);const m=[],p=[],v=[],_=[];let g=0,x=0;E("z","y","x",-1,-1,a,n,t,u,c,0),E("z","y","x",1,-1,a,n,-t,u,c,1),E("x","z","y",1,1,t,a,n,o,u,2),E("x","z","y",1,-1,t,a,-n,o,u,3),E("x","y","z",1,-1,t,n,a,o,c,4),E("x","y","z",-1,-1,t,n,-a,o,c,5),this.setIndex(m),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(_,2));function E(R,S,y,w,D,A,N,L,O,b,P){const G=A/O,H=N/b,Z=A/2,ut=N/2,et=L/2,k=O+1,B=b+1;let F=0,Q=0;const nt=new X;for(let St=0;St<B;St++){const z=St*H-ut;for(let j=0;j<k;j++){const yt=j*G-Z;nt[R]=yt*w,nt[S]=z*D,nt[y]=et,p.push(nt.x,nt.y,nt.z),nt[R]=0,nt[S]=0,nt[y]=L>0?1:-1,v.push(nt.x,nt.y,nt.z),_.push(j/O),_.push(1-St/b),F+=1}}for(let St=0;St<b;St++)for(let z=0;z<O;z++){const j=g+z+k*St,yt=g+z+k*(St+1),Ct=g+(z+1)+k*(St+1),pt=g+(z+1)+k*St;m.push(j,yt,pt),m.push(yt,Ct,pt),Q+=6}d.addGroup(x,Q,P),x+=Q,g+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new so(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Qp extends mn{constructor(t=[],n=[],a=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:a,detail:o};const c=[],u=[];d(o),p(a),v(),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(c.slice(),3)),this.setAttribute("uv",new Qe(u,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function d(w){const D=new X,A=new X,N=new X;for(let L=0;L<n.length;L+=3)x(n[L+0],D),x(n[L+1],A),x(n[L+2],N),m(D,A,N,w)}function m(w,D,A,N){const L=N+1,O=[];for(let b=0;b<=L;b++){O[b]=[];const P=w.clone().lerp(A,b/L),G=D.clone().lerp(A,b/L),H=L-b;for(let Z=0;Z<=H;Z++)Z===0&&b===L?O[b][Z]=P:O[b][Z]=P.clone().lerp(G,Z/H)}for(let b=0;b<L;b++)for(let P=0;P<2*(L-b)-1;P++){const G=Math.floor(P/2);P%2===0?(g(O[b][G+1]),g(O[b+1][G]),g(O[b][G])):(g(O[b][G+1]),g(O[b+1][G+1]),g(O[b+1][G]))}}function p(w){const D=new X;for(let A=0;A<c.length;A+=3)D.x=c[A+0],D.y=c[A+1],D.z=c[A+2],D.normalize().multiplyScalar(w),c[A+0]=D.x,c[A+1]=D.y,c[A+2]=D.z}function v(){const w=new X;for(let D=0;D<c.length;D+=3){w.x=c[D+0],w.y=c[D+1],w.z=c[D+2];const A=S(w)/2/Math.PI+.5,N=y(w)/Math.PI+.5;u.push(A,1-N)}E(),_()}function _(){for(let w=0;w<u.length;w+=6){const D=u[w+0],A=u[w+2],N=u[w+4],L=Math.max(D,A,N),O=Math.min(D,A,N);L>.9&&O<.1&&(D<.2&&(u[w+0]+=1),A<.2&&(u[w+2]+=1),N<.2&&(u[w+4]+=1))}}function g(w){c.push(w.x,w.y,w.z)}function x(w,D){const A=w*3;D.x=t[A+0],D.y=t[A+1],D.z=t[A+2]}function E(){const w=new X,D=new X,A=new X,N=new X,L=new Lt,O=new Lt,b=new Lt;for(let P=0,G=0;P<c.length;P+=9,G+=6){w.set(c[P+0],c[P+1],c[P+2]),D.set(c[P+3],c[P+4],c[P+5]),A.set(c[P+6],c[P+7],c[P+8]),L.set(u[G+0],u[G+1]),O.set(u[G+2],u[G+3]),b.set(u[G+4],u[G+5]),N.copy(w).add(D).add(A).divideScalar(3);const H=S(N);R(L,G+0,w,H),R(O,G+2,D,H),R(b,G+4,A,H)}}function R(w,D,A,N){N<0&&w.x===1&&(u[D]=w.x-1),A.x===0&&A.z===0&&(u[D]=N/2/Math.PI+.5)}function S(w){return Math.atan2(w.z,-w.x)}function y(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qp(t.vertices,t.indices,t.radius,t.detail)}}const ru=new X,ou=new X,Td=new X,lu=new Ai;class A1 extends mn{constructor(t=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:n},t!==null){const o=Math.pow(10,4),c=Math.cos(xu*n),u=t.getIndex(),d=t.getAttribute("position"),m=u?u.count:d.count,p=[0,0,0],v=["a","b","c"],_=new Array(3),g={},x=[];for(let E=0;E<m;E+=3){u?(p[0]=u.getX(E),p[1]=u.getX(E+1),p[2]=u.getX(E+2)):(p[0]=E,p[1]=E+1,p[2]=E+2);const{a:R,b:S,c:y}=lu;if(R.fromBufferAttribute(d,p[0]),S.fromBufferAttribute(d,p[1]),y.fromBufferAttribute(d,p[2]),lu.getNormal(Td),_[0]=`${Math.round(R.x*o)},${Math.round(R.y*o)},${Math.round(R.z*o)}`,_[1]=`${Math.round(S.x*o)},${Math.round(S.y*o)},${Math.round(S.z*o)}`,_[2]=`${Math.round(y.x*o)},${Math.round(y.y*o)},${Math.round(y.z*o)}`,!(_[0]===_[1]||_[1]===_[2]||_[2]===_[0]))for(let w=0;w<3;w++){const D=(w+1)%3,A=_[w],N=_[D],L=lu[v[w]],O=lu[v[D]],b=`${A}_${N}`,P=`${N}_${A}`;P in g&&g[P]?(Td.dot(g[P].normal)<=c&&(x.push(L.x,L.y,L.z),x.push(O.x,O.y,O.z)),g[P]=null):b in g||(g[b]={index0:p[w],index1:p[D],normal:Td.clone()})}}for(const E in g)if(g[E]){const{index0:R,index1:S}=g[E];ru.fromBufferAttribute(d,R),ou.fromBufferAttribute(d,S),x.push(ru.x,ru.y,ru.z),x.push(ou.x,ou.y,ou.z)}this.setAttribute("position",new Qe(x,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class ta{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){he("Curve: .getPoint() not implemented.")}getPointAt(t,n){const a=this.getUtoTmapping(t);return this.getPoint(a,n)}getPoints(t=5){const n=[];for(let a=0;a<=t;a++)n.push(this.getPoint(a/t));return n}getSpacedPoints(t=5){const n=[];for(let a=0;a<=t;a++)n.push(this.getPointAt(a/t));return n}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let a,o=this.getPoint(0),c=0;n.push(0);for(let u=1;u<=t;u++)a=this.getPoint(u/t),c+=a.distanceTo(o),n.push(c),o=a;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){const a=this.getLengths();let o=0;const c=a.length;let u;n?u=n:u=t*a[c-1];let d=0,m=c-1,p;for(;d<=m;)if(o=Math.floor(d+(m-d)/2),p=a[o]-u,p<0)d=o+1;else if(p>0)m=o-1;else{m=o;break}if(o=m,a[o]===u)return o/(c-1);const v=a[o],g=a[o+1]-v,x=(u-v)/g;return(o+x)/(c-1)}getTangent(t,n){let o=t-1e-4,c=t+1e-4;o<0&&(o=0),c>1&&(c=1);const u=this.getPoint(o),d=this.getPoint(c),m=n||(u.isVector2?new Lt:new X);return m.copy(d).sub(u).normalize(),m}getTangentAt(t,n){const a=this.getUtoTmapping(t);return this.getTangent(a,n)}computeFrenetFrames(t,n=!1){const a=new X,o=[],c=[],u=[],d=new X,m=new Je;for(let x=0;x<=t;x++){const E=x/t;o[x]=this.getTangentAt(E,new X)}c[0]=new X,u[0]=new X;let p=Number.MAX_VALUE;const v=Math.abs(o[0].x),_=Math.abs(o[0].y),g=Math.abs(o[0].z);v<=p&&(p=v,a.set(1,0,0)),_<=p&&(p=_,a.set(0,1,0)),g<=p&&a.set(0,0,1),d.crossVectors(o[0],a).normalize(),c[0].crossVectors(o[0],d),u[0].crossVectors(o[0],c[0]);for(let x=1;x<=t;x++){if(c[x]=c[x-1].clone(),u[x]=u[x-1].clone(),d.crossVectors(o[x-1],o[x]),d.length()>Number.EPSILON){d.normalize();const E=Math.acos(Te(o[x-1].dot(o[x]),-1,1));c[x].applyMatrix4(m.makeRotationAxis(d,E))}u[x].crossVectors(o[x],c[x])}if(n===!0){let x=Math.acos(Te(c[0].dot(c[t]),-1,1));x/=t,o[0].dot(d.crossVectors(c[0],c[t]))>0&&(x=-x);for(let E=1;E<=t;E++)c[E].applyMatrix4(m.makeRotationAxis(o[E],x*E)),u[E].crossVectors(o[E],c[E])}return{tangents:o,normals:c,binormals:u}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class jp extends ta{constructor(t=0,n=0,a=1,o=1,c=0,u=Math.PI*2,d=!1,m=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=a,this.yRadius=o,this.aStartAngle=c,this.aEndAngle=u,this.aClockwise=d,this.aRotation=m}getPoint(t,n=new Lt){const a=n,o=Math.PI*2;let c=this.aEndAngle-this.aStartAngle;const u=Math.abs(c)<Number.EPSILON;for(;c<0;)c+=o;for(;c>o;)c-=o;c<Number.EPSILON&&(u?c=0:c=o),this.aClockwise===!0&&!u&&(c===o?c=-o:c=c-o);const d=this.aStartAngle+t*c;let m=this.aX+this.xRadius*Math.cos(d),p=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const v=Math.cos(this.aRotation),_=Math.sin(this.aRotation),g=m-this.aX,x=p-this.aY;m=g*v-x*_+this.aX,p=g*_+x*v+this.aY}return a.set(m,p)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class R1 extends jp{constructor(t,n,a,o,c,u){super(t,n,a,a,o,c,u),this.isArcCurve=!0,this.type="ArcCurve"}}function $p(){let r=0,t=0,n=0,a=0;function o(c,u,d,m){r=c,t=d,n=-3*c+3*u-2*d-m,a=2*c-2*u+d+m}return{initCatmullRom:function(c,u,d,m,p){o(u,d,p*(d-c),p*(m-u))},initNonuniformCatmullRom:function(c,u,d,m,p,v,_){let g=(u-c)/p-(d-c)/(p+v)+(d-u)/v,x=(d-u)/v-(m-u)/(v+_)+(m-d)/_;g*=v,x*=v,o(u,d,g,x)},calc:function(c){const u=c*c,d=u*c;return r+t*c+n*u+a*d}}}const C_=new X,D_=new X,Ad=new $p,Rd=new $p,wd=new $p;class w1 extends ta{constructor(t=[],n=!1,a="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=a,this.tension=o}getPoint(t,n=new X){const a=n,o=this.points,c=o.length,u=(c-(this.closed?0:1))*t;let d=Math.floor(u),m=u-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/c)+1)*c:m===0&&d===c-1&&(d=c-2,m=1);let p,v;this.closed||d>0?p=o[(d-1)%c]:(D_.subVectors(o[0],o[1]).add(o[0]),p=D_);const _=o[d%c],g=o[(d+1)%c];if(this.closed||d+2<c?v=o[(d+2)%c]:(C_.subVectors(o[c-1],o[c-2]).add(o[c-1]),v=C_),this.curveType==="centripetal"||this.curveType==="chordal"){const x=this.curveType==="chordal"?.5:.25;let E=Math.pow(p.distanceToSquared(_),x),R=Math.pow(_.distanceToSquared(g),x),S=Math.pow(g.distanceToSquared(v),x);R<1e-4&&(R=1),E<1e-4&&(E=R),S<1e-4&&(S=R),Ad.initNonuniformCatmullRom(p.x,_.x,g.x,v.x,E,R,S),Rd.initNonuniformCatmullRom(p.y,_.y,g.y,v.y,E,R,S),wd.initNonuniformCatmullRom(p.z,_.z,g.z,v.z,E,R,S)}else this.curveType==="catmullrom"&&(Ad.initCatmullRom(p.x,_.x,g.x,v.x,this.tension),Rd.initCatmullRom(p.y,_.y,g.y,v.y,this.tension),wd.initCatmullRom(p.z,_.z,g.z,v.z,this.tension));return a.set(Ad.calc(m),Rd.calc(m),wd.calc(m)),a}copy(t){super.copy(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,a=this.points.length;n<a;n++){const o=this.points[n];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(new X().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function U_(r,t,n,a,o){const c=(a-t)*.5,u=(o-n)*.5,d=r*r,m=r*d;return(2*n-2*a+c+u)*m+(-3*n+3*a-2*c-u)*d+c*r+n}function C1(r,t){const n=1-r;return n*n*t}function D1(r,t){return 2*(1-r)*r*t}function U1(r,t){return r*r*t}function ml(r,t,n,a){return C1(r,t)+D1(r,n)+U1(r,a)}function L1(r,t){const n=1-r;return n*n*n*t}function N1(r,t){const n=1-r;return 3*n*n*r*t}function O1(r,t){return 3*(1-r)*r*r*t}function P1(r,t){return r*r*r*t}function gl(r,t,n,a,o){return L1(r,t)+N1(r,n)+O1(r,a)+P1(r,o)}class Ix extends ta{constructor(t=new Lt,n=new Lt,a=new Lt,o=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=a,this.v3=o}getPoint(t,n=new Lt){const a=n,o=this.v0,c=this.v1,u=this.v2,d=this.v3;return a.set(gl(t,o.x,c.x,u.x,d.x),gl(t,o.y,c.y,u.y,d.y)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class z1 extends ta{constructor(t=new X,n=new X,a=new X,o=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=a,this.v3=o}getPoint(t,n=new X){const a=n,o=this.v0,c=this.v1,u=this.v2,d=this.v3;return a.set(gl(t,o.x,c.x,u.x,d.x),gl(t,o.y,c.y,u.y,d.y),gl(t,o.z,c.z,u.z,d.z)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Bx extends ta{constructor(t=new Lt,n=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new Lt){const a=n;return t===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(t).add(this.v1)),a}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new Lt){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class I1 extends ta{constructor(t=new X,n=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new X){const a=n;return t===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(t).add(this.v1)),a}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new X){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fx extends ta{constructor(t=new Lt,n=new Lt,a=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=a}getPoint(t,n=new Lt){const a=n,o=this.v0,c=this.v1,u=this.v2;return a.set(ml(t,o.x,c.x,u.x),ml(t,o.y,c.y,u.y)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class B1 extends ta{constructor(t=new X,n=new X,a=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=a}getPoint(t,n=new X){const a=n,o=this.v0,c=this.v1,u=this.v2;return a.set(ml(t,o.x,c.x,u.x),ml(t,o.y,c.y,u.y),ml(t,o.z,c.z,u.z)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hx extends ta{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new Lt){const a=n,o=this.points,c=(o.length-1)*t,u=Math.floor(c),d=c-u,m=o[u===0?u:u-1],p=o[u],v=o[u>o.length-2?o.length-1:u+1],_=o[u>o.length-3?o.length-1:u+2];return a.set(U_(d,m.x,p.x,v.x,_.x),U_(d,m.y,p.y,v.y,_.y)),a}copy(t){super.copy(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,a=this.points.length;n<a;n++){const o=this.points[n];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(new Lt().fromArray(o))}return this}}var Ap=Object.freeze({__proto__:null,ArcCurve:R1,CatmullRomCurve3:w1,CubicBezierCurve:Ix,CubicBezierCurve3:z1,EllipseCurve:jp,LineCurve:Bx,LineCurve3:I1,QuadraticBezierCurve:Fx,QuadraticBezierCurve3:B1,SplineCurve:Hx});class F1 extends ta{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){const a=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ap[a](n,t))}return this}getPoint(t,n){const a=t*this.getLength(),o=this.getCurveLengths();let c=0;for(;c<o.length;){if(o[c]>=a){const u=o[c]-a,d=this.curves[c],m=d.getLength(),p=m===0?0:1-u/m;return d.getPointAt(p,n)}c++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let n=0;for(let a=0,o=this.curves.length;a<o;a++)n+=this.curves[a].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){const n=[];for(let a=0;a<=t;a++)n.push(this.getPoint(a/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){const n=[];let a;for(let o=0,c=this.curves;o<c.length;o++){const u=c[o],d=u.isEllipseCurve?t*2:u.isLineCurve||u.isLineCurve3?1:u.isSplineCurve?t*u.points.length:t,m=u.getPoints(d);for(let p=0;p<m.length;p++){const v=m[p];a&&a.equals(v)||(n.push(v),a=v)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,a=t.curves.length;n<a;n++){const o=t.curves[n];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,a=this.curves.length;n<a;n++){const o=this.curves[n];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,a=t.curves.length;n<a;n++){const o=t.curves[n];this.curves.push(new Ap[o.type]().fromJSON(o))}return this}}class L_ extends F1{constructor(t){super(),this.type="Path",this.currentPoint=new Lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,a=t.length;n<a;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){const a=new Bx(this.currentPoint.clone(),new Lt(t,n));return this.curves.push(a),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,a,o){const c=new Fx(this.currentPoint.clone(),new Lt(t,n),new Lt(a,o));return this.curves.push(c),this.currentPoint.set(a,o),this}bezierCurveTo(t,n,a,o,c,u){const d=new Ix(this.currentPoint.clone(),new Lt(t,n),new Lt(a,o),new Lt(c,u));return this.curves.push(d),this.currentPoint.set(c,u),this}splineThru(t){const n=[this.currentPoint.clone()].concat(t),a=new Hx(n);return this.curves.push(a),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,a,o,c,u){const d=this.currentPoint.x,m=this.currentPoint.y;return this.absarc(t+d,n+m,a,o,c,u),this}absarc(t,n,a,o,c,u){return this.absellipse(t,n,a,a,o,c,u),this}ellipse(t,n,a,o,c,u,d,m){const p=this.currentPoint.x,v=this.currentPoint.y;return this.absellipse(t+p,n+v,a,o,c,u,d,m),this}absellipse(t,n,a,o,c,u,d,m){const p=new jp(t,n,a,o,c,u,d,m);if(this.curves.length>0){const _=p.getPoint(0);_.equals(this.currentPoint)||this.lineTo(_.x,_.y)}this.curves.push(p);const v=p.getPoint(1);return this.currentPoint.copy(v),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class tm extends L_{constructor(t){super(t),this.uuid=io(),this.type="Shape",this.holes=[]}getPointsHoles(t){const n=[];for(let a=0,o=this.holes.length;a<o;a++)n[a]=this.holes[a].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,a=t.holes.length;n<a;n++){const o=t.holes[n];this.holes.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,a=this.holes.length;n<a;n++){const o=this.holes[n];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,a=t.holes.length;n<a;n++){const o=t.holes[n];this.holes.push(new L_().fromJSON(o))}return this}}function H1(r,t,n=2){const a=t&&t.length,o=a?t[0]*n:r.length;let c=Gx(r,0,o,n,!0);const u=[];if(!c||c.next===c.prev)return u;let d,m,p;if(a&&(c=W1(r,t,c,n)),r.length>80*n){d=r[0],m=r[1];let v=d,_=m;for(let g=n;g<o;g+=n){const x=r[g],E=r[g+1];x<d&&(d=x),E<m&&(m=E),x>v&&(v=x),E>_&&(_=E)}p=Math.max(v-d,_-m),p=p!==0?32767/p:0}return yl(c,u,n,d,m,p,0),u}function Gx(r,t,n,a,o){let c;if(o===nE(r,t,n,a)>0)for(let u=t;u<n;u+=a)c=N_(u/a|0,r[u],r[u+1],c);else for(let u=n-a;u>=t;u-=a)c=N_(u/a|0,r[u],r[u+1],c);return c&&eo(c,c.next)&&(Ml(c),c=c.next),c}function Qs(r,t){if(!r)return r;t||(t=r);let n=r,a;do if(a=!1,!n.steiner&&(eo(n,n.next)||cn(n.prev,n,n.next)===0)){if(Ml(n),n=t=n.prev,n===n.next)break;a=!0}else n=n.next;while(a||n!==t);return t}function yl(r,t,n,a,o,c,u){if(!r)return;!u&&c&&J1(r,a,o,c);let d=r;for(;r.prev!==r.next;){const m=r.prev,p=r.next;if(c?V1(r,a,o,c):G1(r)){t.push(m.i,r.i,p.i),Ml(r),r=p.next,d=p.next;continue}if(r=p,r===d){u?u===1?(r=k1(Qs(r),t),yl(r,t,n,a,o,c,2)):u===2&&X1(r,t,n,a,o,c):yl(Qs(r),t,n,a,o,c,1);break}}}function G1(r){const t=r.prev,n=r,a=r.next;if(cn(t,n,a)>=0)return!1;const o=t.x,c=n.x,u=a.x,d=t.y,m=n.y,p=a.y,v=Math.min(o,c,u),_=Math.min(d,m,p),g=Math.max(o,c,u),x=Math.max(d,m,p);let E=a.next;for(;E!==t;){if(E.x>=v&&E.x<=g&&E.y>=_&&E.y<=x&&fl(o,d,c,m,u,p,E.x,E.y)&&cn(E.prev,E,E.next)>=0)return!1;E=E.next}return!0}function V1(r,t,n,a){const o=r.prev,c=r,u=r.next;if(cn(o,c,u)>=0)return!1;const d=o.x,m=c.x,p=u.x,v=o.y,_=c.y,g=u.y,x=Math.min(d,m,p),E=Math.min(v,_,g),R=Math.max(d,m,p),S=Math.max(v,_,g),y=Rp(x,E,t,n,a),w=Rp(R,S,t,n,a);let D=r.prevZ,A=r.nextZ;for(;D&&D.z>=y&&A&&A.z<=w;){if(D.x>=x&&D.x<=R&&D.y>=E&&D.y<=S&&D!==o&&D!==u&&fl(d,v,m,_,p,g,D.x,D.y)&&cn(D.prev,D,D.next)>=0||(D=D.prevZ,A.x>=x&&A.x<=R&&A.y>=E&&A.y<=S&&A!==o&&A!==u&&fl(d,v,m,_,p,g,A.x,A.y)&&cn(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;D&&D.z>=y;){if(D.x>=x&&D.x<=R&&D.y>=E&&D.y<=S&&D!==o&&D!==u&&fl(d,v,m,_,p,g,D.x,D.y)&&cn(D.prev,D,D.next)>=0)return!1;D=D.prevZ}for(;A&&A.z<=w;){if(A.x>=x&&A.x<=R&&A.y>=E&&A.y<=S&&A!==o&&A!==u&&fl(d,v,m,_,p,g,A.x,A.y)&&cn(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function k1(r,t){let n=r;do{const a=n.prev,o=n.next.next;!eo(a,o)&&kx(a,n,n.next,o)&&Sl(a,o)&&Sl(o,a)&&(t.push(a.i,n.i,o.i),Ml(n),Ml(n.next),n=r=o),n=n.next}while(n!==r);return Qs(n)}function X1(r,t,n,a,o,c){let u=r;do{let d=u.next.next;for(;d!==u.prev;){if(u.i!==d.i&&$1(u,d)){let m=Xx(u,d);u=Qs(u,u.next),m=Qs(m,m.next),yl(u,t,n,a,o,c,0),yl(m,t,n,a,o,c,0);return}d=d.next}u=u.next}while(u!==r)}function W1(r,t,n,a){const o=[];for(let c=0,u=t.length;c<u;c++){const d=t[c]*a,m=c<u-1?t[c+1]*a:r.length,p=Gx(r,d,m,a,!1);p===p.next&&(p.steiner=!0),o.push(j1(p))}o.sort(q1);for(let c=0;c<o.length;c++)n=Y1(o[c],n);return n}function q1(r,t){let n=r.x-t.x;if(n===0&&(n=r.y-t.y,n===0)){const a=(r.next.y-r.y)/(r.next.x-r.x),o=(t.next.y-t.y)/(t.next.x-t.x);n=a-o}return n}function Y1(r,t){const n=Z1(r,t);if(!n)return t;const a=Xx(n,r);return Qs(a,a.next),Qs(n,n.next)}function Z1(r,t){let n=t;const a=r.x,o=r.y;let c=-1/0,u;if(eo(r,n))return n;do{if(eo(r,n.next))return n.next;if(o<=n.y&&o>=n.next.y&&n.next.y!==n.y){const _=n.x+(o-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(_<=a&&_>c&&(c=_,u=n.x<n.next.x?n:n.next,_===a))return u}n=n.next}while(n!==t);if(!u)return null;const d=u,m=u.x,p=u.y;let v=1/0;n=u;do{if(a>=n.x&&n.x>=m&&a!==n.x&&Vx(o<p?a:c,o,m,p,o<p?c:a,o,n.x,n.y)){const _=Math.abs(o-n.y)/(a-n.x);Sl(n,r)&&(_<v||_===v&&(n.x>u.x||n.x===u.x&&K1(u,n)))&&(u=n,v=_)}n=n.next}while(n!==d);return u}function K1(r,t){return cn(r.prev,r,t.prev)<0&&cn(t.next,r,r.next)<0}function J1(r,t,n,a){let o=r;do o.z===0&&(o.z=Rp(o.x,o.y,t,n,a)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==r);o.prevZ.nextZ=null,o.prevZ=null,Q1(o)}function Q1(r){let t,n=1;do{let a=r,o;r=null;let c=null;for(t=0;a;){t++;let u=a,d=0;for(let p=0;p<n&&(d++,u=u.nextZ,!!u);p++);let m=n;for(;d>0||m>0&&u;)d!==0&&(m===0||!u||a.z<=u.z)?(o=a,a=a.nextZ,d--):(o=u,u=u.nextZ,m--),c?c.nextZ=o:r=o,o.prevZ=c,c=o;a=u}c.nextZ=null,n*=2}while(t>1);return r}function Rp(r,t,n,a,o){return r=(r-n)*o|0,t=(t-a)*o|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function j1(r){let t=r,n=r;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==r);return n}function Vx(r,t,n,a,o,c,u,d){return(o-u)*(t-d)>=(r-u)*(c-d)&&(r-u)*(a-d)>=(n-u)*(t-d)&&(n-u)*(c-d)>=(o-u)*(a-d)}function fl(r,t,n,a,o,c,u,d){return!(r===u&&t===d)&&Vx(r,t,n,a,o,c,u,d)}function $1(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!tE(r,t)&&(Sl(r,t)&&Sl(t,r)&&eE(r,t)&&(cn(r.prev,r,t.prev)||cn(r,t.prev,t))||eo(r,t)&&cn(r.prev,r,r.next)>0&&cn(t.prev,t,t.next)>0)}function cn(r,t,n){return(t.y-r.y)*(n.x-t.x)-(t.x-r.x)*(n.y-t.y)}function eo(r,t){return r.x===t.x&&r.y===t.y}function kx(r,t,n,a){const o=uu(cn(r,t,n)),c=uu(cn(r,t,a)),u=uu(cn(n,a,r)),d=uu(cn(n,a,t));return!!(o!==c&&u!==d||o===0&&cu(r,n,t)||c===0&&cu(r,a,t)||u===0&&cu(n,r,a)||d===0&&cu(n,t,a))}function cu(r,t,n){return t.x<=Math.max(r.x,n.x)&&t.x>=Math.min(r.x,n.x)&&t.y<=Math.max(r.y,n.y)&&t.y>=Math.min(r.y,n.y)}function uu(r){return r>0?1:r<0?-1:0}function tE(r,t){let n=r;do{if(n.i!==r.i&&n.next.i!==r.i&&n.i!==t.i&&n.next.i!==t.i&&kx(n,n.next,r,t))return!0;n=n.next}while(n!==r);return!1}function Sl(r,t){return cn(r.prev,r,r.next)<0?cn(r,t,r.next)>=0&&cn(r,r.prev,t)>=0:cn(r,t,r.prev)<0||cn(r,r.next,t)<0}function eE(r,t){let n=r,a=!1;const o=(r.x+t.x)/2,c=(r.y+t.y)/2;do n.y>c!=n.next.y>c&&n.next.y!==n.y&&o<(n.next.x-n.x)*(c-n.y)/(n.next.y-n.y)+n.x&&(a=!a),n=n.next;while(n!==r);return a}function Xx(r,t){const n=wp(r.i,r.x,r.y),a=wp(t.i,t.x,t.y),o=r.next,c=t.prev;return r.next=t,t.prev=r,n.next=o,o.prev=n,a.next=n,n.prev=a,c.next=a,a.prev=c,a}function N_(r,t,n,a){const o=wp(r,t,n);return a?(o.next=a.next,o.prev=a,a.next.prev=o,a.next=o):(o.prev=o,o.next=o),o}function Ml(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function wp(r,t,n){return{i:r,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function nE(r,t,n,a){let o=0;for(let c=t,u=n-a;c<n;c+=a)o+=(r[u]-r[c])*(r[c+1]+r[u+1]),u=c;return o}class iE{static triangulate(t,n,a=2){return H1(t,n,a)}}class Ra{static area(t){const n=t.length;let a=0;for(let o=n-1,c=0;c<n;o=c++)a+=t[o].x*t[c].y-t[c].x*t[o].y;return a*.5}static isClockWise(t){return Ra.area(t)<0}static triangulateShape(t,n){const a=[],o=[],c=[];O_(t),P_(a,t);let u=t.length;n.forEach(O_);for(let m=0;m<n.length;m++)o.push(u),u+=n[m].length,P_(a,n[m]);const d=iE.triangulate(a,o);for(let m=0;m<d.length;m+=3)c.push(d.slice(m,m+3));return c}}function O_(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function P_(r,t){for(let n=0;n<t.length;n++)r.push(t[n].x),r.push(t[n].y)}class em extends mn{constructor(t=new tm([new Lt(.5,.5),new Lt(-.5,.5),new Lt(-.5,-.5),new Lt(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];const a=this,o=[],c=[];for(let d=0,m=t.length;d<m;d++){const p=t[d];u(p)}this.setAttribute("position",new Qe(o,3)),this.setAttribute("uv",new Qe(c,2)),this.computeVertexNormals();function u(d){const m=[],p=n.curveSegments!==void 0?n.curveSegments:12,v=n.steps!==void 0?n.steps:1,_=n.depth!==void 0?n.depth:1;let g=n.bevelEnabled!==void 0?n.bevelEnabled:!0,x=n.bevelThickness!==void 0?n.bevelThickness:.2,E=n.bevelSize!==void 0?n.bevelSize:x-.1,R=n.bevelOffset!==void 0?n.bevelOffset:0,S=n.bevelSegments!==void 0?n.bevelSegments:3;const y=n.extrudePath,w=n.UVGenerator!==void 0?n.UVGenerator:aE;let D,A=!1,N,L,O,b;if(y){D=y.getSpacedPoints(v),A=!0,g=!1;const Et=y.isCatmullRomCurve3?y.closed:!1;N=y.computeFrenetFrames(v,Et),L=new X,O=new X,b=new X}g||(S=0,x=0,E=0,R=0);const P=d.extractPoints(p);let G=P.shape;const H=P.holes;if(!Ra.isClockWise(G)){G=G.reverse();for(let Et=0,Rt=H.length;Et<Rt;Et++){const At=H[Et];Ra.isClockWise(At)&&(H[Et]=At.reverse())}}function ut(Et){const At=10000000000000001e-36;let Ht=Et[0];for(let Bt=1;Bt<=Et.length;Bt++){const se=Bt%Et.length,ee=Et[se],ue=ee.x-Ht.x,pe=ee.y-Ht.y,W=ue*ue+pe*pe,ve=Math.max(Math.abs(ee.x),Math.abs(ee.y),Math.abs(Ht.x),Math.abs(Ht.y)),be=At*ve*ve;if(W<=be){Et.splice(se,1),Bt--;continue}Ht=ee}}ut(G),H.forEach(ut);const et=H.length,k=G;for(let Et=0;Et<et;Et++){const Rt=H[Et];G=G.concat(Rt)}function B(Et,Rt,At){return Rt||Oe("ExtrudeGeometry: vec does not exist"),Et.clone().addScaledVector(Rt,At)}const F=G.length;function Q(Et,Rt,At){let Ht,Bt,se;const ee=Et.x-Rt.x,ue=Et.y-Rt.y,pe=At.x-Et.x,W=At.y-Et.y,ve=ee*ee+ue*ue,be=ee*W-ue*pe;if(Math.abs(be)>Number.EPSILON){const I=Math.sqrt(ve),T=Math.sqrt(pe*pe+W*W),tt=Rt.x-ue/I,ot=Rt.y+ee/I,dt=At.x-W/T,Dt=At.y+pe/T,Ot=((dt-tt)*W-(Dt-ot)*pe)/(ee*W-ue*pe);Ht=tt+ee*Ot-Et.x,Bt=ot+ue*Ot-Et.y;const ht=Ht*Ht+Bt*Bt;if(ht<=2)return new Lt(Ht,Bt);se=Math.sqrt(ht/2)}else{let I=!1;ee>Number.EPSILON?pe>Number.EPSILON&&(I=!0):ee<-Number.EPSILON?pe<-Number.EPSILON&&(I=!0):Math.sign(ue)===Math.sign(W)&&(I=!0),I?(Ht=-ue,Bt=ee,se=Math.sqrt(ve)):(Ht=ee,Bt=ue,se=Math.sqrt(ve/2))}return new Lt(Ht/se,Bt/se)}const nt=[];for(let Et=0,Rt=k.length,At=Rt-1,Ht=Et+1;Et<Rt;Et++,At++,Ht++)At===Rt&&(At=0),Ht===Rt&&(Ht=0),nt[Et]=Q(k[Et],k[At],k[Ht]);const St=[];let z,j=nt.concat();for(let Et=0,Rt=et;Et<Rt;Et++){const At=H[Et];z=[];for(let Ht=0,Bt=At.length,se=Bt-1,ee=Ht+1;Ht<Bt;Ht++,se++,ee++)se===Bt&&(se=0),ee===Bt&&(ee=0),z[Ht]=Q(At[Ht],At[se],At[ee]);St.push(z),j=j.concat(z)}let yt;if(S===0)yt=Ra.triangulateShape(k,H);else{const Et=[],Rt=[];for(let At=0;At<S;At++){const Ht=At/S,Bt=x*Math.cos(Ht*Math.PI/2),se=E*Math.sin(Ht*Math.PI/2)+R;for(let ee=0,ue=k.length;ee<ue;ee++){const pe=B(k[ee],nt[ee],se);wt(pe.x,pe.y,-Bt),Ht===0&&Et.push(pe)}for(let ee=0,ue=et;ee<ue;ee++){const pe=H[ee];z=St[ee];const W=[];for(let ve=0,be=pe.length;ve<be;ve++){const I=B(pe[ve],z[ve],se);wt(I.x,I.y,-Bt),Ht===0&&W.push(I)}Ht===0&&Rt.push(W)}}yt=Ra.triangulateShape(Et,Rt)}const Ct=yt.length,pt=E+R;for(let Et=0;Et<F;Et++){const Rt=g?B(G[Et],j[Et],pt):G[Et];A?(O.copy(N.normals[0]).multiplyScalar(Rt.x),L.copy(N.binormals[0]).multiplyScalar(Rt.y),b.copy(D[0]).add(O).add(L),wt(b.x,b.y,b.z)):wt(Rt.x,Rt.y,0)}for(let Et=1;Et<=v;Et++)for(let Rt=0;Rt<F;Rt++){const At=g?B(G[Rt],j[Rt],pt):G[Rt];A?(O.copy(N.normals[Et]).multiplyScalar(At.x),L.copy(N.binormals[Et]).multiplyScalar(At.y),b.copy(D[Et]).add(O).add(L),wt(b.x,b.y,b.z)):wt(At.x,At.y,_/v*Et)}for(let Et=S-1;Et>=0;Et--){const Rt=Et/S,At=x*Math.cos(Rt*Math.PI/2),Ht=E*Math.sin(Rt*Math.PI/2)+R;for(let Bt=0,se=k.length;Bt<se;Bt++){const ee=B(k[Bt],nt[Bt],Ht);wt(ee.x,ee.y,_+At)}for(let Bt=0,se=H.length;Bt<se;Bt++){const ee=H[Bt];z=St[Bt];for(let ue=0,pe=ee.length;ue<pe;ue++){const W=B(ee[ue],z[ue],Ht);A?wt(W.x,W.y+D[v-1].y,D[v-1].x+At):wt(W.x,W.y,_+At)}}}K(),mt();function K(){const Et=o.length/3;if(g){let Rt=0,At=F*Rt;for(let Ht=0;Ht<Ct;Ht++){const Bt=yt[Ht];$t(Bt[2]+At,Bt[1]+At,Bt[0]+At)}Rt=v+S*2,At=F*Rt;for(let Ht=0;Ht<Ct;Ht++){const Bt=yt[Ht];$t(Bt[0]+At,Bt[1]+At,Bt[2]+At)}}else{for(let Rt=0;Rt<Ct;Rt++){const At=yt[Rt];$t(At[2],At[1],At[0])}for(let Rt=0;Rt<Ct;Rt++){const At=yt[Rt];$t(At[0]+F*v,At[1]+F*v,At[2]+F*v)}}a.addGroup(Et,o.length/3-Et,0)}function mt(){const Et=o.length/3;let Rt=0;vt(k,Rt),Rt+=k.length;for(let At=0,Ht=H.length;At<Ht;At++){const Bt=H[At];vt(Bt,Rt),Rt+=Bt.length}a.addGroup(Et,o.length/3-Et,1)}function vt(Et,Rt){let At=Et.length;for(;--At>=0;){const Ht=At;let Bt=At-1;Bt<0&&(Bt=Et.length-1);for(let se=0,ee=v+S*2;se<ee;se++){const ue=F*se,pe=F*(se+1),W=Rt+Ht+ue,ve=Rt+Bt+ue,be=Rt+Bt+pe,I=Rt+Ht+pe;Qt(W,ve,be,I)}}}function wt(Et,Rt,At){m.push(Et),m.push(Rt),m.push(At)}function $t(Et,Rt,At){ye(Et),ye(Rt),ye(At);const Ht=o.length/3,Bt=w.generateTopUV(a,o,Ht-3,Ht-2,Ht-1);ce(Bt[0]),ce(Bt[1]),ce(Bt[2])}function Qt(Et,Rt,At,Ht){ye(Et),ye(Rt),ye(Ht),ye(Rt),ye(At),ye(Ht);const Bt=o.length/3,se=w.generateSideWallUV(a,o,Bt-6,Bt-3,Bt-2,Bt-1);ce(se[0]),ce(se[1]),ce(se[3]),ce(se[1]),ce(se[2]),ce(se[3])}function ye(Et){o.push(m[Et*3+0]),o.push(m[Et*3+1]),o.push(m[Et*3+2])}function ce(Et){c.push(Et.x),c.push(Et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),n=this.parameters.shapes,a=this.parameters.options;return sE(n,a,t)}static fromJSON(t,n){const a=[];for(let c=0,u=t.shapes.length;c<u;c++){const d=n[t.shapes[c]];a.push(d)}const o=t.options.extrudePath;return o!==void 0&&(t.options.extrudePath=new Ap[o.type]().fromJSON(o)),new em(a,t.options)}}const aE={generateTopUV:function(r,t,n,a,o){const c=t[n*3],u=t[n*3+1],d=t[a*3],m=t[a*3+1],p=t[o*3],v=t[o*3+1];return[new Lt(c,u),new Lt(d,m),new Lt(p,v)]},generateSideWallUV:function(r,t,n,a,o,c){const u=t[n*3],d=t[n*3+1],m=t[n*3+2],p=t[a*3],v=t[a*3+1],_=t[a*3+2],g=t[o*3],x=t[o*3+1],E=t[o*3+2],R=t[c*3],S=t[c*3+1],y=t[c*3+2];return Math.abs(d-v)<Math.abs(u-p)?[new Lt(u,1-m),new Lt(p,1-_),new Lt(g,1-E),new Lt(R,1-y)]:[new Lt(d,1-m),new Lt(v,1-_),new Lt(x,1-E),new Lt(S,1-y)]}};function sE(r,t,n){if(n.shapes=[],Array.isArray(r))for(let a=0,o=r.length;a<o;a++){const c=r[a];n.shapes.push(c.uuid)}else n.shapes.push(r.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}class Nu extends Qp{constructor(t=1,n=0){const a=(1+Math.sqrt(5))/2,o=[-1,a,0,1,a,0,-1,-a,0,1,-a,0,0,-1,a,0,1,a,0,-1,-a,0,1,-a,a,0,-1,a,0,1,-a,0,-1,-a,0,1],c=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,c,t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new Nu(t.radius,t.detail)}}class er extends mn{constructor(t=1,n=1,a=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:a,heightSegments:o};const c=t/2,u=n/2,d=Math.floor(a),m=Math.floor(o),p=d+1,v=m+1,_=t/d,g=n/m,x=[],E=[],R=[],S=[];for(let y=0;y<v;y++){const w=y*g-u;for(let D=0;D<p;D++){const A=D*_-c;E.push(A,-w,0),R.push(0,0,1),S.push(D/d),S.push(1-y/m)}}for(let y=0;y<m;y++)for(let w=0;w<d;w++){const D=w+p*y,A=w+p*(y+1),N=w+1+p*(y+1),L=w+1+p*y;x.push(D,A,L),x.push(A,N,L)}this.setIndex(x),this.setAttribute("position",new Qe(E,3)),this.setAttribute("normal",new Qe(R,3)),this.setAttribute("uv",new Qe(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new er(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ou extends mn{constructor(t=new tm([new Lt(0,.5),new Lt(-.5,-.5),new Lt(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:n};const a=[],o=[],c=[],u=[];let d=0,m=0;if(Array.isArray(t)===!1)p(t);else for(let v=0;v<t.length;v++)p(t[v]),this.addGroup(d,m,v),d+=m,m=0;this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(u,2));function p(v){const _=o.length/3,g=v.extractPoints(n);let x=g.shape;const E=g.holes;Ra.isClockWise(x)===!1&&(x=x.reverse());for(let S=0,y=E.length;S<y;S++){const w=E[S];Ra.isClockWise(w)===!0&&(E[S]=w.reverse())}const R=Ra.triangulateShape(x,E);for(let S=0,y=E.length;S<y;S++){const w=E[S];x=x.concat(w)}for(let S=0,y=x.length;S<y;S++){const w=x[S];o.push(w.x,w.y,0),c.push(0,0,1),u.push(w.x,w.y)}for(let S=0,y=R.length;S<y;S++){const w=R[S],D=w[0]+_,A=w[1]+_,N=w[2]+_;a.push(D,A,N),m+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),n=this.parameters.shapes;return rE(n,t)}static fromJSON(t,n){const a=[];for(let o=0,c=t.shapes.length;o<c;o++){const u=n[t.shapes[o]];a.push(u)}return new Ou(a,t.curveSegments)}}function rE(r,t){if(t.shapes=[],Array.isArray(r))for(let n=0,a=r.length;n<a;n++){const o=r[n];t.shapes.push(o.uuid)}else t.shapes.push(r.uuid);return t}class nm extends mn{constructor(t=1,n=32,a=16,o=0,c=Math.PI*2,u=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:a,phiStart:o,phiLength:c,thetaStart:u,thetaLength:d},n=Math.max(3,Math.floor(n)),a=Math.max(2,Math.floor(a));const m=Math.min(u+d,Math.PI);let p=0;const v=[],_=new X,g=new X,x=[],E=[],R=[],S=[];for(let y=0;y<=a;y++){const w=[],D=y/a,A=u+D*d,N=t*Math.cos(A),L=Math.sqrt(t*t-N*N);let O=0;y===0&&u===0?O=.5/n:y===a&&m===Math.PI&&(O=-.5/n);for(let b=0;b<=n;b++){const P=b/n,G=o+P*c;_.x=-L*Math.cos(G),_.y=N,_.z=L*Math.sin(G),E.push(_.x,_.y,_.z),g.copy(_).normalize(),R.push(g.x,g.y,g.z),S.push(P+O,1-D),w.push(p++)}v.push(w)}for(let y=0;y<a;y++)for(let w=0;w<n;w++){const D=v[y][w+1],A=v[y][w],N=v[y+1][w],L=v[y+1][w+1];(y!==0||u>0)&&x.push(D,A,L),(y!==a-1||m<Math.PI)&&x.push(A,N,L)}this.setIndex(x),this.setAttribute("position",new Qe(E,3)),this.setAttribute("normal",new Qe(R,3)),this.setAttribute("uv",new Qe(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nm(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Pu extends mn{constructor(t=1,n=.4,a=12,o=48,c=Math.PI*2,u=0,d=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:a,tubularSegments:o,arc:c,thetaStart:u,thetaLength:d},a=Math.floor(a),o=Math.floor(o);const m=[],p=[],v=[],_=[],g=new X,x=new X,E=new X;for(let R=0;R<=a;R++){const S=u+R/a*d;for(let y=0;y<=o;y++){const w=y/o*c;x.x=(t+n*Math.cos(S))*Math.cos(w),x.y=(t+n*Math.cos(S))*Math.sin(w),x.z=n*Math.sin(S),p.push(x.x,x.y,x.z),g.x=t*Math.cos(w),g.y=t*Math.sin(w),E.subVectors(x,g).normalize(),v.push(E.x,E.y,E.z),_.push(y/o),_.push(R/a)}}for(let R=1;R<=a;R++)for(let S=1;S<=o;S++){const y=(o+1)*R+S-1,w=(o+1)*(R-1)+S-1,D=(o+1)*(R-1)+S,A=(o+1)*R+S;m.push(y,w,A),m.push(w,D,A)}this.setIndex(m),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pu(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}function no(r){const t={};for(const n in r){t[n]={};for(const a in r[n]){const o=r[n][a];if(z_(o))o.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][a]=null):t[n][a]=o.clone();else if(Array.isArray(o))if(z_(o[0])){const c=[];for(let u=0,d=o.length;u<d;u++)c[u]=o[u].clone();t[n][a]=c}else t[n][a]=o.slice();else t[n][a]=o}}return t}function Wn(r){const t={};for(let n=0;n<r.length;n++){const a=no(r[n]);for(const o in a)t[o]=a[o]}return t}function z_(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function oE(r){const t=[];for(let n=0;n<r.length;n++)t.push(r[n].clone());return t}function Wx(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ne.workingColorSpace}const lE={clone:no,merge:Wn};var cE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class In extends vs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cE,this.fragmentShader=uE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=no(t.uniforms),this.uniformsGroups=oE(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?n.uniforms[o]={type:"t",value:u.toJSON(t).uuid}:u&&u.isColor?n.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?n.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?n.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?n.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?n.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?n.uniforms[o]={type:"m4",value:u.toArray()}:n.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const a={};for(const o in this.extensions)this.extensions[o]===!0&&(a[o]=!0);return Object.keys(a).length>0&&(n.extensions=a),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(const a in t.uniforms){const o=t.uniforms[a];switch(this.uniforms[a]={},o.type){case"t":this.uniforms[a].value=n[o.value]||null;break;case"c":this.uniforms[a].value=new jt().setHex(o.value);break;case"v2":this.uniforms[a].value=new Lt().fromArray(o.value);break;case"v3":this.uniforms[a].value=new X().fromArray(o.value);break;case"v4":this.uniforms[a].value=new ln().fromArray(o.value);break;case"m3":this.uniforms[a].value=new ge().fromArray(o.value);break;case"m4":this.uniforms[a].value=new Je().fromArray(o.value);break;default:this.uniforms[a].value=o.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const a in t.extensions)this.extensions[a]=t.extensions[a];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class fE extends In{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Cu extends vs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eu,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Na,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class hE extends Cu{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Lt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Te(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class dE extends vs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eu,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Na,this.combine=Pp,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class pE extends vs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=GM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class mE extends vs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class im extends pn{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=n}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class qx extends im{constructor(t,n,a){super(t,a),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}toJSON(t){const n=super.toJSON(t);return n.object.groundColor=this.groundColor.getHex(),n}}const Cd=new Je,I_=new X,B_=new X;class Yx{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.mapType=gi,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jp,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new ln(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const n=this.camera,a=this.matrix;I_.setFromMatrixPosition(t.matrixWorld),n.position.copy(I_),B_.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(B_),n.updateMatrixWorld(),Cd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cd,n.coordinateSystem,n.reversedDepth),n.coordinateSystem===xl||n.reversedDepth?a.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):a.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),a.multiply(Cd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const fu=new X,hu=new ao,Zi=new X;class Zx extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fu,hu,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fu,hu,Zi.set(1,1,1)).invert()}updateWorldMatrix(t,n,a=!1){super.updateWorldMatrix(t,n,a),this.matrixWorld.decompose(fu,hu,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fu,hu,Zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const hs=new X,F_=new Lt,H_=new Lt;class qn extends Zx{constructor(t=50,n=1,a=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=a,this.far=o,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=bp*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(xu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bp*2*Math.atan(Math.tan(xu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,a){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-t/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(hs.x,hs.y).multiplyScalar(-t/hs.z)}getViewSize(t,n){return this.getViewBounds(t,F_,H_),n.subVectors(H_,F_)}setViewOffset(t,n,a,o,c,u){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(xu*.5*this.fov)/this.zoom,a=2*n,o=this.aspect*a,c=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const m=u.fullWidth,p=u.fullHeight;c+=u.offsetX*o/m,n-=u.offsetY*a/p,o*=u.width/m,a*=u.height/p}const d=this.filmOffset;d!==0&&(c+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+o,n,n-a,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class gE extends Yx{constructor(){super(new qn(90,1,.5,500)),this.isPointLightShadow=!0}}class El extends im{constructor(t,n,a=0,o=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=a,this.decay=o,this.shadow=new gE}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const n=super.toJSON(t);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class zu extends Zx{constructor(t=-1,n=1,a=1,o=-1,c=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=a,this.bottom=o,this.near=c,this.far=u,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,a,o,c,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let c=a-t,u=a+t,d=o+n,m=o-n;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,u=c+p*this.view.width,d-=v*this.view.offsetY,m=d-v*this.view.height}this.projectionMatrix.makeOrthographic(c,u,d,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class vE extends Yx{constructor(){super(new zu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Kx extends im{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new vE}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const qr=-90,Yr=1;class _E extends pn{constructor(t,n,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new qn(qr,Yr,t,n);o.layers=this.layers,this.add(o);const c=new qn(qr,Yr,t,n);c.layers=this.layers,this.add(c);const u=new qn(qr,Yr,t,n);u.layers=this.layers,this.add(u);const d=new qn(qr,Yr,t,n);d.layers=this.layers,this.add(d);const m=new qn(qr,Yr,t,n);m.layers=this.layers,this.add(m);const p=new qn(qr,Yr,t,n);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[a,o,c,u,d,m]=n;for(const p of n)this.remove(p);if(t===Qi)a.up.set(0,1,0),a.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(t===xl)a.up.set(0,-1,0),a.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const p of n)this.add(p),p.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:a,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,u,d,m,p,v]=this.children,_=t.getRenderTarget(),g=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const R=a.texture.generateMipmaps;a.texture.generateMipmaps=!1;let S=!1;t.isWebGLRenderer===!0?S=t.state.buffers.depth.getReversed():S=t.reversedDepthBuffer,t.setRenderTarget(a,0,o),S&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),t.setRenderTarget(a,1,o),S&&t.autoClear===!1&&t.clearDepth(),t.render(n,u),t.setRenderTarget(a,2,o),S&&t.autoClear===!1&&t.clearDepth(),t.render(n,d),t.setRenderTarget(a,3,o),S&&t.autoClear===!1&&t.clearDepth(),t.render(n,m),t.setRenderTarget(a,4,o),S&&t.autoClear===!1&&t.clearDepth(),t.render(n,p),a.texture.generateMipmaps=R,t.setRenderTarget(a,5,o),S&&t.autoClear===!1&&t.clearDepth(),t.render(n,v),t.setRenderTarget(_,g,x),t.xr.enabled=E,a.texture.needsPMREMUpdate=!0}}class xE extends qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const cm=class cm{constructor(t,n,a,o){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,a,o)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let a=0;a<4;a++)this.elements[a]=t[a+n];return this}set(t,n,a,o){const c=this.elements;return c[0]=t,c[2]=n,c[1]=a,c[3]=o,this}};cm.prototype.isMatrix2=!0;let G_=cm;function V_(r,t,n,a){const o=yE(a);switch(n){case Ex:return r*t;case Hp:return r*t/o.components*o.byteLength;case Gp:return r*t/o.components*o.byteLength;case Js:return r*t*2/o.components*o.byteLength;case Vp:return r*t*2/o.components*o.byteLength;case bx:return r*t*3/o.components*o.byteLength;case Fi:return r*t*4/o.components*o.byteLength;case kp:return r*t*4/o.components*o.byteLength;case mu:case gu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case vu:case _u:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Kd:case Qd:return Math.max(r,16)*Math.max(t,8)/4;case Zd:case Jd:return Math.max(r,8)*Math.max(t,8)/2;case jd:case $d:case ep:case np:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case tp:case Su:case ip:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ap:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case sp:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case rp:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case op:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case lp:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case cp:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case up:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case fp:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case hp:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case dp:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case pp:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case mp:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case gp:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case vp:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case _p:case xp:case yp:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Sp:case Mp:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Mu:case Ep:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function yE(r){switch(r){case gi:case xx:return{byteLength:1,components:1};case vl:case yx:case Ua:return{byteLength:2,components:1};case Bp:case Fp:return{byteLength:2,components:4};case $i:case Ip:case Bi:return{byteLength:4,components:1};case Sx:case Mx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Op}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Op);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Jx(){let r=null,t=!1,n=null,a=null;function o(c,u){n(c,u),a=r.requestAnimationFrame(o)}return{start:function(){t!==!0&&n!==null&&r!==null&&(a=r.requestAnimationFrame(o),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(a),t=!1},setAnimationLoop:function(c){n=c},setContext:function(c){r=c}}}function SE(r){const t=new WeakMap;function n(d,m){const p=d.array,v=d.usage,_=p.byteLength,g=r.createBuffer();r.bindBuffer(m,g),r.bufferData(m,p,v),d.onUploadCallback();let x;if(p instanceof Float32Array)x=r.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)x=r.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?x=r.HALF_FLOAT:x=r.UNSIGNED_SHORT;else if(p instanceof Int16Array)x=r.SHORT;else if(p instanceof Uint32Array)x=r.UNSIGNED_INT;else if(p instanceof Int32Array)x=r.INT;else if(p instanceof Int8Array)x=r.BYTE;else if(p instanceof Uint8Array)x=r.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)x=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:g,type:x,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:_}}function a(d,m,p){const v=m.array,_=m.updateRanges;if(r.bindBuffer(p,d),_.length===0)r.bufferSubData(p,0,v);else{_.sort((x,E)=>x.start-E.start);let g=0;for(let x=1;x<_.length;x++){const E=_[g],R=_[x];R.start<=E.start+E.count+1?E.count=Math.max(E.count,R.start+R.count-E.start):(++g,_[g]=R)}_.length=g+1;for(let x=0,E=_.length;x<E;x++){const R=_[x];r.bufferSubData(p,R.start*v.BYTES_PER_ELEMENT,v,R.start,R.count)}m.clearUpdateRanges()}m.onUploadCallback()}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const m=t.get(d);m&&(r.deleteBuffer(m.buffer),t.delete(d))}function u(d,m){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=t.get(d);(!v||v.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=t.get(d);if(p===void 0)t.set(d,n(d,m));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(p.buffer,d,m),p.version=d.version}}return{get:o,remove:c,update:u}}var ME=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,EE=`#ifdef USE_ALPHAHASH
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
#endif`,bE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,TE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,AE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,RE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wE=`#ifdef USE_AOMAP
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
#endif`,CE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,DE=`#ifdef USE_BATCHING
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
#endif`,UE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,LE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,NE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,OE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,PE=`#ifdef USE_IRIDESCENCE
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
#endif`,zE=`#ifdef USE_BUMPMAP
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
#endif`,IE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,BE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,FE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,HE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,GE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,VE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,XE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,WE=`#define PI 3.141592653589793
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
} // validated`,qE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,YE=`vec3 transformedNormal = objectNormal;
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
#endif`,ZE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,KE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,JE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,QE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jE="gl_FragColor = linearToOutputTexel( gl_FragColor );",$E=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tb=`#ifdef USE_ENVMAP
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
#endif`,eb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,nb=`#ifdef USE_ENVMAP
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
#endif`,ib=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ab=`#ifdef USE_ENVMAP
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
#endif`,sb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ob=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cb=`#ifdef USE_GRADIENTMAP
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
}`,ub=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,db=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,pb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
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
#endif`,mb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_b=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,yb=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Sb=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Mb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,Eb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bb=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Tb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ab=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Db=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ub=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lb=`#if defined( USE_POINTS_UV )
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
#endif`,Nb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ob=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ib=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bb=`#ifdef USE_MORPHTARGETS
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
#endif`,Fb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wb=`#ifdef USE_NORMALMAP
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
#endif`,qb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$b=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,aT=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,sT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,oT=`float getShadowMask() {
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
}`,lT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cT=`#ifdef USE_SKINNING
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
#endif`,uT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fT=`#ifdef USE_SKINNING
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
#endif`,hT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gT=`#ifdef USE_TRANSMISSION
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
#endif`,vT=`#ifdef USE_TRANSMISSION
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
#endif`,_T=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ST=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const MT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ET=`uniform sampler2D t2D;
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
}`,bT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TT=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wT=`#include <common>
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
}`,CT=`#if DEPTH_PACKING == 3200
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
}`,DT=`#define DISTANCE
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
}`,UT=`#define DISTANCE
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
}`,LT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,NT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OT=`uniform float scale;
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
}`,PT=`uniform vec3 diffuse;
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
}`,zT=`#include <common>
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
}`,IT=`uniform vec3 diffuse;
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
}`,BT=`#define LAMBERT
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
}`,FT=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,HT=`#define MATCAP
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
}`,GT=`#define MATCAP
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
}`,VT=`#define NORMAL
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
}`,kT=`#define NORMAL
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
}`,XT=`#define PHONG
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
}`,WT=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,qT=`#define STANDARD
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
}`,YT=`#define STANDARD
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
}`,ZT=`#define TOON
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
}`,KT=`#define TOON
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
}`,JT=`uniform float size;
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
}`,QT=`uniform vec3 diffuse;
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
}`,jT=`#include <common>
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
}`,$T=`uniform vec3 color;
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
}`,tA=`uniform float rotation;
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
}`,eA=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:ME,alphahash_pars_fragment:EE,alphamap_fragment:bE,alphamap_pars_fragment:TE,alphatest_fragment:AE,alphatest_pars_fragment:RE,aomap_fragment:wE,aomap_pars_fragment:CE,batching_pars_vertex:DE,batching_vertex:UE,begin_vertex:LE,beginnormal_vertex:NE,bsdfs:OE,iridescence_fragment:PE,bumpmap_pars_fragment:zE,clipping_planes_fragment:IE,clipping_planes_pars_fragment:BE,clipping_planes_pars_vertex:FE,clipping_planes_vertex:HE,color_fragment:GE,color_pars_fragment:VE,color_pars_vertex:kE,color_vertex:XE,common:WE,cube_uv_reflection_fragment:qE,defaultnormal_vertex:YE,displacementmap_pars_vertex:ZE,displacementmap_vertex:KE,emissivemap_fragment:JE,emissivemap_pars_fragment:QE,colorspace_fragment:jE,colorspace_pars_fragment:$E,envmap_fragment:tb,envmap_common_pars_fragment:eb,envmap_pars_fragment:nb,envmap_pars_vertex:ib,envmap_physical_pars_fragment:pb,envmap_vertex:ab,fog_vertex:sb,fog_pars_vertex:rb,fog_fragment:ob,fog_pars_fragment:lb,gradientmap_pars_fragment:cb,lightmap_pars_fragment:ub,lights_lambert_fragment:fb,lights_lambert_pars_fragment:hb,lights_pars_begin:db,lights_toon_fragment:mb,lights_toon_pars_fragment:gb,lights_phong_fragment:vb,lights_phong_pars_fragment:_b,lights_physical_fragment:xb,lights_physical_pars_fragment:yb,lights_fragment_begin:Sb,lights_fragment_maps:Mb,lights_fragment_end:Eb,lightprobes_pars_fragment:bb,logdepthbuf_fragment:Tb,logdepthbuf_pars_fragment:Ab,logdepthbuf_pars_vertex:Rb,logdepthbuf_vertex:wb,map_fragment:Cb,map_pars_fragment:Db,map_particle_fragment:Ub,map_particle_pars_fragment:Lb,metalnessmap_fragment:Nb,metalnessmap_pars_fragment:Ob,morphinstance_vertex:Pb,morphcolor_vertex:zb,morphnormal_vertex:Ib,morphtarget_pars_vertex:Bb,morphtarget_vertex:Fb,normal_fragment_begin:Hb,normal_fragment_maps:Gb,normal_pars_fragment:Vb,normal_pars_vertex:kb,normal_vertex:Xb,normalmap_pars_fragment:Wb,clearcoat_normal_fragment_begin:qb,clearcoat_normal_fragment_maps:Yb,clearcoat_pars_fragment:Zb,iridescence_pars_fragment:Kb,opaque_fragment:Jb,packing:Qb,premultiplied_alpha_fragment:jb,project_vertex:$b,dithering_fragment:tT,dithering_pars_fragment:eT,roughnessmap_fragment:nT,roughnessmap_pars_fragment:iT,shadowmap_pars_fragment:aT,shadowmap_pars_vertex:sT,shadowmap_vertex:rT,shadowmask_pars_fragment:oT,skinbase_vertex:lT,skinning_pars_vertex:cT,skinning_vertex:uT,skinnormal_vertex:fT,specularmap_fragment:hT,specularmap_pars_fragment:dT,tonemapping_fragment:pT,tonemapping_pars_fragment:mT,transmission_fragment:gT,transmission_pars_fragment:vT,uv_pars_fragment:_T,uv_pars_vertex:xT,uv_vertex:yT,worldpos_vertex:ST,background_vert:MT,background_frag:ET,backgroundCube_vert:bT,backgroundCube_frag:TT,cube_vert:AT,cube_frag:RT,depth_vert:wT,depth_frag:CT,distance_vert:DT,distance_frag:UT,equirect_vert:LT,equirect_frag:NT,linedashed_vert:OT,linedashed_frag:PT,meshbasic_vert:zT,meshbasic_frag:IT,meshlambert_vert:BT,meshlambert_frag:FT,meshmatcap_vert:HT,meshmatcap_frag:GT,meshnormal_vert:VT,meshnormal_frag:kT,meshphong_vert:XT,meshphong_frag:WT,meshphysical_vert:qT,meshphysical_frag:YT,meshtoon_vert:ZT,meshtoon_frag:KT,points_vert:JT,points_frag:QT,shadow_vert:jT,shadow_frag:$T,sprite_vert:tA,sprite_frag:eA},Vt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new X},probesMax:{value:new X},probesResolution:{value:new X}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},Ji={basic:{uniforms:Wn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:Wn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:Wn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:Wn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:Wn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new jt(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:Wn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:Wn([Vt.points,Vt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:Wn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:Wn([Vt.common,Vt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:Wn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:Wn([Vt.sprite,Vt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:Wn([Vt.common,Vt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:Wn([Vt.lights,Vt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};Ji.physical={uniforms:Wn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};const du={r:0,b:0,g:0},nA=new Je,Qx=new ge;Qx.set(-1,0,0,0,1,0,0,0,1);function iA(r,t,n,a,o,c){const u=new jt(0);let d=o===!0?0:1,m,p,v=null,_=0,g=null;function x(w){let D=w.isScene===!0?w.background:null;if(D&&D.isTexture){const A=w.backgroundBlurriness>0;D=t.get(D,A)}return D}function E(w){let D=!1;const A=x(w);A===null?S(u,d):A&&A.isColor&&(S(A,1),D=!0);const N=r.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,c):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,c),(r.autoClear||D)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function R(w,D){const A=x(D);A&&(A.isCubeTexture||A.mapping===Lu)?(p===void 0&&(p=new Ue(new so(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:no(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(N,L,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(p)),p.material.uniforms.envMap.value=A,p.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(nA.makeRotationFromEuler(D.backgroundRotation)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(Qx),p.material.toneMapped=Ne.getTransfer(A.colorSpace)!==qe,(v!==A||_!==A.version||g!==r.toneMapping)&&(p.material.needsUpdate=!0,v=A,_=A.version,g=r.toneMapping),p.layers.enableAll(),w.unshift(p,p.geometry,p.material,0,0,null)):A&&A.isTexture&&(m===void 0&&(m=new Ue(new er(2,2),new In({name:"BackgroundMaterial",uniforms:no(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:Da,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(m)),m.material.uniforms.t2D.value=A,m.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,m.material.toneMapped=Ne.getTransfer(A.colorSpace)!==qe,A.matrixAutoUpdate===!0&&A.updateMatrix(),m.material.uniforms.uvTransform.value.copy(A.matrix),(v!==A||_!==A.version||g!==r.toneMapping)&&(m.material.needsUpdate=!0,v=A,_=A.version,g=r.toneMapping),m.layers.enableAll(),w.unshift(m,m.geometry,m.material,0,0,null))}function S(w,D){w.getRGB(du,Wx(r)),n.buffers.color.setClear(du.r,du.g,du.b,D,c)}function y(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return u},setClearColor:function(w,D=1){u.set(w),d=D,S(u,d)},getClearAlpha:function(){return d},setClearAlpha:function(w){d=w,S(u,d)},render:E,addToRenderList:R,dispose:y}}function aA(r,t){const n=r.getParameter(r.MAX_VERTEX_ATTRIBS),a={},o=g(null);let c=o,u=!1;function d(H,Z,ut,et,k){let B=!1;const F=_(H,et,ut,Z);c!==F&&(c=F,p(c.object)),B=x(H,et,ut,k),B&&E(H,et,ut,k),k!==null&&t.update(k,r.ELEMENT_ARRAY_BUFFER),(B||u)&&(u=!1,A(H,Z,ut,et),k!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function m(){return r.createVertexArray()}function p(H){return r.bindVertexArray(H)}function v(H){return r.deleteVertexArray(H)}function _(H,Z,ut,et){const k=et.wireframe===!0;let B=a[Z.id];B===void 0&&(B={},a[Z.id]=B);const F=H.isInstancedMesh===!0?H.id:0;let Q=B[F];Q===void 0&&(Q={},B[F]=Q);let nt=Q[ut.id];nt===void 0&&(nt={},Q[ut.id]=nt);let St=nt[k];return St===void 0&&(St=g(m()),nt[k]=St),St}function g(H){const Z=[],ut=[],et=[];for(let k=0;k<n;k++)Z[k]=0,ut[k]=0,et[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:ut,attributeDivisors:et,object:H,attributes:{},index:null}}function x(H,Z,ut,et){const k=c.attributes,B=Z.attributes;let F=0;const Q=ut.getAttributes();for(const nt in Q)if(Q[nt].location>=0){const z=k[nt];let j=B[nt];if(j===void 0&&(nt==="instanceMatrix"&&H.instanceMatrix&&(j=H.instanceMatrix),nt==="instanceColor"&&H.instanceColor&&(j=H.instanceColor)),z===void 0||z.attribute!==j||j&&z.data!==j.data)return!0;F++}return c.attributesNum!==F||c.index!==et}function E(H,Z,ut,et){const k={},B=Z.attributes;let F=0;const Q=ut.getAttributes();for(const nt in Q)if(Q[nt].location>=0){let z=B[nt];z===void 0&&(nt==="instanceMatrix"&&H.instanceMatrix&&(z=H.instanceMatrix),nt==="instanceColor"&&H.instanceColor&&(z=H.instanceColor));const j={};j.attribute=z,z&&z.data&&(j.data=z.data),k[nt]=j,F++}c.attributes=k,c.attributesNum=F,c.index=et}function R(){const H=c.newAttributes;for(let Z=0,ut=H.length;Z<ut;Z++)H[Z]=0}function S(H){y(H,0)}function y(H,Z){const ut=c.newAttributes,et=c.enabledAttributes,k=c.attributeDivisors;ut[H]=1,et[H]===0&&(r.enableVertexAttribArray(H),et[H]=1),k[H]!==Z&&(r.vertexAttribDivisor(H,Z),k[H]=Z)}function w(){const H=c.newAttributes,Z=c.enabledAttributes;for(let ut=0,et=Z.length;ut<et;ut++)Z[ut]!==H[ut]&&(r.disableVertexAttribArray(ut),Z[ut]=0)}function D(H,Z,ut,et,k,B,F){F===!0?r.vertexAttribIPointer(H,Z,ut,k,B):r.vertexAttribPointer(H,Z,ut,et,k,B)}function A(H,Z,ut,et){R();const k=et.attributes,B=ut.getAttributes(),F=Z.defaultAttributeValues;for(const Q in B){const nt=B[Q];if(nt.location>=0){let St=k[Q];if(St===void 0&&(Q==="instanceMatrix"&&H.instanceMatrix&&(St=H.instanceMatrix),Q==="instanceColor"&&H.instanceColor&&(St=H.instanceColor)),St!==void 0){const z=St.normalized,j=St.itemSize,yt=t.get(St);if(yt===void 0)continue;const Ct=yt.buffer,pt=yt.type,K=yt.bytesPerElement,mt=pt===r.INT||pt===r.UNSIGNED_INT||St.gpuType===Ip;if(St.isInterleavedBufferAttribute){const vt=St.data,wt=vt.stride,$t=St.offset;if(vt.isInstancedInterleavedBuffer){for(let Qt=0;Qt<nt.locationSize;Qt++)y(nt.location+Qt,vt.meshPerAttribute);H.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Qt=0;Qt<nt.locationSize;Qt++)S(nt.location+Qt);r.bindBuffer(r.ARRAY_BUFFER,Ct);for(let Qt=0;Qt<nt.locationSize;Qt++)D(nt.location+Qt,j/nt.locationSize,pt,z,wt*K,($t+j/nt.locationSize*Qt)*K,mt)}else{if(St.isInstancedBufferAttribute){for(let vt=0;vt<nt.locationSize;vt++)y(nt.location+vt,St.meshPerAttribute);H.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let vt=0;vt<nt.locationSize;vt++)S(nt.location+vt);r.bindBuffer(r.ARRAY_BUFFER,Ct);for(let vt=0;vt<nt.locationSize;vt++)D(nt.location+vt,j/nt.locationSize,pt,z,j*K,j/nt.locationSize*vt*K,mt)}}else if(F!==void 0){const z=F[Q];if(z!==void 0)switch(z.length){case 2:r.vertexAttrib2fv(nt.location,z);break;case 3:r.vertexAttrib3fv(nt.location,z);break;case 4:r.vertexAttrib4fv(nt.location,z);break;default:r.vertexAttrib1fv(nt.location,z)}}}}w()}function N(){P();for(const H in a){const Z=a[H];for(const ut in Z){const et=Z[ut];for(const k in et){const B=et[k];for(const F in B)v(B[F].object),delete B[F];delete et[k]}}delete a[H]}}function L(H){if(a[H.id]===void 0)return;const Z=a[H.id];for(const ut in Z){const et=Z[ut];for(const k in et){const B=et[k];for(const F in B)v(B[F].object),delete B[F];delete et[k]}}delete a[H.id]}function O(H){for(const Z in a){const ut=a[Z];for(const et in ut){const k=ut[et];if(k[H.id]===void 0)continue;const B=k[H.id];for(const F in B)v(B[F].object),delete B[F];delete k[H.id]}}}function b(H){for(const Z in a){const ut=a[Z],et=H.isInstancedMesh===!0?H.id:0,k=ut[et];if(k!==void 0){for(const B in k){const F=k[B];for(const Q in F)v(F[Q].object),delete F[Q];delete k[B]}delete ut[et],Object.keys(ut).length===0&&delete a[Z]}}}function P(){G(),u=!0,c!==o&&(c=o,p(c.object))}function G(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:P,resetDefaultState:G,dispose:N,releaseStatesOfGeometry:L,releaseStatesOfObject:b,releaseStatesOfProgram:O,initAttributes:R,enableAttribute:S,disableUnusedAttributes:w}}function sA(r,t,n){let a;function o(m){a=m}function c(m,p){r.drawArrays(a,m,p),n.update(p,a,1)}function u(m,p,v){v!==0&&(r.drawArraysInstanced(a,m,p,v),n.update(p,a,v))}function d(m,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,m,0,p,0,v);let g=0;for(let x=0;x<v;x++)g+=p[x];n.update(g,a,1)}this.setMode=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=d}function rA(r,t,n,a){let o;function c(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const O=t.get("EXT_texture_filter_anisotropic");o=r.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(O){return!(O!==Fi&&a.convert(O)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){const b=O===Ua&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(O!==gi&&a.convert(O)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Bi&&!b)}function m(O){if(O==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=n.precision!==void 0?n.precision:"highp";const v=m(p);v!==p&&(he("WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const _=n.logarithmicDepthBuffer===!0,g=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control");n.reversedDepthBuffer===!0&&g===!1&&he("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const x=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),E=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=r.getParameter(r.MAX_TEXTURE_SIZE),S=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),y=r.getParameter(r.MAX_VERTEX_ATTRIBS),w=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),D=r.getParameter(r.MAX_VARYING_VECTORS),A=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),N=r.getParameter(r.MAX_SAMPLES),L=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:u,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:_,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:E,maxTextureSize:R,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:w,maxVaryings:D,maxFragmentUniforms:A,maxSamples:N,samples:L}}function oA(r){const t=this;let n=null,a=0,o=!1,c=!1;const u=new Vs,d=new ge,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(_,g){const x=_.length!==0||g||a!==0||o;return o=g,a=_.length,x},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(_,g){n=v(_,g,0)},this.setState=function(_,g,x){const E=_.clippingPlanes,R=_.clipIntersection,S=_.clipShadows,y=r.get(_);if(!o||E===null||E.length===0||c&&!S)c?v(null):p();else{const w=c?0:a,D=w*4;let A=y.clippingState||null;m.value=A,A=v(E,g,D,x);for(let N=0;N!==D;++N)A[N]=n[N];y.clippingState=A,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=w}};function p(){m.value!==n&&(m.value=n,m.needsUpdate=a>0),t.numPlanes=a,t.numIntersection=0}function v(_,g,x,E){const R=_!==null?_.length:0;let S=null;if(R!==0){if(S=m.value,E!==!0||S===null){const y=x+R*4,w=g.matrixWorldInverse;d.getNormalMatrix(w),(S===null||S.length<y)&&(S=new Float32Array(y));for(let D=0,A=x;D!==R;++D,A+=4)u.copy(_[D]).applyMatrix4(w,d),u.normal.toArray(S,A),S[A+3]=u.constant}m.value=S,m.needsUpdate=!0}return t.numPlanes=R,t.numIntersection=0,S}}const ms=4,k_=[.125,.215,.35,.446,.526,.582],Ws=20,lA=256,ll=new zu,X_=new jt;let Dd=null,Ud=0,Ld=0,Nd=!1;const cA=new X;class Cp{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,n=0,a=.1,o=100,c={}){const{size:u=256,position:d=cA}=c;Dd=this._renderer.getRenderTarget(),Ud=this._renderer.getActiveCubeFace(),Ld=this._renderer.getActiveMipmapLevel(),Nd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(u);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(t,a,o,m,d),n>0&&this._blur(m,0,0,n),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Y_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=q_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Dd,Ud,Ld),this._renderer.xr.enabled=Nd,t.scissorTest=!1,Zr(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Ks||t.mapping===$r?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Dd=this._renderer.getRenderTarget(),Ud=this._renderer.getActiveCubeFace(),Ld=this._renderer.getActiveMipmapLevel(),Nd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const a=n||this._allocateTargets();return this._textureToCubeUV(t,a),this._applyPMREM(a),this._cleanup(a),a}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,a={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:Ua,format:Fi,colorSpace:bu,depthBuffer:!1},o=W_(t,n,a);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=W_(t,n,a);const{_lodMax:c}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=uA(c)),this._blurMaterial=hA(c,t,n),this._ggxMaterial=fA(c,t,n)}return o}_compileMaterial(t){const n=new Ue(new mn,t);this._renderer.compile(n,ll)}_sceneToCubeUV(t,n,a,o,c){const m=new qn(90,1,n,a),p=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],_=this._renderer,g=_.autoClear,x=_.toneMapping;_.getClearColor(X_),_.toneMapping=ji,_.autoClear=!1,_.state.buffers.depth.getReversed()&&(_.setRenderTarget(o),_.clearDepth(),_.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ue(new so,new Ta({name:"PMREM.Background",side:kn,depthWrite:!1,depthTest:!1})));const R=this._backgroundBox,S=R.material;let y=!1;const w=t.background;w?w.isColor&&(S.color.copy(w),t.background=null,y=!0):(S.color.copy(X_),y=!0);for(let D=0;D<6;D++){const A=D%3;A===0?(m.up.set(0,p[D],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x+v[D],c.y,c.z)):A===1?(m.up.set(0,0,p[D]),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y+v[D],c.z)):(m.up.set(0,p[D],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y,c.z+v[D]));const N=this._cubeSize;Zr(o,A*N,D>2?N:0,N,N),_.setRenderTarget(o),y&&_.render(R,m),_.render(t,m)}_.toneMapping=x,_.autoClear=g,t.background=w}_textureToCubeUV(t,n){const a=this._renderer,o=t.mapping===Ks||t.mapping===$r;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Y_()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=q_());const c=o?this._cubemapMaterial:this._equirectMaterial,u=this._lodMeshes[0];u.material=c;const d=c.uniforms;d.envMap.value=t;const m=this._cubeSize;Zr(n,0,0,3*m,2*m),a.setRenderTarget(n),a.render(u,ll)}_applyPMREM(t){const n=this._renderer,a=n.autoClear;n.autoClear=!1;const o=this._lodMeshes.length;for(let c=1;c<o;c++)this._applyGGXFilter(t,c-1,c);n.autoClear=a}_applyGGXFilter(t,n,a){const o=this._renderer,c=this._pingPongRenderTarget,u=this._ggxMaterial,d=this._lodMeshes[a];d.material=u;const m=u.uniforms,p=a/(this._lodMeshes.length-1),v=n/(this._lodMeshes.length-1),_=Math.sqrt(p*p-v*v),g=0+p*1.25,x=_*g,{_lodMax:E}=this,R=this._sizeLods[a],S=3*R*(a>E-ms?a-E+ms:0),y=4*(this._cubeSize-R);m.envMap.value=t.texture,m.roughness.value=x,m.mipInt.value=E-n,Zr(c,S,y,3*R,2*R),o.setRenderTarget(c),o.render(d,ll),m.envMap.value=c.texture,m.roughness.value=0,m.mipInt.value=E-a,Zr(t,S,y,3*R,2*R),o.setRenderTarget(t),o.render(d,ll)}_blur(t,n,a,o,c){const u=this._pingPongRenderTarget;this._halfBlur(t,u,n,a,o,"latitudinal",c),this._halfBlur(u,t,a,a,o,"longitudinal",c)}_halfBlur(t,n,a,o,c,u,d){const m=this._renderer,p=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&Oe("blur direction must be either latitudinal or longitudinal!");const v=3,_=this._lodMeshes[o];_.material=p;const g=p.uniforms,x=this._sizeLods[a]-1,E=isFinite(c)?Math.PI/(2*x):2*Math.PI/(2*Ws-1),R=c/E,S=isFinite(c)?1+Math.floor(v*R):Ws;S>Ws&&he(`sigmaRadians, ${c}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Ws}`);const y=[];let w=0;for(let O=0;O<Ws;++O){const b=O/R,P=Math.exp(-b*b/2);y.push(P),O===0?w+=P:O<S&&(w+=2*P)}for(let O=0;O<y.length;O++)y[O]=y[O]/w;g.envMap.value=t.texture,g.samples.value=S,g.weights.value=y,g.latitudinal.value=u==="latitudinal",d&&(g.poleAxis.value=d);const{_lodMax:D}=this;g.dTheta.value=E,g.mipInt.value=D-a;const A=this._sizeLods[o],N=3*A*(o>D-ms?o-D+ms:0),L=4*(this._cubeSize-A);Zr(n,N,L,3*A,2*A),m.setRenderTarget(n),m.render(_,ll)}}function uA(r){const t=[],n=[],a=[];let o=r;const c=r-ms+1+k_.length;for(let u=0;u<c;u++){const d=Math.pow(2,o);t.push(d);let m=1/d;u>r-ms?m=k_[u-r+ms-1]:u===0&&(m=0),n.push(m);const p=1/(d-2),v=-p,_=1+p,g=[v,v,_,v,_,_,v,v,_,_,v,_],x=6,E=6,R=3,S=2,y=1,w=new Float32Array(R*E*x),D=new Float32Array(S*E*x),A=new Float32Array(y*E*x);for(let L=0;L<x;L++){const O=L%3*2/3-1,b=L>2?0:-1,P=[O,b,0,O+2/3,b,0,O+2/3,b+1,0,O,b,0,O+2/3,b+1,0,O,b+1,0];w.set(P,R*E*L),D.set(g,S*E*L);const G=[L,L,L,L,L,L];A.set(G,y*E*L)}const N=new mn;N.setAttribute("position",new En(w,R)),N.setAttribute("uv",new En(D,S)),N.setAttribute("faceIndex",new En(A,y)),a.push(new Ue(N,null)),o>ms&&o--}return{lodMeshes:a,sizeLods:t,sigmas:n}}function W_(r,t,n){const a=new Hi(r,t,n);return a.texture.mapping=Lu,a.texture.name="PMREM.cubeUv",a.scissorTest=!0,a}function Zr(r,t,n,a,o){r.viewport.set(t,n,a,o),r.scissor.set(t,n,a,o)}function fA(r,t,n){return new In({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:lA,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Iu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:wa,depthTest:!1,depthWrite:!1})}function hA(r,t,n){const a=new Float32Array(Ws),o=new X(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:Ws,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:wa,depthTest:!1,depthWrite:!1})}function q_(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:wa,depthTest:!1,depthWrite:!1})}function Y_(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Iu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wa,depthTest:!1,depthWrite:!1})}function Iu(){return`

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
	`}class jx extends Hi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const a={width:t,height:t,depth:1},o=[a,a,a,a,a,a];this.texture=new Px(o),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const a={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new so(5,5,5),c=new In({name:"CubemapFromEquirect",uniforms:no(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:kn,blending:wa});c.uniforms.tEquirect.value=n;const u=new Ue(o,c),d=n.minFilter;return n.minFilter===qs&&(n.minFilter=Dn),new _E(1,10,this).update(t,u),n.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(t,n=!0,a=!0,o=!0){const c=t.getRenderTarget();for(let u=0;u<6;u++)t.setRenderTarget(this,u),t.clear(n,a,o);t.setRenderTarget(c)}}function dA(r){let t=new WeakMap,n=new WeakMap,a=null;function o(g,x=!1){return g==null?null:x?u(g):c(g)}function c(g){if(g&&g.isTexture){const x=g.mapping;if(x===jh||x===$h)if(t.has(g)){const E=t.get(g).texture;return d(E,g.mapping)}else{const E=g.image;if(E&&E.height>0){const R=new jx(E.height);return R.fromEquirectangularTexture(r,g),t.set(g,R),g.addEventListener("dispose",p),d(R.texture,g.mapping)}else return null}}return g}function u(g){if(g&&g.isTexture){const x=g.mapping,E=x===jh||x===$h,R=x===Ks||x===$r;if(E||R){let S=n.get(g);const y=S!==void 0?S.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==y)return a===null&&(a=new Cp(r)),S=E?a.fromEquirectangular(g,S):a.fromCubemap(g,S),S.texture.pmremVersion=g.pmremVersion,n.set(g,S),S.texture;if(S!==void 0)return S.texture;{const w=g.image;return E&&w&&w.height>0||R&&w&&m(w)?(a===null&&(a=new Cp(r)),S=E?a.fromEquirectangular(g):a.fromCubemap(g),S.texture.pmremVersion=g.pmremVersion,n.set(g,S),g.addEventListener("dispose",v),S.texture):null}}}return g}function d(g,x){return x===jh?g.mapping=Ks:x===$h&&(g.mapping=$r),g}function m(g){let x=0;const E=6;for(let R=0;R<E;R++)g[R]!==void 0&&x++;return x===E}function p(g){const x=g.target;x.removeEventListener("dispose",p);const E=t.get(x);E!==void 0&&(t.delete(x),E.dispose())}function v(g){const x=g.target;x.removeEventListener("dispose",v);const E=n.get(x);E!==void 0&&(n.delete(x),E.dispose())}function _(){t=new WeakMap,n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:o,dispose:_}}function pA(r){const t={};function n(a){if(t[a]!==void 0)return t[a];const o=r.getExtension(a);return t[a]=o,o}return{has:function(a){return n(a)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(a){const o=n(a);return o===null&&Jr("WebGLRenderer: "+a+" extension not supported."),o}}}function mA(r,t,n,a){const o={},c=new WeakMap;function u(_){const g=_.target;g.index!==null&&t.remove(g.index);for(const E in g.attributes)t.remove(g.attributes[E]);g.removeEventListener("dispose",u),delete o[g.id];const x=c.get(g);x&&(t.remove(x),c.delete(g)),a.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,n.memory.geometries--}function d(_,g){return o[g.id]===!0||(g.addEventListener("dispose",u),o[g.id]=!0,n.memory.geometries++),g}function m(_){const g=_.attributes;for(const x in g)t.update(g[x],r.ARRAY_BUFFER)}function p(_){const g=[],x=_.index,E=_.attributes.position;let R=0;if(E===void 0)return;if(x!==null){const w=x.array;R=x.version;for(let D=0,A=w.length;D<A;D+=3){const N=w[D+0],L=w[D+1],O=w[D+2];g.push(N,L,L,O,O,N)}}else{const w=E.array;R=E.version;for(let D=0,A=w.length/3-1;D<A;D+=3){const N=D+0,L=D+1,O=D+2;g.push(N,L,L,O,O,N)}}const S=new(E.count>=65535?Dx:Cx)(g,1);S.version=R;const y=c.get(_);y&&t.remove(y),c.set(_,S)}function v(_){const g=c.get(_);if(g){const x=_.index;x!==null&&g.version<x.version&&p(_)}else p(_);return c.get(_)}return{get:d,update:m,getWireframeAttribute:v}}function gA(r,t,n){let a;function o(_){a=_}let c,u;function d(_){c=_.type,u=_.bytesPerElement}function m(_,g){r.drawElements(a,g,c,_*u),n.update(g,a,1)}function p(_,g,x){x!==0&&(r.drawElementsInstanced(a,g,c,_*u,x),n.update(g,a,x))}function v(_,g,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,g,0,c,_,0,x);let R=0;for(let S=0;S<x;S++)R+=g[S];n.update(R,a,1)}this.setMode=o,this.setIndex=d,this.render=m,this.renderInstances=p,this.renderMultiDraw=v}function vA(r){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function a(c,u,d){switch(n.calls++,u){case r.TRIANGLES:n.triangles+=d*(c/3);break;case r.LINES:n.lines+=d*(c/2);break;case r.LINE_STRIP:n.lines+=d*(c-1);break;case r.LINE_LOOP:n.lines+=d*c;break;case r.POINTS:n.points+=d*c;break;default:Oe("WebGLInfo: Unknown draw mode:",u);break}}function o(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:o,update:a}}function _A(r,t,n){const a=new WeakMap,o=new ln;function c(u,d,m){const p=u.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=v!==void 0?v.length:0;let g=a.get(d);if(g===void 0||g.count!==_){let G=function(){b.dispose(),a.delete(d),d.removeEventListener("dispose",G)};var x=G;g!==void 0&&g.texture.dispose();const E=d.morphAttributes.position!==void 0,R=d.morphAttributes.normal!==void 0,S=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],w=d.morphAttributes.normal||[],D=d.morphAttributes.color||[];let A=0;E===!0&&(A=1),R===!0&&(A=2),S===!0&&(A=3);let N=d.attributes.position.count*A,L=1;N>t.maxTextureSize&&(L=Math.ceil(N/t.maxTextureSize),N=t.maxTextureSize);const O=new Float32Array(N*L*4*_),b=new Ax(O,N,L,_);b.type=Bi,b.needsUpdate=!0;const P=A*4;for(let H=0;H<_;H++){const Z=y[H],ut=w[H],et=D[H],k=N*L*4*H;for(let B=0;B<Z.count;B++){const F=B*P;E===!0&&(o.fromBufferAttribute(Z,B),O[k+F+0]=o.x,O[k+F+1]=o.y,O[k+F+2]=o.z,O[k+F+3]=0),R===!0&&(o.fromBufferAttribute(ut,B),O[k+F+4]=o.x,O[k+F+5]=o.y,O[k+F+6]=o.z,O[k+F+7]=0),S===!0&&(o.fromBufferAttribute(et,B),O[k+F+8]=o.x,O[k+F+9]=o.y,O[k+F+10]=o.z,O[k+F+11]=et.itemSize===4?o.w:1)}}g={count:_,texture:b,size:new Lt(N,L)},a.set(d,g),d.addEventListener("dispose",G)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)m.getUniforms().setValue(r,"morphTexture",u.morphTexture,n);else{let E=0;for(let S=0;S<p.length;S++)E+=p[S];const R=d.morphTargetsRelative?1:1-E;m.getUniforms().setValue(r,"morphTargetBaseInfluence",R),m.getUniforms().setValue(r,"morphTargetInfluences",p)}m.getUniforms().setValue(r,"morphTargetsTexture",g.texture,n),m.getUniforms().setValue(r,"morphTargetsTextureSize",g.size)}return{update:c}}function xA(r,t,n,a,o){let c=new WeakMap;function u(p){const v=o.render.frame,_=p.geometry,g=t.get(p,_);if(c.get(g)!==v&&(t.update(g),c.set(g,v)),p.isInstancedMesh&&(p.hasEventListener("dispose",m)===!1&&p.addEventListener("dispose",m),c.get(p)!==v&&(n.update(p.instanceMatrix,r.ARRAY_BUFFER),p.instanceColor!==null&&n.update(p.instanceColor,r.ARRAY_BUFFER),c.set(p,v))),p.isSkinnedMesh){const x=p.skeleton;c.get(x)!==v&&(x.update(),c.set(x,v))}return g}function d(){c=new WeakMap}function m(p){const v=p.target;v.removeEventListener("dispose",m),a.releaseStatesOfObject(v),n.remove(v.instanceMatrix),v.instanceColor!==null&&n.remove(v.instanceColor)}return{update:u,dispose:d}}const yA={[hx]:"LINEAR_TONE_MAPPING",[dx]:"REINHARD_TONE_MAPPING",[px]:"CINEON_TONE_MAPPING",[zp]:"ACES_FILMIC_TONE_MAPPING",[gx]:"AGX_TONE_MAPPING",[vx]:"NEUTRAL_TONE_MAPPING",[mx]:"CUSTOM_TONE_MAPPING"};function SA(r,t,n,a,o,c){const u=new Hi(t,n,{type:r,depthBuffer:o,stencilBuffer:c,samples:a?4:0,depthTexture:o?new to(t,n):void 0}),d=new Hi(t,n,{type:Ua,depthBuffer:!1,stencilBuffer:!1}),m=new mn;m.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new Qe([0,2,0,0,2,0],2));const p=new fE({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new Ue(m,p),_=new zu(-1,1,1,-1,0,1);let g=null,x=null,E=!1,R,S=null,y=[],w=!1;this.setSize=function(D,A){u.setSize(D,A),d.setSize(D,A);for(let N=0;N<y.length;N++){const L=y[N];L.setSize&&L.setSize(D,A)}},this.setEffects=function(D){y=D,w=y.length>0&&y[0].isRenderPass===!0;const A=u.width,N=u.height;for(let L=0;L<y.length;L++){const O=y[L];O.setSize&&O.setSize(A,N)}},this.begin=function(D,A){if(E||D.toneMapping===ji&&y.length===0)return!1;if(S=A,A!==null){const N=A.width,L=A.height;(u.width!==N||u.height!==L)&&this.setSize(N,L)}return w===!1&&D.setRenderTarget(u),R=D.toneMapping,D.toneMapping=ji,!0},this.hasRenderPass=function(){return w},this.end=function(D,A){D.toneMapping=R,E=!0;let N=u,L=d;for(let O=0;O<y.length;O++){const b=y[O];if(b.enabled!==!1&&(b.render(D,L,N,A),b.needsSwap!==!1)){const P=N;N=L,L=P}}if(g!==D.outputColorSpace||x!==D.toneMapping){g=D.outputColorSpace,x=D.toneMapping,p.defines={},Ne.getTransfer(g)===qe&&(p.defines.SRGB_TRANSFER="");const O=yA[x];O&&(p.defines[O]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=N.texture,D.setRenderTarget(S),D.render(v,_),S=null,E=!1},this.isCompositing=function(){return E},this.dispose=function(){u.depthTexture&&u.depthTexture.dispose(),u.dispose(),d.dispose(),m.dispose(),p.dispose()}}const $x=new Yn,Dp=new to(1,1),ty=new Ax,ey=new s1,ny=new Px,Z_=[],K_=[],J_=new Float32Array(16),Q_=new Float32Array(9),j_=new Float32Array(4);function ro(r,t,n){const a=r[0];if(a<=0||a>0)return r;const o=t*n;let c=Z_[o];if(c===void 0&&(c=new Float32Array(o),Z_[o]=c),t!==0){a.toArray(c,0);for(let u=1,d=0;u!==t;++u)d+=n,r[u].toArray(c,d)}return c}function An(r,t){if(r.length!==t.length)return!1;for(let n=0,a=r.length;n<a;n++)if(r[n]!==t[n])return!1;return!0}function Rn(r,t){for(let n=0,a=t.length;n<a;n++)r[n]=t[n]}function Bu(r,t){let n=K_[t];n===void 0&&(n=new Int32Array(t),K_[t]=n);for(let a=0;a!==t;++a)n[a]=r.allocateTextureUnit();return n}function MA(r,t){const n=this.cache;n[0]!==t&&(r.uniform1f(this.addr,t),n[0]=t)}function EA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(An(n,t))return;r.uniform2fv(this.addr,t),Rn(n,t)}}function bA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(An(n,t))return;r.uniform3fv(this.addr,t),Rn(n,t)}}function TA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(An(n,t))return;r.uniform4fv(this.addr,t),Rn(n,t)}}function AA(r,t){const n=this.cache,a=t.elements;if(a===void 0){if(An(n,t))return;r.uniformMatrix2fv(this.addr,!1,t),Rn(n,t)}else{if(An(n,a))return;j_.set(a),r.uniformMatrix2fv(this.addr,!1,j_),Rn(n,a)}}function RA(r,t){const n=this.cache,a=t.elements;if(a===void 0){if(An(n,t))return;r.uniformMatrix3fv(this.addr,!1,t),Rn(n,t)}else{if(An(n,a))return;Q_.set(a),r.uniformMatrix3fv(this.addr,!1,Q_),Rn(n,a)}}function wA(r,t){const n=this.cache,a=t.elements;if(a===void 0){if(An(n,t))return;r.uniformMatrix4fv(this.addr,!1,t),Rn(n,t)}else{if(An(n,a))return;J_.set(a),r.uniformMatrix4fv(this.addr,!1,J_),Rn(n,a)}}function CA(r,t){const n=this.cache;n[0]!==t&&(r.uniform1i(this.addr,t),n[0]=t)}function DA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(An(n,t))return;r.uniform2iv(this.addr,t),Rn(n,t)}}function UA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(An(n,t))return;r.uniform3iv(this.addr,t),Rn(n,t)}}function LA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(An(n,t))return;r.uniform4iv(this.addr,t),Rn(n,t)}}function NA(r,t){const n=this.cache;n[0]!==t&&(r.uniform1ui(this.addr,t),n[0]=t)}function OA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(An(n,t))return;r.uniform2uiv(this.addr,t),Rn(n,t)}}function PA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(An(n,t))return;r.uniform3uiv(this.addr,t),Rn(n,t)}}function zA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(An(n,t))return;r.uniform4uiv(this.addr,t),Rn(n,t)}}function IA(r,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o);let c;this.type===r.SAMPLER_2D_SHADOW?(Dp.compareFunction=n.isReversedDepthBuffer()?Wp:Xp,c=Dp):c=$x,n.setTexture2D(t||c,o)}function BA(r,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o),n.setTexture3D(t||ey,o)}function FA(r,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o),n.setTextureCube(t||ny,o)}function HA(r,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o),n.setTexture2DArray(t||ty,o)}function GA(r){switch(r){case 5126:return MA;case 35664:return EA;case 35665:return bA;case 35666:return TA;case 35674:return AA;case 35675:return RA;case 35676:return wA;case 5124:case 35670:return CA;case 35667:case 35671:return DA;case 35668:case 35672:return UA;case 35669:case 35673:return LA;case 5125:return NA;case 36294:return OA;case 36295:return PA;case 36296:return zA;case 35678:case 36198:case 36298:case 36306:case 35682:return IA;case 35679:case 36299:case 36307:return BA;case 35680:case 36300:case 36308:case 36293:return FA;case 36289:case 36303:case 36311:case 36292:return HA}}function VA(r,t){r.uniform1fv(this.addr,t)}function kA(r,t){const n=ro(t,this.size,2);r.uniform2fv(this.addr,n)}function XA(r,t){const n=ro(t,this.size,3);r.uniform3fv(this.addr,n)}function WA(r,t){const n=ro(t,this.size,4);r.uniform4fv(this.addr,n)}function qA(r,t){const n=ro(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,n)}function YA(r,t){const n=ro(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,n)}function ZA(r,t){const n=ro(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,n)}function KA(r,t){r.uniform1iv(this.addr,t)}function JA(r,t){r.uniform2iv(this.addr,t)}function QA(r,t){r.uniform3iv(this.addr,t)}function jA(r,t){r.uniform4iv(this.addr,t)}function $A(r,t){r.uniform1uiv(this.addr,t)}function t2(r,t){r.uniform2uiv(this.addr,t)}function e2(r,t){r.uniform3uiv(this.addr,t)}function n2(r,t){r.uniform4uiv(this.addr,t)}function i2(r,t,n){const a=this.cache,o=t.length,c=Bu(n,o);An(a,c)||(r.uniform1iv(this.addr,c),Rn(a,c));let u;this.type===r.SAMPLER_2D_SHADOW?u=Dp:u=$x;for(let d=0;d!==o;++d)n.setTexture2D(t[d]||u,c[d])}function a2(r,t,n){const a=this.cache,o=t.length,c=Bu(n,o);An(a,c)||(r.uniform1iv(this.addr,c),Rn(a,c));for(let u=0;u!==o;++u)n.setTexture3D(t[u]||ey,c[u])}function s2(r,t,n){const a=this.cache,o=t.length,c=Bu(n,o);An(a,c)||(r.uniform1iv(this.addr,c),Rn(a,c));for(let u=0;u!==o;++u)n.setTextureCube(t[u]||ny,c[u])}function r2(r,t,n){const a=this.cache,o=t.length,c=Bu(n,o);An(a,c)||(r.uniform1iv(this.addr,c),Rn(a,c));for(let u=0;u!==o;++u)n.setTexture2DArray(t[u]||ty,c[u])}function o2(r){switch(r){case 5126:return VA;case 35664:return kA;case 35665:return XA;case 35666:return WA;case 35674:return qA;case 35675:return YA;case 35676:return ZA;case 5124:case 35670:return KA;case 35667:case 35671:return JA;case 35668:case 35672:return QA;case 35669:case 35673:return jA;case 5125:return $A;case 36294:return t2;case 36295:return e2;case 36296:return n2;case 35678:case 36198:case 36298:case 36306:case 35682:return i2;case 35679:case 36299:case 36307:return a2;case 35680:case 36300:case 36308:case 36293:return s2;case 36289:case 36303:case 36311:case 36292:return r2}}class l2{constructor(t,n,a){this.id=t,this.addr=a,this.cache=[],this.type=n.type,this.setValue=GA(n.type)}}class c2{constructor(t,n,a){this.id=t,this.addr=a,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=o2(n.type)}}class u2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,a){const o=this.seq;for(let c=0,u=o.length;c!==u;++c){const d=o[c];d.setValue(t,n[d.id],a)}}}const Od=/(\w+)(\])?(\[|\.)?/g;function $_(r,t){r.seq.push(t),r.map[t.id]=t}function f2(r,t,n){const a=r.name,o=a.length;for(Od.lastIndex=0;;){const c=Od.exec(a),u=Od.lastIndex;let d=c[1];const m=c[2]==="]",p=c[3];if(m&&(d=d|0),p===void 0||p==="["&&u+2===o){$_(n,p===void 0?new l2(d,r,t):new c2(d,r,t));break}else{let _=n.map[d];_===void 0&&(_=new u2(d),$_(n,_)),n=_}}}class yu{constructor(t,n){this.seq=[],this.map={};const a=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let u=0;u<a;++u){const d=t.getActiveUniform(n,u),m=t.getUniformLocation(n,d.name);f2(d,m,this)}const o=[],c=[];for(const u of this.seq)u.type===t.SAMPLER_2D_SHADOW||u.type===t.SAMPLER_CUBE_SHADOW||u.type===t.SAMPLER_2D_ARRAY_SHADOW?o.push(u):c.push(u);o.length>0&&(this.seq=o.concat(c))}setValue(t,n,a,o){const c=this.map[n];c!==void 0&&c.setValue(t,a,o)}setOptional(t,n,a){const o=n[a];o!==void 0&&this.setValue(t,a,o)}static upload(t,n,a,o){for(let c=0,u=n.length;c!==u;++c){const d=n[c],m=a[d.id];m.needsUpdate!==!1&&d.setValue(t,m.value,o)}}static seqWithValue(t,n){const a=[];for(let o=0,c=t.length;o!==c;++o){const u=t[o];u.id in n&&a.push(u)}return a}}function tx(r,t,n){const a=r.createShader(t);return r.shaderSource(a,n),r.compileShader(a),a}const h2=37297;let d2=0;function p2(r,t){const n=r.split(`
`),a=[],o=Math.max(t-6,0),c=Math.min(t+6,n.length);for(let u=o;u<c;u++){const d=u+1;a.push(`${d===t?">":" "} ${d}: ${n[u]}`)}return a.join(`
`)}const ex=new ge;function m2(r){Ne._getMatrix(ex,Ne.workingColorSpace,r);const t=`mat3( ${ex.elements.map(n=>n.toFixed(4))} )`;switch(Ne.getTransfer(r)){case Tu:return[t,"LinearTransferOETF"];case qe:return[t,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function nx(r,t,n){const a=r.getShaderParameter(t,r.COMPILE_STATUS),c=(r.getShaderInfoLog(t)||"").trim();if(a&&c==="")return"";const u=/ERROR: 0:(\d+)/.exec(c);if(u){const d=parseInt(u[1]);return n.toUpperCase()+`

`+c+`

`+p2(r.getShaderSource(t),d)}else return c}function g2(r,t){const n=m2(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}const v2={[hx]:"Linear",[dx]:"Reinhard",[px]:"Cineon",[zp]:"ACESFilmic",[gx]:"AgX",[vx]:"Neutral",[mx]:"Custom"};function _2(r,t){const n=v2[t];return n===void 0?(he("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const pu=new X;function x2(){Ne.getLuminanceCoefficients(pu);const r=pu.x.toFixed(4),t=pu.y.toFixed(4),n=pu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y2(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hl).join(`
`)}function S2(r){const t=[];for(const n in r){const a=r[n];a!==!1&&t.push("#define "+n+" "+a)}return t.join(`
`)}function M2(r,t){const n={},a=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let o=0;o<a;o++){const c=r.getActiveAttrib(t,o),u=c.name;let d=1;c.type===r.FLOAT_MAT2&&(d=2),c.type===r.FLOAT_MAT3&&(d=3),c.type===r.FLOAT_MAT4&&(d=4),n[u]={type:c.type,location:r.getAttribLocation(t,u),locationSize:d}}return n}function hl(r){return r!==""}function ix(r,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ax(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const E2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Up(r){return r.replace(E2,T2)}const b2=new Map;function T2(r,t){let n=Me[t];if(n===void 0){const a=b2.get(t);if(a!==void 0)n=Me[a],he('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,a);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Up(n)}const A2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sx(r){return r.replace(A2,R2)}function R2(r,t,n,a){let o="";for(let c=parseInt(t);c<parseInt(n);c++)o+=a.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return o}function rx(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}const w2={[pl]:"SHADOWMAP_TYPE_PCF",[ul]:"SHADOWMAP_TYPE_VSM"};function C2(r){return w2[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const D2={[Ks]:"ENVMAP_TYPE_CUBE",[$r]:"ENVMAP_TYPE_CUBE",[Lu]:"ENVMAP_TYPE_CUBE_UV"};function U2(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":D2[r.envMapMode]||"ENVMAP_TYPE_CUBE"}const L2={[$r]:"ENVMAP_MODE_REFRACTION"};function N2(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":L2[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const O2={[Pp]:"ENVMAP_BLENDING_MULTIPLY",[BM]:"ENVMAP_BLENDING_MIX",[FM]:"ENVMAP_BLENDING_ADD"};function P2(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":O2[r.combine]||"ENVMAP_BLENDING_NONE"}function z2(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,a=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:a,maxMip:n}}function I2(r,t,n,a){const o=r.getContext(),c=n.defines;let u=n.vertexShader,d=n.fragmentShader;const m=C2(n),p=U2(n),v=N2(n),_=P2(n),g=z2(n),x=y2(n),E=S2(c),R=o.createProgram();let S,y,w=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E].filter(hl).join(`
`),S.length>0&&(S+=`
`),y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E].filter(hl).join(`
`),y.length>0&&(y+=`
`)):(S=[rx(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+v:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+m:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hl).join(`
`),y=[rx(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+p:"",n.envMap?"#define "+v:"",n.envMap?"#define "+_:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+m:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ji?"#define TONE_MAPPING":"",n.toneMapping!==ji?Me.tonemapping_pars_fragment:"",n.toneMapping!==ji?_2("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,g2("linearToOutputTexel",n.outputColorSpace),x2(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(hl).join(`
`)),u=Up(u),u=ix(u,n),u=ax(u,n),d=Up(d),d=ix(d,n),d=ax(d,n),u=sx(u),d=sx(d),n.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,S=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,y=["#define varying in",n.glslVersion===i_?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===i_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const D=w+S+u,A=w+y+d,N=tx(o,o.VERTEX_SHADER,D),L=tx(o,o.FRAGMENT_SHADER,A);o.attachShader(R,N),o.attachShader(R,L),n.index0AttributeName!==void 0?o.bindAttribLocation(R,0,n.index0AttributeName):n.hasPositionAttribute===!0&&o.bindAttribLocation(R,0,"position"),o.linkProgram(R);function O(H){if(r.debug.checkShaderErrors){const Z=o.getProgramInfoLog(R)||"",ut=o.getShaderInfoLog(N)||"",et=o.getShaderInfoLog(L)||"",k=Z.trim(),B=ut.trim(),F=et.trim();let Q=!0,nt=!0;if(o.getProgramParameter(R,o.LINK_STATUS)===!1)if(Q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(o,R,N,L);else{const St=nx(o,N,"vertex"),z=nx(o,L,"fragment");Oe("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(R,o.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+k+`
`+St+`
`+z)}else k!==""?he("WebGLProgram: Program Info Log:",k):(B===""||F==="")&&(nt=!1);nt&&(H.diagnostics={runnable:Q,programLog:k,vertexShader:{log:B,prefix:S},fragmentShader:{log:F,prefix:y}})}o.deleteShader(N),o.deleteShader(L),b=new yu(o,R),P=M2(o,R)}let b;this.getUniforms=function(){return b===void 0&&O(this),b};let P;this.getAttributes=function(){return P===void 0&&O(this),P};let G=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=o.getProgramParameter(R,h2)),G},this.destroy=function(){a.releaseStatesOfProgram(this),o.deleteProgram(R),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=d2++,this.cacheKey=t,this.usedTimes=1,this.program=R,this.vertexShader=N,this.fragmentShader=L,this}let B2=0;class F2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,a){const o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const a of n)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let a=n.get(t);return a===void 0&&(a=new Set,n.set(t,a)),a}_getShaderStage(t){const n=this.shaderCache;let a=n.get(t);return a===void 0&&(a=new H2(t),n.set(t,a)),a}}class H2{constructor(t){this.id=B2++,this.code=t,this.usedTimes=0}}function G2(r){return r===Js||r===Su||r===Mu}function V2(r,t,n,a,o,c){const u=new Rx,d=new F2,m=new Set,p=[],v=new Map,_=a.logarithmicDepthBuffer;let g=a.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(b){return m.add(b),b===0?"uv":`uv${b}`}function R(b,P,G,H,Z,ut){const et=H.fog,k=Z.geometry,B=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?H.environment:null,F=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,Q=t.get(b.envMap||B,F),nt=Q&&Q.mapping===Lu?Q.image.height:null,St=x[b.type];b.precision!==null&&(g=a.getMaxPrecision(b.precision),g!==b.precision&&he("WebGLProgram.getParameters:",b.precision,"not supported, using",g,"instead."));const z=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,j=z!==void 0?z.length:0;let yt=0;k.morphAttributes.position!==void 0&&(yt=1),k.morphAttributes.normal!==void 0&&(yt=2),k.morphAttributes.color!==void 0&&(yt=3);let Ct,pt,K,mt;if(St){const Yt=Ji[St];Ct=Yt.vertexShader,pt=Yt.fragmentShader}else{Ct=b.vertexShader,pt=b.fragmentShader;const Yt=d.getVertexShaderStage(b),an=d.getFragmentShaderStage(b);d.update(b,Yt,an),K=Yt.id,mt=an.id}const vt=r.getRenderTarget(),wt=r.state.buffers.depth.getReversed(),$t=Z.isInstancedMesh===!0,Qt=Z.isBatchedMesh===!0,ye=!!b.map,ce=!!b.matcap,Et=!!Q,Rt=!!b.aoMap,At=!!b.lightMap,Ht=!!b.bumpMap&&b.wireframe===!1,Bt=!!b.normalMap,se=!!b.displacementMap,ee=!!b.emissiveMap,ue=!!b.metalnessMap,pe=!!b.roughnessMap,W=b.anisotropy>0,ve=b.clearcoat>0,be=b.dispersion>0,I=b.iridescence>0,T=b.sheen>0,tt=b.transmission>0,ot=W&&!!b.anisotropyMap,dt=ve&&!!b.clearcoatMap,Dt=ve&&!!b.clearcoatNormalMap,Ot=ve&&!!b.clearcoatRoughnessMap,ht=I&&!!b.iridescenceMap,gt=I&&!!b.iridescenceThicknessMap,Nt=T&&!!b.sheenColorMap,Xt=T&&!!b.sheenRoughnessMap,Ft=!!b.specularMap,zt=!!b.specularColorMap,ae=!!b.specularIntensityMap,re=tt&&!!b.transmissionMap,de=tt&&!!b.thicknessMap,Y=!!b.gradientMap,Ut=!!b.alphaMap,xt=b.alphaTest>0,Pt=!!b.alphaHash,kt=!!b.extensions;let Tt=ji;b.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(Tt=r.toneMapping);const te={shaderID:St,shaderType:b.type,shaderName:b.name,vertexShader:Ct,fragmentShader:pt,defines:b.defines,customVertexShaderID:K,customFragmentShaderID:mt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:g,batching:Qt,batchingColor:Qt&&Z._colorsTexture!==null,instancing:$t,instancingColor:$t&&Z.instanceColor!==null,instancingMorph:$t&&Z.morphTexture!==null,outputColorSpace:vt===null?r.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:Ne.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:ye,matcap:ce,envMap:Et,envMapMode:Et&&Q.mapping,envMapCubeUVHeight:nt,aoMap:Rt,lightMap:At,bumpMap:Ht,normalMap:Bt,displacementMap:se,emissiveMap:ee,normalMapObjectSpace:Bt&&b.normalMapType===VM,normalMapTangentSpace:Bt&&b.normalMapType===Eu,packedNormalMap:Bt&&b.normalMapType===Eu&&G2(b.normalMap.format),metalnessMap:ue,roughnessMap:pe,anisotropy:W,anisotropyMap:ot,clearcoat:ve,clearcoatMap:dt,clearcoatNormalMap:Dt,clearcoatRoughnessMap:Ot,dispersion:be,iridescence:I,iridescenceMap:ht,iridescenceThicknessMap:gt,sheen:T,sheenColorMap:Nt,sheenRoughnessMap:Xt,specularMap:Ft,specularColorMap:zt,specularIntensityMap:ae,transmission:tt,transmissionMap:re,thicknessMap:de,gradientMap:Y,opaque:b.transparent===!1&&b.blending===Zs&&b.alphaToCoverage===!1,alphaMap:Ut,alphaTest:xt,alphaHash:Pt,combine:b.combine,mapUv:ye&&E(b.map.channel),aoMapUv:Rt&&E(b.aoMap.channel),lightMapUv:At&&E(b.lightMap.channel),bumpMapUv:Ht&&E(b.bumpMap.channel),normalMapUv:Bt&&E(b.normalMap.channel),displacementMapUv:se&&E(b.displacementMap.channel),emissiveMapUv:ee&&E(b.emissiveMap.channel),metalnessMapUv:ue&&E(b.metalnessMap.channel),roughnessMapUv:pe&&E(b.roughnessMap.channel),anisotropyMapUv:ot&&E(b.anisotropyMap.channel),clearcoatMapUv:dt&&E(b.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&E(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ot&&E(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ht&&E(b.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&E(b.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&E(b.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&E(b.sheenRoughnessMap.channel),specularMapUv:Ft&&E(b.specularMap.channel),specularColorMapUv:zt&&E(b.specularColorMap.channel),specularIntensityMapUv:ae&&E(b.specularIntensityMap.channel),transmissionMapUv:re&&E(b.transmissionMap.channel),thicknessMapUv:de&&E(b.thicknessMap.channel),alphaMapUv:Ut&&E(b.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Bt||W),vertexNormals:!!k.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!k.attributes.uv&&(ye||Ut),fog:!!et,useFog:b.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||k.attributes.normal===void 0&&Bt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:wt,skinning:Z.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:yt,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:ut.length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&G.length>0,shadowMapType:r.shadowMap.type,toneMapping:Tt,decodeVideoTexture:ye&&b.map.isVideoTexture===!0&&Ne.getTransfer(b.map.colorSpace)===qe,decodeVideoTextureEmissive:ee&&b.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(b.emissiveMap.colorSpace)===qe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ii,flipSided:b.side===kn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:kt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&b.extensions.multiDraw===!0||Qt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return te.vertexUv1s=m.has(1),te.vertexUv2s=m.has(2),te.vertexUv3s=m.has(3),m.clear(),te}function S(b){const P=[];if(b.shaderID?P.push(b.shaderID):(P.push(b.customVertexShaderID),P.push(b.customFragmentShaderID)),b.defines!==void 0)for(const G in b.defines)P.push(G),P.push(b.defines[G]);return b.isRawShaderMaterial===!1&&(y(P,b),w(P,b),P.push(r.outputColorSpace)),P.push(b.customProgramCacheKey),P.join()}function y(b,P){b.push(P.precision),b.push(P.outputColorSpace),b.push(P.envMapMode),b.push(P.envMapCubeUVHeight),b.push(P.mapUv),b.push(P.alphaMapUv),b.push(P.lightMapUv),b.push(P.aoMapUv),b.push(P.bumpMapUv),b.push(P.normalMapUv),b.push(P.displacementMapUv),b.push(P.emissiveMapUv),b.push(P.metalnessMapUv),b.push(P.roughnessMapUv),b.push(P.anisotropyMapUv),b.push(P.clearcoatMapUv),b.push(P.clearcoatNormalMapUv),b.push(P.clearcoatRoughnessMapUv),b.push(P.iridescenceMapUv),b.push(P.iridescenceThicknessMapUv),b.push(P.sheenColorMapUv),b.push(P.sheenRoughnessMapUv),b.push(P.specularMapUv),b.push(P.specularColorMapUv),b.push(P.specularIntensityMapUv),b.push(P.transmissionMapUv),b.push(P.thicknessMapUv),b.push(P.combine),b.push(P.fogExp2),b.push(P.sizeAttenuation),b.push(P.morphTargetsCount),b.push(P.morphAttributeCount),b.push(P.numDirLights),b.push(P.numPointLights),b.push(P.numSpotLights),b.push(P.numSpotLightMaps),b.push(P.numHemiLights),b.push(P.numRectAreaLights),b.push(P.numDirLightShadows),b.push(P.numPointLightShadows),b.push(P.numSpotLightShadows),b.push(P.numSpotLightShadowsWithMaps),b.push(P.numLightProbes),b.push(P.shadowMapType),b.push(P.toneMapping),b.push(P.numClippingPlanes),b.push(P.numClipIntersection),b.push(P.depthPacking)}function w(b,P){u.disableAll(),P.instancing&&u.enable(0),P.instancingColor&&u.enable(1),P.instancingMorph&&u.enable(2),P.matcap&&u.enable(3),P.envMap&&u.enable(4),P.normalMapObjectSpace&&u.enable(5),P.normalMapTangentSpace&&u.enable(6),P.clearcoat&&u.enable(7),P.iridescence&&u.enable(8),P.alphaTest&&u.enable(9),P.vertexColors&&u.enable(10),P.vertexAlphas&&u.enable(11),P.vertexUv1s&&u.enable(12),P.vertexUv2s&&u.enable(13),P.vertexUv3s&&u.enable(14),P.vertexTangents&&u.enable(15),P.anisotropy&&u.enable(16),P.alphaHash&&u.enable(17),P.batching&&u.enable(18),P.dispersion&&u.enable(19),P.batchingColor&&u.enable(20),P.gradientMap&&u.enable(21),P.packedNormalMap&&u.enable(22),P.vertexNormals&&u.enable(23),b.push(u.mask),u.disableAll(),P.fog&&u.enable(0),P.useFog&&u.enable(1),P.flatShading&&u.enable(2),P.logarithmicDepthBuffer&&u.enable(3),P.reversedDepthBuffer&&u.enable(4),P.skinning&&u.enable(5),P.morphTargets&&u.enable(6),P.morphNormals&&u.enable(7),P.morphColors&&u.enable(8),P.premultipliedAlpha&&u.enable(9),P.shadowMapEnabled&&u.enable(10),P.doubleSided&&u.enable(11),P.flipSided&&u.enable(12),P.useDepthPacking&&u.enable(13),P.dithering&&u.enable(14),P.transmission&&u.enable(15),P.sheen&&u.enable(16),P.opaque&&u.enable(17),P.pointsUvs&&u.enable(18),P.decodeVideoTexture&&u.enable(19),P.decodeVideoTextureEmissive&&u.enable(20),P.alphaToCoverage&&u.enable(21),P.numLightProbeGrids>0&&u.enable(22),P.hasPositionAttribute&&u.enable(23),b.push(u.mask)}function D(b){const P=x[b.type];let G;if(P){const H=Ji[P];G=lE.clone(H.uniforms)}else G=b.uniforms;return G}function A(b,P){let G=v.get(P);return G!==void 0?++G.usedTimes:(G=new I2(r,P,b,o),p.push(G),v.set(P,G)),G}function N(b){if(--b.usedTimes===0){const P=p.indexOf(b);p[P]=p[p.length-1],p.pop(),v.delete(b.cacheKey),b.destroy()}}function L(b){d.remove(b)}function O(){d.dispose()}return{getParameters:R,getProgramCacheKey:S,getUniforms:D,acquireProgram:A,releaseProgram:N,releaseShaderCache:L,programs:p,dispose:O}}function k2(){let r=new WeakMap;function t(u){return r.has(u)}function n(u){let d=r.get(u);return d===void 0&&(d={},r.set(u,d)),d}function a(u){r.delete(u)}function o(u,d,m){r.get(u)[d]=m}function c(){r=new WeakMap}return{has:t,get:n,remove:a,update:o,dispose:c}}function X2(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function ox(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function lx(){const r=[];let t=0;const n=[],a=[],o=[];function c(){t=0,n.length=0,a.length=0,o.length=0}function u(g){let x=0;return g.isInstancedMesh&&(x+=2),g.isSkinnedMesh&&(x+=1),x}function d(g,x,E,R,S,y){let w=r[t];return w===void 0?(w={id:g.id,object:g,geometry:x,material:E,materialVariant:u(g),groupOrder:R,renderOrder:g.renderOrder,z:S,group:y},r[t]=w):(w.id=g.id,w.object=g,w.geometry=x,w.material=E,w.materialVariant=u(g),w.groupOrder=R,w.renderOrder=g.renderOrder,w.z=S,w.group=y),t++,w}function m(g,x,E,R,S,y){const w=d(g,x,E,R,S,y);E.transmission>0?a.push(w):E.transparent===!0?o.push(w):n.push(w)}function p(g,x,E,R,S,y){const w=d(g,x,E,R,S,y);E.transmission>0?a.unshift(w):E.transparent===!0?o.unshift(w):n.unshift(w)}function v(g,x,E){n.length>1&&n.sort(g||X2),a.length>1&&a.sort(x||ox),o.length>1&&o.sort(x||ox),E&&(n.reverse(),a.reverse(),o.reverse())}function _(){for(let g=t,x=r.length;g<x;g++){const E=r[g];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:n,transmissive:a,transparent:o,init:c,push:m,unshift:p,finish:_,sort:v}}function W2(){let r=new WeakMap;function t(a,o){const c=r.get(a);let u;return c===void 0?(u=new lx,r.set(a,[u])):o>=c.length?(u=new lx,c.push(u)):u=c[o],u}function n(){r=new WeakMap}return{get:t,dispose:n}}function q2(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new X,color:new jt};break;case"SpotLight":n={position:new X,direction:new X,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new X,color:new jt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new X,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":n={color:new jt,position:new X,halfWidth:new X,halfHeight:new X};break}return r[t.id]=n,n}}}function Y2(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=n,n}}}let Z2=0;function K2(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function J2(r){const t=new q2,n=Y2(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)a.probe.push(new X);const o=new X,c=new Je,u=new Je;function d(p){let v=0,_=0,g=0;for(let P=0;P<9;P++)a.probe[P].set(0,0,0);let x=0,E=0,R=0,S=0,y=0,w=0,D=0,A=0,N=0,L=0,O=0;p.sort(K2);for(let P=0,G=p.length;P<G;P++){const H=p[P],Z=H.color,ut=H.intensity,et=H.distance;let k=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===Js?k=H.shadow.map.texture:k=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)v+=Z.r*ut,_+=Z.g*ut,g+=Z.b*ut;else if(H.isLightProbe){for(let B=0;B<9;B++)a.probe[B].addScaledVector(H.sh.coefficients[B],ut);O++}else if(H.isDirectionalLight){const B=t.get(H);if(B.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const F=H.shadow,Q=n.get(H);Q.shadowIntensity=F.intensity,Q.shadowBias=F.bias,Q.shadowNormalBias=F.normalBias,Q.shadowRadius=F.radius,Q.shadowMapSize=F.mapSize,a.directionalShadow[x]=Q,a.directionalShadowMap[x]=k,a.directionalShadowMatrix[x]=H.shadow.matrix,w++}a.directional[x]=B,x++}else if(H.isSpotLight){const B=t.get(H);B.position.setFromMatrixPosition(H.matrixWorld),B.color.copy(Z).multiplyScalar(ut),B.distance=et,B.coneCos=Math.cos(H.angle),B.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),B.decay=H.decay,a.spot[R]=B;const F=H.shadow;if(H.map&&(a.spotLightMap[N]=H.map,N++,F.updateMatrices(H),H.castShadow&&L++),a.spotLightMatrix[R]=F.matrix,H.castShadow){const Q=n.get(H);Q.shadowIntensity=F.intensity,Q.shadowBias=F.bias,Q.shadowNormalBias=F.normalBias,Q.shadowRadius=F.radius,Q.shadowMapSize=F.mapSize,a.spotShadow[R]=Q,a.spotShadowMap[R]=k,A++}R++}else if(H.isRectAreaLight){const B=t.get(H);B.color.copy(Z).multiplyScalar(ut),B.halfWidth.set(H.width*.5,0,0),B.halfHeight.set(0,H.height*.5,0),a.rectArea[S]=B,S++}else if(H.isPointLight){const B=t.get(H);if(B.color.copy(H.color).multiplyScalar(H.intensity),B.distance=H.distance,B.decay=H.decay,H.castShadow){const F=H.shadow,Q=n.get(H);Q.shadowIntensity=F.intensity,Q.shadowBias=F.bias,Q.shadowNormalBias=F.normalBias,Q.shadowRadius=F.radius,Q.shadowMapSize=F.mapSize,Q.shadowCameraNear=F.camera.near,Q.shadowCameraFar=F.camera.far,a.pointShadow[E]=Q,a.pointShadowMap[E]=k,a.pointShadowMatrix[E]=H.shadow.matrix,D++}a.point[E]=B,E++}else if(H.isHemisphereLight){const B=t.get(H);B.skyColor.copy(H.color).multiplyScalar(ut),B.groundColor.copy(H.groundColor).multiplyScalar(ut),a.hemi[y]=B,y++}}S>0&&(r.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=Vt.LTC_FLOAT_1,a.rectAreaLTC2=Vt.LTC_FLOAT_2):(a.rectAreaLTC1=Vt.LTC_HALF_1,a.rectAreaLTC2=Vt.LTC_HALF_2)),a.ambient[0]=v,a.ambient[1]=_,a.ambient[2]=g;const b=a.hash;(b.directionalLength!==x||b.pointLength!==E||b.spotLength!==R||b.rectAreaLength!==S||b.hemiLength!==y||b.numDirectionalShadows!==w||b.numPointShadows!==D||b.numSpotShadows!==A||b.numSpotMaps!==N||b.numLightProbes!==O)&&(a.directional.length=x,a.spot.length=R,a.rectArea.length=S,a.point.length=E,a.hemi.length=y,a.directionalShadow.length=w,a.directionalShadowMap.length=w,a.pointShadow.length=D,a.pointShadowMap.length=D,a.spotShadow.length=A,a.spotShadowMap.length=A,a.directionalShadowMatrix.length=w,a.pointShadowMatrix.length=D,a.spotLightMatrix.length=A+N-L,a.spotLightMap.length=N,a.numSpotLightShadowsWithMaps=L,a.numLightProbes=O,b.directionalLength=x,b.pointLength=E,b.spotLength=R,b.rectAreaLength=S,b.hemiLength=y,b.numDirectionalShadows=w,b.numPointShadows=D,b.numSpotShadows=A,b.numSpotMaps=N,b.numLightProbes=O,a.version=Z2++)}function m(p,v){let _=0,g=0,x=0,E=0,R=0;const S=v.matrixWorldInverse;for(let y=0,w=p.length;y<w;y++){const D=p[y];if(D.isDirectionalLight){const A=a.directional[_];A.direction.setFromMatrixPosition(D.matrixWorld),o.setFromMatrixPosition(D.target.matrixWorld),A.direction.sub(o),A.direction.transformDirection(S),_++}else if(D.isSpotLight){const A=a.spot[x];A.position.setFromMatrixPosition(D.matrixWorld),A.position.applyMatrix4(S),A.direction.setFromMatrixPosition(D.matrixWorld),o.setFromMatrixPosition(D.target.matrixWorld),A.direction.sub(o),A.direction.transformDirection(S),x++}else if(D.isRectAreaLight){const A=a.rectArea[E];A.position.setFromMatrixPosition(D.matrixWorld),A.position.applyMatrix4(S),u.identity(),c.copy(D.matrixWorld),c.premultiply(S),u.extractRotation(c),A.halfWidth.set(D.width*.5,0,0),A.halfHeight.set(0,D.height*.5,0),A.halfWidth.applyMatrix4(u),A.halfHeight.applyMatrix4(u),E++}else if(D.isPointLight){const A=a.point[g];A.position.setFromMatrixPosition(D.matrixWorld),A.position.applyMatrix4(S),g++}else if(D.isHemisphereLight){const A=a.hemi[R];A.direction.setFromMatrixPosition(D.matrixWorld),A.direction.transformDirection(S),R++}}}return{setup:d,setupView:m,state:a}}function cx(r){const t=new J2(r),n=[],a=[],o=[];function c(g){_.camera=g,n.length=0,a.length=0,o.length=0}function u(g){n.push(g)}function d(g){a.push(g)}function m(g){o.push(g)}function p(){t.setup(n)}function v(g){t.setupView(n,g)}const _={lightsArray:n,shadowsArray:a,lightProbeGridArray:o,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:_,setupLights:p,setupLightsView:v,pushLight:u,pushShadow:d,pushLightProbeGrid:m}}function Q2(r){let t=new WeakMap;function n(o,c=0){const u=t.get(o);let d;return u===void 0?(d=new cx(r),t.set(o,[d])):c>=u.length?(d=new cx(r),u.push(d)):d=u[c],d}function a(){t=new WeakMap}return{get:n,dispose:a}}const j2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$2=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,t3=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],e3=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],ux=new Je,cl=new X,Pd=new X;function n3(r,t,n){let a=new Jp;const o=new Lt,c=new Lt,u=new ln,d=new pE,m=new mE,p={},v=n.maxTextureSize,_={[Da]:kn,[kn]:Da,[Ii]:Ii},g=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:j2,fragmentShader:$2}),x=g.clone();x.defines.HORIZONTAL_PASS=1;const E=new mn;E.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new Ue(E,g),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pl;let y=this.type;this.render=function(L,O,b){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||L.length===0)return;this.type===xM&&(he("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=pl);const P=r.getRenderTarget(),G=r.getActiveCubeFace(),H=r.getActiveMipmapLevel(),Z=r.state;Z.setBlending(wa),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const ut=y!==this.type;ut&&O.traverse(function(et){et.material&&(Array.isArray(et.material)?et.material.forEach(k=>k.needsUpdate=!0):et.material.needsUpdate=!0)});for(let et=0,k=L.length;et<k;et++){const B=L[et],F=B.shadow;if(F===void 0){he("WebGLShadowMap:",B,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;o.copy(F.mapSize);const Q=F.getFrameExtents();o.multiply(Q),c.copy(F.mapSize),(o.x>v||o.y>v)&&(o.x>v&&(c.x=Math.floor(v/Q.x),o.x=c.x*Q.x,F.mapSize.x=c.x),o.y>v&&(c.y=Math.floor(v/Q.y),o.y=c.y*Q.y,F.mapSize.y=c.y));const nt=r.state.buffers.depth.getReversed();if(F.camera._reversedDepth=nt,F.map===null||ut===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===ul){if(B.isPointLight){he("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Hi(o.x,o.y,{format:Js,type:Ua,minFilter:Dn,magFilter:Dn,generateMipmaps:!1}),F.map.texture.name=B.name+".shadowMap",F.map.depthTexture=new to(o.x,o.y,Bi),F.map.depthTexture.name=B.name+".shadowMapDepth",F.map.depthTexture.format=La,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=zn,F.map.depthTexture.magFilter=zn}else B.isPointLight?(F.map=new jx(o.x),F.map.depthTexture=new T1(o.x,$i)):(F.map=new Hi(o.x,o.y),F.map.depthTexture=new to(o.x,o.y,$i)),F.map.depthTexture.name=B.name+".shadowMap",F.map.depthTexture.format=La,this.type===pl?(F.map.depthTexture.compareFunction=nt?Wp:Xp,F.map.depthTexture.minFilter=Dn,F.map.depthTexture.magFilter=Dn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=zn,F.map.depthTexture.magFilter=zn);F.camera.updateProjectionMatrix()}const St=F.map.isWebGLCubeRenderTarget?6:1;for(let z=0;z<St;z++){if(F.map.isWebGLCubeRenderTarget)r.setRenderTarget(F.map,z),r.clear();else{z===0&&(r.setRenderTarget(F.map),r.clear());const j=F.getViewport(z);u.set(c.x*j.x,c.y*j.y,c.x*j.z,c.y*j.w),Z.viewport(u)}if(B.isPointLight){const j=F.camera,yt=F.matrix,Ct=B.distance||j.far;Ct!==j.far&&(j.far=Ct,j.updateProjectionMatrix()),cl.setFromMatrixPosition(B.matrixWorld),j.position.copy(cl),Pd.copy(j.position),Pd.add(t3[z]),j.up.copy(e3[z]),j.lookAt(Pd),j.updateMatrixWorld(),yt.makeTranslation(-cl.x,-cl.y,-cl.z),ux.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),F._frustum.setFromProjectionMatrix(ux,j.coordinateSystem,j.reversedDepth)}else F.updateMatrices(B);a=F.getFrustum(),A(O,b,F.camera,B,this.type)}F.isPointLightShadow!==!0&&this.type===ul&&w(F,b),F.needsUpdate=!1}y=this.type,S.needsUpdate=!1,r.setRenderTarget(P,G,H)};function w(L,O){const b=t.update(R);g.defines.VSM_SAMPLES!==L.blurSamples&&(g.defines.VSM_SAMPLES=L.blurSamples,x.defines.VSM_SAMPLES=L.blurSamples,g.needsUpdate=!0,x.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Hi(o.x,o.y,{format:Js,type:Ua})),g.uniforms.shadow_pass.value=L.map.depthTexture,g.uniforms.resolution.value=L.mapSize,g.uniforms.radius.value=L.radius,r.setRenderTarget(L.mapPass),r.clear(),r.renderBufferDirect(O,null,b,g,R,null),x.uniforms.shadow_pass.value=L.mapPass.texture,x.uniforms.resolution.value=L.mapSize,x.uniforms.radius.value=L.radius,r.setRenderTarget(L.map),r.clear(),r.renderBufferDirect(O,null,b,x,R,null)}function D(L,O,b,P){let G=null;const H=b.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(H!==void 0)G=H;else if(G=b.isPointLight===!0?m:d,r.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const Z=G.uuid,ut=O.uuid;let et=p[Z];et===void 0&&(et={},p[Z]=et);let k=et[ut];k===void 0&&(k=G.clone(),et[ut]=k,O.addEventListener("dispose",N)),G=k}if(G.visible=O.visible,G.wireframe=O.wireframe,P===ul?G.side=O.shadowSide!==null?O.shadowSide:O.side:G.side=O.shadowSide!==null?O.shadowSide:_[O.side],G.alphaMap=O.alphaMap,G.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,G.map=O.map,G.clipShadows=O.clipShadows,G.clippingPlanes=O.clippingPlanes,G.clipIntersection=O.clipIntersection,G.displacementMap=O.displacementMap,G.displacementScale=O.displacementScale,G.displacementBias=O.displacementBias,G.wireframeLinewidth=O.wireframeLinewidth,G.linewidth=O.linewidth,b.isPointLight===!0&&G.isMeshDistanceMaterial===!0){const Z=r.properties.get(G);Z.light=b}return G}function A(L,O,b,P,G){if(L.visible===!1)return;if(L.layers.test(O.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&G===ul)&&(!L.frustumCulled||a.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,L.matrixWorld);const ut=t.update(L),et=L.material;if(Array.isArray(et)){const k=ut.groups;for(let B=0,F=k.length;B<F;B++){const Q=k[B],nt=et[Q.materialIndex];if(nt&&nt.visible){const St=D(L,nt,P,G);L.onBeforeShadow(r,L,O,b,ut,St,Q),r.renderBufferDirect(b,null,ut,St,L,Q),L.onAfterShadow(r,L,O,b,ut,St,Q)}}}else if(et.visible){const k=D(L,et,P,G);L.onBeforeShadow(r,L,O,b,ut,k,null),r.renderBufferDirect(b,null,ut,k,L,null),L.onAfterShadow(r,L,O,b,ut,k,null)}}const Z=L.children;for(let ut=0,et=Z.length;ut<et;ut++)A(Z[ut],O,b,P,G)}function N(L){L.target.removeEventListener("dispose",N);for(const b in p){const P=p[b],G=L.target.uuid;G in P&&(P[G].dispose(),delete P[G])}}}function i3(r,t){function n(){let Y=!1;const Ut=new ln;let xt=null;const Pt=new ln(0,0,0,0);return{setMask:function(kt){xt!==kt&&!Y&&(r.colorMask(kt,kt,kt,kt),xt=kt)},setLocked:function(kt){Y=kt},setClear:function(kt,Tt,te,Yt,an){an===!0&&(kt*=Yt,Tt*=Yt,te*=Yt),Ut.set(kt,Tt,te,Yt),Pt.equals(Ut)===!1&&(r.clearColor(kt,Tt,te,Yt),Pt.copy(Ut))},reset:function(){Y=!1,xt=null,Pt.set(-1,0,0,0)}}}function a(){let Y=!1,Ut=!1,xt=null,Pt=null,kt=null;return{setReversed:function(Tt){if(Ut!==Tt){const te=t.get("EXT_clip_control");Tt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),Ut=Tt;const Yt=kt;kt=null,this.setClear(Yt)}},getReversed:function(){return Ut},setTest:function(Tt){Tt?vt(r.DEPTH_TEST):wt(r.DEPTH_TEST)},setMask:function(Tt){xt!==Tt&&!Y&&(r.depthMask(Tt),xt=Tt)},setFunc:function(Tt){if(Ut&&(Tt=jM[Tt]),Pt!==Tt){switch(Tt){case Fd:r.depthFunc(r.NEVER);break;case Hd:r.depthFunc(r.ALWAYS);break;case Gd:r.depthFunc(r.LESS);break;case jr:r.depthFunc(r.LEQUAL);break;case Vd:r.depthFunc(r.EQUAL);break;case kd:r.depthFunc(r.GEQUAL);break;case Xd:r.depthFunc(r.GREATER);break;case Wd:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Pt=Tt}},setLocked:function(Tt){Y=Tt},setClear:function(Tt){kt!==Tt&&(kt=Tt,Ut&&(Tt=1-Tt),r.clearDepth(Tt))},reset:function(){Y=!1,xt=null,Pt=null,kt=null,Ut=!1}}}function o(){let Y=!1,Ut=null,xt=null,Pt=null,kt=null,Tt=null,te=null,Yt=null,an=null;return{setTest:function(He){Y||(He?vt(r.STENCIL_TEST):wt(r.STENCIL_TEST))},setMask:function(He){Ut!==He&&!Y&&(r.stencilMask(He),Ut=He)},setFunc:function(He,ni,ii){(xt!==He||Pt!==ni||kt!==ii)&&(r.stencilFunc(He,ni,ii),xt=He,Pt=ni,kt=ii)},setOp:function(He,ni,ii){(Tt!==He||te!==ni||Yt!==ii)&&(r.stencilOp(He,ni,ii),Tt=He,te=ni,Yt=ii)},setLocked:function(He){Y=He},setClear:function(He){an!==He&&(r.clearStencil(He),an=He)},reset:function(){Y=!1,Ut=null,xt=null,Pt=null,kt=null,Tt=null,te=null,Yt=null,an=null}}}const c=new n,u=new a,d=new o,m=new WeakMap,p=new WeakMap;let v={},_={},g={},x=new WeakMap,E=[],R=null,S=!1,y=null,w=null,D=null,A=null,N=null,L=null,O=null,b=new jt(0,0,0),P=0,G=!1,H=null,Z=null,ut=null,et=null,k=null;const B=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,Q=0;const nt=r.getParameter(r.VERSION);nt.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(nt)[1]),F=Q>=1):nt.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),F=Q>=2);let St=null,z={};const j=r.getParameter(r.SCISSOR_BOX),yt=r.getParameter(r.VIEWPORT),Ct=new ln().fromArray(j),pt=new ln().fromArray(yt);function K(Y,Ut,xt,Pt){const kt=new Uint8Array(4),Tt=r.createTexture();r.bindTexture(Y,Tt),r.texParameteri(Y,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(Y,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let te=0;te<xt;te++)Y===r.TEXTURE_3D||Y===r.TEXTURE_2D_ARRAY?r.texImage3D(Ut,0,r.RGBA,1,1,Pt,0,r.RGBA,r.UNSIGNED_BYTE,kt):r.texImage2D(Ut+te,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,kt);return Tt}const mt={};mt[r.TEXTURE_2D]=K(r.TEXTURE_2D,r.TEXTURE_2D,1),mt[r.TEXTURE_CUBE_MAP]=K(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[r.TEXTURE_2D_ARRAY]=K(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),mt[r.TEXTURE_3D]=K(r.TEXTURE_3D,r.TEXTURE_3D,1,1),c.setClear(0,0,0,1),u.setClear(1),d.setClear(0),vt(r.DEPTH_TEST),u.setFunc(jr),Ht(!1),Bt(jv),vt(r.CULL_FACE),Rt(wa);function vt(Y){v[Y]!==!0&&(r.enable(Y),v[Y]=!0)}function wt(Y){v[Y]!==!1&&(r.disable(Y),v[Y]=!1)}function $t(Y,Ut){return g[Y]!==Ut?(r.bindFramebuffer(Y,Ut),g[Y]=Ut,Y===r.DRAW_FRAMEBUFFER&&(g[r.FRAMEBUFFER]=Ut),Y===r.FRAMEBUFFER&&(g[r.DRAW_FRAMEBUFFER]=Ut),!0):!1}function Qt(Y,Ut){let xt=E,Pt=!1;if(Y){xt=x.get(Ut),xt===void 0&&(xt=[],x.set(Ut,xt));const kt=Y.textures;if(xt.length!==kt.length||xt[0]!==r.COLOR_ATTACHMENT0){for(let Tt=0,te=kt.length;Tt<te;Tt++)xt[Tt]=r.COLOR_ATTACHMENT0+Tt;xt.length=kt.length,Pt=!0}}else xt[0]!==r.BACK&&(xt[0]=r.BACK,Pt=!0);Pt&&r.drawBuffers(xt)}function ye(Y){return R!==Y?(r.useProgram(Y),R=Y,!0):!1}const ce={[Xs]:r.FUNC_ADD,[SM]:r.FUNC_SUBTRACT,[MM]:r.FUNC_REVERSE_SUBTRACT};ce[EM]=r.MIN,ce[bM]=r.MAX;const Et={[TM]:r.ZERO,[AM]:r.ONE,[RM]:r.SRC_COLOR,[Id]:r.SRC_ALPHA,[NM]:r.SRC_ALPHA_SATURATE,[UM]:r.DST_COLOR,[CM]:r.DST_ALPHA,[wM]:r.ONE_MINUS_SRC_COLOR,[Bd]:r.ONE_MINUS_SRC_ALPHA,[LM]:r.ONE_MINUS_DST_COLOR,[DM]:r.ONE_MINUS_DST_ALPHA,[OM]:r.CONSTANT_COLOR,[PM]:r.ONE_MINUS_CONSTANT_COLOR,[zM]:r.CONSTANT_ALPHA,[IM]:r.ONE_MINUS_CONSTANT_ALPHA};function Rt(Y,Ut,xt,Pt,kt,Tt,te,Yt,an,He){if(Y===wa){S===!0&&(wt(r.BLEND),S=!1);return}if(S===!1&&(vt(r.BLEND),S=!0),Y!==yM){if(Y!==y||He!==G){if((w!==Xs||N!==Xs)&&(r.blendEquation(r.FUNC_ADD),w=Xs,N=Xs),He)switch(Y){case Zs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Gi:r.blendFunc(r.ONE,r.ONE);break;case $v:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case t_:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Oe("WebGLState: Invalid blending: ",Y);break}else switch(Y){case Zs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Gi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case $v:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case t_:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",Y);break}D=null,A=null,L=null,O=null,b.set(0,0,0),P=0,y=Y,G=He}return}kt=kt||Ut,Tt=Tt||xt,te=te||Pt,(Ut!==w||kt!==N)&&(r.blendEquationSeparate(ce[Ut],ce[kt]),w=Ut,N=kt),(xt!==D||Pt!==A||Tt!==L||te!==O)&&(r.blendFuncSeparate(Et[xt],Et[Pt],Et[Tt],Et[te]),D=xt,A=Pt,L=Tt,O=te),(Yt.equals(b)===!1||an!==P)&&(r.blendColor(Yt.r,Yt.g,Yt.b,an),b.copy(Yt),P=an),y=Y,G=!1}function At(Y,Ut){Y.side===Ii?wt(r.CULL_FACE):vt(r.CULL_FACE);let xt=Y.side===kn;Ut&&(xt=!xt),Ht(xt),Y.blending===Zs&&Y.transparent===!1?Rt(wa):Rt(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),u.setFunc(Y.depthFunc),u.setTest(Y.depthTest),u.setMask(Y.depthWrite),c.setMask(Y.colorWrite);const Pt=Y.stencilWrite;d.setTest(Pt),Pt&&(d.setMask(Y.stencilWriteMask),d.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),d.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),ee(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?vt(r.SAMPLE_ALPHA_TO_COVERAGE):wt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(Y){H!==Y&&(Y?r.frontFace(r.CW):r.frontFace(r.CCW),H=Y)}function Bt(Y){Y!==vM?(vt(r.CULL_FACE),Y!==Z&&(Y===jv?r.cullFace(r.BACK):Y===_M?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):wt(r.CULL_FACE),Z=Y}function se(Y){Y!==ut&&(F&&r.lineWidth(Y),ut=Y)}function ee(Y,Ut,xt){Y?(vt(r.POLYGON_OFFSET_FILL),(et!==Ut||k!==xt)&&(et=Ut,k=xt,u.getReversed()&&(Ut=-Ut),r.polygonOffset(Ut,xt))):wt(r.POLYGON_OFFSET_FILL)}function ue(Y){Y?vt(r.SCISSOR_TEST):wt(r.SCISSOR_TEST)}function pe(Y){Y===void 0&&(Y=r.TEXTURE0+B-1),St!==Y&&(r.activeTexture(Y),St=Y)}function W(Y,Ut,xt){xt===void 0&&(St===null?xt=r.TEXTURE0+B-1:xt=St);let Pt=z[xt];Pt===void 0&&(Pt={type:void 0,texture:void 0},z[xt]=Pt),(Pt.type!==Y||Pt.texture!==Ut)&&(St!==xt&&(r.activeTexture(xt),St=xt),r.bindTexture(Y,Ut||mt[Y]),Pt.type=Y,Pt.texture=Ut)}function ve(){const Y=z[St];Y!==void 0&&Y.type!==void 0&&(r.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function be(){try{r.compressedTexImage2D(...arguments)}catch(Y){Oe("WebGLState:",Y)}}function I(){try{r.compressedTexImage3D(...arguments)}catch(Y){Oe("WebGLState:",Y)}}function T(){try{r.texSubImage2D(...arguments)}catch(Y){Oe("WebGLState:",Y)}}function tt(){try{r.texSubImage3D(...arguments)}catch(Y){Oe("WebGLState:",Y)}}function ot(){try{r.compressedTexSubImage2D(...arguments)}catch(Y){Oe("WebGLState:",Y)}}function dt(){try{r.compressedTexSubImage3D(...arguments)}catch(Y){Oe("WebGLState:",Y)}}function Dt(){try{r.texStorage2D(...arguments)}catch(Y){Oe("WebGLState:",Y)}}function Ot(){try{r.texStorage3D(...arguments)}catch(Y){Oe("WebGLState:",Y)}}function ht(){try{r.texImage2D(...arguments)}catch(Y){Oe("WebGLState:",Y)}}function gt(){try{r.texImage3D(...arguments)}catch(Y){Oe("WebGLState:",Y)}}function Nt(Y){return _[Y]!==void 0?_[Y]:r.getParameter(Y)}function Xt(Y,Ut){_[Y]!==Ut&&(r.pixelStorei(Y,Ut),_[Y]=Ut)}function Ft(Y){Ct.equals(Y)===!1&&(r.scissor(Y.x,Y.y,Y.z,Y.w),Ct.copy(Y))}function zt(Y){pt.equals(Y)===!1&&(r.viewport(Y.x,Y.y,Y.z,Y.w),pt.copy(Y))}function ae(Y,Ut){let xt=p.get(Ut);xt===void 0&&(xt=new WeakMap,p.set(Ut,xt));let Pt=xt.get(Y);Pt===void 0&&(Pt=r.getUniformBlockIndex(Ut,Y.name),xt.set(Y,Pt))}function re(Y,Ut){const Pt=p.get(Ut).get(Y);m.get(Ut)!==Pt&&(r.uniformBlockBinding(Ut,Pt,Y.__bindingPointIndex),m.set(Ut,Pt))}function de(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),u.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),v={},_={},St=null,z={},g={},x=new WeakMap,E=[],R=null,S=!1,y=null,w=null,D=null,A=null,N=null,L=null,O=null,b=new jt(0,0,0),P=0,G=!1,H=null,Z=null,ut=null,et=null,k=null,Ct.set(0,0,r.canvas.width,r.canvas.height),pt.set(0,0,r.canvas.width,r.canvas.height),c.reset(),u.reset(),d.reset()}return{buffers:{color:c,depth:u,stencil:d},enable:vt,disable:wt,bindFramebuffer:$t,drawBuffers:Qt,useProgram:ye,setBlending:Rt,setMaterial:At,setFlipSided:Ht,setCullFace:Bt,setLineWidth:se,setPolygonOffset:ee,setScissorTest:ue,activeTexture:pe,bindTexture:W,unbindTexture:ve,compressedTexImage2D:be,compressedTexImage3D:I,texImage2D:ht,texImage3D:gt,pixelStorei:Xt,getParameter:Nt,updateUBOMapping:ae,uniformBlockBinding:re,texStorage2D:Dt,texStorage3D:Ot,texSubImage2D:T,texSubImage3D:tt,compressedTexSubImage2D:ot,compressedTexSubImage3D:dt,scissor:Ft,viewport:zt,reset:de}}function a3(r,t,n,a,o,c,u){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Lt,v=new WeakMap,_=new Set;let g;const x=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function R(I,T){return E?new OffscreenCanvas(I,T):Au("canvas")}function S(I,T,tt){let ot=1;const dt=be(I);if((dt.width>tt||dt.height>tt)&&(ot=tt/Math.max(dt.width,dt.height)),ot<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Dt=Math.floor(ot*dt.width),Ot=Math.floor(ot*dt.height);g===void 0&&(g=R(Dt,Ot));const ht=T?R(Dt,Ot):g;return ht.width=Dt,ht.height=Ot,ht.getContext("2d").drawImage(I,0,0,Dt,Ot),he("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+Dt+"x"+Ot+")."),ht}else return"data"in I&&he("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),I;return I}function y(I){return I.generateMipmaps}function w(I){r.generateMipmap(I)}function D(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function A(I,T,tt,ot,dt,Dt=!1){if(I!==null){if(r[I]!==void 0)return r[I];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ot;ot&&(Ot=t.get("EXT_texture_norm16"),Ot||he("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=T;if(T===r.RED&&(tt===r.FLOAT&&(ht=r.R32F),tt===r.HALF_FLOAT&&(ht=r.R16F),tt===r.UNSIGNED_BYTE&&(ht=r.R8),tt===r.UNSIGNED_SHORT&&Ot&&(ht=Ot.R16_EXT),tt===r.SHORT&&Ot&&(ht=Ot.R16_SNORM_EXT)),T===r.RED_INTEGER&&(tt===r.UNSIGNED_BYTE&&(ht=r.R8UI),tt===r.UNSIGNED_SHORT&&(ht=r.R16UI),tt===r.UNSIGNED_INT&&(ht=r.R32UI),tt===r.BYTE&&(ht=r.R8I),tt===r.SHORT&&(ht=r.R16I),tt===r.INT&&(ht=r.R32I)),T===r.RG&&(tt===r.FLOAT&&(ht=r.RG32F),tt===r.HALF_FLOAT&&(ht=r.RG16F),tt===r.UNSIGNED_BYTE&&(ht=r.RG8),tt===r.UNSIGNED_SHORT&&Ot&&(ht=Ot.RG16_EXT),tt===r.SHORT&&Ot&&(ht=Ot.RG16_SNORM_EXT)),T===r.RG_INTEGER&&(tt===r.UNSIGNED_BYTE&&(ht=r.RG8UI),tt===r.UNSIGNED_SHORT&&(ht=r.RG16UI),tt===r.UNSIGNED_INT&&(ht=r.RG32UI),tt===r.BYTE&&(ht=r.RG8I),tt===r.SHORT&&(ht=r.RG16I),tt===r.INT&&(ht=r.RG32I)),T===r.RGB_INTEGER&&(tt===r.UNSIGNED_BYTE&&(ht=r.RGB8UI),tt===r.UNSIGNED_SHORT&&(ht=r.RGB16UI),tt===r.UNSIGNED_INT&&(ht=r.RGB32UI),tt===r.BYTE&&(ht=r.RGB8I),tt===r.SHORT&&(ht=r.RGB16I),tt===r.INT&&(ht=r.RGB32I)),T===r.RGBA_INTEGER&&(tt===r.UNSIGNED_BYTE&&(ht=r.RGBA8UI),tt===r.UNSIGNED_SHORT&&(ht=r.RGBA16UI),tt===r.UNSIGNED_INT&&(ht=r.RGBA32UI),tt===r.BYTE&&(ht=r.RGBA8I),tt===r.SHORT&&(ht=r.RGBA16I),tt===r.INT&&(ht=r.RGBA32I)),T===r.RGB&&(tt===r.UNSIGNED_SHORT&&Ot&&(ht=Ot.RGB16_EXT),tt===r.SHORT&&Ot&&(ht=Ot.RGB16_SNORM_EXT),tt===r.UNSIGNED_INT_5_9_9_9_REV&&(ht=r.RGB9_E5),tt===r.UNSIGNED_INT_10F_11F_11F_REV&&(ht=r.R11F_G11F_B10F)),T===r.RGBA){const gt=Dt?Tu:Ne.getTransfer(dt);tt===r.FLOAT&&(ht=r.RGBA32F),tt===r.HALF_FLOAT&&(ht=r.RGBA16F),tt===r.UNSIGNED_BYTE&&(ht=gt===qe?r.SRGB8_ALPHA8:r.RGBA8),tt===r.UNSIGNED_SHORT&&Ot&&(ht=Ot.RGBA16_EXT),tt===r.SHORT&&Ot&&(ht=Ot.RGBA16_SNORM_EXT),tt===r.UNSIGNED_SHORT_4_4_4_4&&(ht=r.RGBA4),tt===r.UNSIGNED_SHORT_5_5_5_1&&(ht=r.RGB5_A1)}return(ht===r.R16F||ht===r.R32F||ht===r.RG16F||ht===r.RG32F||ht===r.RGBA16F||ht===r.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function N(I,T){let tt;return I?T===null||T===$i||T===_l?tt=r.DEPTH24_STENCIL8:T===Bi?tt=r.DEPTH32F_STENCIL8:T===vl&&(tt=r.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===$i||T===_l?tt=r.DEPTH_COMPONENT24:T===Bi?tt=r.DEPTH_COMPONENT32F:T===vl&&(tt=r.DEPTH_COMPONENT16),tt}function L(I,T){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==zn&&I.minFilter!==Dn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function O(I){const T=I.target;T.removeEventListener("dispose",O),P(T),T.isVideoTexture&&v.delete(T),T.isHTMLTexture&&_.delete(T)}function b(I){const T=I.target;T.removeEventListener("dispose",b),H(T)}function P(I){const T=a.get(I);if(T.__webglInit===void 0)return;const tt=I.source,ot=x.get(tt);if(ot){const dt=ot[T.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&G(I),Object.keys(ot).length===0&&x.delete(tt)}a.remove(I)}function G(I){const T=a.get(I);r.deleteTexture(T.__webglTexture);const tt=I.source,ot=x.get(tt);delete ot[T.__cacheKey],u.memory.textures--}function H(I){const T=a.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),a.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(T.__webglFramebuffer[ot]))for(let dt=0;dt<T.__webglFramebuffer[ot].length;dt++)r.deleteFramebuffer(T.__webglFramebuffer[ot][dt]);else r.deleteFramebuffer(T.__webglFramebuffer[ot]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[ot])}else{if(Array.isArray(T.__webglFramebuffer))for(let ot=0;ot<T.__webglFramebuffer.length;ot++)r.deleteFramebuffer(T.__webglFramebuffer[ot]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ot=0;ot<T.__webglColorRenderbuffer.length;ot++)T.__webglColorRenderbuffer[ot]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[ot]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const tt=I.textures;for(let ot=0,dt=tt.length;ot<dt;ot++){const Dt=a.get(tt[ot]);Dt.__webglTexture&&(r.deleteTexture(Dt.__webglTexture),u.memory.textures--),a.remove(tt[ot])}a.remove(I)}let Z=0;function ut(){Z=0}function et(){return Z}function k(I){Z=I}function B(){const I=Z;return I>=o.maxTextures&&he("WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+o.maxTextures),Z+=1,I}function F(I){const T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function Q(I,T){const tt=a.get(I);if(I.isVideoTexture&&W(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&tt.__version!==I.version){const ot=I.image;if(ot===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(tt,I,T);return}}else I.isExternalTexture&&(tt.__webglTexture=I.sourceTexture?I.sourceTexture:null);n.bindTexture(r.TEXTURE_2D,tt.__webglTexture,r.TEXTURE0+T)}function nt(I,T){const tt=a.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&tt.__version!==I.version){wt(tt,I,T);return}else I.isExternalTexture&&(tt.__webglTexture=I.sourceTexture?I.sourceTexture:null);n.bindTexture(r.TEXTURE_2D_ARRAY,tt.__webglTexture,r.TEXTURE0+T)}function St(I,T){const tt=a.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&tt.__version!==I.version){wt(tt,I,T);return}n.bindTexture(r.TEXTURE_3D,tt.__webglTexture,r.TEXTURE0+T)}function z(I,T){const tt=a.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&tt.__version!==I.version){$t(tt,I,T);return}n.bindTexture(r.TEXTURE_CUBE_MAP,tt.__webglTexture,r.TEXTURE0+T)}const j={[qd]:r.REPEAT,[Aa]:r.CLAMP_TO_EDGE,[Yd]:r.MIRRORED_REPEAT},yt={[zn]:r.NEAREST,[HM]:r.NEAREST_MIPMAP_NEAREST,[Ic]:r.NEAREST_MIPMAP_LINEAR,[Dn]:r.LINEAR,[td]:r.LINEAR_MIPMAP_NEAREST,[qs]:r.LINEAR_MIPMAP_LINEAR},Ct={[kM]:r.NEVER,[ZM]:r.ALWAYS,[XM]:r.LESS,[Xp]:r.LEQUAL,[WM]:r.EQUAL,[Wp]:r.GEQUAL,[qM]:r.GREATER,[YM]:r.NOTEQUAL};function pt(I,T){if(T.type===Bi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Dn||T.magFilter===td||T.magFilter===Ic||T.magFilter===qs||T.minFilter===Dn||T.minFilter===td||T.minFilter===Ic||T.minFilter===qs)&&he("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(I,r.TEXTURE_WRAP_S,j[T.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,j[T.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,j[T.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,yt[T.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,yt[T.minFilter]),T.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,Ct[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===zn||T.minFilter!==Ic&&T.minFilter!==qs||T.type===Bi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||a.get(T).__currentAnisotropy){const tt=t.get("EXT_texture_filter_anisotropic");r.texParameterf(I,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,o.getMaxAnisotropy())),a.get(T).__currentAnisotropy=T.anisotropy}}}function K(I,T){let tt=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",O));const ot=T.source;let dt=x.get(ot);dt===void 0&&(dt={},x.set(ot,dt));const Dt=F(T);if(Dt!==I.__cacheKey){dt[Dt]===void 0&&(dt[Dt]={texture:r.createTexture(),usedTimes:0},u.memory.textures++,tt=!0),dt[Dt].usedTimes++;const Ot=dt[I.__cacheKey];Ot!==void 0&&(dt[I.__cacheKey].usedTimes--,Ot.usedTimes===0&&G(T)),I.__cacheKey=Dt,I.__webglTexture=dt[Dt].texture}return tt}function mt(I,T,tt){return Math.floor(Math.floor(I/tt)/T)}function vt(I,T,tt,ot){const Dt=I.updateRanges;if(Dt.length===0)n.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,tt,ot,T.data);else{Dt.sort((Xt,Ft)=>Xt.start-Ft.start);let Ot=0;for(let Xt=1;Xt<Dt.length;Xt++){const Ft=Dt[Ot],zt=Dt[Xt],ae=Ft.start+Ft.count,re=mt(zt.start,T.width,4),de=mt(Ft.start,T.width,4);zt.start<=ae+1&&re===de&&mt(zt.start+zt.count-1,T.width,4)===re?Ft.count=Math.max(Ft.count,zt.start+zt.count-Ft.start):(++Ot,Dt[Ot]=zt)}Dt.length=Ot+1;const ht=n.getParameter(r.UNPACK_ROW_LENGTH),gt=n.getParameter(r.UNPACK_SKIP_PIXELS),Nt=n.getParameter(r.UNPACK_SKIP_ROWS);n.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let Xt=0,Ft=Dt.length;Xt<Ft;Xt++){const zt=Dt[Xt],ae=Math.floor(zt.start/4),re=Math.ceil(zt.count/4),de=ae%T.width,Y=Math.floor(ae/T.width),Ut=re,xt=1;n.pixelStorei(r.UNPACK_SKIP_PIXELS,de),n.pixelStorei(r.UNPACK_SKIP_ROWS,Y),n.texSubImage2D(r.TEXTURE_2D,0,de,Y,Ut,xt,tt,ot,T.data)}I.clearUpdateRanges(),n.pixelStorei(r.UNPACK_ROW_LENGTH,ht),n.pixelStorei(r.UNPACK_SKIP_PIXELS,gt),n.pixelStorei(r.UNPACK_SKIP_ROWS,Nt)}}function wt(I,T,tt){let ot=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ot=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ot=r.TEXTURE_3D);const dt=K(I,T),Dt=T.source;n.bindTexture(ot,I.__webglTexture,r.TEXTURE0+tt);const Ot=a.get(Dt);if(Dt.version!==Ot.__version||dt===!0){if(n.activeTexture(r.TEXTURE0+tt),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const xt=Ne.getPrimaries(Ne.workingColorSpace),Pt=T.colorSpace===ps?null:Ne.getPrimaries(T.colorSpace),kt=T.colorSpace===ps||xt===Pt?r.NONE:r.BROWSER_DEFAULT_WEBGL;n.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}n.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment);let gt=S(T.image,!1,o.maxTextureSize);gt=ve(T,gt);const Nt=c.convert(T.format,T.colorSpace),Xt=c.convert(T.type);let Ft=A(T.internalFormat,Nt,Xt,T.normalized,T.colorSpace,T.isVideoTexture);pt(ot,T);let zt;const ae=T.mipmaps,re=T.isVideoTexture!==!0,de=Ot.__version===void 0||dt===!0,Y=Dt.dataReady,Ut=L(T,gt);if(T.isDepthTexture)Ft=N(T.format===Ys,T.type),de&&(re?n.texStorage2D(r.TEXTURE_2D,1,Ft,gt.width,gt.height):n.texImage2D(r.TEXTURE_2D,0,Ft,gt.width,gt.height,0,Nt,Xt,null));else if(T.isDataTexture)if(ae.length>0){re&&de&&n.texStorage2D(r.TEXTURE_2D,Ut,Ft,ae[0].width,ae[0].height);for(let xt=0,Pt=ae.length;xt<Pt;xt++)zt=ae[xt],re?Y&&n.texSubImage2D(r.TEXTURE_2D,xt,0,0,zt.width,zt.height,Nt,Xt,zt.data):n.texImage2D(r.TEXTURE_2D,xt,Ft,zt.width,zt.height,0,Nt,Xt,zt.data);T.generateMipmaps=!1}else re?(de&&n.texStorage2D(r.TEXTURE_2D,Ut,Ft,gt.width,gt.height),Y&&vt(T,gt,Nt,Xt)):n.texImage2D(r.TEXTURE_2D,0,Ft,gt.width,gt.height,0,Nt,Xt,gt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){re&&de&&n.texStorage3D(r.TEXTURE_2D_ARRAY,Ut,Ft,ae[0].width,ae[0].height,gt.depth);for(let xt=0,Pt=ae.length;xt<Pt;xt++)if(zt=ae[xt],T.format!==Fi)if(Nt!==null)if(re){if(Y)if(T.layerUpdates.size>0){const kt=V_(zt.width,zt.height,T.format,T.type);for(const Tt of T.layerUpdates){const te=zt.data.subarray(Tt*kt/zt.data.BYTES_PER_ELEMENT,(Tt+1)*kt/zt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,xt,0,0,Tt,zt.width,zt.height,1,Nt,te)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,xt,0,0,0,zt.width,zt.height,gt.depth,Nt,zt.data)}else n.compressedTexImage3D(r.TEXTURE_2D_ARRAY,xt,Ft,zt.width,zt.height,gt.depth,0,zt.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Y&&n.texSubImage3D(r.TEXTURE_2D_ARRAY,xt,0,0,0,zt.width,zt.height,gt.depth,Nt,Xt,zt.data):n.texImage3D(r.TEXTURE_2D_ARRAY,xt,Ft,zt.width,zt.height,gt.depth,0,Nt,Xt,zt.data)}else{re&&de&&n.texStorage2D(r.TEXTURE_2D,Ut,Ft,ae[0].width,ae[0].height);for(let xt=0,Pt=ae.length;xt<Pt;xt++)zt=ae[xt],T.format!==Fi?Nt!==null?re?Y&&n.compressedTexSubImage2D(r.TEXTURE_2D,xt,0,0,zt.width,zt.height,Nt,zt.data):n.compressedTexImage2D(r.TEXTURE_2D,xt,Ft,zt.width,zt.height,0,zt.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Y&&n.texSubImage2D(r.TEXTURE_2D,xt,0,0,zt.width,zt.height,Nt,Xt,zt.data):n.texImage2D(r.TEXTURE_2D,xt,Ft,zt.width,zt.height,0,Nt,Xt,zt.data)}else if(T.isDataArrayTexture)if(re){if(de&&n.texStorage3D(r.TEXTURE_2D_ARRAY,Ut,Ft,gt.width,gt.height,gt.depth),Y)if(T.layerUpdates.size>0){const xt=V_(gt.width,gt.height,T.format,T.type);for(const Pt of T.layerUpdates){const kt=gt.data.subarray(Pt*xt/gt.data.BYTES_PER_ELEMENT,(Pt+1)*xt/gt.data.BYTES_PER_ELEMENT);n.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Pt,gt.width,gt.height,1,Nt,Xt,kt)}T.clearLayerUpdates()}else n.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Nt,Xt,gt.data)}else n.texImage3D(r.TEXTURE_2D_ARRAY,0,Ft,gt.width,gt.height,gt.depth,0,Nt,Xt,gt.data);else if(T.isData3DTexture)re?(de&&n.texStorage3D(r.TEXTURE_3D,Ut,Ft,gt.width,gt.height,gt.depth),Y&&n.texSubImage3D(r.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Nt,Xt,gt.data)):n.texImage3D(r.TEXTURE_3D,0,Ft,gt.width,gt.height,gt.depth,0,Nt,Xt,gt.data);else if(T.isFramebufferTexture){if(de)if(re)n.texStorage2D(r.TEXTURE_2D,Ut,Ft,gt.width,gt.height);else{let xt=gt.width,Pt=gt.height;for(let kt=0;kt<Ut;kt++)n.texImage2D(r.TEXTURE_2D,kt,Ft,xt,Pt,0,Nt,Xt,null),xt>>=1,Pt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in r){const xt=r.canvas;if(xt.hasAttribute("layoutsubtree")||xt.setAttribute("layoutsubtree","true"),gt.parentNode!==xt){xt.appendChild(gt),_.add(T),xt.onpaint=Pt=>{const kt=Pt.changedElements;for(const Tt of _)kt.includes(Tt.image)&&(Tt.needsUpdate=!0)},xt.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,gt);else{const kt=r.RGBA,Tt=r.RGBA,te=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,kt,Tt,te,gt)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ae.length>0){if(re&&de){const xt=be(ae[0]);n.texStorage2D(r.TEXTURE_2D,Ut,Ft,xt.width,xt.height)}for(let xt=0,Pt=ae.length;xt<Pt;xt++)zt=ae[xt],re?Y&&n.texSubImage2D(r.TEXTURE_2D,xt,0,0,Nt,Xt,zt):n.texImage2D(r.TEXTURE_2D,xt,Ft,Nt,Xt,zt);T.generateMipmaps=!1}else if(re){if(de){const xt=be(gt);n.texStorage2D(r.TEXTURE_2D,Ut,Ft,xt.width,xt.height)}Y&&n.texSubImage2D(r.TEXTURE_2D,0,0,0,Nt,Xt,gt)}else n.texImage2D(r.TEXTURE_2D,0,Ft,Nt,Xt,gt);y(T)&&w(ot),Ot.__version=Dt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function $t(I,T,tt){if(T.image.length!==6)return;const ot=K(I,T),dt=T.source;n.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+tt);const Dt=a.get(dt);if(dt.version!==Dt.__version||ot===!0){n.activeTexture(r.TEXTURE0+tt);const Ot=Ne.getPrimaries(Ne.workingColorSpace),ht=T.colorSpace===ps?null:Ne.getPrimaries(T.colorSpace),gt=T.colorSpace===ps||Ot===ht?r.NONE:r.BROWSER_DEFAULT_WEBGL;n.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const Nt=T.isCompressedTexture||T.image[0].isCompressedTexture,Xt=T.image[0]&&T.image[0].isDataTexture,Ft=[];for(let Tt=0;Tt<6;Tt++)!Nt&&!Xt?Ft[Tt]=S(T.image[Tt],!0,o.maxCubemapSize):Ft[Tt]=Xt?T.image[Tt].image:T.image[Tt],Ft[Tt]=ve(T,Ft[Tt]);const zt=Ft[0],ae=c.convert(T.format,T.colorSpace),re=c.convert(T.type),de=A(T.internalFormat,ae,re,T.normalized,T.colorSpace),Y=T.isVideoTexture!==!0,Ut=Dt.__version===void 0||ot===!0,xt=dt.dataReady;let Pt=L(T,zt);pt(r.TEXTURE_CUBE_MAP,T);let kt;if(Nt){Y&&Ut&&n.texStorage2D(r.TEXTURE_CUBE_MAP,Pt,de,zt.width,zt.height);for(let Tt=0;Tt<6;Tt++){kt=Ft[Tt].mipmaps;for(let te=0;te<kt.length;te++){const Yt=kt[te];T.format!==Fi?ae!==null?Y?xt&&n.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te,0,0,Yt.width,Yt.height,ae,Yt.data):n.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te,de,Yt.width,Yt.height,0,Yt.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?xt&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te,0,0,Yt.width,Yt.height,ae,re,Yt.data):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te,de,Yt.width,Yt.height,0,ae,re,Yt.data)}}}else{if(kt=T.mipmaps,Y&&Ut){kt.length>0&&Pt++;const Tt=be(Ft[0]);n.texStorage2D(r.TEXTURE_CUBE_MAP,Pt,de,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Xt){Y?xt&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,Ft[Tt].width,Ft[Tt].height,ae,re,Ft[Tt].data):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,de,Ft[Tt].width,Ft[Tt].height,0,ae,re,Ft[Tt].data);for(let te=0;te<kt.length;te++){const an=kt[te].image[Tt].image;Y?xt&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te+1,0,0,an.width,an.height,ae,re,an.data):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te+1,de,an.width,an.height,0,ae,re,an.data)}}else{Y?xt&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,ae,re,Ft[Tt]):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,de,ae,re,Ft[Tt]);for(let te=0;te<kt.length;te++){const Yt=kt[te];Y?xt&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te+1,0,0,ae,re,Yt.image[Tt]):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,te+1,de,ae,re,Yt.image[Tt])}}}y(T)&&w(r.TEXTURE_CUBE_MAP),Dt.__version=dt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Qt(I,T,tt,ot,dt,Dt){const Ot=c.convert(tt.format,tt.colorSpace),ht=c.convert(tt.type),gt=A(tt.internalFormat,Ot,ht,tt.normalized,tt.colorSpace),Nt=a.get(T),Xt=a.get(tt);if(Xt.__renderTarget=T,!Nt.__hasExternalTextures){const Ft=Math.max(1,T.width>>Dt),zt=Math.max(1,T.height>>Dt);dt===r.TEXTURE_3D||dt===r.TEXTURE_2D_ARRAY?n.texImage3D(dt,Dt,gt,Ft,zt,T.depth,0,Ot,ht,null):n.texImage2D(dt,Dt,gt,Ft,zt,0,Ot,ht,null)}n.bindFramebuffer(r.FRAMEBUFFER,I),pe(T)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ot,dt,Xt.__webglTexture,0,ue(T)):(dt===r.TEXTURE_2D||dt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ot,dt,Xt.__webglTexture,Dt),n.bindFramebuffer(r.FRAMEBUFFER,null)}function ye(I,T,tt){if(r.bindRenderbuffer(r.RENDERBUFFER,I),T.depthBuffer){const ot=T.depthTexture,dt=ot&&ot.isDepthTexture?ot.type:null,Dt=N(T.stencilBuffer,dt),Ot=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;pe(T)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ue(T),Dt,T.width,T.height):tt?r.renderbufferStorageMultisample(r.RENDERBUFFER,ue(T),Dt,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,Dt,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ot,r.RENDERBUFFER,I)}else{const ot=T.textures;for(let dt=0;dt<ot.length;dt++){const Dt=ot[dt],Ot=c.convert(Dt.format,Dt.colorSpace),ht=c.convert(Dt.type),gt=A(Dt.internalFormat,Ot,ht,Dt.normalized,Dt.colorSpace);pe(T)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ue(T),gt,T.width,T.height):tt?r.renderbufferStorageMultisample(r.RENDERBUFFER,ue(T),gt,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,gt,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ce(I,T,tt){const ot=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(r.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const dt=a.get(T.depthTexture);if(dt.__renderTarget=T,(!dt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ot){if(dt.__webglInit===void 0&&(dt.__webglInit=!0,T.depthTexture.addEventListener("dispose",O)),dt.__webglTexture===void 0){dt.__webglTexture=r.createTexture(),n.bindTexture(r.TEXTURE_CUBE_MAP,dt.__webglTexture),pt(r.TEXTURE_CUBE_MAP,T.depthTexture);const Nt=c.convert(T.depthTexture.format),Xt=c.convert(T.depthTexture.type);let Ft;T.depthTexture.format===La?Ft=r.DEPTH_COMPONENT24:T.depthTexture.format===Ys&&(Ft=r.DEPTH24_STENCIL8);for(let zt=0;zt<6;zt++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Ft,T.width,T.height,0,Nt,Xt,null)}}else Q(T.depthTexture,0);const Dt=dt.__webglTexture,Ot=ue(T),ht=ot?r.TEXTURE_CUBE_MAP_POSITIVE_X+tt:r.TEXTURE_2D,gt=T.depthTexture.format===Ys?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(T.depthTexture.format===La)pe(T)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,gt,ht,Dt,0,Ot):r.framebufferTexture2D(r.FRAMEBUFFER,gt,ht,Dt,0);else if(T.depthTexture.format===Ys)pe(T)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,gt,ht,Dt,0,Ot):r.framebufferTexture2D(r.FRAMEBUFFER,gt,ht,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Et(I){const T=a.get(I),tt=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){const ot=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ot){const dt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ot.removeEventListener("dispose",dt)};ot.addEventListener("dispose",dt),T.__depthDisposeCallback=dt}T.__boundDepthTexture=ot}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(tt)for(let ot=0;ot<6;ot++)ce(T.__webglFramebuffer[ot],I,ot);else{const ot=I.texture.mipmaps;ot&&ot.length>0?ce(T.__webglFramebuffer[0],I,0):ce(T.__webglFramebuffer,I,0)}else if(tt){T.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(n.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[ot]),T.__webglDepthbuffer[ot]===void 0)T.__webglDepthbuffer[ot]=r.createRenderbuffer(),ye(T.__webglDepthbuffer[ot],I,!1);else{const dt=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Dt=T.__webglDepthbuffer[ot];r.bindRenderbuffer(r.RENDERBUFFER,Dt),r.framebufferRenderbuffer(r.FRAMEBUFFER,dt,r.RENDERBUFFER,Dt)}}else{const ot=I.texture.mipmaps;if(ot&&ot.length>0?n.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),ye(T.__webglDepthbuffer,I,!1);else{const dt=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Dt=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Dt),r.framebufferRenderbuffer(r.FRAMEBUFFER,dt,r.RENDERBUFFER,Dt)}}n.bindFramebuffer(r.FRAMEBUFFER,null)}function Rt(I,T,tt){const ot=a.get(I);T!==void 0&&Qt(ot.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),tt!==void 0&&Et(I)}function At(I){const T=I.texture,tt=a.get(I),ot=a.get(T);I.addEventListener("dispose",b);const dt=I.textures,Dt=I.isWebGLCubeRenderTarget===!0,Ot=dt.length>1;if(Ot||(ot.__webglTexture===void 0&&(ot.__webglTexture=r.createTexture()),ot.__version=T.version,u.memory.textures++),Dt){tt.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(T.mipmaps&&T.mipmaps.length>0){tt.__webglFramebuffer[ht]=[];for(let gt=0;gt<T.mipmaps.length;gt++)tt.__webglFramebuffer[ht][gt]=r.createFramebuffer()}else tt.__webglFramebuffer[ht]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){tt.__webglFramebuffer=[];for(let ht=0;ht<T.mipmaps.length;ht++)tt.__webglFramebuffer[ht]=r.createFramebuffer()}else tt.__webglFramebuffer=r.createFramebuffer();if(Ot)for(let ht=0,gt=dt.length;ht<gt;ht++){const Nt=a.get(dt[ht]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=r.createTexture(),u.memory.textures++)}if(I.samples>0&&pe(I)===!1){tt.__webglMultisampledFramebuffer=r.createFramebuffer(),tt.__webglColorRenderbuffer=[],n.bindFramebuffer(r.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let ht=0;ht<dt.length;ht++){const gt=dt[ht];tt.__webglColorRenderbuffer[ht]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,tt.__webglColorRenderbuffer[ht]);const Nt=c.convert(gt.format,gt.colorSpace),Xt=c.convert(gt.type),Ft=A(gt.internalFormat,Nt,Xt,gt.normalized,gt.colorSpace,I.isXRRenderTarget===!0),zt=ue(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,zt,Ft,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ht,r.RENDERBUFFER,tt.__webglColorRenderbuffer[ht])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(tt.__webglDepthRenderbuffer=r.createRenderbuffer(),ye(tt.__webglDepthRenderbuffer,I,!0)),n.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Dt){n.bindTexture(r.TEXTURE_CUBE_MAP,ot.__webglTexture),pt(r.TEXTURE_CUBE_MAP,T);for(let ht=0;ht<6;ht++)if(T.mipmaps&&T.mipmaps.length>0)for(let gt=0;gt<T.mipmaps.length;gt++)Qt(tt.__webglFramebuffer[ht][gt],I,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ht,gt);else Qt(tt.__webglFramebuffer[ht],I,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);y(T)&&w(r.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ot){for(let ht=0,gt=dt.length;ht<gt;ht++){const Nt=dt[ht],Xt=a.get(Nt);let Ft=r.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ft=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),n.bindTexture(Ft,Xt.__webglTexture),pt(Ft,Nt),Qt(tt.__webglFramebuffer,I,Nt,r.COLOR_ATTACHMENT0+ht,Ft,0),y(Nt)&&w(Ft)}n.unbindTexture()}else{let ht=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ht=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),n.bindTexture(ht,ot.__webglTexture),pt(ht,T),T.mipmaps&&T.mipmaps.length>0)for(let gt=0;gt<T.mipmaps.length;gt++)Qt(tt.__webglFramebuffer[gt],I,T,r.COLOR_ATTACHMENT0,ht,gt);else Qt(tt.__webglFramebuffer,I,T,r.COLOR_ATTACHMENT0,ht,0);y(T)&&w(ht),n.unbindTexture()}I.depthBuffer&&Et(I)}function Ht(I){const T=I.textures;for(let tt=0,ot=T.length;tt<ot;tt++){const dt=T[tt];if(y(dt)){const Dt=D(I),Ot=a.get(dt).__webglTexture;n.bindTexture(Dt,Ot),w(Dt),n.unbindTexture()}}}const Bt=[],se=[];function ee(I){if(I.samples>0){if(pe(I)===!1){const T=I.textures,tt=I.width,ot=I.height;let dt=r.COLOR_BUFFER_BIT;const Dt=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ot=a.get(I),ht=T.length>1;if(ht)for(let Nt=0;Nt<T.length;Nt++)n.bindFramebuffer(r.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Nt,r.RENDERBUFFER,null),n.bindFramebuffer(r.FRAMEBUFFER,Ot.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Nt,r.TEXTURE_2D,null,0);n.bindFramebuffer(r.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer);const gt=I.texture.mipmaps;gt&&gt.length>0?n.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):n.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Nt=0;Nt<T.length;Nt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(dt|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(dt|=r.STENCIL_BUFFER_BIT)),ht){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ot.__webglColorRenderbuffer[Nt]);const Xt=a.get(T[Nt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Xt,0)}r.blitFramebuffer(0,0,tt,ot,0,0,tt,ot,dt,r.NEAREST),m===!0&&(Bt.length=0,se.length=0,Bt.push(r.COLOR_ATTACHMENT0+Nt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Bt.push(Dt),se.push(Dt),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,se)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Bt))}if(n.bindFramebuffer(r.READ_FRAMEBUFFER,null),n.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ht)for(let Nt=0;Nt<T.length;Nt++){n.bindFramebuffer(r.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Nt,r.RENDERBUFFER,Ot.__webglColorRenderbuffer[Nt]);const Xt=a.get(T[Nt]).__webglTexture;n.bindFramebuffer(r.FRAMEBUFFER,Ot.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Nt,r.TEXTURE_2D,Xt,0)}n.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&m){const T=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function ue(I){return Math.min(o.maxSamples,I.samples)}function pe(I){const T=a.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function W(I){const T=u.render.frame;v.get(I)!==T&&(v.set(I,T),I.update())}function ve(I,T){const tt=I.colorSpace,ot=I.format,dt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||tt!==bu&&tt!==ps&&(Ne.getTransfer(tt)===qe?(ot!==Fi||dt!==gi)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",tt)),T}function be(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(p.width=I.naturalWidth||I.width,p.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(p.width=I.displayWidth,p.height=I.displayHeight):(p.width=I.width,p.height=I.height),p}this.allocateTextureUnit=B,this.resetTextureUnits=ut,this.getTextureUnits=et,this.setTextureUnits=k,this.setTexture2D=Q,this.setTexture2DArray=nt,this.setTexture3D=St,this.setTextureCube=z,this.rebindTextures=Rt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=Ht,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=Qt,this.useMultisampledRTT=pe,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function s3(r,t){function n(a,o=ps){let c;const u=Ne.getTransfer(o);if(a===gi)return r.UNSIGNED_BYTE;if(a===Bp)return r.UNSIGNED_SHORT_4_4_4_4;if(a===Fp)return r.UNSIGNED_SHORT_5_5_5_1;if(a===Sx)return r.UNSIGNED_INT_5_9_9_9_REV;if(a===Mx)return r.UNSIGNED_INT_10F_11F_11F_REV;if(a===xx)return r.BYTE;if(a===yx)return r.SHORT;if(a===vl)return r.UNSIGNED_SHORT;if(a===Ip)return r.INT;if(a===$i)return r.UNSIGNED_INT;if(a===Bi)return r.FLOAT;if(a===Ua)return r.HALF_FLOAT;if(a===Ex)return r.ALPHA;if(a===bx)return r.RGB;if(a===Fi)return r.RGBA;if(a===La)return r.DEPTH_COMPONENT;if(a===Ys)return r.DEPTH_STENCIL;if(a===Hp)return r.RED;if(a===Gp)return r.RED_INTEGER;if(a===Js)return r.RG;if(a===Vp)return r.RG_INTEGER;if(a===kp)return r.RGBA_INTEGER;if(a===mu||a===gu||a===vu||a===_u)if(u===qe)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(a===mu)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===gu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===vu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===_u)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(a===mu)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===gu)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===vu)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===_u)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===Zd||a===Kd||a===Jd||a===Qd)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(a===Zd)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===Kd)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===Jd)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===Qd)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===jd||a===$d||a===tp||a===ep||a===np||a===Su||a===ip)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(a===jd||a===$d)return u===qe?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(a===tp)return u===qe?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(a===ep)return c.COMPRESSED_R11_EAC;if(a===np)return c.COMPRESSED_SIGNED_R11_EAC;if(a===Su)return c.COMPRESSED_RG11_EAC;if(a===ip)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===ap||a===sp||a===rp||a===op||a===lp||a===cp||a===up||a===fp||a===hp||a===dp||a===pp||a===mp||a===gp||a===vp)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(a===ap)return u===qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===sp)return u===qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===rp)return u===qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===op)return u===qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===lp)return u===qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===cp)return u===qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===up)return u===qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===fp)return u===qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===hp)return u===qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===dp)return u===qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===pp)return u===qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===mp)return u===qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===gp)return u===qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===vp)return u===qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===_p||a===xp||a===yp)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(a===_p)return u===qe?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===xp)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===yp)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===Sp||a===Mp||a===Mu||a===Ep)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(a===Sp)return c.COMPRESSED_RED_RGTC1_EXT;if(a===Mp)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===Mu)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===Ep)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===_l?r.UNSIGNED_INT_24_8:r[a]!==void 0?r[a]:null}return{convert:n}}const r3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o3=`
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

}`;class l3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const a=new zx(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,a=new In({vertexShader:r3,fragmentShader:o3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ue(new er(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class c3 extends js{constructor(t,n){super();const a=this;let o=null,c=1,u=null,d="local-floor",m=1,p=null,v=null,_=null,g=null,x=null,E=null;const R=typeof XRWebGLBinding<"u",S=new l3,y={},w=n.getContextAttributes();let D=null,A=null;const N=[],L=[],O=new Lt;let b=null;const P=new qn;P.viewport=new ln;const G=new qn;G.viewport=new ln;const H=[P,G],Z=new xE;let ut=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let mt=N[K];return mt===void 0&&(mt=new od,N[K]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(K){let mt=N[K];return mt===void 0&&(mt=new od,N[K]=mt),mt.getGripSpace()},this.getHand=function(K){let mt=N[K];return mt===void 0&&(mt=new od,N[K]=mt),mt.getHandSpace()};function k(K){const mt=L.indexOf(K.inputSource);if(mt===-1)return;const vt=N[mt];vt!==void 0&&(vt.update(K.inputSource,K.frame,p||u),vt.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){o.removeEventListener("select",k),o.removeEventListener("selectstart",k),o.removeEventListener("selectend",k),o.removeEventListener("squeeze",k),o.removeEventListener("squeezestart",k),o.removeEventListener("squeezeend",k),o.removeEventListener("end",B),o.removeEventListener("inputsourceschange",F);for(let K=0;K<N.length;K++){const mt=L[K];mt!==null&&(L[K]=null,N[K].disconnect(mt))}ut=null,et=null,S.reset();for(const K in y)delete y[K];t.setRenderTarget(D),x=null,g=null,_=null,o=null,A=null,pt.stop(),a.isPresenting=!1,t.setPixelRatio(b),t.setSize(O.width,O.height,!1),a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){c=K,a.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){d=K,a.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(K){p=K},this.getBaseLayer=function(){return g!==null?g:x},this.getBinding=function(){return _===null&&R&&(_=new XRWebGLBinding(o,n)),_},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(K){if(o=K,o!==null){if(D=t.getRenderTarget(),o.addEventListener("select",k),o.addEventListener("selectstart",k),o.addEventListener("selectend",k),o.addEventListener("squeeze",k),o.addEventListener("squeezestart",k),o.addEventListener("squeezeend",k),o.addEventListener("end",B),o.addEventListener("inputsourceschange",F),w.xrCompatible!==!0&&await n.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(O),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,wt=null,$t=null;w.depth&&($t=w.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,vt=w.stencil?Ys:La,wt=w.stencil?_l:$i);const Qt={colorFormat:n.RGBA8,depthFormat:$t,scaleFactor:c};_=this.getBinding(),g=_.createProjectionLayer(Qt),o.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),A=new Hi(g.textureWidth,g.textureHeight,{format:Fi,type:gi,depthTexture:new to(g.textureWidth,g.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{const vt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:c};x=new XRWebGLLayer(o,n,vt),o.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),A=new Hi(x.framebufferWidth,x.framebufferHeight,{format:Fi,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(m),p=null,u=await o.requestReferenceSpace(d),pt.setContext(o),pt.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function F(K){for(let mt=0;mt<K.removed.length;mt++){const vt=K.removed[mt],wt=L.indexOf(vt);wt>=0&&(L[wt]=null,N[wt].disconnect(vt))}for(let mt=0;mt<K.added.length;mt++){const vt=K.added[mt];let wt=L.indexOf(vt);if(wt===-1){for(let Qt=0;Qt<N.length;Qt++)if(Qt>=L.length){L.push(vt),wt=Qt;break}else if(L[Qt]===null){L[Qt]=vt,wt=Qt;break}if(wt===-1)break}const $t=N[wt];$t&&$t.connect(vt)}}const Q=new X,nt=new X;function St(K,mt,vt){Q.setFromMatrixPosition(mt.matrixWorld),nt.setFromMatrixPosition(vt.matrixWorld);const wt=Q.distanceTo(nt),$t=mt.projectionMatrix.elements,Qt=vt.projectionMatrix.elements,ye=$t[14]/($t[10]-1),ce=$t[14]/($t[10]+1),Et=($t[9]+1)/$t[5],Rt=($t[9]-1)/$t[5],At=($t[8]-1)/$t[0],Ht=(Qt[8]+1)/Qt[0],Bt=ye*At,se=ye*Ht,ee=wt/(-At+Ht),ue=ee*-At;if(mt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ue),K.translateZ(ee),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),$t[10]===-1)K.projectionMatrix.copy(mt.projectionMatrix),K.projectionMatrixInverse.copy(mt.projectionMatrixInverse);else{const pe=ye+ee,W=ce+ee,ve=Bt-ue,be=se+(wt-ue),I=Et*ce/W*pe,T=Rt*ce/W*pe;K.projectionMatrix.makePerspective(ve,be,I,T,pe,W),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function z(K,mt){mt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(mt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(o===null)return;let mt=K.near,vt=K.far;S.texture!==null&&(S.depthNear>0&&(mt=S.depthNear),S.depthFar>0&&(vt=S.depthFar)),Z.near=G.near=P.near=mt,Z.far=G.far=P.far=vt,(ut!==Z.near||et!==Z.far)&&(o.updateRenderState({depthNear:Z.near,depthFar:Z.far}),ut=Z.near,et=Z.far),Z.layers.mask=K.layers.mask|6,P.layers.mask=Z.layers.mask&-5,G.layers.mask=Z.layers.mask&-3;const wt=K.parent,$t=Z.cameras;z(Z,wt);for(let Qt=0;Qt<$t.length;Qt++)z($t[Qt],wt);$t.length===2?St(Z,P,G):Z.projectionMatrix.copy(P.projectionMatrix),j(K,Z,wt)};function j(K,mt,vt){vt===null?K.matrix.copy(mt.matrixWorld):(K.matrix.copy(vt.matrixWorld),K.matrix.invert(),K.matrix.multiply(mt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(mt.projectionMatrix),K.projectionMatrixInverse.copy(mt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=bp*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(g===null&&x===null))return m},this.setFoveation=function(K){m=K,g!==null&&(g.fixedFoveation=K),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=K)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(Z)},this.getCameraTexture=function(K){return y[K]};let yt=null;function Ct(K,mt){if(v=mt.getViewerPose(p||u),E=mt,v!==null){const vt=v.views;x!==null&&(t.setRenderTargetFramebuffer(A,x.framebuffer),t.setRenderTarget(A));let wt=!1;vt.length!==Z.cameras.length&&(Z.cameras.length=0,wt=!0);for(let ce=0;ce<vt.length;ce++){const Et=vt[ce];let Rt=null;if(x!==null)Rt=x.getViewport(Et);else{const Ht=_.getViewSubImage(g,Et);Rt=Ht.viewport,ce===0&&(t.setRenderTargetTextures(A,Ht.colorTexture,Ht.depthStencilTexture),t.setRenderTarget(A))}let At=H[ce];At===void 0&&(At=new qn,At.layers.enable(ce),At.viewport=new ln,H[ce]=At),At.matrix.fromArray(Et.transform.matrix),At.matrix.decompose(At.position,At.quaternion,At.scale),At.projectionMatrix.fromArray(Et.projectionMatrix),At.projectionMatrixInverse.copy(At.projectionMatrix).invert(),At.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),ce===0&&(Z.matrix.copy(At.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),wt===!0&&Z.cameras.push(At)}const $t=o.enabledFeatures;if($t&&$t.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&R){_=a.getBinding();const ce=_.getDepthInformation(vt[0]);ce&&ce.isValid&&ce.texture&&S.init(ce,o.renderState)}if($t&&$t.includes("camera-access")&&R){t.state.unbindTexture(),_=a.getBinding();for(let ce=0;ce<vt.length;ce++){const Et=vt[ce].camera;if(Et){let Rt=y[Et];Rt||(Rt=new zx,y[Et]=Rt);const At=_.getCameraImage(Et);Rt.sourceTexture=At}}}}for(let vt=0;vt<N.length;vt++){const wt=L[vt],$t=N[vt];wt!==null&&$t!==void 0&&$t.update(wt,mt,p||u)}yt&&yt(K,mt),mt.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:mt}),E=null}const pt=new Jx;pt.setAnimationLoop(Ct),this.setAnimationLoop=function(K){yt=K},this.dispose=function(){}}}const u3=new Je,iy=new ge;iy.set(-1,0,0,0,1,0,0,0,1);function f3(r,t){function n(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function a(S,y){y.color.getRGB(S.fogColor.value,Wx(r)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function o(S,y,w,D,A){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?c(S,y):y.isMeshLambertMaterial?(c(S,y),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(c(S,y),_(S,y)):y.isMeshPhongMaterial?(c(S,y),v(S,y),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(c(S,y),g(S,y),y.isMeshPhysicalMaterial&&x(S,y,A)):y.isMeshMatcapMaterial?(c(S,y),E(S,y)):y.isMeshDepthMaterial?c(S,y):y.isMeshDistanceMaterial?(c(S,y),R(S,y)):y.isMeshNormalMaterial?c(S,y):y.isLineBasicMaterial?(u(S,y),y.isLineDashedMaterial&&d(S,y)):y.isPointsMaterial?m(S,y,w,D):y.isSpriteMaterial?p(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function c(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,n(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,n(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,n(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===kn&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,n(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===kn&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,n(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,n(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,n(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const w=t.get(y),D=w.envMap,A=w.envMapRotation;D&&(S.envMap.value=D,S.envMapRotation.value.setFromMatrix4(u3.makeRotationFromEuler(A)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(iy),S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,n(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,n(y.aoMap,S.aoMapTransform))}function u(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,n(y.map,S.mapTransform))}function d(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function m(S,y,w,D){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*w,S.scale.value=D*.5,y.map&&(S.map.value=y.map,n(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,n(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function p(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,n(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,n(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function v(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function _(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function g(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,n(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,n(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function x(S,y,w){S.ior.value=y.ior,y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,n(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,n(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,n(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,n(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,n(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===kn&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,n(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,n(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=w.texture,S.transmissionSamplerSize.value.set(w.width,w.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,n(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,n(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,n(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,n(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,n(y.specularIntensityMap,S.specularIntensityMapTransform))}function E(S,y){y.matcap&&(S.matcap.value=y.matcap)}function R(S,y){const w=t.get(y).light;S.referencePosition.value.setFromMatrixPosition(w.matrixWorld),S.nearDistance.value=w.shadow.camera.near,S.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:o}}function h3(r,t,n,a){let o={},c={},u=[];const d=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function m(A,N){const L=N.program;a.uniformBlockBinding(A,L)}function p(A,N){let L=o[A.id];L===void 0&&(S(A),L=v(A),o[A.id]=L,A.addEventListener("dispose",w));const O=N.program;a.updateUBOMapping(A,O);const b=t.render.frame;c[A.id]!==b&&(g(A),c[A.id]=b)}function v(A){const N=_();A.__bindingPointIndex=N;const L=r.createBuffer(),O=A.__size,b=A.usage;return r.bindBuffer(r.UNIFORM_BUFFER,L),r.bufferData(r.UNIFORM_BUFFER,O,b),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,N,L),L}function _(){for(let A=0;A<d;A++)if(u.indexOf(A)===-1)return u.push(A),A;return Oe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(A){const N=o[A.id],L=A.uniforms,O=A.__cache;r.bindBuffer(r.UNIFORM_BUFFER,N);for(let b=0,P=L.length;b<P;b++){const G=L[b];if(Array.isArray(G))for(let H=0,Z=G.length;H<Z;H++)x(G[H],b,H,O);else x(G,b,0,O)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function x(A,N,L,O){if(R(A,N,L,O)===!0){const b=A.__offset,P=A.value;if(Array.isArray(P)){let G=0;for(let H=0;H<P.length;H++){const Z=P[H],ut=y(Z);E(Z,A.__data,G),typeof Z!="number"&&typeof Z!="boolean"&&!Z.isMatrix3&&!ArrayBuffer.isView(Z)&&(G+=ut.storage/Float32Array.BYTES_PER_ELEMENT)}}else E(P,A.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,b,A.__data)}}function E(A,N,L){typeof A=="number"||typeof A=="boolean"?N[0]=A:A.isMatrix3?(N[0]=A.elements[0],N[1]=A.elements[1],N[2]=A.elements[2],N[3]=0,N[4]=A.elements[3],N[5]=A.elements[4],N[6]=A.elements[5],N[7]=0,N[8]=A.elements[6],N[9]=A.elements[7],N[10]=A.elements[8],N[11]=0):ArrayBuffer.isView(A)?N.set(new A.constructor(A.buffer,A.byteOffset,N.length)):A.toArray(N,L)}function R(A,N,L,O){const b=A.value,P=N+"_"+L;if(O[P]===void 0)return typeof b=="number"||typeof b=="boolean"?O[P]=b:ArrayBuffer.isView(b)?O[P]=b.slice():O[P]=b.clone(),!0;{const G=O[P];if(typeof b=="number"||typeof b=="boolean"){if(G!==b)return O[P]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(G.equals(b)===!1)return G.copy(b),!0}}return!1}function S(A){const N=A.uniforms;let L=0;const O=16;for(let P=0,G=N.length;P<G;P++){const H=Array.isArray(N[P])?N[P]:[N[P]];for(let Z=0,ut=H.length;Z<ut;Z++){const et=H[Z],k=Array.isArray(et.value)?et.value:[et.value];for(let B=0,F=k.length;B<F;B++){const Q=k[B],nt=y(Q),St=L%O,z=St%nt.boundary,j=St+z;L+=z,j!==0&&O-j<nt.storage&&(L+=O-j),et.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),et.__offset=L,L+=nt.storage}}}const b=L%O;return b>0&&(L+=O-b),A.__size=L,A.__cache={},this}function y(A){const N={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(N.boundary=4,N.storage=4):A.isVector2?(N.boundary=8,N.storage=8):A.isVector3||A.isColor?(N.boundary=16,N.storage=12):A.isVector4?(N.boundary=16,N.storage=16):A.isMatrix3?(N.boundary=48,N.storage=48):A.isMatrix4?(N.boundary=64,N.storage=64):A.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(N.boundary=16,N.storage=A.byteLength):he("WebGLRenderer: Unsupported uniform value type.",A),N}function w(A){const N=A.target;N.removeEventListener("dispose",w);const L=u.indexOf(N.__bindingPointIndex);u.splice(L,1),r.deleteBuffer(o[N.id]),delete o[N.id],delete c[N.id]}function D(){for(const A in o)r.deleteBuffer(o[A]);u=[],o={},c={}}return{bind:m,update:p,dispose:D}}const d3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ki=null;function p3(){return Ki===null&&(Ki=new Ux(d3,16,16,Js,Ua),Ki.name="DFG_LUT",Ki.minFilter=Dn,Ki.magFilter=Dn,Ki.wrapS=Aa,Ki.wrapT=Aa,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}class m3{constructor(t={}){const{canvas:n=JM(),context:a=null,depth:o=!0,stencil:c=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:g=!1,outputBufferType:x=gi}=t;this.isWebGLRenderer=!0;let E;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=a.getContextAttributes().alpha}else E=u;const R=x,S=new Set([kp,Vp,Gp]),y=new Set([gi,$i,vl,_l,Bp,Fp]),w=new Uint32Array(4),D=new Int32Array(4),A=new X;let N=null,L=null;const O=[],b=[];let P=null;this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const G=this;let H=!1,Z=null,ut=null,et=null,k=null;this._outputColorSpace=mi;let B=0,F=0,Q=null,nt=-1,St=null;const z=new ln,j=new ln;let yt=null;const Ct=new jt(0);let pt=0,K=n.width,mt=n.height,vt=1,wt=null,$t=null;const Qt=new ln(0,0,K,mt),ye=new ln(0,0,K,mt);let ce=!1;const Et=new Jp;let Rt=!1,At=!1;const Ht=new Je,Bt=new X,se=new ln,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ue=!1;function pe(){return Q===null?vt:1}let W=a;function ve(C,J){return n.getContext(C,J)}try{const C={alpha:!0,depth:o,stencil:c,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:_};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Op}`),n.addEventListener("webglcontextlost",an,!1),n.addEventListener("webglcontextrestored",He,!1),n.addEventListener("webglcontextcreationerror",ni,!1),W===null){const J="webgl2";if(W=ve(J,C),W===null)throw ve(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(C){throw Oe("WebGLRenderer: "+C.message),C}let be,I,T,tt,ot,dt,Dt,Ot,ht,gt,Nt,Xt,Ft,zt,ae,re,de,Y,Ut,xt,Pt,kt,Tt;function te(){be=new pA(W),be.init(),Pt=new s3(W,be),I=new rA(W,be,t,Pt),T=new i3(W,be),I.reversedDepthBuffer&&g&&T.buffers.depth.setReversed(!0),ut=W.createFramebuffer(),et=W.createFramebuffer(),k=W.createFramebuffer(),tt=new vA(W),ot=new k2,dt=new a3(W,be,T,ot,I,Pt,tt),Dt=new dA(G),Ot=new SE(W),kt=new aA(W,Ot),ht=new mA(W,Ot,tt,kt),gt=new xA(W,ht,Ot,kt,tt),Y=new _A(W,I,dt),ae=new oA(ot),Nt=new V2(G,Dt,be,I,kt,ae),Xt=new f3(G,ot),Ft=new W2,zt=new Q2(be),de=new iA(G,Dt,T,gt,E,m),re=new n3(G,gt,I),Tt=new h3(W,tt,I,T),Ut=new sA(W,be,tt),xt=new gA(W,be,tt),tt.programs=Nt.programs,G.capabilities=I,G.extensions=be,G.properties=ot,G.renderLists=Ft,G.shadowMap=re,G.state=T,G.info=tt}te(),R!==gi&&(P=new SA(R,n.width,n.height,d,o,c));const Yt=new c3(G,W);this.xr=Yt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const C=be.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=be.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(C){C!==void 0&&(vt=C,this.setSize(K,mt,!1))},this.getSize=function(C){return C.set(K,mt)},this.setSize=function(C,J,lt=!0){if(Yt.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}K=C,mt=J,n.width=Math.floor(C*vt),n.height=Math.floor(J*vt),lt===!0&&(n.style.width=C+"px",n.style.height=J+"px"),P!==null&&P.setSize(n.width,n.height),this.setViewport(0,0,C,J)},this.getDrawingBufferSize=function(C){return C.set(K*vt,mt*vt).floor()},this.setDrawingBufferSize=function(C,J,lt){K=C,mt=J,vt=lt,n.width=Math.floor(C*lt),n.height=Math.floor(J*lt),this.setViewport(0,0,C,J)},this.setEffects=function(C){if(R===gi){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let J=0;J<C.length;J++)if(C[J].isOutputPass===!0){he("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(z)},this.getViewport=function(C){return C.copy(Qt)},this.setViewport=function(C,J,lt,st){C.isVector4?Qt.set(C.x,C.y,C.z,C.w):Qt.set(C,J,lt,st),T.viewport(z.copy(Qt).multiplyScalar(vt).round())},this.getScissor=function(C){return C.copy(ye)},this.setScissor=function(C,J,lt,st){C.isVector4?ye.set(C.x,C.y,C.z,C.w):ye.set(C,J,lt,st),T.scissor(j.copy(ye).multiplyScalar(vt).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(C){T.setScissorTest(ce=C)},this.setOpaqueSort=function(C){wt=C},this.setTransparentSort=function(C){$t=C},this.getClearColor=function(C){return C.copy(de.getClearColor())},this.setClearColor=function(){de.setClearColor(...arguments)},this.getClearAlpha=function(){return de.getClearAlpha()},this.setClearAlpha=function(){de.setClearAlpha(...arguments)},this.clear=function(C=!0,J=!0,lt=!0){let st=0;if(C){let rt=!1;if(Q!==null){const Gt=Q.texture.format;rt=S.has(Gt)}if(rt){const Gt=Q.texture.type,qt=y.has(Gt),It=de.getClearColor(),Kt=de.getClearAlpha(),Zt=It.r,oe=It.g,_e=It.b;qt?(w[0]=Zt,w[1]=oe,w[2]=_e,w[3]=Kt,W.clearBufferuiv(W.COLOR,0,w)):(D[0]=Zt,D[1]=oe,D[2]=_e,D[3]=Kt,W.clearBufferiv(W.COLOR,0,D))}else st|=W.COLOR_BUFFER_BIT}J&&(st|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(st|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&W.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),Z=C},this.dispose=function(){n.removeEventListener("webglcontextlost",an,!1),n.removeEventListener("webglcontextrestored",He,!1),n.removeEventListener("webglcontextcreationerror",ni,!1),de.dispose(),Ft.dispose(),zt.dispose(),ot.dispose(),Dt.dispose(),gt.dispose(),kt.dispose(),Tt.dispose(),Nt.dispose(),Yt.dispose(),Yt.removeEventListener("sessionstart",gn),Yt.removeEventListener("sessionend",Un),Zn.stop()};function an(C){C.preventDefault(),s_("WebGLRenderer: Context Lost."),H=!0}function He(){s_("WebGLRenderer: Context Restored."),H=!1;const C=tt.autoReset,J=re.enabled,lt=re.autoUpdate,st=re.needsUpdate,rt=re.type;te(),tt.autoReset=C,re.enabled=J,re.autoUpdate=lt,re.needsUpdate=st,re.type=rt}function ni(C){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ii(C){const J=C.target;J.removeEventListener("dispose",ii),oo(J)}function oo(C){lo(C),ot.remove(C)}function lo(C){const J=ot.get(C).programs;J!==void 0&&(J.forEach(function(lt){Nt.releaseProgram(lt)}),C.isShaderMaterial&&Nt.releaseShaderCache(C))}this.renderBufferDirect=function(C,J,lt,st,rt,Gt){J===null&&(J=ee);const qt=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,It=za(C,J,lt,st,rt);T.setMaterial(st,qt);let Kt=lt.index,Zt=1;if(st.wireframe===!0){if(Kt=ht.getWireframeAttribute(lt),Kt===void 0)return;Zt=2}const oe=lt.drawRange,_e=lt.attributes.position;let ie=oe.start*Zt,Pe=(oe.start+oe.count)*Zt;Gt!==null&&(ie=Math.max(ie,Gt.start*Zt),Pe=Math.min(Pe,(Gt.start+Gt.count)*Zt)),Kt!==null?(ie=Math.max(ie,0),Pe=Math.min(Pe,Kt.count)):_e!=null&&(ie=Math.max(ie,0),Pe=Math.min(Pe,_e.count));const sn=Pe-ie;if(sn<0||sn===1/0)return;kt.setup(rt,st,It,lt,Kt);let je,Ge=Ut;if(Kt!==null&&(je=Ot.get(Kt),Ge=xt,Ge.setIndex(je)),rt.isMesh)st.wireframe===!0?(T.setLineWidth(st.wireframeLinewidth*pe()),Ge.setMode(W.LINES)):Ge.setMode(W.TRIANGLES);else if(rt.isLine){let Ve=st.linewidth;Ve===void 0&&(Ve=1),T.setLineWidth(Ve*pe()),rt.isLineSegments?Ge.setMode(W.LINES):rt.isLineLoop?Ge.setMode(W.LINE_LOOP):Ge.setMode(W.LINE_STRIP)}else rt.isPoints?Ge.setMode(W.POINTS):rt.isSprite&&Ge.setMode(W.TRIANGLES);if(rt.isBatchedMesh)if(be.get("WEBGL_multi_draw"))Ge.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{const Ve=rt._multiDrawStarts,Wt=rt._multiDrawCounts,Bn=rt._multiDrawCount,Ae=Kt?Ot.get(Kt).bytesPerElement:1,bn=ot.get(st).currentProgram.getUniforms();for(let ai=0;ai<Bn;ai++)bn.setValue(W,"_gl_DrawID",ai),Ge.render(Ve[ai]/Ae,Wt[ai])}else if(rt.isInstancedMesh)Ge.renderInstances(ie,sn,rt.count);else if(lt.isInstancedBufferGeometry){const Ve=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Wt=Math.min(lt.instanceCount,Ve);Ge.renderInstances(ie,sn,Wt)}else Ge.render(ie,sn)};function co(C,J,lt){C.transparent===!0&&C.side===Ii&&C.forceSinglePass===!1?(C.side=kn,C.needsUpdate=!0,Pa(C,J,lt),C.side=Da,C.needsUpdate=!0,Pa(C,J,lt),C.side=Ii):Pa(C,J,lt)}this.compile=function(C,J,lt=null){lt===null&&(lt=C),L=zt.get(lt),L.init(J),b.push(L),lt.traverseVisible(function(rt){rt.isLight&&rt.layers.test(J.layers)&&(L.pushLight(rt),rt.castShadow&&L.pushShadow(rt))}),C!==lt&&C.traverseVisible(function(rt){rt.isLight&&rt.layers.test(J.layers)&&(L.pushLight(rt),rt.castShadow&&L.pushShadow(rt))}),L.setupLights();const st=new Set;return C.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;const Gt=rt.material;if(Gt)if(Array.isArray(Gt))for(let qt=0;qt<Gt.length;qt++){const It=Gt[qt];co(It,lt,rt),st.add(It)}else co(Gt,lt,rt),st.add(Gt)}),L=b.pop(),st},this.compileAsync=function(C,J,lt=null){const st=this.compile(C,J,lt);return new Promise(rt=>{function Gt(){if(st.forEach(function(qt){ot.get(qt).currentProgram.isReady()&&st.delete(qt)}),st.size===0){rt(C);return}setTimeout(Gt,10)}be.get("KHR_parallel_shader_compile")!==null?Gt():setTimeout(Gt,10)})};let nr=null;function Vi(C){nr&&nr(C)}function gn(){Zn.stop()}function Un(){Zn.start()}const Zn=new Jx;Zn.setAnimationLoop(Vi),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(C){nr=C,Yt.setAnimationLoop(C),C===null?Zn.stop():Zn.start()},Yt.addEventListener("sessionstart",gn),Yt.addEventListener("sessionend",Un),this.render=function(C,J){if(J!==void 0&&J.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;Z!==null&&Z.renderStart(C,J);const lt=Yt.enabled===!0&&Yt.isPresenting===!0,st=P!==null&&(Q===null||lt)&&P.begin(G,Q);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Yt.enabled===!0&&Yt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Yt.cameraAutoUpdate===!0&&Yt.updateCamera(J),J=Yt.getCamera()),C.isScene===!0&&C.onBeforeRender(G,C,J,Q),L=zt.get(C,b.length),L.init(J),L.state.textureUnits=dt.getTextureUnits(),b.push(L),Ht.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),Et.setFromProjectionMatrix(Ht,Qi,J.reversedDepth),At=this.localClippingEnabled,Rt=ae.init(this.clippingPlanes,At),N=Ft.get(C,O.length),N.init(),O.push(N),Yt.enabled===!0&&Yt.isPresenting===!0){const qt=G.xr.getDepthSensingMesh();qt!==null&&_s(qt,J,-1/0,G.sortObjects)}_s(C,J,0,G.sortObjects),N.finish(),G.sortObjects===!0&&N.sort(wt,$t,J.reversedDepth),ue=Yt.enabled===!1||Yt.isPresenting===!1||Yt.hasDepthSensing()===!1,ue&&de.addToRenderList(N,C),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Rt===!0&&ae.beginShadows();const rt=L.state.shadowsArray;if(re.render(rt,C,J),Rt===!0&&ae.endShadows(),(st&&P.hasRenderPass())===!1){const qt=N.opaque,It=N.transmissive;if(L.setupLights(),J.isArrayCamera){const Kt=J.cameras;if(It.length>0)for(let Zt=0,oe=Kt.length;Zt<oe;Zt++){const _e=Kt[Zt];Al(qt,It,C,_e)}ue&&de.render(C);for(let Zt=0,oe=Kt.length;Zt<oe;Zt++){const _e=Kt[Zt];Tl(N,C,_e,_e.viewport)}}else It.length>0&&Al(qt,It,C,J),ue&&de.render(C),Tl(N,C,J)}Q!==null&&F===0&&(dt.updateMultisampleRenderTarget(Q),dt.updateRenderTargetMipmap(Q)),st&&P.end(G),C.isScene===!0&&C.onAfterRender(G,C,J),kt.resetDefaultState(),nt=-1,St=null,b.pop(),b.length>0?(L=b[b.length-1],dt.setTextureUnits(L.state.textureUnits),Rt===!0&&ae.setGlobalState(G.clippingPlanes,L.state.camera)):L=null,O.pop(),O.length>0?N=O[O.length-1]:N=null,Z!==null&&Z.renderEnd()};function _s(C,J,lt,st){if(C.visible===!1)return;if(C.layers.test(J.layers)){if(C.isGroup)lt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(J);else if(C.isLightProbeGrid)L.pushLightProbeGrid(C);else if(C.isLight)L.pushLight(C),C.castShadow&&L.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Et.intersectsSprite(C)){st&&se.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ht);const qt=gt.update(C),It=C.material;It.visible&&N.push(C,qt,It,lt,se.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Et.intersectsObject(C))){const qt=gt.update(C),It=C.material;if(st&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),se.copy(C.boundingSphere.center)):(qt.boundingSphere===null&&qt.computeBoundingSphere(),se.copy(qt.boundingSphere.center)),se.applyMatrix4(C.matrixWorld).applyMatrix4(Ht)),Array.isArray(It)){const Kt=qt.groups;for(let Zt=0,oe=Kt.length;Zt<oe;Zt++){const _e=Kt[Zt],ie=It[_e.materialIndex];ie&&ie.visible&&N.push(C,qt,ie,lt,se.z,_e)}}else It.visible&&N.push(C,qt,It,lt,se.z,null)}}const Gt=C.children;for(let qt=0,It=Gt.length;qt<It;qt++)_s(Gt[qt],J,lt,st)}function Tl(C,J,lt,st){const{opaque:rt,transmissive:Gt,transparent:qt}=C;L.setupLightsView(lt),Rt===!0&&ae.setGlobalState(G.clippingPlanes,lt),st&&T.viewport(z.copy(st)),rt.length>0&&xs(rt,J,lt),Gt.length>0&&xs(Gt,J,lt),qt.length>0&&xs(qt,J,lt),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function Al(C,J,lt,st){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[st.id]===void 0){const ie=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[st.id]=new Hi(1,1,{generateMipmaps:!0,type:ie?Ua:gi,minFilter:qs,samples:Math.max(4,I.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ne.workingColorSpace})}const Gt=L.state.transmissionRenderTarget[st.id],qt=st.viewport||z;Gt.setSize(qt.z*G.transmissionResolutionScale,qt.w*G.transmissionResolutionScale);const It=G.getRenderTarget(),Kt=G.getActiveCubeFace(),Zt=G.getActiveMipmapLevel();G.setRenderTarget(Gt),G.getClearColor(Ct),pt=G.getClearAlpha(),pt<1&&G.setClearColor(16777215,.5),G.clear(),ue&&de.render(lt);const oe=G.toneMapping;G.toneMapping=ji;const _e=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),L.setupLightsView(st),Rt===!0&&ae.setGlobalState(G.clippingPlanes,st),xs(C,lt,st),dt.updateMultisampleRenderTarget(Gt),dt.updateRenderTargetMipmap(Gt),be.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Pe=0,sn=J.length;Pe<sn;Pe++){const je=J[Pe],{object:Ge,geometry:Ve,material:Wt,group:Bn}=je;if(Wt.side===Ii&&Ge.layers.test(st.layers)){const Ae=Wt.side;Wt.side=kn,Wt.needsUpdate=!0,Oa(Ge,lt,st,Ve,Wt,Bn),Wt.side=Ae,Wt.needsUpdate=!0,ie=!0}}ie===!0&&(dt.updateMultisampleRenderTarget(Gt),dt.updateRenderTargetMipmap(Gt))}G.setRenderTarget(It,Kt,Zt),G.setClearColor(Ct,pt),_e!==void 0&&(st.viewport=_e),G.toneMapping=oe}function xs(C,J,lt){const st=J.isScene===!0?J.overrideMaterial:null;for(let rt=0,Gt=C.length;rt<Gt;rt++){const qt=C[rt],{object:It,geometry:Kt,group:Zt}=qt;let oe=qt.material;oe.allowOverride===!0&&st!==null&&(oe=st),It.layers.test(lt.layers)&&Oa(It,J,lt,Kt,oe,Zt)}}function Oa(C,J,lt,st,rt,Gt){C.onBeforeRender(G,J,lt,st,rt,Gt),C.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),rt.onBeforeRender(G,J,lt,st,C,Gt),rt.transparent===!0&&rt.side===Ii&&rt.forceSinglePass===!1?(rt.side=kn,rt.needsUpdate=!0,G.renderBufferDirect(lt,J,st,rt,C,Gt),rt.side=Da,rt.needsUpdate=!0,G.renderBufferDirect(lt,J,st,rt,C,Gt),rt.side=Ii):G.renderBufferDirect(lt,J,st,rt,C,Gt),C.onAfterRender(G,J,lt,st,rt,Gt)}function Pa(C,J,lt){J.isScene!==!0&&(J=ee);const st=ot.get(C),rt=L.state.lights,Gt=L.state.shadowsArray,qt=rt.state.version,It=Nt.getParameters(C,rt.state,Gt,J,lt,L.state.lightProbeGridArray),Kt=Nt.getProgramCacheKey(It);let Zt=st.programs;st.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?J.environment:null,st.fog=J.fog;const oe=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;st.envMap=Dt.get(C.envMap||st.environment,oe),st.envMapRotation=st.environment!==null&&C.envMap===null?J.environmentRotation:C.envMapRotation,Zt===void 0&&(C.addEventListener("dispose",ii),Zt=new Map,st.programs=Zt);let _e=Zt.get(Kt);if(_e!==void 0){if(st.currentProgram===_e&&st.lightsStateVersion===qt)return na(C,It),_e}else It.uniforms=Nt.getUniforms(C),Z!==null&&C.isNodeMaterial&&Z.build(C,lt,It),C.onBeforeCompile(It,G),_e=Nt.acquireProgram(It,Kt),Zt.set(Kt,_e),st.uniforms=It.uniforms;const ie=st.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ie.clippingPlanes=ae.uniform),na(C,It),st.needsLights=Rl(C),st.lightsStateVersion=qt,st.needsLights&&(ie.ambientLightColor.value=rt.state.ambient,ie.lightProbe.value=rt.state.probe,ie.directionalLights.value=rt.state.directional,ie.directionalLightShadows.value=rt.state.directionalShadow,ie.spotLights.value=rt.state.spot,ie.spotLightShadows.value=rt.state.spotShadow,ie.rectAreaLights.value=rt.state.rectArea,ie.ltc_1.value=rt.state.rectAreaLTC1,ie.ltc_2.value=rt.state.rectAreaLTC2,ie.pointLights.value=rt.state.point,ie.pointLightShadows.value=rt.state.pointShadow,ie.hemisphereLights.value=rt.state.hemi,ie.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,ie.spotLightMatrix.value=rt.state.spotLightMatrix,ie.spotLightMap.value=rt.state.spotLightMap,ie.pointShadowMatrix.value=rt.state.pointShadowMatrix),st.lightProbeGrid=L.state.lightProbeGridArray.length>0,st.currentProgram=_e,st.uniformsList=null,_e}function ea(C){if(C.uniformsList===null){const J=C.currentProgram.getUniforms();C.uniformsList=yu.seqWithValue(J.seq,C.uniforms)}return C.uniformsList}function na(C,J){const lt=ot.get(C);lt.outputColorSpace=J.outputColorSpace,lt.batching=J.batching,lt.batchingColor=J.batchingColor,lt.instancing=J.instancing,lt.instancingColor=J.instancingColor,lt.instancingMorph=J.instancingMorph,lt.skinning=J.skinning,lt.morphTargets=J.morphTargets,lt.morphNormals=J.morphNormals,lt.morphColors=J.morphColors,lt.morphTargetsCount=J.morphTargetsCount,lt.numClippingPlanes=J.numClippingPlanes,lt.numIntersection=J.numClipIntersection,lt.vertexAlphas=J.vertexAlphas,lt.vertexTangents=J.vertexTangents,lt.toneMapping=J.toneMapping}function ys(C,J){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;A.setFromMatrixPosition(J.matrixWorld);for(let lt=0,st=C.length;lt<st;lt++){const rt=C[lt];if(rt.texture!==null&&rt.boundingBox.containsPoint(A))return rt}return null}function za(C,J,lt,st,rt){J.isScene!==!0&&(J=ee),dt.resetTextureUnits();const Gt=J.fog,qt=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?J.environment:null,It=Q===null?G.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ne.workingColorSpace,Kt=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,Zt=Dt.get(st.envMap||qt,Kt),oe=st.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,_e=!!lt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),ie=!!lt.morphAttributes.position,Pe=!!lt.morphAttributes.normal,sn=!!lt.morphAttributes.color;let je=ji;st.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(je=G.toneMapping);const Ge=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Ve=Ge!==void 0?Ge.length:0,Wt=ot.get(st),Bn=L.state.lights;if(Rt===!0&&(At===!0||C!==St)){const Fe=C===St&&st.id===nt;ae.setState(st,C,Fe)}let Ae=!1;st.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Bn.state.version||Wt.outputColorSpace!==It||rt.isBatchedMesh&&Wt.batching===!1||!rt.isBatchedMesh&&Wt.batching===!0||rt.isBatchedMesh&&Wt.batchingColor===!0&&rt.colorTexture===null||rt.isBatchedMesh&&Wt.batchingColor===!1&&rt.colorTexture!==null||rt.isInstancedMesh&&Wt.instancing===!1||!rt.isInstancedMesh&&Wt.instancing===!0||rt.isSkinnedMesh&&Wt.skinning===!1||!rt.isSkinnedMesh&&Wt.skinning===!0||rt.isInstancedMesh&&Wt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&Wt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&Wt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&Wt.instancingMorph===!1&&rt.morphTexture!==null||Wt.envMap!==Zt||st.fog===!0&&Wt.fog!==Gt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==ae.numPlanes||Wt.numIntersection!==ae.numIntersection)||Wt.vertexAlphas!==oe||Wt.vertexTangents!==_e||Wt.morphTargets!==ie||Wt.morphNormals!==Pe||Wt.morphColors!==sn||Wt.toneMapping!==je||Wt.morphTargetsCount!==Ve||!!Wt.lightProbeGrid!=L.state.lightProbeGridArray.length>0)&&(Ae=!0):(Ae=!0,Wt.__version=st.version);let bn=Wt.currentProgram;Ae===!0&&(bn=Pa(st,J,rt),Z&&st.isNodeMaterial&&Z.onUpdateProgram(st,bn,Wt));let ai=!1,Ci=!1,si=!1;const ke=bn.getUniforms(),rn=Wt.uniforms;if(T.useProgram(bn.program)&&(ai=!0,Ci=!0,si=!0),st.id!==nt&&(nt=st.id,Ci=!0),Wt.needsLights){const Fe=ys(L.state.lightProbeGridArray,rt);Wt.lightProbeGrid!==Fe&&(Wt.lightProbeGrid=Fe,Ci=!0)}if(ai||St!==C){T.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ke.setValue(W,"projectionMatrix",C.projectionMatrix),ke.setValue(W,"viewMatrix",C.matrixWorldInverse);const ki=ke.map.cameraPosition;ki!==void 0&&ki.setValue(W,Bt.setFromMatrixPosition(C.matrixWorld)),I.logarithmicDepthBuffer&&ke.setValue(W,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&ke.setValue(W,"isOrthographic",C.isOrthographicCamera===!0),St!==C&&(St=C,Ci=!0,si=!0)}if(Wt.needsLights&&(Bn.state.directionalShadowMap.length>0&&ke.setValue(W,"directionalShadowMap",Bn.state.directionalShadowMap,dt),Bn.state.spotShadowMap.length>0&&ke.setValue(W,"spotShadowMap",Bn.state.spotShadowMap,dt),Bn.state.pointShadowMap.length>0&&ke.setValue(W,"pointShadowMap",Bn.state.pointShadowMap,dt)),rt.isSkinnedMesh){ke.setOptional(W,rt,"bindMatrix"),ke.setOptional(W,rt,"bindMatrixInverse");const Fe=rt.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),ke.setValue(W,"boneTexture",Fe.boneTexture,dt))}rt.isBatchedMesh&&(ke.setOptional(W,rt,"batchingTexture"),ke.setValue(W,"batchingTexture",rt._matricesTexture,dt),ke.setOptional(W,rt,"batchingIdTexture"),ke.setValue(W,"batchingIdTexture",rt._indirectTexture,dt),ke.setOptional(W,rt,"batchingColorTexture"),rt._colorsTexture!==null&&ke.setValue(W,"batchingColorTexture",rt._colorsTexture,dt));const Di=lt.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&Y.update(rt,lt,bn),(Ci||Wt.receiveShadow!==rt.receiveShadow)&&(Wt.receiveShadow=rt.receiveShadow,ke.setValue(W,"receiveShadow",rt.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&J.environment!==null&&(rn.envMapIntensity.value=J.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=p3()),Ci){if(ke.setValue(W,"toneMappingExposure",G.toneMappingExposure),Wt.needsLights&&vn(rn,si),Gt&&st.fog===!0&&Xt.refreshFogUniforms(rn,Gt),Xt.refreshMaterialUniforms(rn,st,vt,mt,L.state.transmissionRenderTarget[C.id]),Wt.needsLights&&Wt.lightProbeGrid){const Fe=Wt.lightProbeGrid;rn.probesSH.value=Fe.texture,rn.probesMin.value.copy(Fe.boundingBox.min),rn.probesMax.value.copy(Fe.boundingBox.max),rn.probesResolution.value.copy(Fe.resolution)}yu.upload(W,ea(Wt),rn,dt)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(yu.upload(W,ea(Wt),rn,dt),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&ke.setValue(W,"center",rt.center),ke.setValue(W,"modelViewMatrix",rt.modelViewMatrix),ke.setValue(W,"normalMatrix",rt.normalMatrix),ke.setValue(W,"modelMatrix",rt.matrixWorld),st.uniformsGroups!==void 0){const Fe=st.uniformsGroups;for(let ki=0,Ia=Fe.length;ki<Ia;ki++){const Ss=Fe[ki];Tt.update(Ss,bn),Tt.bind(Ss,bn)}}return bn}function vn(C,J){C.ambientLightColor.needsUpdate=J,C.lightProbe.needsUpdate=J,C.directionalLights.needsUpdate=J,C.directionalLightShadows.needsUpdate=J,C.pointLights.needsUpdate=J,C.pointLightShadows.needsUpdate=J,C.spotLights.needsUpdate=J,C.spotLightShadows.needsUpdate=J,C.rectAreaLights.needsUpdate=J,C.hemisphereLights.needsUpdate=J}function Rl(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(C,J,lt){const st=ot.get(C);st.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),ot.get(C.texture).__webglTexture=J,ot.get(C.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:lt,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,J){const lt=ot.get(C);lt.__webglFramebuffer=J,lt.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(C,J=0,lt=0){Q=C,B=J,F=lt;let st=null,rt=!1,Gt=!1;if(C){const It=ot.get(C);if(It.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(W.FRAMEBUFFER,It.__webglFramebuffer),z.copy(C.viewport),j.copy(C.scissor),yt=C.scissorTest,T.viewport(z),T.scissor(j),T.setScissorTest(yt),nt=-1;return}else if(It.__webglFramebuffer===void 0)dt.setupRenderTarget(C);else if(It.__hasExternalTextures)dt.rebindTextures(C,ot.get(C.texture).__webglTexture,ot.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const oe=C.depthTexture;if(It.__boundDepthTexture!==oe){if(oe!==null&&ot.has(oe)&&(C.width!==oe.image.width||C.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(C)}}const Kt=C.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Gt=!0);const Zt=ot.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Zt[J])?st=Zt[J][lt]:st=Zt[J],rt=!0):C.samples>0&&dt.useMultisampledRTT(C)===!1?st=ot.get(C).__webglMultisampledFramebuffer:Array.isArray(Zt)?st=Zt[lt]:st=Zt,z.copy(C.viewport),j.copy(C.scissor),yt=C.scissorTest}else z.copy(Qt).multiplyScalar(vt).floor(),j.copy(ye).multiplyScalar(vt).floor(),yt=ce;if(lt!==0&&(st=ut),T.bindFramebuffer(W.FRAMEBUFFER,st)&&T.drawBuffers(C,st),T.viewport(z),T.scissor(j),T.setScissorTest(yt),rt){const It=ot.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+J,It.__webglTexture,lt)}else if(Gt){const It=J;for(let Kt=0;Kt<C.textures.length;Kt++){const Zt=ot.get(C.textures[Kt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Kt,Zt.__webglTexture,lt,It)}}else if(C!==null&&lt!==0){const It=ot.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,It.__webglTexture,lt)}nt=-1},this.readRenderTargetPixels=function(C,J,lt,st,rt,Gt,qt,It=0){if(!(C&&C.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=ot.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&qt!==void 0&&(Kt=Kt[qt]),Kt){T.bindFramebuffer(W.FRAMEBUFFER,Kt);try{const Zt=C.textures[It],oe=Zt.format,_e=Zt.type;if(C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+It),!I.textureFormatReadable(oe)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!I.textureTypeReadable(_e)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=C.width-st&&lt>=0&&lt<=C.height-rt&&W.readPixels(J,lt,st,rt,Pt.convert(oe),Pt.convert(_e),Gt)}finally{const Zt=Q!==null?ot.get(Q).__webglFramebuffer:null;T.bindFramebuffer(W.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(C,J,lt,st,rt,Gt,qt,It=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=ot.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&qt!==void 0&&(Kt=Kt[qt]),Kt)if(J>=0&&J<=C.width-st&&lt>=0&&lt<=C.height-rt){T.bindFramebuffer(W.FRAMEBUFFER,Kt);const Zt=C.textures[It],oe=Zt.format,_e=Zt.type;if(C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+It),!I.textureFormatReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!I.textureTypeReadable(_e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ie=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,ie),W.bufferData(W.PIXEL_PACK_BUFFER,Gt.byteLength,W.STREAM_READ),W.readPixels(J,lt,st,rt,Pt.convert(oe),Pt.convert(_e),0);const Pe=Q!==null?ot.get(Q).__webglFramebuffer:null;T.bindFramebuffer(W.FRAMEBUFFER,Pe);const sn=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await QM(W,sn,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,ie),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Gt),W.deleteBuffer(ie),W.deleteSync(sn),Gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,J=null,lt=0){const st=Math.pow(2,-lt),rt=Math.floor(C.image.width*st),Gt=Math.floor(C.image.height*st),qt=J!==null?J.x:0,It=J!==null?J.y:0;dt.setTexture2D(C,0),W.copyTexSubImage2D(W.TEXTURE_2D,lt,0,0,qt,It,rt,Gt),T.unbindTexture()},this.copyTextureToTexture=function(C,J,lt=null,st=null,rt=0,Gt=0){let qt,It,Kt,Zt,oe,_e,ie,Pe,sn;const je=C.isCompressedTexture?C.mipmaps[Gt]:C.image;if(lt!==null)qt=lt.max.x-lt.min.x,It=lt.max.y-lt.min.y,Kt=lt.isBox3?lt.max.z-lt.min.z:1,Zt=lt.min.x,oe=lt.min.y,_e=lt.isBox3?lt.min.z:0;else{const rn=Math.pow(2,-rt);qt=Math.floor(je.width*rn),It=Math.floor(je.height*rn),C.isDataArrayTexture?Kt=je.depth:C.isData3DTexture?Kt=Math.floor(je.depth*rn):Kt=1,Zt=0,oe=0,_e=0}st!==null?(ie=st.x,Pe=st.y,sn=st.z):(ie=0,Pe=0,sn=0);const Ge=Pt.convert(J.format),Ve=Pt.convert(J.type);let Wt;J.isData3DTexture?(dt.setTexture3D(J,0),Wt=W.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(dt.setTexture2DArray(J,0),Wt=W.TEXTURE_2D_ARRAY):(dt.setTexture2D(J,0),Wt=W.TEXTURE_2D),T.activeTexture(W.TEXTURE0),T.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,J.flipY),T.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),T.pixelStorei(W.UNPACK_ALIGNMENT,J.unpackAlignment);const Bn=T.getParameter(W.UNPACK_ROW_LENGTH),Ae=T.getParameter(W.UNPACK_IMAGE_HEIGHT),bn=T.getParameter(W.UNPACK_SKIP_PIXELS),ai=T.getParameter(W.UNPACK_SKIP_ROWS),Ci=T.getParameter(W.UNPACK_SKIP_IMAGES);T.pixelStorei(W.UNPACK_ROW_LENGTH,je.width),T.pixelStorei(W.UNPACK_IMAGE_HEIGHT,je.height),T.pixelStorei(W.UNPACK_SKIP_PIXELS,Zt),T.pixelStorei(W.UNPACK_SKIP_ROWS,oe),T.pixelStorei(W.UNPACK_SKIP_IMAGES,_e);const si=C.isDataArrayTexture||C.isData3DTexture,ke=J.isDataArrayTexture||J.isData3DTexture;if(C.isDepthTexture){const rn=ot.get(C),Di=ot.get(J),Fe=ot.get(rn.__renderTarget),ki=ot.get(Di.__renderTarget);T.bindFramebuffer(W.READ_FRAMEBUFFER,Fe.__webglFramebuffer),T.bindFramebuffer(W.DRAW_FRAMEBUFFER,ki.__webglFramebuffer);for(let Ia=0;Ia<Kt;Ia++)si&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ot.get(C).__webglTexture,rt,_e+Ia),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ot.get(J).__webglTexture,Gt,sn+Ia)),W.blitFramebuffer(Zt,oe,qt,It,ie,Pe,qt,It,W.DEPTH_BUFFER_BIT,W.NEAREST);T.bindFramebuffer(W.READ_FRAMEBUFFER,null),T.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(rt!==0||C.isRenderTargetTexture||ot.has(C)){const rn=ot.get(C),Di=ot.get(J);T.bindFramebuffer(W.READ_FRAMEBUFFER,et),T.bindFramebuffer(W.DRAW_FRAMEBUFFER,k);for(let Fe=0;Fe<Kt;Fe++)si?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,rn.__webglTexture,rt,_e+Fe):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,rn.__webglTexture,rt),ke?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Di.__webglTexture,Gt,sn+Fe):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Di.__webglTexture,Gt),rt!==0?W.blitFramebuffer(Zt,oe,qt,It,ie,Pe,qt,It,W.COLOR_BUFFER_BIT,W.NEAREST):ke?W.copyTexSubImage3D(Wt,Gt,ie,Pe,sn+Fe,Zt,oe,qt,It):W.copyTexSubImage2D(Wt,Gt,ie,Pe,Zt,oe,qt,It);T.bindFramebuffer(W.READ_FRAMEBUFFER,null),T.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else ke?C.isDataTexture||C.isData3DTexture?W.texSubImage3D(Wt,Gt,ie,Pe,sn,qt,It,Kt,Ge,Ve,je.data):J.isCompressedArrayTexture?W.compressedTexSubImage3D(Wt,Gt,ie,Pe,sn,qt,It,Kt,Ge,je.data):W.texSubImage3D(Wt,Gt,ie,Pe,sn,qt,It,Kt,Ge,Ve,je):C.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Gt,ie,Pe,qt,It,Ge,Ve,je.data):C.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Gt,ie,Pe,je.width,je.height,Ge,je.data):W.texSubImage2D(W.TEXTURE_2D,Gt,ie,Pe,qt,It,Ge,Ve,je);T.pixelStorei(W.UNPACK_ROW_LENGTH,Bn),T.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ae),T.pixelStorei(W.UNPACK_SKIP_PIXELS,bn),T.pixelStorei(W.UNPACK_SKIP_ROWS,ai),T.pixelStorei(W.UNPACK_SKIP_IMAGES,Ci),Gt===0&&J.generateMipmaps&&W.generateMipmap(Wt),T.unbindTexture()},this.initRenderTarget=function(C){ot.get(C).__webglFramebuffer===void 0&&dt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?dt.setTextureCube(C,0):C.isData3DTexture?dt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?dt.setTexture2DArray(C,0):dt.setTexture2D(C,0),T.unbindTexture()},this.resetState=function(){B=0,F=0,Q=null,T.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(t),n.unpackColorSpace=Ne._getUnpackColorSpace()}}class g3 extends bl{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const t=new so;t.deleteAttribute("uv");const n=new Cu({side:kn}),a=new Cu,o=new El(16777215,900,28,2);o.position.set(.418,16.199,.3),this.add(o);const c=new Ue(t,n);c.position.set(-.757,13.219,.717),c.scale.set(31.713,28.305,28.591),this.add(c);const u=new Lx(t,a,6),d=new pn;d.position.set(-10.906,2.009,1.846),d.rotation.set(0,-.195,0),d.scale.set(2.328,7.905,4.651),d.updateMatrix(),u.setMatrixAt(0,d.matrix),d.position.set(-5.607,-.754,-.758),d.rotation.set(0,.994,0),d.scale.set(1.97,1.534,3.955),d.updateMatrix(),u.setMatrixAt(1,d.matrix),d.position.set(6.167,.857,7.803),d.rotation.set(0,.561,0),d.scale.set(3.927,6.285,3.687),d.updateMatrix(),u.setMatrixAt(2,d.matrix),d.position.set(-2.017,.018,6.124),d.rotation.set(0,.333,0),d.scale.set(2.002,4.566,2.064),d.updateMatrix(),u.setMatrixAt(3,d.matrix),d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),d.updateMatrix(),u.setMatrixAt(4,d.matrix),d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),d.updateMatrix(),u.setMatrixAt(5,d.matrix),this.add(u);const m=new Ue(t,Kr(50));m.position.set(-16.116,14.37,8.208),m.scale.set(.1,2.428,2.739),this.add(m);const p=new Ue(t,Kr(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const v=new Ue(t,Kr(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);const _=new Ue(t,Kr(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const g=new Ue(t,Kr(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);const x=new Ue(t,Kr(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){const t=new Set;this.traverse(n=>{n.isMesh&&(t.add(n.geometry),t.add(n.material))});for(const n of t)n.dispose()}}function Kr(r){return new dE({color:0,emissive:16777215,emissiveIntensity:r})}const v3=[[{type:"M",points:[-.023977234,.491497516]},{type:"L",points:[-.102573551,.446122875]},{type:"C",points:[-.117305577,.437612738,-.126382036,.421901128,-.126382036,.404888507]},{type:"L",points:[-.126382036,.320583052]},{type:"C",points:[-.126382036,.303578084,-.117305577,.287858821,-.102573551,.279356337]},{type:"L",points:[.067277147,.181290786]},{type:"C",points:[.082009173,.172788302,.091085632,.157069038,.091085632,.140056418]},{type:"L",points:[.091085632,.053439756]},{type:"C",points:[.091085632,.036434788,.100154438,.020715525,.114886464,.012213041]},{type:"L",points:[.170845205,-.020097928]},{type:"C",points:[.185577231,-.028600412,.203722496,-.028600412,.218454522,-.020097928]},{type:"L",points:[.413636652,.092592508]},{type:"C",points:[.428368679,.101094991,.437437485,.116814255,.437437485,.133826875]},{type:"L",points:[.437437485,.225096562]},{type:"C",points:[.437437485,.242109182,.428368679,.257828446,.413636652,.26633093]},{type:"L",points:[.023632084,.491497516]},{type:"C",points:[.008900057,.5,-.009245207,.5,-.023977234,.491497516]},{type:"Z",points:[]}],[{type:"M",points:[.438464517,-.225096562]},{type:"L",points:[.438464517,-.134339626]},{type:"C",points:[.438464517,-.117334659,.429388058,-.101615395,.414656032,-.093112912]},{type:"L",points:[.341654058,-.050960184]},{type:"C",points:[.326922032,-.042450047,.308769114,-.042450047,.294037088,-.050960184]},{type:"L",points:[.124194043,-.149018082]},{type:"C",points:[.109462017,-.157528219,.091309099,-.157528219,.076577073,-.149025735]},{type:"L",points:[.001570013,-.105717404]},{type:"C",points:[-.013162013,-.097207267,-.031307278,-.097207267,-.046039304,-.105717404]},{type:"L",points:[-.101998045,-.13802072]},{type:"C",points:[-.116730072,-.146523204,-.125806531,-.162242467,-.125806531,-.179255088]},{type:"L",points:[-.125806531,-.404628305]},{type:"C",points:[-.125806531,-.421633273,-.116730072,-.437352536,-.101998045,-.44585502]},{type:"L",points:[-.022950201,-.491497516]},{type:"C",points:[-.008218175,-.5,.00992709,-.5,.024659116,-.491497516]},{type:"L",points:[.414656032,-.26633093]},{type:"C",points:[.429388058,-.257820793,.438464517,-.242109182,.438464517,-.225096562]},{type:"Z",points:[]}],[{type:"M",points:[-.414656032,-.267064087]},{type:"L",points:[-.336059715,-.312438728]},{type:"C",points:[-.321327688,-.320948865,-.303182424,-.320948865,-.288450397,-.312438728]},{type:"L",points:[-.215440771,-.270293653]},{type:"C",points:[-.200708744,-.261783517,-.191632286,-.246064253,-.191632286,-.229059286]},{type:"L",points:[-.191639939,-.032935836]},{type:"C",points:[-.191639939,-.015923216,-.18256348,-203952e-9,-.167831453,.008298531]},{type:"L",points:[-.09281674,.051606862]},{type:"C",points:[-.078092367,.060109346,-.069015908,.07582861,-.069015908,.09284123]},{type:"L",points:[-.069015908,.157455515]},{type:"C",points:[-.069015908,.174460483,-.078092367,.190179746,-.09281674,.19868223]},{type:"L",points:[-.28799887,.311372665]},{type:"C",points:[-.302730897,.319875149,-.320876161,.319875149,-.335608188,.311372665]},{type:"L",points:[-.414656032,.265737822]},{type:"C",points:[-.429388058,.257227685,-.438464517,.241508422,-.438464517,.224503454]},{type:"L",points:[-.438464517,-.225829719]},{type:"C",points:[-.438464517,-.24284234,-.429388058,-.258561603,-.414656032,-.267064087]},{type:"Z",points:[]}]],Fu={paths:v3},Ee={black:131586,mint:5433487,acid:13892192,lavender:14006520,mineral:15000804},zd=Object.freeze({start:.1,end:.42,nominalDurationMs:1400}),ks=(r,t,n)=>Math.min(n,Math.max(t,r)),Vn=r=>ks(r,0,1),Ri=(r,t,n)=>r+(t-r)*n,tn=(r,t,n)=>{const a=Vn((n-r)/(t-r));return a*a*(3-2*a)},_3=r=>{const t=Vn(r);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},Lp=r=>r>=1?1:1-2**(-10*r);function Hu(r){let t=r%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647,(t-1)/2147483646)}function x3(r){let t=0;for(let n=0;n<r.length;n+=1){const a=(n+1)%r.length;t+=r[n][0]*r[a][1]-r[a][0]*r[n][1]}return Math.abs(t*.5)}function y3(r,t,n){let a=!1;for(let o=0,c=n.length-1;o<n.length;c=o,o+=1){const u=n[o][0],d=n[o][1],m=n[c][0],p=n[c][1];d>t!=p>t&&r<(m-u)*(t-d)/(p-d+1e-8)+u&&(a=!a)}return a}function Gu(r){const t=new tm;return r.forEach(n=>{const a=n.points;n.type==="M"&&t.moveTo(a[0],a[1]),n.type==="L"&&t.lineTo(a[0],a[1]),n.type==="C"&&t.bezierCurveTo(a[0],a[1],a[2],a[3],a[4],a[5]),n.type==="Z"&&t.closePath()}),t}const S3=Fu.paths.map(r=>Gu(r).getPoints(72).map(t=>[t.x,t.y]));function Du({depth:r=.44,centered:t=!1,bevel:n=.018}={}){return Fu.paths.map(a=>{const o=new em(Gu(a),{depth:r,steps:1,bevelEnabled:n>0,bevelSegments:4,bevelSize:n,bevelThickness:n,curveSegments:12});if(o.translate(0,0,-r*.5),t){o.computeBoundingBox();const c=new X;o.boundingBox.getCenter(c),o.translate(-c.x,-c.y,-c.z)}return o.computeVertexNormals(),o})}function gs(r,t={}){const n=new hE({color:r,roughness:t.roughness??.76,metalness:t.metalness??.02,clearcoat:t.clearcoat??.08,clearcoatRoughness:t.clearcoatRoughness??.68,emissive:t.emissive??0,emissiveIntensity:t.emissiveIntensity??0,side:t.side??Da});return n.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
       float qwenGrain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
       roughnessFactor = clamp(roughnessFactor + (qwenGrain - 0.5) * 0.12, 0.05, 1.0);`)},n.customProgramCacheKey=()=>"qwen-mineral-v2",n}function M3(r,t,n){const a=new In({uniforms:{uTop:{value:new jt(r)},uHorizon:{value:new jt(t)},uBottom:{value:new jt(n)}},vertexShader:`
      varying vec3 vWorldPosition;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vWorldPosition = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,fragmentShader:`
      varying vec3 vWorldPosition;
      uniform vec3 uTop;
      uniform vec3 uHorizon;
      uniform vec3 uBottom;
      void main() {
        float h = normalize(vWorldPosition).y;
        vec3 low = mix(uBottom, uHorizon, smoothstep(-0.34, 0.08, h));
        vec3 color = mix(low, uTop, smoothstep(0.08, 0.72, h));
        gl_FragColor = vec4(color, 1.0);
      }
    `,side:kn,depthWrite:!1});return new Ue(new nm(72,32,20),a)}function E3(r,t){const n=t?76:132,a=64,o=[],c=[],u=[],d=new jt;for(let _=0;_<=n;_+=1)for(let g=0;g<=n;g+=1){const x=(g/n-.5)*a,E=(_/n-.46)*a,R=Math.hypot(x*.78,E*.52),S=tn(2.4,10.5,R),y=Math.sin(x*.28+Math.cos(E*.14)*1.7)*.65,w=Math.cos(E*.34-x*.11)*.38,D=Math.pow(Math.abs(Math.sin(x*.16+E*.21)),5)*1.55,A=Math.pow(Vn((R-10)/22),1.8)*6.6,N=-2.3+S*(y+w+D+A);o.push(x,N,E);const L=Vn((N+2.5)/8.2);d.set(12568001).lerp(new jt(16053747),.24+L*.68);const O=Math.pow(Math.max(0,Math.sin(x*.23-E*.16)),18)*S;d.lerp(new jt(Ee.mint),O*.11),c.push(d.r,d.g,d.b)}for(let _=0;_<n;_+=1)for(let g=0;g<n;g+=1){const x=_*(n+1)+g,E=x+1,R=x+n+1,S=R+1;u.push(x,R,E,E,R,S)}const m=new mn;m.setAttribute("position",new Qe(o,3)),m.setAttribute("color",new Qe(c,3)),m.setIndex(u),m.computeVertexNormals();const p=new Cu({vertexColors:!0,roughness:.97,metalness:.01}),v=new Ue(m,p);return v.receiveShadow=!0,v}function b3(r,t){const n=t?22:46,a=new Nu(1,1),o=gs(11449520,{roughness:.94}),c=new Lx(a,o,n),u=new pn;for(let d=0;d<n;d+=1){const m=r()>.5?1:-1,p=7+r()*22;u.position.set(m*(p+r()*7),-1.3+r()*2.1,-5-r()*27),u.rotation.set(r()*1.7,r()*Math.PI,r()*.7),u.scale.set(1.2+r()*4.8,.6+r()*3.6,1.1+r()*4.1),u.updateMatrix(),c.setMatrixAt(d,u.matrix)}return c.castShadow=!0,c.receiveShadow=!0,c}function am(r,t,n,a=Ee.mineral){const o=new Float32Array(t*3),c=new Float32Array(t);for(let p=0;p<t;p+=1){const v=p*3;o[v]=(r()-.5)*n.x,o[v+1]=(r()-.5)*n.y,o[v+2]=(r()-.5)*n.z,c[p]=r()}const u=new mn;u.setAttribute("position",new En(o,3)),u.setAttribute("aSeed",new En(c,1));const d=new In({uniforms:{uTime:{value:0},uColor:{value:new jt(a)},uPixelRatio:{value:1}},vertexShader:`
      attribute float aSeed;
      uniform float uTime;
      uniform float uPixelRatio;
      varying float vAlpha;
      void main() {
        vec3 p = position;
        p.x += sin(uTime * (0.08 + aSeed * 0.16) + aSeed * 30.0) * 0.22;
        p.y += cos(uTime * 0.12 + aSeed * 19.0) * 0.12;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = (0.8 + aSeed * 1.8) * uPixelRatio * (8.0 / max(3.0, -mv.z));
        vAlpha = 0.16 + aSeed * 0.5;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      varying float vAlpha;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float alpha = smoothstep(0.5, 0.08, d) * vAlpha;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,transparent:!0,depthWrite:!1,blending:Gi}),m=new Ox(u,d);return m.frustumCulled=!1,m}function ay(){const r=new er(8.6,9.6),t=new In({uniforms:{uTime:{value:0},uOpacity:{value:1},uMint:{value:new jt(Ee.mint)},uAcid:{value:new jt(Ee.acid)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec2 vUv;
      uniform float uTime;
      uniform float uOpacity;
      uniform vec3 uMint;
      uniform vec3 uAcid;
      void main() {
        vec2 p = (vUv - 0.5) * vec2(0.82, 1.0);
        float d = length(p);
        float pulse = 0.88 + sin(uTime * 1.35) * 0.12;
        float halo = pow(smoothstep(0.53, 0.0, d), 2.25);
        float core = pow(smoothstep(0.18 * pulse, 0.0, d), 1.25);
        vec3 color = mix(uMint, uAcid, core);
        gl_FragColor = vec4(color, (halo * 0.22 + core * 0.78) * uOpacity);
      }
    `,transparent:!0,depthWrite:!1,blending:Gi}),n=new Ue(r,t);return n.position.z=-2.25,n}function dl(r,t,n,a,o,c){if(a<=0){o.push([r,t,n]);return}const u=r.clone().lerp(t,.38+c()*.24),d=t.clone().lerp(n,.38+c()*.24),m=n.clone().lerp(r,.38+c()*.24);dl(r,u,m,a-1,o,c),dl(u,t,d,a-1,o,c),dl(m,d,n,a-1,o,c),dl(u,d,m,a-1,o,c)}function T3(r){const t=Hu(20260715),n=[];Fu.paths.forEach(E=>{const R=new Ou(Gu(E),r?8:14),S=R.index?R.toNonIndexed():R,y=S.getAttribute("position");for(let w=0;w<y.count;w+=3){const D=new X().fromBufferAttribute(y,w),A=new X().fromBufferAttribute(y,w+1),N=new X().fromBufferAttribute(y,w+2);dl(D,A,N,r?1:2,n,t)}S!==R&&S.dispose(),R.dispose()});const a=new Float32Array(n.length*9),o=new Float32Array(n.length*9),c=new Float32Array(n.length*9),u=new Float32Array(n.length*3);n.forEach((E,R)=>{const S=E[0].clone().add(E[1]).add(E[2]).multiplyScalar(.3333333333333333),y=new Lt(S.x,S.y).normalize(),w=t()*Math.PI*2,D=.42+t()*.66,A=new X(y.x*(.28+t()*.3)+Math.cos(w)*D,y.y*(.24+t()*.28)+Math.sin(w)*D*.78-(.25+t()*.36),(t()-.5)*1.85),N=t();E.forEach((L,O)=>{const b=(R*3+O)*3;a[b]=L.x-S.x,a[b+1]=L.y-S.y,a[b+2]=(t()-.5)*.008,o[b]=S.x,o[b+1]=S.y,o[b+2]=0,c[b]=A.x,c[b+1]=A.y,c[b+2]=A.z,u[R*3+O]=N})});const d=new mn;d.setAttribute("position",new En(a,3)),d.setAttribute("aCenter",new En(o,3)),d.setAttribute("aVelocity",new En(c,3)),d.setAttribute("aSeed",new En(u,1)),d.computeBoundingSphere();const m=E=>new In({uniforms:{uFracture:{value:0},uTime:{value:0},uTrail:{value:E},uMint:{value:new jt(Ee.mint)},uAcid:{value:new jt(Ee.acid)},uMineral:{value:new jt(Ee.mineral)}},vertexShader:`
        attribute vec3 aCenter;
        attribute vec3 aVelocity;
        attribute float aSeed;
        uniform float uFracture;
        uniform float uTime;
        uniform float uTrail;
        varying float vSeed;
        varying float vFade;

        mat3 rotateX(float angle) {
          float c = cos(angle); float s = sin(angle);
          return mat3(1.0, 0.0, 0.0, 0.0, c, -s, 0.0, s, c);
        }
        mat3 rotateY(float angle) {
          float c = cos(angle); float s = sin(angle);
          return mat3(c, 0.0, s, 0.0, 1.0, 0.0, -s, 0.0, c);
        }
        mat3 rotateZ(float angle) {
          float c = cos(angle); float s = sin(angle);
          return mat3(c, -s, 0.0, s, c, 0.0, 0.0, 0.0, 1.0);
        }

        void main() {
          float f = clamp(uFracture, 0.0, 1.0);
          float launch = smoothstep(0.08, 0.62, f);
          float burst = 1.0 - pow(1.0 - launch, 2.8);
          float travel = max(0.0, burst - uTrail * (0.045 + aSeed * 0.035));
          float crack = smoothstep(0.0, 0.24, f);
          vec3 local = position * (1.0 - crack * (0.08 + aSeed * 0.1));
          float spin = travel * (2.4 + aSeed * 8.0);
          local = rotateZ(spin * (aSeed > 0.5 ? 1.0 : -1.0)) * local;
          local = rotateX(spin * (0.22 + aSeed * 0.5)) * local;
          local = rotateY(spin * (0.18 + fract(aSeed * 7.0) * 0.55)) * local;
          vec3 drift = aVelocity * travel;
          drift.y -= f * f * (0.28 + aSeed * 0.32);
          drift.x += sin(uTime * 3.0 + aSeed * 31.0) * f * 0.025;
          vec3 transformed = aCenter + local + drift;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.0);
          vSeed = aSeed;
          vFade = (1.0 - smoothstep(0.48, 1.0, f)) * (uTrail > 0.5 ? 0.22 : 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uMint;
        uniform vec3 uAcid;
        uniform vec3 uMineral;
        uniform float uTrail;
        varying float vSeed;
        varying float vFade;
        void main() {
          vec3 color = uMint;
          color = mix(color, uAcid, step(0.78, fract(vSeed * 9.71)) * 0.74);
          color = mix(color, uMineral, step(0.93, fract(vSeed * 13.17)) * 0.58);
          if (vFade <= 0.001) discard;
          gl_FragColor = vec4(color * (1.0 + uTrail * 0.22), vFade);
          #include <colorspace_fragment>
        }
      `,transparent:!0,depthWrite:!1,side:Ii,blending:E?Gi:Zs,toneMapped:!1}),p=new wi,v=m(1),_=m(0),g=new Ue(d,v),x=new Ue(d,_);return g.renderOrder=10,x.renderOrder=11,p.add(g,x),p.visible=!1,p.userData={mainMaterial:_,trailMaterial:v,shardCount:n.length},p}function A3(r,t){const n=Hu(2718),a=new bl;a.fog=null,a.environment=r,a.add(M3(16316919,15001829,11449776));const o=new qn(t?49:42,1,.1,120),c=new X(0,.5,0),u=new qx(16777215,7634039,1.18);a.add(u);const d=new Kx(16777215,3.15);d.position.set(-7,12,9),d.castShadow=!t,d.shadow.mapSize.set(2048,2048),d.shadow.camera.left=-13,d.shadow.camera.right=13,d.shadow.camera.top=13,d.shadow.camera.bottom=-13,a.add(d);const m=new El(Ee.mint,24,20,1.7);m.position.set(0,.5,-1.1),a.add(m);const p=new El(Ee.acid,11,12,1.8);p.position.set(0,1,1.4),a.add(p);const v=E3(n,t);a.add(v),a.add(b3(n,t));const _=new wi;_.position.y=1.05,a.add(_);const g=Du({depth:.48,bevel:0}),x=gs(Ee.mint,{roughness:.68,clearcoat:.12,emissive:535577,emissiveIntensity:.18}),E=new Ta({color:Ee.mint,toneMapped:!1,fog:!1,side:Ii,depthTest:!1,depthWrite:!1}),R=E.clone(),S=new jt(Ee.mint),y=new jt(Ee.acid),w=gs(5923421,{roughness:.91}),D=gs(14015190,{roughness:.84}),A=gs(Ee.acid,{roughness:.53,emissive:Ee.acid,emissiveIntensity:.82});A.transparent=!0,A.opacity=0;const N=[],L=[];for(let et=6;et>=0;et-=1)g.forEach((k,B)=>{const F=et===0?x:et<3?D:w,Q=new Ue(k,et===0?[E,E]:F),nt=7.1;Q.scale.set(nt,nt,1.18+et*.06),Q.position.z=-et*.36,Q.castShadow=!0,Q.receiveShadow=!0,Q.userData={pieceIndex:B,layer:et,baseZ:Q.position.z},_.add(Q),N.push(Q),L.push(Q)});g.forEach((et,k)=>{const B=new Ue(et,A);B.scale.set(6.82,6.82,.38),B.position.z=-.48,B.userData={pieceIndex:k},_.add(B),L.push(B)}),Fu.paths.forEach(et=>{const k=new Ue(new Ou(Gu(et),16),R);k.scale.setScalar(7.1),k.position.z=.36,k.renderOrder=100,_.add(k),L.push(k)});const O=new Nx({color:Ee.acid,transparent:!0,opacity:0,blending:Gi});g.forEach(et=>{const k=new E1(new A1(et,31),O);k.scale.set(7.11,7.11,1.22),k.position.z=.02,_.add(k),L.push(k)});const b=T3(t);b.scale.setScalar(7.1),b.position.z=.42,_.add(b);const P=ay();P.position.y=1.1,a.add(P);const G=am(n,t?700:1500,new X(38,16,34));G.position.z=-4,a.add(G);const H=new Ue(new er(30,8),new In({uniforms:{uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
        varying vec2 vUv; uniform float uTime;
        float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
        void main(){
          vec2 p=vUv*vec2(4.0,1.2); p.x+=uTime*0.015;
          float n=hash(floor(p*12.0))*0.22+hash(floor(p*29.0))*0.08;
          float edge=smoothstep(0.0,0.46,vUv.y)*smoothstep(1.0,0.56,vUv.y);
          gl_FragColor=vec4(vec3(0.73,0.81,0.77), edge*(0.05+n*0.09));
        }
      `,transparent:!0,depthWrite:!1,blending:Gi}));H.position.set(0,-1.6,7),a.add(H);function Z(et,k){o.aspect=et/k,o.fov=t||et/k<.8?52:42,o.updateProjectionMatrix()}function ut(et,k,B,F,Q){const nt=Vn(k),St=Lp(Vn(F)),z=o.aspect<.8,j=z?15.6:14;o.position.set(Ri(0,z?1.2:2.8,tn(.5,1,nt))+B.x*.18*tn(.2,1,nt),Ri(1.05,.55,nt)+B.y*.12*tn(.2,1,nt),Ri(j+(1-St)*6.8,z?18.5:18.8,tn(.62,1,nt))),c.set(0,Ri(1.05,.6,nt),Ri(0,-1.4,nt)),o.lookAt(c),_.rotation.y=tn(.18,.55,nt)*(Math.sin(et*.16)*.026+B.x*.024),_.rotation.x=tn(.18,.55,nt)*B.y*.014,_.scale.setScalar(.88+St*.12);const yt=Vn((nt-zd.start)/(zd.end-zd.start)),Ct=_3(yt);R.color.copy(S).lerp(y,Ct);const pt=Vn((nt-.58)/.36),K=pt>.001;L.forEach(vt=>{vt.visible=!K}),b.visible=K&&pt<.999,b.position.y=-Lp(pt)*.54,b.userData.mainMaterial.uniforms.uFracture.value=pt,b.userData.mainMaterial.uniforms.uTime.value=et,b.userData.trailMaterial.uniforms.uFracture.value=pt,b.userData.trailMaterial.uniforms.uTime.value=et,N.forEach(vt=>{const{pieceIndex:wt,layer:$t,baseZ:Qt}=vt.userData,ye=tn(.18,.48,nt)*(1-tn(.58,.82,nt)),ce=wt===0?1:wt===1?-1:.35;vt.position.z=Qt-ye*(.35+$t*.13),vt.position.x=$t===0?ce*ye*.34:0,vt.position.y=$t===0?(wt-1)*ye*.18:0}),m.intensity=25+Math.sin(et*1.1)*5+nt*11,p.intensity=15+Math.sin(et*1.7)*5+tn(.5,1,nt)*22,P.material.uniforms.uTime.value=et;const mt=1-tn(.58,.9,nt);P.material.uniforms.uOpacity.value=tn(.12,.58,nt)*mt,A.opacity=tn(.12,.44,nt)*.92*mt,O.opacity=tn(.18,.5,nt)*.38*mt,G.material.uniforms.uTime.value=et,G.material.uniforms.uPixelRatio.value=Q,H.material.uniforms.uTime.value=et}return{scene:a,camera:o,update:ut,resize:Z}}function R3(r,t){const n=Hu(84721),a=new bl;a.background=new jt(15198951),a.fog=new Yp(15198951,t?.031:.024),a.environment=r;const o=new qn(t?55:46,1,.1,120);a.add(new qx(16777215,7042158,1.35));const c=new Kx(16777215,3.1);c.position.set(-6,10,10),a.add(c);const u=new El(Ee.mint,52,24,1.65);u.position.set(-4,2,8),a.add(u);const d=new El(Ee.lavender,38,22,1.7);d.position.set(5,-4,4),a.add(d);const m=Du({depth:.34,bevel:.012}),p=[[Ee.mint,14350822,Ee.acid],[Ee.acid,16056279,Ee.mint],[Ee.lavender,15985405,Ee.mint],[1448215,13620689,Ee.mint],[15922161,12568257,Ee.acid]],v=[],_=11.2;p.forEach((A,N)=>{const L=new wi;L.position.y=-N*_,L.userData.index=N;const O=gs(A[1],{roughness:N===3?.5:.88,metalness:N===3?.16:.01,clearcoat:N===2?.28:.07}),b=new Ue(new Nu(1,3),O);b.scale.set(t?3.7:5.1,t?4.45:4.7,1.22+N*.08),b.position.z=-1.05,b.rotation.set(.08*(N-2),.14*(N%2?-1:1),.05*(N-2)),L.add(b);const P=gs(A[0],{roughness:N===3?.36:.64,metalness:N===3?.24:.015,clearcoat:.18,emissive:N===3?402196:732956,emissiveIntensity:N===3?.46:.18}),G=gs(A[2],{roughness:.58,emissive:A[2],emissiveIntensity:.2}),H=new wi;m.forEach((B,F)=>{for(let nt=3;nt>=1;nt-=1){const St=new Ue(B,nt===1?G:O);St.scale.setScalar(t?6.15:6.8),St.scale.z=1+nt*.16,St.position.z=-nt*.32,H.add(St)}const Q=new Ue(B,P);Q.scale.setScalar(t?6.15:6.8),Q.userData.pieceIndex=F,H.add(Q)}),H.position.z=.68,L.add(H);const Z=new Ta({color:A[2],transparent:!0,opacity:.24,blending:Gi,depthWrite:!1}),ut=new Ue(new Pu(t?3.9:5.3,.018,4,160),Z);ut.position.z=-.15,ut.scale.y=.93,L.add(ut);const et=m[N%m.length],k=[];for(let B=0;B<8;B+=1){const F=new Ue(et,G),Q=B/8*Math.PI*2+N*.33;F.position.set(Math.cos(Q)*6.4,Math.sin(Q)*4.8,-1.8+B%3*.42),F.scale.setScalar(.42+n()*.34),F.rotation.z=Q+Math.PI*.5,F.userData.base=F.position.clone(),F.userData.angle=Q,L.add(F),k.push(F)}v.push({group:L,logo:H,shell:b,halo:ut,satellites:k}),a.add(L)});const g=am(n,t?800:1900,new X(34,68,28),16777215);g.position.y=-_*2,a.add(g);let x=0,E=0,R=0;function S(A){R=Math.round(Vn(A)*(v.length-1)),E=E>.5?0:1}function y(){E=0}function w(A,N){o.aspect=A/N,o.fov=A/N<.8?55:46,o.updateProjectionMatrix()}function D(A,N,L,O,b,P=1/60){const H=Vn(N)*(v.length-1),Z=-H*_;x+=(E-x)*(1-Math.exp(-P*5.2));const ut=o.aspect<.8;o.position.set(Math.sin(H*Math.PI)*(ut?.25:1.15)+L.x*.18,Z+L.y*.14,Ri(ut?14.8:13.6,ut?10.9:9.6,x)),o.lookAt(0,Z,0),v.forEach((et,k)=>{const B=Math.abs(H-k),F=Math.exp(-B*B*3.4),Q=k===R?x:0,nt=Math.sin(H*Math.PI);et.group.rotation.y=nt*.13*(k%2?-1:1)+L.x*F*.016,et.group.rotation.x=L.y*F*.01,et.group.rotation.z=Math.sin(A*.16+k)*.007;const St=.94+F*.06+Q*.2;et.group.scale.setScalar(St),et.shell.rotation.y+=6e-4*(k%2?-1:1),et.halo.rotation.z=A*(k%2?-.045:.045),et.halo.material.opacity=.07+F*.22+Q*.18,et.satellites.forEach((z,j)=>{const yt=1+Q*(.55+j%3*.14);z.position.copy(z.userData.base).multiplyScalar(yt),z.rotation.z=z.userData.angle+A*(.018+j*.002)})}),u.position.y=Z+2.5,d.position.y=Z-3.2,g.material.uniforms.uTime.value=A,g.material.uniforms.uPixelRatio.value=b}return{scene:a,camera:o,update:D,resize:w,toggleDetail:S,closeDetail:y}}function w3(r){const t=S3,n=t.map(x3),a=n.reduce((v,_)=>v+_,0);let o=r()*a,c=t[0];for(let v=0;v<t.length;v+=1)if(o-=n[v],o<=0){c=t[v];break}const u=Math.min(...c.map(v=>v[0])),d=Math.max(...c.map(v=>v[0])),m=Math.min(...c.map(v=>v[1])),p=Math.max(...c.map(v=>v[1]));for(let v=0;v<120;v+=1){const _=Ri(u,d,r()),g=Ri(m,p,r());if(y3(_,g,c))return[_,g]}return c[Math.floor(r()*c.length)]}function C3(r,t){const n=t?18e3:52e3,a=new Float32Array(n*3),o=new Float32Array(n*3),c=new Float32Array(n);for(let p=0;p<n;p+=1){const v=p*3,_=r(),g=r()*Math.PI*18+_*4,x=1.3+r()**.62*9.5;a[v]=Math.cos(g)*x,a[v+1]=Math.sin(g)*x*.62,a[v+2]=(r()-.5)*28;const[E,R]=w3(r);o[v]=E*11.2,o[v+1]=R*11.2,o[v+2]=(r()-.5)*.74,c[p]=_}const u=new mn;u.setAttribute("position",new En(a,3)),u.setAttribute("aTarget",new En(o,3)),u.setAttribute("aSeed",new En(c,1));const d=new In({uniforms:{uTime:{value:0},uMorph:{value:0},uPulse:{value:0},uFlow:{value:0},uVisibility:{value:1},uPixelRatio:{value:1},uMint:{value:new jt(Ee.mint)},uAcid:{value:new jt(Ee.acid)},uLavender:{value:new jt(Ee.lavender)},uMineral:{value:new jt(Ee.mineral)}},vertexShader:`
      attribute vec3 aTarget;
      attribute float aSeed;
      uniform float uTime;
      uniform float uMorph;
      uniform float uPulse;
      uniform float uFlow;
      uniform float uPixelRatio;
      varying float vSeed;
      varying float vEnergy;
      varying float vShimmer;

      void main() {
        float delay = aSeed * 0.22;
        float morph = smoothstep(delay, min(1.0, delay + 0.58), uMorph);
        morph = morph * morph * (3.0 - 2.0 * morph);
        vec3 start = position;
        float orbit = uTime * (0.1 + aSeed * 0.08);
        start.xy += vec2(sin(orbit + aSeed * 30.0), cos(orbit * 1.3 + aSeed * 20.0)) * (1.0 - morph) * 0.45;
        vec3 target = aTarget;
        vec3 direction = normalize(target + vec3(0.0001));
        vec2 tangent = normalize(vec2(-target.y, target.x) + vec2(0.0001));
        float flowPhase = uTime * (0.72 + aSeed * 0.86) + aSeed * 41.0 + length(target.xy) * 0.54;
        float flowWave = sin(flowPhase);
        target.xy += tangent * flowWave * uFlow * (0.055 + aSeed * 0.11);
        target += direction * cos(flowPhase * 0.74 + aSeed * 9.0) * uFlow * (0.025 + aSeed * 0.07);
        target.z += sin(uTime * 1.3 + aSeed * 38.0) * (0.045 + uFlow * 0.19);
        float wave = sin(length(target.xy) * 2.2 - uTime * 5.5 + aSeed * 4.0) * uPulse;
        target += direction * wave * (0.35 + aSeed * 0.8);
        vec3 p = mix(start, target, morph);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float size = 1.25 + aSeed * 2.35 + uPulse * 1.2;
        gl_PointSize = size * uPixelRatio * (13.0 / max(3.0, -mv.z));
        vSeed = aSeed;
        vEnergy = morph * (0.55 + uPulse * 0.45);
        vShimmer = mix(1.0, 0.82 + (sin(flowPhase * 1.37 + aSeed * 17.0) * 0.5 + 0.5) * 0.36, uFlow);
      }
    `,fragmentShader:`
      uniform vec3 uMint;
      uniform vec3 uAcid;
      uniform vec3 uLavender;
      uniform vec3 uMineral;
      uniform float uVisibility;
      varying float vSeed;
      varying float vEnergy;
      varying float vShimmer;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float alpha = smoothstep(0.5, 0.08, d);
        vec3 color = uMint;
        color = mix(color, uAcid, step(0.72, fract(vSeed * 7.13)) * 0.88);
        color = mix(color, uLavender, step(0.92, fract(vSeed * 11.7)) * 0.72);
        color = mix(color, uMineral, step(0.965, fract(vSeed * 17.1)) * 0.85);
        float glow = smoothstep(0.5, 0.0, d);
        gl_FragColor = vec4(color * (0.72 + glow * 0.72 + vEnergy * 0.24) * vShimmer, alpha * (0.36 + vEnergy * 0.64) * uVisibility);
      }
    `,transparent:!0,depthWrite:!1,blending:Gi}),m=new Ox(u,d);return m.frustumCulled=!1,m}function D3(r,t){const n=Hu(41421),a=new bl;a.background=new jt(Ee.black),a.fog=new Zp(131586,9,34),a.environment=r;const o=new qn(t?54:46,1,.1,80),c=C3(n,t);a.add(c);const u=ay();u.scale.setScalar(1.45),u.position.z=-3,a.add(u);const d=Du({depth:.12,bevel:.015}),m=new Ta({color:Ee.mint,transparent:!0,opacity:.025,blending:Gi,depthWrite:!1}),p=new wi;d.forEach(w=>{const D=new Ue(w,m);D.scale.set(11.2,11.2,1),p.add(D)}),a.add(p);const v=new wi,_=Du({depth:.16,bevel:.008}),g=[new Ta({color:Ee.mint,transparent:!0,opacity:.72,depthWrite:!1}),new Ta({color:Ee.acid,transparent:!0,opacity:.58,depthWrite:!1}),new Ta({color:Ee.lavender,transparent:!0,opacity:.5,depthWrite:!1})],x=[];for(let w=0;w<8;w+=1){const D=new wi;D.position.z=-w*4.1,D.userData.baseZ=D.position.z;const A=t?9:12;for(let N=0;N<A;N+=1){const L=N/A*Math.PI*2+w%2*.2,O=4.4+w*.16+Math.sin(N*2.3+w)*.28,b=new wi;_.forEach((P,G)=>{const H=new Ue(P,g[(G+w)%g.length]);H.scale.setScalar(.78+w%3*.07),b.add(H)}),b.position.set(Math.cos(L)*O,Math.sin(L)*O,0),b.rotation.z=L+Math.PI*.5,D.add(b)}v.add(D),x.push(D)}v.position.z=-2,a.add(v);const E=[];for(let w=0;w<4;w+=1){const D=new Ta({color:w===3?Ee.lavender:w===2?Ee.acid:Ee.mint,transparent:!0,opacity:0,blending:Gi,depthWrite:!1}),A=new Ue(new Pu(1.4,.018+w*.006,5,120),D);A.position.z=.5-w*.16,A.userData.offset=w*.16,a.add(A),E.push(A)}const R=am(n,t?500:1100,new X(24,15,26),Ee.lavender);a.add(R);function S(w,D){o.aspect=w/D,o.fov=w/D<.8?58:46,o.updateProjectionMatrix()}function y(w,D,A,N,L){const O=Vn(D),b=o.aspect<.8,P=tn(.52,.92,O),G=tn(.82,.98,O),H=Math.max(0,Math.sin((O-.7)*Math.PI*4.2))*tn(.64,.82,O),Z=G*(.13+(Math.sin(w*1.45)*.5+.5)*.11),ut=Vn(H+Z);c.material.uniforms.uTime.value=w,c.material.uniforms.uMorph.value=P,c.material.uniforms.uPulse.value=ut,c.material.uniforms.uFlow.value=G,c.material.uniforms.uVisibility.value=tn(.42,.72,O),c.visible=O>.38,c.material.uniforms.uPixelRatio.value=L,c.rotation.y=Math.sin(w*.09)*.045+Math.sin(w*.23)*G*.018+A.x*.026,c.rotation.x=Math.cos(w*.19)*G*.012+A.y*.018,c.rotation.z=Math.sin(w*.16)*G*.01,c.scale.setScalar(1+Math.sin(w*.78)*G*.008),o.position.set(Ri(b?.25:.8,0,tn(.55,1,O))+Math.sin(w*.21)*G*.08+A.x*.24,Ri(.2,0,O)+Math.cos(w*.17)*G*.055+A.y*.18,Ri(b?18.8:16.5,b?15.8:12.3,tn(.62,1,O))+Math.sin(w*.28)*G*.16),o.lookAt(0,0,0),m.opacity=tn(.55,.8,O)*(.037+(Math.sin(w*1.08)*.5+.5)*G*.012),p.visible=O>.52,u.material.uniforms.uTime.value=w,u.material.uniforms.uOpacity.value=.25+P*.65+Math.sin(w*1.08)*G*.055,R.material.uniforms.uTime.value=w,R.material.uniforms.uPixelRatio.value=L,R.rotation.z=w*.008,R.rotation.y=Math.sin(w*.13)*G*.035,v.position.z=Ri(11,54,tn(.02,.68,O)),v.rotation.z=w*.025+A.x*.025,v.scale.setScalar(1+tn(.46,.72,O)*.45),x.forEach((et,k)=>{et.rotation.z=w*(k%2?-.055:.055)+k*.12}),g.forEach((et,k)=>{et.opacity=(.72-k*.11)*(1-tn(.58,.78,O))}),E.forEach((et,k)=>{const B=Vn((O-.68-et.userData.offset)/.24);et.scale.setScalar(1+Lp(B)*(6.5+k*.9)),et.material.opacity=Math.sin(B*Math.PI)*.48,et.rotation.x=A.y*.08,et.rotation.y=A.x*.08})}return{scene:a,camera:o,update:y,resize:S}}function U3(){const r=new bl,t=new zu(-1,1,1,-1,0,1),n=new In({uniforms:{tFrom:{value:null},tTo:{value:null},uMix:{value:0},uTime:{value:0},uResolution:{value:new Lt(1,1)},uTransition:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,fragmentShader:`
      varying vec2 vUv;
      uniform sampler2D tFrom;
      uniform sampler2D tTo;
      uniform float uMix;
      uniform float uTime;
      uniform vec2 uResolution;
      uniform float uTransition;

      float random(vec2 p) {
        return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
      }

      vec3 sampleTexture(sampler2D image, vec2 uv, float split) {
        vec2 center = uv - 0.5;
        vec2 shift = normalize(center + vec2(0.0001)) * split;
        float r = texture2D(image, uv + shift).r;
        float g = texture2D(image, uv).g;
        float b = texture2D(image, uv - shift).b;
        return vec3(r, g, b);
      }

      void main() {
        vec2 uv = vUv;
        float edge = smoothstep(0.0, 0.48, uMix) * smoothstep(1.0, 0.52, uMix);
        float split = 0.00045 + edge * 0.0065 + uTransition * 0.002;
        vec3 fromColor = sampleTexture(tFrom, uv, split);
        vec3 toColor = sampleTexture(tTo, uv, split);
        float wipeNoise = (random(vec2(floor(uv.y * 180.0), floor(uTime * 9.0))) - 0.5) * edge * 0.035;
        float blend = smoothstep(0.0, 1.0, clamp(uMix + wipeNoise, 0.0, 1.0));
        vec3 color = mix(fromColor, toColor, blend);
        float vignette = smoothstep(0.92, 0.28, length((uv - 0.5) * vec2(uResolution.x / uResolution.y, 1.0)));
        color *= 0.86 + vignette * 0.14;
        float grain = random(uv * uResolution + fract(uTime) * 913.0) - 0.5;
        color += grain * 0.018;
        gl_FragColor = vec4(color, 1.0);
        #include <colorspace_fragment>
      }
    `,depthWrite:!1,depthTest:!1,toneMapped:!1}),a=new Ue(new er(2,2),n);return r.add(a),{scene:r,camera:t,material:n}}function fx(r){const t=new Set,n=new Set;r.traverse(a=>{a.geometry&&t.add(a.geometry),a.material&&(Array.isArray(a.material)?a.material:[a.material]).forEach(c=>n.add(c))}),t.forEach(a=>a.dispose()),n.forEach(a=>a.dispose())}function L3(r,t){const n=r.parentElement??r,a=window.matchMedia("(max-width: 760px)").matches,o=window.matchMedia("(prefers-reduced-motion: reduce)").matches,c=new m3({antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1});c.setClearColor(Ee.black,1),c.outputColorSpace=mi,c.toneMapping=zp,c.toneMappingExposure=.88,c.shadowMap.enabled=!a,c.shadowMap.type=pl,r.appendChild(c.domElement);const u=new Cp(c);u.compileEquirectangularShader();const d=u.fromScene(new g3,.04),m=d.texture,p=[A3(m,a),R3(m,a),D3(m,a)],v=[2.35,5,5.5],_=[0,v[0],v[0]+v[1]],g=v.reduce((pt,K)=>pt+K,0),x=[0,.72,1.48,_[1],...Array.from({length:5},(pt,K)=>_[1]+K/4*v[1]),...Array.from({length:6},(pt,K)=>_[2]+K/5*v[2])],E=U3();let R=new Hi(1,1,{minFilter:Dn,magFilter:Dn,depthBuffer:!0}),S=R.clone();c.capabilities.isWebGL2&&!a&&(R.samples=2,S.samples=2);const y=new Lt,w=new Lt;let D=o?.02:0,A=D,N=o?1:0,L=performance.now(),O=0,b=null,P=performance.now(),G=!1,H=!0,Z=1;function ut(){const pt=Math.max(1,r.clientWidth),K=Math.max(1,r.clientHeight);Z=Math.min(window.devicePixelRatio||1,a?1.35:1.7),c.setPixelRatio(Z),c.setSize(pt,K,!1);const mt=a?.86:1,vt=Math.max(1,Math.floor(pt*Z*mt)),wt=Math.max(1,Math.floor(K*Z*mt));R.setSize(vt,wt),S.setSize(vt,wt),p.forEach($t=>$t.resize(pt,K)),E.material.uniforms.uResolution.value.set(pt*Z,K*Z)}function et(pt){pt.preventDefault();const K=Math.sign(pt.deltaY)*Math.min(Math.abs(pt.deltaY),180);D=ks(D+K*75e-5,0,g),P=performance.now()}function k(pt){w.x=pt.clientX/window.innerWidth*2-1,w.y=-(pt.clientY/window.innerHeight*2-1)}function B(pt){var K;b=((K=pt.touches[0])==null?void 0:K.clientY)??null}function F(pt){if(b===null||!pt.touches[0])return;pt.preventDefault();const K=pt.touches[0].clientY,mt=b-K;b=K,D=ks(D+mt*2.5/Math.max(1,window.innerHeight),0,g),P=performance.now()}function Q(){b=null}function nt(pt){var K,mt;if(pt.key==="Escape"){(mt=(K=p[1]).closeDetail)==null||mt.call(K);return}["ArrowDown"].includes(pt.key)&&(pt.preventDefault(),D=ks(D+.1125,0,g)),["ArrowUp"].includes(pt.key)&&(pt.preventDefault(),D=ks(D-.1125,0,g)),["PageDown"," "].includes(pt.key)&&(pt.preventDefault(),D=ks(D+.72,0,g)),pt.key==="PageUp"&&(pt.preventDefault(),D=ks(D-.72,0,g)),pt.key==="Home"&&(D=0),pt.key==="End"&&(D=g),P=performance.now()}function St(pt){return pt<_[1]?0:pt<_[2]?1:2}function z(){var mt,vt;if(St(A)!==1)return;const K=(A-_[1])/v[1];(vt=(mt=p[1]).toggleDetail)==null||vt.call(mt,K),P=performance.now()}function j(){H=document.visibilityState!=="hidden",L=performance.now()}function yt(pt,K,mt,vt,wt){pt.update(mt,vt,y,N,Z,wt),c.setRenderTarget(K),c.clear(),c.render(pt.scene,pt.camera)}function Ct(pt){if(G||(O=requestAnimationFrame(Ct),!H))return;const K=Math.min(.05,(pt-L)/1e3);L=pt;const mt=pt/1e3,vt=o?1:1-Math.exp(-K*4.8);if(A+=(D-A)*vt,n.style.setProperty("--logo-lock-opacity",String(1-tn(.035,.2,A))),y.lerp(w,1-Math.exp(-K*3.6)),N=Vn(N+K*.44),pt-P>1400&&Math.abs(D-A)<.018){const Et=x.reduce((Rt,At)=>Math.abs(At-D)<Math.abs(Rt-D)?At:Rt);Math.abs(Et-D)<.18&&(D+=(Et-D)*.075)}const wt=St(A),$t=Math.min(2,wt+1),Qt=Vn((A-_[wt])/v[wt]),ye=wt===2?0:tn(.76,1,Qt),ce=wt===2?1:Vn((Qt-.76)/.24)*.08;yt(p[wt],R,mt,Qt,K),$t===wt?(c.setRenderTarget(S),c.clear(),c.render(p[wt].scene,p[wt].camera)):yt(p[$t],S,mt,ce,K),E.material.uniforms.tFrom.value=R.texture,E.material.uniforms.tTo.value=S.texture,E.material.uniforms.uMix.value=ye,E.material.uniforms.uTime.value=mt,E.material.uniforms.uTransition.value=Math.abs(D-A),c.setRenderTarget(null),c.clear(),c.render(E.scene,E.camera)}return ut(),window.addEventListener("resize",ut),window.addEventListener("wheel",et,{passive:!1}),window.addEventListener("pointermove",k,{passive:!0}),window.addEventListener("pointerdown",z,{passive:!0}),window.addEventListener("touchstart",B,{passive:!0}),window.addEventListener("touchmove",F,{passive:!1}),window.addEventListener("touchend",Q,{passive:!0}),window.addEventListener("keydown",nt),document.addEventListener("visibilitychange",j),O=requestAnimationFrame(Ct),requestAnimationFrame(()=>requestAnimationFrame(()=>t==null?void 0:t())),{dispose(){G=!0,cancelAnimationFrame(O),window.removeEventListener("resize",ut),window.removeEventListener("wheel",et),window.removeEventListener("pointermove",k),window.removeEventListener("pointerdown",z),window.removeEventListener("touchstart",B),window.removeEventListener("touchmove",F),window.removeEventListener("touchend",Q),window.removeEventListener("keydown",nt),document.removeEventListener("visibilitychange",j),p.forEach(pt=>fx(pt.scene)),fx(E.scene),R.dispose(),S.dispose(),d.dispose(),u.dispose(),c.dispose(),n.style.removeProperty("--logo-lock-opacity"),c.domElement.remove()}}}function N3(){const r=zc.useRef(null),t="/qwen-work-agent-experience/qwen-work-symbol.svg",[n,a]=zc.useState(!1),[o,c]=zc.useState(!1);return zc.useEffect(()=>{if(!r.current)return;let u;try{u=L3(r.current,()=>a(!0))}catch(d){console.error(d),c(!0)}return()=>u==null?void 0:u.dispose()},[]),ds.jsxs("main",{className:"experience-shell","aria-label":"Qwen Work immersive three-dimensional experience",children:[ds.jsx("div",{ref:r,className:"webgl-mount"}),ds.jsx("img",{className:"official-logo-lock",src:t,alt:"","aria-hidden":"true"}),ds.jsx("div",{className:`loading-field ${n?"is-ready":""}`,"aria-hidden":"true",children:ds.jsx("img",{src:t,alt:""})}),o?ds.jsx("div",{className:"fallback-mark","aria-hidden":"true",children:ds.jsx("img",{src:t,alt:""})}):null]})}gM.createRoot(document.getElementById("root")).render(ds.jsx(N3,{}));
