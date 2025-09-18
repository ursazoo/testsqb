var e = require('../../E1QDEFPQUJWB/@babel/runtime/helpers/objectSpread2'),
    a = '886iep4iu37w',
    n = null;
try {
    var r = require('../bridgeConfig.js').default,
        o = require('@sqb/mp-sqb-bridge').default;
    (n = o(e(e({}, r), {}, { appId: 'E1QDEFPQUJWB', instanceCode: a }))),
        (0, require('../loadSensors.js').loadSensors)(n),
        (0, require('../loadSlsLog.js').loadSlsLog)(n);
} catch (e) {
    console.error('bridge 初始化异常', e),
        (n = { isInitError: !0, initErrorMsg: e.message || '' });
}
Page({
    data: { mpBridge: n },
    onNavbarHeightSync: function (e) {
        var a = e.height;
        this.setData({ navbarHeight: a });
    },
    onShow: function (e) {
        try {
            n.setMeta({
                page_url: n.getCurrentUrl(),
                dev_code: 'E1QDEFPQUJWB',
                page_id: a,
            });
        } catch (e) { }
        return n.envokeCallback('page', 'show', e);
    },
    onHide: function (e) {
        return n.envokeCallback('page', 'hide', e);
    },
    onLoad: function (e) {
        if (!n || !n.isInitError) {
            n._checkUpdate('提交订单', '1', a),
                n.slsLog &&
                n.slsLog.time &&
                n.slsLog.time({
                    flag: 'page-onload',
                    extraData: {
                        page_id: a,
                        name: '提交订单',
                        dev_code: 'E1QDEFPQUJWB',
                    },
                }),
                (this.onNavbarHeightSyncBinded = this.onNavbarHeightSync.bind(this)),
                n._observerNavbarHeightSync.subscribe(this.onNavbarHeightSyncBinded),
                this.setData({ query: e }),
                wx.onAppShow(function (e) {
                    n.envokeCallback('app', 'show', e);
                }),
                wx.onAppHide(function (e) {
                    n.envokeCallback('app', 'hide', e);
                });
            try {
                ['navigateTo', 'navigateBack', 'reLaunch', 'redirectTo'].forEach(
                    function (e) {
                        !(function (e, a, r) {
                            function o() {
                                for (
                                    var o, t = arguments.length, i = new Array(t), s = 0;
                                    s < t;
                                    s++
                                )
                                    i[s] = arguments[s];
                                try {
                                    n.slsLog._send({ event: 'api-' + a, message: [].concat(i) });
                                } catch (e) { }
                                return (o = e[r]).call.apply(o, [e].concat(i));
                            }
                            !0 !== e[a].isOverrideFn &&
                                (e[r] || (e[r] = e[a]),
                                    (o.isOverrideFn = !0),
                                    Object.defineProperty(e, a, { value: o }));
                        })(wx, e, 'raw' + e);
                    }
                );
            } catch (e) {
                try {
                    n.slsLog._send({ event: 'api-override-error', message: e.message });
                } catch (e) { }
            }
            return n.envokeCallback('page', 'load', e);
        }
        var r = (n && n.initErrorMsg) || '';
        wx.showModal({ title: '初始化发生错误', content: r, showCancel: !1 });
    },
    onUnload: function (e) {
        return (
            n._observerNavbarHeightSync.unsubscribe(this.onNavbarHeightSyncBinded),
            n.envokeCallback('page', 'unload', e)
        );
    },
    onReady: function (e) {
        return n.envokeCallback('page', 'ready', e);
    },
    onResize: function (e) {
        return n.envokeCallback('page', 'resize', e);
    },
    onReachBottom: function (e) {
        return n.envokeCallback('page', 'reachBottom', e);
    },
    onShareAppMessage: function (e) {
        return n.envokeCallback('page', 'shareAppMessage', e);
    },
    onPullDownRefresh: function (e) {
        return n.envokeCallback('page', 'pullDownRefresh', e);
    },
});
