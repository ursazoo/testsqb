$gwx26_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx26_XC_12 || [];
function gz$gwx26_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx26_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx26_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx26_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,false])
Z([[7],[3,'mpBridge']])
Z([3,'套餐详情'])
Z([3,'auth-phone'])
Z([3,'auth-user'])
Z([3,'mkss-stored-activity-in-material'])
Z([3,'send-coupon'])
Z(z[1])
Z([[7],[3,'query']])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx26_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx26_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx26_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx26_XC_12=true;
var x=['./E1QDEFPQUJWB/6w1p4xnwqf5p/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx26_XC_12_1()
var o4O=_mz(z,'bridge-navbar',['custom',0,'mpBridge',1,'title',1],[],e,s,gg)
_(r,o4O)
var x5O=_mz(z,'page-component',['mpBridge',7,'query',1],['wx-auth-phone',-4,'wx-auth-user',-3,'wx-mkss-stored-activity-in-material',-2,'wx-send-coupon',-1],e,s,gg)
_(r,x5O)
var o6O=_n('privacy-confirm')
_rz(z,o6O,'mpBridge',9,e,s,gg)
_(r,o6O)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx26_XC_12";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx26_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['E1QDEFPQUJWB/6w1p4xnwqf5p/index.wxml'] = [$gwx26_XC_12, './E1QDEFPQUJWB/6w1p4xnwqf5p/index.wxml'];else __wxAppCode__['E1QDEFPQUJWB/6w1p4xnwqf5p/index.wxml'] = $gwx26_XC_12( './E1QDEFPQUJWB/6w1p4xnwqf5p/index.wxml' );
	;__wxRoute = "E1QDEFPQUJWB/6w1p4xnwqf5p/index";__wxRouteBegin = true;__wxAppCurrentFile__="E1QDEFPQUJWB/6w1p4xnwqf5p/index.js";define("E1QDEFPQUJWB/6w1p4xnwqf5p/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../E1QDEFPQUJWB/@babel/runtime/helpers/objectSpread2"),a="6w1p4xnwqf5p",n=null;try{var r=require("../bridgeConfig.js").default,o=require("@sqb/mp-sqb-bridge").default;n=o(e(e({},r),{},{appId:"E1QDEFPQUJWB",instanceCode:a})),(0,require("../loadSensors.js").loadSensors)(n),(0,require("../loadSlsLog.js").loadSlsLog)(n)}catch(e){console.error("bridge 初始化异常",e),n={isInitError:!0,initErrorMsg:e.message||""}}Page({data:{mpBridge:n},onNavbarHeightSync:function(e){var a=e.height;this.setData({navbarHeight:a})},onShow:function(e){try{n.setMeta({page_url:n.getCurrentUrl(),dev_code:"E1QDEFPQUJWB",page_id:a})}catch(e){}return n.envokeCallback("page","show",e)},onHide:function(e){return n.envokeCallback("page","hide",e)},onLoad:function(e){if(!n||!n.isInitError){n._checkUpdate("套餐详情","1",a),n.slsLog&&n.slsLog.time&&n.slsLog.time({flag:"page-onload",extraData:{page_id:a,name:"套餐详情",dev_code:"E1QDEFPQUJWB"}}),this.onNavbarHeightSyncBinded=this.onNavbarHeightSync.bind(this),n._observerNavbarHeightSync.subscribe(this.onNavbarHeightSyncBinded),this.setData({query:e}),wx.onAppShow((function(e){n.envokeCallback("app","show",e)})),wx.onAppHide((function(e){n.envokeCallback("app","hide",e)}));try{["navigateTo","navigateBack","reLaunch","redirectTo"].forEach((function(e){!function(e,a,r){function o(){for(var o,t=arguments.length,i=new Array(t),s=0;s<t;s++)i[s]=arguments[s];try{n.slsLog._send({event:"api-"+a,message:[].concat(i)})}catch(e){}return(o=e[r]).call.apply(o,[e].concat(i))}!0!==e[a].isOverrideFn&&(e[r]||(e[r]=e[a]),o.isOverrideFn=!0,Object.defineProperty(e,a,{value:o}))}(wx,e,"raw"+e)}))}catch(e){try{n.slsLog._send({event:"api-override-error",message:e.message})}catch(e){}}return n.envokeCallback("page","load",e)}var r=n&&n.initErrorMsg||"";wx.showModal({title:"初始化发生错误",content:r,showCancel:!1})},onUnload:function(e){return n._observerNavbarHeightSync.unsubscribe(this.onNavbarHeightSyncBinded),n.envokeCallback("page","unload",e)},onReady:function(e){return n.envokeCallback("page","ready",e)},onResize:function(e){return n.envokeCallback("page","resize",e)},onReachBottom:function(e){return n.envokeCallback("page","reachBottom",e)},onShareAppMessage:function(e){return n.envokeCallback("page","shareAppMessage",e)},onPullDownRefresh:function(e){return n.envokeCallback("page","pullDownRefresh",e)}});
},{isPage:true,isComponent:true,currentFile:'E1QDEFPQUJWB/6w1p4xnwqf5p/index.js'});require("E1QDEFPQUJWB/6w1p4xnwqf5p/index.js");