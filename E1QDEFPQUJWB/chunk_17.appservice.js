$gwx26_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx26_XC_9 || [];
function gz$gwx26_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx26_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx26_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx26_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'openDialog'])
Z([[7],[3,'extClass']])
Z([[7],[3,'style']])
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx26_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx26_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx26_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx26_XC_9=true;
var x=['./E1QDEFPQUJWB/miniprogram_npm/@sqb/mp-sqb-bridge/components/change-phone/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx26_XC_9_1()
var f3L=_mz(z,'view',['bindtap',0,'class',1,'style',1],[],e,s,gg)
var c4L=_n('slot')
_(f3L,c4L)
_(r,f3L)
var o2L=_v()
_(r,o2L)
if(_oz(z,3,e,s,gg)){o2L.wxVkey=1
}
o2L.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx26_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx26_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['E1QDEFPQUJWB/miniprogram_npm/@sqb/mp-sqb-bridge/components/change-phone/index.wxml'] = [$gwx26_XC_9, './E1QDEFPQUJWB/miniprogram_npm/@sqb/mp-sqb-bridge/components/change-phone/index.wxml'];else __wxAppCode__['E1QDEFPQUJWB/miniprogram_npm/@sqb/mp-sqb-bridge/components/change-phone/index.wxml'] = $gwx26_XC_9( './E1QDEFPQUJWB/miniprogram_npm/@sqb/mp-sqb-bridge/components/change-phone/index.wxml' );
	;__wxRoute = "E1QDEFPQUJWB/miniprogram_npm/@sqb/mp-sqb-bridge/components/change-phone/index";__wxRouteBegin = true;__wxAppCurrentFile__="E1QDEFPQUJWB/miniprogram_npm/@sqb/mp-sqb-bridge/components/change-phone/index.js";define("E1QDEFPQUJWB/miniprogram_npm/@sqb/mp-sqb-bridge/components/change-phone/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/objectSpread2"),t=require("../../createInterStorage-116f12e9.js"),n=require("../../index-630d65db.js");function i(e){var t=e.mpBridge,n=e.defaultTxtMap,i=t.i18n.t;return Object.keys(n).reduce((function(e,t){return e[t]=i(t,n[t]),e}),{})}require("../../logger-91f090b0.js");var o=(0,t.c)(),a={tChangePhoneFail:"切换失败"},r=Behavior({properties:{mpBridge:{type:Object,value:null},extClass:String,style:String},data:{show:!1,lang:"zh_CN"},lifetimes:{attached:function(){Object.assign(this,a);var e=this.data.mpBridge||this.props.mpBridge;if(e.i18n){this.setData({lang:e.i18n.getLanguage()});var t=i({mpBridge:e,defaultTxtMap:a});Object.assign(this,t)}}},methods:{openDialog:function(){this.setData({show:!0})},closeDialog:function(){this.setData({show:!1})},getPhoneNumber:function(e){var t=this,i=this.data.mpBridge,a=e.detail,r=a.iv,s=a.encryptedData,h=a.code,c=void 0===h?"":h;if(r&&s||c){wx.showLoading({title:""});var d=o.getStorage(n.U.REAL_OPENID),g=o.getStorage(n.U.REAL_UNIONID);i.request({url:"/weixin/changeWeixinPhone",method:"POST",data:{iv:r,encryptedData:s,code:c,openid:d,unionid:g,app:i.UC_APP}}).then((function(e){var n=e.data,i=(void 0===n?{}:n).data,o=i.code,a=i.msg,r=i.loginInfo,s=i.phoneInfo;switch(o.toString()){case"10002":wx.hideLoading({complete:function(){t.switchUser({loginInfo:r,phoneInfo:s})}});break;default:wx.hideLoading({complete:function(){wx.showToast({title:a||t.tChangePhoneFail,icon:"none"}),t.triggerEvent("changeFail")}})}})).catch((function(e){console.error(e),wx.hideLoading({complete:function(){wx.showToast({title:t.tChangePhoneFail,icon:"none"})}}),t.triggerEvent("changeFail")}))}else console.error(a)},switchUser:function(e){var t=e.phoneInfo,i=e.loginInfo;(0,n.s)(o)(i),this.changeSuccess({phoneInfo:t,loginInfo:i})},changeSuccess:function(e){var t,i,a=e.phoneInfo,r=e.loginInfo,s=this.data.mpBridge.observers;o.setStorage("phoneNumber",a);var h={phoneInfo:a};if(r){h.loginInfo=r;var c={uc_user_id:r.uc_user_id};r.openid&&(c.openid=r.openid),r.unionid&&(c.unionid=r.unionid),r.user_id&&(c.user_id=r.user_id),(0,n.a)(c)}s&&(null===(t=s.authLogin)||void 0===t||t.notify({detail:h,target:this.data.target||null}),null===(i=s.authPhone)||void 0===i||i.notify({detail:a,target:this.data.target||null})),this.triggerEvent("changeSuccess",{phoneInfo:a,loginInfo:r})}}}),s={tChangePhoneTxt:"切换账号后，将无法使用现在登录账号下的储值余额、优惠券、会员等优惠权益",tChangePhoneConfirm:"确认切换",tDialogCancel:"取消"};Component({behaviors:[r],externalClasses:["class","hover-class"],options:{virtualHost:!0,styleIsolation:"apply-shared"},data:e({},s),lifetimes:{attached:function(){this.translate()}},methods:{translate:function(){var e=this,t=this.data.mpBridge;t.i18n&&t.i18n.getInitPromise().then((function(){var n=i({mpBridge:t,defaultTxtMap:s});e.setData(n)})).catch((function(e){console.error(e)}))}}});
},{isPage:false,isComponent:true,currentFile:'E1QDEFPQUJWB/miniprogram_npm/@sqb/mp-sqb-bridge/components/change-phone/index.js'});require("E1QDEFPQUJWB/miniprogram_npm/@sqb/mp-sqb-bridge/components/change-phone/index.js");