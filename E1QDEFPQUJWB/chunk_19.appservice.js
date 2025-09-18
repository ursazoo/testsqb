$gwx26_XC_11 = (function (
  _,
  _v,
  _n,
  _p,
  _s,
  _wp,
  _wl,
  $gwn,
  $gwl,
  $gwh,
  wh,
  $gstack,
  $gwrt,
  gra,
  grb,
  TestTest,
  wfor,
  _ca,
  _da,
  _r,
  _rz,
  _o,
  _oz,
  _1,
  _1z,
  _2,
  _2z,
  _m,
  _mz,
  nv_getDate,
  nv_getRegExp,
  nv_console,
  nv_parseInt,
  nv_parseFloat,
  nv_isNaN,
  nv_isFinite,
  nv_decodeURI,
  nv_decodeURIComponent,
  nv_encodeURI,
  nv_encodeURIComponent,
  $gdc,
  nv_JSON,
  _af,
  _gv,
  _ai,
  _grp,
  _gd,
  _gapi,
  $ixc,
  _ic,
  _w,
  _ev,
  _tsd
) {
  return function (path, global) {
    if (typeof global === 'undefined') {
      if (typeof __GWX_GLOBAL__ === 'undefined') global = {};
      else global = __GWX_GLOBAL__;
    }
    if (typeof __WXML_GLOBAL__ === 'undefined') {
      __WXML_GLOBAL__ = {};
    }
    __WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
    var e_ = {};
    if (typeof global.entrys === 'undefined') global.entrys = {};
    e_ = global.entrys;
    var d_ = {};
    if (typeof global.defines === 'undefined') global.defines = {};
    d_ = global.defines;
    var f_ = {};
    if (typeof global.modules === 'undefined') global.modules = {};
    f_ = global.modules || {};
    var p_ = {};
    __WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {};
    __WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
    __WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
    var z = __WXML_GLOBAL__.ops_set.$gwx26_XC_11 || [];
    function gz$gwx26_XC_11_1() {
      if (__WXML_GLOBAL__.ops_cached.$gwx26_XC_11_1)
        return __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_1;
      __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_1 = [];
      (function (z) {
        var a = 11;
        function Z(ops) {
          z.push(ops);
        }
        Z([
          [2, '>'],
          [[7], [3, 'count']],
          [1, 0],
        ]);
      })(__WXML_GLOBAL__.ops_cached.$gwx26_XC_11_1);
      return __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_1;
    }
    function gz$gwx26_XC_11_2() {
      if (__WXML_GLOBAL__.ops_cached.$gwx26_XC_11_2)
        return __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_2;
      __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_2 = [];
      (function (z) {
        var a = 11;
        function Z(ops) {
          z.push(ops);
        }
        Z([3, 'transparent']);
        Z([3, 'onVisibleChange']);
        Z([3, 'bottom']);
        Z([[7], [3, 'visible']]);
        Z([3, 'coupon-goods-dialog']);
        Z([[7], [3, 'themeStyle']]);
        Z([
          [2, '&&'],
          [
            [2, '>'],
            [[6], [[7], [3, 'coupons']], [3, 'length']],
            [1, 0],
          ],
          [
            [2, '>'],
            [[7], [3, 'useLimit']],
            [
              [2, '-'],
              [1, 1],
            ],
          ],
        ]);
        Z([3, 'coupon-goods-dialog-list']);
        Z([
          [2, '&&'],
          [[7], [3, 'loading']],
          [
            [2, '==='],
            [[6], [[7], [3, 'coupons']], [3, 'length']],
            [1, 0],
          ],
        ]);
        Z([1, false]);
        Z([
          [2, '==='],
          [[6], [[7], [3, 'coupons']], [3, 'length']],
          [1, 0],
        ]);
        Z([3, 'onCouponChecked']);
        Z([3, 'onRuleVisibleChange']);
        Z([[7], [3, 'coupons']]);
        Z([[7], [3, 'mpBridge']]);
        Z([3, 'onDialogClose']);
        Z([[7], [3, 'couponRule']]);
        Z([[7], [3, 'theme']]);
      })(__WXML_GLOBAL__.ops_cached.$gwx26_XC_11_2);
      return __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_2;
    }
    function gz$gwx26_XC_11_3() {
      if (__WXML_GLOBAL__.ops_cached.$gwx26_XC_11_3)
        return __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_3;
      __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_3 = [];
      (function (z) {
        var a = 11;
        function Z(ops) {
          z.push(ops);
        }
        Z([[7], [3, 'coupons']]);
        Z([3, 'id']);
        Z([
          a,
          [3, 'coupon-goods-select-item '],
          [
            [2, '?:'],
            [
              [2, '||'],
              [[6], [[7], [3, 'item']], [3, 'disabled']],
              [[6], [[7], [3, 'item']], [3, 'disabledWhenUsageLimitReached']],
            ],
            [1, 'coupon-goods-select-item--disabled'],
            [1, ''],
          ],
        ]);
        Z([3, 'onCouponChecked']);
        Z([3, 'coupon-goods-select-item__content']);
        Z([[7], [3, 'item']]);
        Z([[7], [3, 'index']]);
        Z([3, 'coupon-goods-select-item__content--right']);
        Z([
          [2, '||'],
          [[6], [[7], [3, 'item']], [3, 'disabled']],
          [[6], [[7], [3, 'item']], [3, 'disabledWhenUsageLimitReached']],
        ]);
        Z([[6], [[7], [3, 'item']], [3, 'checked']]);
        Z([3, 'coupon-goods-select-item__content--check-icon-checked-font']);
        Z([3, 'check']);
        Z([
          [2, '&&'],
          [[6], [[7], [3, 'item']], [3, 'disabled']],
          [[6], [[7], [3, 'item']], [3, 'disabledReason']],
        ]);
        Z(z[8]);
      })(__WXML_GLOBAL__.ops_cached.$gwx26_XC_11_3);
      return __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_3;
    }
    function gz$gwx26_XC_11_4() {
      if (__WXML_GLOBAL__.ops_cached.$gwx26_XC_11_4)
        return __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_4;
      __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_4 = [];
      (function (z) {
        var a = 11;
        function Z(ops) {
          z.push(ops);
        }
        Z([
          [2, '||'],
          [
            [2, '||'],
            [
              [2, '||'],
              [[7], [3, 'priceBreakCouponActivity']],
              [[7], [3, 'combinedCouponActivity']],
            ],
            [[7], [3, 'goodsCoupon']],
          ],
          [[7], [3, 'superActivity']],
        ]);
        Z([3, 'coupon-tag--wrapper custom-class']);
        Z([
          [2, '&&'],
          [[7], [3, 'superActivity']],
          [[6], [[7], [3, 'visibleCoupons']], [3, 'superActivity']],
        ]);
        Z([
          [2, '&&'],
          [[7], [3, 'priceBreakCouponActivity']],
          [[6], [[7], [3, 'visibleCoupons']], [3, 'priceBreakCouponActivity']],
        ]);
        Z([3, 'onClickCouponFree']);
        Z([3, 'coupon-tag--tag coupon-tag--free']);
        Z([3, 'coupon-tag--content']);
        Z([
          [2, '==='],
          [[6], [[7], [3, 'priceBreakCouponActivity']], [3, 'discountType']],
          [1, 5],
        ]);
        Z([
          [2, '==='],
          [[6], [[7], [3, 'priceBreakCouponActivity']], [3, 'discountType']],
          [1, 4],
        ]);
        Z([
          [2, '&&'],
          [[7], [3, 'combinedCouponActivity']],
          [[6], [[7], [3, 'visibleCoupons']], [3, 'combinedCouponActivity']],
        ]);
        Z([
          [2, '&&'],
          [[7], [3, 'goodsCoupon']],
          [[6], [[7], [3, 'visibleCoupons']], [3, 'goodsCoupon']],
        ]);
      })(__WXML_GLOBAL__.ops_cached.$gwx26_XC_11_4);
      return __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_4;
    }
    function gz$gwx26_XC_11_5() {
      if (__WXML_GLOBAL__.ops_cached.$gwx26_XC_11_5)
        return __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_5;
      __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_5 = [];
      (function (z) {
        var a = 11;
        function Z(ops) {
          z.push(ops);
        }
        Z([[7], [3, 'visible']]);
        Z([3, 'coupon-rule-dialog__content']);
        Z([[6], [[7], [3, 'dialog']], [3, 'canUseStores']]);
        Z([[6], [[7], [3, 'dialog']], [3, 'canUseGoods']]);
        Z([[6], [[7], [3, 'dialog']], [3, 'effectiveOrderTypesFormatted']]);
        Z([[6], [[7], [3, 'dialog']], [3, 'availableCycle']]);
        Z([[6], [[7], [3, 'dialog']], [3, 'availableCount']]);
      })(__WXML_GLOBAL__.ops_cached.$gwx26_XC_11_5);
      return __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_5;
    }
    function gz$gwx26_XC_11_6() {
      if (__WXML_GLOBAL__.ops_cached.$gwx26_XC_11_6)
        return __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_6;
      __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_6 = [];
      (function (z) {
        var a = 11;
        function Z(ops) {
          z.push(ops);
        }
      })(__WXML_GLOBAL__.ops_cached.$gwx26_XC_11_6);
      return __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_6;
    }
    function gz$gwx26_XC_11_7() {
      if (__WXML_GLOBAL__.ops_cached.$gwx26_XC_11_7)
        return __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_7;
      __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_7 = [];
      (function (z) {
        var a = 11;
        function Z(ops) {
          z.push(ops);
        }
        Z([[7], [3, 'avatarUrl']]);
      })(__WXML_GLOBAL__.ops_cached.$gwx26_XC_11_7);
      return __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_7;
    }
    function gz$gwx26_XC_11_8() {
      if (__WXML_GLOBAL__.ops_cached.$gwx26_XC_11_8)
        return __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_8;
      __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_8 = [];
      (function (z) {
        var a = 11;
        function Z(ops) {
          z.push(ops);
        }
        Z([3, 'store-member-info-card-data']);
        Z([[6], [[7], [3, 'userAssets']], [3, 'balanceFormatted']]);
        Z([[6], [[7], [3, 'userAssets']], [3, 'membershipNum']]);
        Z([[6], [[7], [3, 'userAssets']], [3, 'couponNum']]);
        Z([
          [2, '!=='],
          [[6], [[7], [3, 'userAssets']], [3, 'memberPoints']],
          [1, undefined],
        ]);
        Z([[6], [[7], [3, 'userAssets']], [3, 'balance']]);
        Z([3, 'toStoredPay']);
        Z([3, 'store-member-info-card-data-item']);
        Z([3, 'store-member-info-card-data-item-qrcode']);
        Z([3, 'storeMemberInfoCardStoredCode']);
        Z([[6], [[7], [3, 'userAssets']], [3, 'isMember']]);
        Z([3, 'toMemberCode']);
        Z(z[7]);
        Z(z[8]);
        Z(z[9]);
      })(__WXML_GLOBAL__.ops_cached.$gwx26_XC_11_8);
      return __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_8;
    }
    function gz$gwx26_XC_11_9() {
      if (__WXML_GLOBAL__.ops_cached.$gwx26_XC_11_9)
        return __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_9;
      __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_9 = [];
      (function (z) {
        var a = 11;
        function Z(ops) {
          z.push(ops);
        }
        Z([3, 'store-member-info-card-user']);
        Z([3, 'store-member-info-card-user-avatar-form-user']);
        Z([[6], [[7], [3, 'userInfo']], [3, 'avatarUrl']]);
        Z(z[1]);
        Z([3, 'store-member-info-card-user-avatar']);
        Z(z[4]);
        Z([[7], [3, 'isMember']]);
      })(__WXML_GLOBAL__.ops_cached.$gwx26_XC_11_9);
      return __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_9;
    }
    function gz$gwx26_XC_11_10() {
      if (__WXML_GLOBAL__.ops_cached.$gwx26_XC_11_10)
        return __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_10;
      __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_10 = [];
      (function (z) {
        var a = 11;
        function Z(ops) {
          z.push(ops);
        }
        Z([
          [2, '==='],
          [[6], [[7], [3, 'banner']], [3, 'type']],
          [1, 'ACTIVITY_NOT_MEMBER_NO_ASSETS'],
        ]);
        Z([a, [[7], [3, 'classPrefix']], [3, '-wrapper custom-class']]);
        Z([[7], [3, 'themeStyle']]);
        Z([[7], [3, 'loading']]);
        Z([a, z[1][1], [3, '-become-member-icon']]);
        Z([a, z[1][1], [3, '-become-member-icon-discount-icon']]);
        Z([3, 'storeMemberInfoCardBecomeDiscount']);
        Z([a, z[1][1], [3, '-become-member-icon-goods-icon']]);
        Z([3, 'storeMemberInfoCardBecomeGoods']);
        Z([
          [2, '!'],
          [[7], [3, 'isLogin']],
        ]);
        Z([[7], [3, 'authTarget']]);
        Z([3, 'onPhoneNumberSuccess']);
        Z([1, true]);
        Z([3, 'auth-login']);
        Z([[7], [3, 'isLogin']]);
        Z([[7], [3, 'mpBridge']]);
        Z([[7], [3, 'needAuthPrivacyList']]);
        Z([3, '20005']);
        Z([
          [2, '||'],
          [
            [2, '||'],
            [
              [2, '||'],
              [
                [2, '==='],
                [[6], [[7], [3, 'banner']], [3, 'type']],
                [1, 'MEMBER'],
              ],
              [
                [2, '==='],
                [[6], [[7], [3, 'banner']], [3, 'type']],
                [1, 'ACTIVITY_NOT_MEMBER_ASSETS'],
              ],
            ],
            [
              [2, '==='],
              [[6], [[7], [3, 'banner']], [3, 'type']],
              [1, 'ACTIVITY_MEMBER_CLOSED_ASSETS'],
            ],
          ],
          [
            [2, '==='],
            [[6], [[7], [3, 'banner']], [3, 'type']],
            [1, 'NO_ACTIVITY_NOT_MEMBER_ASSETS'],
          ],
        ]);
        Z([a, z[1][1], z[1][2]]);
        Z(z[2]);
        Z(z[3]);
        Z([
          a,
          z[1][1],
          [3, ' '],
          z[1][1],
          [3, '-'],
          [
            [2, '?:'],
            [[6], [[7], [3, 'banner']], [3, 'userAssetsBottom']],
            [1, 'with-bottom-data'],
            [1, ''],
          ],
        ]);
        Z([[6], [[7], [3, 'banner']], [3, 'isMember']]);
        Z([[7], [3, 'userInfo']]);
        Z([3, 'toCoupons']);
        Z([3, 'toMemberAccount']);
        Z([3, 'toMemberCode']);
        Z([3, 'toMemberPointsDetail']);
        Z([3, 'toStoredAccount']);
        Z([3, 'toStoredPay']);
        Z([[7], [3, 'isGroupMealMerchant']]);
        Z([[7], [3, 'translatedValue']]);
        Z([[6], [[7], [3, 'banner']], [3, 'userAssetsRight']]);
        Z([
          [9],
          [
            [9],
            [[8], 'banner', [[7], [3, 'banner']]],
            [[8], 'classPrefix', [[7], [3, 'classPrefix']]],
          ],
          [[8], 'translatedValue', [[7], [3, 'translatedValue']]],
        ]);
        Z([3, 'user-assets-bottom']);
        Z([
          [2, '==='],
          [[6], [[7], [3, 'banner']], [3, 'type']],
          [1, 'MEMBER'],
        ]);
        Z([
          [2, '==='],
          [[6], [[7], [3, 'banner']], [3, 'type']],
          [1, 'ACTIVITY_NOT_MEMBER_ASSETS'],
        ]);
        Z([a, z[1][1], [3, '-bottom']]);
        Z([
          [2, '!'],
          [[6], [[7], [3, 'banner']], [3, 'userAssetsBottom']],
        ]);
        Z(z[9]);
        Z(z[10]);
        Z(z[11]);
        Z(z[12]);
        Z(z[13]);
        Z(z[14]);
        Z(z[15]);
        Z(z[16]);
        Z(z[17]);
        Z([
          [2, '==='],
          [[6], [[7], [3, 'banner']], [3, 'type']],
          [1, 'STORED_ACTIVITY'],
        ]);
        Z(z[3]);
        Z(z[35]);
        Z([[6], [[7], [3, 'banner']], [3, 'userAssetsBottom']]);
        Z([a, z[1][1], [3, '-user-data-bottom']]);
        Z([
          [6],
          [[6], [[7], [3, 'banner']], [3, 'userAssetsBottom']],
          [3, 'membershipNum'],
        ]);
        Z([
          [6],
          [[6], [[7], [3, 'banner']], [3, 'userAssetsBottom']],
          [3, 'couponNum'],
        ]);
        Z([
          [2, '!=='],
          [
            [6],
            [[6], [[7], [3, 'banner']], [3, 'userAssetsBottom']],
            [3, 'memberPoints'],
          ],
          [1, undefined],
        ]);
      })(__WXML_GLOBAL__.ops_cached.$gwx26_XC_11_10);
      return __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_10;
    }
    function gz$gwx26_XC_11_11() {
      if (__WXML_GLOBAL__.ops_cached.$gwx26_XC_11_11)
        return __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_11;
      __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_11 = [];
      (function (z) {
        var a = 11;
        function Z(ops) {
          z.push(ops);
        }
        Z([3, 'home-page wechat']);
        Z([3, 'background:#fff']);
        Z([
          [2, '!'],
          [[7], [3, 'isReady']],
        ]);
        Z([[7], [3, 'mpBridge']]);
        Z([[7], [3, 'isReady']]);
        Z([[7], [3, 'config']]);
        Z([3, 'ads-banner']);
        Z([3, 'auth-login']);
        Z([3, 'auth-phone']);
        Z([3, 'auth-user']);
        Z([3, 'mkss-activity-dialog']);
        Z([3, 'mkss-coupon-goods-available']);
        Z([3, 'mkss-coupon-goods-dialog']);
        Z([3, 'mkss-coupon-tag']);
        Z([3, 'mkss-store-member-info-card']);
        Z([3, 'mkss-stored-activity-in-cart']);
        Z([3, 'mkss-stored-activity-in-material']);
        Z([3, 'send-coupon']);
        Z([[7], [3, 'homeQuery']]);
        Z([3, 'home']);
        Z(z[4]);
        Z(z[3]);
        Z([[7], [3, 'query']]);
        Z(z[3]);
      })(__WXML_GLOBAL__.ops_cached.$gwx26_XC_11_11);
      return __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_11;
    }
    function gz$gwx26_XC_11_12() {
      if (__WXML_GLOBAL__.ops_cached.$gwx26_XC_11_12)
        return __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_12;
      __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_12 = [];
      (function (z) {
        var a = 11;
        function Z(ops) {
          z.push(ops);
        }
        Z([1, true]);
        Z([[7], [3, 'mpBridge']]);
        Z([3, '点单']);
        Z([3, 'ads-banner']);
        Z([3, 'auth-login']);
        Z([3, 'auth-phone']);
        Z([3, 'auth-user']);
        Z([3, 'mkss-activity-dialog']);
        Z([3, 'mkss-coupon-goods-available']);
        Z([3, 'mkss-coupon-goods-dialog']);
        Z([3, 'mkss-coupon-tag']);
        Z([3, 'mkss-store-member-info-card']);
        Z([3, 'mkss-stored-activity-in-cart']);
        Z([3, 'mkss-stored-activity-in-material']);
        Z([3, 'send-coupon']);
        Z(z[1]);
        Z([[7], [3, 'query']]);
        Z(z[1]);
      })(__WXML_GLOBAL__.ops_cached.$gwx26_XC_11_12);
      return __WXML_GLOBAL__.ops_cached.$gwx26_XC_11_12;
    }
    __WXML_GLOBAL__.ops_set.$gwx26_XC_11 = z;
    __WXML_GLOBAL__.ops_init.$gwx26_XC_11 = true;
    var x = [
      './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponGoodsAvailable/couponGoodsAvailable.wxml',
      './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponGoodsDialog/couponGoodsDialog.wxml',
      './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponGoodsDialog/selectList/selectList.wxml',
      './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponTag/couponTag.wxml',
      './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/pdir/pdir/components/couponRuleDialog/couponRuleDialog.wxml',
      './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/pdir/pdir/components/loading/loading.wxml',
      './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/pdir/pdir/components/userAvatar/userAvatar.wxml',
      './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/components/userData/userData.wxml',
      './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/components/userInfo/userInfo.wxml',
      './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/storeMemberInfoCard.wxml',
      './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/router/index.wxml',
      './E1QDEFPQUJWB/s11gfxefx0j6/index.wxml',
    ];
    d_[x[0]] = {};
    var m0 = function (e, s, r, gg) {
      var z = gz$gwx26_XC_11_1();
      var oDM = _v();
      _(r, oDM);
      if (_oz(z, 0, e, s, gg)) {
        oDM.wxVkey = 1;
      }
      oDM.wxXCkey = 1;
      return r;
    };
    e_[x[0]] = { f: m0, j: [], i: [], ti: [], ic: [] };
    d_[x[1]] = {};
    var m1 = function (e, s, r, gg) {
      var z = gz$gwx26_XC_11_2();
      var oFM = _mz(
        z,
        'x-dialog',
        ['background', 0, 'bindonClose', 1, 'dialogType', 1, 'visible', 2],
        [],
        e,
        s,
        gg
      );
      var fGM = _mz(z, 'view', ['class', 4, 'style', 1], [], e, s, gg);
      var cHM = _v();
      _(fGM, cHM);
      if (_oz(z, 6, e, s, gg)) {
        cHM.wxVkey = 1;
      }
      var hIM = _n('view');
      _rz(z, hIM, 'class', 7, e, s, gg);
      var oJM = _v();
      _(hIM, oJM);
      if (_oz(z, 8, e, s, gg)) {
        oJM.wxVkey = 1;
        var cKM = _n('x-loading');
        _rz(z, cKM, 'global', 9, e, s, gg);
        _(oJM, cKM);
      } else if (_oz(z, 10, e, s, gg)) {
        oJM.wxVkey = 2;
      } else {
        oJM.wxVkey = 3;
        var oLM = _mz(
          z,
          'select-list',
          [
            'bindonCouponChecked',
            11,
            'bindonRuleVisibleChange',
            1,
            'coupons',
            2,
            'mpBridge',
            3,
          ],
          [],
          e,
          s,
          gg
        );
        _(oJM, oLM);
      }
      oJM.wxXCkey = 1;
      oJM.wxXCkey = 3;
      oJM.wxXCkey = 3;
      _(fGM, hIM);
      cHM.wxXCkey = 1;
      _(oFM, fGM);
      _(r, oFM);
      var lMM = _mz(
        z,
        'coupon-rule-dialog',
        ['bindonClose', 15, 'coupon', 1, 'theme', 2],
        [],
        e,
        s,
        gg
      );
      _(r, lMM);
      return r;
    };
    e_[x[1]] = { f: m1, j: [], i: [], ti: [], ic: [] };
    d_[x[2]] = {};
    var m2 = function (e, s, r, gg) {
      var z = gz$gwx26_XC_11_3();
      var tOM = _v();
      _(r, tOM);
      var ePM = function (oRM, bQM, xSM, gg) {
        var fUM = _n('view');
        _rz(z, fUM, 'class', 2, oRM, bQM, gg);
        var oXM = _mz(
          z,
          'view',
          ['bindtap', 3, 'class', 1, 'data-coupon', 2, 'data-index', 3],
          [],
          oRM,
          bQM,
          gg
        );
        var cYM = _n('view');
        _rz(z, cYM, 'class', 7, oRM, bQM, gg);
        var oZM = _v();
        _(cYM, oZM);
        if (_oz(z, 8, oRM, bQM, gg)) {
          oZM.wxVkey = 1;
        } else if (_oz(z, 9, oRM, bQM, gg)) {
          oZM.wxVkey = 2;
          var l1M = _mz(
            z,
            'mkss-iconfont',
            ['mkssIconfontCustom', 10, 'type', 1],
            [],
            oRM,
            bQM,
            gg
          );
          _(oZM, l1M);
        } else {
          oZM.wxVkey = 3;
        }
        oZM.wxXCkey = 1;
        oZM.wxXCkey = 3;
        _(oXM, cYM);
        _(fUM, oXM);
        var cVM = _v();
        _(fUM, cVM);
        if (_oz(z, 12, oRM, bQM, gg)) {
          cVM.wxVkey = 1;
        }
        var hWM = _v();
        _(fUM, hWM);
        if (_oz(z, 13, oRM, bQM, gg)) {
          hWM.wxVkey = 1;
        }
        cVM.wxXCkey = 1;
        hWM.wxXCkey = 1;
        _(xSM, fUM);
        return xSM;
      };
      tOM.wxXCkey = 4;
      _2z(z, 0, ePM, e, s, gg, tOM, 'item', 'index', 'id');
      return r;
    };
    e_[x[2]] = { f: m2, j: [], i: [], ti: [], ic: [] };
    d_[x[3]] = {};
    var m3 = function (e, s, r, gg) {
      var z = gz$gwx26_XC_11_4();
      var t3M = _v();
      _(r, t3M);
      if (_oz(z, 0, e, s, gg)) {
        t3M.wxVkey = 1;
        var e4M = _n('view');
        _rz(z, e4M, 'class', 1, e, s, gg);
        var b5M = _v();
        _(e4M, b5M);
        if (_oz(z, 2, e, s, gg)) {
          b5M.wxVkey = 1;
        }
        var o6M = _v();
        _(e4M, o6M);
        if (_oz(z, 3, e, s, gg)) {
          o6M.wxVkey = 1;
          var f9M = _mz(z, 'view', ['bindtap', 4, 'class', 1], [], e, s, gg);
          var c0M = _n('view');
          _rz(z, c0M, 'class', 6, e, s, gg);
          var hAN = _v();
          _(c0M, hAN);
          if (_oz(z, 7, e, s, gg)) {
            hAN.wxVkey = 1;
          }
          var oBN = _v();
          _(c0M, oBN);
          if (_oz(z, 8, e, s, gg)) {
            oBN.wxVkey = 1;
          }
          hAN.wxXCkey = 1;
          oBN.wxXCkey = 1;
          _(f9M, c0M);
          _(o6M, f9M);
        }
        var x7M = _v();
        _(e4M, x7M);
        if (_oz(z, 9, e, s, gg)) {
          x7M.wxVkey = 1;
        }
        var o8M = _v();
        _(e4M, o8M);
        if (_oz(z, 10, e, s, gg)) {
          o8M.wxVkey = 1;
        }
        b5M.wxXCkey = 1;
        o6M.wxXCkey = 1;
        x7M.wxXCkey = 1;
        o8M.wxXCkey = 1;
        _(t3M, e4M);
      }
      t3M.wxXCkey = 1;
      return r;
    };
    e_[x[3]] = { f: m3, j: [], i: [], ti: [], ic: [] };
    d_[x[4]] = {};
    var m4 = function (e, s, r, gg) {
      var z = gz$gwx26_XC_11_5();
      var oDN = _n('x-dialog');
      _rz(z, oDN, 'visible', 0, e, s, gg);
      var lEN = _n('view');
      _rz(z, lEN, 'class', 1, e, s, gg);
      var aFN = _v();
      _(lEN, aFN);
      if (_oz(z, 2, e, s, gg)) {
        aFN.wxVkey = 1;
      }
      var tGN = _v();
      _(lEN, tGN);
      if (_oz(z, 3, e, s, gg)) {
        tGN.wxVkey = 1;
      }
      var eHN = _v();
      _(lEN, eHN);
      if (_oz(z, 4, e, s, gg)) {
        eHN.wxVkey = 1;
      }
      var bIN = _v();
      _(lEN, bIN);
      if (_oz(z, 5, e, s, gg)) {
        bIN.wxVkey = 1;
      }
      var oJN = _v();
      _(lEN, oJN);
      if (_oz(z, 6, e, s, gg)) {
        oJN.wxVkey = 1;
      }
      aFN.wxXCkey = 1;
      tGN.wxXCkey = 1;
      eHN.wxXCkey = 1;
      bIN.wxXCkey = 1;
      oJN.wxXCkey = 1;
      _(oDN, lEN);
      _(r, oDN);
      return r;
    };
    e_[x[4]] = { f: m4, j: [], i: [], ti: [], ic: [] };
    d_[x[5]] = {};
    var m5 = function (e, s, r, gg) {
      var z = gz$gwx26_XC_11_6();
      return r;
    };
    e_[x[5]] = { f: m5, j: [], i: [], ti: [], ic: [] };
    d_[x[6]] = {};
    var m6 = function (e, s, r, gg) {
      var z = gz$gwx26_XC_11_7();
      var fMN = _v();
      _(r, fMN);
      if (_oz(z, 0, e, s, gg)) {
        fMN.wxVkey = 1;
      }
      fMN.wxXCkey = 1;
      return r;
    };
    e_[x[6]] = { f: m6, j: [], i: [], ti: [], ic: [] };
    d_[x[7]] = {};
    var m7 = function (e, s, r, gg) {
      var z = gz$gwx26_XC_11_8();
      var hON = _n('view');
      _rz(z, hON, 'class', 0, e, s, gg);
      var oPN = _v();
      _(hON, oPN);
      if (_oz(z, 1, e, s, gg)) {
        oPN.wxVkey = 1;
      }
      var cQN = _v();
      _(hON, cQN);
      if (_oz(z, 2, e, s, gg)) {
        cQN.wxVkey = 1;
      }
      var oRN = _v();
      _(hON, oRN);
      if (_oz(z, 3, e, s, gg)) {
        oRN.wxVkey = 1;
      }
      var lSN = _v();
      _(hON, lSN);
      if (_oz(z, 4, e, s, gg)) {
        lSN.wxVkey = 1;
      }
      var aTN = _v();
      _(hON, aTN);
      if (_oz(z, 5, e, s, gg)) {
        aTN.wxVkey = 1;
        var tUN = _mz(z, 'view', ['bindtap', 6, 'class', 1], [], e, s, gg);
        var eVN = _mz(
          z,
          'mkss-iconfont',
          ['mkssIconfontCustom', 8, 'type', 1],
          [],
          e,
          s,
          gg
        );
        _(tUN, eVN);
        _(aTN, tUN);
      } else if (_oz(z, 10, e, s, gg)) {
        aTN.wxVkey = 2;
        var bWN = _mz(z, 'view', ['bindtap', 11, 'class', 1], [], e, s, gg);
        var oXN = _mz(
          z,
          'mkss-iconfont',
          ['mkssIconfontCustom', 13, 'type', 1],
          [],
          e,
          s,
          gg
        );
        _(bWN, oXN);
        _(aTN, bWN);
      }
      oPN.wxXCkey = 1;
      cQN.wxXCkey = 1;
      oRN.wxXCkey = 1;
      lSN.wxXCkey = 1;
      aTN.wxXCkey = 1;
      aTN.wxXCkey = 3;
      aTN.wxXCkey = 3;
      _(r, hON);
      return r;
    };
    e_[x[7]] = { f: m7, j: [], i: [], ti: [], ic: [] };
    d_[x[8]] = {};
    var m8 = function (e, s, r, gg) {
      var z = gz$gwx26_XC_11_9();
      var oZN = _n('view');
      _rz(z, oZN, 'class', 0, e, s, gg);
      var c2N = _mz(
        z,
        'user-avatar',
        [
          'avatarClass',
          1,
          'avatarUrl',
          1,
          'class',
          2,
          'defaultClass',
          3,
          'defaultAvatarClass',
          4,
        ],
        [],
        e,
        s,
        gg
      );
      _(oZN, c2N);
      var f1N = _v();
      _(oZN, f1N);
      if (_oz(z, 6, e, s, gg)) {
        f1N.wxVkey = 1;
      }
      f1N.wxXCkey = 1;
      _(r, oZN);
      return r;
    };
    e_[x[8]] = { f: m8, j: [], i: [], ti: [], ic: [] };
    d_[x[9]] = {};
    d_[x[9]]['user-assets-bottom'] = function (e, s, r, gg) {
      var z = gz$gwx26_XC_11_10();
      var b = x[9] + ':user-assets-bottom';
      r.wxVkey = b;
      gg.f = $gdc(
        f_[
          './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/storeMemberInfoCard.wxml'
        ],
        '',
        1
      );
      if (p_[b]) {
        _wl(b, x[9]);
        return;
      }
      p_[b] = true;
      try {
        var oB = _v();
        _(r, oB);
        if (_oz(z, 52, e, s, gg)) {
          oB.wxVkey = 1;
          var xC = _n('view');
          _rz(z, xC, 'class', 53, e, s, gg);
          var oD = _v();
          _(xC, oD);
          if (_oz(z, 54, e, s, gg)) {
            oD.wxVkey = 1;
          }
          var fE = _v();
          _(xC, fE);
          if (_oz(z, 55, e, s, gg)) {
            fE.wxVkey = 1;
          }
          var cF = _v();
          _(xC, cF);
          if (_oz(z, 56, e, s, gg)) {
            cF.wxVkey = 1;
          }
          oD.wxXCkey = 1;
          fE.wxXCkey = 1;
          cF.wxXCkey = 1;
          _(oB, xC);
        }
        oB.wxXCkey = 1;
      } catch (err) {
        p_[b] = false;
        throw err;
      }
      p_[b] = false;
      return r;
    };
    var m9 = function (e, s, r, gg) {
      var z = gz$gwx26_XC_11_10();
      var o4N = _v();
      _(r, o4N);
      if (_oz(z, 0, e, s, gg)) {
        o4N.wxVkey = 1;
        var l7N = _mz(z, 'view', ['class', 1, 'style', 1], [], e, s, gg);
        var a8N = _v();
        _(l7N, a8N);
        if (_oz(z, 3, e, s, gg)) {
          a8N.wxVkey = 1;
        }
        var e0N = _n('view');
        _rz(z, e0N, 'class', 4, e, s, gg);
        var bAO = _mz(
          z,
          'mkss-iconfont',
          ['mkssIconfontCustom', 5, 'type', 1],
          [],
          e,
          s,
          gg
        );
        _(e0N, bAO);
        var oBO = _mz(
          z,
          'mkss-iconfont',
          ['mkssIconfontCustom', 7, 'type', 1],
          [],
          e,
          s,
          gg
        );
        _(e0N, oBO);
        _(l7N, e0N);
        var t9N = _v();
        _(l7N, t9N);
        if (_oz(z, 9, e, s, gg)) {
          t9N.wxVkey = 1;
          var xCO = _mz(
            z,
            'x-auth-phone',
            [
              'authTarget',
              10,
              'bindonPhoneNumberSuccess',
              1,
              'checkIsLogin',
              2,
              'isLogin',
              4,
              'mpBridge',
              5,
              'needAuthPrivacyList',
              6,
              'sceneCode',
              7,
            ],
            ['wx-auth-login', 3],
            e,
            s,
            gg
          );
          _(t9N, xCO);
        } else {
          t9N.wxVkey = 2;
        }
        a8N.wxXCkey = 1;
        t9N.wxXCkey = 1;
        t9N.wxXCkey = 3;
        _(o4N, l7N);
      }
      var c5N = _v();
      _(r, c5N);
      if (_oz(z, 18, e, s, gg)) {
        c5N.wxVkey = 1;
        var oDO = _mz(z, 'view', ['class', 19, 'style', 1], [], e, s, gg);
        var fEO = _v();
        _(oDO, fEO);
        if (_oz(z, 21, e, s, gg)) {
          fEO.wxVkey = 1;
        }
        var oHO = _n('view');
        _rz(z, oHO, 'class', 22, e, s, gg);
        var cIO = _mz(
          z,
          'user-info',
          ['isMember', 23, 'userInfo', 1],
          [],
          e,
          s,
          gg
        );
        _(oHO, cIO);
        var oJO = _mz(
          z,
          'user-data',
          [
            'bindtoCoupons',
            25,
            'bindtoMemberAccount',
            1,
            'bindtoMemberCode',
            2,
            'bindtoMemberPointsDetail',
            3,
            'bindtoStoredAccount',
            4,
            'bindtoStoredPay',
            5,
            'isGroupMealMerchant',
            6,
            'translatedValue',
            7,
            'userAssets',
            8,
          ],
          [],
          e,
          s,
          gg
        );
        _(oHO, oJO);
        var lKO = _v();
        _(oHO, lKO);
        var aLO = _oz(z, 35, e, s, gg);
        var tMO = _gd(x[9], aLO, e_, d_);
        if (tMO) {
          var eNO = _1z(z, 34, e, s, gg) || {};
          var cur_globalf = gg.f;
          lKO.wxXCkey = 3;
          tMO(eNO, eNO, lKO, gg);
          gg.f = cur_globalf;
        } else _w(aLO, x[9], 1, 2399);
        _(oDO, oHO);
        var cFO = _v();
        _(oDO, cFO);
        if (_oz(z, 36, e, s, gg)) {
          cFO.wxVkey = 1;
        }
        var hGO = _v();
        _(oDO, hGO);
        if (_oz(z, 37, e, s, gg)) {
          hGO.wxVkey = 1;
          var bOO = _n('view');
          _rz(z, bOO, 'class', 38, e, s, gg);
          var oPO = _v();
          _(bOO, oPO);
          if (_oz(z, 39, e, s, gg)) {
            oPO.wxVkey = 1;
          }
          var xQO = _v();
          _(bOO, xQO);
          if (_oz(z, 40, e, s, gg)) {
            xQO.wxVkey = 1;
            var oRO = _mz(
              z,
              'x-auth-phone',
              [
                'authTarget',
                41,
                'bindonPhoneNumberSuccess',
                1,
                'checkIsLogin',
                2,
                'isLogin',
                4,
                'mpBridge',
                5,
                'needAuthPrivacyList',
                6,
                'sceneCode',
                7,
              ],
              ['wx-auth-login', 3],
              e,
              s,
              gg
            );
            _(xQO, oRO);
          } else {
            xQO.wxVkey = 2;
          }
          oPO.wxXCkey = 1;
          xQO.wxXCkey = 1;
          xQO.wxXCkey = 3;
          _(hGO, bOO);
        }
        fEO.wxXCkey = 1;
        cFO.wxXCkey = 1;
        hGO.wxXCkey = 1;
        hGO.wxXCkey = 3;
        _(c5N, oDO);
      }
      var o6N = _v();
      _(r, o6N);
      if (_oz(z, 49, e, s, gg)) {
        o6N.wxVkey = 1;
        var fSO = _v();
        _(o6N, fSO);
        if (_oz(z, 50, e, s, gg)) {
          fSO.wxVkey = 1;
        }
        fSO.wxXCkey = 1;
      }
      o4N.wxXCkey = 1;
      o4N.wxXCkey = 3;
      c5N.wxXCkey = 1;
      c5N.wxXCkey = 3;
      o6N.wxXCkey = 1;
      return r;
    };
    e_[x[9]] = { f: m9, j: [], i: [], ti: [], ic: [] };
    d_[x[10]] = {};
    var m10 = function (e, s, r, gg) {
      var z = gz$gwx26_XC_11_11();
      var hUO = _mz(z, 'view', ['class', 0, 'style', 1], [], e, s, gg);
      var cWO = _mz(
        z,
        'smart-full-loading',
        ['show', 2, 'sqbBridge', 1],
        [],
        e,
        s,
        gg
      );
      _(hUO, cWO);
      var oVO = _v();
      _(hUO, oVO);
      if (_oz(z, 4, e, s, gg)) {
        oVO.wxVkey = 1;
        var oXO = _mz(
          z,
          'home',
          [
            'config',
            5,
            'homeQuery',
            13,
            'id',
            14,
            'isReady',
            15,
            'mpBridge',
            16,
            'query',
            17,
            'sqbBridge',
            18,
          ],
          [
            'wx-ads-banner',
            1,
            'wx-auth-login',
            2,
            'wx-auth-phone',
            3,
            'wx-auth-user',
            4,
            'wx-mkss-activity-dialog',
            5,
            'wx-mkss-coupon-goods-available',
            6,
            'wx-mkss-coupon-goods-dialog',
            7,
            'wx-mkss-coupon-tag',
            8,
            'wx-mkss-store-member-info-card',
            9,
            'wx-mkss-stored-activity-in-cart',
            10,
            'wx-mkss-stored-activity-in-material',
            11,
            'wx-send-coupon',
            12,
          ],
          e,
          s,
          gg
        );
        _(oVO, oXO);
      }
      oVO.wxXCkey = 1;
      oVO.wxXCkey = 3;
      _(r, hUO);
      return r;
    };
    e_[x[10]] = { f: m10, j: [], i: [], ti: [], ic: [] };
    d_[x[11]] = {};
    var m11 = function (e, s, r, gg) {
      var z = gz$gwx26_XC_11_12();
      var aZO = _mz(
        z,
        'bridge-navbar',
        ['custom', 0, 'mpBridge', 1, 'title', 1],
        [],
        e,
        s,
        gg
      );
      _(r, aZO);
      var t1O = _mz(
        z,
        'page-component',
        ['mpBridge', 15, 'query', 1],
        [
          'wx-ads-banner',
          -12,
          'wx-auth-login',
          -11,
          'wx-auth-phone',
          -10,
          'wx-auth-user',
          -9,
          'wx-mkss-activity-dialog',
          -8,
          'wx-mkss-coupon-goods-available',
          -7,
          'wx-mkss-coupon-goods-dialog',
          -6,
          'wx-mkss-coupon-tag',
          -5,
          'wx-mkss-store-member-info-card',
          -4,
          'wx-mkss-stored-activity-in-cart',
          -3,
          'wx-mkss-stored-activity-in-material',
          -2,
          'wx-send-coupon',
          -1,
        ],
        e,
        s,
        gg
      );
      _(r, t1O);
      var e2O = _n('privacy-confirm');
      _rz(z, e2O, 'mpBridge', 17, e, s, gg);
      _(r, e2O);
      return r;
    };
    e_[x[11]] = { f: m11, j: [], i: [], ti: [], ic: [] };
    if (path && e_[path]) {
      return function (env, dd, global) {
        $gwxc = 0;
        var root = { tag: 'wx-page' };
        root.children = [];
        g = '$gwx26_XC_11';
        var main = e_[path].f;
        if (typeof global === 'undefined') global = {};
        global.f = $gdc(f_[path], '', 1);
        try {
          main(env, {}, root, global);
          _tsd(root);
        } catch (err) {
          console.log(err);
        }
        g = '';
        return root;
      };
    }
  };
})(
  __g.a,
  __g.b,
  __g.c,
  __g.d,
  __g.e,
  __g.f,
  __g.g,
  __g.h,
  __g.i,
  __g.j,
  __g.k,
  __g.l,
  __g.m,
  __g.n,
  __g.o,
  __g.p,
  __g.q,
  __g.r,
  __g.s,
  __g.t,
  __g.u,
  __g.v,
  __g.w,
  __g.x,
  __g.y,
  __g.z,
  __g.A,
  __g.B,
  __g.C,
  __g.D,
  __g.E,
  __g.F,
  __g.G,
  __g.H,
  __g.I,
  __g.J,
  __g.K,
  __g.L,
  __g.M,
  __g.N,
  __g.O,
  __g.P,
  __g.Q,
  __g.R,
  __g.S,
  __g.T,
  __g.U,
  __g.V,
  __g.W,
  __g.X,
  __g.Y,
  __g.Z,
  __g.aa
);
if (__vd_version_info__.delayedGwx || false) $gwx26_XC_11();
if (__vd_version_info__.delayedGwx)
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponGoodsAvailable/couponGoodsAvailable.wxml'
  ] = [
    $gwx26_XC_11,
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponGoodsAvailable/couponGoodsAvailable.wxml',
  ];
else
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponGoodsAvailable/couponGoodsAvailable.wxml'
  ] = $gwx26_XC_11(
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponGoodsAvailable/couponGoodsAvailable.wxml'
  );
if (__vd_version_info__.delayedGwx)
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponGoodsDialog/couponGoodsDialog.wxml'
  ] = [
    $gwx26_XC_11,
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponGoodsDialog/couponGoodsDialog.wxml',
  ];
else
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponGoodsDialog/couponGoodsDialog.wxml'
  ] = $gwx26_XC_11(
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponGoodsDialog/couponGoodsDialog.wxml'
  );
if (__vd_version_info__.delayedGwx)
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponGoodsDialog/selectList/selectList.wxml'
  ] = [
    $gwx26_XC_11,
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponGoodsDialog/selectList/selectList.wxml',
  ];
else
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponGoodsDialog/selectList/selectList.wxml'
  ] = $gwx26_XC_11(
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponGoodsDialog/selectList/selectList.wxml'
  );
if (__vd_version_info__.delayedGwx)
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponTag/couponTag.wxml'
  ] = [
    $gwx26_XC_11,
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponTag/couponTag.wxml',
  ];
else
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponTag/couponTag.wxml'
  ] = $gwx26_XC_11(
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponTag/couponTag.wxml'
  );
if (__vd_version_info__.delayedGwx)
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/pdir/pdir/components/couponRuleDialog/couponRuleDialog.wxml'
  ] = [
    $gwx26_XC_11,
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/pdir/pdir/components/couponRuleDialog/couponRuleDialog.wxml',
  ];
else
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/pdir/pdir/components/couponRuleDialog/couponRuleDialog.wxml'
  ] = $gwx26_XC_11(
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/pdir/pdir/components/couponRuleDialog/couponRuleDialog.wxml'
  );
if (__vd_version_info__.delayedGwx)
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/pdir/pdir/components/loading/loading.wxml'
  ] = [
    $gwx26_XC_11,
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/pdir/pdir/components/loading/loading.wxml',
  ];
else
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/pdir/pdir/components/loading/loading.wxml'
  ] = $gwx26_XC_11(
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/pdir/pdir/components/loading/loading.wxml'
  );
if (__vd_version_info__.delayedGwx)
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/pdir/pdir/components/userAvatar/userAvatar.wxml'
  ] = [
    $gwx26_XC_11,
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/pdir/pdir/components/userAvatar/userAvatar.wxml',
  ];
else
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/pdir/pdir/components/userAvatar/userAvatar.wxml'
  ] = $gwx26_XC_11(
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/pdir/pdir/components/userAvatar/userAvatar.wxml'
  );
if (__vd_version_info__.delayedGwx)
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/components/userData/userData.wxml'
  ] = [
    $gwx26_XC_11,
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/components/userData/userData.wxml',
  ];
else
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/components/userData/userData.wxml'
  ] = $gwx26_XC_11(
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/components/userData/userData.wxml'
  );
if (__vd_version_info__.delayedGwx)
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/components/userInfo/userInfo.wxml'
  ] = [
    $gwx26_XC_11,
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/components/userInfo/userInfo.wxml',
  ];
else
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/components/userInfo/userInfo.wxml'
  ] = $gwx26_XC_11(
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/components/userInfo/userInfo.wxml'
  );
if (__vd_version_info__.delayedGwx)
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/storeMemberInfoCard.wxml'
  ] = [
    $gwx26_XC_11,
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/storeMemberInfoCard.wxml',
  ];
else
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/storeMemberInfoCard.wxml'
  ] = $gwx26_XC_11(
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/storeMemberInfoCard.wxml'
  );
if (__vd_version_info__.delayedGwx)
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/router/index.wxml'
  ] = [
    $gwx26_XC_11,
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/router/index.wxml',
  ];
else
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/router/index.wxml'
  ] = $gwx26_XC_11(
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/router/index.wxml'
  );
if (__vd_version_info__.delayedGwx)
  __wxAppCode__['E1QDEFPQUJWB/s11gfxefx0j6/index.wxml'] = [
    $gwx26_XC_11,
    './E1QDEFPQUJWB/s11gfxefx0j6/index.wxml',
  ];
else
  __wxAppCode__['E1QDEFPQUJWB/s11gfxefx0j6/index.wxml'] = $gwx26_XC_11(
    './E1QDEFPQUJWB/s11gfxefx0j6/index.wxml'
  );
__wxRoute =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponGoodsAvailable/couponGoodsAvailable';
__wxRouteBegin = true;
__wxAppCurrentFile__ =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponGoodsAvailable/couponGoodsAvailable.js';
define(
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponGoodsAvailable/couponGoodsAvailable.js',
  function (
    require,
    module,
    exports,
    window,
    document,
    frames,
    self,
    location,
    navigator,
    localStorage,
    history,
    Caches,
    screen,
    alert,
    confirm,
    prompt,
    XMLHttpRequest,
    WebSocket,
    Reporter,
    webkit,
    WeixinJSCore
  ) {
    'use strict';
    require('../mor.i.js'),
      (wx.mor_modules_c__wosai_mp_membership_coupon_emenu_ =
        wx.mor_modules_c__wosai_mp_membership_coupon_emenu_ || []).push([
        [819],
        {
          RjRw: function (t, e, a, n) {
            var i = a('67lL'),
              o = a('aWeW'),
              r = a('qWdG'),
              s = a('7ceg'),
              c = a('VZVh'),
              u = {
                couponGoodsAvailable_vouchers: '商品抵用券',
                couponGoodsAvailable_use: '去使用',
              };
            (0, i.e)({
              properties: {
                mpBridge: Object,
                merchantId: String,
                storeId: String,
                serviceTypeName: String,
              },
              data: { count: 0, translatedValue: {} },
              observers: {
                'merchantId, storeId, serviceTypeName': function (t, e, a) {
                  t && e && a && this.fetchInitDataWithDebounce();
                },
              },
              lifetimes: {
                ready: function () {
                  var t = this;
                  (0, r.u)(this.data.mpBridge, u)
                    .then(function (e) {
                      t.setData({ translatedValue: e });
                    })
                    .catch(s.O);
                  var e = function () {
                    t.data.storeId && t.fetchInitDataWithDebounce();
                  };
                  this.data.mpBridge.on.page.show(e),
                    (this.offPageShow = function () {
                      return t.data.mpBridge.off.page.show(e);
                    });
                },
                detached: function () {
                  var t;
                  null == (t = this.offPageShow) || t.call(this);
                },
              },
              methods: {
                fetchInitDataWithDebounce: (0, c.Ds)(function () {
                  this.fetchInitData();
                }, 300),
                fetchInitData: function () {
                  var t = this;
                  (0, o.zW)(this.data.mpBridge.request, {
                    storeId: this.data.storeId,
                    merchantId: this.data.merchantId,
                    orderType: this.data.serviceTypeName.toUpperCase(),
                  })
                    .then(function (e) {
                      t.setData({ count: e.data }),
                        t.triggerEvent('onCouponGoodsCount', { count: e.data });
                    })
                    .catch(function () {});
                },
                onVisibleChange: function () {
                  this.triggerEvent('onVisibleChange', { visible: !0 });
                },
              },
            });
          },
          UQMm: function (t, e, a, n) {
            t.exports = require('query-string');
          },
        },
        function (t) {
          t.O(0, [993], function () {
            return 'RjRw', t((t.s = 'RjRw'));
          }),
            t.O();
        },
      ]);
  },
  {
    isPage: false,
    isComponent: true,
    currentFile:
      'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponGoodsAvailable/couponGoodsAvailable.js',
  }
);
require('E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponGoodsAvailable/couponGoodsAvailable.js');
__wxRoute =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponGoodsDialog/couponGoodsDialog';
__wxRouteBegin = true;
__wxAppCurrentFile__ =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponGoodsDialog/couponGoodsDialog.js';
define(
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponGoodsDialog/couponGoodsDialog.js',
  function (
    require,
    module,
    exports,
    window,
    document,
    frames,
    self,
    location,
    navigator,
    localStorage,
    history,
    Caches,
    screen,
    alert,
    confirm,
    prompt,
    XMLHttpRequest,
    WebSocket,
    Reporter,
    webkit,
    WeixinJSCore
  ) {
    'use strict';
    var e = require('../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/slicedToArray'),
      t = require('../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/regeneratorRuntime'),
      n = require('../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/defineProperty'),
      i = require('../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/toConsumableArray'),
      r = require('../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/createForOfIteratorHelper');
    require('../mor.i.js'),
      (wx.mor_modules_c__wosai_mp_membership_coupon_emenu_ =
        wx.mor_modules_c__wosai_mp_membership_coupon_emenu_ || []).push([
        [977],
        {
          rBZn: function (a, o, u, s) {
            var c = u('67lL'),
              d = u('7ceg'),
              l = u('aWeW'),
              p = u('oTdL'),
              m = u('AJKs'),
              h = u('qWdG'),
              f = u('Wvvs'),
              v = {
                couponGoodsDialog_memberPrice: '请选择需要使用的抵用券',
                couponGoodsDialog_noCoupon: '暂无可用优惠',
                couponGoodsDialog_confirm: '确定',
                couponGoodsDialog_available: '可用',
                couponGoodsDialog_rule: '使用规则',
              },
              _ = {
                couponGoodsDialog_useLimit: {
                  key: 'couponGoodsDialog_useLimit',
                  options: {
                    defaultValue: '本单只能使用{{useLimit}}张抵用券',
                    count: 1,
                  },
                },
              },
              g = Object.defineProperty,
              b = Object.defineProperties,
              y = Object.getOwnPropertyDescriptors,
              C = Object.getOwnPropertySymbols,
              k = Object.prototype.hasOwnProperty,
              L = Object.prototype.propertyIsEnumerable,
              D = function (e, t, n) {
                return t in e
                  ? g(e, t, {
                      enumerable: !0,
                      configurable: !0,
                      writable: !0,
                      value: n,
                    })
                  : (e[t] = n);
              },
              R = function (e, t) {
                for (var n in t || (t = {})) k.call(t, n) && D(e, n, t[n]);
                if (C) {
                  var i,
                    a = r(C(t));
                  try {
                    for (a.s(); !(i = a.n()).done; ) {
                      n = i.value;
                      L.call(t, n) && D(e, n, t[n]);
                    }
                  } catch (e) {
                    a.e(e);
                  } finally {
                    a.f();
                  }
                }
                return e;
              },
              O = function (e, t) {
                return b(e, y(t));
              },
              U = null;
            (0, c.e)({
              properties: {
                mpBridge: Object,
                visible: Boolean,
                storeId: {
                  type: String,
                  value: '',
                  observer: function (e, t) {
                    e &&
                      t &&
                      e !== t &&
                      this.setData({
                        useLimit: -1,
                        coupons: [],
                        prevCheckedCoupons: [],
                        checkedList: [],
                        checkedCoupons: [],
                        couponRule: null,
                        cart: null,
                      });
                  },
                },
                merchantId: String,
                emenuChannel: Object,
                serviceTypeName: String,
                theme: {
                  type: Object,
                  value: { components: [] },
                  observer: function (e) {
                    e.components && this.setData({ themeStyle: (0, f.N)(e) });
                  },
                },
              },
              data: {
                loading: !1,
                ruleVisible: !1,
                useLimit: -1,
                coupons: [],
                prevCheckedCoupons: [],
                checkedList: [],
                checkedCoupons: [],
                couponRule: null,
                cart: null,
                translatedValue: {},
                themeStyle: '',
                dailyUsedLimit: null,
              },
              observers: {
                visible: function (e) {
                  e && this.fetchList();
                },
              },
              lifetimes: {
                ready: function () {
                  var e = this;
                  (0, h.u)(this.data.mpBridge, v)
                    .then(function (t) {
                      e.setData({ translatedValue: t });
                    })
                    .catch(d.O),
                    (U = function (t) {
                      return e.onCartChange(t);
                    }),
                    this.data.emenuChannel.on('onCartChange', U);
                },
                detached: function () {
                  U &&
                    (this.data.emenuChannel.off('onCartChange', U), (U = null));
                },
              },
              methods: {
                fetchList: function () {
                  return (
                    (e = this),
                    null,
                    (r = t().mark(function e() {
                      var r, a, o, u, s, c, p, f, v, g, b, y, C;
                      return t().wrap(
                        function (e) {
                          for (;;)
                            switch ((e.prev = e.next)) {
                              case 0:
                                if (((e.prev = 0), !this.data.loading)) {
                                  e.next = 3;
                                  break;
                                }
                                return e.abrupt('return');
                              case 3:
                                return (
                                  this.setData({ loading: !0 }),
                                  (o = this.data.cart),
                                  (u =
                                    (null == o
                                      ? void 0
                                      : o.records.map(function (e) {
                                          return [e.item_id, e.spec_id].join(
                                            ','
                                          );
                                        })) || []),
                                  (s = i(new Set(u)).map(function (e) {
                                    var t = o.records.filter(function (t) {
                                        return (
                                          e === [t.item_id, t.spec_id].join(',')
                                        );
                                      }),
                                      n = t.reduce(function (e, t) {
                                        return t.num + e;
                                      }, 0);
                                    return O(R({}, t[0]), { num: n });
                                  })),
                                  (c =
                                    s.map(function (e) {
                                      return {
                                        spuId: e.item_id,
                                        skuId: e.spec_id,
                                        number: e.num,
                                        price: e.price,
                                      };
                                    }) || []),
                                  (e.next = 10),
                                  (0, l.Ip)(this.data.mpBridge.request, {
                                    goodsList: c,
                                    totalPrice:
                                      (null == o ? void 0 : o.total_price) || 0,
                                    merchantId: this.data.merchantId,
                                    storeId: this.data.storeId,
                                    orderType:
                                      this.data.serviceTypeName.toUpperCase(),
                                  })
                                );
                              case 10:
                                return (
                                  (p = e.sent),
                                  (f =
                                    null !=
                                    (a =
                                      null ==
                                      (r =
                                        this.data.emenuChannel.getMkCustomInfo())
                                        ? void 0
                                        : r.specific_goods_card_list)
                                      ? a
                                      : []),
                                  (v = p.data.couponList.filter(function (e) {
                                    return (
                                      f.some(function (t) {
                                        return t === e.id;
                                      }) &&
                                      e.priceAvailable &&
                                      e.goodsWithdrawAvailable &&
                                      e.goodsWeighAvailable &&
                                      e.cardUseTimeAvailable &&
                                      e.orderTypeAvailable
                                    );
                                  })),
                                  (g = []
                                    .concat(i(v), i(this.data.checkedCoupons))
                                    .reduce(function (e, t) {
                                      return e.some(function (e) {
                                        return e.id === t.id;
                                      })
                                        ? e
                                        : [].concat(i(e), [t]);
                                    }, [])
                                    .reduce(function (e, t) {
                                      var r = t.redeemRule.effective_sku_ids[0],
                                        a = [r.spu_id, r.sku_id].join(',');
                                      return O(
                                        R({}, e),
                                        n(
                                          {},
                                          a,
                                          [].concat(i(e[a] || []), [t.id])
                                        )
                                      );
                                    }, {})),
                                  (b =
                                    s.reduce(function (e, t) {
                                      var n = [t.item_id, t.spec_id].join(',');
                                      return g[n]
                                        ? [].concat(
                                            i(e),
                                            i(
                                              g[n].filter(function (e, n) {
                                                return n < t.num;
                                              })
                                            )
                                          )
                                        : e;
                                    }, []) || []),
                                  (y = (0, m.Ce)(
                                    p.data.couponList,
                                    b,
                                    p.data.useLimit,
                                    p.data.dailyUsedLimit
                                  )),
                                  (e.next = 18),
                                  (0, h.a)(this.data.mpBridge, [
                                    [
                                      _.couponGoodsDialog_useLimit,
                                      { useLimit: p.data.useLimit },
                                    ],
                                  ])
                                );
                              case 18:
                                (C = e.sent),
                                  this.setData({
                                    coupons: y,
                                    prevCheckedCoupons: y.filter(function (e) {
                                      return e.checked;
                                    }),
                                    useLimit: p.data.useLimit,
                                    dailyUsedLimit: p.data.dailyUsedLimit,
                                    loading: !1,
                                    translatedValue: R(
                                      R({}, this.data.translatedValue),
                                      C
                                    ),
                                  }),
                                  (e.next = 25);
                                break;
                              case 22:
                                (e.prev = 22),
                                  (e.t0 = e.catch(0)),
                                  (0, d.O)(e.t0),
                                  this.setData({ loading: !1 });
                              case 25:
                              case 'end':
                                return e.stop();
                            }
                        },
                        e,
                        this,
                        [[0, 22]]
                      );
                    })),
                    new Promise(function (t, n) {
                      var i = function (e) {
                          try {
                            o(r.next(e));
                          } catch (e) {
                            n(e);
                          }
                        },
                        a = function (e) {
                          try {
                            o(r.throw(e));
                          } catch (e) {
                            n(e);
                          }
                        },
                        o = function (e) {
                          return e.done
                            ? t(e.value)
                            : Promise.resolve(e.value).then(i, a);
                        };
                      o((r = r.apply(e, null)).next());
                    })
                  );
                  var e, r;
                },
                onCartChange: function (e) {
                  this.setData({ cart: e }),
                    this.data.visible && !this.data.loading && this.fetchList();
                },
                onCouponChecked: function (e) {
                  var t = this,
                    n = this.data.coupons.map(function (t) {
                      return t.id === e.detail.coupon.id
                        ? O(R({}, t), { checked: !t.checked })
                        : t;
                    }),
                    i = n.filter(function (e) {
                      return e.checked && !e.disabled;
                    });
                  this.setData({
                    coupons: n.map(function (e) {
                      var n,
                        r = (0, m.Xv)(e),
                        a =
                          (null == (n = t.data.dailyUsedLimit)
                            ? void 0
                            : n[r]) || 0;
                      if (a > 0) {
                        var o = i.filter(function (e) {
                          return (0, m.Xv)(e) === r;
                        });
                        return O(R({}, e), {
                          disabledWhenUsageLimitReached:
                            !e.checked &&
                            (i.length === t.data.useLimit || o.length >= a),
                        });
                      }
                      return O(R({}, e), {
                        disabledWhenUsageLimitReached:
                          !e.checked && i.length === t.data.useLimit,
                      });
                    }),
                  });
                },
                onConfirm: function () {
                  var t = this,
                    r = this.data.coupons.filter(function (e) {
                      return e.checked && !e.disabled;
                    }),
                    a = r.map(function (e) {
                      return e.id;
                    });
                  this.setData({ checkedList: a, checkedCoupons: r }),
                    this.data.emenuChannel.setMkCustomInfo({
                      specific_goods_card_list: a,
                    });
                  var o = r.reduce(function (e, t) {
                      var r = t.redeemRule.effective_sku_ids[0],
                        a = [r.spu_id, r.sku_id].join(',');
                      return O(
                        R({}, e),
                        n({}, a, [].concat(i(e[a] || []), [t.id]))
                      );
                    }, {}),
                    u = Object.keys(o).reduce(function (n, r) {
                      var a = t.data.cart,
                        u =
                          null == a
                            ? void 0
                            : a.records
                                .filter(function (e) {
                                  return r === [e.item_id, e.spec_id].join(',');
                                })
                                .reduce(function (e, t) {
                                  return e + t.num;
                                }, 0),
                        s = o[r].length - (u || 0);
                      if (s < 0) return n;
                      var c = o[r].filter(function (e) {
                          return !t.data.prevCheckedCoupons.find(function (t) {
                            return t.id === e;
                          });
                        }),
                        d = r.split(','),
                        l = e(d, 2),
                        p = l[0],
                        m = l[1],
                        h = Array(s)
                          .fill(0)
                          .map(function (e, t) {
                            return {
                              spuId: p,
                              skuId: m || null,
                              couponId: c[t],
                            };
                          });
                      return [].concat(i(n), i(h));
                    }, []);
                  this.triggerEvent('onCouponChecked', { list: u });
                },
                onVisibleChange: function () {
                  this.triggerEvent('onVisibleChange', { visible: !1 });
                },
                onRuleVisibleChange: function (e) {
                  var t,
                    n,
                    i,
                    r,
                    a,
                    o,
                    u,
                    s = e.detail.coupon;
                  this.setData({
                    couponRule: {
                      bizType: p.H0.GOODS,
                      canUseStores:
                        null !=
                        (n =
                          null == (t = s.storeNameWhiteList)
                            ? void 0
                            : t.join('，'))
                          ? n
                          : '',
                      canUseGoods:
                        null == (i = s.redeemRule)
                          ? void 0
                          : i.effective_sku_ids[0].name,
                      effectiveOrderTypes:
                        null != (r = s.redeemRule.order_types) ? r : [],
                      availableCycleRule: {
                        dateUnit:
                          null == (a = s.redeemRule.systemRedeemRule)
                            ? void 0
                            : a.date_unit,
                        designateDates:
                          null == (o = s.redeemRule.systemRedeemRule)
                            ? void 0
                            : o.designate_date,
                        designateTimes:
                          null == (u = s.redeemRule.systemRedeemRule)
                            ? void 0
                            : u.designate_time,
                      },
                      availableCountRule: {
                        dailyUsing: s.redeemRule.daily_using,
                        dailyUsingCtrl: s.redeemRule.daily_using_ctrl,
                      },
                    },
                  });
                },
                onDialogClose: function () {
                  this.setData({ couponRule: null });
                },
              },
            });
          },
        },
        function (e) {
          e.O(0, [993, 986], function () {
            return 'rBZn', e((e.s = 'rBZn'));
          }),
            e.O();
        },
      ]);
  },
  {
    isPage: false,
    isComponent: true,
    currentFile:
      'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponGoodsDialog/couponGoodsDialog.js',
  }
);
require('E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponGoodsDialog/couponGoodsDialog.js');
__wxRoute =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponGoodsDialog/selectList/selectList';
__wxRouteBegin = true;
__wxAppCurrentFile__ =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponGoodsDialog/selectList/selectList.js';
define(
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponGoodsDialog/selectList/selectList.js',
  function (
    require,
    module,
    exports,
    window,
    document,
    frames,
    self,
    location,
    navigator,
    localStorage,
    history,
    Caches,
    screen,
    alert,
    confirm,
    prompt,
    XMLHttpRequest,
    WebSocket,
    Reporter,
    webkit,
    WeixinJSCore
  ) {
    'use strict';
    require('../../mor.i.js'),
      (wx.mor_modules_c__wosai_mp_membership_coupon_emenu_ =
        wx.mor_modules_c__wosai_mp_membership_coupon_emenu_ || []).push([
        [851],
        {
          nwgJ: function (e, t, n, o) {
            var a = n('67lL'),
              r = n('qWdG'),
              u = n('7ceg'),
              i = {
                couponGoodsDialog_available: '可用',
                couponGoodsDialog_rule: '使用规则',
              };
            (0, a.e)({
              properties: { coupons: Array, mpBridge: Object },
              data: { translatedValue: {} },
              lifetimes: {
                ready: function () {
                  var e = this;
                  (0, r.u)(this.data.mpBridge, i, 's11gfxefx0j6')
                    .then(function (t) {
                      e.setData({ translatedValue: t });
                    })
                    .catch(u.O);
                },
              },
              methods: {
                onCouponChecked: function (e) {
                  e.currentTarget.dataset.coupon.disabled ||
                    e.currentTarget.dataset.coupon
                      .disabledWhenUsageLimitReached ||
                    this.triggerEvent('onCouponChecked', {
                      coupon: e.currentTarget.dataset.coupon,
                      index: e.currentTarget.dataset.index,
                    });
                },
                onRuleVisibleChange: function (e) {
                  this.triggerEvent('onRuleVisibleChange', {
                    coupon: e.currentTarget.dataset.coupon,
                  });
                },
              },
            });
          },
        },
        function (e) {
          e.O(0, [993], function () {
            return 'nwgJ', e((e.s = 'nwgJ'));
          }),
            e.O();
        },
      ]);
  },
  {
    isPage: false,
    isComponent: true,
    currentFile:
      'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponGoodsDialog/selectList/selectList.js',
  }
);
require('E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponGoodsDialog/selectList/selectList.js');
__wxRoute =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponTag/couponTag';
__wxRouteBegin = true;
__wxAppCurrentFile__ =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponTag/couponTag.js';
define(
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponTag/couponTag.js',
  function (
    require,
    module,
    exports,
    window,
    document,
    frames,
    self,
    location,
    navigator,
    localStorage,
    history,
    Caches,
    screen,
    alert,
    confirm,
    prompt,
    XMLHttpRequest,
    WebSocket,
    Reporter,
    webkit,
    WeixinJSCore
  ) {
    'use strict';
    var t = require('../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/createForOfIteratorHelper'),
      e = require('../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/toConsumableArray'),
      i = require('../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/regeneratorRuntime');
    require('../mor.i.js'),
      (wx.mor_modules_c__wosai_mp_membership_coupon_emenu_ =
        wx.mor_modules_c__wosai_mp_membership_coupon_emenu_ || []).push([
        [303],
        {
          K5Aa: function (a, o, n, s) {
            var r = n('67lL'),
              u = n('IBG8'),
              c = n('AJKs'),
              p = n('W7pZ'),
              d = n('ReZV'),
              h = n('oTdL'),
              l = n('qWdG'),
              v = n('7ceg');
            n('VZVh');
            var m = function (t) {
                if (!t) return [];
                var e = t.textTemplate,
                  i = function (e) {
                    return (function (t, e) {
                      return t.replace(/(\w+)/g, function (t, i) {
                        return Object.prototype.hasOwnProperty.call(e, i)
                          ? (0, p.j3)(e[i], 0)
                          : '';
                      });
                    })(e, t);
                  },
                  a = Number(t.allUserCouponAmount) > 0,
                  o = Number(t.newUserCouponAmount) > 0,
                  n = '';
                if (a && o) n += ''.concat(i(e[0]), '，').concat(i(e[2]));
                else if (a) n += i(e[0]);
                else {
                  if (!o) return [];
                  n += i(e[1]);
                }
                return [
                  { id: 'superActivity', text: n, type: 'superActivity' },
                ];
              },
              y = n('HAQM'),
              f = { couponTag_receive: '领取', couponTag_snapUp: '抢购' },
              C = function (t, e, i) {
                return new Promise(function (a, o) {
                  var n = function (t) {
                      try {
                        r(i.next(t));
                      } catch (t) {
                        o(t);
                      }
                    },
                    s = function (t) {
                      try {
                        r(i.throw(t));
                      } catch (t) {
                        o(t);
                      }
                    },
                    r = function (t) {
                      return t.done
                        ? a(t.value)
                        : Promise.resolve(t.value).then(n, s);
                    };
                  r((i = i.apply(t, e)).next());
                });
              };
            (0, r.e)({
              options: { externalClasses: !0 },
              externalClasses: ['custom-class'],
              properties: {
                mpBridge: { type: Object, value: {} },
                storeId: { value: '', type: String },
                theme: { type: Object, value: {} },
                activities: {
                  value: {
                    cardDiscounts: [],
                    combinedActivities: [],
                    goodsV2Coupons: [],
                  },
                  type: Object,
                },
              },
              data: {
                priceBreakCouponActivity: null,
                combinedCouponActivity: null,
                goodsCoupon: null,
                superActivity: null,
                translatedValue: {},
                isReady: !1,
                visibleCoupons: {
                  priceBreakCouponActivity: !1,
                  combinedCouponActivity: !1,
                  goodsCoupon: !1,
                  superActivity: !1,
                },
                superActivitySns: [],
              },
              observers: {
                'isReady, activities': function (t, e) {
                  t && e && this.fetchInitData();
                },
              },
              behaviors: [d.Z],
              lifetimes: {
                ready: function () {
                  return C(
                    this,
                    null,
                    i().mark(function t() {
                      var e,
                        a = this;
                      return i().wrap(
                        function (t) {
                          for (;;)
                            switch ((t.prev = t.next)) {
                              case 0:
                                (0, l.u)(this.data.mpBridge, f)
                                  .then(function (t) {
                                    a.setData({ translatedValue: t });
                                  })
                                  .catch(v.O),
                                  this.setData({ isReady: !0 }),
                                  (e = function () {
                                    a.data.priceBreakCouponActivity &&
                                      a._track(
                                        'MKMPPageDisplay',
                                        {
                                          show_name: '顶部店内领券',
                                          page_name: '点单首页',
                                        },
                                        [a.sensorWithStoreInfo(a.data.storeId)]
                                      ),
                                      a.data.combinedCouponActivity &&
                                        a._track(
                                          'MKMPPageDisplay',
                                          {
                                            show_name: '顶部券包抢购',
                                            page_name: '点单首页',
                                          },
                                          [
                                            a.sensorWithStoreInfo(
                                              a.data.storeId
                                            ),
                                          ]
                                        );
                                  }),
                                  this.data.mpBridge.on.page.show(e),
                                  (this.offPageShow = function () {
                                    return a.data.mpBridge.off.page.show(e);
                                  });
                              case 3:
                              case 'end':
                                return t.stop();
                            }
                        },
                        t,
                        this
                      );
                    })
                  );
                },
                detached: function () {
                  var t;
                  null == (t = this.offPageShow) || t.call(this);
                },
              },
              methods: {
                fetchInitData: function () {
                  return C(
                    this,
                    null,
                    i().mark(function t() {
                      var a, o, n, s, r, u, d, h, l;
                      return i().wrap(
                        function (t) {
                          for (;;)
                            switch ((t.prev = t.next)) {
                              case 0:
                                return (
                                  (t.prev = 0),
                                  (s =
                                    ((null == (a = this.data.activities)
                                      ? void 0
                                      : a.combinedActivities) &&
                                      this.data.activities
                                        .combinedActivities[0]) ||
                                    null),
                                  (r =
                                    (null ==
                                    (n =
                                      null == (o = this.data.activities)
                                        ? void 0
                                        : o.cardDiscounts)
                                      ? void 0
                                      : n.filter(function (t) {
                                          return !t.payAmountLimit;
                                        })) || null),
                                  (u =
                                    null == r
                                      ? void 0
                                      : r
                                          .filter(function (t) {
                                            return 5 === t.discountType;
                                          })
                                          .sort(function (t, e) {
                                            return e.discount - t.discount;
                                          })),
                                  (d =
                                    null == r
                                      ? void 0
                                      : r
                                          .filter(function (t) {
                                            return 4 === t.discountType;
                                          })
                                          .sort(function (t, e) {
                                            return e.discount - t.discount;
                                          })),
                                  (h = [].concat(
                                    e((0, c.mn)(u || null)),
                                    e((0, c.mn)(d || null))
                                  )),
                                  (l =
                                    this.data.activities.goodsV2Coupons &&
                                    this.data.activities.goodsV2Coupons.length
                                      ? this.data.activities.goodsV2Coupons[0]
                                      : null),
                                  (t.next = 4),
                                  this.queryStoreSuperActivityTag()
                                );
                              case 4:
                                if (
                                  (this.setData({
                                    priceBreakCouponActivity: h[0] || null,
                                    combinedCouponActivity: (
                                      null == s ? void 0 : s.id
                                    )
                                      ? { priceFormat: (0, p.j3)(s.price) }
                                      : null,
                                    goodsCoupon:
                                      this.data.activities.goodsV2Coupons &&
                                      this.data.activities.goodsV2Coupons.length
                                        ? this.data.activities.goodsV2Coupons[0]
                                        : null,
                                  }),
                                  this.calculateVisibleCoupons(),
                                  (null == r ? void 0 : r.length) &&
                                    this._track(
                                      'MKMPPageDisplay',
                                      {
                                        show_name: '顶部店内领券',
                                        page_name: '点单首页',
                                      },
                                      [
                                        this.sensorWithStoreInfo(
                                          this.data.storeId
                                        ),
                                      ]
                                    ),
                                  (null == s ? void 0 : s.id) &&
                                    this._track(
                                      'MKMPPageDisplay',
                                      {
                                        show_name: '顶部券包抢购',
                                        page_name: '点单首页',
                                      },
                                      [
                                        this.sensorWithStoreInfo(
                                          this.data.storeId
                                        ),
                                      ]
                                    ),
                                  this.data.superActivity &&
                                    this._track(
                                      'MKMPPageDisplay',
                                      {
                                        show_name: '顶部超值秒省',
                                        page_name: '点单首页',
                                      },
                                      [
                                        this.sensorWithStoreInfo(
                                          this.data.storeId
                                        ),
                                      ]
                                    ),
                                  !(
                                    (null == r ? void 0 : r.length) ||
                                    (null == s ? void 0 : s.id) ||
                                    l ||
                                    this.data.superActivity
                                  ))
                                ) {
                                  t.next = 11;
                                  break;
                                }
                                return t.abrupt(
                                  'return',
                                  void this.triggerEvent('show')
                                );
                              case 11:
                                this.triggerEvent('hidden'), (t.next = 16);
                                break;
                              case 14:
                                (t.prev = 14), (t.t0 = t.catch(0));
                              case 16:
                              case 'end':
                                return t.stop();
                            }
                        },
                        t,
                        this,
                        [[0, 14]]
                      );
                    })
                  );
                },
                onClickCouponFree: function () {
                  var t = this;
                  this.data.mpBridge.navigateTo({
                    path: u.lG.COUPON_ACTIVITIES,
                    query: {
                      storeId: this.data.storeId,
                      hasSuperActivity: !!this.data.superActivity,
                      superActivitySns: this.data.superActivitySns.join(','),
                    },
                    success: function (e) {
                      e.eventChannel.emit('onAcceptData', {
                        theme: t.data.theme,
                      });
                    },
                  }),
                    this._track(
                      'MKMPPageClick',
                      { click_name: '顶部店内领券', page_name: '点单首页' },
                      [this.sensorWithStoreInfo(this.data.storeId)]
                    );
                },
                onClickCouponCombine: function () {
                  this.data.mpBridge.navigateTo({
                    path: u.lG.COUPON_COMBINE,
                    query: {
                      storeId: this.data.storeId,
                      sqbPayPath: h.Lg.BUY_COUPON_E_MENU_HOME,
                    },
                  }),
                    this._track(
                      'MKMPPageClick',
                      { click_name: '顶部券包抢购', page_name: '点单首页' },
                      [this.sensorWithStoreInfo(this.data.storeId)]
                    );
                },
                onClickCouponGoods: function () {
                  var t = this;
                  this.data.mpBridge.navigateTo({
                    path: u.lG.COUPON_ACTIVITIES,
                    query: {
                      storeId: this.data.storeId,
                      hasSuperActivity: !!this.data.superActivity,
                      superActivitySns: this.data.superActivitySns.join(','),
                    },
                    success: function (e) {
                      e.eventChannel.emit('onAcceptData', {
                        theme: t.data.theme,
                      });
                    },
                  });
                },
                onClickCouponSuperActivity: function () {
                  var t = this;
                  this.data.mpBridge.navigateTo({
                    path: u.lG.COUPON_ACTIVITIES,
                    query: {
                      storeId: this.data.storeId,
                      scene: 'superActivity',
                      superActivitySns: this.data.superActivitySns.join(','),
                    },
                    success: function (e) {
                      e.eventChannel.emit('onAcceptData', {
                        theme: t.data.theme,
                      });
                    },
                  }),
                    this._track(
                      'MKMPPageClick',
                      { click_name: '顶部超值秒省', page_name: '点单首页' },
                      [this.sensorWithStoreInfo(this.data.storeId)]
                    );
                },
                calculateVisibleCoupons: function () {
                  var e,
                    i = [
                      {
                        key: 'superActivity',
                        hasData: !!this.data.superActivity,
                        priority: 1,
                        estimatedWidth:
                          this.estimateCouponWidth('superActivity'),
                      },
                      {
                        key: 'priceBreakCouponActivity',
                        hasData: !!this.data.priceBreakCouponActivity,
                        priority: 2,
                        estimatedWidth: this.estimateCouponWidth(
                          'priceBreakCouponActivity'
                        ),
                      },
                      {
                        key: 'combinedCouponActivity',
                        hasData: !!this.data.combinedCouponActivity,
                        priority: 3,
                        estimatedWidth: this.estimateCouponWidth(
                          'combinedCouponActivity'
                        ),
                      },
                      {
                        key: 'goodsCoupon',
                        hasData: !!this.data.goodsCoupon,
                        priority: 4,
                        estimatedWidth: this.estimateCouponWidth('goodsCoupon'),
                      },
                    ]
                      .filter(function (t) {
                        return t.hasData;
                      })
                      .sort(function (t, e) {
                        return t.priority - e.priority;
                      }),
                    a = 0,
                    o = {
                      superActivity: !1,
                      priceBreakCouponActivity: !1,
                      combinedCouponActivity: !1,
                      goodsCoupon: !1,
                    },
                    n = t(i);
                  try {
                    for (n.s(); !(e = n.n()).done; ) {
                      var s = e.value,
                        r = a + s.estimatedWidth + 16;
                      if (r <= 626) (o[s.key] = !0), (a = r);
                      else {
                        if (!(r - 16 <= 626)) break;
                        (o[s.key] = !0), (a = r - 16);
                      }
                    }
                  } catch (t) {
                    n.e(t);
                  } finally {
                    n.f();
                  }
                  this.setData({ visibleCoupons: o });
                },
                estimateCouponWidth: function (t) {
                  var e, i, a, o;
                  switch (t) {
                    case 'superActivity':
                      if (!this.data.superActivity) return 0;
                      var n =
                        (null == (e = this.data.superActivity)
                          ? void 0
                          : e.text) || '';
                      return 98 + Math.min(20 * n.length, 120) + 64 + 16;
                    case 'priceBreakCouponActivity':
                      return 5 ===
                        (null == (i = this.data.priceBreakCouponActivity)
                          ? void 0
                          : i.discountType)
                        ? 264
                        : 4 ===
                          (null == (a = this.data.priceBreakCouponActivity)
                            ? void 0
                            : a.discountType)
                        ? 216
                        : 100;
                    case 'combinedCouponActivity':
                      return 160;
                    case 'goodsCoupon':
                      var s =
                        (null == (o = this.data.goodsCoupon)
                          ? void 0
                          : o.name) || '';
                      return Math.min(16 * s.length, 80) + 20 + 32 + 64 + 16;
                    default:
                      return 100;
                  }
                },
                queryStoreSuperActivityTag: function () {
                  var t,
                    e,
                    i = this;
                  return ((t = this.data.mpBridge.request),
                  (e = { storeId: this.data.storeId }),
                  (0, y.ZP)(t)({
                    method: 'POST',
                    url: '/campus-home/queryStoreSuperActivityTag',
                    data: e,
                  }))
                    .then(function (t) {
                      t.data &&
                        i.setData({
                          superActivitySns: t.data.activitySns,
                          superActivity: m(t.data)[0],
                        });
                    })
                    .catch(function () {});
                },
              },
            });
          },
          UQMm: function (t, e, i, a) {
            t.exports = require('query-string');
          },
        },
        function (t) {
          t.O(0, [993, 986], function () {
            return 'K5Aa', t((t.s = 'K5Aa'));
          }),
            t.O();
        },
      ]);
  },
  {
    isPage: false,
    isComponent: true,
    currentFile:
      'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponTag/couponTag.js',
  }
);
require('E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/couponTag/couponTag.js');
__wxRoute =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/pdir/pdir/components/couponRuleDialog/couponRuleDialog';
__wxRouteBegin = true;
__wxAppCurrentFile__ =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/pdir/pdir/components/couponRuleDialog/couponRuleDialog.js';
define(
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/pdir/pdir/components/couponRuleDialog/couponRuleDialog.js',
  function (
    require,
    module,
    exports,
    window,
    document,
    frames,
    self,
    location,
    navigator,
    localStorage,
    history,
    Caches,
    screen,
    alert,
    confirm,
    prompt,
    XMLHttpRequest,
    WebSocket,
    Reporter,
    webkit,
    WeixinJSCore
  ) {
    'use strict';
    require('../../../../mor.i.js'),
      (wx.mor_modules_c__wosai_mp_membership_coupon_emenu_ =
        wx.mor_modules_c__wosai_mp_membership_coupon_emenu_ || []).push([
        [234],
        {
          '5EOT': function (e, t, s, i) {
            var o = s('67lL'),
              a = s('AJKs'),
              n = s('Wvvs');
            (0, o.e)({
              options: { externalClasses: !0 },
              externalClasses: ['custom-class'],
              properties: {
                coupon: {
                  value: {},
                  type: Object,
                  observer: function (e) {
                    e &&
                      Object.keys(e).length > 0 &&
                      this.setData({ visible: !0, dialog: (0, a.QB)(e) });
                  },
                },
                theme: {
                  value: {},
                  type: Object,
                  observer: function (e) {
                    e &&
                      Object.keys(e).length > 0 &&
                      this.setData({ themeStyle: (0, n.N)(e) });
                  },
                },
              },
              data: {
                visible: !1,
                themeStyle: '',
                dialog: {
                  bizType: 1,
                  bizTypeFormatted: '-',
                  canUseStores: '-',
                  isEffectiveSkuList: !0,
                  canUseGoods: '-',
                  effectiveOrderTypes: [''],
                  effectiveOrderTypesFormatted: '-',
                  availableCycle: '',
                  availableCount: '',
                },
              },
              lifetimes: { ready: function () {} },
              methods: {
                onClose: function () {
                  this.setData({ visible: !1 }),
                    this.triggerEvent('onClose', {});
                },
              },
            });
          },
        },
        function (e) {
          e.O(0, [993, 986], function () {
            return '5EOT', e((e.s = '5EOT'));
          }),
            e.O();
        },
      ]);
  },
  {
    isPage: false,
    isComponent: true,
    currentFile:
      'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/pdir/pdir/components/couponRuleDialog/couponRuleDialog.js',
  }
);
require('E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/pdir/pdir/components/couponRuleDialog/couponRuleDialog.js');
__wxRoute =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/pdir/pdir/components/loading/loading';
__wxRouteBegin = true;
__wxAppCurrentFile__ =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/pdir/pdir/components/loading/loading.js';
define(
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/pdir/pdir/components/loading/loading.js',
  function (
    require,
    module,
    exports,
    window,
    document,
    frames,
    self,
    location,
    navigator,
    localStorage,
    history,
    Caches,
    screen,
    alert,
    confirm,
    prompt,
    XMLHttpRequest,
    WebSocket,
    Reporter,
    webkit,
    WeixinJSCore
  ) {
    'use strict';
    require('../../../../mor.i.js'),
      (wx.mor_modules_c__wosai_mp_membership_coupon_emenu_ =
        wx.mor_modules_c__wosai_mp_membership_coupon_emenu_ || []).push([
        [405],
        {
          dVJi: function (e, o, _, i) {
            (0, _('67lL').e)({
              properties: { global: { type: Boolean, value: !0 } },
              data: {},
              methods: {},
            });
          },
        },
        function (e) {
          e.O(0, [993], function () {
            return 'dVJi', e((e.s = 'dVJi'));
          }),
            e.O();
        },
      ]);
  },
  {
    isPage: false,
    isComponent: true,
    currentFile:
      'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/pdir/pdir/components/loading/loading.js',
  }
);
require('E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/pdir/pdir/components/loading/loading.js');
__wxRoute =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/pdir/pdir/components/userAvatar/userAvatar';
__wxRouteBegin = true;
__wxAppCurrentFile__ =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/pdir/pdir/components/userAvatar/userAvatar.js';
define(
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/pdir/pdir/components/userAvatar/userAvatar.js',
  function (
    require,
    module,
    exports,
    window,
    document,
    frames,
    self,
    location,
    navigator,
    localStorage,
    history,
    Caches,
    screen,
    alert,
    confirm,
    prompt,
    XMLHttpRequest,
    WebSocket,
    Reporter,
    webkit,
    WeixinJSCore
  ) {
    'use strict';
    require('../../../../mor.i.js'),
      (wx.mor_modules_c__wosai_mp_membership_coupon_emenu_ =
        wx.mor_modules_c__wosai_mp_membership_coupon_emenu_ || []).push([
        [626],
        {
          '+jVU': function (a, t, e, r) {
            (0, e('67lL').e)({
              options: { virtualHost: !0 },
              externalClasses: ['class', 'default-class'],
              properties: {
                avatarUrl: { value: '', type: String },
                avatarClass: { value: '', type: String },
                avatarStyle: { value: '', type: String },
                defaultAvatarClass: { value: '', type: String },
                defaultAvatarStyle: { value: '', type: String },
              },
              data: { isAvatarExpired: !0 },
              methods: {
                onAvatarLoaded: function (a) {
                  this.setData({ isAvatarExpired: 120 === a.detail.width });
                },
              },
            });
          },
        },
        function (a) {
          a.O(0, [993], function () {
            return '+jVU', a((a.s = '+jVU'));
          }),
            a.O();
        },
      ]);
  },
  {
    isPage: false,
    isComponent: true,
    currentFile:
      'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/pdir/pdir/components/userAvatar/userAvatar.js',
  }
);
require('E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/pdir/pdir/components/userAvatar/userAvatar.js');
__wxRoute =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/components/userData/userData';
__wxRouteBegin = true;
__wxAppCurrentFile__ =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/components/userData/userData.js';
define(
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/components/userData/userData.js',
  function (
    require,
    module,
    exports,
    window,
    document,
    frames,
    self,
    location,
    navigator,
    localStorage,
    history,
    Caches,
    screen,
    alert,
    confirm,
    prompt,
    XMLHttpRequest,
    WebSocket,
    Reporter,
    webkit,
    WeixinJSCore
  ) {
    'use strict';
    require('../../../mor.i.js'),
      (wx.mor_modules_c__wosai_mp_membership_coupon_emenu_ =
        wx.mor_modules_c__wosai_mp_membership_coupon_emenu_ || []).push([
        [745],
        {
          cnAq: function (t, e, o, n) {
            (0, o('67lL').e)({
              properties: {
                userAssets: { type: Object, value: {} },
                translatedValue: Object,
                isGroupMealMerchant: { type: Boolean, value: !1 },
              },
              methods: {
                toStoredAccount: function () {
                  this.triggerEvent('toStoredAccount', {});
                },
                toStoredPay: function () {
                  this.triggerEvent('toStoredPay', {});
                },
                toMemberAccount: function () {
                  this.triggerEvent('toMemberAccount', {});
                },
                toMemberCode: function () {
                  this.triggerEvent('toMemberCode', {});
                },
                toCoupons: function () {
                  this.triggerEvent('toCoupons', {});
                },
                toMemberPointsDetail: function () {
                  this.triggerEvent('toMemberPointsDetail', {});
                },
              },
            });
          },
        },
        function (t) {
          t.O(0, [993], function () {
            return 'cnAq', t((t.s = 'cnAq'));
          }),
            t.O();
        },
      ]);
  },
  {
    isPage: false,
    isComponent: true,
    currentFile:
      'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/components/userData/userData.js',
  }
);
require('E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/components/userData/userData.js');
__wxRoute =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/components/userInfo/userInfo';
__wxRouteBegin = true;
__wxAppCurrentFile__ =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/components/userInfo/userInfo.js';
define(
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/components/userInfo/userInfo.js',
  function (
    require,
    module,
    exports,
    window,
    document,
    frames,
    self,
    location,
    navigator,
    localStorage,
    history,
    Caches,
    screen,
    alert,
    confirm,
    prompt,
    XMLHttpRequest,
    WebSocket,
    Reporter,
    webkit,
    WeixinJSCore
  ) {
    'use strict';
    require('../../../mor.i.js'),
      (wx.mor_modules_c__wosai_mp_membership_coupon_emenu_ =
        wx.mor_modules_c__wosai_mp_membership_coupon_emenu_ || []).push([
        [263],
        {
          bXIq: function (e, o, _, u) {
            (0, _('67lL').e)({
              properties: {
                userInfo: { type: Object, value: {} },
                isMember: { type: Boolean, value: !1 },
              },
            });
          },
        },
        function (e) {
          e.O(0, [993], function () {
            return 'bXIq', e((e.s = 'bXIq'));
          }),
            e.O();
        },
      ]);
  },
  {
    isPage: false,
    isComponent: true,
    currentFile:
      'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/components/userInfo/userInfo.js',
  }
);
require('E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/components/userInfo/userInfo.js');
__wxRoute =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/storeMemberInfoCard';
__wxRouteBegin = true;
__wxAppCurrentFile__ =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/storeMemberInfoCard.js';
define(
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/storeMemberInfoCard.js',
  function (
    require,
    module,
    exports,
    window,
    document,
    frames,
    self,
    location,
    navigator,
    localStorage,
    history,
    Caches,
    screen,
    alert,
    confirm,
    prompt,
    XMLHttpRequest,
    WebSocket,
    Reporter,
    webkit,
    WeixinJSCore
  ) {
    'use strict';
    var e = require('../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/defineProperty'),
      t = require('../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/slicedToArray'),
      r = require('../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/regeneratorRuntime'),
      n = require('../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/createForOfIteratorHelper');
    require('../mor.i.js'),
      (wx.mor_modules_c__wosai_mp_membership_coupon_emenu_ =
        wx.mor_modules_c__wosai_mp_membership_coupon_emenu_ || []).push([
        [998],
        {
          fHCr: function (a, s, i, o) {
            var u,
              c = i('67lL'),
              d = i('aWeW'),
              h = i('ReZV'),
              m = i('IBG8'),
              l = i('YP4i'),
              p = i('dYob'),
              f = i('EGxY'),
              b = i('7ceg'),
              I = i('U+G2'),
              g = i('1zzm'),
              _ = i('oTdL'),
              E = i('Cp0A'),
              M = i('qWdG'),
              v = i('Wvvs'),
              T = i('VZVh'),
              C = i('aW4p'),
              S = i('m+zN'),
              B = i('W7pZ'),
              x = i('FGcz'),
              N = Object.defineProperty,
              O = Object.getOwnPropertySymbols,
              y = Object.prototype.hasOwnProperty,
              k = Object.prototype.propertyIsEnumerable,
              P = function (e, t, r) {
                return t in e
                  ? N(e, t, {
                      enumerable: !0,
                      configurable: !0,
                      writable: !0,
                      value: r,
                    })
                  : (e[t] = r);
              },
              A = function (e, t) {
                for (var r in t || (t = {})) y.call(t, r) && P(e, r, t[r]);
                if (O) {
                  var a,
                    s = n(O(t));
                  try {
                    for (s.s(); !(a = s.n()).done; ) {
                      r = a.value;
                      k.call(t, r) && P(e, r, t[r]);
                    }
                  } catch (e) {
                    s.e(e);
                  } finally {
                    s.f();
                  }
                }
                return e;
              },
              w =
                (((u = w || {}).MEMBER = 'MEMBER'),
                (u.NO_ACTIVITY_NOT_MEMBER_NO_ASSETS =
                  'NO_ACTIVITY_NOT_MEMBER_NO_ASSETS'),
                (u.NO_ACTIVITY_NOT_MEMBER_ASSETS =
                  'NO_ACTIVITY_NOT_MEMBER_ASSETS'),
                (u.ACTIVITY_NOT_MEMBER_NO_ASSETS =
                  'ACTIVITY_NOT_MEMBER_NO_ASSETS'),
                (u.ACTIVITY_NOT_MEMBER_ASSETS = 'ACTIVITY_NOT_MEMBER_ASSETS'),
                (u.ACTIVITY_MEMBER_CLOSED_NO_ASSETS =
                  'ACTIVITY_MEMBER_CLOSED_NO_ASSETS'),
                (u.ACTIVITY_MEMBER_CLOSED_ASSETS =
                  'ACTIVITY_MEMBER_CLOSED_ASSETS'),
                (u.STORED_ACTIVITY = 'STORED_ACTIVITY'),
                u),
              D = function (e) {
                var t = e.storedCard,
                  r = e.membershipCards,
                  n = e.couponNum;
                return Boolean(
                  (null == t ? void 0 : t.storeId) ||
                    (null == r ? void 0 : r.length) ||
                    n
                );
              },
              R = {
                storeMemberInfoCard_beAMemberTip: '成为会员独享丰富权益',
                storeMemberInfoCard_beAMember: '加入会员',
                storeMemberInfoCard_viewDetails: '查看特权',
                storeMemberInfoCard_registerMember: '注册成为会员享受会员权益',
                storeMemberInfoCard_register: '立即注册',
                storeMemberInfoCard_rechargeDiscount: '充值有优惠',
                storeMemberInfoCard_recharge: '立即充值',
                storeMemberInfoCard_stored: '余额',
                storeMemberInfoCard_rightsCard: '权益卡',
                storeMemberInfoCard_coupons: '优惠券',
                storeMemberInfoCard_code: '储值码',
                storeMemberInfoCard_membershipCode: '会员码',
                storeMemberInfoCard_points: '积分',
              },
              V = {
                key: 'storeMemberInfoCard_daysWithYou',
                options: {
                  defaultValue: '我们陪伴您的第{{count}}天',
                  ordinal: !0,
                },
              },
              q = Object.defineProperty,
              L = Object.defineProperties,
              U = Object.getOwnPropertyDescriptors,
              Y = Object.getOwnPropertySymbols,
              W = Object.prototype.hasOwnProperty,
              G = Object.prototype.propertyIsEnumerable,
              j = function (e, t, r) {
                return t in e
                  ? q(e, t, {
                      enumerable: !0,
                      configurable: !0,
                      writable: !0,
                      value: r,
                    })
                  : (e[t] = r);
              },
              H = function (e, t) {
                for (var r in t || (t = {})) W.call(t, r) && j(e, r, t[r]);
                if (Y) {
                  var a,
                    s = n(Y(t));
                  try {
                    for (s.s(); !(a = s.n()).done; ) {
                      r = a.value;
                      G.call(t, r) && j(e, r, t[r]);
                    }
                  } catch (e) {
                    s.e(e);
                  } finally {
                    s.f();
                  }
                }
                return e;
              },
              Q = function (e, t) {
                return L(e, U(t));
              },
              F = function (e, t, r) {
                return new Promise(function (n, a) {
                  var s = function (e) {
                      try {
                        o(r.next(e));
                      } catch (e) {
                        a(e);
                      }
                    },
                    i = function (e) {
                      try {
                        o(r.throw(e));
                      } catch (e) {
                        a(e);
                      }
                    },
                    o = function (e) {
                      return e.done
                        ? n(e.value)
                        : Promise.resolve(e.value).then(s, i);
                    };
                  o((r = r.apply(e, t)).next());
                });
              },
              Z = null;
            (0, c.e)({
              options: { externalClasses: !0 },
              externalClasses: ['custom-class'],
              properties: {
                mpBridge: { value: {}, type: Object },
                storeId: {
                  value: '',
                  type: String,
                  observer: function (e, t) {
                    e &&
                      t &&
                      e !== t &&
                      (this.setData({ storeIdInner: e }),
                      this.fetchInitDataWithDebounce());
                  },
                },
                store: { value: { storeId: '', storeName: '' }, type: Object },
                theme: {
                  type: Object,
                  value: { components: [] },
                  observer: function (e) {
                    e.components &&
                      this.setData({
                        themeStyle: (0, v.N)(e, v.h.STORE_MEMBER_INFO_CARD),
                      });
                  },
                },
              },
              data: {
                storeIdInner: '',
                classPrefix: 'store-member-info-card',
                themeStyle: '',
                isLogin: !1,
                authTarget: { name: 'storeMemberInfoCard' },
                loading: !1,
                phoneNumber: '',
                isMinniRuleOpen: !1,
                memberInfo: null,
                banner: { type: w.NO_ACTIVITY_NOT_MEMBER_NO_ASSETS },
                memberDays: 0,
                userInfo: null,
                membershipCards: [],
                needAuthPrivacyList: [],
                storeInfo: null,
                translatedValue: {},
                prevSwitchAccountPhoneNumber: '',
                isGroupMealMerchant: !1,
              },
              behaviors: [h.Z, C.Z],
              lifetimes: {
                ready: function () {
                  var e = this;
                  (0, M.u)(this.data.mpBridge, R)
                    .then(function (t) {
                      e.setData({
                        translatedValue: H(H({}, e.data.translatedValue), t),
                      });
                    })
                    .catch(b.O),
                    this.onWxpayCouponUse();
                  var t = function () {
                    e.data.storeIdInner && e.fetchInitDataWithDebounce(),
                      e.data.prevSwitchAccountPhoneNumber &&
                        e.data.mpBridge
                          .getPhoneNumber()
                          .then(function (t) {
                            (null == t ? void 0 : t.phoneNumber) &&
                              t.phoneNumber !==
                                e.data.prevSwitchAccountPhoneNumber &&
                              e.onWxpayCouponUse(),
                              e.setData({ prevSwitchAccountPhoneNumber: '' });
                          })
                          .catch(function () {});
                  };
                  this.data.mpBridge.on.page.show(t),
                    (this.offPageShow = function () {
                      return e.data.mpBridge.off.page.show(t);
                    });
                },
              },
              attached: function () {
                return F(
                  this,
                  null,
                  r().mark(function e() {
                    var t;
                    return r().wrap(
                      function (e) {
                        for (;;)
                          switch ((e.prev = e.next)) {
                            case 0:
                              if (
                                this.data.storeId ||
                                this.data.store.storeId
                              ) {
                                e.next = 2;
                                break;
                              }
                              return e.abrupt('return');
                            case 2:
                              return (
                                this.setData({
                                  storeIdInner:
                                    this.data.storeId ||
                                    this.data.store.storeId,
                                }),
                                (e.next = 5),
                                this.data.mpBridge.isLogin().catch(function () {
                                  return !1;
                                })
                              );
                            case 5:
                              (t = e.sent),
                                this.fetchInitData(),
                                !t &&
                                  I.ZP.isSQB(this.data.mpBridge) &&
                                  (Z = this.authLoginSubscribe());
                            case 7:
                            case 'end':
                              return e.stop();
                          }
                      },
                      e,
                      this
                    );
                  })
                );
              },
              detached: function () {
                var e;
                Z && (Z(), (Z = null)),
                  null == (e = this.offPageShow) || e.call(this);
              },
              methods: {
                authLoginSubscribe: function () {
                  var e = this,
                    t = function (t) {
                      return F(
                        e,
                        null,
                        r().mark(function e() {
                          var n;
                          return r().wrap(
                            function (e) {
                              for (;;)
                                switch ((e.prev = e.next)) {
                                  case 0:
                                    if (
                                      !t.target ||
                                      t.target.name !==
                                        this.data.authTarget.name
                                    ) {
                                      e.next = 2;
                                      break;
                                    }
                                    return e.abrupt('return');
                                  case 2:
                                    return (
                                      (e.next = 4),
                                      this.data.mpBridge
                                        .getUserInfo()
                                        .catch(function () {})
                                    );
                                  case 4:
                                    if (((e.t0 = e.sent), e.t0)) {
                                      e.next = 7;
                                      break;
                                    }
                                    e.t0 = {};
                                  case 7:
                                    (n = e.t0),
                                      this.setData({
                                        isLogin: !0,
                                        userInfo: n,
                                      }),
                                      this.fetchInitData();
                                  case 9:
                                  case 'end':
                                    return e.stop();
                                }
                            },
                            e,
                            this
                          );
                        })
                      );
                    };
                  return (
                    this.data.mpBridge.observers.authLogin.subscribe(t),
                    function () {
                      e.data.mpBridge.observers.authLogin.unsubscribe(t);
                    }
                  );
                },
                fetchInitDataWithDebounce: (0, T.Ds)(function (e) {
                  this.fetchInitData(e);
                }, 300),
                fetchInitData: function (n) {
                  return F(
                    this,
                    null,
                    r().mark(function a() {
                      var s,
                        i,
                        o,
                        u,
                        c,
                        h,
                        m,
                        b,
                        I,
                        _,
                        v,
                        T,
                        C,
                        N,
                        O,
                        y,
                        k,
                        P,
                        w,
                        R,
                        q,
                        L,
                        U,
                        Y,
                        W,
                        G,
                        j;
                      return r().wrap(
                        function (r) {
                          for (;;)
                            switch ((r.prev = r.next)) {
                              case 0:
                                return (
                                  (b = Date.now()),
                                  (this.cancelToken = b),
                                  (r.prev = 2),
                                  (r.next = 5),
                                  this.data.mpBridge
                                    .isLogin()
                                    .catch(function () {
                                      return !1;
                                    })
                                );
                              case 5:
                                return (
                                  (I = r.sent),
                                  (r.next = 8),
                                  this.data.mpBridge
                                    .getUserInfo()
                                    .catch(function () {})
                                );
                              case 8:
                                if (((r.t0 = r.sent), r.t0)) {
                                  r.next = 11;
                                  break;
                                }
                                r.t0 = {};
                              case 11:
                                return (
                                  (_ = r.t0),
                                  this.setData({
                                    isLogin: I,
                                    userInfo:
                                      null != (s = this.data.userInfo) ? s : _,
                                    loading: !0,
                                  }),
                                  (r.next = 15),
                                  Promise.all([
                                    (0, l.dv)(this.data.mpBridge.request, {
                                      storeId: this.data.storeIdInner,
                                    }),
                                    (0, S.cB)(this.data.mpBridge.request, {
                                      storeId: this.data.storeIdInner,
                                    }),
                                  ])
                                );
                              case 15:
                                if (
                                  ((v = r.sent),
                                  (T = t(v, 2)),
                                  (C = T[0]),
                                  (N = T[1]),
                                  this.cancelToken === b)
                                ) {
                                  r.next = 21;
                                  break;
                                }
                                return r.abrupt('return');
                              case 21:
                                if (C.data || N.data) {
                                  r.next = 23;
                                  break;
                                }
                                return r.abrupt(
                                  'return',
                                  (this.setData({ loading: !1 }),
                                  void this.triggerEvent('hidden'))
                                );
                              case 23:
                                return (
                                  (r.next = 25),
                                  Promise.all([
                                    (0, l.aM)(this.data.mpBridge.request, {
                                      storeId: this.data.storeIdInner,
                                    }),
                                    (0, f.s_)(this.data.mpBridge.request, {
                                      storeId: this.data.storeIdInner,
                                    }),
                                    (0, p._S)(this.data.mpBridge.request, {
                                      storeId: this.data.storeIdInner,
                                    }),
                                    (0, E.bk)(this.data.mpBridge.request, {
                                      storeId: this.data.storeIdInner,
                                      queryType: 'MERCHANT',
                                      withInterest: !1,
                                    }),
                                    (0, d.ys)(this.data.mpBridge.request, {
                                      storeId: this.data.storeIdInner,
                                    }),
                                  ])
                                );
                              case 25:
                                if (
                                  ((O = r.sent),
                                  (y = t(O, 5)),
                                  (k = y[0]),
                                  (P = y[1]),
                                  (w = y[2]),
                                  (R = y[3]),
                                  (q = y[4]),
                                  this.cancelToken === b)
                                ) {
                                  r.next = 34;
                                  break;
                                }
                                return r.abrupt('return');
                              case 34:
                                if (
                                  ((L = (function (t) {
                                    var r,
                                      n = t.isMinniRuleOpen,
                                      a = t.memberInfo,
                                      s = t.storedCard,
                                      i = t.membershipCards,
                                      o = t.couponNum,
                                      u = t.storedActivity,
                                      c = [
                                        {
                                          key: 'balanceFormatted',
                                          value:
                                            (null == s ? void 0 : s.balance) ||
                                            0 ===
                                              (null == s ? void 0 : s.balance)
                                              ? (0, B.j3)(s.balance)
                                              : '',
                                        },
                                        {
                                          key: 'code',
                                          value: Boolean(
                                            (null == s ? void 0 : s.balance) ||
                                              a.isMember
                                          ),
                                          extended: {
                                            balance:
                                              null !=
                                              (r =
                                                null == s ? void 0 : s.balance)
                                                ? r
                                                : null,
                                            isMember: !0 === a.isMember,
                                          },
                                        },
                                        {
                                          key: 'membershipNum',
                                          value:
                                            (null == i ? void 0 : i.length) ||
                                            0,
                                        },
                                        { key: 'couponNum', value: o || 0 },
                                        {
                                          key: 'memberPoints',
                                          value: Boolean(a.isMember),
                                          extended: {
                                            memberPoints: a.isMember
                                              ? a.memberPoints || 0
                                              : void 0,
                                          },
                                        },
                                      ].filter(function (e) {
                                        return Boolean(e.value);
                                      }),
                                      d = null,
                                      h = {
                                        userAssetsRight:
                                          c.length > 0
                                            ? c.reduce(function (t, r, n) {
                                                var a = r.extended
                                                  ? r.extended
                                                  : e({}, r.key, r.value);
                                                return c.length > 3 && n > 1
                                                  ? ((d = d
                                                      ? A(A({}, d), a)
                                                      : a),
                                                    t)
                                                  : A(A({}, t), a);
                                              }, {})
                                            : null,
                                        userAssetsBottom: d,
                                      };
                                    if (a.isMember)
                                      return A(
                                        { type: 'MEMBER', isMember: !0 },
                                        h
                                      );
                                    if (n)
                                      return D({
                                        storedCard: s,
                                        membershipCards: i,
                                        couponNum: o,
                                      })
                                        ? null === a.isMember
                                          ? A(
                                              {
                                                type: 'ACTIVITY_NOT_MEMBER_ASSETS',
                                                isMember: !1,
                                              },
                                              h
                                            )
                                          : A(
                                              {
                                                type: 'ACTIVITY_MEMBER_CLOSED_ASSETS',
                                                isMember: !1,
                                              },
                                              h
                                            )
                                        : null === a.isMember
                                        ? {
                                            type: 'ACTIVITY_NOT_MEMBER_NO_ASSETS',
                                            isMember: !1,
                                          }
                                        : {
                                            type: 'ACTIVITY_MEMBER_CLOSED_NO_ASSETS',
                                          };
                                    if (
                                      D({
                                        storedCard: s,
                                        membershipCards: i,
                                        couponNum: o,
                                      })
                                    )
                                      return A(
                                        {
                                          type: 'NO_ACTIVITY_NOT_MEMBER_ASSETS',
                                        },
                                        h
                                      );
                                    if (u) {
                                      var m = (0, x.v7)(u),
                                        l =
                                          m.depositRulesFormat.find(function (
                                            e
                                          ) {
                                            return e.recommend;
                                          }) ||
                                          m.depositRulesFormat[
                                            m.depositRulesFormat.length - 1
                                          ];
                                      return {
                                        type: 'STORED_ACTIVITY',
                                        content: (0, x.gu)(l).join(''),
                                      };
                                    }
                                    return {
                                      type: 'NO_ACTIVITY_NOT_MEMBER_NO_ASSETS',
                                    };
                                  })({
                                    isMinniRuleOpen: k.data,
                                    memberInfo: P.data,
                                    storedCard: w.data.storedCard,
                                    membershipCards: R.data,
                                    couponNum: q.data,
                                    storedActivity:
                                      'EMENU_HOME' === this.getCurPageName()
                                        ? w.data.storedActivity
                                        : null,
                                  })),
                                  n &&
                                    !(null == (i = this.data.memberInfo)
                                      ? void 0
                                      : i.isMember) &&
                                    P.data.isMember &&
                                    this.triggerEvent('onCustomerToMember', {}),
                                  'EMENU_HOME' === this.getCurPageName() &&
                                    P.data.isMember &&
                                    (P.data.memberPoints ||
                                      ((null == (o = this.data.memberInfo)
                                        ? void 0
                                        : o.memberPoints) &&
                                        !P.data.memberPoints)) &&
                                    ((U =
                                      (1 ===
                                        (null ==
                                        (c =
                                          null == (u = P.data.memberPointsRules)
                                            ? void 0
                                            : u.point_use)
                                          ? void 0
                                          : c.status) &&
                                        P.data.memberPoints) ||
                                      0),
                                    this.triggerEvent('onMemberPoints', {
                                      memberPoints: U,
                                    })),
                                  this.setData({
                                    banner: L,
                                    loading: !1,
                                    isMinniRuleOpen: k.data,
                                    memberInfo: P.data,
                                    memberDays: P.data.memberDays,
                                    membershipCards:
                                      w.data.membershipCards || [],
                                    isGroupMealMerchant: N.data,
                                  }),
                                  !P.data.isMember)
                                ) {
                                  r.next = 46;
                                  break;
                                }
                                return (
                                  (r.next = 39),
                                  (0, f.kA)(this.data.mpBridge.request, {
                                    storeId: this.data.storeIdInner,
                                  })
                                );
                              case 39:
                                if (((Y = r.sent), this.cancelToken === b)) {
                                  r.next = 42;
                                  break;
                                }
                                return r.abrupt('return');
                              case 42:
                                return (
                                  (r.next = 44),
                                  (0, M.a)(this.data.mpBridge, V, {
                                    count: P.data.memberDays,
                                  })
                                );
                              case 44:
                                (W = r.sent),
                                  this.setData({
                                    userInfo: {
                                      nickName:
                                        null == (h = Y.data)
                                          ? void 0
                                          : h.customerDetailResponse
                                              .customerName,
                                      avatarUrl:
                                        null == (m = Y.data)
                                          ? void 0
                                          : m.customerDetailResponse.headUrl,
                                    },
                                    translatedValue: H(
                                      H({}, this.data.translatedValue),
                                      W
                                    ),
                                  });
                              case 46:
                                if (!N.data) {
                                  r.next = 51;
                                  break;
                                }
                                return (
                                  (r.next = 49),
                                  (0, f.zo)(this.data.mpBridge.request, {
                                    storeId: this.data.storeIdInner,
                                  })
                                );
                              case 49:
                                (G = r.sent),
                                  this.setData({
                                    userInfo: Q(H({}, this.data.userInfo), {
                                      nickName: G.data.name,
                                      avatarUrl: '',
                                    }),
                                  });
                              case 51:
                                return (
                                  (r.next = 53),
                                  (0, l.LP)(this.data.mpBridge.request, {
                                    storeId: this.data.storeIdInner,
                                  })
                                );
                              case 53:
                                if (((j = r.sent), this.cancelToken === b)) {
                                  r.next = 56;
                                  break;
                                }
                                return r.abrupt('return');
                              case 56:
                                this.setData({
                                  storeInfo: j.data,
                                  needAuthPrivacyList: (0, g.ln)(
                                    j.data.merchantId
                                  ),
                                }),
                                  this._track(
                                    'MKMPPageDisplay',
                                    {
                                      show_name: this.getClickNamePrefix(),
                                      page_name: this.getTrackPageName(),
                                    },
                                    [
                                      this.sensorWithStoreInfo(
                                        this.data.storeId
                                      ),
                                      j.data,
                                    ]
                                  ),
                                  (r.next = 64);
                                break;
                              case 59:
                                if (
                                  ((r.prev = 59),
                                  (r.t1 = r.catch(2)),
                                  this.cancelToken === b)
                                ) {
                                  r.next = 63;
                                  break;
                                }
                                return r.abrupt('return');
                              case 63:
                                this.setData({ loading: !1 });
                              case 64:
                              case 'end':
                                return r.stop();
                            }
                        },
                        a,
                        this,
                        [[2, 59]]
                      );
                    })
                  );
                },
                onOldUserPhoneSuccess: function () {
                  return F(
                    this,
                    null,
                    r().mark(function e() {
                      var t;
                      return r().wrap(
                        function (e) {
                          for (;;)
                            switch ((e.prev = e.next)) {
                              case 0:
                                return (
                                  (e.next = 2),
                                  this.data.mpBridge
                                    .getUserInfo()
                                    .catch(function () {})
                                );
                              case 2:
                                if (((e.t0 = e.sent), e.t0)) {
                                  e.next = 5;
                                  break;
                                }
                                e.t0 = {};
                              case 5:
                                (t = e.t0),
                                  this.setData({ isLogin: !0, userInfo: t }),
                                  this.fetchInitData();
                              case 7:
                              case 'end':
                                return e.stop();
                            }
                        },
                        e,
                        this
                      );
                    })
                  );
                },
                onPhoneNumberSuccess: function () {
                  return F(
                    this,
                    null,
                    r().mark(function e() {
                      var t;
                      return r().wrap(
                        function (e) {
                          for (;;)
                            switch ((e.prev = e.next)) {
                              case 0:
                                return (
                                  (e.next = 2),
                                  this.data.mpBridge
                                    .getUserInfo()
                                    .catch(function () {})
                                );
                              case 2:
                                if (((e.t0 = e.sent), e.t0)) {
                                  e.next = 5;
                                  break;
                                }
                                e.t0 = {};
                              case 5:
                                (t = e.t0),
                                  this.setData({ isLogin: !0, userInfo: t }),
                                  this.becomeMember();
                              case 7:
                              case 'end':
                                return e.stop();
                            }
                        },
                        e,
                        this
                      );
                    })
                  );
                },
                onBecomeMemberWithAuthPrivacy: function () {
                  var e,
                    t = this;
                  (0, g.tB)(this.data.mpBridge)(
                    null == (e = this.data.storeInfo) ? void 0 : e.merchantId
                  )
                    .then(function () {
                      return t.becomeMember();
                    })
                    .catch(function () {});
                },
                becomeMember: function () {
                  return F(
                    this,
                    null,
                    r().mark(function e() {
                      var t,
                        n,
                        a,
                        s = this;
                      return r().wrap(
                        function (e) {
                          for (;;)
                            switch ((e.prev = e.next)) {
                              case 0:
                                return (
                                  this.track({
                                    click_name:
                                      this.getClickNamePrefix('-成为会员'),
                                  }),
                                  wx.showLoading({ title: '', mask: !0 }),
                                  (e.next = 3),
                                  this.data.mpBridge.getPhoneNumber()
                                );
                              case 3:
                                return (
                                  (t = e.sent),
                                  (n = t.phoneNumber),
                                  (e.next = 7),
                                  (0, f.s_)(this.data.mpBridge.request, {
                                    storeId: this.data.storeIdInner,
                                  })
                                );
                              case 7:
                                if (
                                  0 !== (a = e.sent).data.status &&
                                  !a.data.isEndTime &&
                                  !a.data.isMember
                                ) {
                                  e.next = 10;
                                  break;
                                }
                                return e.abrupt(
                                  'return',
                                  (this.fetchInitData(), void wx.hideLoading())
                                );
                              case 10:
                                (0, f.yR)(this.data.mpBridge.request, {
                                  storeId: this.data.storeIdInner,
                                  cellphone: n,
                                  source: 5,
                                })
                                  .then(function () {
                                    wx.hideLoading(),
                                      s.fetchInitData(),
                                      wx.showToast({
                                        title: '恭喜您成为会员',
                                        icon: 'none',
                                        duration: 2500,
                                      }),
                                      s.triggerEvent('onCustomerToMember', {});
                                  })
                                  .catch(function (e) {
                                    wx.hideLoading(), (0, b.O)(e);
                                  });
                              case 11:
                              case 'end':
                                return e.stop();
                            }
                        },
                        e,
                        this
                      );
                    })
                  );
                },
                toStoredAccount: function () {
                  this.data.mpBridge.navigateTo({
                    path: m.lG.STORED_ACCOUNT,
                    query: { storeId: this.data.storeIdInner },
                  }),
                    this.track({
                      click_name: this.getClickNamePrefix('-储值'),
                    });
                },
                toStoredPay: function () {
                  this.data.mpBridge.navigateTo({
                    path: m.lG.STORED_PAY,
                    query: { storeId: this.data.storeIdInner },
                  }),
                    this.track({
                      click_name: this.getClickNamePrefix('-储值码'),
                    });
                },
                toMemberAccount: function () {
                  this.data.mpBridge.navigateTo({ path: m.lG.MEMBERSHIPS }),
                    this.track({
                      click_name: this.getClickNamePrefix('-权益卡'),
                    });
                },
                toMemberCode: function () {
                  this.data.mpBridge.navigateTo({
                    path: m.lG.MEMBER_CODE,
                    query: { storeId: this.data.storeIdInner },
                  }),
                    this.track({
                      click_name: this.getClickNamePrefix('-会员码'),
                    });
                },
                toCoupons: function () {
                  this.data.mpBridge.navigateTo({ path: m.lG.COUPONS }),
                    this.track({
                      click_name: this.getClickNamePrefix('-优惠券'),
                    });
                },
                toMemberDetail: function () {
                  this.data.mpBridge.navigateTo({
                    path: m.lG.MEMBER_DETAIL,
                    query: { storeId: this.data.storeIdInner },
                  }),
                    this.track({
                      click_name: this.getClickNamePrefix('-会员'),
                    });
                },
                toMemberPointsDetail: function () {
                  this.data.mpBridge.navigateTo({
                    path: m.lG.MEMBER_POINTS_DETAIL,
                    query: { merchantId: this.data.storeInfo.merchantId },
                  }),
                    this.track({
                      click_name: this.getClickNamePrefix('-积分'),
                    });
                },
                toStoredActivity: function () {
                  this.data.mpBridge.navigateTo({
                    path: m.lG.STORED_ACTIVITY,
                    query: {
                      storeId: this.data.storeIdInner,
                      from: 'emenu',
                      sqbPayPath: _.Lg.RECHARGE_E_MENU_HOME_BANNER,
                    },
                  });
                },
                getClickNamePrefix: function () {
                  var e,
                    t =
                      arguments.length > 0 && void 0 !== arguments[0]
                        ? arguments[0]
                        : '';
                  return ''
                    .concat(
                      (null == (e = this.data.memberInfo)
                        ? void 0
                        : e.isMember) || this.data.isMinniRuleOpen
                        ? '会员模块'
                        : '资产模块'
                    )
                    .concat(t);
                },
                getCurPageName: function () {
                  var e = new RegExp(''.concat(m.Ah, '|').concat(m.Iv), 'gi'),
                    t = getCurrentPages(),
                    r = t[t.length - 1];
                  return e.test(r.route) ? 'STORE_HOME' : 'EMENU_HOME';
                },
                getTrackPageName: function () {
                  return 'STORE_HOME' === this.getCurPageName()
                    ? '门店首页'
                    : '点单首页';
                },
                onWxpayCouponUse: function () {
                  return F(
                    this,
                    null,
                    r().mark(function e() {
                      var t,
                        n,
                        a,
                        s,
                        i,
                        o,
                        u,
                        c = this;
                      return r().wrap(
                        function (e) {
                          for (;;)
                            switch ((e.prev = e.next)) {
                              case 0:
                                if (
                                  ((e.prev = 0),
                                  (n = wx.getEnterOptionsSync()),
                                  'wxpayCouponUse' ===
                                    (null ==
                                    (a =
                                      this.data.mpBridge.getCurrentPageQuery())
                                      ? void 0
                                      : a.action))
                                ) {
                                  e.next = 4;
                                  break;
                                }
                                return e.abrupt('return');
                              case 4:
                                if (
                                  ((s = wx.getAppBaseInfo()),
                                  this._sls({
                                    message: 'wx_openBusinessView_start',
                                    query: a,
                                    enterOptions: n,
                                    appInfo: s,
                                    openBusinessView: Boolean(
                                      wx.openBusinessView
                                    ),
                                  }),
                                  !(
                                    wx.openBusinessView &&
                                    'wxpayCouponUse' ===
                                      (null == a ? void 0 : a.action) &&
                                    (null == a ? void 0 : a.couponCode) &&
                                    (null == a ? void 0 : a.stockId) &&
                                    (0, T.yC)(s.version, '8.0.30') >= 0 &&
                                    (0, T.yC)(s.SDKVersion, '2.28.1') >= 0
                                  ))
                                ) {
                                  e.next = 19;
                                  break;
                                }
                                return (
                                  (e.next = 8),
                                  this.data.mpBridge
                                    .getPhoneNumber()
                                    .catch(function () {
                                      return null;
                                    })
                                );
                              case 8:
                                if (
                                  ((i = e.sent), (o = ''), !i || !i.phoneNumber)
                                ) {
                                  e.next = 17;
                                  break;
                                }
                                return (
                                  (e.next = 13),
                                  (0, d.yb)(this.data.mpBridge.request, {
                                    couponCode: a.couponCode,
                                    stockId: a.stockId,
                                    orderType: _.p.SUBSCRIBE_ORDER,
                                    storeId: this.data.storeIdInner,
                                  }).catch(function () {
                                    return null;
                                  })
                                );
                              case 13:
                                (null == (u = e.sent) ? void 0 : u.data) &&
                                  u.data.length > 0 &&
                                  (o =
                                    (null == (t = u.data[0])
                                      ? void 0
                                      : t.cellphone) === i.phoneNumber
                                      ? 'verified'
                                      : 'invalidCredentials'),
                                  (e.next = 18);
                                break;
                              case 17:
                                o = 'unauthenticated';
                              case 18:
                                wx.openBusinessView({
                                  businessType: 'wxpayCouponUse',
                                  extraData: {
                                    couponCode: a.couponCode,
                                    stockId: a.stockId,
                                    authState: o,
                                  },
                                  success: function (e) {
                                    var t;
                                    c._sls({
                                      message: 'wx_openBusinessView_success',
                                      result: e,
                                    }),
                                      'auth' === e.extraData.action &&
                                        c.data.mpBridge.navigateTo({
                                          path: m.lG.LOGIN,
                                          events: {
                                            onPhoneNumberSuccess: function () {
                                              return c.onWxpayCouponUse();
                                            },
                                          },
                                        }),
                                      'switchAccount' === e.extraData.action &&
                                        (c.data.mpBridge.navigateTo({
                                          path: '/KAWNGVMGQZBZ/5z8jcqr5yogo/index',
                                        }),
                                        c.setData({
                                          prevSwitchAccountPhoneNumber:
                                            null !=
                                            (t =
                                              null == i
                                                ? void 0
                                                : i.phoneNumber)
                                              ? t
                                              : '',
                                        }));
                                  },
                                  fail: function (e) {
                                    c._sls({
                                      message: 'wx_openBusinessView_fail',
                                      result: e,
                                    });
                                  },
                                });
                              case 19:
                                e.next = 24;
                                break;
                              case 21:
                                (e.prev = 21),
                                  (e.t0 = e.catch(0)),
                                  this._sls({
                                    message: 'wx_openBusinessView_error',
                                    error: e.t0 ? e.t0.message : '',
                                  });
                              case 24:
                              case 'end':
                                return e.stop();
                            }
                        },
                        e,
                        this,
                        [[0, 21]]
                      );
                    })
                  );
                },
                track: function (e) {
                  this._track(
                    'MKMPPageClick',
                    Q(H({}, e), { page_name: this.getTrackPageName() }),
                    [this.sensorWithStoreInfo(this.data.storeId)]
                  );
                },
              },
            });
          },
          UQMm: function (e, t, r, n) {
            e.exports = require('query-string');
          },
        },
        function (e) {
          e.O(0, [993], function () {
            return 'fHCr', e((e.s = 'fHCr'));
          }),
            e.O();
        },
      ]);
  },
  {
    isPage: false,
    isComponent: true,
    currentFile:
      'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/storeMemberInfoCard.js',
  }
);
require('E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/storeMemberInfoCard/storeMemberInfoCard.js');
__wxRoute =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/router/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/router/index.js';
define(
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/router/index.js',
  function (
    require,
    module,
    exports,
    window,
    document,
    frames,
    self,
    location,
    navigator,
    localStorage,
    history,
    Caches,
    screen,
    alert,
    confirm,
    prompt,
    XMLHttpRequest,
    WebSocket,
    Reporter,
    webkit,
    WeixinJSCore
  ) {
    'use strict';
    require('../../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/Arrayincludes');
    var e = require('../../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/regeneratorRuntime'),
      t = require('../../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/slicedToArray'),
      r = require('../../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/createForOfIteratorHelper');
    require('../../mor.i.home.js'),
      (wx.mor_modules_c_home_1_8_0 = wx.mor_modules_c_home_1_8_0 || []).push([
        [64],
        {
          '+/Zy': function (n, a, o, i) {
            var u = o('SD0H'),
              s = o('gNDG'),
              c = o('vvX8'),
              l = o.n(c),
              d = o('i3RE'),
              f = o('31Xc'),
              g = Object.defineProperty,
              p = Object.defineProperties,
              h = Object.getOwnPropertyDescriptors,
              m = Object.getOwnPropertySymbols,
              _ = Object.prototype.hasOwnProperty,
              v = Object.prototype.propertyIsEnumerable,
              E = function (e, t, r) {
                return t in e
                  ? g(e, t, {
                      enumerable: !0,
                      configurable: !0,
                      writable: !0,
                      value: r,
                    })
                  : (e[t] = r);
              },
              b = function (e, t) {
                for (var n in t || (t = {})) _.call(t, n) && E(e, n, t[n]);
                if (m) {
                  var a,
                    o = r(m(t));
                  try {
                    for (o.s(); !(a = o.n()).done; ) {
                      n = a.value;
                      v.call(t, n) && E(e, n, t[n]);
                    }
                  } catch (e) {
                    o.e(e);
                  } finally {
                    o.f();
                  }
                }
                return e;
              },
              y = function (e, t) {
                return p(e, h(t));
              },
              O = function (e, t) {
                var n = {};
                for (var a in e)
                  _.call(e, a) && t.indexOf(a) < 0 && (n[a] = e[a]);
                if (null != e && m) {
                  var o,
                    i = r(m(e));
                  try {
                    for (i.s(); !(o = i.n()).done; ) {
                      a = o.value;
                      t.indexOf(a) < 0 && v.call(e, a) && (n[a] = e[a]);
                    }
                  } catch (e) {
                    i.e(e);
                  } finally {
                    i.f();
                  }
                }
                return n;
              },
              I = s.StorageUtils.storage;
            function A(r, n) {
              return (function (e, t, r) {
                return new Promise(function (n, a) {
                  var o = function (e) {
                      try {
                        u(r.next(e));
                      } catch (e) {
                        a(e);
                      }
                    },
                    i = function (e) {
                      try {
                        u(r.throw(e));
                      } catch (e) {
                        a(e);
                      }
                    },
                    u = function (e) {
                      return e.done
                        ? n(e.value)
                        : Promise.resolve(e.value).then(o, i);
                    };
                  u((r = r.apply(e, t)).next());
                });
              })(
                this,
                null,
                e().mark(function a() {
                  var o,
                    i,
                    s,
                    c,
                    d,
                    g,
                    p,
                    h,
                    m,
                    _,
                    v,
                    E,
                    A,
                    w,
                    x,
                    P,
                    S,
                    C,
                    U,
                    R,
                    D,
                    N,
                    L,
                    B = this;
                  return e().wrap(
                    function (e) {
                      for (;;)
                        switch ((e.prev = e.next)) {
                          case 0:
                            if (
                              ((i = (o = r).q),
                              (s = o.storeId),
                              (c = o.page),
                              (d = o.order_sn),
                              (g = o.sn),
                              (p = o.fromContinueOrder),
                              (h = o.aggregationPage),
                              (m = O(o, [
                                'q',
                                'storeId',
                                'page',
                                'order_sn',
                                'sn',
                                'fromContinueOrder',
                                'aggregationPage',
                              ])),
                              (_ = i || s),
                              (m = u.default.omitBy(m, u.default.isUndefined)),
                              !c)
                            ) {
                              e.next = 10;
                              break;
                            }
                            return (
                              (c = decodeURIComponent(c)),
                              (v = c.split('?')),
                              (E = t(v, 2)),
                              (A = E[0]),
                              (w = E[1]),
                              (x = y(b(b({ storeId: s }, l().parse(w)), m), {
                                page: A,
                              })),
                              (c = l().stringify(x)),
                              (e.next = 7),
                              this.bridge.initByUrl(b({ url: c }, x))
                            );
                          case 7:
                            this.getScene(), (e.next = 20);
                            break;
                          case 10:
                            if (!_) {
                              e.next = 20;
                              break;
                            }
                            return (
                              (P = this.filterUrlTemplateParams(_)) && (_ = P),
                              (S = this.refreshCacheTemplateParams()),
                              (e.next = 16),
                              this.bridge.initByQrcodeOrStoreId(
                                b(b({ storeId: s, q: _ }, m), S),
                                null,
                                this.bridge
                              )
                            );
                          case 16:
                            if (!i) {
                              e.next = 20;
                              break;
                            }
                            this.getScene(),
                              (C = u.default.get(
                                this.bridge.getTerminal() || {},
                                'qr_print_code'
                              )),
                              I({ qr_print_code: C });
                          case 20:
                            if (
                              ((U = this.bridge.getConfig('ROUTE_QUERY_KEYS')),
                              u.default.isEmpty(
                                u.default.intersection(U, u.default.keys(r))
                              ) ||
                                'continueOrder' === p ||
                                h)
                            ) {
                              e.next = 36;
                              break;
                            }
                            if (
                              ((R = this.bridge.getExtra() || {}),
                              (e.t0 = n),
                              e.t0)
                            ) {
                              e.next = 28;
                              break;
                            }
                            return (e.next = 27), this.bridge.getPayload();
                          case 27:
                            e.t0 = e.sent;
                          case 28:
                            if (
                              ((D = e.t0),
                              'local' !== I('themeEnv'),
                              'page-index' !==
                                (N =
                                  c ||
                                  u.default.get(R, 'page') ||
                                  u.default.get(r, 'page')))
                            ) {
                              e.next = 33;
                              break;
                            }
                            return e.abrupt('return', this.redirect(N, r));
                          case 33:
                            T(
                              R,
                              r,
                              function (e, t) {
                                'page-home' === e &&
                                  B.setData({
                                    isReady: !0,
                                    homeQuery: t.goodsId ? t : null,
                                  }),
                                  'page-home' !== e && B.redirect(e, t);
                              },
                              function (e, t) {
                                if ('pay' === e) {
                                  var r = u.default.get(D, 'store.storeId');
                                  if (r) return B.openqrpay({ storeId: r });
                                }
                                return 'page-order-detail' !== e || d || g
                                  ? [
                                      'storedCard',
                                      'memberCardDetail',
                                      'store',
                                    ].includes(e)
                                    ? B.bridge.navigateTo({
                                        path: (0, f.XW)(e),
                                        target: 'page',
                                        replace: !0,
                                        query: y(b({}, t), {
                                          q: decodeURIComponent(
                                            decodeURIComponent(_)
                                          ),
                                        }),
                                      })
                                    : 'page-aggregation' === e
                                    ? B.bridge.navigateTo({
                                        path: (0, f.XW)(e),
                                        replace: !0,
                                        query: t,
                                      })
                                    : void B.redirect(e, t)
                                  : B.setData({ isReady: !0, homeQuery: t });
                              }
                            ),
                              (e.next = 40);
                            break;
                          case 36:
                            return (e.next = 38), this.bridge.getPayload();
                          case 38:
                            (L = e.sent) && L.extra
                              ? this.setData({ isReady: !0 })
                              : this.redirect('page-index', r);
                          case 40:
                          case 'end':
                            return e.stop();
                        }
                    },
                    a,
                    this
                  );
                })
              );
            }
            function T(e, t, r, n) {
              var a = e.page;
              a &&
                ((t = u.default.assign({}, t, e, {
                  componentName: a,
                  pageName: a,
                })),
                u.default.includes(
                  [
                    'page-home',
                    'page-user-count',
                    'page-submit-order',
                    'page-firstpay-round-batch-list',
                  ],
                  a
                )
                  ? u.default.isFunction(r) && r(a, t)
                  : u.default.isFunction(n) && n(a, t));
            }
            var w = o('S5vx'),
              x = o('x/0M'),
              P = function (e, t, r) {
                return new Promise(function (n, a) {
                  var o = function (e) {
                      try {
                        u(r.next(e));
                      } catch (e) {
                        a(e);
                      }
                    },
                    i = function (e) {
                      try {
                        u(r.throw(e));
                      } catch (e) {
                        a(e);
                      }
                    },
                    u = function (e) {
                      return e.done
                        ? n(e.value)
                        : Promise.resolve(e.value).then(o, i);
                    };
                  u((r = r.apply(e, t)).next());
                });
              },
              S = s.StorageUtils.storage,
              C = {
                VERSION: '4.0.0',
                PROFILE: 'development',
                FLAG: null,
                GEO_TYPE: 'gcj02',
                DISTANCE: 2e3,
                DEBUG: !0,
                AUTH_ON: !0,
                AUTH_MERCHANT_LIST: [],
                NEARBY: 0.3,
                NEARBY_TYPE: 'discount',
                MAX_AMOUNT: 99999999,
                MIN_AMOUNT: 100,
                WECHAT_PAY_WAY: 3,
                SUB_PAY_WAY: 4,
                PAGE_SIZE: 10,
                COUPON_BAG_PAGE_SIZE: 10,
                CARD_CHECK_WRITTEN: 30,
                WATCH_SHAKE_INTERVAL: 0.75,
                STORE_LIST_TAG_DISCOUNT: !0,
                DEFAULT_DIRECTION_TYPE: 'WALKING',
                GLOBAL_DATA_KEY: '__globalData',
                DEFAULT_METHOD: 'open',
                DEFAULT_METHOD_QRCODE: 'redirect',
                DEFAULT_SHARE_METHOD: 'page',
                DEFAULT_SOLD: 10,
                MEMBER_PAY: '成为会员',
                MEMBER_PAY_OTHER: '办理会员',
                MEMBER_FREE: '免费领取',
                MEMBER_STORED: '去充值',
                SYNC_WECHAT_USERINFO: !0,
                WX_OAUTH_URL:
                  'https://weixin-service.iwosai.com/oauth/auto.jsp',
                WX_OAUTH_CALLBACK_URL:
                  'https://jiujiuzhe-merchant.test.shouqianba.com/bridge.html',
                TAKEOUT_WECHAT_LINK:
                  'https://smart-static.wosaimg.com/jump.html?t='.concat(
                    new Date().getTime()
                  ),
                SLS_ENABLE: !1,
                SLS_SEND_LOGS_TIMEOUT: 3e3,
                OFFICIAL_ACCOUNT_SCENES: [1011, 1017, 1025, 1047, 1124],
                OFFICIAL_ACCOUNT_INFO: {
                  name: '收钱吧外卖',
                  desc: '享红包优惠，定时提醒吃饭',
                  avatar:
                    'https://smart-static.wosaimg.com/sqb/sqb_takeout.png',
                  mpName: '久久折',
                },
              };
            function U() {
              return P(
                this,
                null,
                e().mark(function t() {
                  return e().wrap(
                    function (t) {
                      for (;;)
                        switch ((t.prev = t.next)) {
                          case 0:
                            return (
                              (t.prev = 0),
                              (t.next = 3),
                              P(
                                void 0,
                                null,
                                e().mark(function t() {
                                  var r, n, a, o, i, s, c, l;
                                  return e().wrap(
                                    function (e) {
                                      for (;;)
                                        switch ((e.prev = e.next)) {
                                          case 0:
                                            if (
                                              ((r = C.VERSION),
                                              (a = S((n = 'conf-default'))),
                                              (o = 'conf-'.concat(
                                                r.replace(/\./g, '-')
                                              )),
                                              (i = S(o)),
                                              a)
                                            ) {
                                              e.next = 14;
                                              break;
                                            }
                                            return (
                                              (e.prev = 5),
                                              (e.next = 8),
                                              x.ZP.request(
                                                '/v1/version/config',
                                                { version: 'default' }
                                              )
                                            );
                                          case 8:
                                            (s = e.sent),
                                              (a = JSON.parse(s.data)),
                                              S(n, a || {}, 3600),
                                              (e.next = 14);
                                            break;
                                          case 12:
                                            (e.prev = 12), (e.t0 = e.catch(5));
                                          case 14:
                                            if (i) {
                                              e.next = 24;
                                              break;
                                            }
                                            return (
                                              (e.prev = 15),
                                              (e.next = 18),
                                              x.ZP.request(
                                                '/v1/version/config',
                                                { version: r }
                                              )
                                            );
                                          case 18:
                                            (c = e.sent),
                                              (i = JSON.parse(c.data)),
                                              S(o, i || {}, 30),
                                              (e.next = 24);
                                            break;
                                          case 22:
                                            (e.prev = 22), (e.t1 = e.catch(15));
                                          case 24:
                                            return (
                                              (l = u.default.assign(
                                                C,
                                                a,
                                                i,
                                                S('localConfig')
                                              )),
                                              e.abrupt(
                                                'return',
                                                (S('APOLLO_CONFIG', l), l)
                                              )
                                            );
                                          case 26:
                                          case 'end':
                                            return e.stop();
                                        }
                                    },
                                    t,
                                    null,
                                    [
                                      [5, 12],
                                      [15, 22],
                                    ]
                                  );
                                })
                              )
                            );
                          case 3:
                            return t.abrupt('return');
                          case 6:
                            (t.prev = 6), (t.t0 = t.catch(0));
                          case 8:
                          case 'end':
                            return t.stop();
                        }
                    },
                    t,
                    null,
                    [[0, 6]]
                  );
                })
              );
            }
            var R = o('/S1E'),
              D = o('2JUB'),
              N = o.n(D),
              L = Object.defineProperty,
              B = Object.defineProperties,
              q = Object.getOwnPropertyDescriptors,
              F = Object.getOwnPropertySymbols,
              k = Object.prototype.hasOwnProperty,
              H = Object.prototype.propertyIsEnumerable,
              M = function (e, t, r) {
                return t in e
                  ? L(e, t, {
                      enumerable: !0,
                      configurable: !0,
                      writable: !0,
                      value: r,
                    })
                  : (e[t] = r);
              },
              j = function (e, t) {
                for (var n in t || (t = {})) k.call(t, n) && M(e, n, t[n]);
                if (F) {
                  var a,
                    o = r(F(t));
                  try {
                    for (o.s(); !(a = o.n()).done; ) {
                      n = a.value;
                      H.call(t, n) && M(e, n, t[n]);
                    }
                  } catch (e) {
                    o.e(e);
                  } finally {
                    o.f();
                  }
                }
                return e;
              },
              G = function (e, t) {
                return B(e, q(t));
              },
              Q = function (e, t) {
                var n = {};
                for (var a in e)
                  k.call(e, a) && t.indexOf(a) < 0 && (n[a] = e[a]);
                if (null != e && F) {
                  var o,
                    i = r(F(e));
                  try {
                    for (i.s(); !(o = i.n()).done; ) {
                      a = o.value;
                      t.indexOf(a) < 0 && H.call(e, a) && (n[a] = e[a]);
                    }
                  } catch (e) {
                    i.e(e);
                  } finally {
                    i.f();
                  }
                }
                return n;
              },
              W = function (e, t, r) {
                return new Promise(function (n, a) {
                  var o = function (e) {
                      try {
                        u(r.next(e));
                      } catch (e) {
                        a(e);
                      }
                    },
                    i = function (e) {
                      try {
                        u(r.throw(e));
                      } catch (e) {
                        a(e);
                      }
                    },
                    u = function (e) {
                      return e.done
                        ? n(e.value)
                        : Promise.resolve(e.value).then(o, i);
                    };
                  u((r = r.apply(e, t)).next());
                });
              },
              Y = d.Z.APP_LAUNCH_AT_KEY,
              K = 'undefined' != typeof wx ? wx : my,
              Z = s.StorageUtils.storage,
              J = !1,
              X = function (e) {
                return Date.now() - e > 12e4;
              },
              V = {
                behaviors: [N(), (0, w.$V)([])],
                properties: {
                  query: { type: Object, value: {} },
                  config: { type: Object, value: {} },
                },
                data: {
                  componentName: 'page-router',
                  isReady: !1,
                  homeQuery: null,
                },
                lifetimes: {
                  created: function () {
                    global &&
                      global.pageSet &&
                      ((this.__key = 'routerComp'), global.pageSet.add(this));
                  },
                  attached: function () {
                    var t = this,
                      r = this.data.sqbBridge;
                    K[Y] && (K[Y] = Date.now()),
                      (this._boundOnShow = this.onShow.bind(this));
                    try {
                      var n = r.getContext().platform,
                        a = 'merchant' === u.default.get(n, 'type');
                      Z('emenu:isMerchant', a);
                    } catch (n) {}
                    var o,
                      i = Date.now();
                    if (
                      ((K._emenu_now = i),
                      this.call('setNavigation', {
                        custom: !0,
                        homeButton: !1,
                      }),
                      this.clearStoreInfo(),
                      u.default.isFunction(r.getContext))
                    ) {
                      var c = r.getContext();
                      o = u.default.get(c, 'platform.appId');
                    }
                    var g = function (e) {
                      if (!e) throw new Error('登录失败');
                      if (!e.isLogin) {
                        var t = Date.now() - K[Y];
                        r.sls('PERFORMANCE', {
                          type: 'page-router-login-end',
                          duration: t,
                          startAt: Date.now(),
                          description: '登录结束',
                        });
                      }
                      var n = e.data.data;
                      return (J = !0), n;
                    };
                    r
                      .getBackgroundFetchData({ fetchType: 'pre', json: !0 })
                      .then(function (e) {
                        var t = u.default.get(e, 'fetchedData.mk');
                        if (!t) {
                          var n = r.getMiniProgramQuery() || {},
                            a = n.storeId,
                            o = n.serviceTypeName,
                            i = void 0 === o ? d.Z.SUBSCRIBE_ORDER : o;
                          if (!n.q && a && i) {
                            var c = Z('emenu:'.concat(a, '_').concat(i)) || {};
                            (0, s.shouldUseCache)(c) && (t = c);
                          }
                        }
                        if (t) {
                          var f = Date.now() - K[Y];
                          r.sls('PERFORMANCE', {
                            type: 'page-router-pre-fetch-end',
                            startAt: Date.now(),
                            duration: f,
                            description: '表示有预拉取数据',
                          });
                          var g = t.data,
                            p = l().parse(e.query) || {},
                            h = p.q,
                            m = p.scancode_time;
                          if (m) {
                            var _ = 1e3 * Number(m);
                            X(_) ||
                              ((0, s.ECHO)(
                                '#GATHER - initByPayload from router - 预拉取数据'
                              ),
                              r.initByPayload(g, decodeURIComponent(h)));
                            var v = u.default.get(g, 'login', {});
                            return { isLogin: !X(_) && v.token, user: v };
                          }
                          var E = u.default.get(g, 'store.storeId');
                          (0, s.ECHO)(
                            '#GATHER - initByPayload from router - 手动预拉取'
                          ),
                            E && r.initByPayload(g, E);
                          var b = u.default.get(g, 'login', {});
                          return { isLogin: b && b.token, user: b };
                        }
                        return { isLogin: !1 };
                      })
                      .catch(function () {
                        return { isLogin: !1 };
                      })
                      .then(function (n) {
                        return W(t, [n], function (t) {
                          var n = this,
                            a = t.isLogin,
                            u = t.user;
                          return e().mark(function t() {
                            var c, l, d;
                            return e().wrap(function (t) {
                              for (;;)
                                switch ((t.prev = t.next)) {
                                  case 0:
                                    return (
                                      r.getHillsStage(),
                                      (c = 0),
                                      5,
                                      100,
                                      (d = function t() {
                                        return W(
                                          n,
                                          null,
                                          e().mark(function n() {
                                            var d, p, h, m, _;
                                            return e().wrap(
                                              function (e) {
                                                for (;;)
                                                  switch ((e.prev = e.next)) {
                                                    case 0:
                                                      return (
                                                        (e.next = 2),
                                                        this.getUserInfo().catch(
                                                          function (e) {
                                                            return (
                                                              r.sls('INFO', {
                                                                type: 'sqbGetUserInfo',
                                                                data: {
                                                                  appId: o,
                                                                  token: p,
                                                                  openid: h,
                                                                  unionid: m,
                                                                  err: e,
                                                                },
                                                              }),
                                                              {}
                                                            );
                                                          }
                                                        )
                                                      );
                                                    case 2:
                                                      if (
                                                        ((d = e.sent),
                                                        (p = d.token),
                                                        (h = d.openid),
                                                        (m = d.unionid),
                                                        !a || !u)
                                                      ) {
                                                        e.next = 8;
                                                        break;
                                                      }
                                                      return e.abrupt(
                                                        'return',
                                                        (clearTimeout(l),
                                                        {
                                                          data: { data: u },
                                                          isLogin: a,
                                                        })
                                                      );
                                                    case 8:
                                                      if (!J && 5 !== c) {
                                                        e.next = 10;
                                                        break;
                                                      }
                                                      return e.abrupt(
                                                        'return',
                                                        {
                                                          data: {
                                                            data: Z('LOGIN'),
                                                          },
                                                        }
                                                      );
                                                    case 10:
                                                      return (
                                                        (0, s.ECHO)(
                                                          '[E-MENU][PERF] - 登录开始',
                                                          Date.now() - i
                                                        ),
                                                        (e.next = 13),
                                                        (0, f.t6)(r)
                                                          .then(function (e) {
                                                            return g({
                                                              isLogin: void 0,
                                                              data: { data: e },
                                                            });
                                                          })
                                                          .catch(function () {
                                                            return null;
                                                          })
                                                      );
                                                    case 13:
                                                      return (
                                                        (_ = e.sent),
                                                        e.abrupt(
                                                          'return',
                                                          ((0, s.ECHO)(
                                                            '重试登录',
                                                            { retriedTimes: c }
                                                          ),
                                                          (c += 1),
                                                          clearTimeout(l),
                                                          (l = setTimeout(
                                                            t,
                                                            100
                                                          )),
                                                          _)
                                                        )
                                                      );
                                                    case 15:
                                                    case 'end':
                                                      return e.stop();
                                                  }
                                              },
                                              n,
                                              this
                                            );
                                          })
                                        );
                                      }),
                                      (t.next = 6),
                                      d()
                                    );
                                  case 6:
                                    return t.abrupt('return', t.sent);
                                  case 7:
                                  case 'end':
                                    return t.stop();
                                }
                            }, t);
                          })();
                        });
                      })
                      .then(U)
                      .then(function () {
                        return W(
                          t,
                          null,
                          e().mark(function t() {
                            var r,
                              n,
                              a,
                              i,
                              c,
                              d,
                              f,
                              g,
                              p,
                              h,
                              m,
                              _,
                              v,
                              E,
                              b,
                              y,
                              O;
                            return e().wrap(
                              function (e) {
                                for (;;)
                                  switch ((e.prev = e.next)) {
                                    case 0:
                                      return (
                                        (r = this.data.sqbBridge),
                                        (e.next = 3),
                                        this.getUserInfo().catch(function (e) {
                                          return (
                                            r.sls('INFO', {
                                              type: 'sqbGetUserInfo',
                                              data: {
                                                openid: a,
                                                uc_user_id: i,
                                                appId: o,
                                                err: e,
                                              },
                                            }),
                                            {}
                                          );
                                        })
                                      );
                                    case 3:
                                      if (
                                        ((n = e.sent),
                                        (a = n.openid),
                                        (i = n.uc_user_id),
                                        (c = r.getMiniProgramQuery() || {}),
                                        (d = c._terminalTags),
                                        (f = Q(c, ['_terminalTags'])),
                                        d)
                                      )
                                        try {
                                          (g = u.default.get(
                                            JSON.parse(decodeURIComponent(d)),
                                            'TAG_CASHIER'
                                          )) &&
                                            (u.default.assign(f, {
                                              terminalTagValue: g,
                                            }),
                                            (p = (0, s.getGlobal)()),
                                            u.default.set(
                                              p,
                                              'smart.terminalTagValue',
                                              g
                                            ));
                                        } catch (e) {}
                                      return (
                                        (h = f.storeId),
                                        (m = void 0 === h ? '' : h),
                                        (_ = f.language),
                                        (v = void 0 === _ ? '' : _),
                                        m &&
                                          v &&
                                          ((E = u.default.omit(f, [
                                            'language',
                                          ])),
                                          (b = getCurrentPages()),
                                          (y = b[b.length - 1].route),
                                          Z(
                                            'smart:language',
                                            {
                                              language: v,
                                              timestamp: Date.now(),
                                            },
                                            300
                                          ),
                                          wx.reLaunch({
                                            url: '/'
                                              .concat(y, '?')
                                              .concat(l().stringify(E)),
                                          })),
                                        (O = Date.now() - K[Y]),
                                        r.sls('PERFORMANCE', {
                                          type: 'page-router-redirect-start',
                                          startAt: Date.now(),
                                          duration: O,
                                          description: '开始处理跳转逻辑',
                                        }),
                                        (this.bridge = r),
                                        (e.next = 17),
                                        A.bind(this)(
                                          G(j({}, f), {
                                            openid: a,
                                            appid: o,
                                            loginUserId: i,
                                          })
                                        )
                                      );
                                    case 17:
                                    case 'end':
                                      return e.stop();
                                  }
                              },
                              t,
                              this
                            );
                          })
                        );
                      })
                      .catch(function (e) {}),
                      this.call('on', 'show', this._boundOnShow);
                  },
                  detached: function () {
                    this.call('off', 'show', this._boundOnShow),
                      (this._boundOnShow = null),
                      (this.bridge = null);
                  },
                },
                methods: {
                  onShow: function () {},
                  clearStoreInfo: function () {
                    var e = this.data.sqbBridge.getMiniProgramQuery() || {},
                      t = Z('storeInfo') || {};
                    e.storeId !== t.storeId &&
                      Z({ terminalInfo: null, storeInfo: null, mcc: null });
                  },
                  getScene: function () {
                    var e = (this.data.sqbBridge.getExtra() || {}).scene;
                    return (
                      (e = /^[a-z]{1}$/.test(e)
                        ? 'qrcode_'.concat(e)
                        : e || 'manual'),
                      Z({ scene: e }),
                      e
                    );
                  },
                  getUserInfo: function () {
                    var e = this.data.sqbBridge,
                      t = e.getLoginInfo() || {};
                    return new Promise(function (r, n) {
                      if (u.default.isFunction(e.getPlatformLoginInfo)) {
                        var a = e.getPlatformLoginInfo();
                        (t.openid =
                          u.default.get(a, 'openid') ||
                          u.default.get(a, 'user_id')),
                          (t.unionid = u.default.get(a, 'unionid'));
                      }
                      t.openid || n('当前获取openid为空'),
                        (0, s.ECHO)('#getLoginInfo', { loginInfo: t }),
                        r(t);
                    });
                  },
                },
              };
            (0, R.Z)(V);
          },
        },
        function (e) {
          e.O(0, [482, 9426], function () {
            return (t = '+/Zy'), e((e.s = t));
            var t;
          });
          e.O();
        },
      ]);
  },
  {
    isPage: false,
    isComponent: true,
    currentFile:
      'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/router/index.js',
  }
);
require('E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/router/index.js');
__wxRoute = 'E1QDEFPQUJWB/s11gfxefx0j6/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'E1QDEFPQUJWB/s11gfxefx0j6/index.js';
define(
  'E1QDEFPQUJWB/s11gfxefx0j6/index.js',
  function (
    require,
    module,
    exports,
    window,
    document,
    frames,
    self,
    location,
    navigator,
    localStorage,
    history,
    Caches,
    screen,
    alert,
    confirm,
    prompt,
    XMLHttpRequest,
    WebSocket,
    Reporter,
    webkit,
    WeixinJSCore
  ) {
    'use strict';
    var e = require('../../E1QDEFPQUJWB/@babel/runtime/helpers/objectSpread2'),
      a = 's11gfxefx0j6',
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
        wx.sqbShowTimeStamp = wx.sqbShowTimeStamp || Date.now();
        try {
          n.setMeta({
            page_url: n.getCurrentUrl(),
            dev_code: 'E1QDEFPQUJWB',
            page_id: a,
          });
        } catch (e) {}
        return n.envokeCallback('page', 'show', e);
      },
      onHide: function (e) {
        return n.envokeCallback('page', 'hide', e);
      },
      onLoad: function (e) {
        if (!n || !n.isInitError) {
          n._checkUpdate('点单', '1', a),
            (wx.sqbLaunchTimeStamp = wx.sqbLaunchTimeStamp || Date.now()),
            n.slsLog &&
              n.slsLog.time &&
              n.slsLog.time({
                flag: 'page-onload',
                extraData: {
                  page_id: a,
                  name: '点单',
                  dev_code: 'E1QDEFPQUJWB',
                },
              }),
            (this.onNavbarHeightSyncBinded =
              this.onNavbarHeightSync.bind(this)),
            n._observerNavbarHeightSync.subscribe(
              this.onNavbarHeightSyncBinded
            ),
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
                      n.slsLog._send({
                        event: 'api-' + a,
                        message: [].concat(i),
                      });
                    } catch (e) {}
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
              n.slsLog._send({
                event: 'api-override-error',
                message: e.message,
              });
            } catch (e) {}
          }
          return n.envokeCallback('page', 'load', e);
        }
        var r = (n && n.initErrorMsg) || '';
        wx.showModal({ title: '初始化发生错误', content: r, showCancel: !1 });
      },
      onUnload: function (e) {
        return (
          n._observerNavbarHeightSync.unsubscribe(
            this.onNavbarHeightSyncBinded
          ),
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
  },
  {
    isPage: true,
    isComponent: true,
    currentFile: 'E1QDEFPQUJWB/s11gfxefx0j6/index.js',
  }
);
require('E1QDEFPQUJWB/s11gfxefx0j6/index.js');
