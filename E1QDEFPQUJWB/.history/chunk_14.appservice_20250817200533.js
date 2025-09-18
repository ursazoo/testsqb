$gwx26_XC_6 = (function (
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
    var z = __WXML_GLOBAL__.ops_set.$gwx26_XC_6 || [];
    function gz$gwx26_XC_6_1() {
      if (__WXML_GLOBAL__.ops_cached.$gwx26_XC_6_1)
        return __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_1;
      __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_1 = [];
      (function (z) {
        var a = 11;
        function Z(ops) {
          z.push(ops);
        }
        Z([3, 'ads-multi-banner']);
        Z([3, 'idx']);
        Z([3, 'value']);
        Z([[6], [[7], [3, 'adsData']], [3, 'data']]);
        Z([3, 'wrap']);
        Z([
          [6],
          [[6], [[6], [[7], [3, 'value']], [3, 'ads']], [3, 'badge']],
          [3, 'enabled'],
        ]);
        Z([
          [2, '&&'],
          [
            [2, '==='],
            [[7], [3, 'key']],
            [[7], [3, 'idx']],
          ],
          [[7], [3, 'showAdsIcon']],
        ]);
        Z([
          [2, '&&'],
          [
            [2, '==='],
            [[7], [3, 'key']],
            [[7], [3, 'idx']],
          ],
          [
            [2, '!'],
            [[7], [3, 'showAdsIcon']],
          ],
        ]);
        Z([
          [2, '&&'],
          [[6], [[7], [3, 'value']], [3, 'is_gdt']],
          [
            [2, '==='],
            [[6], [[7], [3, 'value']], [3, 'gdt_style']],
            [1, 'banner'],
          ],
        ]);
        Z([
          [2, '&&'],
          [[6], [[7], [3, 'value']], [3, 'is_gdt']],
          [
            [2, '==='],
            [[6], [[7], [3, 'value']], [3, 'gdt_style']],
            [1, 'video'],
          ],
        ]);
        Z([
          [2, '&&'],
          [[6], [[7], [3, 'value']], [3, 'is_gdt']],
          [
            [2, '==='],
            [[6], [[7], [3, 'value']], [3, 'gdt_style']],
            [1, 'custom'],
          ],
        ]);
        Z([
          [2, '&&'],
          [
            [2, '&&'],
            [
              [2, '&&'],
              [[7], [3, 'showBanner']],
              [
                [2, '!'],
                [[6], [[7], [3, 'value']], [3, 'is_gdt']],
              ],
            ],
            [
              [2, '==='],
              [
                [6],
                [[6], [[7], [3, 'value']], [3, 'ads']],
                [3, 'scenario_type'],
              ],
              [1, 'bannerLink'],
            ],
          ],
          [
            [6],
            [[6], [[6], [[7], [3, 'value']], [3, 'ads']], [3, 'creative']],
            [3, 'url'],
          ],
        ]);
        Z([3, 'stopTouch']);
        Z([
          a,
          [3, 'display:'],
          [
            [2, '?:'],
            [[7], [3, 'show']],
            [1, 'block'],
            [1, 'none'],
          ],
        ]);
        Z(z[1]);
        Z(z[2]);
        Z(z[3]);
        Z([
          [2, '&&'],
          [
            [2, '!'],
            [[6], [[7], [3, 'value']], [3, 'is_gdt']],
          ],
          [
            [2, '==='],
            [[6], [[6], [[7], [3, 'value']], [3, 'ads']], [3, 'scenario_type']],
            [1, 'chapingLink'],
          ],
        ]);
        Z(z[1]);
        Z(z[2]);
        Z(z[3]);
        Z([
          [2, '&&'],
          [
            [2, '&&'],
            [
              [2, '==='],
              [
                [6],
                [[6], [[7], [3, 'value']], [3, 'ads']],
                [3, 'scenario_type'],
              ],
              [1, 'carouselBannerLink'],
            ],
            [[6], [[6], [[7], [3, 'value']], [3, 'ads']], [3, 'creatives']],
          ],
          [
            [2, '!=='],
            [
              [6],
              [[6], [[6], [[7], [3, 'value']], [3, 'ads']], [3, 'creatives']],
              [3, 'length'],
            ],
            [1, 0],
          ],
        ]);
        Z([3, 'index']);
        Z([3, 'item_child']);
        Z([[7], [3, 'clientC']]);
        Z(z[24]);
        Z([
          [2, '!=='],
          [[7], [3, 'webviewSrc']],
          [1, ''],
        ]);
      })(__WXML_GLOBAL__.ops_cached.$gwx26_XC_6_1);
      return __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_1;
    }
    function gz$gwx26_XC_6_2() {
      if (__WXML_GLOBAL__.ops_cached.$gwx26_XC_6_2)
        return __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_2;
      __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_2 = [];
      (function (z) {
        var a = 11;
        function Z(ops) {
          z.push(ops);
        }
        Z([[7], [3, 'visible']]);
        Z([3, 'transparent']);
        Z([
          [2, '&&'],
          [
            [2, '&&'],
            [[7], [3, 'dialogData']],
            [
              [2, '==='],
              [[6], [[7], [3, 'dialogData']], [3, 'windowStatus']],
              [1, 'OPEN'],
            ],
          ],
          [[7], [3, 'isHeaderImageLoaded']],
        ]);
        Z([
          [2, '&&'],
          [[7], [3, 'dialogData']],
          [
            [2, '==='],
            [[6], [[7], [3, 'dialogData']], [3, 'windowStatus']],
            [1, 'OPEN'],
          ],
        ]);
        Z([3, 'activityDialog']);
        Z([
          [2, '==='],
          [[6], [[7], [3, 'dialogData']], [3, 'windowType']],
          [1, 'EAT_SAVE_MORE_PROMOTE'],
        ]);
        Z([3, 'onEatSaveMore']);
        Z([[7], [3, 'dialogData']]);
        Z([3, 'EAT_SAVE_MORE_PROMOTE']);
        Z([
          [2, '==='],
          [[6], [[7], [3, 'dialogData']], [3, 'windowType']],
          [1, 'MEMBER'],
        ]);
        Z([3, 'activityDialog__container activityDialog__member']);
        Z([3, 'activityDialog__container-header-items']);
        Z([
          [6],
          [[6], [[7], [3, 'dialogData']], [3, 'memberPopCouponInfo']],
          [3, 'memberGlobalDiscount'],
        ]);
        Z([
          [6],
          [[6], [[7], [3, 'dialogData']], [3, 'memberPopCouponInfo']],
          [3, 'memberGoodsDiscount'],
        ]);
        Z([
          [6],
          [[6], [[7], [3, 'dialogData']], [3, 'memberPopCouponInfo']],
          [3, 'memberPriceDiscount'],
        ]);
        Z([3, 'onMember']);
        Z(z[7]);
        Z([
          [2, '||'],
          [
            [2, '==='],
            [[6], [[7], [3, 'dialogData']], [3, 'windowType']],
            [1, 'COUPON'],
          ],
          [
            [2, '==='],
            [[6], [[7], [3, 'dialogData']], [3, 'windowType']],
            [1, 'MEMBER_AND_COUPON_PROMOTE'],
          ],
        ]);
        Z([3, 'activityDialog__container activityDialog__coupon']);
        Z([
          [2, '==='],
          [[6], [[7], [3, 'dialogData']], [3, 'windowType']],
          [1, 'COUPON'],
        ]);
        Z([
          [2, '==='],
          [[6], [[7], [3, 'dialogData']], [3, 'windowType']],
          [1, 'MEMBER_AND_COUPON_PROMOTE'],
        ]);
        Z(z[11]);
        Z(z[12]);
        Z(z[13]);
        Z(z[14]);
        Z([3, 'activityDialog__container-body']);
        Z(z[20]);
        Z([3, 'item']);
        Z([[6], [[7], [3, 'dialogData']], [3, 'coupons']]);
        Z([3, 'index']);
        Z([3, 'typeItem']);
        Z([[6], [[7], [3, 'item']], [3, 'orderTypesWithIcon']]);
        Z(z[30]);
        Z([
          [6],
          [[6], [[7], [3, 'item']], [3, 'orderTypesWithIcon']],
          [3, 'length'],
        ]);
        Z([
          [2, '==='],
          [[7], [3, 'typeItem']],
          [1, 'take_out_order'],
        ]);
        Z([
          [2, '==='],
          [[7], [3, 'typeItem']],
          [1, 'subscribe_order'],
        ]);
        Z([3, 'onCoupon']);
        Z(z[7]);
        Z([
          [2, '||'],
          [
            [2, '==='],
            [[6], [[7], [3, 'dialogData']], [3, 'windowType']],
            [1, 'MEMBER_CARD'],
          ],
          [
            [2, '==='],
            [[6], [[7], [3, 'dialogData']], [3, 'windowType']],
            [1, 'MEMBER_AND_MEMBER_CARD_PROMOTE'],
          ],
        ]);
        Z([3, 'activityDialog__container activityDialog__member-card']);
        Z([
          [2, '==='],
          [[6], [[7], [3, 'dialogData']], [3, 'windowType']],
          [1, 'MEMBER_CARD'],
        ]);
        Z([
          [2, '==='],
          [[6], [[7], [3, 'dialogData']], [3, 'windowType']],
          [1, 'MEMBER_AND_MEMBER_CARD_PROMOTE'],
        ]);
        Z(z[11]);
        Z(z[12]);
        Z(z[13]);
        Z(z[14]);
        Z(z[41]);
        Z([3, 'onMemberCard']);
        Z(z[7]);
        Z([
          [2, '||'],
          [
            [2, '==='],
            [[6], [[7], [3, 'dialogData']], [3, 'windowType']],
            [1, 'STORED_VALUE'],
          ],
          [
            [2, '==='],
            [[6], [[7], [3, 'dialogData']], [3, 'windowType']],
            [1, 'MEMBER_AND_STORED_PROMOTE'],
          ],
        ]);
        Z([3, 'activityDialog__container activityDialog__stored-value']);
        Z([
          [2, '==='],
          [[6], [[7], [3, 'dialogData']], [3, 'windowType']],
          [1, 'STORED_VALUE'],
        ]);
        Z([
          [2, '==='],
          [[6], [[7], [3, 'dialogData']], [3, 'windowType']],
          [1, 'MEMBER_AND_STORED_PROMOTE'],
        ]);
        Z(z[11]);
        Z(z[12]);
        Z(z[13]);
        Z(z[14]);
        Z(z[25]);
        Z(z[52]);
        Z(z[27]);
        Z([[6], [[7], [3, 'dialogData']], [3, 'storedValueRuleContents']]);
        Z(z[29]);
        Z([
          a,
          [3, 'activityDialog__container-body-items-item '],
          [
            [2, '?:'],
            [
              [6],
              [[7], [3, 'dialogData']],
              [3, 'hasStoredValueGiftBagAmountPointRule'],
            ],
            [1, 'has-gift-bag-amount-point'],
            [1, ''],
          ],
          [3, ' '],
          [
            [2, '?:'],
            [[6], [[7], [3, 'item']], [3, 'isSmall']],
            [1, 'activityDialog__container-body-items-item-small'],
            [1, ''],
          ],
        ]);
        Z([3, 'activityDialog__container-body-items-item-right']);
        Z([
          [2, '||'],
          [[6], [[7], [3, 'item']], [3, 'discountAmountLevel']],
          [[6], [[7], [3, 'item']], [3, 'redeemDiscount']],
        ]);
        Z([3, 'activityDialog__container-body-items-item-sub']);
        Z([[6], [[7], [3, 'item']], [3, 'discountAmountLevel']]);
        Z([[6], [[7], [3, 'item']], [3, 'redeemDiscount']]);
        Z([[6], [[7], [3, 'item']], [3, 'giftBagAmount']]);
        Z([[6], [[7], [3, 'item']], [3, 'point']]);
        Z([[6], [[7], [3, 'item']], [3, 'recommend']]);
        Z([[6], [[7], [3, 'item']], [3, 'redeemDiscountFormatted']]);
        Z([3, 'onStoredValue']);
        Z(z[7]);
        Z([3, 'STORED_VALUE']);
        Z([
          [2, '&&'],
          [
            [2, '&&'],
            [[7], [3, 'dialogData']],
            [
              [2, '==='],
              [[6], [[7], [3, 'dialogData']], [3, 'windowStatus']],
              [1, 'OPEN'],
            ],
          ],
          [[6], [[7], [3, 'dialogData']], [3, 'headPicture']],
        ]);
      })(__WXML_GLOBAL__.ops_cached.$gwx26_XC_6_2);
      return __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_2;
    }
    function gz$gwx26_XC_6_3() {
      if (__WXML_GLOBAL__.ops_cached.$gwx26_XC_6_3)
        return __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_3;
      __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_3 = [];
      (function (z) {
        var a = 11;
        function Z(ops) {
          z.push(ops);
        }
      })(__WXML_GLOBAL__.ops_cached.$gwx26_XC_6_3);
      return __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_3;
    }
    function gz$gwx26_XC_6_4() {
      if (__WXML_GLOBAL__.ops_cached.$gwx26_XC_6_4)
        return __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_4;
      __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_4 = [];
      (function (z) {
        var a = 11;
        function Z(ops) {
          z.push(ops);
        }
        Z([
          [2, '&&'],
          [[7], [3, 'adsQuery']],
          [[6], [[7], [3, 'adsQuery']], [3, 'pid']],
        ]);
        Z(z[0]);
        Z([3, 'onRequestShow']);
        Z([[7], [3, 'adsMpBridge']]);
        Z([[7], [3, 'adsQuery']]);
        Z([[7], [3, 'sqbBridge']]);
      })(__WXML_GLOBAL__.ops_cached.$gwx26_XC_6_4);
      return __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_4;
    }
    function gz$gwx26_XC_6_5() {
      if (__WXML_GLOBAL__.ops_cached.$gwx26_XC_6_5)
        return __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_5;
      __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_5 = [];
      (function (z) {
        var a = 11;
        function Z(ops) {
          z.push(ops);
        }
        Z([[6], [[7], [3, 'lists']], [3, 'length']]);
        Z([
          [2, '&&'],
          [[7], [3, 'lists']],
          [
            [2, '>'],
            [[6], [[7], [3, 'lists']], [3, 'length']],
            [1, 1],
          ],
        ]);
      })(__WXML_GLOBAL__.ops_cached.$gwx26_XC_6_5);
      return __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_5;
    }
    function gz$gwx26_XC_6_6() {
      if (__WXML_GLOBAL__.ops_cached.$gwx26_XC_6_6)
        return __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_6;
      __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_6 = [];
      (function (z) {
        var a = 11;
        function Z(ops) {
          z.push(ops);
        }
        Z([[7], [3, 'isPreview']]);
      })(__WXML_GLOBAL__.ops_cached.$gwx26_XC_6_6);
      return __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_6;
    }
    function gz$gwx26_XC_6_7() {
      if (__WXML_GLOBAL__.ops_cached.$gwx26_XC_6_7)
        return __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_7;
      __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_7 = [];
      (function (z) {
        var a = 11;
        function Z(ops) {
          z.push(ops);
        }
        Z([
          a,
          [3, 'w-auto mt-80 p-20 card-custom-class store-info-card '],
          [[7], [3, 'cardCustomClass']],
          [3, ' flex-column '],
        ]);
        Z([3, 'theme']);
        Z([3, 'header']);
        Z([3, 'pb-14 store-info-header']);
        Z([[6], [[7], [3, 'store']], [3, 'storeName']]);
        Z([
          a,
          [3, 'font-38 fw-500 title-class title '],
          [[7], [3, 'titleClass']],
        ]);
        Z([a, [3, 'flex-initial value-class '], [[7], [3, 'valueClass']]]);
        Z([3, 'right-icon']);
        Z([3, 'onServiceTypeClick']);
        Z([3, 'service-button-text-container']);
        Z([a, [3, 'pd-0 button-class button '], [[7], [3, 'buttonClass']]]);
        Z([
          [12],
          [[6], [[7], [3, 'utils']], [3, 'toStyle']],
          [
            [5],
            [
              [9],
              [
                [9],
                [[8], 'width', [1, '156rpx']],
                [[8], 'height', [1, '44rpx']],
              ],
              [[8], 'padding', [1, 0]],
            ],
          ],
        ]);
        Z([3, 'switch']);
        Z([
          a,
          [3, 'right-icon primary-foreground-color '],
          [[7], [3, 'iconClass']],
          [3, ' icon-class icon'],
        ]);
        Z([3, '22rpx']);
        Z([3, 'primary']);
        Z([3, 'footer']);
        Z([[7], [3, 'bulletin']]);
        Z([[7], [3, 'bulletinExpandShow']]);
        Z([3, 'onBulletinExpand']);
        Z([
          [12],
          [[6], [[6], [[7], [3, 'utils']], [3, 'i18n']], [3, 't']],
          [[5], [[5], [1, '折叠']], [[7], [3, 'i18nData']]],
        ]);
        Z([3, 'flex-baseline expand-custom-class']);
        Z([[7], [3, 'bulletinExpand']]);
        Z([
          [12],
          [[6], [[6], [[7], [3, 'utils']], [3, 'i18n']], [3, 't']],
          [[5], [[5], [1, '展开']], [[7], [3, 'i18nData']]],
        ]);
      })(__WXML_GLOBAL__.ops_cached.$gwx26_XC_6_7);
      return __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_7;
    }
    function gz$gwx26_XC_6_8() {
      if (__WXML_GLOBAL__.ops_cached.$gwx26_XC_6_8)
        return __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_8;
      __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_8 = [];
      (function (z) {
        var a = 11;
        function Z(ops) {
          z.push(ops);
        }
        Z([
          a,
          [3, 'address-block-wrap custom-class '],
          [[7], [3, 'customClass']],
        ]);
        Z([[6], [[7], [3, 'areas']], [3, 'areas']]);
        Z([3, 'index']);
        Z([
          [2, '<'],
          [[7], [3, 'index']],
          [1, 2],
        ]);
        Z([3, 'mb-20']);
        Z([[6], [[7], [3, 'item']], [3, 'name']]);
        Z([3, 'text-28 color-black mr-20']);
        Z([[6], [[7], [3, 'item']], [3, 'distance']]);
        Z([3, 'text-24 address-list-item-value']);
        Z([
          [2, '>'],
          [[6], [[6], [[7], [3, 'areas']], [3, 'areas']], [3, 'length']],
          [1, 2],
        ]);
        Z([3, 'onExpand']);
        Z([3, 'pb-20']);
        Z([
          [12],
          [[6], [[6], [[7], [3, 'utils']], [3, 'i18n']], [3, 't']],
          [[5], [[5], [1, '查看更多']], [[7], [3, 'i18nData']]],
        ]);
        Z([[7], [3, 'showTips']]);
        Z([3, 'onClose']);
        Z([3, 'close']);
        Z(z[15]);
        Z([3, '16']);
        Z(z[17]);
      })(__WXML_GLOBAL__.ops_cached.$gwx26_XC_6_8);
      return __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_8;
    }
    function gz$gwx26_XC_6_9() {
      if (__WXML_GLOBAL__.ops_cached.$gwx26_XC_6_9)
        return __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_9;
      __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_9 = [];
      (function (z) {
        var a = 11;
        function Z(ops) {
          z.push(ops);
        }
        Z([3, 'merchant-detail h-full-100 bg-f5']);
        Z([
          [2, '!'],
          [[7], [3, 'show']],
        ]);
        Z([3, 'callPhone']);
        Z([3, 'merchant-detail-phone']);
        Z([
          [12],
          [[6], [[7], [3, 'utils']], [3, 'toStyle']],
          [[5], [[6], [[7], [3, 'config']], [3, 'merchantDetailPhoneStyle']]],
        ]);
        Z(z[2]);
        Z([3, 'merchant-detail-phone-icon']);
        Z([3, 'phone-brief']);
        Z([3, '20']);
        Z(z[8]);
        Z([3, 'merchant-detail-card bg-white mb-20 pd-30 text-24 color-666']);
        Z([3, '#cccccc']);
        Z([3, 'mr-8']);
        Z([3, 'industry']);
        Z([3, '13']);
        Z(z[14]);
        Z([
          [2, '!=='],
          [[7], [3, 'serviceType']],
          [1, 2],
        ]);
        Z(z[11]);
        Z(z[12]);
        Z([3, 'distribution']);
        Z(z[14]);
        Z(z[14]);
        Z([3, 'flex flex-item flex-baseline']);
        Z(z[11]);
        Z(z[12]);
        Z([3, 'clock']);
        Z(z[14]);
        Z(z[14]);
        Z([[7], [3, 'serviceType']]);
        Z(z[11]);
        Z(z[12]);
        Z([3, 'check']);
        Z(z[14]);
        Z(z[14]);
        Z([
          [2, '&&'],
          [
            [2, '==='],
            [[7], [3, 'serviceTypeName']],
            [1, 'take_out_order'],
          ],
          [[7], [3, 'showMerchantQualification']],
        ]);
        Z([3, 'goMerchantQualification']);
        Z([3, 'detail-item flex-row']);
        Z(z[11]);
        Z(z[12]);
        Z([3, 'medal']);
        Z(z[14]);
        Z(z[14]);
        Z(z[11]);
        Z([3, 'arrow']);
        Z([3, '180']);
        Z([3, '10']);
        Z(z[45]);
      })(__WXML_GLOBAL__.ops_cached.$gwx26_XC_6_9);
      return __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_9;
    }
    function gz$gwx26_XC_6_10() {
      if (__WXML_GLOBAL__.ops_cached.$gwx26_XC_6_10)
        return __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_10;
      __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_10 = [];
      (function (z) {
        var a = 11;
        function Z(ops) {
          z.push(ops);
        }
        Z([3, 'toOrderDetail']);
        Z([
          [12],
          [[6], [[7], [3, 'utils']], [3, 'classNames']],
          [[5], [1, 'message-wrap']],
        ]);
        Z([
          a,
          [3, 'top:calc('],
          [[6], [[7], [3, 'headStyles']], [3, 'height']],
          [3, ' + 10px)'],
        ]);
        Z([[6], [[7], [3, 'order']], [3, 'table_no']]);
      })(__WXML_GLOBAL__.ops_cached.$gwx26_XC_6_10);
      return __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_10;
    }
    function gz$gwx26_XC_6_11() {
      if (__WXML_GLOBAL__.ops_cached.$gwx26_XC_6_11)
        return __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_11;
      __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_11 = [];
      (function (z) {
        var a = 11;
        function Z(ops) {
          z.push(ops);
        }
        Z([[7], [3, 'content']]);
        Z([3, 'onClick']);
        Z([3, 'onClose']);
        Z([3, 'flex flex-center']);
        Z([[7], [3, 'showPopup']]);
        Z([3, '1099']);
      })(__WXML_GLOBAL__.ops_cached.$gwx26_XC_6_11);
      return __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_11;
    }
    function gz$gwx26_XC_6_12() {
      if (__WXML_GLOBAL__.ops_cached.$gwx26_XC_6_12)
        return __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_12;
      __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_12 = [];
      (function (z) {
        var a = 11;
        function Z(ops) {
          z.push(ops);
        }
        Z([3, 'onClick']);
        Z([
          a,
          [3, 'custom-class '],
          [[7], [3, 'customClass']],
          [3, ' recent-goods flex-row flex-center-y'],
        ]);
        Z([3, 'recent-goods-pic']);
        Z([1, 24]);
        Z([1, false]);
        Z([
          [2, '||'],
          [[6], [[7], [3, 'goods']], [3, 'photo_url']],
          [[7], [3, 'defaultImageUrl']],
        ]);
        Z(z[3]);
        Z([3, 'smart-price-class__recent mr-10']);
        Z([[7], [3, 'originalPrice']]);
        Z([3, 'after']);
        Z([[7], [3, 'displayPrice']]);
        Z([
          [2, '?:'],
          [[7], [3, 'priceSuffix']],
          [
            [12],
            [[6], [[6], [[7], [3, 'utils']], [3, 'i18n']], [3, 't']],
            [[5], [[5], [[7], [3, 'priceSuffix']]], [[7], [3, 'i18nData']]],
          ],
          [1, ''],
        ]);
        Z([3, 'recent-goods-counter relative']);
        Z([3, 'onAuthorized']);
        Z([3, 'onPlus']);
        Z([3, 'showToastMessage']);
        Z([
          a,
          [3, 'counter-class custom-counter-class '],
          [[7], [3, 'counterClass']],
          [3, ' '],
          [[7], [3, 'counterCustomClass']],
        ]);
        Z([[7], [3, 'disabled']]);
        Z([3, 'auth-user']);
        Z([a, [3, 'counter-icon-class '], [[7], [3, 'counterIconClass']]]);
        Z(z[4]);
        Z([[6], [[7], [3, 'goods']], [3, 'sku']]);
        Z([
          [12],
          [[6], [[6], [[7], [3, 'utils']], [3, 'i18n']], [3, 't']],
          [[5], [[5], [1, '仅剩余#{max}份']], [[7], [3, 'i18nData']]],
        ]);
        Z(z[4]);
        Z([[7], [3, 'sqbBridge']]);
        Z([[7], [3, 'addedNum']]);
        Z([[7], [3, 'weixinAuthData']]);
        Z(z[25]);
        Z([1, true]);
        Z([3, 'recent-badge']);
        Z(z[25]);
      })(__WXML_GLOBAL__.ops_cached.$gwx26_XC_6_12);
      return __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_12;
    }
    function gz$gwx26_XC_6_13() {
      if (__WXML_GLOBAL__.ops_cached.$gwx26_XC_6_13)
        return __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_13;
      __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_13 = [];
      (function (z) {
        var a = 11;
        function Z(ops) {
          z.push(ops);
        }
        Z([3, 'onScroll']);
        Z([
          a,
          [3, 'recommend-scroll custom-class '],
          [[7], [3, 'customClass']],
        ]);
        Z([[7], [3, 'recommends']]);
        Z([3, 'uuid']);
        Z([3, 'recommend-badge-class']);
        Z([3, 'authOnceCallback']);
        Z([3, 'onTapGoodChoose']);
        Z(z[6]);
        Z([3, 'onGoodsClick']);
        Z([3, 'onAddToCart']);
        Z([3, 'handleToastMessage']);
        Z([3, 'single']);
        Z([
          a,
          [3, 'goods-item-class recommend-goods-item '],
          [[7], [3, 'goodsItemClass']],
        ]);
        Z([[7], [3, 'disabled']]);
        Z([3, 'auth-user']);
        Z([1, 97]);
        Z(z[15]);
        Z([[7], [3, 'i18nData']]);
        Z([[7], [3, 'item']]);
        Z([[7], [3, 'isUseLocalCart']]);
        Z([
          [2, '<='],
          [[6], [[7], [3, 'recommends']], [3, 'length']],
          [1, 3],
        ]);
        Z([3, 'vertical']);
        Z([a, [3, 'plus-icon-class '], [[7], [3, 'plusIconClass']]]);
        Z([1, false]);
        Z([1, true]);
        Z([1, 1]);
        Z(z[23]);
        Z(z[23]);
        Z(z[23]);
        Z(z[23]);
        Z(z[23]);
        Z([[7], [3, 'sqbBridge']]);
        Z([3, 'image']);
        Z([[7], [3, 'weixinAuthData']]);
      })(__WXML_GLOBAL__.ops_cached.$gwx26_XC_6_13);
      return __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_13;
    }
    function gz$gwx26_XC_6_14() {
      if (__WXML_GLOBAL__.ops_cached.$gwx26_XC_6_14)
        return __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_14;
      __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_14 = [];
      (function (z) {
        var a = 11;
        function Z(ops) {
          z.push(ops);
        }
        Z([3, 'relative smart-main-provider']);
        Z([3, 'dialog-class']);
        Z([3, 'main-provider']);
        Z([[7], [3, 'mpBridge']]);
        Z([[7], [3, 'sqbBridge']]);
        Z([3, 'smart-i18n-provider']);
        Z(z[3]);
        Z(z[4]);
        Z([
          a,
          [3, ' '],
          [
            [12],
            [[6], [[7], [3, 'utils']], [3, 'classNames']],
            [
              [5],
              [[5], [1, 'page-home theme-style']],
              [
                [9],
                [
                  [8],
                  'gridMode',
                  [
                    [2, '==='],
                    [[7], [3, 'goodsDisplayMode']],
                    [1, 1],
                  ],
                ],
                [
                  [8],
                  'listMode',
                  [
                    [2, '!=='],
                    [[7], [3, 'goodsDisplayMode']],
                    [1, 1],
                  ],
                ],
              ],
            ],
          ],
        ]);
        Z([[6], [[7], [3, 'home']], [3, 'onScrollHomePage']]);
        Z([[6], [[7], [3, 'home']], [3, 'onScrollToLower']]);
        Z([1, false]);
        Z([3, 'h-full relative container scroll-content-wrap']);
        Z([[7], [3, 'goodsDisplayMode']]);
        Z([[7], [3, 'isRetail']]);
        Z([[7], [3, 'simplePages']]);
        Z([[7], [3, 'status_bar_height']]);
        Z([[6], [[7], [3, 'systemInfo']], [3, 'windowHeight']]);
        Z([1, 100]);
        Z(z[10]);
        Z([[7], [3, 'currentCategoryIdAnchor']]);
        Z([
          [2, '?:'],
          [[7], [3, 'isRetail']],
          [1, ''],
          [[7], [3, 'goodsListScrollTop']],
        ]);
        Z([
          a,
          [3, 'pointer-events:'],
          [
            [2, '?:'],
            [[7], [3, 'isGoodsListRendered']],
            [1, 'auto'],
            [1, 'none'],
          ],
          [3, ';'],
        ]);
        Z([3, 'content']);
        Z([
          [2, '?:'],
          [[7], [3, 'loading']],
          [1, 'opacity: 0; pointer-events: none; will-change: opacity;'],
          [1, 'opacity: 1; pointer-events: auto; will-change: opacity;'],
        ]);
        Z([[7], [3, 'activity']]);
        Z([[7], [3, 'bulletin']]);
        Z([[7], [3, 'bulletinExpand']]);
        Z([3, 'store-info-button-class']);
        Z([3, 'mx-30 store-info-card-custom-class']);
        Z([3, 'onBulletinExpand']);
        Z([3, 'onTapChangeServiceType']);
        Z([3, 'store-info-class pb-16']);
        Z([[7], [3, 'discountTag']]);
        Z([[7], [3, 'i18nData']]);
        Z([3, 'store-info-icon-class']);
        Z(z[3]);
        Z([
          [12],
          [[6], [[6], [[7], [3, 'utils']], [3, 'i18n']], [3, 't']],
          [
            [5],
            [
              [5],
              [
                [6],
                [
                  [6],
                  [[7], [3, 'serviceTypeList']],
                  [[7], [3, 'currentServiceTypeIndex']],
                ],
                [3, 'name'],
              ],
            ],
            [[7], [3, 'i18nData']],
          ],
        ]);
        Z(z[4]);
        Z([[7], [3, 'store']]);
        Z([3, 'store-info-title-class']);
        Z(z[25]);
        Z([3, 'onMkssCouponTagHidden']);
        Z([[7], [3, 'config']]);
        Z(z[3]);
        Z(z[4]);
        Z([
          [2, '||'],
          [[6], [[7], [3, 'store']], [3, 'id']],
          [[6], [[7], [3, 'store']], [3, 'storeId']],
        ]);
        Z([[7], [3, 'mkssTheme']]);
        Z([[6], [[7], [3, 'config']], [3, 'themeName']]);
        Z([[6], [[7], [3, 'discountTag']], [3, 'length']]);
        Z(z[33]);
        Z([3, '*this']);
        Z([3, 'px-10 mt-8 mx-4 leading-150 discount-tag-class']);
        Z([[7], [3, 'theme']]);
        Z([3, 'primary']);
        Z(z[46]);
        Z([3, 'onCustomerToMember']);
        Z([3, 'onMemberPoints']);
        Z(z[43]);
        Z([3, 'mkss-store-member-info-card mx-30 mt-4 mb-10']);
        Z([3, 'auth-login']);
        Z([3, 'auth-phone']);
        Z(z[3]);
        Z(z[4]);
        Z(z[46]);
        Z(z[47]);
        Z([
          [2, '&&'],
          [[6], [[7], [3, 'areas']], [3, 'enabled']],
          [
            [2, '==='],
            [[7], [3, 'serviceTypeName']],
            [[7], [3, 'TAKE_OUT_ORDER']],
          ],
        ]);
        Z([[7], [3, 'areas']]);
        Z([3, 'onOptAddressList']);
        Z([3, 'address-block']);
        Z([3, 'custom-tips-class']);
        Z(z[34]);
        Z([1, 0]);
        Z([3, 'tabs']);
        Z([3, 'mx-30']);
        Z([3, 'tab-active-class']);
        Z([3, 'flex-none']);
        Z([3, 'tab-underline-class']);
        Z([3, 'tabs-nav-class grid grid-flow-col flex-left']);
        Z([3, 'tabs-content-class']);
        Z([3, 'nav-right']);
        Z([
          [2, '&&'],
          [
            [2, '==='],
            [[7], [3, 'serviceType']],
            [1, 2],
          ],
          [
            [2, '||'],
            [
              [2, '==='],
              [[7], [3, 'jjzBusinessType']],
              [1, 1],
            ],
            [
              [2, '==='],
              [[7], [3, 'jjzBusinessType']],
              [1, 2],
            ],
          ],
        ]);
        Z([3, 'tab tab--order']);
        Z([
          [12],
          [[6], [[6], [[7], [3, 'utils']], [3, 'i18n']], [3, 't']],
          [[5], [[5], [1, '点单']], [[7], [3, 'i18nData']]],
        ]);
        Z([3, 'tab-content']);
        Z([3, 'adsense-box']);
        Z([3, 'adsense-list-wrap']);
        Z([[7], [3, 'adsenseLists']]);
        Z(z[4]);
        Z([[7], [3, 'aopTrackParams']]);
        Z([
          [2, '&&'],
          [[7], [3, 'showAdFlag']],
          [
            [2, '!'],
            [
              [2, '&&'],
              [[7], [3, 'adsenseLists']],
              [[6], [[7], [3, 'adsenseLists']], [3, 'length']],
            ],
          ],
        ]);
        Z([3, 'onAdsBannerSuccess']);
        Z(z[86]);
        Z([
          a,
          [3, 'overflow: hidden;'],
          [
            [2, '?:'],
            [[7], [3, 'showAdsBanner']],
            [1, 'height: 220rpx; border-radius: 16rpx;'],
            [1, 'height: 0rpx; margin: 0rpx'],
          ],
        ]);
        Z([3, 'ads-banner']);
        Z([[7], [3, 'adsQuery']]);
        Z(z[4]);
        Z(z[39]);
        Z([
          [2, '&&'],
          [
            [2, '==='],
            [[7], [3, 'recommendShowWay']],
            [1, 'horizontal'],
          ],
          [
            [2, '>'],
            [[6], [[7], [3, 'recommends']], [3, 'length']],
            [1, 0],
          ],
        ]);
        Z([
          3,
          'mt-20 mx-30 w-ful-100 overflow-hidden card-class recommend-card-class',
        ]);
        Z([3, 'display:inline-flex']);
        Z([3, 'recommend-card-class']);
        Z([3, 'onAuthOnceUser']);
        Z([3, 'onTapGoodChoose']);
        Z([3, 'onTapGoodItem']);
        Z([3, 'onGoodsClick']);
        Z([3, 'onAddToCart']);
        Z([3, 'handleToastMessage']);
        Z([3, 'recommend-class']);
        Z([
          [2, '!'],
          [[7], [3, 'canPlaceOrder']],
        ]);
        Z([3, 'auth-user']);
        Z([3, 'goods-item-class']);
        Z(z[34]);
        Z([[7], [3, 'isUseLocalCart']]);
        Z(z[46]);
        Z([3, 'recommend-title-class']);
        Z([[7], [3, 'recommends']]);
        Z(z[4]);
        Z(z[98]);
        Z([[7], [3, 'weixinAuthData']]);
        Z(z[14]);
        Z([
          [2, '==='],
          [[7], [3, 'goodsDisplayMode']],
          [1, 1],
        ]);
        Z([
          [2, '!'],
          [[7], [3, 'loading']],
        ]);
        Z([3, 'submit-bar-action-sheet']);
        Z(z[102]);
        Z([3, 'onRemoveFromCart']);
        Z([3, 'bindCartFocusClick']);
        Z(z[105]);
        Z([3, 'onCouponGoodsCount']);
        Z([3, 'onVisibleChange']);
        Z([3, 'handleClearCartDialog']);
        Z(z[107]);
        Z([3, 'onStoredRuleSelectedChange']);
        Z([3, 'onPlaceOrder']);
        Z(z[106]);
        Z([3, 'submit-bar']);
        Z([[7], [3, 'discount']]);
        Z(z[60]);
        Z(z[61]);
        Z(z[110]);
        Z([3, 'mkss-coupon-goods-available']);
        Z([3, 'mkss-stored-activity-in-cart']);
        Z(z[111]);
        Z(z[34]);
        Z(z[135]);
        Z([[7], [3, 'isStoredPaySelected']]);
        Z(z[113]);
        Z(z[3]);
        Z([[7], [3, 'mustOrderTip']]);
        Z([[7], [3, 'serviceType']]);
        Z([[7], [3, 'serviceTypeName']]);
        Z([[7], [3, 'isCartShow']]);
        Z(z[4]);
        Z(z[39]);
        Z([3, '--popup-background-color:transparent']);
        Z(z[47]);
        Z(z[119]);
        Z([[7], [3, 'isSelectedMustGoods']]);
        Z([3, 'flex-center']);
        Z([3, 'width:100%;height:100%']);
        Z([[7], [3, 'isLowerMinDeliveryPrice']]);
        Z([3, 'onTapAuthUser']);
        Z([3, 'width:100%;height:100%;position:relative']);
        Z([
          [2, '&&'],
          [
            [2, '&&'],
            [
              [2, '||'],
              [[6], [[7], [3, 'weixinAuthData']], [3, 'shouldAuthPhone']],
              [[7], [3, 'aliShouldAuthPhone']],
            ],
            [
              [2, '!'],
              [[6], [[7], [3, 'sqbBridge']], [3, 'is_MY_CAMPUS']],
            ],
          ],
          [[7], [3, 'IS_ENABLE_AUTH_PHONE']],
        ]);
        Z([3, 'onAuthPhoneCallbackDeny']);
        Z([3, 'onAuthPhoneCallbackError']);
        Z([3, 'onAuthPhoneCallback']);
        Z([3, 'abs-full unvisible auth-phone']);
        Z(z[167]);
        Z(z[4]);
        Z([[7], [3, 'needAuthPrivacyList']]);
        Z([[7], [3, 'authLoginTarget']]);
        Z([
          [2, '&&'],
          [
            [2, '&&'],
            [[7], [3, 'aliShouldAuthPhone']],
            [[6], [[7], [3, 'sqbBridge']], [3, 'is_MY_CAMPUS']],
          ],
          [[7], [3, 'IS_ENABLE_AUTH_PHONE']],
        ]);
        Z([3, 'tab tab--merchant']);
        Z([
          [12],
          [[6], [[6], [[7], [3, 'utils']], [3, 'i18n']], [3, 't']],
          [[5], [[5], [1, '商家']], [[7], [3, 'i18nData']]],
        ]);
        Z(z[122]);
        Z(z[34]);
        Z(z[39]);
        Z(z[149]);
        Z([[7], [3, 'serviceTypeList']]);
        Z(z[150]);
        Z(z[122]);
        Z(z[4]);
        Z([3, 'flex:1']);
        Z([[7], [3, 'isSaleDialogShow']]);
        Z([3, 'onSaleDialogClose']);
        Z([
          [12],
          [[6], [[6], [[7], [3, 'utils']], [3, 'i18n']], [3, 't']],
          [[5], [[5], [1, '我知道了']], [[7], [3, 'i18nData']]],
        ]);
        Z([3, 'external']);
        Z(z[1]);
        Z([3, 'time-dialog']);
        Z(z[184]);
        Z([
          [12],
          [[6], [[6], [[7], [3, 'utils']], [3, 'i18n']], [3, 't']],
          [
            [5],
            [[5], [[6], [[7], [3, 'salesTimeInfo']], [3, 'title']]],
            [[7], [3, 'i18nData']],
          ],
        ]);
        Z([3, 'onServiceSwitchEnter']);
        Z([
          [12],
          [[6], [[6], [[7], [3, 'utils']], [3, 'i18n']], [3, 't']],
          [[5], [[5], [1, '确认']], [[7], [3, 'i18nData']]],
        ]);
        Z([3, 'service-type-dialog-class']);
        Z([3, 'service-type-dialog']);
        Z([[7], [3, 'selectServiceTypeShow']]);
        Z([
          [12],
          [[6], [[6], [[7], [3, 'utils']], [3, 'i18n']], [3, 't']],
          [[5], [[5], [1, '请选择服务方式']], [[7], [3, 'i18nData']]],
        ]);
        Z(z[179]);
        Z([3, 'serviceTypeName']);
        Z([3, 'onServiceSwitch']);
        Z([
          [12],
          [[6], [[7], [3, 'utils']], [3, 'classNames']],
          [
            [5],
            [[5], [1, 'service-types-item flex-row flex-center-y']],
            [[8], 'active', [[6], [[7], [3, 'item']], [3, 'active']]],
          ],
        ]);
        Z([[6], [[7], [3, 'item']], [3, 'serviceTypeName']]);
        Z([[6], [[7], [3, 'item']], [3, 'active']]);
        Z([3, 'tick']);
        Z([3, '22PX']);
        Z([[7], [3, 'showSelectUserCount']]);
        Z(z[107]);
        Z([3, 'selectUserCountCallback']);
        Z(z[34]);
        Z([[7], [3, 'lang']]);
        Z(z[206]);
        Z([[7], [3, 'tableName']]);
        Z([3, 'onPageContainerAfterLeave']);
        Z([3, 'background-color: transparent;']);
        Z([[7], [3, 'goodDetailShow']]);
        Z([1, 11000]);
        Z([[7], [3, 'cartDataForGoodsDetail']]);
        Z(z[106]);
        Z(z[102]);
        Z([3, 'onCloseGoodDetailSheet']);
        Z(z[107]);
        Z(z[43]);
        Z([3, 'goods-detail']);
        Z(z[109]);
        Z([[7], [3, 'imageDisplayConfig']]);
        Z(z[60]);
        Z(z[61]);
        Z(z[110]);
        Z([3, 'mkss-stored-activity-in-material']);
        Z([
          [6],
          [[6], [[7], [3, 'theme']], [3, 'config']],
          [1, 'sales-tag-class'],
        ]);
        Z(z[34]);
        Z([3, 'goods-detail-image']);
        Z([[7], [3, 'currentGood']]);
        Z(z[14]);
        Z(z[3]);
        Z([[7], [3, 'ranking']]);
        Z(z[215]);
        Z(z[4]);
        Z(z[39]);
        Z(z[47]);
        Z(z[119]);
        Z([3, 'onAddressSheetClose']);
        Z([3, 'address-sheet-class']);
        Z([3, 'action-sheet-close-class']);
        Z(z[243]);
        Z([[7], [3, 'showAddressSheet']]);
        Z([
          [12],
          [[6], [[6], [[7], [3, 'utils']], [3, 'i18n']], [3, 't']],
          [[5], [[5], [1, '支持配送地址']], [[7], [3, 'i18nData']]],
        ]);
        Z(z[242]);
        Z([3, 'address-sheet-close-icon']);
        Z([3, 'close']);
        Z([3, '22']);
        Z([3, 'header-right-slot']);
        Z([[6], [[7], [3, 'areas']], [3, 'areas']]);
        Z([3, 'id']);
        Z([3, 'address-item']);
        Z([3, 'pt-30 pb-30']);
        Z([[6], [[7], [3, 'item']], [3, 'name']]);
        Z([3, 'text-30 text-black mr-20']);
        Z([[6], [[7], [3, 'item']], [3, 'distance']]);
        Z([3, 'address-item-value']);
        Z([[7], [3, 'noticeShowType']]);
        Z(z[34]);
        Z(z[1]);
        Z(z[261]);
        Z(z[4]);
        Z([3, 'clearCachedData']);
        Z(z[3]);
        Z([3, 'onAopRequestShow']);
        Z([3, 'onAopClose']);
        Z(z[39]);
        Z([3, 'order-popup']);
        Z(z[149]);
        Z(z[4]);
        Z([[7], [3, 'ENABLE_MKSS_DIALOG']]);
        Z([3, 'onCloseMkssActivityDialog']);
        Z(z[43]);
        Z([[7], [3, 'syncWechatDevCode']]);
        Z(z[60]);
        Z(z[61]);
        Z([3, 'send-coupon']);
        Z(z[3]);
        Z([[7], [3, 'mkssActivityDialogParams']]);
        Z(z[150]);
        Z(z[4]);
        Z(z[46]);
        Z(z[47]);
        Z([
          [2, '&&'],
          [
            [2, '&&'],
            [
              [2, '!'],
              [[7], [3, 'selectServiceTypeShow']],
            ],
            [[7], [3, 'activityDialogShow']],
          ],
          [
            [2, '!'],
            [[7], [3, 'activityDialogShowed']],
          ],
        ]);
        Z([3, 'onGoodsCouponDialogChecked']);
        Z([3, 'onGoodsCouponDialogVisibleChange']);
        Z(z[43]);
        Z([[7], [3, 'emenuChannel']]);
        Z([[6], [[7], [3, 'store']], [3, 'merchantId']]);
        Z(z[3]);
        Z(z[150]);
        Z(z[4]);
        Z([[6], [[7], [3, 'store']], [3, 'storeId']]);
        Z(z[47]);
        Z(z[48]);
        Z([[7], [3, 'goodsCouponDialogVisible']]);
        Z([[7], [3, 'enterCountShow']]);
        Z([3, 'cancelCountChange']);
        Z([3, 'confirmCountChange']);
        Z(z[107]);
        Z(z[34]);
        Z([[7], [3, 'currentEnterGoods']]);
        Z([[7], [3, 'mbBridge']]);
        Z(z[4]);
      })(__WXML_GLOBAL__.ops_cached.$gwx26_XC_6_14);
      return __WXML_GLOBAL__.ops_cached.$gwx26_XC_6_14;
    }
    __WXML_GLOBAL__.ops_set.$gwx26_XC_6 = z;
    __WXML_GLOBAL__.ops_init.$gwx26_XC_6 = true;
    var x = [
      './E1QDEFPQUJWB/miniprogram_npm/@sqb/ads-multiple-banner/src/index.wxml',
      './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/activityDialog/activityDialog.wxml',
      './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/activityDialog/components/containerFooter/containerFooter.wxml',
      './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/ads/index.wxml',
      './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/adsense-list/index.wxml',
      './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/preview/index.wxml',
      './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/store-info/index.wxml',
      './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/address-block/index.wxml',
      './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/merchant-detail/index.wxml',
      './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/order-message/index.wxml',
      './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/popover/index.wxml',
      './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/recent-goods/index.wxml',
      './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/recommend/index.wxml',
      './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/index.wxml',
      './template/header-icons.wxml',
      './template/retail.wxml',
      './template/grid.wxml',
      './template/list.wxml',
    ];
    d_[x[0]] = {};
    var m0 = function (e, s, r, gg) {
      var z = gz$gwx26_XC_6_1();
      var lWC = _n('view');
      _rz(z, lWC, 'class', 0, e, s, gg);
      var tYC = _v();
      _(lWC, tYC);
      var eZC = function (o2C, b1C, x3C, gg) {
        var f5C = _n('view');
        _rz(z, f5C, 'class', 4, o2C, b1C, gg);
        var c6C = _v();
        _(f5C, c6C);
        if (_oz(z, 5, o2C, b1C, gg)) {
          c6C.wxVkey = 1;
        }
        var h7C = _v();
        _(f5C, h7C);
        if (_oz(z, 6, o2C, b1C, gg)) {
          h7C.wxVkey = 1;
        }
        var o8C = _v();
        _(f5C, o8C);
        if (_oz(z, 7, o2C, b1C, gg)) {
          o8C.wxVkey = 1;
        }
        var c9C = _n('view');
        var o0C = _v();
        _(c9C, o0C);
        if (_oz(z, 8, o2C, b1C, gg)) {
          o0C.wxVkey = 1;
        }
        var lAD = _v();
        _(c9C, lAD);
        if (_oz(z, 9, o2C, b1C, gg)) {
          lAD.wxVkey = 1;
        }
        var aBD = _v();
        _(c9C, aBD);
        if (_oz(z, 10, o2C, b1C, gg)) {
          aBD.wxVkey = 1;
        }
        var tCD = _v();
        _(c9C, tCD);
        if (_oz(z, 11, o2C, b1C, gg)) {
          tCD.wxVkey = 1;
        }
        o0C.wxXCkey = 1;
        lAD.wxXCkey = 1;
        aBD.wxXCkey = 1;
        tCD.wxXCkey = 1;
        _(f5C, c9C);
        c6C.wxXCkey = 1;
        h7C.wxXCkey = 1;
        o8C.wxXCkey = 1;
        _(x3C, f5C);
        return x3C;
      };
      tYC.wxXCkey = 2;
      _2z(z, 3, eZC, e, s, gg, tYC, 'value', 'idx', '');
      var eDD = _mz(
        z,
        'view',
        ['catchtouchmove', 12, 'style', 1],
        [],
        e,
        s,
        gg
      );
      var bED = _v();
      _(eDD, bED);
      var oFD = function (oHD, xGD, fID, gg) {
        var hKD = _v();
        _(fID, hKD);
        if (_oz(z, 17, oHD, xGD, gg)) {
          hKD.wxVkey = 1;
        }
        hKD.wxXCkey = 1;
        return fID;
      };
      bED.wxXCkey = 2;
      _2z(z, 16, oFD, e, s, gg, bED, 'value', 'idx', '');
      _(lWC, eDD);
      var oLD = _v();
      _(lWC, oLD);
      var cMD = function (lOD, oND, aPD, gg) {
        var eRD = _v();
        _(aPD, eRD);
        if (_oz(z, 21, lOD, oND, gg)) {
          eRD.wxVkey = 1;
        }
        eRD.wxXCkey = 1;
        return aPD;
      };
      oLD.wxXCkey = 2;
      _2z(z, 20, cMD, e, s, gg, oLD, 'value', 'idx', '');
      var bSD = _v();
      _(lWC, bSD);
      var oTD = function (oVD, xUD, fWD, gg) {
        var hYD = _v();
        _(fWD, hYD);
        if (_oz(z, 25, oVD, xUD, gg)) {
          hYD.wxVkey = 1;
        }
        hYD.wxXCkey = 1;
        return fWD;
      };
      bSD.wxXCkey = 2;
      _2z(z, 24, oTD, e, s, gg, bSD, 'item_child', 'index', '');
      var aXC = _v();
      _(lWC, aXC);
      if (_oz(z, 26, e, s, gg)) {
        aXC.wxVkey = 1;
      }
      aXC.wxXCkey = 1;
      _(r, lWC);
      return r;
    };
    e_[x[0]] = { f: m0, j: [], i: [], ti: [], ic: [] };
    d_[x[1]] = {};
    var m1 = function (e, s, r, gg) {
      var z = gz$gwx26_XC_6_2();
      var c1D = _v();
      _(r, c1D);
      if (_oz(z, 0, e, s, gg)) {
        c1D.wxVkey = 1;
        var l3D = _mz(
          z,
          'x-dialog',
          ['background', 1, 'visible', 1],
          [],
          e,
          s,
          gg
        );
        var a4D = _v();
        _(l3D, a4D);
        if (_oz(z, 3, e, s, gg)) {
          a4D.wxVkey = 1;
          var t5D = _n('view');
          _rz(z, t5D, 'class', 4, e, s, gg);
          var e6D = _v();
          _(t5D, e6D);
          if (_oz(z, 5, e, s, gg)) {
            e6D.wxVkey = 1;
            var fAE = _mz(
              z,
              'container-footer',
              ['bindonButtonClick', 6, 'dialogData', 1, 'type', 2],
              [],
              e,
              s,
              gg
            );
            _(e6D, fAE);
          }
          var b7D = _v();
          _(t5D, b7D);
          if (_oz(z, 9, e, s, gg)) {
            b7D.wxVkey = 1;
            var cBE = _n('view');
            _rz(z, cBE, 'class', 10, e, s, gg);
            var hCE = _n('view');
            _rz(z, hCE, 'class', 11, e, s, gg);
            var oDE = _v();
            _(hCE, oDE);
            if (_oz(z, 12, e, s, gg)) {
              oDE.wxVkey = 1;
            }
            var cEE = _v();
            _(hCE, cEE);
            if (_oz(z, 13, e, s, gg)) {
              cEE.wxVkey = 1;
            }
            var oFE = _v();
            _(hCE, oFE);
            if (_oz(z, 14, e, s, gg)) {
              oFE.wxVkey = 1;
            }
            oDE.wxXCkey = 1;
            cEE.wxXCkey = 1;
            oFE.wxXCkey = 1;
            _(cBE, hCE);
            var lGE = _mz(
              z,
              'container-footer',
              ['bindonButtonClick', 15, 'dialogData', 1],
              [],
              e,
              s,
              gg
            );
            _(cBE, lGE);
            _(b7D, cBE);
          }
          var o8D = _v();
          _(t5D, o8D);
          if (_oz(z, 17, e, s, gg)) {
            o8D.wxVkey = 1;
            var aHE = _n('view');
            _rz(z, aHE, 'class', 18, e, s, gg);
            var tIE = _v();
            _(aHE, tIE);
            if (_oz(z, 19, e, s, gg)) {
              tIE.wxVkey = 1;
            }
            var eJE = _v();
            _(aHE, eJE);
            if (_oz(z, 20, e, s, gg)) {
              eJE.wxVkey = 1;
              var bKE = _n('view');
              _rz(z, bKE, 'class', 21, e, s, gg);
              var oLE = _v();
              _(bKE, oLE);
              if (_oz(z, 22, e, s, gg)) {
                oLE.wxVkey = 1;
              }
              var xME = _v();
              _(bKE, xME);
              if (_oz(z, 23, e, s, gg)) {
                xME.wxVkey = 1;
              }
              var oNE = _v();
              _(bKE, oNE);
              if (_oz(z, 24, e, s, gg)) {
                oNE.wxVkey = 1;
              }
              oLE.wxXCkey = 1;
              xME.wxXCkey = 1;
              oNE.wxXCkey = 1;
              _(eJE, bKE);
            }
            var fOE = _n('view');
            _rz(z, fOE, 'class', 25, e, s, gg);
            var cPE = _v();
            _(fOE, cPE);
            if (_oz(z, 26, e, s, gg)) {
              cPE.wxVkey = 1;
            }
            var hQE = _v();
            _(fOE, hQE);
            var oRE = function (oTE, cSE, lUE, gg) {
              var tWE = _v();
              _(lUE, tWE);
              var eXE = function (oZE, bYE, x1E, gg) {
                var f3E = _v();
                _(x1E, f3E);
                if (_oz(z, 33, oZE, bYE, gg)) {
                  f3E.wxVkey = 1;
                  var c4E = _v();
                  _(f3E, c4E);
                  if (_oz(z, 34, oZE, bYE, gg)) {
                    c4E.wxVkey = 1;
                  }
                  var h5E = _v();
                  _(f3E, h5E);
                  if (_oz(z, 35, oZE, bYE, gg)) {
                    h5E.wxVkey = 1;
                  }
                  c4E.wxXCkey = 1;
                  h5E.wxXCkey = 1;
                }
                f3E.wxXCkey = 1;
                return x1E;
              };
              tWE.wxXCkey = 2;
              _2z(
                z,
                31,
                eXE,
                oTE,
                cSE,
                gg,
                tWE,
                'typeItem',
                'index',
                'typeItem'
              );
              return lUE;
            };
            hQE.wxXCkey = 2;
            _2z(z, 28, oRE, e, s, gg, hQE, 'item', 'index', 'index');
            cPE.wxXCkey = 1;
            _(aHE, fOE);
            var o6E = _mz(
              z,
              'container-footer',
              ['bindonButtonClick', 36, 'dialogData', 1],
              [],
              e,
              s,
              gg
            );
            _(aHE, o6E);
            tIE.wxXCkey = 1;
            eJE.wxXCkey = 1;
            _(o8D, aHE);
          }
          var x9D = _v();
          _(t5D, x9D);
          if (_oz(z, 38, e, s, gg)) {
            x9D.wxVkey = 1;
            var c7E = _n('view');
            _rz(z, c7E, 'class', 39, e, s, gg);
            var o8E = _v();
            _(c7E, o8E);
            if (_oz(z, 40, e, s, gg)) {
              o8E.wxVkey = 1;
            }
            var l9E = _v();
            _(c7E, l9E);
            if (_oz(z, 41, e, s, gg)) {
              l9E.wxVkey = 1;
              var tAF = _n('view');
              _rz(z, tAF, 'class', 42, e, s, gg);
              var eBF = _v();
              _(tAF, eBF);
              if (_oz(z, 43, e, s, gg)) {
                eBF.wxVkey = 1;
              }
              var bCF = _v();
              _(tAF, bCF);
              if (_oz(z, 44, e, s, gg)) {
                bCF.wxVkey = 1;
              }
              var oDF = _v();
              _(tAF, oDF);
              if (_oz(z, 45, e, s, gg)) {
                oDF.wxVkey = 1;
              }
              eBF.wxXCkey = 1;
              bCF.wxXCkey = 1;
              oDF.wxXCkey = 1;
              _(l9E, tAF);
            }
            var a0E = _v();
            _(c7E, a0E);
            if (_oz(z, 46, e, s, gg)) {
              a0E.wxVkey = 1;
            }
            var xEF = _mz(
              z,
              'container-footer',
              ['bindonButtonClick', 47, 'dialogData', 1],
              [],
              e,
              s,
              gg
            );
            _(c7E, xEF);
            o8E.wxXCkey = 1;
            l9E.wxXCkey = 1;
            a0E.wxXCkey = 1;
            _(x9D, c7E);
          }
          var o0D = _v();
          _(t5D, o0D);
          if (_oz(z, 49, e, s, gg)) {
            o0D.wxVkey = 1;
            var oFF = _n('view');
            _rz(z, oFF, 'class', 50, e, s, gg);
            var fGF = _v();
            _(oFF, fGF);
            if (_oz(z, 51, e, s, gg)) {
              fGF.wxVkey = 1;
            }
            var cHF = _v();
            _(oFF, cHF);
            if (_oz(z, 52, e, s, gg)) {
              cHF.wxVkey = 1;
              var hIF = _n('view');
              _rz(z, hIF, 'class', 53, e, s, gg);
              var oJF = _v();
              _(hIF, oJF);
              if (_oz(z, 54, e, s, gg)) {
                oJF.wxVkey = 1;
              }
              var cKF = _v();
              _(hIF, cKF);
              if (_oz(z, 55, e, s, gg)) {
                cKF.wxVkey = 1;
              }
              var oLF = _v();
              _(hIF, oLF);
              if (_oz(z, 56, e, s, gg)) {
                oLF.wxVkey = 1;
              }
              oJF.wxXCkey = 1;
              cKF.wxXCkey = 1;
              oLF.wxXCkey = 1;
              _(cHF, hIF);
            }
            var lMF = _n('view');
            _rz(z, lMF, 'class', 57, e, s, gg);
            var aNF = _v();
            _(lMF, aNF);
            if (_oz(z, 58, e, s, gg)) {
              aNF.wxVkey = 1;
            }
            var tOF = _v();
            _(lMF, tOF);
            var ePF = function (oRF, bQF, xSF, gg) {
              var fUF = _n('view');
              _rz(z, fUF, 'class', 62, oRF, bQF, gg);
              var oXF = _n('view');
              _rz(z, oXF, 'class', 63, oRF, bQF, gg);
              var cYF = _v();
              _(oXF, cYF);
              if (_oz(z, 64, oRF, bQF, gg)) {
                cYF.wxVkey = 1;
                var a2F = _n('view');
                _rz(z, a2F, 'class', 65, oRF, bQF, gg);
                var t3F = _v();
                _(a2F, t3F);
                if (_oz(z, 66, oRF, bQF, gg)) {
                  t3F.wxVkey = 1;
                }
                var e4F = _v();
                _(a2F, e4F);
                if (_oz(z, 67, oRF, bQF, gg)) {
                  e4F.wxVkey = 1;
                }
                t3F.wxXCkey = 1;
                e4F.wxXCkey = 1;
                _(cYF, a2F);
              }
              var oZF = _v();
              _(oXF, oZF);
              if (_oz(z, 68, oRF, bQF, gg)) {
                oZF.wxVkey = 1;
              }
              var l1F = _v();
              _(oXF, l1F);
              if (_oz(z, 69, oRF, bQF, gg)) {
                l1F.wxVkey = 1;
              }
              cYF.wxXCkey = 1;
              oZF.wxXCkey = 1;
              l1F.wxXCkey = 1;
              _(fUF, oXF);
              var cVF = _v();
              _(fUF, cVF);
              if (_oz(z, 70, oRF, bQF, gg)) {
                cVF.wxVkey = 1;
              }
              var hWF = _v();
              _(fUF, hWF);
              if (_oz(z, 71, oRF, bQF, gg)) {
                hWF.wxVkey = 1;
              }
              cVF.wxXCkey = 1;
              hWF.wxXCkey = 1;
              _(xSF, fUF);
              return xSF;
            };
            tOF.wxXCkey = 2;
            _2z(z, 60, ePF, e, s, gg, tOF, 'item', 'index', 'index');
            aNF.wxXCkey = 1;
            _(oFF, lMF);
            var b5F = _mz(
              z,
              'container-footer',
              ['bindonButtonClick', 72, 'dialogData', 1, 'type', 2],
              [],
              e,
              s,
              gg
            );
            _(oFF, b5F);
            fGF.wxXCkey = 1;
            cHF.wxXCkey = 1;
            _(o0D, oFF);
          }
          e6D.wxXCkey = 1;
          e6D.wxXCkey = 3;
          b7D.wxXCkey = 1;
          b7D.wxXCkey = 3;
          o8D.wxXCkey = 1;
          o8D.wxXCkey = 3;
          x9D.wxXCkey = 1;
          x9D.wxXCkey = 3;
          o0D.wxXCkey = 1;
          o0D.wxXCkey = 3;
          _(a4D, t5D);
        }
        a4D.wxXCkey = 1;
        a4D.wxXCkey = 3;
        _(c1D, l3D);
      }
      var o2D = _v();
      _(r, o2D);
      if (_oz(z, 75, e, s, gg)) {
        o2D.wxVkey = 1;
      }
      c1D.wxXCkey = 1;
      c1D.wxXCkey = 3;
      o2D.wxXCkey = 1;
      return r;
    };
    e_[x[1]] = { f: m1, j: [], i: [], ti: [], ic: [] };
    d_[x[2]] = {};
    var m2 = function (e, s, r, gg) {
      var z = gz$gwx26_XC_6_3();
      return r;
    };
    e_[x[2]] = { f: m2, j: [], i: [], ti: [], ic: [] };
    d_[x[3]] = {};
    var m3 = function (e, s, r, gg) {
      var z = gz$gwx26_XC_6_4();
      var o8F = _v();
      _(r, o8F);
      if (_oz(z, 0, e, s, gg)) {
        o8F.wxVkey = 1;
        var f9F = _v();
        _(o8F, f9F);
        if (_oz(z, 1, e, s, gg)) {
          f9F.wxVkey = 1;
          var c0F = _mz(
            z,
            'ads-banner',
            [
              'catch:requestShow',
              2,
              'mpBridge',
              1,
              'query',
              2,
              'sqbMpBridge',
              3,
            ],
            [],
            e,
            s,
            gg
          );
          _(f9F, c0F);
        }
        f9F.wxXCkey = 1;
        f9F.wxXCkey = 3;
      }
      o8F.wxXCkey = 1;
      o8F.wxXCkey = 3;
      return r;
    };
    e_[x[3]] = { f: m3, j: [], i: [], ti: [], ic: [] };
    d_[x[4]] = {};
    var m4 = function (e, s, r, gg) {
      var z = gz$gwx26_XC_6_5();
      var oBG = _v();
      _(r, oBG);
      if (_oz(z, 0, e, s, gg)) {
        oBG.wxVkey = 1;
        var cCG = _v();
        _(oBG, cCG);
        if (_oz(z, 1, e, s, gg)) {
          cCG.wxVkey = 1;
        }
        cCG.wxXCkey = 1;
      }
      oBG.wxXCkey = 1;
      return r;
    };
    e_[x[4]] = { f: m4, j: [], i: [], ti: [], ic: [] };
    d_[x[5]] = {};
    var m5 = function (e, s, r, gg) {
      var z = gz$gwx26_XC_6_6();
      var lEG = _v();
      _(r, lEG);
      if (_oz(z, 0, e, s, gg)) {
        lEG.wxVkey = 1;
      }
      lEG.wxXCkey = 1;
      return r;
    };
    e_[x[5]] = { f: m5, j: [], i: [], ti: [], ic: [] };
    d_[x[6]] = {};
    var m6 = function (e, s, r, gg) {
      var z = gz$gwx26_XC_6_7();
      var tGG = _mz(
        z,
        'smart-card',
        ['shadow', -1, 'customClass', 0, 'theme', 1],
        [],
        e,
        s,
        gg
      );
      var eHG = _n('view');
      _rz(z, eHG, 'slot', 2, e, s, gg);
      var bIG = _mz(
        z,
        'smart-ui-cell',
        ['customClass', 3, 'title', 1, 'titleClass', 2, 'valueClass', 3],
        [],
        e,
        s,
        gg
      );
      var oJG = _n('view');
      _rz(z, oJG, 'slot', 7, e, s, gg);
      var xKG = _mz(
        z,
        'smart-ui-button',
        [
          'round',
          -1,
          'bind:click',
          8,
          'buttonTextClass',
          1,
          'customClass',
          2,
          'customStyle',
          3,
          'icon',
          4,
          'iconClass',
          5,
          'iconSize',
          6,
          'type',
          7,
        ],
        [],
        e,
        s,
        gg
      );
      _(oJG, xKG);
      _(bIG, oJG);
      _(eHG, bIG);
      _(tGG, eHG);
      var oLG = _n('slot');
      _(tGG, oLG);
      var fMG = _n('view');
      _rz(z, fMG, 'slot', 16, e, s, gg);
      var cNG = _v();
      _(fMG, cNG);
      if (_oz(z, 17, e, s, gg)) {
        cNG.wxVkey = 1;
        var hOG = _v();
        _(cNG, hOG);
        if (_oz(z, 18, e, s, gg)) {
          hOG.wxVkey = 1;
          var oPG = _mz(
            z,
            'smart-expand',
            [
              'expandIcon',
              -1,
              'catch:click',
              19,
              'closeText',
              1,
              'customClass',
              2,
              'expand',
              3,
              'expandText',
              4,
            ],
            [],
            e,
            s,
            gg
          );
          _(hOG, oPG);
        }
        hOG.wxXCkey = 1;
        hOG.wxXCkey = 3;
      }
      cNG.wxXCkey = 1;
      cNG.wxXCkey = 3;
      _(tGG, fMG);
      _(r, tGG);
      return r;
    };
    e_[x[6]] = { f: m6, j: [], i: [], ti: [], ic: [] };
    d_[x[7]] = {};
    var m7 = function (e, s, r, gg) {
      var z = gz$gwx26_XC_6_8();
      var oRG = _n('view');
      _rz(z, oRG, 'class', 0, e, s, gg);
      var tUG = _v();
      _(oRG, tUG);
      var eVG = function (oXG, bWG, xYG, gg) {
        var f1G = _v();
        _(xYG, f1G);
        if (_oz(z, 3, oXG, bWG, gg)) {
          f1G.wxVkey = 1;
          var c2G = _mz(
            z,
            'smart-ui-cell',
            [
              'center',
              -1,
              'customClass',
              4,
              'title',
              1,
              'titleClass',
              2,
              'value',
              3,
              'valueClass',
              4,
            ],
            [],
            oXG,
            bWG,
            gg
          );
          _(f1G, c2G);
        }
        f1G.wxXCkey = 1;
        f1G.wxXCkey = 3;
        return xYG;
      };
      tUG.wxXCkey = 4;
      _2z(z, 1, eVG, e, s, gg, tUG, 'item', 'index', 'index');
      var lSG = _v();
      _(oRG, lSG);
      if (_oz(z, 9, e, s, gg)) {
        lSG.wxVkey = 1;
        var h3G = _mz(
          z,
          'smart-expand',
          [
            'expandIcon',
            -1,
            'catch:click',
            10,
            'customClass',
            1,
            'expandText',
            2,
          ],
          [],
          e,
          s,
          gg
        );
        _(lSG, h3G);
      }
      var aTG = _v();
      _(oRG, aTG);
      if (_oz(z, 13, e, s, gg)) {
        aTG.wxVkey = 1;
        var o4G = _mz(
          z,
          'smart-ui-icon',
          [
            'catch:click',
            14,
            'customClass',
            1,
            'name',
            2,
            'size',
            3,
            'width',
            4,
          ],
          [],
          e,
          s,
          gg
        );
        _(aTG, o4G);
      }
      lSG.wxXCkey = 1;
      lSG.wxXCkey = 3;
      aTG.wxXCkey = 1;
      aTG.wxXCkey = 3;
      _(r, oRG);
      return r;
    };
    e_[x[7]] = { f: m7, j: [], i: [], ti: [], ic: [] };
    d_[x[8]] = {};
    var m8 = function (e, s, r, gg) {
      var z = gz$gwx26_XC_6_9();
      var o6G = _mz(z, 'view', ['class', 0, 'hidden', 1], [], e, s, gg);
      var l7G = _mz(
        z,
        'view',
        ['catch:tap', 2, 'class', 1, 'style', 2],
        [],
        e,
        s,
        gg
      );
      var a8G = _mz(
        z,
        'smart-ui-icon',
        ['bind:click', 5, 'class', 1, 'name', 2, 'size', 3, 'width', 4],
        [],
        e,
        s,
        gg
      );
      _(l7G, a8G);
      _(o6G, l7G);
      var t9G = _n('view');
      _rz(z, t9G, 'class', 10, e, s, gg);
      var oBH = _mz(
        z,
        'smart-ui-icon',
        ['color', 11, 'customClass', 1, 'name', 2, 'size', 3, 'width', 4],
        [],
        e,
        s,
        gg
      );
      _(t9G, oBH);
      var e0G = _v();
      _(t9G, e0G);
      if (_oz(z, 16, e, s, gg)) {
        e0G.wxVkey = 1;
        var xCH = _mz(
          z,
          'smart-ui-icon',
          ['color', 17, 'customClass', 1, 'name', 2, 'size', 3, 'width', 4],
          [],
          e,
          s,
          gg
        );
        _(e0G, xCH);
      }
      var oDH = _n('view');
      _rz(z, oDH, 'class', 22, e, s, gg);
      var cFH = _mz(
        z,
        'smart-ui-icon',
        ['color', 23, 'customClass', 1, 'name', 2, 'size', 3, 'width', 4],
        [],
        e,
        s,
        gg
      );
      _(oDH, cFH);
      var fEH = _v();
      _(oDH, fEH);
      if (_oz(z, 28, e, s, gg)) {
        fEH.wxVkey = 1;
      }
      fEH.wxXCkey = 1;
      _(t9G, oDH);
      var hGH = _mz(
        z,
        'smart-ui-icon',
        ['color', 29, 'customClass', 1, 'name', 2, 'size', 3, 'width', 4],
        [],
        e,
        s,
        gg
      );
      _(t9G, hGH);
      var bAH = _v();
      _(t9G, bAH);
      if (_oz(z, 34, e, s, gg)) {
        bAH.wxVkey = 1;
        var oHH = _mz(z, 'view', ['catch:tap', 35, 'class', 1], [], e, s, gg);
        var cIH = _mz(
          z,
          'smart-ui-icon',
          ['color', 37, 'customClass', 1, 'name', 2, 'size', 3, 'width', 4],
          [],
          e,
          s,
          gg
        );
        _(oHH, cIH);
        var oJH = _mz(
          z,
          'smart-ui-icon',
          ['color', 42, 'name', 1, 'rotate', 2, 'size', 3, 'width', 4],
          [],
          e,
          s,
          gg
        );
        _(oHH, oJH);
        _(bAH, oHH);
      }
      e0G.wxXCkey = 1;
      e0G.wxXCkey = 3;
      bAH.wxXCkey = 1;
      bAH.wxXCkey = 3;
      _(o6G, t9G);
      _(r, o6G);
      return r;
    };
    e_[x[8]] = { f: m8, j: [], i: [], ti: [], ic: [] };
    d_[x[9]] = {};
    var m9 = function (e, s, r, gg) {
      var z = gz$gwx26_XC_6_10();
      var aLH = _mz(
        z,
        'view',
        ['catch:tap', 0, 'class', 1, 'style', 1],
        [],
        e,
        s,
        gg
      );
      var tMH = _v();
      _(aLH, tMH);
      if (_oz(z, 3, e, s, gg)) {
        tMH.wxVkey = 1;
      }
      tMH.wxXCkey = 1;
      _(r, aLH);
      return r;
    };
    e_[x[9]] = { f: m9, j: [], i: [], ti: [], ic: [] };
    d_[x[10]] = {};
    var m10 = function (e, s, r, gg) {
      var z = gz$gwx26_XC_6_11();
      var bOH = _v();
      _(r, bOH);
      if (_oz(z, 0, e, s, gg)) {
        bOH.wxVkey = 1;
        var oPH = _mz(
          z,
          'smart-ui-overlay',
          [
            'catch:onClick',
            1,
            'catch:onClose',
            1,
            'customClass',
            2,
            'show',
            3,
            'zIndex',
            4,
          ],
          [],
          e,
          s,
          gg
        );
        _(bOH, oPH);
      }
      bOH.wxXCkey = 1;
      bOH.wxXCkey = 3;
      return r;
    };
    e_[x[10]] = { f: m10, j: [], i: [], ti: [], ic: [] };
    d_[x[11]] = {};
    var m11 = function (e, s, r, gg) {
      var z = gz$gwx26_XC_6_12();
      var oRH = _mz(z, 'view', ['catch:tap', 0, 'class', 1], [], e, s, gg);
      var fSH = _mz(
        z,
        'smart-ui-image',
        ['customClass', 2, 'height', 1, 'showLoading', 2, 'src', 3, 'width', 4],
        [],
        e,
        s,
        gg
      );
      _(oRH, fSH);
      var cTH = _mz(
        z,
        'smart-price',
        [
          'customClass',
          7,
          'linePrice',
          1,
          'linePricePosition',
          2,
          'price',
          3,
          'suffix',
          4,
        ],
        [],
        e,
        s,
        gg
      );
      _(oRH, cTH);
      var hUH = _n('view');
      _rz(z, hUH, 'class', 12, e, s, gg);
      var cWH = _mz(
        z,
        'smart-counter',
        [
          'catch:authOnce',
          13,
          'catch:plus',
          1,
          'catch:showToast',
          2,
          'counterClass',
          3,
          'disabled',
          4,
          'iconClass',
          6,
          'input',
          7,
          'max',
          8,
          'maxMessage',
          9,
          'showMinusIcon',
          10,
          'sqbBridge',
          11,
          'value',
          12,
          'weixinAuthData',
          13,
        ],
        ['wx-auth-user', 5],
        e,
        s,
        gg
      );
      _(hUH, cWH);
      var oVH = _v();
      _(hUH, oVH);
      if (_oz(z, 27, e, s, gg)) {
        oVH.wxVkey = 1;
        var oXH = _mz(
          z,
          'smart-badge',
          ['bordered', 28, 'customClass', 1, 'value', 2],
          [],
          e,
          s,
          gg
        );
        _(oVH, oXH);
      }
      oVH.wxXCkey = 1;
      oVH.wxXCkey = 3;
      _(oRH, hUH);
      _(r, oRH);
      return r;
    };
    e_[x[11]] = { f: m11, j: [], i: [], ti: [], ic: [] };
    d_[x[12]] = {};
    var m12 = function (e, s, r, gg) {
      var z = gz$gwx26_XC_6_13();
      var aZH = _mz(
        z,
        'scroll-view',
        ['scrollX', -1, 'bindscroll', 0, 'class', 1],
        [],
        e,
        s,
        gg
      );
      var t1H = _v();
      _(aZH, t1H);
      var e2H = function (o4H, b3H, x5H, gg) {
        var f7H = _mz(
          z,
          'smart-goods-item',
          [
            'divide',
            -1,
            'badgeClass',
            4,
            'catch:authOnce',
            1,
            'catch:choose',
            2,
            'catch:click',
            3,
            'catch:goodsClick',
            4,
            'catch:plus',
            5,
            'catch:showToast',
            6,
            'counterMode',
            7,
            'customClass',
            8,
            'disabled',
            9,
            'goodsImgHeight',
            11,
            'goodsImgWidth',
            12,
            'i18nData',
            13,
            'info',
            14,
            'isUseLocalCart',
            15,
            'large',
            16,
            'layout',
            17,
            'plusIconClass',
            18,
            'showDescription',
            19,
            'showDiscount',
            20,
            'showDiscountNum',
            21,
            'showGiftCard',
            22,
            'showMinusIcon',
            23,
            'showPriceSuffix',
            24,
            'showSalesInfo',
            25,
            'showUnit',
            26,
            'sqbBridge',
            27,
            'stockIn',
            28,
            'weixinAuthData',
            29,
          ],
          ['wx-auth-user', 10],
          o4H,
          b3H,
          gg
        );
        _(x5H, f7H);
        return x5H;
      };
      t1H.wxXCkey = 4;
      _2z(z, 2, e2H, e, s, gg, t1H, 'item', 'index', 'uuid');
      _(r, aZH);
      return r;
    };
    e_[x[12]] = { f: m12, j: [], i: [], ti: [], ic: [] };
    d_[x[13]] = {};
    var m13 = function (e, s, r, gg) {
      var z = gz$gwx26_XC_6_14();
      var h9H = _mz(
        z,
        'smart-main-provider',
        [
          'fullHeight',
          -1,
          'customClass',
          0,
          'dialogClass',
          1,
          'id',
          1,
          'mpBridge',
          2,
          'sqbBridge',
          3,
        ],
        [],
        e,
        s,
        gg
      );
      var o0H = _mz(
        z,
        'smart-i18n-provider',
        ['id', 5, 'mpBridge', 1, 'sqbBridge', 2],
        [],
        e,
        s,
        gg
      );
      var cAI = _n('view');
      _rz(z, cAI, 'class', 8, e, s, gg);
      var tEI = _mz(
        z,
        'scroll-view',
        [
          'scrollY',
          -1,
          'scrollAnchoring',
          -1,
          'enhanced',
          -1,
          'enablePassive',
          -1,
          'enableFlex',
          -1,
          'bindscroll',
          9,
          'bindscrolltolower',
          1,
          'bounces',
          2,
          'class',
          3,
          'data-display-mode',
          4,
          'data-is-retail',
          5,
          'data-simplepages',
          6,
          'data-status-bar-height',
          7,
          'data-viewport-height',
          8,
          'lowerThreshold',
          9,
          'onScrollToLower',
          10,
          'scrollIntoView',
          11,
          'scrollTop',
          12,
          'style',
          13,
        ],
        [],
        e,
        s,
        gg
      );
      var eFI = _mz(z, 'view', ['class', 23, 'style', 1], [], e, s, gg);
      var bGI = e_[x[13]].j;
      _ic(x[14], e_, x[13], e, s, eFI, gg);
      var oJI = _mz(
        z,
        'smart-store-info',
        [
          'activity',
          25,
          'bulletin',
          1,
          'bulletinExpand',
          2,
          'buttonClass',
          3,
          'cardCustomClass',
          4,
          'catch:bulletinExpand',
          5,
          'catch:serviceTypeClick',
          6,
          'customClass',
          7,
          'discountTag',
          8,
          'i18nData',
          9,
          'iconClass',
          10,
          'mpBridge',
          11,
          'serviceName',
          12,
          'sqbBridge',
          13,
          'store',
          14,
          'titleClass',
          15,
        ],
        [],
        e,
        s,
        gg
      );
      var cLI = _mz(
        z,
        'mkss-coupon-tag',
        [
          'activities',
          41,
          'catch:hidden',
          1,
          'config',
          2,
          'mpBridge',
          3,
          'sqbBridge',
          4,
          'storeId',
          5,
          'theme',
          6,
          'themeName',
          7,
        ],
        [],
        e,
        s,
        gg
      );
      _(oJI, cLI);
      var fKI = _v();
      _(oJI, fKI);
      if (_oz(z, 49, e, s, gg)) {
        fKI.wxVkey = 1;
        var hMI = _v();
        _(fKI, hMI);
        var oNI = function (oPI, cOI, lQI, gg) {
          var tSI = _mz(
            z,
            'smart-ui-tag',
            ['border', -1, 'customClass', 52, 'theme', 1, 'type', 2],
            [],
            oPI,
            cOI,
            gg
          );
          _(lQI, tSI);
          return lQI;
        };
        hMI.wxXCkey = 4;
        _2z(z, 50, oNI, e, s, gg, hMI, 'item', 'index', '*this');
      }
      fKI.wxXCkey = 1;
      fKI.wxXCkey = 3;
      _(eFI, oJI);
      var oHI = _v();
      _(eFI, oHI);
      if (_oz(z, 55, e, s, gg)) {
        oHI.wxVkey = 1;
        var eTI = _mz(
          z,
          'mkss-store-member-info-card',
          [
            'catch:onCustomerToMember',
            56,
            'catch:onMemberPoints',
            1,
            'config',
            2,
            'customClass',
            3,
            'mpBridge',
            6,
            'sqbBridge',
            7,
            'storeId',
            8,
            'theme',
            9,
          ],
          ['wx-auth-login', 4, 'wx-auth-phone', 5],
          e,
          s,
          gg
        );
        _(oHI, eTI);
      }
      var xII = _v();
      _(eFI, xII);
      if (_oz(z, 66, e, s, gg)) {
        xII.wxVkey = 1;
        var bUI = _n('smart-card');
        var oVI = _mz(
          z,
          'smart-address-block',
          [
            'areas',
            67,
            'catch:click',
            1,
            'customClass',
            2,
            'customTipsClass',
            3,
            'i18nData',
            4,
          ],
          [],
          e,
          s,
          gg
        );
        _(bUI, oVI);
        _(xII, bUI);
      }
      var xWI = _mz(
        z,
        'smart-ui-tabs',
        [
          'selectedUnderLine',
          -1,
          'active',
          72,
          'customClass',
          1,
          'navClass',
          2,
          'tabActiveClass',
          3,
          'tabClass',
          4,
          'tabUnderlineClass',
          5,
          'tabsClass',
          6,
          'tabsContentClass',
          7,
        ],
        [],
        e,
        s,
        gg
      );
      var oXI = _n('view');
      _rz(z, oXI, 'slot', 80, e, s, gg);
      var fYI = _v();
      _(oXI, fYI);
      if (_oz(z, 81, e, s, gg)) {
        fYI.wxVkey = 1;
      }
      fYI.wxXCkey = 1;
      _(xWI, oXI);
      var cZI = _mz(
        z,
        'smart-ui-tab',
        ['customClass', 82, 'title', 1],
        [],
        e,
        s,
        gg
      );
      var h1I = _n('view');
      _rz(z, h1I, 'class', 84, e, s, gg);
      var l5I = _n('view');
      _rz(z, l5I, 'class', 85, e, s, gg);
      var t7I = _mz(
        z,
        'smart-adsense-list',
        ['customClass', 86, 'lists', 1, 'sqbBridge', 2, 'trackParams', 3],
        [],
        e,
        s,
        gg
      );
      _(l5I, t7I);
      var a6I = _v();
      _(l5I, a6I);
      if (_oz(z, 90, e, s, gg)) {
        a6I.wxVkey = 1;
        var e8I = _mz(
          z,
          'smart-ads',
          [
            'catch:success',
            91,
            'customClass',
            1,
            'customStyle',
            2,
            'query',
            4,
            'sqbBridge',
            5,
            'store',
            6,
          ],
          ['wx-ads-banner', 3],
          e,
          s,
          gg
        );
        _(a6I, e8I);
      }
      a6I.wxXCkey = 1;
      a6I.wxXCkey = 3;
      _(h1I, l5I);
      var o2I = _v();
      _(h1I, o2I);
      if (_oz(z, 98, e, s, gg)) {
        o2I.wxVkey = 1;
        var b9I = _mz(
          z,
          'smart-card',
          ['customClass', 99, 'style', 1],
          [],
          e,
          s,
          gg
        );
        var o0I = _mz(
          z,
          'smart-recommend-horizontal',
          [
            'cardClass',
            101,
            'catch:authOnce',
            1,
            'catch:choose',
            2,
            'catch:click',
            3,
            'catch:goodsClick',
            4,
            'catch:plus',
            5,
            'catch:showToast',
            6,
            'customClass',
            7,
            'disabled',
            8,
            'goodsItemClass',
            10,
            'i18nData',
            11,
            'isUseLocalCart',
            12,
            'key',
            13,
            'recommendTitleClass',
            14,
            'source',
            15,
            'sqbBridge',
            16,
            'visible',
            17,
            'weixinAuthData',
            18,
          ],
          ['wx-auth-user', 9],
          e,
          s,
          gg
        );
        _(b9I, o0I);
        _(o2I, b9I);
      }
      var c3I = _v();
      _(h1I, c3I);
      if (_oz(z, 120, e, s, gg)) {
        c3I.wxVkey = 1;
        var xAJ = e_[x[13]].j;
        _ic(x[15], e_, x[13], e, s, c3I, gg);
        xAJ.pop();
      } else if (_oz(z, 121, e, s, gg)) {
        c3I.wxVkey = 2;
        var oBJ = e_[x[13]].j;
        _ic(x[16], e_, x[13], e, s, c3I, gg);
        oBJ.pop();
      } else {
        c3I.wxVkey = 3;
        var fCJ = e_[x[13]].j;
        _ic(x[17], e_, x[13], e, s, c3I, gg);
        fCJ.pop();
      }
      var o4I = _v();
      _(h1I, o4I);
      if (_oz(z, 122, e, s, gg)) {
        o4I.wxVkey = 1;
        var cDJ = _mz(
          z,
          'smart-submit-bar',
          [
            'isShowSubmitBarMask',
            -1,
            'actionSheetCustomClass',
            123,
            'catch:authOnce',
            1,
            'catch:downCartGoodsNum',
            2,
            'catch:focus',
            3,
            'catch:goodsClick',
            4,
            'catch:onCouponGoodsCount',
            5,
            'catch:onVisibleChange',
            6,
            'catch:showClearCartDialog',
            7,
            'catch:showToast',
            8,
            'catch:storedRuleSelectedChange',
            9,
            'catch:submit',
            10,
            'catch:upCartGoodsNum',
            11,
            'customClass',
            12,
            'discount',
            13,
            'goodsItemClass',
            19,
            'i18nData',
            20,
            'id',
            21,
            'isStoredPaySelected',
            22,
            'isUseLocalCart',
            23,
            'mpBridge',
            24,
            'mustOrderTip',
            25,
            'serviceType',
            26,
            'serviceTypeName',
            27,
            'show',
            28,
            'sqbBridge',
            29,
            'store',
            30,
            'style',
            31,
            'theme',
            32,
            'weixinAuthData',
            33,
          ],
          [
            'wx-auth-login',
            14,
            'wx-auth-phone',
            15,
            'wx-auth-user',
            16,
            'wx-mkss-coupon-goods-available',
            17,
            'wx-mkss-stored-activity-in-cart',
            18,
          ],
          e,
          s,
          gg
        );
        var hEJ = _v();
        _(cDJ, hEJ);
        if (_oz(z, 157, e, s, gg)) {
          hEJ.wxVkey = 1;
          var oFJ = _mz(z, 'view', ['class', 158, 'style', 1], [], e, s, gg);
          var cGJ = _v();
          _(oFJ, cGJ);
          if (_oz(z, 160, e, s, gg)) {
            cGJ.wxVkey = 1;
          } else {
            cGJ.wxVkey = 2;
            var oHJ = _mz(
              z,
              'view',
              ['catchtap', 161, 'style', 1],
              [],
              e,
              s,
              gg
            );
            var lIJ = _v();
            _(oHJ, lIJ);
            if (_oz(z, 163, e, s, gg)) {
              lIJ.wxVkey = 1;
              var tKJ = _mz(
                z,
                'auth-login',
                [
                  'binddeny',
                  164,
                  'binderror',
                  1,
                  'bindsuccess',
                  2,
                  'class',
                  3,
                  'extClass',
                  4,
                  'mpBridge',
                  5,
                  'needAuthPrivacyList',
                  6,
                  'target',
                  7,
                ],
                [],
                e,
                s,
                gg
              );
              _(lIJ, tKJ);
            }
            var aJJ = _v();
            _(oHJ, aJJ);
            if (_oz(z, 172, e, s, gg)) {
              aJJ.wxVkey = 1;
            }
            lIJ.wxXCkey = 1;
            lIJ.wxXCkey = 3;
            aJJ.wxXCkey = 1;
            _(cGJ, oHJ);
          }
          cGJ.wxXCkey = 1;
          cGJ.wxXCkey = 3;
          _(hEJ, oFJ);
        } else {
          hEJ.wxVkey = 2;
        }
        hEJ.wxXCkey = 1;
        hEJ.wxXCkey = 3;
        _(o4I, cDJ);
      }
      o2I.wxXCkey = 1;
      o2I.wxXCkey = 3;
      c3I.wxXCkey = 1;
      o4I.wxXCkey = 1;
      o4I.wxXCkey = 3;
      _(cZI, h1I);
      _(xWI, cZI);
      var eLJ = _mz(
        z,
        'smart-ui-tab',
        ['customClass', 173, 'title', 1],
        [],
        e,
        s,
        gg
      );
      var bMJ = _v();
      _(eLJ, bMJ);
      if (_oz(z, 175, e, s, gg)) {
        bMJ.wxVkey = 1;
        var oNJ = _mz(
          z,
          'smart-merchant-detail',
          [
            'i18nData',
            176,
            'merchant',
            1,
            'serviceType',
            2,
            'serviceTypeList',
            3,
            'serviceTypeName',
            4,
            'show',
            5,
            'sqbBridge',
            6,
            'style',
            7,
          ],
          [],
          e,
          s,
          gg
        );
        _(bMJ, oNJ);
      }
      bMJ.wxXCkey = 1;
      bMJ.wxXCkey = 3;
      _(xWI, eLJ);
      _(eFI, xWI);
      oHI.wxXCkey = 1;
      oHI.wxXCkey = 3;
      xII.wxXCkey = 1;
      xII.wxXCkey = 3;
      bGI.pop();
      _(tEI, eFI);
      _(cAI, tEI);
      var oBI = _v();
      _(cAI, oBI);
      if (_oz(z, 184, e, s, gg)) {
        oBI.wxVkey = 1;
        var xOJ = _mz(
          z,
          'smart-ui-dialog',
          [
            'useSlot',
            -1,
            'catch:close',
            185,
            'confirmButtonText',
            1,
            'controlMode',
            2,
            'customClass',
            3,
            'key',
            4,
            'show',
            5,
            'title',
            6,
          ],
          [],
          e,
          s,
          gg
        );
        _(oBI, xOJ);
      }
      var oPJ = _mz(
        z,
        'smart-ui-dialog',
        [
          'useSlot',
          -1,
          'bind:confirm',
          192,
          'confirmButtonText',
          1,
          'customClass',
          2,
          'key',
          3,
          'show',
          4,
          'title',
          5,
        ],
        [],
        e,
        s,
        gg
      );
      var fQJ = _v();
      _(oPJ, fQJ);
      var cRJ = function (oTJ, hSJ, cUJ, gg) {
        var lWJ = _mz(
          z,
          'view',
          ['catchtap', 200, 'class', 1, 'data-type', 2],
          [],
          oTJ,
          hSJ,
          gg
        );
        var aXJ = _v();
        _(lWJ, aXJ);
        if (_oz(z, 203, oTJ, hSJ, gg)) {
          aXJ.wxVkey = 1;
          var tYJ = _mz(
            z,
            'smart-ui-icon',
            ['name', 204, 'size', 1],
            [],
            oTJ,
            hSJ,
            gg
          );
          _(aXJ, tYJ);
        }
        aXJ.wxXCkey = 1;
        aXJ.wxXCkey = 3;
        _(cUJ, lWJ);
        return cUJ;
      };
      fQJ.wxXCkey = 4;
      _2z(z, 198, cRJ, e, s, gg, fQJ, 'item', 'index', 'serviceTypeName');
      _(cAI, oPJ);
      var lCI = _v();
      _(cAI, lCI);
      if (_oz(z, 206, e, s, gg)) {
        lCI.wxVkey = 1;
        var eZJ = _mz(
          z,
          'smart-dialog-user-counter',
          [
            'catch:showToast',
            207,
            'catch:submit',
            1,
            'i18nData',
            2,
            'lang',
            3,
            'show',
            4,
            'tableName',
            5,
          ],
          [],
          e,
          s,
          gg
        );
        _(lCI, eZJ);
      }
      var b1J = _mz(
        z,
        'smart-page-container',
        ['catch:afterleave', 213, 'overlayStyle', 1, 'show', 2, 'zIndex', 3],
        [],
        e,
        s,
        gg
      );
      var o2J = _mz(
        z,
        'smart-goods-detail',
        [
          'cart',
          217,
          'catch:addToCart',
          1,
          'catch:authOnce',
          2,
          'catch:close',
          3,
          'catch:showToast',
          4,
          'config',
          5,
          'customClass',
          6,
          'disabled',
          7,
          'displayConfig',
          8,
          'hotSaleSeqTagType',
          13,
          'i18nData',
          14,
          'imageCustomClass',
          15,
          'info',
          16,
          'isRetail',
          17,
          'mpBridge',
          18,
          'ranking',
          19,
          'show',
          20,
          'sqbBridge',
          21,
          'store',
          22,
          'theme',
          23,
          'weixinAuthData',
          24,
        ],
        [
          'wx-auth-login',
          9,
          'wx-auth-phone',
          10,
          'wx-auth-user',
          11,
          'wx-mkss-stored-activity-in-material',
          12,
        ],
        e,
        s,
        gg
      );
      _(b1J, o2J);
      _(cAI, b1J);
      var x3J = _mz(
        z,
        'smart-ui-action-sheet',
        [
          'closeOnClickOverlay',
          -1,
          'catch:close',
          242,
          'class',
          1,
          'closeClass',
          2,
          'customClass',
          3,
          'show',
          4,
          'title',
          5,
        ],
        [],
        e,
        s,
        gg
      );
      var o4J = _mz(
        z,
        'smart-ui-icon',
        ['catch:click', 248, 'class', 1, 'name', 2, 'size', 3, 'slot', 4],
        [],
        e,
        s,
        gg
      );
      _(x3J, o4J);
      var f5J = _v();
      _(x3J, f5J);
      var c6J = function (o8J, h7J, c9J, gg) {
        var lAK = _n('view');
        _rz(z, lAK, 'class', 255, o8J, h7J, gg);
        var aBK = _mz(
          z,
          'smart-ui-cell',
          [
            'center',
            -1,
            'customClass',
            256,
            'title',
            1,
            'titleClass',
            2,
            'value',
            3,
            'valueClass',
            4,
          ],
          [],
          o8J,
          h7J,
          gg
        );
        _(lAK, aBK);
        var tCK = _n('smart-ui-divider');
        _(lAK, tCK);
        _(c9J, lAK);
        return c9J;
      };
      f5J.wxXCkey = 4;
      _2z(z, 253, c6J, e, s, gg, f5J, 'item', 'index', 'id');
      _(cAI, x3J);
      var aDI = _v();
      _(cAI, aDI);
      if (_oz(z, 261, e, s, gg)) {
        aDI.wxVkey = 1;
        var eDK = _mz(
          z,
          'smart-notice-bar',
          [
            'i18nData',
            262,
            'noticeBarClass',
            1,
            'noticeShowType',
            2,
            'sqbBridge',
            3,
          ],
          [],
          e,
          s,
          gg
        );
        _(aDI, eDK);
      }
      var bEK = _mz(
        z,
        'smart-preview',
        ['catch:exitPreview', 266, 'mpBridge', 1],
        [],
        e,
        s,
        gg
      );
      _(cAI, bEK);
      var oHK = _mz(
        z,
        'smart-popover',
        [
          'bind:requestShow',
          268,
          'catch:close',
          1,
          'payload',
          2,
          'requestType',
          3,
          'serviceType',
          4,
          'sqbBridge',
          5,
        ],
        [],
        e,
        s,
        gg
      );
      _(cAI, oHK);
      var oFK = _v();
      _(cAI, oFK);
      if (_oz(z, 274, e, s, gg)) {
        oFK.wxVkey = 1;
        var fIK = _mz(
          z,
          'mkss-activity-dialog',
          [
            'bindonClose',
            275,
            'config',
            1,
            'devCode',
            2,
            'mpBridge',
            6,
            'params',
            7,
            'scene',
            8,
            'sqbBridge',
            9,
            'storeId',
            10,
            'theme',
            11,
            'visible',
            12,
          ],
          ['wx-auth-login', 3, 'wx-auth-phone', 4, 'wx-send-coupon', 5],
          e,
          s,
          gg
        );
        _(oFK, fIK);
      }
      var cJK = _mz(
        z,
        'mkss-coupon-goods-dialog',
        [
          'catch:onCouponChecked',
          288,
          'catch:onVisibleChange',
          1,
          'config',
          2,
          'emenuChannel',
          3,
          'merchantId',
          4,
          'mpBridge',
          5,
          'serviceTypeName',
          6,
          'sqbBridge',
          7,
          'storeId',
          8,
          'theme',
          9,
          'themeName',
          10,
          'visible',
          11,
        ],
        [],
        e,
        s,
        gg
      );
      _(cAI, cJK);
      var xGK = _v();
      _(cAI, xGK);
      if (_oz(z, 300, e, s, gg)) {
        xGK.wxVkey = 1;
        var hKK = _mz(
          z,
          'smart-dialog-counter',
          [
            'catch:cancel',
            301,
            'catch:confirm',
            1,
            'catch:showToast',
            2,
            'i18nData',
            3,
            'info',
            4,
            'mbBridge',
            5,
            'sqbBridge',
            6,
          ],
          [],
          e,
          s,
          gg
        );
        _(xGK, hKK);
      }
      oFK.wxXCkey = 1;
      oFK.wxXCkey = 3;
      xGK.wxXCkey = 1;
      xGK.wxXCkey = 3;
      oBI.wxXCkey = 1;
      oBI.wxXCkey = 3;
      lCI.wxXCkey = 1;
      lCI.wxXCkey = 3;
      aDI.wxXCkey = 1;
      aDI.wxXCkey = 3;
      _(o0H, cAI);
      _(h9H, o0H);
      _(r, h9H);
      return r;
    };
    e_[x[13]] = { f: m13, j: [], i: [], ti: [], ic: [] };
    if (path && e_[path]) {
      return function (env, dd, global) {
        $gwxc = 0;
        var root = { tag: 'wx-page' };
        root.children = [];
        g = '$gwx26_XC_6';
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
if (__vd_version_info__.delayedGwx || false) $gwx26_XC_6();
if (__vd_version_info__.delayedGwx)
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@sqb/ads-multiple-banner/src/index.wxml'
  ] = [
    $gwx26_XC_6,
    './E1QDEFPQUJWB/miniprogram_npm/@sqb/ads-multiple-banner/src/index.wxml',
  ];
else
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@sqb/ads-multiple-banner/src/index.wxml'
  ] = $gwx26_XC_6(
    './E1QDEFPQUJWB/miniprogram_npm/@sqb/ads-multiple-banner/src/index.wxml'
  );
if (__vd_version_info__.delayedGwx)
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/activityDialog/activityDialog.wxml'
  ] = [
    $gwx26_XC_6,
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/activityDialog/activityDialog.wxml',
  ];
else
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/activityDialog/activityDialog.wxml'
  ] = $gwx26_XC_6(
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/activityDialog/activityDialog.wxml'
  );
if (__vd_version_info__.delayedGwx)
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/activityDialog/components/containerFooter/containerFooter.wxml'
  ] = [
    $gwx26_XC_6,
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/activityDialog/components/containerFooter/containerFooter.wxml',
  ];
else
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/activityDialog/components/containerFooter/containerFooter.wxml'
  ] = $gwx26_XC_6(
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/activityDialog/components/containerFooter/containerFooter.wxml'
  );
if (__vd_version_info__.delayedGwx)
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/ads/index.wxml'
  ] = [
    $gwx26_XC_6,
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/ads/index.wxml',
  ];
else
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/ads/index.wxml'
  ] = $gwx26_XC_6(
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/ads/index.wxml'
  );
if (__vd_version_info__.delayedGwx)
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/adsense-list/index.wxml'
  ] = [
    $gwx26_XC_6,
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/adsense-list/index.wxml',
  ];
else
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/adsense-list/index.wxml'
  ] = $gwx26_XC_6(
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/adsense-list/index.wxml'
  );
if (__vd_version_info__.delayedGwx)
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/preview/index.wxml'
  ] = [
    $gwx26_XC_6,
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/preview/index.wxml',
  ];
else
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/preview/index.wxml'
  ] = $gwx26_XC_6(
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/preview/index.wxml'
  );
if (__vd_version_info__.delayedGwx)
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/store-info/index.wxml'
  ] = [
    $gwx26_XC_6,
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/store-info/index.wxml',
  ];
else
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/store-info/index.wxml'
  ] = $gwx26_XC_6(
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/store-info/index.wxml'
  );
if (__vd_version_info__.delayedGwx)
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/address-block/index.wxml'
  ] = [
    $gwx26_XC_6,
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/address-block/index.wxml',
  ];
else
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/address-block/index.wxml'
  ] = $gwx26_XC_6(
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/address-block/index.wxml'
  );
if (__vd_version_info__.delayedGwx)
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/merchant-detail/index.wxml'
  ] = [
    $gwx26_XC_6,
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/merchant-detail/index.wxml',
  ];
else
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/merchant-detail/index.wxml'
  ] = $gwx26_XC_6(
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/merchant-detail/index.wxml'
  );
if (__vd_version_info__.delayedGwx)
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/order-message/index.wxml'
  ] = [
    $gwx26_XC_6,
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/order-message/index.wxml',
  ];
else
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/order-message/index.wxml'
  ] = $gwx26_XC_6(
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/order-message/index.wxml'
  );
if (__vd_version_info__.delayedGwx)
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/popover/index.wxml'
  ] = [
    $gwx26_XC_6,
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/popover/index.wxml',
  ];
else
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/popover/index.wxml'
  ] = $gwx26_XC_6(
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/popover/index.wxml'
  );
if (__vd_version_info__.delayedGwx)
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/recent-goods/index.wxml'
  ] = [
    $gwx26_XC_6,
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/recent-goods/index.wxml',
  ];
else
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/recent-goods/index.wxml'
  ] = $gwx26_XC_6(
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/recent-goods/index.wxml'
  );
if (__vd_version_info__.delayedGwx)
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/recommend/index.wxml'
  ] = [
    $gwx26_XC_6,
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/recommend/index.wxml',
  ];
else
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/recommend/index.wxml'
  ] = $gwx26_XC_6(
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/recommend/index.wxml'
  );
if (__vd_version_info__.delayedGwx)
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/index.wxml'
  ] = [
    $gwx26_XC_6,
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/index.wxml',
  ];
else
  __wxAppCode__[
    'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/index.wxml'
  ] = $gwx26_XC_6(
    './E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/index.wxml'
  );
__wxRoute = 'E1QDEFPQUJWB/miniprogram_npm/@sqb/ads-multiple-banner/src/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ =
  'E1QDEFPQUJWB/miniprogram_npm/@sqb/ads-multiple-banner/src/index.js';
define(
  'E1QDEFPQUJWB/miniprogram_npm/@sqb/ads-multiple-banner/src/index.js',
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
    var t = require('../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/objectSpread2'),
      a = require('../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/regeneratorRuntime'),
      e = require('../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/asyncToGenerator'),
      i = require('../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/typeof'),
      n = require('./server/api'),
      d = l(require('./uitil/wxCache')),
      r = l(require('./uitil/constant')),
      s = require('./uitil/jumpHelp'),
      o = require('./uitil/slsTrack');
    function l(t) {
      return t && t.__esModule ? t : { default: t };
    }
    var u = {
        track: function (t, a) {
          return (0, o.getTrace)(t, a);
        },
      },
      c = new d.default(),
      v = null;
    Component({
      properties: {
        query: {
          type: Object,
          value: {},
          observer: function (t) {
            this.setData({
              params: Object.assign(
                {},
                {
                  pid: '',
                  uid: '',
                  order_sn: '',
                  store_sn: '',
                  merchant_id: '',
                  amount: '',
                  channel: '',
                  order_status: '',
                  order_time: '',
                  smart_order_type: '',
                },
                t
              ),
            });
          },
        },
        mpBridge: {
          type: Object,
          value: {},
          observer: function (t, a, e) {
            this.setData({ MPBRIDGE: t });
          },
        },
        sqbMpBridge: {
          type: Object,
          value: {},
          observer: function (t, a, e) {
            this.setData({ SQBMPBRIDGE: t });
          },
        },
        canShow: {
          type: Boolean,
          value: !1,
          observer: function (t) {
            r.default.PRINGT('from orgin canShow data：', t);
          },
        },
      },
      data: {
        params: {},
        MPBRIDGE: {},
        clientC: '',
        browserI: '',
        adsData: {},
        insertData: {},
        show: !0,
        webviewSrc: '',
        showAdsIcon: !0,
        key: '',
        showBanner: !0,
        swiperImgStyle: [],
        containerHeight: 0,
      },
      lifetimes: {
        attached: function () {
          (this.__key = 'ad_'.concat(this._generateUniqueKey())),
            r.default.PRINGT('attached', this.__key),
            this.requestComponentShow(),
            r.default.PRINGT('_____:', this.data),
            u.track(
              {
                event: 'diandang_canshowEvent',
                eventInfo: this.properties.canShow,
                data: JSON.stringify(this.data),
              },
              this.data.SQBMPBRIDGE
            );
        },
        ready: function () {
          var t;
          r.default.PRINGT('ready', this.data.adsData.data),
            null === (t = v) ||
              void 0 === t ||
              t.show().catch(function (t) {
                r.default.PRINGT('show error', t);
              });
        },
      },
      pageLifetimes: {
        show: function () {
          r.default.PRINGT('🍎', this.data.adsData),
            r.default.PRINGT('sqbMpBridge', this.data.SQBMPBRIDGE);
        },
        hide: function () {
          var t, a, e, i, n, d, r, s, l, u;
          this.sls({
            event: 'wx_app_hide',
            eventInfo: '退出页面',
            campaignId: (0, o.getCampaignIds)(
              null === (t = this.data) ||
                void 0 === t ||
                null === (a = t.adsData) ||
                void 0 === a ||
                null === (e = a.data) ||
                void 0 === e
                ? void 0
                : e[
                    null === (i = this.data) ||
                    void 0 === i ||
                    null === (n = i.params) ||
                    void 0 === n
                      ? void 0
                      : n.pid
                  ]
            ),
            trackingId: (0, o.getTrackingIds)(
              null === (d = this.data) ||
                void 0 === d ||
                null === (r = d.adsData) ||
                void 0 === r ||
                null === (s = r.data) ||
                void 0 === s
                ? void 0
                : s[
                    null === (l = this.data) ||
                    void 0 === l ||
                    null === (u = l.params) ||
                    void 0 === u
                      ? void 0
                      : u.pid
                  ]
            ),
          });
        },
      },
      observers: {
        params: function (t) {
          var a = this;
          if (t.pid || t.uid) {
            var e = this.data.MPBRIDGE;
            r.default.PRINGT({
              params: JSON.stringify(t),
              mpBridge: JSON.stringify(e),
            });
            var n =
              'beta' === e.WOSAI_ENV
                ? r.default.SERVERTESTURL
                : r.default.SERVERPROURL;
            wx[r.default.SERVERKEY] = { serverUrl: n };
            var d = c.get(r.default.CACHE_ADS);
            r.default.PRINGT('获取预加载数据', d);
            var o = (0, s.isNull)(d);
            r.default.PRINGT('检测是否数据为空：', o),
              o
                ? this.initData(t)
                : this.setData({ adsData: { data: d } }, function () {
                    r.default.PRINGT('MPBRIDGE.adSuccess', i(e.adSuccess)),
                      'function' == typeof e.adSuccess &&
                        e.adSuccess(a.getCallBackData(d)),
                      c.remove(r.default.CACHE_ADS);
                  });
          } else
            wx.showToast({
              title: '参数配置错误',
              icon: 'fail',
              duration: 2e3,
            });
        },
        adsData: function () {
          this.getSwiperImgStyle();
        },
        canShow: function (t) {
          r.default.PRINGT('observers canShow data：', t);
        },
      },
      methods: {
        initData: function (t) {
          r.default.PRINGT('initData:', t), this.getAdsContentAll(t);
        },
        getAdsContentAll: function (t) {
          var i = this;
          return e(
            a().mark(function e() {
              var d, s, o, l, c, p, g, f, h;
              return a().wrap(function (a) {
                for (;;)
                  switch ((a.prev = a.next)) {
                    case 0:
                      return (
                        r.default.PRINGT('埋点事件 adsReadPullData', u),
                        (c = i.getDeviceInfo()),
                        (p = c.brand),
                        (g = c.model),
                        (f = {
                          pids: t.pid,
                          uid: t.uid,
                          order_sn: t.order_sn,
                          store_sn: t.store_sn,
                          merchant_id: t.merchant_id,
                          amount: t.amount,
                          platform: 'WX',
                          spu_ids: t.spu_ids,
                          spu_quantities: t.spu_quantities,
                          smart_order_type: t.smart_order_type,
                          order_status: t.order_status,
                          order_time: t.order_time,
                          mobile_brand: p,
                          mobile_model: g,
                        }),
                        (a.next = 5),
                        (0, n.getAdsContent)(f, {
                          openId:
                            null === (d = i.properties) ||
                            void 0 === d ||
                            null === (s = d.query) ||
                            void 0 === s
                              ? void 0
                              : s.uid,
                          sn:
                            null === (o = i.properties) ||
                            void 0 === o ||
                            null === (l = o.query) ||
                            void 0 === l
                              ? void 0
                              : l.store_sn,
                        })
                      );
                    case 5:
                      (h = a.sent),
                        r.default.PRINGT('广告返回数据', h),
                        h &&
                          Object.keys(h).forEach(function (t) {
                            var a = h[t];
                            !0 === a.is_gdt &&
                              'insert' === a.gdt_style &&
                              (r.default.PRINGT('找到插屏广告:', t, a),
                              wx.createInterstitialAd &&
                                ((v = wx.createInterstitialAd({
                                  adUnitId: a.ads.landing_page,
                                })).onLoad(function () {
                                  r.default.PRINGT('onLoad event emit');
                                }),
                                v.onError(function (t) {
                                  r.default.PRINGT('onError event emit', t);
                                }),
                                v.onClose(function (t) {
                                  r.default.PRINGT('onClose event emit', t);
                                })));
                          }),
                        'function' == typeof i.data.mpBridge.adSuccess &&
                          i.data.mpBridge.adSuccess(i.getCallBackData(h)),
                        i.setData({ adsData: { data: h } });
                    case 10:
                    case 'end':
                      return a.stop();
                  }
              }, e);
            })
          )();
        },
        jump: function (t) {
          var a,
            e,
            i,
            n,
            d,
            r,
            o,
            l,
            u = t.target.dataset.adsdata,
            c =
              null === (a = t.target) ||
              void 0 === a ||
              null === (e = a.dataset) ||
              void 0 === e
                ? void 0
                : e.type,
            v =
              null == u || null === (i = u.ads) || void 0 === i
                ? void 0
                : i.campaignId,
            p =
              null == u || null === (n = u.ads) || void 0 === n
                ? void 0
                : n.tracking_id;
          'wx_banner' === c &&
            this.sls({
              event: 'wx_banner_click',
              eventInfo: '横幅广告_点击',
              campaignId: v,
              trackingId: p,
            }),
            'wx_interstitial' === c &&
              this.sls({
                event: 'wx_interstitial_click',
                eventInfo: '微信插屏广告_点击',
                campaignId: v,
                trackingId: p,
              }),
            this.setData({
              clientC:
                '{}' != JSON.stringify(u.ads) && u.ads.click_tracking_urls,
            }),
            '{}' != JSON.stringify(u.ads) && u.ads.app_id
              ? s.navigate.openMiniProgram(
                  u.ads.app_id,
                  u.ads.landing_page,
                  u.ads.embedded,
                  {
                    campaignId: v,
                    trackingId: p,
                    openId:
                      null === (d = this.properties) ||
                      void 0 === d ||
                      null === (r = d.query) ||
                      void 0 === r
                        ? void 0
                        : r.uid,
                    sn:
                      null === (o = this.properties) ||
                      void 0 === o ||
                      null === (l = o.query) ||
                      void 0 === l
                        ? void 0
                        : l.store_sn,
                    globalId: this.data.adsData.data.globalId,
                  }
                )
              : s.navigate.openH5(u.ads.landing_page);
        },
        adLoad: function (t) {
          var a, e, i, n, d, r;
          'function' == typeof this.data.mpBridge.adLoad &&
            this.data.mpBridge.adLoad(t);
          var s =
              null === (a = t.currentTarget) ||
              void 0 === a ||
              null === (e = a.dataset) ||
              void 0 === e
                ? void 0
                : e.type,
            o =
              null === (i = t.currentTarget) ||
              void 0 === i ||
              null === (n = i.dataset) ||
              void 0 === n
                ? void 0
                : n.adsdata,
            l =
              null == o || null === (d = o.ads) || void 0 === d
                ? void 0
                : d.campaignId,
            u =
              null == o || null === (r = o.ads) || void 0 === r
                ? void 0
                : r.tracking_id;
          'wx_banner' === s &&
            this.sls({
              event: 'wx_banner_show',
              eventInfo: '横幅广告_曝光',
              campaignId: l,
              trackingId: u,
            }),
            'wx_interstitial' === s &&
              this.sls({
                event: 'wx_interstitial_show',
                eventInfo: '微信插屏广告_曝光',
                campaignId: l,
                trackingId: u,
              });
        },
        adError: function (t) {
          var a, e, i, n, d, r;
          'function' == typeof this.data.mpBridge.adError &&
            this.data.mpBridge.adError(t);
          var s =
              null === (a = t.currentTarget) ||
              void 0 === a ||
              null === (e = a.dataset) ||
              void 0 === e
                ? void 0
                : e.type,
            o =
              null === (i = t.currentTarget) ||
              void 0 === i ||
              null === (n = i.dataset) ||
              void 0 === n
                ? void 0
                : n.adsdata,
            l =
              null == o || null === (d = o.ads) || void 0 === d
                ? void 0
                : d.campaignId,
            u =
              null == o || null === (r = o.ads) || void 0 === r
                ? void 0
                : r.tracking_id;
          'wx_banner' === s &&
            this.sls({
              event: 'wx_banner_fail',
              eventInfo: '横幅广告_失败',
              campaignId: l,
              trackingId: u,
              error: JSON.stringify(t.detail),
            }),
            'wx_interstitial' === s &&
              this.sls({
                event: 'wx_interstitial_fail',
                eventInfo: '微信插屏广告_失败',
                campaignId: l,
                trackingId: u,
                error: JSON.stringify(t.detail),
              });
        },
        decodeUrl: function (t) {
          return decodeURIComponent(t);
        },
        bindClose: function (t) {
          var a, e, i, n, d, r, s, o;
          this.setData({ show: !1 });
          var l = this.data.mpBridge.adClose;
          'function' == typeof l && l({ adType: 'modalClose' });
          var u =
              null === (a = t.currentTarget) ||
              void 0 === a ||
              null === (e = a.dataset) ||
              void 0 === e ||
              null === (i = e.adsdata) ||
              void 0 === i ||
              null === (n = i.ads) ||
              void 0 === n
                ? void 0
                : n.campaignId,
            c =
              null === (d = t.currentTarget) ||
              void 0 === d ||
              null === (r = d.dataset) ||
              void 0 === r ||
              null === (s = r.adsdata) ||
              void 0 === s ||
              null === (o = s.ads) ||
              void 0 === o
                ? void 0
                : o.tracking_id;
          this.sls({
            event: 'wx_interstitial_close',
            eventInfo: '微信插屏广告_关闭',
            campaignId: u,
            trackingId: c,
          });
        },
        onAds: function (a) {
          this.setData({ key: a.currentTarget.dataset.adskey }),
            u.track(
              t(t({}, this.data.params), {}, { desc: '点击广告按钮' }),
              this.data.SQBMPBRIDGE
            );
        },
        onAdsIcon: function (a) {
          this.setData({
            showAdsIcon: !1,
            showBanner: !1,
            key: a.currentTarget.dataset.adskey,
          }),
            u.track(
              t(t({}, this.data.params), {}, { desc: '点击广告icon图标' }),
              this.data.SQBMPBRIDGE
            );
        },
        getSwiperImgStyle: function () {
          var t = this;
          r.default.PRINGT('监听到数据更新', this.data.adsData.data);
          var a = this.data.adsData.data,
            e = this.data.mpBridge.adLoad,
            i = 0,
            n = 300;
          this.createSelectorQuery()
            .select('#mySwiper')
            .boundingClientRect(function (d) {
              if ((r.default.PRINGT('rect 数据：', d, a), d)) {
                var s = d.width;
                (i = 0), (n = 300);
                var o = {};
                Object.keys(a).forEach(function (t) {
                  var d = a[t].ads;
                  if (
                    '{}' != JSON.stringify(d) &&
                    'carouselBannerLink' === d.scenario_type &&
                    d.creatives
                  ) {
                    (i = d.creatives[0].height),
                      (n = d.creatives[0].width),
                      c.set(
                        'ads_track_id',
                        'coca-cola_' + new Date().getTime()
                      );
                    var r = {};
                    n / i > s / 220
                      ? ((r.width = '100%'),
                        (r.height = '100%'),
                        (r.mode = 'aspectFill'))
                      : ((r.height = '100%'),
                        (r.width = '100%'),
                        (r.mode = 'aspectFill')),
                      (o[t] = r),
                      'function' == typeof e &&
                        e({ height: 220, width: s, message: 'swiper' });
                  }
                }),
                  r.default.PRINGT('swiperImgStyle:', o),
                  t.setData({ swiperImgStyle: o, containerHeight: '220rpx' });
              }
            })
            .exec();
        },
        getCallBackData: function (t) {
          return Object.keys(t).map(function (a) {
            var e;
            return {
              pid: a,
              result:
                '{}' !==
                JSON.stringify(
                  null === (e = t[a]) || void 0 === e ? void 0 : e.ads
                ),
            };
          });
        },
        stopTouch: function () {},
        _generateUniqueKey: function () {
          return (
            Date.now().toString(36) + Math.random().toString(36).substr(2, 5)
          );
        },
        requestComponentShow: function () {
          this.triggerEvent('requestShow', {
            componentKey: this.__key,
            timestamp: Date.now(),
          }),
            console.log('已发送显示请求：', this.__key);
        },
        getDeviceInfo: function () {
          return wx.getDeviceInfo();
        },
        sls: function (a) {
          var e, i, n, d;
          (0, o.getTrace)(
            t(
              {
                openId:
                  null === (e = this.properties) ||
                  void 0 === e ||
                  null === (i = e.query) ||
                  void 0 === i
                    ? void 0
                    : i.uid,
                sn:
                  null === (n = this.properties) ||
                  void 0 === n ||
                  null === (d = n.query) ||
                  void 0 === d
                    ? void 0
                    : d.store_sn,
                globalId: this.data.adsData.data.globalId,
                timestamp: new Date().getTime(),
              },
              a
            )
          );
        },
      },
    });
  },
  {
    isPage: false,
    isComponent: true,
    currentFile:
      'E1QDEFPQUJWB/miniprogram_npm/@sqb/ads-multiple-banner/src/index.js',
  }
);
require('E1QDEFPQUJWB/miniprogram_npm/@sqb/ads-multiple-banner/src/index.js');
__wxRoute =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/activityDialog/activityDialog';
__wxRouteBegin = true;
__wxAppCurrentFile__ =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/activityDialog/activityDialog.js';
define(
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/activityDialog/activityDialog.js',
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
    var t = require('../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/regeneratorRuntime'),
      e = require('../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/createForOfIteratorHelper');
    require('../mor.i.js'),
      (wx.mor_modules_c__wosai_mp_membership_coupon_emenu_ =
        wx.mor_modules_c__wosai_mp_membership_coupon_emenu_ || []).push([
        [113],
        {
          'yT/D': function (a, o, i, s) {
            var n = i('67lL'),
              r = i('HAQM'),
              d = i('IBG8'),
              c = i('VZVh'),
              E = i('W7pZ'),
              m = i('ReZV'),
              u = i('oTdL'),
              h = i('AJKs'),
              l = Object.defineProperty,
              g = Object.defineProperties,
              _ = Object.getOwnPropertyDescriptors,
              p = Object.getOwnPropertySymbols,
              f = Object.prototype.hasOwnProperty,
              O = Object.prototype.propertyIsEnumerable,
              R = function (t, e, a) {
                return e in t
                  ? l(t, e, {
                      enumerable: !0,
                      configurable: !0,
                      writable: !0,
                      value: a,
                    })
                  : (t[e] = a);
              },
              D = function (t, a) {
                for (var o in a || (a = {})) f.call(a, o) && R(t, o, a[o]);
                if (p) {
                  var i,
                    s = e(p(a));
                  try {
                    for (s.s(); !(i = s.n()).done; ) {
                      o = i.value;
                      O.call(a, o) && R(t, o, a[o]);
                    }
                  } catch (t) {
                    s.e(t);
                  } finally {
                    s.f();
                  }
                }
                return t;
              },
              M = function (t, e) {
                return g(t, _(e));
              },
              b = '',
              T = {
                MEMBER:
                  'https://images.wosaimg.com/96/5116b3c01c1fb190ef75e486dcf2d1cf8c8a50.png',
                COUPON:
                  'https://images.wosaimg.com/8f/c6037639d31f1eb0401af8aac0115cae95ae37.png',
                MEMBER_AND_COUPON_PROMOTE:
                  'https://images.wosaimg.com/94/6eb86099783d898bcf6d78e4258b37308935da.png',
                STORED_VALUE:
                  'https://images.wosaimg.com/c4/7e409deb82a255474bd950748984d6293d75d1.png',
                MEMBER_AND_STORED_PROMOTE:
                  'https://images.wosaimg.com/86/e7a4393c4ae1a2e2b948b88669150ebf9b3d50.png',
                MEMBER_CARD:
                  'https://images.wosaimg.com/b6/8bbd1b67832338ecc6b01b8b6e7ecd6768b41f.png',
                MEMBER_AND_MEMBER_CARD_PROMOTE:
                  'https://images.wosaimg.com/ec/0a62f7d5853dd07cf82d6b7a92827728b398fd.png',
                EAT_SAVE_MORE_PROMOTE:
                  'https://images.wosaimg.com/9e/fc7d7a4b42141a4a725e7bd0c4f0fd74b2e208.png',
              },
              A = {
                MEMBER_CARD:
                  'https://images.wosaimg.com/b9/b755598160a1ad9560a2e0b0b9b1fb6cff88aa.png',
                STORED_VALUE:
                  'https://images.wosaimg.com/88/e2e2c87d80abc7976151f853487271a508f507.png',
                MEMBER:
                  'https://images.wosaimg.com/8c/1832d5d8e50971b9db741eef6f86aaf6650729.png',
                COUPON:
                  'https://images.wosaimg.com/bf/1db94718b851d4f80dfb570c16523ce40c0b58.png',
                MEMBER_AND_STORED_PROMOTE:
                  'https://images.wosaimg.com/88/e2e2c87d80abc7976151f853487271a508f507.png',
                MEMBER_AND_COUPON_PROMOTE:
                  'https://images.wosaimg.com/bf/1db94718b851d4f80dfb570c16523ce40c0b58.png',
                MEMBER_AND_MEMBER_CARD_PROMOTE:
                  'https://images.wosaimg.com/b9/b755598160a1ad9560a2e0b0b9b1fb6cff88aa.png',
                EAT_SAVE_MORE_PROMOTE:
                  'https://images.wosaimg.com/00/2abfb03014c90c497e29dd479a5f3fc982ff87.png',
              };
            (0, n.e)({
              properties: {
                mpBridge: { value: {}, type: Object },
                storeId: {
                  value: '',
                  type: String,
                  observer: function (t, e) {
                    t && e && t !== e && this.fetchInitData();
                  },
                },
                visible: {
                  value: !1,
                  type: Boolean,
                  observer: function (t) {
                    t &&
                      this.data.dialogDataCache &&
                      (this.data.params.takeoutProfitSharing &&
                      ((b !== u.p.TAKE_OUT_ORDER &&
                        this.data.scene === u.p.TAKE_OUT_ORDER) ||
                        (b === u.p.TAKE_OUT_ORDER &&
                          this.data.scene !== u.p.TAKE_OUT_ORDER))
                        ? this.fetchInitData()
                        : ('OPEN' !== this.data.dialogDataCache.windowStatus &&
                            this.triggerEvent('onClose'),
                          this.setData({
                            dialogData: this.data.dialogDataCache,
                            dialogDataCache: null,
                          }),
                          this.sensorShow()));
                  },
                },
                scene: { value: '', type: String },
                params: { value: { takeoutProfitSharing: !1 }, type: Object },
              },
              behaviors: [m.Z],
              data: {
                isLogin: !0,
                dialogData: null,
                dialogDataCache: null,
                isHeaderImageLoaded: !1,
                headerImageHeight: 0,
              },
              lifetimes: {
                ready: function () {
                  this.fetchInitData();
                },
              },
              methods: {
                fetchInitData: function () {
                  return (
                    (e = this),
                    null,
                    (a = t().mark(function e() {
                      var a,
                        o,
                        i,
                        s = this;
                      return t().wrap(
                        function (t) {
                          for (;;)
                            switch ((t.prev = t.next)) {
                              case 0:
                                (b = this.data.scene),
                                  (a =
                                    this.data.mpBridge.getStorage(
                                      'mkssActivityDialogCloseDate:'.concat(
                                        this.data.storeId
                                      )
                                    ) || null),
                                  ((o = this.data.mpBridge.request),
                                  (i = {
                                    storeId: this.data.storeId,
                                    logined: !0,
                                    storedAdvertScene:
                                      u.ac.SQB_MP_QR_E_MENU_HOME_POP,
                                    bizType:
                                      b === u.p.TAKE_OUT_ORDER &&
                                      this.data.params.takeoutProfitSharing
                                        ? 'TAKE_OUT_ORDER_AND_PROFIT_SHARING'
                                        : '',
                                    extra: a ? { lastCloseWindowTime: a } : {},
                                    isEatSaveMoreVersion: !0,
                                  }),
                                  (0, r.ZP)(o)({
                                    method: 'POST',
                                    url: '/mkss/contentWithThirdTakeoutV3',
                                    data: i,
                                  }))
                                    .then(function (t) {
                                      var e = t.data,
                                        a =
                                          ('EAT_SAVE_MORE_PROMOTE' ===
                                            e.windowType &&
                                            e.eatSaveMoreCards &&
                                            e.eatSaveMoreCards.length,
                                          M(D({}, e), {
                                            headPicture: T[e.windowType],
                                            bottomPicture: A[e.windowType],
                                            leftBottomPicture: (0, c.z$)(
                                              e.leftBottomPicture,
                                              { width: 290 }
                                            ),
                                            rightBottomPicture: (0, c.z$)(
                                              e.rightBottomPicture,
                                              { width: 290 }
                                            ),
                                            coupons: (e.coupons || []).map(
                                              function (t) {
                                                return M(D({}, t), {
                                                  orderTypesWithIcon: (0, h.K)(
                                                    t.orderTypes
                                                  ),
                                                  limitAmountFormatted: (0,
                                                  E.j3)(t.limitAmount, 0),
                                                  discountAmountFormatted: (0,
                                                  E.j3)(t.discountAmount, 0),
                                                });
                                              }
                                            ),
                                            hasStoredValueGiftBagAmountPointRule:
                                              (
                                                e.storedValueRuleContents || []
                                              ).some(function (t) {
                                                return (
                                                  t.giftBagAmount || t.point
                                                );
                                              }),
                                            storedValueRuleContents: (
                                              e.storedValueRuleContents || []
                                            ).map(function (t) {
                                              var e = (0, E.j3)(
                                                  t.discountAmountLevel,
                                                  0
                                                ),
                                                a = (0, E.j3)(
                                                  t.depositAmountLevel,
                                                  0
                                                ),
                                                o = (0, E.j3)(
                                                  t.giftBagAmount,
                                                  0
                                                );
                                              return M(D({}, t), {
                                                discountAmountLevelFormatted: e,
                                                depositAmountLevelFormatted: a,
                                                redeemDiscountFormatted: (0,
                                                E.wZ)(t.redeemDiscount),
                                                giftBagAmountFormatted: o,
                                                isSmall:
                                                  e.length > 6 ||
                                                  a.length > 6 ||
                                                  o.length > 6,
                                              });
                                            }),
                                            eatSaveMoreCards: (
                                              e.eatSaveMoreCards || []
                                            )
                                              .sort(function (t, e) {
                                                return (
                                                  e.computeAmount -
                                                  t.computeAmount
                                                );
                                              })
                                              .map(function (t) {
                                                return M(D({}, t), {
                                                  computeAmountFormatted: (0,
                                                  E.wZ)(t.computeAmount),
                                                });
                                              }),
                                          }));
                                      s.setData({
                                        dialogDataCache: a,
                                        dialogData: s.data.visible ? a : null,
                                      }),
                                        s.data.visible &&
                                          'OPEN' !== e.windowStatus &&
                                          s.triggerEvent('onClose'),
                                        s.data.visible && s.sensorShow();
                                    })
                                    .catch(function () {});
                              case 3:
                              case 'end':
                                return t.stop();
                            }
                        },
                        e,
                        this
                      );
                    })),
                    new Promise(function (t, o) {
                      var i = function (t) {
                          try {
                            n(a.next(t));
                          } catch (t) {
                            o(t);
                          }
                        },
                        s = function (t) {
                          try {
                            n(a.throw(t));
                          } catch (t) {
                            o(t);
                          }
                        },
                        n = function (e) {
                          return e.done
                            ? t(e.value)
                            : Promise.resolve(e.value).then(i, s);
                        };
                      n((a = a.apply(e, null)).next());
                    })
                  );
                  var e, a;
                },
                closeDialog: function () {
                  this.setData({
                    dialogData: M(D({}, this.data.dialogData), {
                      windowStatus: 'CLOSE',
                    }),
                  }),
                    this.triggerEvent('onClose'),
                    ('STORED_VALUE' !== this.data.dialogData.windowType &&
                      'MEMBER_AND_STORED_PROMOTE' !==
                        this.data.dialogData.windowType &&
                      'EAT_SAVE_MORE_PROMOTE' !==
                        this.data.dialogData.windowType) ||
                      this.data.mpBridge.setStorage(
                        'mkssActivityDialogCloseDate:'.concat(
                          this.data.storeId
                        ),
                        Date.now()
                      );
                },
                onClose: function () {
                  this.closeDialog(), this.sensorClick('close');
                },
                onMemberCard: function (t) {
                  var e,
                    a,
                    o =
                      null ==
                      (a =
                        null == (e = this.data.dialogData)
                          ? void 0
                          : e.memberCards)
                        ? void 0
                        : a.find(function (t) {
                            return 'MEMBER_CARD_V2' === t.couponType;
                          });
                  this.data.mpBridge.navigateTo({
                    path: o ? d.lG.MEMBERSHIP_ACTIVITY : d.lG.MEMBER_ACTIVITY,
                    query: {
                      storeId: this.data.storeId,
                      from: 'emenu',
                      sqbPayPath: u.Lg.BUY_CARD_E_MENU_HOME_POP,
                    },
                  }),
                    this.closeDialog(),
                    this.sensorClick(t.detail.type);
                },
                onStoredValue: function (t) {
                  ('new_user' === t.detail.type || this.data.isLogin) &&
                    this.data.mpBridge.navigateTo({
                      path: d.lG.STORED_ACTIVITY,
                      query: {
                        storeId: this.data.storeId,
                        from:
                          this.data.scene === u.p.TAKE_OUT_ORDER
                            ? u.p.TAKE_OUT_ORDER
                            : 'emenu',
                        sqbPayPath: u.Lg.RECHARGE_E_MENU_HOME_POP,
                      },
                    }),
                    this.closeDialog(),
                    this.sensorClick(t.detail.type);
                },
                onCoupon: function (t) {
                  this.data.mpBridge.navigateTo({
                    path: d.lG.COUPON_ACTIVITIES,
                    query: { storeId: this.data.storeId },
                  }),
                    this.closeDialog(),
                    this.sensorClick(t.detail.type);
                },
                onMember: function () {
                  this.data.mpBridge.navigateTo({
                    path: d.lG.MEMBER_CREATE,
                    query: { storeId: this.data.storeId, from: 'emenu' },
                  }),
                    this.closeDialog(),
                    this.sensorClick('member');
                },
                onEatSaveMore: function () {
                  this.data.mpBridge.navigateTo({
                    path: d.lG.EAT_SAVE_MORE_ACTIVITY,
                    query: { storeId: this.data.storeId, from: 'emenu' },
                  }),
                    this.closeDialog(),
                    this.sensorClick('EAT_SAVE_MORE_PROMOTE');
                },
                onHeaderImageLoaded: function (t) {
                  this.setData({
                    isHeaderImageLoaded: !0,
                    headerImageHeight: Math.floor(
                      t.detail.height * (580 / t.detail.width)
                    ),
                  });
                },
                onHeaderImageLoadFail: function () {
                  this.setData({ isHeaderImageLoaded: !0 });
                },
                openService: function () {
                  this.data.mpBridge.navigateTo({
                    target: 'webview',
                    path: 'https://side-page.shouqianba.com/side-page/protocol/%E6%94%B6%E9%92%B1%E5%90%A7%E6%99%BA%E6%85%A7%E9%97%A8%E5%BA%97%E6%B6%88%E8%B4%B9%E8%80%85%E6%8A%80%E6%9C%AF%E6%9C%8D%E5%8A%A1%E5%8D%8F%E8%AE%AE.html',
                  });
                },
                sensorClick: function (t) {
                  if (this.data.dialogData) {
                    var e = '';
                    'close' === t
                      ? (e = '关闭')
                      : 'EAT_SAVE_MORE_PROMOTE' === t
                      ? (e = '立即领取')
                      : 'member' === t
                      ? (e = '立即入会')
                      : this.data.isLogin
                      ? (e = '我要')
                      : 'new_user' === t
                      ? (e = '注册')
                      : 'old_user' === t && (e = '登录');
                    var a = D({ click_name: e }, this.sensorDataFormat());
                    this._track('MKMPDialogClick', a, [
                      this.sensorWithStoreInfo(this.data.storeId),
                    ]);
                  }
                },
                sensorShow: function () {
                  this.data.dialogData &&
                    'CLOSE' !== this.data.dialogData.windowStatus &&
                    this._track('MKMPDialogDisplay', this.sensorDataFormat(), [
                      this.sensorWithStoreInfo(this.data.storeId),
                    ]);
                },
                sensorDataFormat: function () {
                  var t = '点单首页'.concat(
                    this.data.scene === u.p.TAKE_OUT_ORDER ? '外卖' : ''
                  );
                  return {
                    content: {
                      STORED_VALUE: '储值海报',
                      MEMBER_CARD: '会员卡海报',
                      COUPON: '优惠券海报',
                      MEMBER: '会员海报',
                      MEMBER_AND_COUPON_PROMOTE: '领券成会员',
                      MEMBER_AND_STORED_PROMOTE: '储值成会员',
                      MEMBER_AND_MEMBER_CARD_PROMOTE: '领卡成会员',
                      EAT_SAVE_MORE_PROMOTE: '越吃越优惠卡',
                    }[this.data.dialogData.windowType],
                    channel: t,
                  };
                },
              },
            });
          },
          UQMm: function (t, e, a, o) {
            t.exports = require('query-string');
          },
        },
        function (t) {
          t.O(0, [993, 986], function () {
            return 'yT/D', t((t.s = 'yT/D'));
          }),
            t.O();
        },
      ]);
  },
  {
    isPage: false,
    isComponent: true,
    currentFile:
      'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/activityDialog/activityDialog.js',
  }
);
require('E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/activityDialog/activityDialog.js');
__wxRoute =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/activityDialog/components/containerFooter/containerFooter';
__wxRouteBegin = true;
__wxAppCurrentFile__ =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/activityDialog/components/containerFooter/containerFooter.js';
define(
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/activityDialog/components/containerFooter/containerFooter.js',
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
        [345],
        {
          w7Oe: function (e, t, o, n) {
            (0, o('67lL').e)({
              properties: {
                dialogData: { value: {}, type: Object },
                type: { value: '', type: String },
              },
              methods: {
                onButtonClick: function (e) {
                  this.triggerEvent(
                    'onButtonClick',
                    { type: e.currentTarget.dataset.type },
                    {}
                  );
                },
              },
            });
          },
        },
        function (e) {
          e.O(0, [993], function () {
            return 'w7Oe', e((e.s = 'w7Oe'));
          }),
            e.O();
        },
      ]);
  },
  {
    isPage: false,
    isComponent: true,
    currentFile:
      'E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/activityDialog/components/containerFooter/containerFooter.js',
  }
);
require('E1QDEFPQUJWB/miniprogram_npm/@wosai/mp-membership-coupon-emenu/activityDialog/components/containerFooter/containerFooter.js');
__wxRoute =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/ads/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/ads/index.js';
define(
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/ads/index.js',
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
    var e = require('../../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/regeneratorRuntime');
    require('../../mor.i.home.js'),
      (wx.mor_modules_c_home_1_8_0 = wx.mor_modules_c_home_1_8_0 || []).push([
        [9179],
        {
          ryre: function (t, r, n, s) {
            var u = n('SD0H'),
              o = n('/S1E'),
              a = function (e, t, r) {
                return new Promise(function (n, s) {
                  var u = function (e) {
                      try {
                        a(r.next(e));
                      } catch (e) {
                        s(e);
                      }
                    },
                    o = function (e) {
                      try {
                        a(r.throw(e));
                      } catch (e) {
                        s(e);
                      }
                    },
                    a = function (e) {
                      return e.done
                        ? n(e.value)
                        : Promise.resolve(e.value).then(u, o);
                    };
                  a((r = r.apply(e, t)).next());
                });
              };
            (0, o.Z)({
              externalClasses: ['custom-class'],
              properties: {
                query: { type: Object, value: null },
                customStyle: { type: String, value: '' },
                store: { type: Object, value: null },
              },
              lifetimes: {
                created: function () {
                  this.__key = 'adsComp';
                },
              },
              data: { adsQuery: null, adsMpBridge: {} },
              observers: {
                query: function (e) {
                  !e || !e.pid || this.fetchAds(e);
                },
              },
              methods: {
                getCommonQuery: function () {
                  return a(
                    this,
                    null,
                    e().mark(function t() {
                      var r, n, s, o, a, i;
                      return e().wrap(
                        function (e) {
                          for (;;)
                            switch ((e.prev = e.next)) {
                              case 0:
                                return (
                                  (r = this.data),
                                  (n = r.sqbBridge),
                                  (s = r.store),
                                  (o = u.default.get(s, 'merchantId')),
                                  (a = u.default.get(s, 'storeSn')),
                                  (e.next = 7),
                                  n.getUser()
                                );
                              case 7:
                                return (
                                  (i = e.sent),
                                  e.abrupt('return', {
                                    uid: u.default.get(i, 'userId'),
                                    store_sn: a,
                                    merchant_id: o,
                                    channel: '点单',
                                  })
                                );
                              case 9:
                              case 'end':
                                return e.stop();
                            }
                        },
                        t,
                        this
                      );
                    })
                  );
                },
                fetchAds: function (t) {
                  return a(
                    this,
                    null,
                    e().mark(function r() {
                      var n,
                        s,
                        o,
                        a = this;
                      return e().wrap(
                        function (e) {
                          for (;;)
                            switch ((e.prev = e.next)) {
                              case 0:
                                return (
                                  (n = this.data.sqbBridge),
                                  (s = n.getMiniProgramProfile()),
                                  (e.next = 4),
                                  this.getCommonQuery()
                                );
                              case 4:
                                (o = e.sent),
                                  this.setData({
                                    adsQuery: u.default.merge(o, t),
                                    adsMpBridge: {
                                      WOSAI_ENV:
                                        'development' !== s ? 'prod' : 'beta',
                                      adLoad: function (e) {
                                        a.$emit('load', e);
                                      },
                                      adError: function (e) {
                                        a.$emit('error', e);
                                      },
                                      adSuccess: function (e) {
                                        a.$emit('success', e);
                                      },
                                      adClose: function (e) {
                                        a.$emit('close', e);
                                      },
                                      track: n.track,
                                    },
                                  });
                              case 6:
                              case 'end':
                                return e.stop();
                            }
                        },
                        r,
                        this
                      );
                    })
                  );
                },
                onRequestShow: function () {
                  this.$emit('requestShow');
                },
              },
            });
          },
        },
        function (e) {
          e.O(0, [482, 9426], function () {
            return (t = 'ryre'), e((e.s = t));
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
      'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/ads/index.js',
  }
);
require('E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/ads/index.js');
__wxRoute =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/adsense-list/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/adsense-list/index.js';
define(
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/adsense-list/index.js',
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
    var e = require('../../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/createForOfIteratorHelper');
    require('../../mor.i.home.js'),
      (wx.mor_modules_c_home_1_8_0 = wx.mor_modules_c_home_1_8_0 || []).push([
        [6563],
        {
          fUkZ: function (t, r, a, i) {
            var s = a('/S1E'),
              n = a('S5vx'),
              o = a('SD0H'),
              l = Object.defineProperty,
              c = Object.getOwnPropertySymbols,
              u = Object.prototype.hasOwnProperty,
              p = Object.prototype.propertyIsEnumerable,
              d = function (e, t, r) {
                return t in e
                  ? l(e, t, {
                      enumerable: !0,
                      configurable: !0,
                      writable: !0,
                      value: r,
                    })
                  : (e[t] = r);
              };
            (0, s.Z)({
              V2: !0,
              behaviors: [(0, n.z_)()],
              externalClasses: ['custom-class'],
              properties: {
                sqbBridge: { type: Object, value: null },
                lists: { type: Array, value: [] },
                trackParams: { type: Object, value: {} },
              },
              observers: {
                lists: function (e) {
                  e && e.length && this.smMpUIViewDisplay(0);
                },
              },
              data: { hasDsiaplayMap: {}, currntIndex: 0 },
              lifetimes: {
                created: function () {
                  this.__key = 'adsenseListComp';
                },
              },
              methods: {
                bindchange: function (e) {
                  var t = e.detail.current;
                  this.setData({ currentIndex: t }), this.smMpUIViewDisplay(t);
                },
                onClick: function (e) {
                  var t = e.currentTarget.dataset.index,
                    r = this.data.lists[t],
                    a = this.data.trackParams;
                  this.onClickAopItem(r, a);
                },
                smMpUIViewDisplay: function (t) {
                  var r = o.default.defaultTo(
                    this.data.lists,
                    this.properties.lists
                  )[t];
                  if (r) {
                    var a = this.data.hasDsiaplayMap;
                    if (!a[t]) {
                      a[t] = !0;
                      var i = this.data,
                        s = i.sqbBridge,
                        n = void 0 === s ? this.properties.sqbBridge : s,
                        l = i.trackParams,
                        h = void 0 === l ? this.properties.trackParams : l;
                      n.track(
                        'SmMpUIViewDisplay',
                        (function (t, r) {
                          for (var a in r || (r = {}))
                            u.call(r, a) && d(t, a, r[a]);
                          if (c) {
                            var i,
                              s = e(c(r));
                            try {
                              for (s.s(); !(i = s.n()).done; ) {
                                a = i.value;
                                p.call(r, a) && d(t, a, r[a]);
                              }
                            } catch (e) {
                              s.e(e);
                            } finally {
                              s.f();
                            }
                          }
                          return t;
                        })(
                          {
                            activity_title: r.publishName,
                            activity_url: r.url,
                          },
                          h
                        )
                      );
                    }
                  }
                },
                onLongPress: function (e) {
                  var t = e.currentTarget.dataset.index;
                  this.$emit('adlongpress', { index: t });
                },
              },
            });
          },
        },
        function (e) {
          e.O(0, [482, 9426], function () {
            return (t = 'fUkZ'), e((e.s = t));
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
      'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/adsense-list/index.js',
  }
);
require('E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/adsense-list/index.js');
__wxRoute =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/preview/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/preview/index.js';
define(
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/preview/index.js',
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
    require('../../mor.i.home.js'),
      (wx.mor_modules_c_home_1_8_0 = wx.mor_modules_c_home_1_8_0 || []).push([
        [3706],
        {
          Ay2m: function (e, t, n, a) {
            var i,
              r = n('SD0H'),
              o = n('vvX8'),
              u = n.n(o),
              l = n('gNDG'),
              s = n('S5vx'),
              c = n('/S1E'),
              h = 'smart:language',
              m = 300,
              v = l.StorageUtils.storage,
              f = function (e, t) {
                var n,
                  a,
                  r = e;
                i = setInterval(function () {
                  (n = parseInt(r / 60, 10)),
                    (a = parseInt(r % 60, 10)),
                    t(
                      (n = n < 10 ? '0' + n : n) +
                        ':' +
                        (a = a < 10 ? '0' + a : a)
                    ),
                    --r < 0 && (r = e);
                }, 1e3);
              };
            (0, c.Z)({
              options: { lifetimes: !0 },
              behaviors: [(0, s.$V)([])],
              props: { mpBridge: { type: Object, value: null } },
              data: { isPreview: !1, countDown: '00:00' },
              lifetimes: {
                attached: function () {},
                ready: function () {
                  var e = this.getCacheTemplateParams(),
                    t = e.templateId,
                    n = e.timestamp,
                    a = e.previewId,
                    i = 0;
                  (t || a) &&
                    (i = n ? m - Math.floor((Date.now() - n) / 1e3) : m);
                  var r = v(h) || {},
                    o = r.language,
                    u = r.timestamp;
                  o &&
                    u &&
                    Date.now() - u < 3e5 &&
                    (i = m - Math.floor((Date.now() - u) / 1e3)),
                    i > 0 && this.initPreview(i);
                },
                detached: function () {
                  clearInterval(i);
                },
              },
              methods: {
                initPreview: function () {
                  var e = this,
                    t =
                      arguments.length > 0 && void 0 !== arguments[0]
                        ? arguments[0]
                        : m;
                  this.setData({ isPreview: !0 }),
                    f(t, function (t) {
                      e.setData({ countDown: t }),
                        '00:00' === t && e.handleExitPreview();
                    });
                },
                launchAppError: function () {
                  this.$emit('launchAppError');
                },
                onTapExitPreview: function () {
                  this.handleExitPreview();
                },
                handleExitPreview: function () {
                  var e = this.data.mpBridge,
                    t = e.getCurrentPageQuery(),
                    n = this.getQuery(t);
                  v('THEME_TEMPLATE', null),
                    v(h, null),
                    this.$emit('exitPreview'),
                    clearInterval(i),
                    setTimeout(function () {
                      var t,
                        a = getCurrentPages(),
                        i = a[a.length - 1].route;
                      null == (t = null == e ? void 0 : e.i18n) ||
                        t.changeLanguage(),
                        wx.reLaunch({ url: '/'.concat(i, '?').concat(n) });
                    }, 0);
                },
                getQuery: function (e) {
                  var t = r.default.omit(e, [
                    'draftId',
                    'templateId',
                    'templateVersion',
                    'previewId',
                    'language',
                  ]);
                  return (
                    t.q && (t.q = this.filterUrlTemplateParams(t.q)),
                    (t.refresh = !0),
                    u().stringify(t)
                  );
                },
              },
            });
          },
        },
        function (e) {
          e.O(0, [482, 9426], function () {
            return (t = 'Ay2m'), e((e.s = t));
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
      'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/preview/index.js',
  }
);
require('E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/preview/index.js');
__wxRoute =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/store-info/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/store-info/index.js';
define(
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/store-info/index.js',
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
    require('../../mor.i.home.js'),
      (wx.mor_modules_c_home_1_8_0 = wx.mor_modules_c_home_1_8_0 || []).push([
        [5456],
        {
          '95wv': function (e, t, n, i) {
            var l = n('/S1E'),
              u = n('gNDG'),
              r = n('SD0H');
            (0, l.Z)({
              externalClasses: [
                'custom-class',
                'card-custom-class',
                'title-class',
                'button-class',
                'icon-class',
              ],
              properties: {
                bulletin: { type: String, value: '' },
                bulletinExpand: { type: Boolean, value: !0 },
                activity: { type: Array, value: null },
                discountTag: { type: Array, value: null },
                config: { type: Object, value: null },
                store: { type: Object, value: null },
                serviceName: { type: String, value: '' },
                i18nData: { type: Array, value: [] },
              },
              data: { isMkssCouponTagShow: !0, bulletinExpandShow: !1 },
              observers: {
                bulletin: function (e) {
                  var t = this;
                  e &&
                    this.calcBulletExpand(e).then(function (e) {
                      return t.setData({ bulletinExpandShow: e });
                    });
                },
              },
              lifetimes: {
                attached: function () {
                  var e = this;
                  this.__key = 'storeInfoComp';
                  var t = this.data.bulletin;
                  t &&
                    this.calcBulletExpand(t).then(function (t) {
                      return e.render({ bulletinExpandShow: t });
                    });
                },
                detached: function () {
                  this._bulletinExpandTimer &&
                    (clearTimeout(this._bulletinExpandTimer),
                    (this._bulletinExpandTimer = null)),
                    this._query && (this._query = null),
                    (this.setData = function () {}),
                    (this.render = function () {});
                },
              },
              methods: {
                onBulletinExpand: function () {
                  this.triggerEvent('bulletinExpand');
                },
                onServiceTypeClick: function (e) {
                  this.triggerEvent('serviceTypeClick', e);
                },
                calcBulletExpand: function (e) {
                  var t = this;
                  return new Promise(function (n) {
                    t._bulletinExpandTimer &&
                      clearTimeout(t._bulletinExpandTimer);
                    var i = (0, u.isWeixin)()
                      ? t.createSelectorQuery()
                      : wx.createSelectorQuery();
                    (t._query = i),
                      (t._bulletinExpandTimer = setTimeout(function () {
                        i.selectAll('.bullet-select').boundingClientRect(),
                          i.exec(function (t) {
                            if (!t || !t.length) return n(!1);
                            if (r.default.includes(e, '\n')) return n(!0);
                            var i = t[0];
                            return !i ||
                              2 !== i.length ||
                              (i[0] && i[1] && i[0].width - i[1].width > 0)
                              ? n(!1)
                              : n(!0);
                          });
                      }, 0));
                  });
                },
              },
            });
          },
        },
        function (e) {
          e.O(0, [482, 9426], function () {
            return (t = '95wv'), e((e.s = t));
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
      'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/store-info/index.js',
  }
);
require('E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/components_v2/store-info/index.js');
__wxRoute =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/address-block/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/address-block/index.js';
define(
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/address-block/index.js',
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
    require('../../../../mor.i.home.js'),
      (wx.mor_modules_c_home_1_8_0 = wx.mor_modules_c_home_1_8_0 || []).push([
        [8318],
        {
          KXfF: function (s, e, t, o) {
            (0, t('/S1E').Z)({
              externalClasses: ['custom-class', 'custom-tips-class'],
              properties: {
                areas: { type: Object, value: {} },
                i18nData: { type: Array, value: [] },
              },
              data: { showTips: !0 },
              methods: {
                onExpand: function () {
                  this.$emit('click');
                },
                onClose: function () {
                  this.setData({ showTips: !1 });
                },
              },
            });
          },
        },
        function (s) {
          s.O(0, [482, 9426], function () {
            return (e = 'KXfF'), s((s.s = e));
            var e;
          });
          s.O();
        },
      ]);
  },
  {
    isPage: false,
    isComponent: true,
    currentFile:
      'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/address-block/index.js',
  }
);
require('E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/address-block/index.js');
__wxRoute =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/merchant-detail/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/merchant-detail/index.js';
define(
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/merchant-detail/index.js',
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
    var e = require('../../../../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/regeneratorRuntime'),
      t = require('../../../../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/defineProperty');
    require('../../../../mor.i.home.js'),
      (wx.mor_modules_c_home_1_8_0 = wx.mor_modules_c_home_1_8_0 || []).push([
        [3681],
        {
          dTcY: function (r, a, i, n) {
            var o,
              s = i('SD0H'),
              c = i('gNDG'),
              u = i('i3RE'),
              l = i('31Xc'),
              h = i('jkqC'),
              d = i('/S1E'),
              f = function (e, t, r) {
                return new Promise(function (a, i) {
                  var n = function (e) {
                      try {
                        s(r.next(e));
                      } catch (e) {
                        i(e);
                      }
                    },
                    o = function (e) {
                      try {
                        s(r.throw(e));
                      } catch (e) {
                        i(e);
                      }
                    },
                    s = function (e) {
                      return e.done
                        ? a(e.value)
                        : Promise.resolve(e.value).then(n, o);
                    };
                  s((r = r.apply(e, t)).next());
                });
              },
              m = u.Z,
              p = m.MCC_TAKEOUT_PRE_STATUS,
              v = m.MCC_BUSINESS_TIMES,
              y = m.MCC_DELIVERY_TIMES,
              g = m.MCC_DELIVERY_TYPE,
              b = m.DELIVERY_TYPES,
              _ = m.SUBSCRIBE_ORDER,
              E = m.TAKE_OUT_ORDER,
              T = m.PRE_ORDER,
              S = m.PAGES,
              D = c.StringUtils.mergeQuery,
              M = 'take_out_pre_order',
              P =
                (t((o = {}), _, {
                  label: '店内堂食',
                  badge: '堂',
                  color: '#FF920B',
                  sort: 1,
                }),
                t(o, E, {
                  label: '外卖配送',
                  badge: '外',
                  color: '#027AFF',
                  sort: 2,
                }),
                t(o, M, {
                  label: '外卖可预订',
                  badge: '订',
                  color: '#4D02FF',
                  sort: 3,
                }),
                t(o, T, {
                  label: '到店自取',
                  badge: '取',
                  color: '#FF5D06',
                  sort: 4,
                }),
                o);
            (0, d.Z)({
              properties: {
                merchant: { type: Object, value: {} },
                sqbBridge: { type: Object, value: {} },
                serviceType: { type: Number },
                serviceTypeName: { type: String },
                serviceTypeList: { type: Array },
                show: { type: Boolean, value: !1 },
                config: { type: Object, value: {} },
                i18nData: { type: Array, value: [] },
              },
              data: {
                businessTime: '',
                distributionType: '',
                merchantServices: [],
                showMerchantQualification: !1,
                timeStr: [],
              },
              observers: {
                'show,serviceTypeName,sqbBridge,serviceType': function (
                  e,
                  t,
                  r,
                  a
                ) {
                  e && !s.default.isEmpty(r) && this.initData();
                },
              },
              lifetimes: {
                attached: function () {
                  (this.__key = 'merchantDetailComp'),
                    (this.storeSvc = new h.d6());
                },
              },
              methods: {
                initData: function () {
                  return f(
                    this,
                    null,
                    e().mark(function t() {
                      var r, a, i, n, o, c, u, h, d, f, m, T, S, D, w, R, B, I;
                      return e().wrap(
                        function (e) {
                          for (;;)
                            switch ((e.prev = e.next)) {
                              case 0:
                                if (
                                  ((r = this.data),
                                  (a = r.sqbBridge),
                                  (i = r.merchant),
                                  (n = r.serviceType),
                                  (o = r.serviceTypeName),
                                  (c = r.serviceTypeList),
                                  !a)
                                ) {
                                  e.next = 10;
                                  break;
                                }
                                return (e.next = 4), a.getMcc();
                              case 4:
                                (u = e.sent),
                                  (h = u[v]),
                                  (d = u[y]),
                                  (f = u[p]),
                                  (m = u[g]),
                                  '',
                                  '',
                                  '',
                                  '',
                                  (T = s.default.join(
                                    s.default.filter(
                                      [i.firstIndustry, i.industry],
                                      function (e) {
                                        return e;
                                      }
                                    ),
                                    '/'
                                  )),
                                  (S =
                                    o === _
                                      ? '堂食营业时间：'
                                      : o === E
                                      ? '外卖营业时间：'
                                      : '营业时间：'),
                                  (R = s.default.head(s.default.values(d))),
                                  (B = s.default.every(
                                    s.default.values(d),
                                    function (e) {
                                      return s.default.isEqual(R, e);
                                    }
                                  )),
                                  (I = []),
                                  (I =
                                    2 === n
                                      ? (0, l.yB)(h)
                                      : B
                                      ? (0, l.yB)(R)
                                      : (0, l.yB)(d, { connector: '/' })),
                                  s.default.isEmpty(I) &&
                                    (I = [
                                      {
                                        label:
                                          2 === n ? '全天营业' : '商家暂停营业',
                                        value: '',
                                      },
                                    ]),
                                  (D =
                                    2 === n
                                      ? ''
                                      : o === E
                                      ? (0, l.id)(b, { value: ~~m })
                                      : '仅到店自取'),
                                  (w = s.default.sortBy(
                                    s.default.concat(
                                      s.default.map(c, function (e) {
                                        return P[e.serviceTypeName];
                                      }),
                                      f ? P[M] : []
                                    ),
                                    'sort'
                                  )),
                                  o === E && this.checkMerchantQualification(),
                                  this.setData({
                                    industry: T,
                                    businessTime: S,
                                    distributionType: D,
                                    merchantServices: w,
                                    timeStr: I,
                                  });
                              case 10:
                              case 'end':
                                return e.stop();
                            }
                        },
                        t,
                        this
                      );
                    })
                  );
                },
                checkMerchantQualification: function () {
                  return f(
                    this,
                    null,
                    e().mark(function t() {
                      var r;
                      return e().wrap(
                        function (e) {
                          for (;;)
                            switch ((e.prev = e.next)) {
                              case 0:
                                if (!this.storeSvc) {
                                  e.next = 5;
                                  break;
                                }
                                return (
                                  (e.next = 3),
                                  this.storeSvc.checkMerchantQualification({
                                    apiVersion: 1,
                                  })
                                );
                              case 3:
                                (r = e.sent) &&
                                  r.flag &&
                                  this.setData({
                                    showMerchantQualification: !0,
                                  });
                              case 5:
                              case 'end':
                                return e.stop();
                            }
                        },
                        t,
                        this
                      );
                    })
                  );
                },
                callPhone: function () {
                  (0, l.L)(this.data.merchant.contactPhone);
                },
                openLocation: function () {
                  this.reportPrivacyScene('page-location-navigate');
                  var e = this.data.merchant,
                    t = e.location,
                    r = void 0 === t ? {} : t,
                    a = e.storeName,
                    i = e.storeAddress,
                    n = r.lat,
                    o = r.lon;
                  wx.openLocation({
                    latitude: Number(n),
                    longitude: Number(o),
                    name: a,
                    address: i.address,
                  });
                },
                goMerchantQualification: function () {
                  var e = this.data.sqbBridge,
                    t = e.getMiniProgramToken(),
                    r = this.store.storeId,
                    a = this.store.merchantId,
                    i =
                      e.getMiniProgramConfig('MERCHANT_QUALIFICATION_URL') ||
                      'https://landing-fe{#x-env-flag#}.{#host#}.com/merchant/qualification';
                  (i = s.default.replace(i, /{#.*?#}/g, function (t) {
                    var r,
                      a = t.slice(2, -2),
                      i = e.getMiniProgramProfile();
                    switch (a) {
                      case 'x-env-flag':
                        return (
                          (r = e.getMiniProgramEnv()),
                          'production' !== i && r && 'base' !== r
                            ? '-'.concat(r)
                            : ''
                        );
                      case 'host':
                        return 'production' === i ? 'shouqianba' : 'iwosai';
                      default:
                        return '';
                    }
                  })) &&
                    t &&
                    (r || a) &&
                    e.navigateTo({
                      path: S.web,
                      query: {
                        url: D(i, { token: t, merchantId: a, storeId: r }),
                      },
                    });
                },
              },
            });
          },
        },
        function (e) {
          e.O(0, [482, 9426], function () {
            return (t = 'dTcY'), e((e.s = t));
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
      'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/merchant-detail/index.js',
  }
);
require('E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/merchant-detail/index.js');
__wxRoute =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/order-message/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/order-message/index.js';
define(
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/order-message/index.js',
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
    require('../../../../mor.i.home.js'),
      (wx.mor_modules_c_home_1_8_0 = wx.mor_modules_c_home_1_8_0 || []).push([
        [6588],
        {
          DLMx: function (e, t, a, o) {
            var i = a('SD0H');
            (0, a('/S1E').Z)({
              externalClasses: ['custom-class'],
              properties: {
                visible: { type: Boolean },
                scale: { type: Boolean, value: !1 },
                placement: { type: String, value: 'topRight' },
                order: { type: Object, value: {} },
                iconUrl: { type: String, value: '' },
                headerIconStyle: { type: Object, value: null },
                headStyles: { type: Object, value: {} },
                i18nData: { type: Array, value: [] },
                lang: { type: String, value: 'zh' },
              },
              data: {
                show: !0,
                goodsName: '',
                goodsCount: 0,
                wrapRight: 0,
                triangleRight: 0,
              },
              lifetimes: {
                created: function () {
                  this.__key = 'orderMessageComp';
                },
              },
              observers: {
                order: function (e) {
                  if (e && e.id) {
                    var t = 0;
                    i.default.each(i.default.get(e, 'items', []), function (e) {
                      t += i.default.get(e, 'item.number') || 0;
                    });
                    var a = i.default.get(e, 'items.0.item.name');
                    this.setData({
                      goodsName:
                        t > 1 && a && a.length > 5 ? a.slice(0, 5) + '...' : a,
                      goodsCount: t,
                    });
                  }
                },
              },
              methods: {
                click: function () {
                  this.$emit('click');
                },
                close: function () {
                  var e = this;
                  this.setData({ show: !1 }, function () {
                    e.triggerEvent('change', !1);
                  });
                },
                toOrderDetail: function () {
                  this.go('page-order-detail', {
                    order_sn: i.default.get(this.data.order, 'sn'),
                  });
                },
              },
            });
          },
        },
        function (e) {
          e.O(0, [482, 9426], function () {
            return (t = 'DLMx'), e((e.s = t));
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
      'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/order-message/index.js',
  }
);
require('E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/order-message/index.js');
__wxRoute =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/popover/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/popover/index.js';
define(
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/popover/index.js',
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
    var e = require('../../../../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/createForOfIteratorHelper');
    require('../../../../mor.i.home.js'),
      (wx.mor_modules_c_home_1_8_0 = wx.mor_modules_c_home_1_8_0 || []).push([
        [1493],
        {
          puml: function (t, r, n, o) {
            var a = n('/S1E'),
              i = n('SD0H'),
              u = n('jkqC'),
              s = n('/23r'),
              l = n('uUkQ'),
              c = Object.defineProperty,
              p = Object.getOwnPropertySymbols,
              m = Object.prototype.hasOwnProperty,
              f = Object.prototype.propertyIsEnumerable,
              h = function (e, t, r) {
                return t in e
                  ? c(e, t, {
                      enumerable: !0,
                      configurable: !0,
                      writable: !0,
                      value: r,
                    })
                  : (e[t] = r);
              };
            (0, a.Z)({
              properties: {
                payload: { type: Object, value: {} },
                storeId: { type: String },
                serviceType: { type: Number },
                requestType: { type: String, value: '' },
              },
              lifetimes: {
                attached: function () {
                  (this.__key = 'ad_'.concat(this._generateUniqueKey())),
                    (this.adSvc = new u.rZ());
                },
                ready: function () {
                  var e = this.data,
                    t = e.payload,
                    r = e.requestType,
                    n = i.default.get(t, 'merchantId'),
                    o = i.default.get(t, 'storeId');
                  n && o && r && this.fetchPopoverContent(n, o, r);
                },
              },
              data: { content: null, showPopup: !0 },
              methods: {
                fetchPopoverContent: function (t, r, n) {
                  var o = this,
                    a = this.data,
                    u = a.sqbBridge,
                    l = a.serviceType,
                    c = !1;
                  if (i.default.isFunction(u.getContext)) {
                    var d = (u.getContext() || {}).platform;
                    c = 'merchant' === i.default.get(d, 'type');
                  }
                  this.adSvc
                    .fetchAopResource({
                      requestType: n,
                      merchantId: t,
                      serviceType: l,
                      storeId: r,
                      sole: c ? 2 : 1,
                    })
                    .then(function (t) {
                      var r = i.default.get(t, 'content') || [],
                        n = i.default.first(r);
                      if (n) {
                        (n.image = (0, s.oss)(i.default.get(n, 'pictureUrl'), {
                          mode: 'lfit',
                          format: 'webp',
                          width: 300,
                          quality: 85,
                        })),
                          (n.url = i.default.get(n, 'jumpUrl'));
                        var a = (function (t, r) {
                          for (var n in r || (r = {}))
                            m.call(r, n) && h(t, n, r[n]);
                          if (p) {
                            var o,
                              a = e(p(r));
                            try {
                              for (a.s(); !(o = a.n()).done; ) {
                                n = o.value;
                                f.call(r, n) && h(t, n, r[n]);
                              }
                            } catch (e) {
                              a.e(e);
                            } finally {
                              a.f();
                            }
                          }
                          return t;
                        })({}, n);
                        o.smMpUIViewDisplay(a),
                          o.setData({ content: a }),
                          o.requestComponentShow(1);
                      } else o.requestComponentShow(0);
                    })
                    .catch(function (e) {
                      o.requestComponentShow(0);
                    });
                },
                onClick: i.default.debounce(function () {
                  var e = this.data,
                    t = e.content,
                    r = e.sqbBridge,
                    n = i.default.get(t, 'url'),
                    o = i.default.get(t, 'publishName');
                  n &&
                    (this.setData({ showPopup: !1 }),
                    r.track('SmMpUIViewClick', {
                      activity_title: o,
                      activity_url: n,
                      sm_page_name: '点单首页',
                      sm_uiview_name: '点单首页平台运营弹窗',
                    }),
                    l.tW.call(this, { url: n }));
                }, 500),
                smMpUIViewDisplay: function (e) {
                  this.data.sqbBridge.track('SmMpUIViewDisplay', {
                    activity_title: i.default.get(e, 'publishName'),
                    activity_url: i.default.get(e, 'url'),
                    sm_page_name: '点单首页',
                    sm_uiview_name: '点单首页平台运营弹窗',
                  });
                },
                onClose: function () {
                  this.setData({ showPopup: !1 }), this.$emit('close');
                },
                onClickPopup: function () {
                  this.onClick();
                },
                _generateUniqueKey: function () {
                  return (
                    Date.now().toString(36) +
                    Math.random().toString(36).substr(2, 5)
                  );
                },
                requestComponentShow: function () {
                  var e =
                    arguments.length > 0 && void 0 !== arguments[0]
                      ? arguments[0]
                      : 1;
                  this.triggerEvent('requestShow', {
                    result: e,
                    componentKey: this.__key,
                    timestamp: Date.now(),
                  });
                },
              },
            });
          },
        },
        function (e) {
          e.O(0, [482, 9426], function () {
            return (t = 'puml'), e((e.s = t));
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
      'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/popover/index.js',
  }
);
require('E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/popover/index.js');
__wxRoute =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/recent-goods/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/recent-goods/index.js';
define(
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/recent-goods/index.js',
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
    var e = require('../../../../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/createForOfIteratorHelper');
    require('../../../../mor.i.home.js'),
      (wx.mor_modules_c_home_1_8_0 = wx.mor_modules_c_home_1_8_0 || []).push([
        [5318],
        {
          'jIG+': function (t, i, a, r) {
            var o = a('SD0H'),
              s = a('gNDG'),
              n = s.EventBus.getSingleInstance(),
              c = 'ADD_CART_EVENT',
              u = a('ltva'),
              l = a('/BHh'),
              d = a('/S1E'),
              p = Object.defineProperty,
              f = Object.defineProperties,
              m = Object.getOwnPropertyDescriptors,
              h = Object.getOwnPropertySymbols,
              g = Object.prototype.hasOwnProperty,
              y = Object.prototype.propertyIsEnumerable,
              v = function (e, t, i) {
                return t in e
                  ? p(e, t, {
                      enumerable: !0,
                      configurable: !0,
                      writable: !0,
                      value: i,
                    })
                  : (e[t] = i);
              },
              _ = function (t, i) {
                for (var a in i || (i = {})) g.call(i, a) && v(t, a, i[a]);
                if (h) {
                  var r,
                    o = e(h(i));
                  try {
                    for (o.s(); !(r = o.n()).done; ) {
                      a = r.value;
                      y.call(i, a) && v(t, a, i[a]);
                    }
                  } catch (e) {
                    o.e(e);
                  } finally {
                    o.f();
                  }
                }
                return t;
              },
              b = function (e, t) {
                return f(e, m(t));
              },
              O = s.NumberUtils.multiply;
            function j(e) {
              var t = this;
              return function (e, i) {
                var a = t.data.addedNum;
                (0, s.isAlipay)() && (a = t.data.addedNum),
                  !e && ((0 !== i && i === a) || t.setData({ addedNum: i }));
              };
            }
            (0, d.Z)({
              externalClasses: [
                'counter-class',
                'custom-class',
                'counter-icon-class',
              ],
              properties: {
                disabled: { type: Boolean, value: !1 },
                goods: { type: Object, value: {} },
                weixinAuthData: { type: Object, value: {} },
                config: { type: Object, value: {} },
                isUseLocalCart: { type: Boolean, value: !1 },
                i18nData: { type: Array, value: [] },
              },
              data: {
                defaultImageUrl:
                  'https://smart-static.wosaimg.com/99zhe/3.0/images/goods-cover.jpg',
                displayPrice: 0,
                originalPrice: 0,
                priceSuffix: null,
                addedNum: 0,
              },
              observers: {
                isUseLocalCart: function () {
                  this.initUseLocalCart();
                },
              },
              lifetimes: {
                attached: function () {
                  (this.__key = 'recentGoodsComp'),
                    this.logMetrics('recent/goods');
                  var e = this.data.goods,
                    t = (0, u.getPriceSuffix)(e),
                    i = e.activity_price,
                    a = e.price,
                    r = {
                      originalPrice: !e.multiple && i ? O(a, 0.01) : void 0,
                      displayPrice: O(i || a, 0.01),
                      priceSuffix: t,
                    };
                  this.setData(o.default.omitBy(r, o.default.isNil));
                },
              },
              methods: {
                initUseLocalCart: function () {
                  var e = this.properties.goods;
                  (this.cartStore = l.IQ.getInstance(this, this.data)),
                    this.cartStore.watch('recent', e, ['num'], j.call(this, e));
                },
                onClick: function () {
                  this.$emit('click', this.data.goods);
                },
                onAuthorized: function () {
                  this.$emit('authOnce');
                },
                showToastMessage: function (e) {
                  this.$emit('showToast', e.detail);
                },
                onPlus: function (e) {
                  var t = this.data,
                    i = t.goods,
                    a = t.isUseLocalCart,
                    r = t.addedNum;
                  if (!(0, u.isDisallow)(i)) {
                    if (o.default.get(i, 'need_choose_spec'))
                      return this.$emit('choose', i);
                    if (
                      o.default.get(i, 'package') ||
                      'PACKAGE' === o.default.get(i, 'item.spu_type')
                    )
                      return this.$emit('selectCombo', i);
                    a
                      ? ((r += this.cartStore.getAddNum(
                          b(_({}, i), { item: i })
                        )),
                        (i.__source = 'list'),
                        this.update({ addedNum: r }))
                      : (function () {
                          for (
                            var e = arguments.length, t = new Array(e), i = 0;
                            i < e;
                            i++
                          )
                            t[i] = arguments[i];
                          n.emit.apply(n, [c].concat(t));
                        })(e),
                      this.$emit('plus', b(_({}, i), { item: i }));
                  }
                },
              },
            });
          },
          PEMj: function (e, t, i, a) {
            e.exports = require('tslib');
          },
        },
        function (e) {
          e.O(0, [482, 9426], function () {
            return (t = 'jIG+'), e((e.s = t));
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
      'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/recent-goods/index.js',
  }
);
require('E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/recent-goods/index.js');
__wxRoute =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/recommend/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/recommend/index.js';
define(
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/recommend/index.js',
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
    require('../../../../mor.i.home.js'),
      (wx.mor_modules_c_home_1_8_0 = wx.mor_modules_c_home_1_8_0 || []).push([
        [9463],
        {
          Guxo: function (e, t, o, s) {
            var a = o('SD0H'),
              i = o('i3RE'),
              c = o('/S1E'),
              n = i.Z,
              l = n.RECOMMEND_TAG_IMAGE,
              r = n.BIG_ZAN;
            (0, c.Z)({
              externalClasses: [
                'goods-item-class',
                'custom-class',
                'card-class',
                'recommend-title-class',
              ],
              properties: {
                isUseLocalCart: { type: Boolean },
                visible: { type: Boolean, value: !1 },
                source: { type: Array, value: [] },
                disabled: { type: Boolean, value: !1 },
                authUserProps: { type: Object, value: {} },
                weixinAuthData: { type: Object, value: {} },
                sqbBridge: { type: Object, value: null },
                config: { type: Object, value: {} },
                i18nData: { type: Array, value: [] },
              },
              lifetimes: {
                created: function () {
                  this.__key = 'recommendComp';
                },
              },
              data: {
                RECOMMEND_TAG_IMAGE: l,
                recommends: [],
                isTracked: !1,
                BIG_ZAN: r,
              },
              observers: {
                source: function (e) {
                  this.setData({ recommends: e });
                },
              },
              methods: {
                onGoodsClick: function (e) {
                  this.$emit('goodsClick', e.detail);
                },
                authOnceCallback: function () {
                  this.$emit('authOnce');
                },
                onTapGoodChoose: function (e) {
                  this.$emit('choose', e.detail);
                },
                onAddToCart: function (e) {
                  this.$emit('plus', e.detail);
                },
                onScroll: function () {
                  var e = this.recommends;
                  !this.isTracked &&
                    a.default.size(e) > 3 &&
                    (this.isTracked = !0);
                },
                handleToastMessage: function (e) {
                  this.$emit('showToast', e.detail);
                },
              },
            });
          },
        },
        function (e) {
          e.O(0, [482, 9426], function () {
            return (t = 'Guxo'), e((e.s = t));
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
      'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/recommend/index.js',
  }
);
require('E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/components/recommend/index.js');
__wxRoute =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ =
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/index.js';
define(
  'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/index.js',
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
    var e = require('../../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/defineProperty'),
      t = require('../../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/typeof'),
      r = require('../../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/slicedToArray'),
      n = require('../../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/classCallCheck'),
      a = require('../../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/createClass'),
      i = require('../../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/toConsumableArray'),
      o = require('../../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/regeneratorRuntime'),
      s = require('../../../../../../E1QDEFPQUJWB/@babel/runtime/helpers/createForOfIteratorHelper');
    require('../../mor.i.home.js'),
      (wx.mor_modules_c_home_1_8_0 = wx.mor_modules_c_home_1_8_0 || []).push([
        [1311],
        {
          '9jtn': function (c, u, d, l) {
            var h,
              f = d('ZHBr'),
              p = d('bz1L'),
              g = d('ltva'),
              v = d('SD0H'),
              y = d('jkqC'),
              m = d('gNDG'),
              S = d('i3RE'),
              T = d('31Xc'),
              _ = d('WhCl'),
              b = S.Z.HORIZONTAL;
            function w(e) {
              function t(e, t) {
                return (
                  v.default.forEach(e, function (e) {
                    var r = v.default.get(e, 'id');
                    (e.num = 0),
                      v.default.forEach(
                        v.default.filter(
                          v.default.get(t, 'records', []),
                          function (e) {
                            return !e.open_table_must_order;
                          }
                        ),
                        function (t) {
                          var n = t.item_id,
                            a = t.num;
                          n === r && (e.num += a);
                        }
                      );
                  }),
                  e
                );
              }
              e.hooks.updateBadge.tap('updateBadgePlugin', function (r) {
                var n = r.renders,
                  a = r.categories,
                  i = r.recommends,
                  o =
                    arguments.length > 1 && void 0 !== arguments[1]
                      ? arguments[1]
                      : v.default.noop,
                  s = e.data.cart,
                  c = e.data.recommendShowWay,
                  u = (Date.now(), v.default.cloneDeep(a)),
                  d = v.default.cloneDeep(i);
                v.default.forEach(u, function (e, t) {
                  (e._addedToCartNum = 0),
                    v.default.forEach(
                      v.default.filter(
                        v.default.get(s, 'records', []),
                        function (e) {
                          return !e.open_table_must_order;
                        }
                      ),
                      function (r) {
                        var n = r.num,
                          a = r.category_id;
                        e.id === a &&
                          (e._addedToCartNum = e._addedToCartNum + n),
                          (u[t] = e);
                      }
                    );
                });
                var l = v.default.cloneDeep(n);
                v.default.forEach(l, function (e, t) {
                  e &&
                    e.categories &&
                    v.default.forEach(e.categories, function (e, t) {
                      v.default.forEach(e.data, function (e, t) {
                        var r;
                        (e.num = 0),
                          (0, g.calcRemainNumAndOutOfStock)(e, s),
                          d &&
                            (r = v.default.find(d, function (t) {
                              return t && t.id === e.id;
                            })) &&
                            v.default.set(r, 'num', 0);
                        var n = v.default.get(e, 'id');
                        v.default.forEach(
                          v.default.filter(
                            v.default.get(s, 'records', []),
                            function (e) {
                              return !e.open_table_must_order;
                            }
                          ),
                          function (t) {
                            var a = t.item_id,
                              i = t.num;
                            a === n &&
                              ((e.num += i),
                              r && v.default.set(r, 'item.num', e.num, 0));
                          }
                        );
                      });
                    });
                }),
                  c === b && (d = t(d, s)),
                  Date.now(),
                  o(null, { categories: u, pages: l, recommends: d });
              });
            }
            var C = Object.getOwnPropertySymbols,
              O = Object.prototype.hasOwnProperty,
              x = Object.prototype.propertyIsEnumerable,
              k = function (e, t) {
                var r = {};
                for (var n in e)
                  O.call(e, n) && t.indexOf(n) < 0 && (r[n] = e[n]);
                if (null != e && C) {
                  var a,
                    i = s(C(e));
                  try {
                    for (i.s(); !(a = i.n()).done; ) {
                      n = a.value;
                      t.indexOf(n) < 0 && x.call(e, n) && (r[n] = e[n]);
                    }
                  } catch (e) {
                    i.e(e);
                  } finally {
                    i.f();
                  }
                }
                return r;
              },
              I = function (e, t, r) {
                return new Promise(function (n, a) {
                  var i = function (e) {
                      try {
                        s(r.next(e));
                      } catch (e) {
                        a(e);
                      }
                    },
                    o = function (e) {
                      try {
                        s(r.throw(e));
                      } catch (e) {
                        a(e);
                      }
                    },
                    s = function (e) {
                      return e.done
                        ? n(e.value)
                        : Promise.resolve(e.value).then(i, o);
                    };
                  s((r = r.apply(e, t)).next());
                });
              };
            function D(e) {
              function t() {
                var t =
                  arguments.length > 0 && void 0 !== arguments[0]
                    ? arguments[0]
                    : {};
                return e.storeSvc.fetchStoreData(t);
              }
              e.hooks.loadMerchant.tap('loadMerchantPlugin', function (e, r) {
                return I(this, arguments, function (e, r) {
                  e.store_id;
                  var n = e.serviceType;
                  return o().mark(function e() {
                    var a, i, s;
                    return o().wrap(
                      function (e) {
                        for (;;)
                          switch ((e.prev = e.next)) {
                            case 0:
                              return (
                                Date.now(),
                                (e.prev = 1),
                                (e.next = 4),
                                t({ serviceType: n })
                              );
                            case 4:
                              (a = e.sent),
                                (i = a.categories),
                                (s = k(a, ['categories'])),
                                r(null, { merchant: s, categories: i }),
                                (e.next = 13);
                              break;
                            case 10:
                              return (
                                (e.prev = 10),
                                (e.t0 = e.catch(1)),
                                e.abrupt('return', r('未找到商户信息', {}))
                              );
                            case 13:
                              Date.now();
                            case 14:
                            case 'end':
                              return e.stop();
                          }
                      },
                      e,
                      null,
                      [[1, 10]]
                    );
                  })();
                });
              });
            }
            var P = function (e, t, r) {
              return new Promise(function (n, a) {
                var i = function (e) {
                    try {
                      s(r.next(e));
                    } catch (e) {
                      a(e);
                    }
                  },
                  o = function (e) {
                    try {
                      s(r.throw(e));
                    } catch (e) {
                      a(e);
                    }
                  },
                  s = function (e) {
                    return e.done
                      ? n(e.value)
                      : Promise.resolve(e.value).then(i, o);
                  };
                s((r = r.apply(e, t)).next());
              });
            };
            function E(e) {
              e.hooks.handleDiscountLogic.tap(
                'handleDiscountLogicPlugin',
                function (e, t) {
                  return P(this, arguments, function (e, t) {
                    var r = e.cart;
                    e.goods;
                    return o().mark(function e() {
                      return o().wrap(function (e) {
                        for (;;)
                          switch ((e.prev = e.next)) {
                            case 0:
                              v.default.forEach(r, function (e, t) {});
                            case 1:
                            case 'end':
                              return e.stop();
                          }
                      }, e);
                    })();
                  });
                }
              );
            }
            var M = function (e, t, r) {
                return new Promise(function (n, a) {
                  var i = function (e) {
                      try {
                        s(r.next(e));
                      } catch (e) {
                        a(e);
                      }
                    },
                    o = function (e) {
                      try {
                        s(r.throw(e));
                      } catch (e) {
                        a(e);
                      }
                    },
                    s = function (e) {
                      return e.done
                        ? n(e.value)
                        : Promise.resolve(e.value).then(i, o);
                    };
                  s((r = r.apply(e, t)).next());
                });
              },
              A = S.Z,
              R = A.STORE_MUST_CATEGORY,
              N = A.STORE_TAKEOUT_MUST_CATEGORY,
              L = A.STORE_MUST_CATEGORY_RANGE,
              B = A.STORE_TAKEOUT_MUST_CATEGORY_RANGE,
              G = A.SUBSCRIBE_ORDER;
            function U(e) {
              var t = function (e) {
                  return 2 === e;
                },
                r = function (e) {
                  var r = e.serviceTypeName,
                    n = e.serviceType,
                    a = e.storeMustCategory,
                    i = e.storeTakeoutMustCategory,
                    o = t(n);
                  return r && (o = G === r), o ? a : i;
                };
              e.hooks.handleSettlement.tap('handleSettlement', function () {
                return M(this, arguments, function () {
                  var n =
                      arguments.length > 0 && void 0 !== arguments[0]
                        ? arguments[0]
                        : {},
                    a = arguments.length > 1 ? arguments[1] : void 0;
                  return o().mark(function s() {
                    var c, u, d, l, h, f, p, y, m, S, T, _, b, w, C, O, x, k;
                    return o().wrap(function (o) {
                      for (;;)
                        switch ((o.prev = o.next)) {
                          case 0:
                            Date.now(),
                              (c = n.cart),
                              (u = n.configs),
                              (d = n.categories),
                              (l = n.serviceType),
                              (h = n.serviceTypeName),
                              (f = n.batchNoMustOrderGoods),
                              (p = (0, g.isRoundMeal)(e)),
                              (y = v.default.get(c, 'records') || []),
                              (m = !v.default.get(c, 'sn')),
                              (S = v.default.get(u, R, '')),
                              (T = v.default.get(u, N, '')),
                              (_ = r({
                                serviceTypeName: h,
                                serviceType: l,
                                storeMustCategory: S,
                                storeTakeoutMustCategory: T,
                              })),
                              (b = v.default.map(d, function () {
                                var e =
                                    arguments.length > 0 &&
                                    void 0 !== arguments[0]
                                      ? arguments[0]
                                      : {},
                                  t = e.id;
                                return t;
                              })),
                              (w = !!_ && v.default.includes(b, _)),
                              (C = !0),
                              (f || !p || (p && m)) &&
                                ((O = v.default.filter(
                                  v.default.split(
                                    v.default.get(u, t(l) ? L : B, ''),
                                    ','
                                  ),
                                  function (e) {
                                    return !!e;
                                  }
                                )),
                                (x = y.filter(function (e) {
                                  return e.num > 0;
                                })),
                                (k = i(
                                  new Set(
                                    v.default.map(x, function (e) {
                                      return e.category_id;
                                    })
                                  )
                                )),
                                w &&
                                  v.default.size(x) &&
                                  (C =
                                    v.default.includes(k, _) ||
                                    (!!v.default.size(O) &&
                                      !v.default.size(
                                        v.default.intersection(O, k)
                                      )))),
                              a &&
                                a(null, {
                                  storeMustCategory: S,
                                  storeTakeoutMustCategory: T,
                                  mustCategoryId: _,
                                  isHaveMustGoods: w,
                                  isSelectedMustGoods: C,
                                }),
                              Date.now();
                          case 5:
                          case 'end':
                            return o.stop();
                        }
                    }, s);
                  })();
                });
              });
            }
            var H = (function () {
              function e(t) {
                var r = t.ctx;
                n(this, e), (this.ctx = r), this.setupHooks(r);
              }
              return (
                a(
                  e,
                  [
                    {
                      key: 'setupHooks',
                      value: function (e) {
                        (e.builtInPlugins = [
                          ['loadMerchantPlugin', D, [], {}],
                          ['updateBadgePlugin', w, [], {}],
                          ['handleDiscountLogicPlugin', E, [], {}],
                          ['roundMealCheckVersionPlugin', _.zk, [], {}],
                          ['handleSettlementPlugin', U, [], {}],
                          ['calcMinDeliveryPricePlugin', _.Wk, [], {}],
                        ]),
                          (e.hooks = {
                            init: new m.SyncHook(),
                            loadMerchant: new m.SyncHook(),
                            calcGoodsScrollView: new m.SyncHook(),
                            loadGoodsList: new m.SyncHook(),
                            loadActivities: new m.SyncHook(),
                            updateBadge: new m.SyncHook(),
                            handleDiscountLogic: new m.SyncHook(),
                            roundMealCheckVersion: new m.SyncHook(),
                            handleSettlement: new m.SyncHook(),
                            calcMinDeliveryPrice: new m.SyncHook(),
                          }),
                          m.PluginCore.init({ ctx: e });
                      },
                    },
                  ],
                  [
                    {
                      key: 'init',
                      value: function (t) {
                        return (
                          null === e.instance
                            ? (e.instance = new e({ ctx: t }))
                            : ((e.instance.ctx = t), e.instance.setupHooks(t)),
                          e.instance
                        );
                      },
                    },
                    {
                      key: 'getInstance',
                      value: function () {
                        return e.instance;
                      },
                    },
                    {
                      key: 'destroy',
                      value: function () {
                        e.instance &&
                          (e.instance.ctx &&
                            e.instance.ctx.hooks &&
                            (e.instance.ctx.hooks = {}),
                          m.PluginCore.destroy(),
                          (e.instance = null));
                      },
                    },
                  ]
                ),
                e
              );
            })();
            function F(e, t) {
              var r = H.getInstance();
              return r && r.ctx && r.ctx.hooks
                ? new Promise(function (n, a) {
                    r.ctx.hooks[e] && 'function' == typeof r.ctx.hooks[e].call
                      ? r.ctx.hooks[e].call(t, function (e, t) {
                          e && a(e), n(t);
                        })
                      : a(
                          new Error(
                            'Hook "'.concat(e, '" not found or is not callable')
                          )
                        );
                  })
                : Promise.reject(
                    new Error(
                      'Hooks manager not initialized or already destroyed'
                    )
                  );
            }
            H.instance = null;
            var q = Object.defineProperty,
              W = Object.getOwnPropertySymbols,
              j = Object.prototype.hasOwnProperty,
              Q = Object.prototype.propertyIsEnumerable,
              V = function (e, t, r) {
                return t in e
                  ? q(e, t, {
                      enumerable: !0,
                      configurable: !0,
                      writable: !0,
                      value: r,
                    })
                  : (e[t] = r);
              },
              J = function (e, t) {
                for (var r in t || (t = {})) j.call(t, r) && V(e, r, t[r]);
                if (W) {
                  var n,
                    a = s(W(t));
                  try {
                    for (a.s(); !(n = a.n()).done; ) {
                      r = n.value;
                      Q.call(t, r) && V(e, r, t[r]);
                    }
                  } catch (e) {
                    a.e(e);
                  } finally {
                    a.f();
                  }
                }
                return e;
              },
              z = function (e, t, r) {
                return new Promise(function (n, a) {
                  var i = function (e) {
                      try {
                        s(r.next(e));
                      } catch (e) {
                        a(e);
                      }
                    },
                    o = function (e) {
                      try {
                        s(r.throw(e));
                      } catch (e) {
                        a(e);
                      }
                    },
                    s = function (e) {
                      return e.done
                        ? n(e.value)
                        : Promise.resolve(e.value).then(i, o);
                    };
                  s((r = r.apply(e, t)).next());
                });
              },
              $ = null;
            function Z(e) {
              $ = e;
            }
            function K() {
              var e =
                  arguments.length > 0 && void 0 !== arguments[0]
                    ? arguments[0]
                    : '#000000',
                t =
                  arguments.length > 1 && void 0 !== arguments[1]
                    ? arguments[1]
                    : '#FFF';
              $.call('setNavigation', {
                backgroundColor: e,
                custom: !0,
                homeButton: !1,
                backColor: t,
              });
            }
            function Y(e) {
              return z(
                this,
                null,
                o().mark(function t() {
                  var r, n;
                  return o().wrap(
                    function (t) {
                      for (;;)
                        switch ((t.prev = t.next)) {
                          case 0:
                            return (
                              (t.prev = 0),
                              (t.next = 3),
                              $.orderSvc.fetchLatestOrder()
                            );
                          case 3:
                            return (
                              (r = t.sent),
                              (n = r.data),
                              t.abrupt('return', (e && e(n), n))
                            );
                          case 8:
                            (t.prev = 8), (t.t0 = t.catch(0));
                          case 10:
                          case 'end':
                            return t.stop();
                        }
                    },
                    t,
                    null,
                    [[0, 8]]
                  );
                })
              );
            }
            function X() {
              var e;
              (0, m.isWeixin)() && (e = 3),
                (0, m.isAlipay)() &&
                  ((e = 1),
                  $.setData({
                    isWeixin: !1,
                    apolloIsOn: (0, g.authApolloIsOn)($),
                  })),
                $.setData({ payway: e });
            }
            function ee() {
              try {
                var e = getCurrentPages().length;
                $.setData({ canBack: e > 1 });
              } catch (e) {}
            }
            function te() {
              var e =
                  arguments.length > 0 && void 0 !== arguments[0]
                    ? arguments[0]
                    : {},
                t = (0, g.isRoundMeal)($);
              $.setData(J({ submitText: t ? '去下单' : '去结算' }, e));
            }
            function re(e) {
              var t = m.EventBus.getSingleInstance();
              return t.off(T.NJ, e), t;
            }
            function ne(e) {
              return v.default.map(
                v.default.flatten(v.default.map(e, 'categories')),
                function (e) {
                  return [e.id, e.offset, e.key];
                }
              );
            }
            var ae,
              ie = Object.defineProperty,
              oe = Object.defineProperties,
              se = Object.getOwnPropertyDescriptors,
              ce = Object.getOwnPropertySymbols,
              ue = Object.prototype.hasOwnProperty,
              de = Object.prototype.propertyIsEnumerable,
              le = function (e, t, r) {
                return t in e
                  ? ie(e, t, {
                      enumerable: !0,
                      configurable: !0,
                      writable: !0,
                      value: r,
                    })
                  : (e[t] = r);
              },
              he = function (e, t) {
                for (var r in t || (t = {})) ue.call(t, r) && le(e, r, t[r]);
                if (ce) {
                  var n,
                    a = s(ce(t));
                  try {
                    for (a.s(); !(n = a.n()).done; ) {
                      r = n.value;
                      de.call(t, r) && le(e, r, t[r]);
                    }
                  } catch (e) {
                    a.e(e);
                  } finally {
                    a.f();
                  }
                }
                return e;
              },
              fe = function (e, t) {
                return oe(e, se(t));
              },
              pe = {
                start: function (e) {
                  var t = e.onStatus,
                    r = e.onDownload;
                  t && (this.onStatus = t),
                    r && (this.onDownload = r),
                    wx.getNetworkType({
                      success: function (e) {
                        t(fe(he({}, e), { status: 'success' }));
                      },
                      fail: function (e) {
                        t(fe(he({}, e), { status: 'fail' }));
                      },
                    }),
                    this.network();
                },
                network: function () {
                  var e = this;
                  (ae = Date.now()),
                    wx.downloadFile({
                      url: 'https://smart-static.wosaimg.com/99zhe/download-test.png',
                      success: function (t) {
                        var r = Date.now() - ae,
                          n = t.dataLength,
                          a = void 0 === n ? 143522 : n,
                          i = a / 1e3 / (r / 1e3);
                        e.onDownload({
                          status: 'success',
                          networkContent: 'download success',
                          cost: r,
                          speed: ''.concat(i.toFixed(2), 'kb/s'),
                          fileSize: ''.concat(a / 1e3, 'kb'),
                        }),
                          clearTimeout(void 0);
                      },
                      fail: function (t) {
                        var r = Date.now() - ae;
                        e.onDownload({
                          status: 'fail',
                          networkContent: 'download failed',
                          cost: r,
                          error: t,
                        }),
                          clearTimeout(void 0);
                      },
                    });
                },
                destroy: function () {
                  (this.onStatus = null), (this.onDownload = null);
                },
              },
              ge = d('YjhS'),
              ve = d('/BHh'),
              ye = Object.defineProperty,
              me = Object.getOwnPropertySymbols,
              Se = Object.prototype.hasOwnProperty,
              Te = Object.prototype.propertyIsEnumerable,
              _e = function (e, t, r) {
                return t in e
                  ? ye(e, t, {
                      enumerable: !0,
                      configurable: !0,
                      writable: !0,
                      value: r,
                    })
                  : (e[t] = r);
              },
              be = function (e, t) {
                for (var r in t || (t = {})) Se.call(t, r) && _e(e, r, t[r]);
                if (me) {
                  var n,
                    a = s(me(t));
                  try {
                    for (a.s(); !(n = a.n()).done; ) {
                      r = n.value;
                      Te.call(t, r) && _e(e, r, t[r]);
                    }
                  } catch (e) {
                    a.e(e);
                  } finally {
                    a.f();
                  }
                }
                return e;
              },
              we = {
                alert: function (e, r, n, a) {
                  if ('object' == t(e) && e.detail.type)
                    this.data.alert.cb && this.data.alert.cb();
                  else {
                    var i = '我知道了',
                      o = r,
                      s = n,
                      c = a;
                    'function' == typeof r &&
                      ((c = r), (o = '付款失败'), (s = i)),
                      'function' == typeof n && ((s = i), (c = n)),
                      n && 'string' == typeof n && (s = n),
                      this.setData({
                        alert: {
                          visible: !0,
                          title: o,
                          content: e,
                          ok: s,
                          cb: c,
                        },
                      });
                  }
                },
                closeAlert: function () {
                  this.setData({
                    alert: {
                      visible: !1,
                      title: '',
                      content: '',
                      ok: function () {},
                      cb: function () {},
                    },
                  });
                },
                confirm: function (e) {
                  if (
                    !e.type ||
                    ('confirmOk' !== e.type && 'ConfirmOk' !== e.type)
                  )
                    if (
                      !e.type ||
                      ('confirmCancel' !== e.type && 'ConfirmCancel' !== e.type)
                    ) {
                      var t = e,
                        r = t.title,
                        n = t.content,
                        a = t.ok,
                        i = t.cancel,
                        o = t.okCb,
                        c = t.cancelCb,
                        u = (function (e, t) {
                          var r = {};
                          for (var n in e)
                            Se.call(e, n) && t.indexOf(n) < 0 && (r[n] = e[n]);
                          if (null != e && me) {
                            var a,
                              i = s(me(e));
                            try {
                              for (i.s(); !(a = i.n()).done; ) {
                                n = a.value;
                                t.indexOf(n) < 0 &&
                                  Te.call(e, n) &&
                                  (r[n] = e[n]);
                              }
                            } catch (e) {
                              i.e(e);
                            } finally {
                              i.f();
                            }
                          }
                          return r;
                        })(t, [
                          'title',
                          'content',
                          'ok',
                          'cancel',
                          'okCb',
                          'cancelCb',
                        ]);
                      this.setData({
                        alert: be(
                          {
                            visible: !0,
                            title: r,
                            content: n,
                            ok: a,
                            cancel: i,
                            okCb: o,
                            cancelCb: c,
                          },
                          u
                        ),
                      });
                    } else this.data.alert.okCb && this.data.alert.cancelCb();
                  else this.data.alert.cancelCb && this.data.alert.okCb();
                },
                closeConfirm: function () {
                  this.setData({
                    alert: {
                      visible: !1,
                      title: '',
                      content: '',
                      ok: function () {},
                      cb: function () {},
                    },
                  });
                },
                redirectUrls: [],
                emptyRedirect: function () {
                  this.redirectUrls = [];
                },
                doRedirect: function () {
                  var e = r(this.redirectUrls, 1)[0];
                  if (e) {
                    var t = decodeURIComponent(e[0]),
                      n = e[1] || !1;
                    this.outRedirect(t, n);
                  }
                },
                outRedirect: function (e, t) {
                  this.redirect(e);
                },
                reload: function () {},
                closeWindow: function () {},
              },
              Ce = d('S5vx'),
              Oe = d('+N7j'),
              xe = d('x/0M'),
              ke = d('/S1E'),
              Ie = Object.defineProperty,
              De = Object.defineProperties,
              Pe = Object.getOwnPropertyDescriptors,
              Ee = Object.getOwnPropertySymbols,
              Me = Object.prototype.hasOwnProperty,
              Ae = Object.prototype.propertyIsEnumerable,
              Re = function (e, t, r) {
                return t in e
                  ? Ie(e, t, {
                      enumerable: !0,
                      configurable: !0,
                      writable: !0,
                      value: r,
                    })
                  : (e[t] = r);
              },
              Ne = function (e, t) {
                for (var r in t || (t = {})) Me.call(t, r) && Re(e, r, t[r]);
                if (Ee) {
                  var n,
                    a = s(Ee(t));
                  try {
                    for (a.s(); !(n = a.n()).done; ) {
                      r = n.value;
                      Ae.call(t, r) && Re(e, r, t[r]);
                    }
                  } catch (e) {
                    a.e(e);
                  } finally {
                    a.f();
                  }
                }
                return e;
              },
              Le = function (e, t) {
                return De(e, Pe(t));
              },
              Be = function (e, t, r) {
                return new Promise(function (n, a) {
                  var i = function (e) {
                      try {
                        s(r.next(e));
                      } catch (e) {
                        a(e);
                      }
                    },
                    o = function (e) {
                      try {
                        s(r.throw(e));
                      } catch (e) {
                        a(e);
                      }
                    },
                    s = function (e) {
                      return e.done
                        ? n(e.value)
                        : Promise.resolve(e.value).then(i, o);
                    };
                  s((r = r.apply(e, t)).next());
                });
              },
              Ge = S.Z,
              Ue = Ge.AUTH_EXPIRE_TIME,
              He = Ge.DISCOUNT_ICON,
              Fe = Ge.HORIZONTAL,
              qe = Ge.HOT_SALE_ICON,
              We = Ge.MCC_MUST_ORDER_ENABLE,
              je = Ge.MCC_RECOMMEND_SHOW_WAY,
              Qe = Ge.PLUGIN_HOME_PATH,
              Ve = Ge.RECENT_ICON,
              Je = Ge.RECOMMEND_ICON,
              ze = Ge.RECOMMEND_TAG_IMAGE,
              $e = Ge.VERTICAL,
              Ze = Ge.JJZ_ORDER_HOME_AD_PID,
              Ke = Ge.SQB_ORDER_HOME_AD_PID,
              Ye = Ge.AOP_WX_HOME_FLOAT_CODE,
              Xe = Ge.AOP_MY_HOME_FLOAT_CODE,
              et = Ge.SUB_PAY_WAY,
              tt = Ge.MCC_GOODS_DISPLAY_MODE,
              rt = Ge.MY_CAMPUS_APP_ID,
              nt = Ge.TAKE_OUT_ORDER,
              at = Ge.MCC_PRODUCT_IMAGE_DISPLAY_SIZE,
              it = Ge.TABLE_OPEN_ID_KEY,
              ot = Ge.TABLE_ERROR_10401_KEY,
              st = Ge.TABLE_ERROR_10402_KEY,
              ct = ve.Ri,
              ut = ct.STATUS_BAR_HEIGHT,
              dt = ct.STORE_DISTANCE_TO_TOP,
              lt = ct.CATEGORY_NAME_HEIGHT,
              ht = ct.GOODS_ITEM_HEIGHT,
              ft = ct.GOODS_ITEM_MARGIN_BOTTOM,
              pt = ct.RECOMMEND_CAT_ID,
              gt = ct.LARGE_GOODS_ITEM_HEIGHT,
              vt = ct.LARGE_GOODS_ITEM_MARGIN_BOTTOM,
              yt = m.StorageUtils.storage,
              mt = !1,
              St = m.StringUtils.camelCase,
              Tt = wx.getSystemInfoSync(),
              _t = wx.getMenuButtonBoundingClientRect(),
              bt = Tt.windowWidth - _t.left + 14,
              wt = (0, g.getStatusBarHeight)(),
              Ct = {
                recent: {
                  name: '点过',
                  type: 'text',
                  icon: Ve,
                  condition: function (e) {
                    return e === $e;
                  },
                },
                recommend: {
                  name: '推荐',
                  type: 'pic',
                  icon: Je,
                  pic: 'https://smart-static.wosaimg.com/themes/default/iconRecommend.webp',
                  condition: function (e) {
                    return e === $e;
                  },
                },
                hotSale: {
                  name: '热销',
                  type: 'pic',
                  icon: qe,
                  pic: 'https://smart-static.wosaimg.com/themes/default/iconHotSale.webp',
                  condition: function () {
                    return !0;
                  },
                },
                discount: {
                  name: '优惠',
                  type: 'text',
                  icon: He,
                  condition: function () {
                    return !0;
                  },
                },
              };
            function Ot(e, t, r) {
              var n,
                a =
                  arguments.length > 3 && void 0 !== arguments[3]
                    ? arguments[3]
                    : v.default.noop,
                i = v.default.pick(e.serviceTypes, [
                  'serviceType',
                  'currentServiceTypeIndex',
                  'selectServiceTypeShow',
                  'serviceTypeName',
                  'serviceTypeList',
                ]),
                o = v.default.find(v.default.get(i, 'serviceTypeList'), {
                  active: !0,
                }),
                s = null;
              function c(e) {
                v.default.forEach(i, function (t, r) {
                  if ('serviceTypeList' === r) {
                    var n = !1;
                    v.default.forEach(t, function (t, r) {
                      (t.active = !1),
                        t.serviceTypeName === e &&
                          ((t.active = !0),
                          v.default.merge(i, {
                            serviceType: t.serviceType,
                            currentServiceTypeIndex: r,
                            serviceTypeName: t.serviceTypeName,
                          }),
                          'scan' === t.action && (n = !0),
                          v.default.merge(i, { selectServiceTypeShow: n }));
                    });
                  }
                });
              }
              (o && (s = v.default.cloneDeep(o)),
              c(t),
              v.default.find(v.default.get(i, 'serviceTypeList'), {
                active: !0,
              })) ||
                ((n = s
                  ? s.serviceTypeName
                  : 'campus' === r
                  ? v.default.get(
                      v.default.find(v.default.get(i, 'serviceTypeList', []), {
                        serviceType: 1,
                      }),
                      'serviceTypeName'
                    )
                  : v.default.get(i, 'serviceTypeList[0].serviceTypeName')) &&
                  c(n));
              a(i);
            }
            var xt = 0,
              kt = {},
              It = !1,
              Dt = { 0: 'list', 1: 'grid', 2: 'large-list' },
              Pt = null,
              Et = { placement: '点单页', sm_uiview_name: '活动banner' },
              Mt = 1,
              At = 2,
              Rt =
                (e((h = {}), 0, {
                  imgWidth: 79,
                  imgHeight: 79,
                  layout: 'horizontal',
                  customStyle: {},
                  itemBottom: ft,
                  minItemHeight: ht,
                }),
                e(h, Mt, {
                  imgWidth: 175,
                  imgHeight: 133,
                  layout: 'vertical',
                  customStyle: {},
                  itemBottom: ft,
                  minItemHeight: ht,
                }),
                e(h, At, {
                  imgWidth: 514,
                  imgHeight: 289,
                  layout: 'vertical',
                  customStyle: {
                    '--goods-item-min-height': '289rpx',
                    '--goods-item-min-width': '514rpx',
                    '--goods-image-radius': '12rpx',
                    '--goods-sales-info-layout': 'column',
                    '--goods-sales-info-justify': 'space-between',
                    '--_goods-footer-margin-top': '20rpx !important',
                  },
                  itemBottom: vt,
                  minItemHeight: gt,
                }),
                h);
            (0, ke.Z)({
              options: { lifetimes: !0 },
              behaviors: [
                (0, Ce.$V)(
                  [
                    '1a2b3c4d5e6f',
                    '1w2x3y4z5a6b',
                    '1y2z3a4b5c6d',
                    '3m2n1o0p9q8r',
                    '7l7kmqaopfpl',
                    '7q6r5s4t3u2v',
                    '7s6t5u4v3w2x',
                    '9g8h7i6j5k4l',
                  ],
                  'home-page'
                ),
                ge.dt,
                (0, Ce.cn)(),
                (0, Ce.o$)(),
                (0, Ce.z_)(),
                (0, Ce.Me)(),
                (0, Ce.fP)(),
                (0, Ce.sM)({
                  keys: [].concat(
                    i((0, Oe.L_)()),
                    i((0, Oe.u1)()),
                    i((0, Oe.Vn)()),
                    i((0, Oe.hN)()),
                    i((0, Oe.yQ)()),
                    i((0, Oe.E3)()),
                    i((0, Oe.Y_)())
                  ),
                  componentId: 'smart-i18n-provider',
                }),
                (0, Ce.tu)(),
              ],
              isHeaderHeightChanged: !1,
              pages: [],
              mainHeight: 0,
              scrollHeight: 0,
              prevServiceType: null,
              prevServiceTypeName: null,
              roundMealPurchaseTime: [],
              properties: {
                sqbBridge: { type: Object, value: {} },
                mpBridge: { type: Object, value: {} },
                query: { type: Object, value: {} },
                config: { type: Object, value: {} },
                homeQuery: { type: Object, value: null },
                isReady: { type: Boolean, value: !1 },
              },
              data: {
                hotSaleRankingText: '销量第##名',
                systemInfo: Tt,
                needAuthPrivacyList: [
                  { agreementType: 'sqb_c_privacy', signObjId: '', once: !0 },
                  { once: !0, agreementType: 'sqb_c_service', signObjId: '' },
                ],
                goodsDisplayMode: 0,
                goodsDisplayModeText: Dt[0],
                categoryScrollLeft: 0,
                init: !0,
                componentName: 'page-home',
                syncWechatDevCode: Qe,
                headerBarPaddingTop: ut,
                headerBarHeight: wt,
                RECOMMEND_TAG_IMAGE: ze,
                SPECIAL_CATEGORIES: Ct,
                headerBarPaddingRight: bt,
                store_position_top: dt,
                header_bar_height: wt,
                status_bar_height: ut,
                headStyles: {
                  height: wt + 'PX',
                  paddingTop: ut + 'PX',
                  paddingRight: bt + 'px',
                },
                couponIconStyle: { transform: 'scale(0)' },
                stickyStyle: { top: ''.concat(wt, 'PX') },
                categoryWrapStyle: { top: ''.concat(wt - 1, 'PX') },
                backToTopStyle: { top: ''.concat(wt + 10, 'PX') },
                stickyRatio: 0,
                loading: !0,
                goodsLoading: !0,
                couponSheetShow: !1,
                currentGood: null,
                goodDetailShow: !1,
                scrollTop: 0,
                freeCoupons: [],
                combinedActivities: [],
                currentCouponIndex: 0,
                discountTag: [],
                currentDiscount: '',
                otherDiscounts: [],
                store: {},
                merchant: {},
                storeId: null,
                merchantId: null,
                activeCategoryId: null,
                intoCategoryId: null,
                bulletinExpand: !0,
                bulletinExpandShow: !1,
                selectServiceTypeShow: !1,
                serviceTypeList: [],
                serviceTypes: [],
                currentServiceTypeIndex: 0,
                _selectedServiceTypeIndex: 0,
                serviceType: null,
                serviceTypeName: null,
                serviceTypeItem: null,
                cart: null,
                discount: null,
                isCartShow: !1,
                goodsListScrollTop: 0,
                scrollEnabled: !1,
                categoriesWithGoodList: [],
                pages: [],
                categories: [],
                renders: [],
                titleHeight: lt,
                itemHeight: ht + ft,
                minItemHeight: ht,
                itemBottom: ft,
                pageHeight: 0,
                viewPort: 500,
                canPlaceOrder: !0,
                payway: 1,
                isCollected: !1,
                tableId: '',
                mealType: '',
                isReOrder: !1,
                isHighLight: !1,
                isHaveMustGoods: !1,
                isSelectedMustGoods: !0,
                mustCategoryId: null,
                isHaveMinPrice: !1,
                minDeliveryPrice: 0,
                isLowerMinDeliveryPrice: !1,
                minusPrice: 0,
                orderMessageShow: !1,
                isOrderMessageShowed: !1,
                isScrolled: !1,
                orderMessage: null,
                isWeapp: (0, m.isWeixin)(),
                actualPrice: 0,
                categoryScrollTo: 0,
                aliUserIsAuth: !0,
                aliPhoneIsAuth: !0,
                hasAuthedPhone: !1,
                apolloIsOn: !1,
                aliShouldAuthPhone: !1,
                authPhoneProps: { cycle: Ue },
                authUserProps: { cycle: Ue },
                weixinAuthData: { shouldAuthUser: !1, shouldAuthPhone: !1 },
                recommendShowWay: $e,
                recommends: [],
                adsense: {},
                isShowWxAct: !1,
                simplePages: [],
                scrollable: !1,
                canBack: !1,
                toTopView: '',
                noticeShowType: 0,
                showSelectUserCount: !1,
                mustOrderTip: !1,
                tableName: '',
                enterCountShow: !1,
                currentEnterGoods: {},
                bulletin: '',
                ranking: 6,
                homeTabs: [
                  { label: '点单', key: 'order', id: 1 },
                  { label: '商家', key: ' merchant', id: 2 },
                ],
                currentHomeTabId: 1,
                activityDialogShow: !1,
                activityDialogShowed: !1,
                isStoredPaySelected: !1,
                mkssActivityDialogParams: {},
                isGoodsListRendered: !1,
                headerIconVersion: 'v1',
                headerIconUrls: [],
                isMkssCouponTagShow: !0,
                isPreview: !1,
                btnServiceTypeTextStyle: null,
                headerMyOrderIconStyle: { width: '100rpx', height: '40rpx' },
                bannerTrackParams: {
                  placement: '点单页',
                  sm_uiview_name: '活动banner',
                },
                showAddressSheet: !1,
                areas: {},
                isSaleDialogShow: !1,
                salesTimeInfo: {},
                categoryScrollIntoView: null,
                isMerchant: !1,
                hideOnScroll: !1,
                floatingBubbleData: {},
                floatingBubbleVisible: !0,
                emenuChannel: T.JJ,
                isUseLocalCart: !1,
                alipayShopId: '',
                initializedMustCaPosition: !1,
                TAKE_OUT_ORDER: nt,
                cartDataForGoodsDetail: null,
                aopDialogShow: !0,
                aopDialogShowed: !1,
                storeShareData: {},
                imageDisplayConfig: {
                  goodsImageSizeIndex: 1,
                  goodsImageDisplaySize: '750rpx',
                },
                goodsLayoutConfigs: Rt,
              },
              lifetimes: {
                created: function () {
                  (this.__key = 'homeComponent'),
                    global.pageSet &&
                      global.pageSet instanceof Set &&
                      global.pageSet.add(this),
                    (this.bindOnShow = this.onShow.bind(this)),
                    (this.bindOnHide = this.onHide.bind(this)),
                    (this.bindAfterCartChanged =
                      this.afterCartChanged.bind(this));
                },
                attached: function () {
                  return Be(
                    this,
                    null,
                    o().mark(function e() {
                      return o().wrap(
                        function (e) {
                          for (;;)
                            switch ((e.prev = e.next)) {
                              case 0:
                                this.onAttached();
                              case 1:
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
                ready: function () {
                  this.onReady();
                },
                detached: function () {
                  return Be(
                    this,
                    null,
                    o().mark(function e() {
                      var t, r, n, a;
                      return o().wrap(
                        function (e) {
                          for (;;)
                            switch ((e.prev = e.next)) {
                              case 0:
                                (t = this),
                                  T.JJ.clearMkCustomInfo(),
                                  t.call('off', 'show', this.bindOnShow),
                                  t.call('off', 'hide', this.bindOnHide),
                                  t.cashierSvc.removeCallback(
                                    this.listenCashierOnline
                                  ),
                                  t.cashierSvc.stop(),
                                  re(this.bindAfterCartChanged),
                                  (this.bindOnShow = null),
                                  (this.bindOnHide = null),
                                  (this.bindAfterCartChanged = null),
                                  (r = t.data.sqbBridge),
                                  (n = v.default.get(
                                    r,
                                    'observers.authLogin.unsubscribe'
                                  )),
                                  v.default.isFunction(n) &&
                                    (t.switchLoginHandler &&
                                      n(t.switchLoginHandler),
                                    n(this.onReLogin),
                                    (t.switchLoginHandler = null),
                                    (t.onReLogin = null)),
                                  yt('floatingBubbleVisible', !0),
                                  F('roundMealCheckVersion', 'end'),
                                  (a = getCurrentPages() || []),
                                  1 ===
                                    v.default.filter(a, function (e) {
                                      return e.route.includes('s11gfxefx0j6');
                                    }).length &&
                                    ((t.cashierSvc = null),
                                    (t.bus = null),
                                    Z(null),
                                    (0, f.Xf)(null),
                                    pe.destroy(),
                                    ve.rR.destroy(),
                                    (t.homeStore = null),
                                    ve.IQ.destroyInstance(),
                                    t.cartStore && t.cartStore.destroy(),
                                    (t.cartStore = null),
                                    ve.rh.destroy(),
                                    H.destroy(),
                                    (t.hooksManager = null),
                                    (t.badgeStore = null),
                                    (this.onSwitchLoginFailCallback = null),
                                    (this.onSwitchLoginSuccessCallback = null),
                                    (this.originalSelectUserCountCallback =
                                      null),
                                    (this.selectUserCountCallback = null)),
                                  yt('smart-mp:terminal', null);
                              case 6:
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
              },
              methods: Le(Ne({}, we), {
                onAttached: function () {
                  return Be(
                    this,
                    null,
                    o().mark(function e() {
                      var t,
                        r,
                        n,
                        a,
                        i,
                        s,
                        c,
                        u,
                        d,
                        l,
                        h,
                        f,
                        p,
                        g,
                        y,
                        S,
                        _,
                        b,
                        w,
                        C = this;
                      return o().wrap(
                        function (e) {
                          for (;;)
                            switch ((e.prev = e.next)) {
                              case 0:
                                if (this.properties.isReady) {
                                  e.next = 3;
                                  break;
                                }
                                return e.abrupt('return');
                              case 3:
                                this.logMetrics('home'),
                                  (xt = Date.now()),
                                  (n = this.data),
                                  (a = n.sqbBridge),
                                  (i = n.homeQuery),
                                  (s = n.mpBridge),
                                  (c = a.getMiniProgramQuery()),
                                  yt('floatingBubbleVisible', !0),
                                  yt('cart_version', 0),
                                  yt(it, null),
                                  yt('smart:home_query', c),
                                  (u = this.getCacheTemplateParams()),
                                  a.logger.time(),
                                  this.initAopDefaultTrackParams(Ne({}, Et)),
                                  i && v.default.assign(this.query, i),
                                  this.updateSubmitText(),
                                  this._render({ SPECIAL_CATEGORIES: Ct }),
                                  this.init(),
                                  (this.homeStore = ve.rR.getInstance(
                                    this,
                                    this.data
                                  ));
                                try {
                                  null ==
                                    (r =
                                      null ==
                                      (t = null == s ? void 0 : s.observers)
                                        ? void 0
                                        : t.getPrivacySignStatus) ||
                                    r.notify({
                                      agreementType: 'sqb_c_privacy',
                                      callback: function (e) {
                                        try {
                                          !0 === e
                                            ? (0, T.FP)('SUCCESS')
                                            : !1 === e && (0, T.FP)('REFUSE');
                                        } catch (e) {}
                                      },
                                    });
                                } catch (e) {}
                                if (
                                  ((d = v.default.get(c, 'storeId')),
                                  (l = v.default.get(c, 'qrCode')),
                                  (h = v.default.get(c, 'serviceTypeName')),
                                  (f = v.default.get(c, 'q')),
                                  (p = v.default.get(c, 'buyAgainOrderType')),
                                  (g = v.default.get(c, 'buyAgainOrderType')),
                                  !d && !p && (!g || a.isJJZ || (l && f)))
                                ) {
                                  e.next = 20;
                                  break;
                                }
                                if (
                                  ((y =
                                    yt('emenu:'.concat(d, '_').concat(h)) ||
                                    {}),
                                  (It = (0, m.shouldUseCache)(y)),
                                  (0, m.ECHO)('命中聚合接口cache', {
                                    useCached: It,
                                  }),
                                  !It)
                                ) {
                                  e.next = 17;
                                  break;
                                }
                                (S = v.default.get(y, 'data')),
                                  a.initByPayload(S, d),
                                  (e.next = 19);
                                break;
                              case 17:
                                return (
                                  (e.next = 19),
                                  a.initByQrcodeOrStoreId(Ne(Ne({}, c), u))
                                );
                              case 19:
                                this.clearCachedData();
                              case 20:
                                a.getPayload(d).then(function (e) {
                                  return Be(
                                    C,
                                    null,
                                    o().mark(function t() {
                                      var r;
                                      return o().wrap(
                                        function (t) {
                                          for (;;)
                                            switch ((t.prev = t.next)) {
                                              case 0:
                                                if (!v.default.isEmpty(e)) {
                                                  t.next = 5;
                                                  break;
                                                }
                                                return (
                                                  (t.next = 3),
                                                  a.initByQrcodeOrStoreId(
                                                    Ne(Ne({}, c), u)
                                                  )
                                                );
                                              case 3:
                                                return (
                                                  (r = t.sent),
                                                  t.abrupt(
                                                    'return',
                                                    this.mainProcess(r)
                                                  )
                                                );
                                              case 5:
                                                return t.abrupt(
                                                  'return',
                                                  this.mainProcess(e)
                                                );
                                              case 6:
                                              case 'end':
                                                return t.stop();
                                            }
                                        },
                                        t,
                                        this
                                      );
                                    })
                                  );
                                }),
                                  ee(),
                                  X(),
                                  this.setData({
                                    mealType: v.default.get(
                                      this.getTerminal(),
                                      'mealType'
                                    ),
                                  }),
                                  this.call('on', 'show', this.bindOnShow),
                                  this.call('on', 'hide', this.bindOnHide),
                                  v.default.assign(kt, {
                                    created: { duration: Date.now() - xt },
                                  });
                                try {
                                  (_ = a.getContext()),
                                    (b = _.platform),
                                    (w =
                                      'merchant' === v.default.get(b, 'type')),
                                    this._render({ isMerchant: w });
                                } catch (e) {}
                                a.track('SmMpPageDisplay'),
                                  this.__init || this.init(),
                                  te(),
                                  this._render({ isLoad: !0 });
                              case 23:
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
                onReady: function () {
                  return Be(
                    this,
                    null,
                    o().mark(function e() {
                      var t,
                        r,
                        n,
                        a,
                        i,
                        s,
                        c,
                        u,
                        d = this;
                      return o().wrap(
                        function (e) {
                          for (;;)
                            switch ((e.prev = e.next)) {
                              case 0:
                                return (
                                  (t = this.data.sqbBridge),
                                  (0, g.initAuthUserData)(this),
                                  (0, g.checkSession)(this),
                                  (e.prev = 2),
                                  (r = this.getQuery() || {}),
                                  (n = r.q),
                                  (a = void 0 === n ? 'unknown' : n),
                                  (i = r.storeId),
                                  (s = void 0 === i ? 'unknown' : i),
                                  (e.next = 10),
                                  t.getUser('thirdpartyUserId')
                                );
                              case 10:
                                (c = e.sent),
                                  pe.start({
                                    onStatus: function (e) {
                                      var r = e.status;
                                      t.sls('NETWORK', {
                                        type: 'network',
                                        startAt: Date.now(),
                                        storeId: s,
                                        query: d.getQuery(),
                                        q: a,
                                        openId: c,
                                        data: { status: r, res: e },
                                      });
                                    },
                                    onDownload: function (e) {
                                      var r = e.status;
                                      t.sls('NETWORK', {
                                        type: 'network',
                                        startAt: Date.now(),
                                        storeId: s,
                                        query: d.getQuery(),
                                        q: a,
                                        openId: c,
                                        duration: v.default.get(e, 'cost'),
                                        data: { status: r, res: e },
                                      });
                                    },
                                  }),
                                  (e.next = 18);
                                break;
                              case 14:
                                (e.prev = 14),
                                  (e.t0 = e.catch(2)),
                                  (u = t.getUser('thirdpartyUserId')),
                                  t.sls('NETWORK', {
                                    startAt: Date.now(),
                                    query: this.getQuery(),
                                    openId: u,
                                    error: e.t0,
                                  });
                              case 18:
                                this.loadFloatAOP(),
                                  v.default.assign(kt, {
                                    mounted: { duration: Date.now() - xt },
                                  }),
                                  (this.roundMealPurchaseTime = []);
                              case 19:
                              case 'end':
                                return e.stop();
                            }
                        },
                        e,
                        this,
                        [[2, 14]]
                      );
                    })
                  );
                },
                reload: function (e) {
                  var t = this,
                    r =
                      arguments.length > 1 && void 0 !== arguments[1]
                        ? arguments[1]
                        : {},
                    n = this,
                    a = this.data.sqbBridge;
                  return a
                    .initByQrcodeOrStoreId({
                      q: encodeURIComponent(e),
                      refresh: !0,
                    })
                    .then(function (i) {
                      return Be(
                        t,
                        null,
                        o().mark(function t() {
                          var s,
                            c,
                            u,
                            d,
                            l,
                            h,
                            p,
                            y,
                            m,
                            S,
                            T = this;
                          return o().wrap(
                            function (t) {
                              for (;;)
                                switch ((t.prev = t.next)) {
                                  case 0:
                                    if (!i) {
                                      t.next = 17;
                                      break;
                                    }
                                    if (
                                      ((s = this.getQueryOpts()),
                                      n.initServices(s),
                                      Z(this),
                                      (0, f.Xf)(this),
                                      (c = v.default.get(i, 'extra.page')),
                                      (u = v.default.get(i, 'serviceTypes')),
                                      (d =
                                        v.default.get(u, 'serviceType') || 1),
                                      (l =
                                        v.default.get(
                                          u,
                                          'currentServiceTypeIndex'
                                        ) || 0),
                                      (h =
                                        v.default.get(u, 'serviceTypeList') ||
                                        []),
                                      (p = v.default.get(u, 'serviceTypeName')),
                                      (y = this.data.isShowWxActFlag),
                                      a.sls('INFO', {
                                        type: 'reload:start',
                                        data: {
                                          options: s,
                                          qrcode: e,
                                          page: c,
                                          serviceType: d,
                                          currentServiceTypeIndex: l,
                                          serviceTypeList: h,
                                          serviceTypeName: p,
                                        },
                                      }),
                                      !c ||
                                        ('page-closing' !== c && 'pay' !== c))
                                    ) {
                                      t.next = 6;
                                      break;
                                    }
                                    return t.abrupt(
                                      'return',
                                      'pay' === c
                                        ? this.redirect('page-closing', {
                                            closing: 6,
                                          })
                                        : this.redirect(c)
                                    );
                                  case 6:
                                    return (
                                      Ot(i, p, 'reload', function (e) {
                                        T._render(Ne({}, e));
                                      }),
                                      this._render(
                                        {
                                          selectServiceTypeShow: !1,
                                          currentServiceTypeIndex: l,
                                          serviceTypeList: h,
                                        },
                                        function () {
                                          !0 === y &&
                                            T._render({
                                              isShowWxActFlag: !1,
                                              isShowWxAct: !0,
                                            });
                                        }
                                      ),
                                      (m =
                                        this.prevServiceType &&
                                        this.prevServiceType !== d),
                                      (i = v.default.assign(
                                        {},
                                        i,
                                        Ne({ serviceTypeChanged: m }, r)
                                      )),
                                      a.updateServiceTypes(u),
                                      this._render(u),
                                      (t.next = 13),
                                      this.initLocalCart({ initLocal: !1 })
                                    );
                                  case 13:
                                    if (!(0, g.isRoundMeal)(this)) {
                                      t.next = 16;
                                      break;
                                    }
                                    (S = this.getCartData()),
                                      this.checkMustOrder(S);
                                  case 16:
                                    this.mainProcess(i).then(function (e) {
                                      var t = v.default.get(e, 'extra.page'),
                                        r = v.default.get(e, 'extra');
                                      if (t && 'page-home' !== t) {
                                        if (
                                          'page-submit-order' !== t &&
                                          'page-firstpay-round-batch-list' !== t
                                        )
                                          return T.redirect(t, r);
                                        T.go(t, r);
                                      }
                                      return e;
                                    });
                                  case 17:
                                  case 'end':
                                    return t.stop();
                                }
                            },
                            t,
                            this
                          );
                        })
                      );
                    })
                    .catch(function (e) {
                      t.$toast(t.t('扫码失败，请重试'));
                    })
                    .finally(function () {
                      t.$clearToast();
                    });
                },
                getCartData: function () {
                  var e;
                  return null == (e = this.cartStore.getData())
                    ? void 0
                    : e.cart;
                },
                getDiscountData: function () {
                  return this.cartStore.getData().discount;
                },
                onGoodsClick: function (e) {
                  this._render({
                    salesTimeInfo: e.detail,
                    isSaleDialogShow: !0,
                  });
                },
                dialogClick: function () {
                  this._render({ isSaleDialogShow: !1 });
                },
                onHomeTabChange: function (e) {
                  var t = (0, g.getDataset)(e).id;
                  this._render({ currentHomeTabId: t }),
                    1 === t &&
                      this.onScrollHomePage({ detail: { scrollTop: 0 } });
                },
                onServiceTypesChanged: function (e) {
                  return Be(
                    this,
                    null,
                    o().mark(function t() {
                      var r,
                        n,
                        a,
                        i,
                        s,
                        c,
                        u,
                        d,
                        l,
                        h,
                        f,
                        p = this;
                      return o().wrap(
                        function (t) {
                          for (;;)
                            switch ((t.prev = t.next)) {
                              case 0:
                                if (
                                  ((r = this.data.sqbBridge).logger.info(
                                    '@home - #onServiceTypesChanged start',
                                    e
                                  ),
                                  (n = e.serviceType),
                                  (a = e.currentServiceTypeIndex),
                                  (i = e.selectServiceTypeShow),
                                  (s = e.storeId),
                                  (c = v.default.pick(e, [
                                    'serviceType',
                                    'currentServiceTypeIndex',
                                    'selectServiceTypeShow',
                                    'serviceTypeName',
                                    'serviceTypeList',
                                  ])),
                                  r.logger.info(
                                    '@home - #onServiceTypesChanged serviceTypes:',
                                    c
                                  ),
                                  (u = !0),
                                  !(d =
                                    this.prevServiceType &&
                                    this.prevServiceType === n))
                                ) {
                                  t.next = 17;
                                  break;
                                }
                                return (
                                  (u = !1),
                                  this.updateNoticeBarStatus(),
                                  r.updateServiceTypes(c),
                                  this._render(c),
                                  (t.next = 13),
                                  this.initLocalCart({ initLocal: !1 })
                                );
                              case 13:
                                if (!(0, g.isRoundMeal)(this)) {
                                  t.next = 16;
                                  break;
                                }
                                (l = this.getCartData()),
                                  this.checkMustOrder(l);
                              case 16:
                                return t.abrupt('return');
                              case 17:
                                return (
                                  (h = {
                                    records: [],
                                    total: 0,
                                    total_price: 0,
                                    spu_count_map: {},
                                  }),
                                  this._render({ cart: h }),
                                  (f = this.getCacheTemplateParams()),
                                  (t.next = 22),
                                  r.initByQrcodeOrStoreId(
                                    Ne({ serviceType: n, storeId: s }, f)
                                  )
                                );
                              case 22:
                                r.getPayload(s).then(function (e) {
                                  var t = p.data,
                                    o = t.serviceTypeList,
                                    c = t.serviceTypes,
                                    l = o[a],
                                    h = v.default.get(l, 'serviceTypeName');
                                  v.default.forEach(o, function (e, t) {
                                    e.active = t === a;
                                  }),
                                    v.default.assign(c, {
                                      serviceType: n,
                                      currentServiceTypeIndex: a,
                                      serviceTypeList: o,
                                      selectServiceTypeShow: i,
                                      serviceTypeName: h,
                                    }),
                                    (p.prevServiceType = n),
                                    (p.prevServiceTypeName = h),
                                    p._render({
                                      serviceType: n,
                                      currentServiceTypeIndex: a,
                                      storeId: s,
                                    }),
                                    r.updateServiceTypes({
                                      currentServiceTypeIndex: a,
                                      selectServiceTypeShow: i,
                                      serviceType: n,
                                      serviceTypeList: o,
                                      serviceTypeName: h,
                                    }),
                                    p.mainProcess(
                                      Le(Ne({}, e), {
                                        serviceTypes: c,
                                        serviceTypeItem: l,
                                        notNeedReload: d,
                                        serviceTypeChanged: u,
                                      })
                                    );
                                });
                              case 23:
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
                beforeRender: function (e) {
                  return Be(
                    this,
                    null,
                    o().mark(function t() {
                      var r,
                        n,
                        a,
                        i,
                        s,
                        c,
                        u,
                        d,
                        l,
                        h,
                        f,
                        p,
                        y,
                        S,
                        T,
                        _,
                        b,
                        w = this;
                      return o().wrap(
                        function (t) {
                          for (;;)
                            switch ((t.prev = t.next)) {
                              case 0:
                                return (
                                  (r = v.default.get(e, 'store')),
                                  (n = r.retailStore),
                                  (a = function (e) {
                                    if (n) {
                                      w._render({ isRetail: n });
                                      var t = v.default.get(
                                        e,
                                        'category[0]'
                                      ).id;
                                      v.default.forEach(
                                        e.category,
                                        function (e) {
                                          v.default.isEmpty(e.sub_categories) &&
                                            (e.sub_categories = []);
                                        }
                                      ),
                                        w._render(
                                          {
                                            categories: e.category,
                                            activeCategoryId: t,
                                            retailActiveSubCategoryId: t,
                                          },
                                          function () {
                                            setTimeout(function () {
                                              w.getSubCategoryData(t);
                                            }, 0);
                                          }
                                        );
                                    }
                                    return e;
                                  }),
                                  (i = function (e) {
                                    if (n) {
                                      var t = v.default.get(
                                          e,
                                          'category[0]'
                                        ).id,
                                        r = v.default.get(e, 'goods'),
                                        a = r.goods,
                                        i = r.cursor,
                                        o = r.total,
                                        s = a[0].items,
                                        c = v.default.size(s),
                                        u = v.default.size(s) === o,
                                        d = [
                                          {
                                            page: t,
                                            categories: [
                                              {
                                                category_id: t,
                                                category_name: '全部',
                                                items: s,
                                                cursor: i,
                                                noMore: u,
                                              },
                                            ],
                                          },
                                        ];
                                      w._render(
                                        {
                                          retailGoods: (0, m.isAlipay)()
                                            ? v.default.cloneDeep(d)
                                            : d,
                                        },
                                        function () {
                                          return w.handleFillGoods(c, 0);
                                        }
                                      ),
                                        w.handleNoMoreRetailGoods(t, u);
                                    }
                                    return e;
                                  }),
                                  (s = function (e) {
                                    if (n) return e;
                                    var t = v.default.get(e, 'mcc.'.concat(at)),
                                      r = (0, g.createImageDisplayConfig)(t);
                                    return (
                                      w._render({ imageDisplayConfig: r }), e
                                    );
                                  }),
                                  (c = Date.now()),
                                  (u = this.data.sqbBridge),
                                  (d = Promise.resolve(e)),
                                  (l = function (e) {
                                    var t = v.default.get(e, 'extra.page');
                                    return t && 'page-closing' === t
                                      ? w.redirect(t)
                                      : e;
                                  }),
                                  (h = function (e) {
                                    if (!e) throw Error('payload 为空');
                                    var t = v.default.get(
                                        e,
                                        'serviceTypes',
                                        {}
                                      ),
                                      r = t.selectServiceTypeShow,
                                      n = t.currentServiceTypeIndex,
                                      a = t.serviceType,
                                      i = t.serviceTypeList,
                                      o = t.serviceTypeName,
                                      s = e.mcc,
                                      c = e.store;
                                    if ((w.requestPolicy(a), i)) {
                                      var u = v.default.get(
                                        s,
                                        'store_bulletin'
                                      );
                                      1 === a &&
                                        (u = v.default.get(
                                          s,
                                          'store_takeout_bulletin'
                                        )),
                                        v.default.assign(e, {
                                          serviceTypeList: i,
                                          serviceType: a,
                                        }),
                                        (w.prevServiceType = a),
                                        (w.prevServiceTypeName = o),
                                        w._render({
                                          store: c,
                                          bulletin: u,
                                          serviceTypeList: i,
                                          serviceType: a,
                                          serviceTypeName: o,
                                        });
                                      var d = i[n];
                                      v.default.assign(e, {
                                        serviceTypeItem: d,
                                      });
                                    }
                                    return (
                                      r &&
                                        w._render({ selectServiceTypeShow: r }),
                                      Le(Ne({}, e), {
                                        currentServiceTypeIndex: n,
                                      })
                                    );
                                  }),
                                  (f = function (e) {
                                    if (n) return e;
                                    var t = u.getConfig(
                                      'IS_ENABLE_GOODS_PRELOAD'
                                    );
                                    if ((w.homeStore.setPreloadStatus(t), !t))
                                      return e;
                                    var r = e.goods,
                                      a = e.serviceType,
                                      i = e.store.storeId,
                                      o = e.goodsDisplayMode,
                                      s =
                                        u.getConfig('PLUGIN_GOODS_PAGE_SIZE') ||
                                        30,
                                      c = u.getConfig(
                                        'GOODS_PRELOAD_PAGE_COUNT'
                                      ),
                                      d = u.getConfig(
                                        'GOODS_PRELOAD_MAX_COUNT'
                                      );
                                    return (
                                      w.homeStore.pollAllGoods(r, c, d, {
                                        page_size: s,
                                        service_type: a,
                                        store_id: i,
                                        page: 1,
                                        display_image_size: o + 1,
                                      }),
                                      e
                                    );
                                  }),
                                  (p = function (e) {
                                    var t = u.getMiniProgramQuery() || {},
                                      r = t.buyAgainOrderType,
                                      a = t.source,
                                      i = e.mcc,
                                      o = e.currentServiceTypeIndex,
                                      s = e.goodsDisplayModeText,
                                      c = e.category;
                                    if (
                                      (v.default.forEach(c, function (e) {
                                        'recent' === e.id && (e.name = '点过');
                                      }),
                                      n)
                                    )
                                      return e;
                                    'grid' === s &&
                                      (c = v.default.map(c, function (e) {
                                        return (
                                          (e.shortName = v.default.truncate(
                                            e.name,
                                            { length: 11, omission: '...' }
                                          )),
                                          e
                                        );
                                      })),
                                      r &&
                                        o >= 0 &&
                                        'share' !== a &&
                                        v.default.assign(
                                          e,
                                          Le(Ne({}, e), {
                                            isReOrder: !0,
                                            _selectedServiceTypeIndex: o,
                                          })
                                        );
                                    var d = [],
                                      l = i && i[je];
                                    w._render({ recommendShowWay: l });
                                    var h = v.default.findIndex(c, { id: pt });
                                    return (
                                      l === u.getConfig('HORIZONTAL', Fe) &&
                                        h > -1 &&
                                        ((d =
                                          v.default.get(
                                            c,
                                            '['.concat(h, '].items')
                                          ) || []),
                                        (d = v.default.map(d, function (e) {
                                          return (
                                            (0, g.calcRemainNumAndOutOfStock)(
                                              e,
                                              w.getCartData()
                                            ),
                                            (0, g.transformGoods)(
                                              e,
                                              w.data.serviceType
                                            )
                                          );
                                        })),
                                        c.splice(h, 1)),
                                      v.default.assign(e, {
                                        recommends: d,
                                        categories: c,
                                      }),
                                      e
                                    );
                                  }),
                                  (y = function (e) {
                                    return Be(
                                      w,
                                      null,
                                      o().mark(function t() {
                                        var r,
                                          a,
                                          i,
                                          s,
                                          d,
                                          l,
                                          h,
                                          f,
                                          p,
                                          g,
                                          y,
                                          m,
                                          S,
                                          T,
                                          _,
                                          b,
                                          w,
                                          C,
                                          O;
                                        return o().wrap(
                                          function (t) {
                                            for (;;)
                                              switch ((t.prev = t.next)) {
                                                case 0:
                                                  if (!n) {
                                                    t.next = 2;
                                                    break;
                                                  }
                                                  return t.abrupt('return', e);
                                                case 2:
                                                  return (
                                                    (r = e.category),
                                                    (a = e.goods),
                                                    (i =
                                                      e.goodsDisplayModeText),
                                                    (s = e.goodsDisplayMode),
                                                    (d = v.default.get(
                                                      e,
                                                      'serviceTypes',
                                                      {}
                                                    )),
                                                    (l = d.serviceType),
                                                    (h =
                                                      v.default.cloneDeep(r)),
                                                    (f = u.getPages()) ||
                                                      (v.default.assign(kt, {
                                                        buildPagesLayoutStart: {
                                                          duration:
                                                            Date.now() -
                                                            (xt || 0),
                                                        },
                                                      }),
                                                      (p =
                                                        u.getConfig(
                                                          'PLUGIN_GOODS_PAGE_SIZE'
                                                        ) || 30),
                                                      (f =
                                                        this.homeStore.buildPagesLayout(
                                                          h,
                                                          p,
                                                          { mode: i }
                                                        )),
                                                      v.default.assign(kt, {
                                                        buildPagesLayoutEnd: {
                                                          duration:
                                                            Date.now() -
                                                            (xt || 0),
                                                        },
                                                      })),
                                                    (g = ne(f)),
                                                    this.update({
                                                      simplePages: g,
                                                    }),
                                                    (y = {
                                                      detail: { scrollTop: 0 },
                                                    }),
                                                    (m = this.data.init),
                                                    this._render({
                                                      loadedGoods: a,
                                                    }),
                                                    (S = u.getConfig(
                                                      'PLUGIN_GOODS_VIEWPORT_OFFSET'
                                                    )),
                                                    (T = u.getConfig(
                                                      'PLUGIN_GOODS_FIRST_PAGE_RENDER_GOODS_COUNT_V2'
                                                    )),
                                                    (_ =
                                                      yt('emenu:debugEnable')),
                                                    (b = yt(
                                                      'emenu:firstPageRenderGoodsCount'
                                                    )),
                                                    _ && b && (T = b),
                                                    (t.next = 15),
                                                    this.homeStore.loadGoods(
                                                      y,
                                                      f,
                                                      l,
                                                      {
                                                        categories: h,
                                                        loadedGoods: a,
                                                        viewportOffset: S,
                                                        firstPageRenderGoodsCount:
                                                          T,
                                                        init: m,
                                                        display_image_size:
                                                          s + 1,
                                                      }
                                                    )
                                                  );
                                                case 15:
                                                  return (
                                                    (w = t.sent),
                                                    (C = w.pages),
                                                    (O = w.renders),
                                                    t.abrupt(
                                                      'return',
                                                      (v.default.assign(e, {
                                                        pages: C,
                                                        renders: O,
                                                        categories: h,
                                                        simplePages: g,
                                                      }),
                                                      v.default.assign(kt, {
                                                        handleGoodsListEnd: {
                                                          duration:
                                                            Date.now() -
                                                            (xt || 0),
                                                        },
                                                      }),
                                                      v.default.assign(kt, {
                                                        handleGoodsListEnd: {
                                                          duration:
                                                            Date.now() -
                                                            (xt || 0),
                                                          handleGoodsListDuration:
                                                            Date.now() - c,
                                                        },
                                                      }),
                                                      e)
                                                    )
                                                  );
                                                case 19:
                                                case 'end':
                                                  return t.stop();
                                              }
                                          },
                                          t,
                                          this
                                        );
                                      })
                                    );
                                  }),
                                  (S = function (e) {
                                    var t =
                                        v.default.get(e, 'mcc.'.concat(tt)) ||
                                        0,
                                      r = Dt[t];
                                    return (
                                      v.default.assign(e, {
                                        goodsDisplayMode: t,
                                        goodsDisplayModeText: r,
                                      }),
                                      w._render({
                                        goodsDisplayMode: t,
                                        goodsDisplayModeText: r,
                                      }),
                                      e
                                    );
                                  }),
                                  (T = function (e) {
                                    return Be(
                                      w,
                                      null,
                                      o().mark(function t() {
                                        var r, n;
                                        return o().wrap(
                                          function (t) {
                                            for (;;)
                                              switch ((t.prev = t.next)) {
                                                case 0:
                                                  return (
                                                    (r = e.serviceTypeChanged),
                                                    (n = v.default.get(
                                                      e,
                                                      'store.storeId'
                                                    )),
                                                    t.abrupt(
                                                      'return',
                                                      (this.initLocalCart({
                                                        serviceTypeChanged: r,
                                                        storeId: n,
                                                      }),
                                                      e)
                                                    )
                                                  );
                                                case 2:
                                                case 'end':
                                                  return t.stop();
                                              }
                                          },
                                          t,
                                          this
                                        );
                                      })
                                    );
                                  }),
                                  (_ = function (e) {
                                    var t = w.data.sqbBridge,
                                      r = (0, g.useLocalCart)(w);
                                    return (
                                      t.sls('INFO', {
                                        type: 'isUseLocalCart',
                                        data: { data: { isUseLocalCart: r } },
                                      }),
                                      w._render({ isUseLocalCart: r }),
                                      e
                                    );
                                  }),
                                  (b = function (e) {
                                    var t = e.terminal;
                                    return (
                                      yt('smart-mp:terminal', t || null), e
                                    );
                                  }),
                                  t.abrupt(
                                    'return',
                                    d
                                      .then(l)
                                      .then(h)
                                      .then(_)
                                      .then(T)
                                      .then(S)
                                      .then(f)
                                      .then(p)
                                      .then(a)
                                      .then(y)
                                      .then(i)
                                      .then(s)
                                      .then(function (e) {
                                        return (
                                          v.default.assign(kt, {
                                            dataReady: {
                                              duration: Date.now() - (xt || 0),
                                            },
                                          }),
                                          e
                                        );
                                      })
                                      .then(b)
                                  )
                                );
                              case 2:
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
                initLocalCart: function () {
                  return Be(this, arguments, function () {
                    var e = this,
                      t =
                        arguments.length > 0 && void 0 !== arguments[0]
                          ? arguments[0]
                          : {};
                    return o().mark(function r() {
                      var n, a, i, s, c, u, d;
                      return o().wrap(function (r) {
                        for (;;)
                          switch ((r.prev = r.next)) {
                            case 0:
                              (n = t.serviceTypeChanged),
                                (a = ve.IQ.getInstance(e, e.data)),
                                (i = ve.rh.getInstance(e, e.data)),
                                (e.cartStore = a),
                                e.localCartInited ||
                                  (a.hooks.addSuccess.tap(
                                    'cartStore:addSuccess',
                                    function (t) {
                                      var r = t.cart,
                                        n = t.discount,
                                        a = t.refreshAll,
                                        o = void 0 === a || a,
                                        s = e.data.categories;
                                      ve.NM.log(
                                        'cartStore:addSuccess 更新分类红点、下单条件、否选人数等验证',
                                        { cart: r, discount: n }
                                      ),
                                        i.updateCategoriesBadge(
                                          r,
                                          s,
                                          function (t) {
                                            e.update({ categories: t });
                                          }
                                        ),
                                        o &&
                                          (d.sls('INFO', {
                                            type: 'cartStore:addSuccess',
                                            data: {
                                              data: { cart: r, discount: n },
                                            },
                                          }),
                                          e.handleSettlement({
                                            cart: r,
                                            discount: n,
                                          }),
                                          !(0, g.isRoundMeal)(e) &&
                                            e.checkMustOrder(r)),
                                        setTimeout(function () {
                                          e.update({
                                            cartDataForGoodsDetail:
                                              v.default.cloneDeep(r),
                                          });
                                        }, 0);
                                    }
                                  ),
                                  a.hooks.syncSuccessEnd.tap(
                                    'cartStore:syncSuccessEnd',
                                    function (t) {
                                      var r = t.cart,
                                        n = t.discount,
                                        a = t.localCart;
                                      ve.NM.log(
                                        'cartStore:syncSuccessEnd 下单条件、否选人数等验证等',
                                        { cart: r, discount: n, localCart: a }
                                      ),
                                        e.handleSettlement({
                                          cart: r,
                                          discount: n,
                                        }),
                                        d.sls('INFO', {
                                          type: 'cartStore:syncSuccessEnd',
                                          data: {
                                            data: {
                                              cart: r,
                                              discount: n,
                                              localCart: a,
                                            },
                                          },
                                        }),
                                        !(0, g.isRoundMeal)(e) &&
                                          e.checkMustOrder(r);
                                    }
                                  ),
                                  a.hooks.syncFail.tap(
                                    'cartStore:syncFail',
                                    function (t) {
                                      var r = t.remoteCart,
                                        n = t.localCart,
                                        a = t.error;
                                      d.sls('INFO', {
                                        type: 'cartStore:syncFail',
                                        data: {
                                          data: {
                                            remoteCart: r,
                                            localCart: n,
                                            error: a,
                                          },
                                        },
                                      });
                                      for (
                                        var i = [
                                            {
                                              match: function () {
                                                return a && a.error_code === st;
                                              },
                                              action: function () {
                                                yt('cart_version', r.version),
                                                  yt(it, r.table_open_id),
                                                  e.$alert({
                                                    title: e.t('提示'),
                                                    showCancelButton: !1,
                                                    message: a.error_msg,
                                                    confirmButtonText:
                                                      e.t('确定'),
                                                  });
                                              },
                                            },
                                            {
                                              match: function () {
                                                return a && a.error_code === ot;
                                              },
                                              action: function () {
                                                (e.__isReOpenTable = !0),
                                                  yt('cart_version', 0),
                                                  yt(it, null),
                                                  e
                                                    .$alert({
                                                      title: e.t('提示'),
                                                      showCancelButton: !1,
                                                      message: a.error_msg,
                                                      confirmButtonText:
                                                        e.t('确定'),
                                                    })
                                                    .then(function () {
                                                      e._render({
                                                        showSelectUserCount: !0,
                                                      });
                                                    });
                                              },
                                            },
                                          ],
                                          o = 0;
                                        o < i.length;
                                        o++
                                      ) {
                                        var s = i[o];
                                        if (s.match()) {
                                          s.action();
                                          break;
                                        }
                                      }
                                    }
                                  ),
                                  a.hooks.roundMealSyncSuccessEnd.tap(
                                    'cartStore:roundMealSyncSuccessEnd',
                                    function () {
                                      !v.default.isEmpty(
                                        e.roundMealPurchaseTime
                                      ) &&
                                        1 === e.roundMealPurchaseTime.length &&
                                        d.sls('INFO', {
                                          type: 'add_to_cart:analyze',
                                          data: {
                                            duration:
                                              new Date().getTime() -
                                              Number(
                                                e.roundMealPurchaseTime[0]
                                              ),
                                          },
                                        }),
                                        (e.roundMealPurchaseTime = []);
                                    }
                                  ),
                                  (e.localCartInited = !0)),
                                (s = e.data),
                                (c = s.payway),
                                (u = s.isStoredPaySelected),
                                (d = s.sqbBridge),
                                a.hooks.init.callAsync(
                                  Le(Ne({}, t), {
                                    payway: c,
                                    recharge_and_pay: u,
                                    recharge_interest_id: e.interestId,
                                  }),
                                  function (t, r) {
                                    var a = r.cart;
                                    if (t)
                                      d.sls('INFO', {
                                        type: 'cartStore:init:error',
                                        data: { data: { err: t, cart: a } },
                                      });
                                    else if (
                                      (d.sls('INFO', {
                                        type: 'cartStore:init',
                                        data: { data: { cart: a } },
                                      }),
                                      n &&
                                        a &&
                                        a.records &&
                                        a.records.length &&
                                        e.$toast('购物车商品有变动，请确认'),
                                      e.data.isReOrder)
                                    ) {
                                      if (a && a.records.length)
                                        var i = setTimeout(function () {
                                          e._render({ isCartShow: !0 }),
                                            clearTimeout(i);
                                        }, 1e3);
                                      e._render({ isReOrder: !1 });
                                    }
                                  }
                                );
                            case 4:
                            case 'end':
                              return r.stop();
                          }
                      }, r);
                    })();
                  });
                },
                render: function (t) {
                  return Be(
                    this,
                    null,
                    o().mark(function r() {
                      var n,
                        a,
                        i,
                        s,
                        c = this;
                      return o().wrap(
                        function (r) {
                          for (;;)
                            switch ((r.prev = r.next)) {
                              case 0:
                                return (
                                  (n = Date.now()),
                                  (a = this),
                                  (i = this.data.sqbBridge),
                                  v.default.assign(kt, {
                                    renderMainStart: {
                                      duration: Date.now() - (xt || 0),
                                    },
                                  }),
                                  (s = function (t) {
                                    var r = i.getConfig(
                                        'HOTSALE_RANKING_COUNT'
                                      ),
                                      s = i.getConfig('ENABLE_MKSS_DIALOG'),
                                      u = i.getConfig('IS_ENABLE_AUTH_PHONE');
                                    v.default.assign(t, {
                                      ranking: r,
                                      ENABLE_MKSS_DIALOG: s,
                                      loading: !1,
                                      goodsLoading: !1,
                                      IS_ENABLE_AUTH_PHONE: u,
                                    });
                                    var d = v.default.pick(t, [
                                      'recommendShowWay',
                                      'loading',
                                      'goodsLoading',
                                      'store',
                                      'recommends',
                                      'pages',
                                      'categories',
                                      'isReOrder',
                                      '_selectedServiceTypeIndex',
                                      'serviceTypeList',
                                      'goodsDisplayMode',
                                      'ENABLE_MKSS_DIALOG',
                                      'IS_ENABLE_AUTH_PHONE',
                                    ]);
                                    return (
                                      c._render(d, function () {
                                        var t = c.data.init;
                                        if (
                                          (i.sls('INFO', {
                                            type: 'renderMainDataCallBack',
                                            data: { data: { init: t } },
                                          }),
                                          t)
                                        ) {
                                          c._render({ init: !1 });
                                          var r = c.data,
                                            s = r.pages,
                                            u = r.categories,
                                            d = r.loadedGoods,
                                            l = r.sqbBridge,
                                            h = c.data,
                                            f = h.serviceType,
                                            p = h.init,
                                            g = h.goodsDisplayModeText,
                                            y = h.goodsDisplayMode,
                                            S = l.getConfig(
                                              'PLUGIN_GOODS_VIEWPORT_OFFSET'
                                            ),
                                            T = l.getConfig(
                                              'PLUGIN_GOODS_FIRST_PAGE_RENDER_GOODS_COUNT_V2'
                                            );
                                          c.homeStore
                                            .loadGoods(
                                              { detail: { scrollTop: 0 } },
                                              s,
                                              f,
                                              {
                                                categories: u,
                                                loadedGoods: d,
                                                init: !1,
                                                viewportOffset: S,
                                                firstPageRenderGoodsCount: T,
                                                mode: g,
                                                display_image_size: y + 1,
                                              }
                                            )
                                            .then(function (e) {
                                              return Be(c, [e], function (e) {
                                                var t = this,
                                                  r = e.pages,
                                                  n = e.renders;
                                                return o().mark(function e() {
                                                  return o().wrap(function (e) {
                                                    for (;;)
                                                      switch (
                                                        (e.prev = e.next)
                                                      ) {
                                                        case 0:
                                                          l.sls('INFO', {
                                                            type: 'renderMainDataCallBack-1',
                                                            data: {
                                                              data: {
                                                                pages: r,
                                                                renders: n,
                                                              },
                                                            },
                                                          }),
                                                            t.afterGoodsListChanged(
                                                              r,
                                                              n
                                                            );
                                                        case 1:
                                                        case 'end':
                                                          return e.stop();
                                                      }
                                                  }, e);
                                                })();
                                              });
                                            });
                                          var _ = v.default.flatMap(
                                              v.default.flatMap(
                                                s,
                                                'categories'
                                              ),
                                              'data'
                                            ).length,
                                            b = Date.now();
                                          v.default.assign(kt, {
                                            renderedMainEnd: {
                                              duration: b - (xt || 0),
                                              renderMainDuration: b - n,
                                              init: p,
                                              goodsCount: _,
                                              useCached: It,
                                            },
                                          });
                                          var w =
                                            v.default.get(
                                              kt,
                                              'renderedMainEnd.duration'
                                            ) || 0;
                                          if (
                                            (l.sls('PERFORMANCE', {
                                              type: 'page-home-render',
                                              duration: w,
                                              data: kt,
                                            }),
                                            yt('emenu:debugEnable'))
                                          ) {
                                            var C =
                                              yt('emenu:performance') || {};
                                            yt(
                                              'emenu:performance',
                                              Le(Ne({}, C), e({}, _, kt))
                                            );
                                          }
                                          if (
                                            ((0, m.ECHO)(
                                              '性能数据汇总🔽',
                                              JSON.stringify(kt, null, '\t')
                                            ),
                                            'grid' === g)
                                          ) {
                                            var O = wx
                                              .createSelectorQuery()
                                              .in(c);
                                            O.selectAll(
                                              '.category-item'
                                            ).boundingClientRect(),
                                              O.exec(function (e) {
                                                var t =
                                                  a.homeStore.calcCategoryOffsetGrid(
                                                    u,
                                                    s,
                                                    e[0]
                                                  );
                                                a._render({
                                                  categories: t,
                                                  categoriesWithOffset: t,
                                                });
                                              });
                                          }
                                        }
                                        a.$emit('ready');
                                      }),
                                      setTimeout(function () {
                                        c.onGoodsListRendered();
                                      }, 0),
                                      t
                                    );
                                  }),
                                  r.abrupt(
                                    'return',
                                    Promise.resolve(t)
                                      .then(function (e) {
                                        return s(e), e;
                                      })
                                      .then(function (e) {
                                        var t = v.default.pick(e, [
                                          'mcc',
                                          'serviceTypes',
                                          'currentServiceTypeIndex',
                                          'serviceType',
                                        ]);
                                        return (
                                          c._render(t, function () {
                                            v.default.assign(kt, {
                                              renderedOther: {
                                                duration:
                                                  Date.now() - (xt || 0),
                                              },
                                            });
                                          }),
                                          e
                                        );
                                      })
                                  )
                                );
                              case 4:
                              case 'end':
                                return r.stop();
                            }
                        },
                        r,
                        this
                      );
                    })
                  );
                },
                afterRender: function (e) {
                  var t = this,
                    r = this.data.sqbBridge,
                    n = Promise.resolve(e);
                  return (
                    n.then(function (e) {
                      var r = v.default.get(e, 'mcc.takeoutProfitSharing', !1);
                      return (
                        v.default.assign(e, {
                          mkssActivityDialogParams: { takeoutProfitSharing: r },
                        }),
                        t._render({
                          mkssActivityDialogParams: { takeoutProfitSharing: r },
                        }),
                        e
                      );
                    }),
                    n.then(function (e) {
                      var r = e.areas,
                        n = v.default.get(t.getStore(), 'location') || {},
                        a = n.lat,
                        i = n.lon,
                        o = v.default.get(e, 'serviceTypes', {}).serviceType,
                        s = ((r = 1 === o ? r : {}) || {}).areas,
                        c = v.default.get(r, 'type');
                      return (
                        v.default.forEach(s || [], function (e) {
                          var t = e.latitude,
                            n = e.longitude;
                          if (a && i && t && n) {
                            var o = (0, T.Sp)(a, i, t, n);
                            e.distance = (function (e) {
                              if (e)
                                return e > 1e3
                                  ? ''.concat((e / 1e3).toFixed(1), 'km')
                                  : ''.concat(e, 'm');
                            })(o);
                          }
                          var s = {
                              address: {
                                nameKey: 'address',
                                title: '支持配送地址',
                                bubble: '注意商家支持的配送地址哦',
                              },
                              campus: {
                                nameKey: 'campus_page_name',
                                title: '支持配送区域',
                                bubble: '注意商家支持的配送区域哦',
                              },
                              default: {
                                nameKey: 'name',
                                title: '支持配送区域',
                                bubble: '注意商家支持的配送区域哦',
                              },
                            },
                            u = s[c] || s.default;
                          (e.name = e[u.nameKey]),
                            (r.title = u.title),
                            (r.bubble = u.bubble);
                        }),
                        v.default.assign(e, { areas: r }),
                        t._render({ areas: r }),
                        e
                      );
                    }),
                    n.then(function (e) {
                      var r = e.activity,
                        n = v.default.get(e, 'serviceTypes', {}).serviceType,
                        a = {
                          combinedActivities:
                            t.activitySvc.getNeedBuyCoupons(r),
                          freeCoupons: t.activitySvc.getFreeCoupons(r),
                          discountTag: t.activitySvc.getDiscountTag({
                            activities: r,
                            serviceType: n,
                          }),
                          currentDiscount: t.activitySvc.getCurrentDiscount(r),
                          otherDiscounts: t.activitySvc.getOtherDiscounts(r),
                        };
                      return (
                        v.default.assign(e, a),
                        t._render(Ne({ activity: r }, a)),
                        e
                      );
                    }),
                    n.then(function (e) {
                      var n = v.default.get(r, '$$appInfo', {});
                      if (!(0, m.isAlipay)() || n.appId === rt) return e;
                      var a = v.default.get(e, 'outerActivity'),
                        i = v.default.get(a, 'alipayMerchantActivity');
                      if (!v.default.isEmpty(a) && !v.default.isEmpty(i)) {
                        var s = v.default.get(i, 'activities'),
                          c = v.default.get(i, 'shopId');
                        v.default.includes(s, 'PIVOT') &&
                          c &&
                          my.loadPlugin({
                            plugin: ''.concat('2021003142617780', '@*'),
                            success: function () {
                              (function (e) {
                                return Be(
                                  t,
                                  null,
                                  o().mark(function t() {
                                    return o().wrap(function (t) {
                                      for (;;)
                                        switch ((t.prev = t.next)) {
                                          case 0:
                                            return t.abrupt(
                                              'return',
                                              new Promise(function (t) {
                                                !(function r() {
                                                  e()
                                                    ? (clearTimeout(Pt), t(!0))
                                                    : (Pt = setTimeout(r, 0));
                                                })();
                                              })
                                            );
                                          case 1:
                                          case 'end':
                                            return t.stop();
                                        }
                                    }, t);
                                  })
                                );
                              })(function () {
                                var e = t.data,
                                  r = e.selectServiceTypeShow,
                                  n = e.activityDialogShowed,
                                  a = e.activityDialogShow;
                                return !r && a && n;
                              }).then(function (e) {
                                c &&
                                  t.setData({
                                    isAlipayCouponDialogShow: e,
                                    alipayShopId: c,
                                  });
                              });
                            },
                          });
                      }
                      return e;
                    }),
                    n.then(function (e) {
                      return Be(
                        t,
                        null,
                        o().mark(function t() {
                          return o().wrap(
                            function (t) {
                              for (;;)
                                switch ((t.prev = t.next)) {
                                  case 0:
                                    return t.abrupt(
                                      'return',
                                      (this.loadAd().then(function (e) {}), e)
                                    );
                                  case 1:
                                  case 'end':
                                    return t.stop();
                                }
                            },
                            t,
                            this
                          );
                        })
                      );
                    }),
                    n.then(function (e) {
                      var r = v.default.get(e, 'terminal.jjz_business_type'),
                        n = v.default.get(e, 'terminal.tableName');
                      return (
                        v.default.assign(e, {
                          jjzBusinessType: r,
                          tableName: n,
                        }),
                        t._render({ jjzBusinessType: r, tableName: n }),
                        e
                      );
                    }),
                    n.then(function (e) {
                      return t.updateSubmitText(), e;
                    }),
                    n.then(function (e) {
                      if (!(0, m.isAlipay)()) {
                        var r = (t.getQuery() || {}).campus_activity;
                        r &&
                          ((r = JSON.parse(
                            decodeURIComponent(decodeURIComponent(r))
                          )),
                          (0, xe.v_)('/dyeingGroupBuyingCustomer', r));
                      }
                      return e;
                    }),
                    n.then(function (e) {
                      return Be(
                        t,
                        null,
                        o().mark(function t() {
                          var r, n;
                          return o().wrap(
                            function (t) {
                              for (;;)
                                switch ((t.prev = t.next)) {
                                  case 0:
                                    return (
                                      (r = v.default.get(
                                        e,
                                        'serviceTypes',
                                        {}
                                      )),
                                      (n = r.serviceType),
                                      (t.next = 3),
                                      this.updateNoticeBarStatus(n)
                                    );
                                  case 3:
                                    return t.abrupt('return', e);
                                  case 4:
                                  case 'end':
                                    return t.stop();
                                }
                            },
                            t,
                            this
                          );
                        })
                      );
                    }),
                    n.then(function (e) {
                      return Be(
                        t,
                        null,
                        o().mark(function t() {
                          var r, n, a;
                          return o().wrap(
                            function (t) {
                              for (;;)
                                switch ((t.prev = t.next)) {
                                  case 0:
                                    if (
                                      ((r = e.store.merchantSn),
                                      (n = v.default.get(
                                        e,
                                        'serviceTypes',
                                        {}
                                      )),
                                      (a = n.selectServiceTypeShow),
                                      (t.t0 = (0, m.isWeixin)()),
                                      !t.t0)
                                    ) {
                                      t.next = 6;
                                      break;
                                    }
                                    return (t.next = 5), this.isShowWxDialog(r);
                                  case 5:
                                    t.t0 = t.sent;
                                  case 6:
                                    if (((t.t1 = t.t0), !t.t1)) {
                                      t.next = 9;
                                      break;
                                    }
                                    !1 === a &&
                                      this._render({ isShowWxAct: !0 }),
                                      !0 === a &&
                                        this._render({ isShowWxActFlag: !0 });
                                  case 9:
                                    return t.abrupt('return', e);
                                  case 10:
                                  case 'end':
                                    return t.stop();
                                }
                            },
                            t,
                            this
                          );
                        })
                      );
                    }),
                    n.then(function (e) {
                      return Be(
                        t,
                        null,
                        o().mark(function t() {
                          var r, n;
                          return o().wrap(
                            function (t) {
                              for (;;)
                                switch ((t.prev = t.next)) {
                                  case 0:
                                    this.data.isUseLocalCart ||
                                      ((r = e.serviceTypeChanged),
                                      (n = this.getCartData()),
                                      this.checkMustOrder(n),
                                      r &&
                                        n &&
                                        n.records &&
                                        n.records.length &&
                                        this.$toast(
                                          this.t('购物车商品有变动，请确认')
                                        ));
                                  case 2:
                                  case 'end':
                                    return t.stop();
                                }
                            },
                            t,
                            this
                          );
                        })
                      );
                    }),
                    n.then(function (e) {
                      return Be(
                        t,
                        null,
                        o().mark(function t() {
                          var r,
                            n,
                            a,
                            i = this;
                          return o().wrap(
                            function (t) {
                              for (;;)
                                switch ((t.prev = t.next)) {
                                  case 0:
                                    return (
                                      (r = v.default.get(
                                        e,
                                        'serviceTypes',
                                        {}
                                      )),
                                      (n = r.serviceType),
                                      (a = this.data.isOrderMessageShowed),
                                      (t.next = 3),
                                      Be(
                                        i,
                                        null,
                                        o().mark(function e() {
                                          var t = this;
                                          return o().wrap(
                                            function (e) {
                                              for (;;)
                                                switch ((e.prev = e.next)) {
                                                  case 0:
                                                    if (2 !== n) {
                                                      e.next = 7;
                                                      break;
                                                    }
                                                    if (
                                                      ((e.t0 =
                                                        !a &&
                                                        'round_meal' !==
                                                          v.default.get(
                                                            this.getTerminal(),
                                                            'mealType'
                                                          )),
                                                      !e.t0)
                                                    ) {
                                                      e.next = 5;
                                                      break;
                                                    }
                                                    return (
                                                      (e.next = 5),
                                                      Y(function (e) {
                                                        e &&
                                                          setTimeout(
                                                            function () {
                                                              return t._render({
                                                                isOrderMessageShowed:
                                                                  !0,
                                                                orderMessageShow:
                                                                  !0,
                                                                orderMessage: e,
                                                              });
                                                            },
                                                            2e3
                                                          );
                                                      })
                                                    );
                                                  case 5:
                                                    e.next = 8;
                                                    break;
                                                  case 7:
                                                    this._render({
                                                      orderMessageShow: !1,
                                                      isOrderMessageShowed: !1,
                                                    });
                                                  case 8:
                                                  case 'end':
                                                    return e.stop();
                                                }
                                            },
                                            e,
                                            this
                                          );
                                        })
                                      )
                                    );
                                  case 3:
                                    return t.abrupt('return', e);
                                  case 4:
                                  case 'end':
                                    return t.stop();
                                }
                            },
                            t,
                            this
                          );
                        })
                      );
                    }),
                    n.then(function (e) {
                      var r = t.data.sqbBridge.setShareAppMessage;
                      return (
                        t.storeSvc
                          .getShareInfo({
                            store_id: v.default.get(e, 'store.storeId'),
                            template_id: v.default.get(
                              e,
                              'template.template_id'
                            ),
                          })
                          .then(function (e) {
                            r(
                              (0, T.u5)(
                                'store',
                                Le(Ne({}, e), { page: 'meal' }),
                                t
                              )
                            ),
                              e && t._render({ storeShareData: e });
                          })
                          .catch(function () {
                            r((0, T.u5)('store', { page: 'meal' }, t));
                          }),
                        e
                      );
                    }),
                    n.then(function (e) {
                      return (
                        (function () {
                          return z(
                            this,
                            null,
                            o().mark(function e() {
                              return o().wrap(function (e) {
                                for (;;)
                                  switch ((e.prev = e.next)) {
                                    case 0:
                                      return e.abrupt(
                                        'return',
                                        new Promise(function (e, t) {
                                          var r = (
                                            $.data.sqbBridge.getMiniProgramQuery() ||
                                            {}
                                          ).goodsId;
                                          r ? e({ id: r }) : t();
                                        })
                                      );
                                    case 1:
                                    case 'end':
                                      return e.stop();
                                  }
                              }, e);
                            })
                          );
                        })()
                          .then(function (e) {
                            t._onTapGoodItem(e),
                              t._render({ needShowShareGoods: !1 });
                          })
                          .catch(function () {}),
                        e
                      );
                    }),
                    n.then(function (e) {
                      return Be(
                        t,
                        null,
                        o().mark(function t() {
                          return o().wrap(
                            function (t) {
                              for (;;)
                                switch ((t.prev = t.next)) {
                                  case 0:
                                    return (t.next = 2), this.syncCartData();
                                  case 2:
                                    return t.abrupt('return', e);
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
                    }),
                    n.then(function (e) {
                      var n = e.store.storeId;
                      return (
                        !t.notNeedFetchIsCollection &&
                          r
                            .fetch('isCollection', { store_id: n })
                            .then(function (e) {
                              (t.notNeedFetchIsCollection = !0),
                                t._render({ isCollected: e.data });
                            }),
                        e
                      );
                    }),
                    n
                  );
                },
                checkMustOrder: function (e) {
                  return Be(
                    this,
                    null,
                    o().mark(function t() {
                      var r,
                        n,
                        a,
                        i,
                        s,
                        c,
                        u,
                        d,
                        l,
                        h,
                        f = this;
                      return o().wrap(
                        function (t) {
                          for (;;)
                            switch ((t.prev = t.next)) {
                              case 0:
                                if (
                                  ((r = this.data),
                                  (n = r.canPlaceOrder),
                                  (a = r.selectServiceTypeShow),
                                  (i = r.sqbBridge),
                                  (s = i.getServiceTypes('serviceType')),
                                  !a && n && 2 === s)
                                ) {
                                  t.next = 4;
                                  break;
                                }
                                return (
                                  this.handleMkssActivityDialog(s),
                                  t.abrupt('return')
                                );
                              case 4:
                                if (((c = !1), !(0, g.isRoundMeal)(this))) {
                                  t.next = 14;
                                  break;
                                }
                                return (
                                  (t.next = 8),
                                  i.refreshTerminalInfo(null, {
                                    checkTable: !!this.hasEverOpendTable,
                                  })
                                );
                              case 8:
                                (u = t.sent),
                                  (d = v.default.get(u, 'tableStatus')),
                                  (l = v.default.get(u, 'table_check_result')),
                                  (h = function () {
                                    yt('cart_version', 0),
                                      yt(it, null),
                                      (c = !0);
                                  }),
                                  l && l.errorCode === ot
                                    ? (h(),
                                      this.$alert({
                                        title: this.t('提示'),
                                        showCancelButton: !1,
                                        message: l.errorMsg,
                                        confirmButtonText: this.t('确定'),
                                      }).then(function () {
                                        f._render({ showSelectUserCount: !0 });
                                      }))
                                    : ('WAIT_CLEAN' === d || 'FREE' === d) &&
                                      (h(),
                                      this._render({
                                        showSelectUserCount: !0,
                                      })),
                                  (t.next = 24);
                                break;
                              case 14:
                                return (t.next = 16), i.getMcc(We);
                              case 16:
                                if (((t.t0 = t.sent), !t.t0)) {
                                  t.next = 19;
                                  break;
                                }
                                t.t0 = !v.default.get(e, 'people_num');
                              case 19:
                                if (!t.t0) {
                                  t.next = 23;
                                  break;
                                }
                                this._render({ showSelectUserCount: !0 }),
                                  (c = !0),
                                  (t.next = 24);
                                break;
                              case 23:
                                this._render({ showSelectUserCount: !1 });
                              case 24:
                                return t.abrupt(
                                  'return',
                                  (this.handleMkssActivityDialog(s), c)
                                );
                              case 25:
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
                requestPolicy: function (e) {
                  this.data.sqbBridge;
                  if ((0, T.ZZ)()) {
                    T.P.call(this.data.sqbBridge, [
                      { agreementType: 'sqb_c_privacy', once: !0 },
                      { once: !0, agreementType: 'sqb_c_service' },
                    ]).then(function (e) {
                      var t = v.default.get(e, 'status');
                      t && (0, T.FP)(t);
                    });
                  }
                },
                handleMkssActivityDialog: function () {
                  var e = this;
                  this.data.showSelectUserCount
                    ? (this.update({ activityDialogShow: !1 }),
                      (this.selectUserCountCallback = function (t) {
                        return Be(
                          e,
                          null,
                          o().mark(function e() {
                            var r = this;
                            return o().wrap(
                              function (e) {
                                for (;;)
                                  switch ((e.prev = e.next)) {
                                    case 0:
                                      return (
                                        (e.next = 2),
                                        (0, g.selectUserCountCallback)(
                                          t,
                                          this,
                                          function () {
                                            r._render({
                                              mustOrderTip: !0,
                                              showSelectUserCount: !1,
                                            }),
                                              (r.hasEverOpendTable = !0),
                                              r.initLocalCart();
                                          }
                                        )
                                      );
                                    case 2:
                                      this.update({ activityDialogShow: !0 });
                                    case 3:
                                    case 'end':
                                      return e.stop();
                                  }
                              },
                              e,
                              this
                            );
                          })
                        );
                      }))
                    : this.update({ activityDialogShow: !0 });
                },
                onCloseMkssActivityDialog: function () {
                  this.update({ activityDialogShowed: !0 });
                },
                updateSubmitText: function () {
                  var e =
                      arguments.length > 0 && void 0 !== arguments[0]
                        ? arguments[0]
                        : {},
                    t = e.buttonText;
                  this.update({
                    submitText:
                      t || ((0, g.isRoundMeal)(this) ? '去下单' : '去结算'),
                  });
                },
                onStoredRuleSelectedChange: function (e) {
                  var t = this.data.isWeapp,
                    r = v.default.get(e, 'detail', {}),
                    n = r.isSelected,
                    a = r.ruleId,
                    i = r.interestId,
                    o =
                      v.default.isBoolean(n) &&
                      this.data.isStoredPaySelected !== n;
                  (this.ruleId = a),
                    (this.interestId = i),
                    this._render({
                      payway: n ? 101 : t ? 3 : 1,
                      isStoredPaySelected: !!n,
                    }),
                    this.updateSubmitText(r);
                  var s = this.getCartData();
                  o && s && this.bus.emit(T.NJ, s);
                },
                selectUserCountCallback: function (e) {
                  var t = this;
                  return new Promise(function (r) {
                    (0, g.selectUserCountCallback)(e, t, function () {
                      t._render({ mustOrderTip: !0, showSelectUserCount: !1 }),
                        (t.hasEverOpendTable = !0),
                        t.initLocalCart(),
                        r();
                    });
                  });
                },
                bindCartFocusClick: function (e) {
                  (0, g.onBindFocusClick)(e, this);
                },
                bindListfocusClick: function (e) {
                  (0, g.onBindFocusClick)(e, this);
                },
                confirmCountChange: function (e) {
                  var t = this,
                    r = e.detail.count;
                  r > 0
                    ? (0, g.onEnterCallback)(this, r)
                    : 0 === r &&
                      this.$alert({
                        title: this.t('提示'),
                        showCancelButton: !0,
                        message: this.t('确定删除该商品吗?'),
                        confirmButtonText: this.t('确定'),
                        cancelButtonText: this.t('取消'),
                      }).then(function () {
                        (0, g.onEnterCallback)(t, r);
                      });
                },
                cancelCountChange: function () {
                  (0, g.onCancelCallback)(this);
                },
                mainProcess: function (e) {
                  return Be(
                    this,
                    null,
                    o().mark(function t() {
                      var r,
                        n,
                        a,
                        i,
                        s,
                        c,
                        u,
                        d,
                        l,
                        h,
                        f,
                        p = this;
                      return o().wrap(
                        function (t) {
                          for (;;)
                            switch ((t.prev = t.next)) {
                              case 0:
                                return (
                                  (r = this.data),
                                  (n = r.sqbBridge),
                                  (a = r.needAuthPrivacyList),
                                  (i = this.getQuery() || {}),
                                  (s = i.serviceTypeName),
                                  (c = i.buyAgainOrderType),
                                  (u = i.hideServiceType),
                                  (d = i.from),
                                  (l = c || s),
                                  (h = e.serviceTypeChanged),
                                  l &&
                                    ('true' === u || !0 === u) &&
                                    !h &&
                                    Ot(e, l, d, function (t) {
                                      n.updateServiceTypes(t),
                                        v.default.assign(e, {
                                          serviceTypes: t,
                                        });
                                    }),
                                  a &&
                                    ((f = v.default.get(e, 'store.merchantId')),
                                    v.default.forEach(a, function (e) {
                                      e.signObjId = f;
                                    }),
                                    this._render({ needAuthPrivacyList: a })),
                                  t.abrupt(
                                    'return',
                                    (this.updateTheme(),
                                    this.updateMkssTheme(
                                      v.default.get(e, 'template')
                                    ),
                                    this.beforeRender(e)
                                      .then(function (e) {
                                        return p.render(e);
                                      })
                                      .then(function (e) {
                                        return (
                                          setTimeout(function () {
                                            p.afterRender(e);
                                          }, 0),
                                          e
                                        );
                                      }))
                                  )
                                );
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
                onAuthPhoneCallback: function (e) {
                  var t,
                    r = this.data.sqbBridge,
                    n = e.type,
                    a =
                      (null == (t = this.data) ? void 0 : t.serviceTypeName) ||
                      S.Z.SUBSCRIBE_ORDER;
                  this.reportPrivacySceneOnce('page-submit-phone-'.concat(a)),
                    (0, g.weixinAuthPhoneTimeRecord)(this, n || 'success'),
                    (0, g.initAuthUserData)(this),
                    this.onPlaceOrder(),
                    r.sls('INFO', { type: 'authPhone:success', data: {} });
                },
                onAuthPhoneCallbackError: function (e) {
                  var t = this.data.sqbBridge,
                    r = e.type;
                  (0, g.weixinAuthPhoneTimeRecord)(this, r || 'error'),
                    (0, g.initAuthUserData)(this),
                    this.onPlaceOrder(),
                    t.sls('INFO', { type: 'authPhone:error', data: {} });
                },
                onAuthPhoneCallbackDeny: function (e) {
                  var t = this.data.sqbBridge,
                    r = e.type;
                  (0, g.weixinAuthPhoneTimeRecord)(this, r || 'deny'),
                    (0, g.initAuthUserData)(this),
                    this.onPlaceOrder(),
                    t.sls('INFO', { type: 'authPhone:deny', data: {} });
                },
                onAuthOnceUser: function () {
                  (0, g.weixinAuthUserTimeRecord)(this),
                    (0, g.initAuthUserData)(this);
                },
                onBackToTop: function () {
                  this._render({
                    goodsListScrollTop: 0,
                    toTopView: 'top-view',
                    currentCategoryIdAnchor: 'top-view',
                  });
                },
                initServices: function (e) {
                  (this.storeSvc = new y.d6(e)),
                    (this.cartSvc = new y.Ni(e)),
                    (this.cashierSvc = new y.Xz(e)),
                    (this.goodsSvc = new y.VS(e)),
                    (this.orderSvc = new y.px(e)),
                    (this.slsLogSvc = new y.d_(e)),
                    (this.activitySvc = new y.M4({})),
                    (this.adsenseSvc = new y.rZ()),
                    (this.tableSvc = new y.wm(e));
                },
                init: function () {
                  var e = this.data,
                    t = e.sqbBridge,
                    r = e.theme;
                  this.bus = (function (e) {
                    var t = m.EventBus.getSingleInstance();
                    return t.on(T.NJ, e), t;
                  })(this.bindAfterCartChanged);
                  var n = this.getQueryOpts();
                  this.initServices(n),
                    Z(this),
                    (0, f.Xf)(this),
                    K(
                      v.default.get(r, 'settings.navigationBarColor'),
                      '#000000'
                    ),
                    (this.hooksManager = H.init(this)),
                    this.checkUserIsSwitch();
                  var a = v.default.get(t, 'observers.authLogin.subscribe');
                  v.default.isFunction(a) &&
                    ((this.onSwitchLoginSuccessCallback =
                      this.onSwitchLoginSuccess.bind(this)),
                    (this.onSwitchLoginFailCallback =
                      this.onSwitchLoginFail.bind(this)),
                    (this.switchLoginHandler = (0, p.f)({
                      bridge: t,
                      context: this,
                      onSuccess: this.onSwitchLoginSuccessCallback,
                      onFail: this.onSwitchLoginFailCallback,
                      cartSvc: this.cartSvc,
                    })),
                    a(this.switchLoginHandler)),
                    (this.__init = !0);
                },
                onAdsBannerSuccess: function (e) {
                  var t = this.data.sqbBridge,
                    r = t.is_WX_JJZ || t.isJJZ ? Ze : Ke,
                    n = e.detail || [],
                    a = v.default.some(n, function (e) {
                      return e.pid === r && e.result;
                    });
                  this.update({ showAdsBanner: a }),
                    this.adsBannerResolve && this.adsBannerResolve(a),
                    a &&
                      t.track('SmMpUIViewDisplay', {
                        sm_uiview_name: '品牌购顶部banner',
                        sm_page_name: '点单页',
                      });
                },
                loadAd: function () {
                  var e = this,
                    t = this.data.sqbBridge,
                    r =
                      this.call('getMiniProgramConfig', 'ADS_BANNER_FIRST') ||
                      !1,
                    n = function () {
                      return new Promise(function (t, r) {
                        var n = setTimeout(function () {
                          (e.adsBannerResolve = null), r('广告加载超时');
                        }, 5e3);
                        e.setAdsBannerQuery(),
                          (e.adsBannerResolve = function (r) {
                            clearTimeout(n), (e.adsBannerResolve = null), t(r);
                          });
                      });
                    },
                    a = [
                      function () {
                        return new Promise(function (r) {
                          t.getConfig(
                            (0, m.isWeixin)()
                              ? 'ADSENSE_SHOW_IN_WECHAT'
                              : 'ADSENSE_SHOW_IN_ALIPAY'
                          ) || r(),
                            e.getExtraCampusData().then(function () {
                              e.setAopTrackParams(Ne({}, Et));
                            });
                          var n = e.setAOPResource({});
                          r(!(!n || !n.length));
                        });
                      },
                    ];
                  return (
                    r ? a.unshift(n) : a.push(n),
                    new Promise(function (t) {
                      a.reduce(function (r, n, a, i) {
                        return r.then(function () {
                          return n()
                            .then(function (r) {
                              if (r)
                                return (
                                  (e.isHeaderHeightChanged = !1),
                                  t(!0),
                                  Promise.reject()
                                );
                              a === i.length - 1 && t(!1);
                            })
                            .catch(function (e) {});
                        });
                      }, Promise.resolve());
                    })
                  );
                },
                setAdsBannerQuery: function () {
                  return Be(
                    this,
                    null,
                    o().mark(function e() {
                      var t, r, n, a, i;
                      return o().wrap(
                        function (e) {
                          for (;;)
                            switch ((e.prev = e.next)) {
                              case 0:
                                if (
                                  ((t = this.data),
                                  (r = t.sqbBridge),
                                  (n = t.isWeapp),
                                  (a = r.is_WX_JJZ || r.isJJZ ? Ze : Ke),
                                  !(0, g.isRoundMeal)(this))
                                ) {
                                  e.next = 12;
                                  break;
                                }
                                return (
                                  (e.next = 4), (0, g.isPayFirstRoundMeal)(this)
                                );
                              case 4:
                                if (!e.sent) {
                                  e.next = 8;
                                  break;
                                }
                                (e.t1 = 'PAY_FIRST_TABLE_ORDER'), (e.next = 9);
                                break;
                              case 8:
                                e.t1 = 'EAT_FIRST_ORDER';
                              case 9:
                                (e.t0 = e.t1), (e.next = 13);
                                break;
                              case 12:
                                e.t0 = 'subscribe_order';
                              case 13:
                                (i = e.t0),
                                  this.update({
                                    adsQuery: { pid: a, smart_order_type: i },
                                    showAdFlag: n,
                                  });
                              case 15:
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
                syncCartData: function () {
                  return Be(
                    this,
                    null,
                    o().mark(function e() {
                      return o().wrap(
                        function (e) {
                          for (;;)
                            switch ((e.prev = e.next)) {
                              case 0:
                                if (!(0, g.isRoundMeal)(this)) {
                                  e.next = 5;
                                  break;
                                }
                                return (
                                  (e.next = 3),
                                  F('roundMealCheckVersion', 'start')
                                );
                              case 3:
                                e.next = 7;
                                break;
                              case 5:
                                return (
                                  (e.next = 7),
                                  F('roundMealCheckVersion', 'end')
                                );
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
                onShow: function () {
                  var e = this,
                    t = (Date.now(), this),
                    r = t.data,
                    n = r.sqbBridge,
                    a = r.isLoad;
                  if (!t._isReload) {
                    this.checkBusinessException(function (t, r) {
                      t || (r && e.setData(Ne({}, r)));
                    }),
                      (0, g.isRoundMeal)(this) && this.checkMustOrder(null),
                      t.checkUserIsSwitch(),
                      t.syncCartData();
                    var i = yt('floatingBubbleVisible');
                    if (
                      (t.update({ floatingBubbleVisible: i }),
                      t.__init || t.init(),
                      (0, m.isAlipay)() && (0, g.initAuthUserData)(t),
                      a)
                    ) {
                      var o = v.default.get(t.getStore(), 'storeId');
                      if (yt((0, g.handleHashKey)('goodsChange', o)))
                        yt((0, g.handleHashKey)('goodsChange', o), null);
                      else {
                        var s = ve.IQ.getInstance(t, t.data);
                        s && s.reset(), t.initLocalCart({ initLocal: !0 });
                      }
                      var c = n.getServiceTypes(),
                        u = c.serviceTypeName,
                        d = c.serviceTypeList,
                        l = c.selectServiceTypeShow,
                        h = t.data,
                        f = h.serviceTypeName;
                      if (
                        (h.selectServiceTypeShow !== l &&
                          t._render({ selectServiceTypeShow: l }),
                        u !== f)
                      ) {
                        var p = v.default.findIndex(d, { active: !0 });
                        v.default.forEach(d, function (e, t) {
                          (e.active = !1), (e.active = t === p);
                        }),
                          t._render(
                            {
                              _selectedServiceTypeIndex: p,
                              serviceTypeName: u,
                              serviceTypeList: d,
                            },
                            function () {
                              t.onSubmitServiceType();
                            }
                          );
                      }
                    }
                  }
                },
                onHide: function () {
                  var e = this;
                  F('roundMealCheckVersion', 'end');
                  var t = e.data.isOrderMessageShowed;
                  e.cashierSvc && e.cashierSvc.stop(),
                    e.update({
                      orderMessageShow: !1,
                      isOrderMessageShowed: t || !1,
                    });
                },
                onClick: function () {},
                checkUserIsSwitch: function () {
                  var e = this,
                    t = this.data.sqbBridge,
                    r = t.getLoginInfo();
                  (0, p.f)({
                    bridge: t,
                    context: this,
                    onSuccess: function () {
                      return e.onSwitchLoginSuccess();
                    },
                    onFail: this.onSwitchLoginFail,
                    cartSvc: this.cartSvc,
                  })({ detail: { loginInfo: r } });
                },
                toggleCollect: function () {
                  return Be(
                    this,
                    null,
                    o().mark(function e() {
                      var t;
                      return o().wrap(
                        function (e) {
                          for (;;)
                            switch ((e.prev = e.next)) {
                              case 0:
                                if (
                                  ((t = this.data.isCollected),
                                  this.update({ isCollected: !t }),
                                  !t)
                                ) {
                                  e.next = 7;
                                  break;
                                }
                                return (
                                  (e.next = 5),
                                  this.storeSvc.cancelCollectionStore()
                                );
                              case 5:
                                e.next = 9;
                                break;
                              case 7:
                                return (
                                  (e.next = 9),
                                  this.storeSvc.addCollectionStore()
                                );
                              case 9:
                                this.$toast(
                                  t ? this.t('已取消收藏') : this.t('收藏成功')
                                );
                              case 10:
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
                onTapCategory: function (e) {
                  var t = this,
                    r = this.data,
                    n = r.isRetail,
                    a = r.activeCategoryId,
                    i = r.errOccurred,
                    o = r.goodsDisplayModeText,
                    s =
                      'string' == typeof e
                        ? e
                        : v.default.get(e, 'currentTarget.dataset.categoryId');
                  if (n) {
                    if (a === s && !i) return;
                    var c = 'menu-cid-'.concat(s),
                      u = 'sub-category-'.concat(s);
                    this.setData(
                      {
                        currentCategoryIdAnchor: '',
                        retailLoadingType: 0,
                        activeCategoryId: s,
                        retailActiveSubCategoryId: s,
                        categoryScrollIntoView: c,
                        retailSubCategoryScrollIntoView: u,
                        retailGoods: [],
                        retailSubCategoryToggle: !1,
                        retailNoMoreGoods: !1,
                      },
                      function () {
                        t.getSubCategoryData(s),
                          t.loadPageRetailGoods(s, '', 1, 'primary');
                      }
                    );
                  } else {
                    var d = 'menu-cid-'.concat(s);
                    this.setData({ activeCategoryId: s }),
                      setTimeout(function () {
                        t.setData({
                          currentCategoryIdAnchor: 'category-'.concat(
                            s,
                            '-anchor'
                          ),
                        }),
                          'grid' !== o &&
                            t.setData({ categoryScrollIntoView: d });
                      }, 50);
                  }
                },
                selectCombo: function (e) {
                  var t = e.detail,
                    r = void 0 === t ? {} : t;
                  if (r.package) return this.linkToCombo(r.id);
                },
                onAddToCart: function (e) {
                  this.recordRoundMealPurchaseTime(),
                    g.onAddToCart.call(this, e);
                },
                onRemoveFromCart: function (e) {
                  var t = e.detail,
                    r = void 0 === t ? {} : t;
                  this.recordRoundMealPurchaseTime(),
                    g.onAddSpuToCart.call(this, r, -1);
                },
                recordRoundMealPurchaseTime: function () {
                  (0, g.isRoundMeal)(this) &&
                    this.roundMealPurchaseTime &&
                    this.roundMealPurchaseTime.push(new Date().getTime());
                },
                onClearCart: function () {
                  return Be(
                    this,
                    null,
                    o().mark(function e() {
                      var t,
                        r,
                        n,
                        a,
                        i,
                        s = this;
                      return o().wrap(
                        function (e) {
                          for (;;)
                            switch ((e.prev = e.next)) {
                              case 0:
                                if (
                                  ((t = this.data.sqbBridge),
                                  (r = {
                                    service_type:
                                      t.getServiceTypes('serviceType'),
                                    compatible: !0,
                                  }),
                                  !(0, g.isRoundMeal)(this))
                                ) {
                                  e.next = 8;
                                  break;
                                }
                                return (e.next = 4), t.getMiniProgramUser();
                              case 4:
                                (n = e.sent),
                                  (a = n.avatarUrl),
                                  (i = n.nickName),
                                  v.default.assign(r, {
                                    user_icon: a,
                                    user_name: i,
                                  });
                              case 8:
                                this.cartSvc
                                  .clearCartData(r)
                                  .then(function (e) {
                                    s._render({ isCartShow: !1 }),
                                      s.cartStore.clear(e);
                                  });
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
                },
                authPhoneReject: function () {
                  this.data.sqbBridge.storage('authPhone', {
                    updateAt: Date.now(),
                  }),
                    this.onPlaceOrder();
                },
                authPhoneClick: v.default.throttle(
                  function () {
                    return Be(
                      this,
                      null,
                      o().mark(function e() {
                        return o().wrap(
                          function (e) {
                            for (;;)
                              switch ((e.prev = e.next)) {
                                case 0:
                                  return (
                                    (e.prev = 0),
                                    (e.next = 3),
                                    (0, g.aliAuthGetPhone)(this)
                                  );
                                case 3:
                                  return (e.next = 5), this.onPlaceOrder();
                                case 5:
                                  e.next = 9;
                                  break;
                                case 7:
                                  (e.prev = 7), (e.t0 = e.catch(0));
                                case 9:
                                case 'end':
                                  return e.stop();
                              }
                          },
                          e,
                          this,
                          [[0, 7]]
                        );
                      })
                    );
                  },
                  800,
                  { trailing: !1 }
                ),
                onPlaceOrder: v.default.throttle(
                  function () {
                    return Be(
                      this,
                      null,
                      o().mark(function e() {
                        var t,
                          r,
                          n,
                          a,
                          i,
                          s,
                          c,
                          u,
                          d,
                          l,
                          h,
                          f,
                          p,
                          y,
                          S,
                          T,
                          _,
                          b = this;
                        return o().wrap(
                          function (e) {
                            for (;;)
                              switch ((e.prev = e.next)) {
                                case 0:
                                  if (
                                    ((t = null),
                                    (e.prev = 1),
                                    (t = (0, m.isAlipay)()
                                      ? this.$selectComponent('#submit-bar')
                                      : this.selectComponent('#submit-bar')),
                                    t.data.hasCartDataShow)
                                  ) {
                                    e.next = 6;
                                    break;
                                  }
                                  return e.abrupt('return');
                                case 6:
                                  e.next = 10;
                                  break;
                                case 8:
                                  (e.prev = 8), (e.t0 = e.catch(1));
                                case 10:
                                  if (
                                    ((r = this.data),
                                    (n = r.sqbBridge),
                                    (a = r.isStoredPaySelected),
                                    (i = r.isRetail),
                                    (s = this.getCartData()),
                                    (c = this.data),
                                    (u = c.isSelectedMustGoods),
                                    (d = c.mustCategoryId),
                                    (l = c.isLowerMinDeliveryPrice),
                                    (h = c.activity),
                                    (f = this.getQuery()),
                                    (p = f.campusOrderStatistics),
                                    (y = f.campus_activity),
                                    (S = v.default.head(
                                      v.default.get(h, 'groupBuyingActivities')
                                    )),
                                    u)
                                  ) {
                                    e.next = 15;
                                    break;
                                  }
                                  this._render({
                                    isHighLight: !0,
                                    isCartShow: !1,
                                  }),
                                    this.onTapCategory(d),
                                    this._render(
                                      {
                                        showMustTip: !1,
                                        categoryScrollIntoView: 'menu-cid-' + d,
                                      },
                                      function () {
                                        setTimeout(function () {
                                          b._render({ showMustTip: !0 });
                                        }, 500);
                                      }
                                    ),
                                    (e.next = 46);
                                  break;
                                case 15:
                                  return (
                                    (e.next = 17), (0, g.canSubmitOrder)(this)
                                  );
                                case 17:
                                  if (e.sent) {
                                    e.next = 19;
                                    break;
                                  }
                                  return e.abrupt('return');
                                case 19:
                                  if (l) {
                                    e.next = 46;
                                    break;
                                  }
                                  if (!(0, g.isRoundMeal)(this)) {
                                    e.next = 39;
                                    break;
                                  }
                                  return (
                                    (e.next = 23), this.checkMustOrder(null)
                                  );
                                case 23:
                                  if (!e.sent) {
                                    e.next = 25;
                                    break;
                                  }
                                  return e.abrupt('return');
                                case 25:
                                  return (
                                    (e.next = 27),
                                    (0, g.isPayFirstRoundMeal)(this)
                                  );
                                case 27:
                                  if (((e.t1 = e.sent), e.t1)) {
                                    e.next = 32;
                                    break;
                                  }
                                  return (
                                    (e.next = 31), this.isPayFirstRoundMeal()
                                  );
                                case 31:
                                  e.t1 = e.sent;
                                case 32:
                                  if (!e.t1) {
                                    e.next = 36;
                                    break;
                                  }
                                  this.go('page-submit-firstpay-round'),
                                    (e.next = 37);
                                  break;
                                case 36:
                                  this.go('page-cart');
                                case 37:
                                  e.next = 46;
                                  break;
                                case 39:
                                  return (e.next = 41), this.checkMustOrder(s);
                                case 41:
                                  if (!e.sent) {
                                    e.next = 43;
                                    break;
                                  }
                                  return e.abrupt('return');
                                case 43:
                                  a &&
                                    this.call('track', 'MKShoppingCartClick', {
                                      click_name: '充值并支付',
                                    }),
                                    (T = this.data.isUseLocalCart),
                                    (_ = function () {
                                      b.go('page-submit', {
                                        isStoredPaySelected: a,
                                        ruleId: b.ruleId,
                                        goodsCouponCount: b.goodsCouponCount,
                                        campusOrderStatistics: p,
                                        campusActivity: y,
                                        groupBuyingActivity: JSON.stringify(S),
                                        memberPoints: b.memberPoints,
                                        isRetail: i,
                                      });
                                    }),
                                    T
                                      ? (function e() {
                                          b.$clearToast(),
                                            b.cartStore.hooks.submitBefore.callAsync(
                                              {},
                                              function (t) {
                                                var r =
                                                  arguments.length > 1 &&
                                                  void 0 !== arguments[1]
                                                    ? arguments[1]
                                                    : {};
                                                t
                                                  ? (n.sls('INFO', {
                                                      type: 'cartStore:submitBefore:error',
                                                      data: {
                                                        data: Ne(
                                                          { error: t },
                                                          r
                                                        ),
                                                      },
                                                    }),
                                                    ve.NM.log(
                                                      'cartStore:submitBefore 结算错误 [ERROR]',
                                                      { error: t }
                                                    ),
                                                    b
                                                      .$alert({
                                                        title: '错误信息',
                                                        message:
                                                          '加购商品异常，请重试',
                                                        showCancelButton: !1,
                                                      })
                                                      .then(function () {
                                                        b.$loading('重试中...'),
                                                          e();
                                                      }))
                                                  : _();
                                              }
                                            );
                                        })()
                                      : _();
                                case 46:
                                case 'end':
                                  return e.stop();
                              }
                          },
                          e,
                          this,
                          [[1, 8]]
                        );
                      })
                    );
                  },
                  800,
                  { trailing: !1 }
                ),
                linkToCombo: function (e) {
                  var t = this.data,
                    r = t.store,
                    n = t.serviceType,
                    a = t.serviceTypeName,
                    i = t.canPlaceOrder;
                  return this.call('navigateTo', {
                    plugin: { name: 'scanPlugin', component: 'page-combo' },
                    query: {
                      storeId: r.id || r.storeId,
                      item_id: e,
                      service_type: n,
                      serviceTypeName: a,
                      _: +new Date(),
                      disabled: !i,
                    },
                  });
                },
                onTapGoodChoose: function (e) {
                  return Be(
                    this,
                    null,
                    o().mark(function t() {
                      return o().wrap(
                        function (t) {
                          for (;;)
                            switch ((t.prev = t.next)) {
                              case 0:
                                this._onTapGoodItem(e.detail);
                              case 1:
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
                _onTapGoodItem: function (e) {
                  var t = this,
                    r = this.data,
                    n = r.serviceType,
                    a = r.sqbBridge,
                    i = r.imageDisplayConfig,
                    o = e || {},
                    s = o.id,
                    c = o.item_tag,
                    u = o.hot_sale,
                    d = o.hot_sale_seq,
                    l = o.out_of_stock,
                    h = o.sale_count,
                    f = (i || {}).goodsImageSizeIndex;
                  this.$loading(this.t('加载中')),
                    this.goodsSvc
                      .goodsDetail({
                        item_id: s,
                        service_type: n,
                        display_image_size: f,
                      })
                      .then(function (e) {
                        var r = e.data;
                        if (
                          (a.setShareAppMessage((0, T.u5)('goods', r, t)),
                          t.$clearToast(),
                          (function (e) {
                            return 'PACKAGE' === e;
                          })(v.default.get(r, 'item.spu_type')))
                        )
                          return t.linkToCombo(s);
                        t._render({
                          goodDetailShow: !0,
                          currentGood: v.default.merge(r, {
                            item: { item_tag: c },
                            hot_sale: u,
                            hot_sale_seq: d,
                            out_of_stock: l,
                            sale_count: h,
                          }),
                        });
                      })
                      .catch(function (e) {
                        t.$clearToast();
                      });
                },
                onTapGoodItem: function (e) {
                  return Be(
                    this,
                    null,
                    o().mark(function t() {
                      return o().wrap(
                        function (t) {
                          for (;;)
                            switch ((t.prev = t.next)) {
                              case 0:
                                this._onTapGoodItem(e.detail);
                              case 1:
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
                onScrollCategories: v.default.debounce(function (e) {
                  var t = e.activeCategoryId,
                    r = this.data,
                    n = r.isRetail,
                    a = r.goodsDisplayModeText;
                  if ((n && this.handleRetailCategoryChange(t), 'grid' === a)) {
                    var i = this.data.categoriesWithOffset,
                      o = v.default.find(i, { id: t });
                    o &&
                      this.setData({
                        activeCategoryId: o.id,
                        categoryScrollLeft: o.offset[0],
                      });
                  }
                }, 20),
                onScrollHomePage: v.default.debounce(function (e) {
                  return Be(
                    this,
                    null,
                    o().mark(function t() {
                      var r, n, a, i;
                      return o().wrap(
                        function (t) {
                          for (;;)
                            switch ((t.prev = t.next)) {
                              case 0:
                                this.data.isRetail ||
                                  ((r = e.detail.scrollTop),
                                  (n = wt + ut),
                                  (a = Math.min(n, r) / n),
                                  (i = !1),
                                  a > 0.6 && (i = !0),
                                  i !== mt && this._render({ isScrolled: i }),
                                  (mt = i),
                                  this.update({
                                    stickyRatio: a,
                                    scrollTop: r,
                                    toTopView: '',
                                    currentCategoryIdAnchor: '',
                                  }),
                                  this.loadGoodsListV2(e));
                              case 2:
                              case 'end':
                                return t.stop();
                            }
                        },
                        t,
                        this
                      );
                    })
                  );
                }, 80),
                loadGoodsListV2: function (e) {
                  var t = this,
                    r = this.data,
                    n = r.pages,
                    a = r.categories,
                    i = r.loadedGoods,
                    s = r.sqbBridge,
                    c = this.data,
                    u = c.serviceType,
                    d = c.init,
                    l = c.goodsDisplayModeText,
                    h = c.goodsDisplayMode,
                    f = s.getConfig('PLUGIN_GOODS_VIEWPORT_OFFSET'),
                    p = s.getConfig(
                      'PLUGIN_GOODS_FIRST_PAGE_RENDER_GOODS_COUNT_V2'
                    );
                  return this.homeStore
                    .loadGoodsV2(e, n, u, {
                      categories: a,
                      loadedGoods: i,
                      init: d,
                      viewportOffset: f,
                      firstPageRenderGoodsCount: p,
                      mode: l,
                      display_image_size: h + 1,
                    })
                    .then(function (e) {
                      return Be(t, [e], function (e) {
                        var t = this,
                          r = e.pages,
                          n = e.renders;
                        return o().mark(function e() {
                          return o().wrap(function (e) {
                            for (;;)
                              switch ((e.prev = e.next)) {
                                case 0:
                                  t.afterGoodsListChanged(r, n);
                                case 1:
                                case 'end':
                                  return e.stop();
                              }
                          }, e);
                        })();
                      });
                    });
                },
                onCloseGoodDetailSheet: function () {
                  var e = this.data,
                    t = e.storeShareData;
                  (0, e.sqbBridge.setShareAppMessage)(
                    (0, T.u5)('store', Le(Ne({}, t), { page: 'meal' }), this)
                  ),
                    this._render({ goodDetailShow: !1, currentGood: null });
                },
                onBulletinExpand: function () {
                  var e = this.data.bulletinExpand;
                  this._render({ bulletinExpand: !e });
                },
                onClickFreeCouponTag: function () {
                  var e = this.data.sqbBridge,
                    t = e.getStore().storeId;
                  e.navigateTo({
                    path: (0, T.XW)('page-coupon-activities', e.isJJZ),
                    target: 'page',
                    query: { storeId: t, form: 'emenu' },
                  });
                },
                onCloseWxActSheet: function () {
                  this._render({ isShowWxAct: !1 });
                },
                onTapChangeServiceType: function () {
                  v.default.size(this.data.serviceTypeList) > 1 &&
                    this._render({ selectServiceTypeShow: !0 });
                },
                onSubmitServiceType: function () {
                  return Be(
                    this,
                    null,
                    o().mark(function e() {
                      var t,
                        r,
                        n,
                        a,
                        i,
                        s,
                        c,
                        u = this;
                      return o().wrap(
                        function (e) {
                          for (;;)
                            switch ((e.prev = e.next)) {
                              case 0:
                                (t = this.data),
                                  (r = t._selectedServiceTypeIndex),
                                  (n = t.serviceTypeList),
                                  (a = t.isShowWxActFlag),
                                  (i = t.store),
                                  (s = v.default.get(
                                    n,
                                    '['.concat(r, '].serviceTypeName')
                                  )),
                                  (c = v.default.get(
                                    n,
                                    '['.concat(r, '].serviceType')
                                  )),
                                  this._render(
                                    {
                                      selectServiceTypeShow: !1,
                                      currentServiceTypeIndex: r,
                                      serviceTypeList: n,
                                    },
                                    function () {
                                      !0 === a &&
                                        u._render({
                                          isShowWxActFlag: !1,
                                          isShowWxAct: !0,
                                        });
                                    }
                                  ),
                                  this.onServiceTypesChanged({
                                    serviceType: c,
                                    currentServiceTypeIndex: r,
                                    selectServiceTypeShow: !1,
                                    storeId: i.storeId,
                                    serviceTypeList: n,
                                    serviceTypeName: s,
                                  });
                              case 2:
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
                onServiceSwitch: function (e) {
                  var t = this.data.serviceTypeList,
                    r = v.default.get(e, 'currentTarget.dataset.type'),
                    n = {
                      serviceTypeList: (t = t.map(function (e) {
                        var t = e.serviceTypeName === r;
                        return Le(Ne({}, e), { active: t });
                      })),
                    };
                  r !== this.data.serviceTypeName &&
                    v.default.assign(n, { activityDialogShow: !1 }),
                    this._render(n);
                },
                onServiceSwitchEnter: function () {
                  return Be(
                    this,
                    null,
                    o().mark(function e() {
                      var t,
                        r,
                        n,
                        a,
                        i,
                        s,
                        c = this;
                      return o().wrap(
                        function (e) {
                          for (;;)
                            switch ((e.prev = e.next)) {
                              case 0:
                                if (
                                  ((t = this.data),
                                  (r = t.serviceTypeList),
                                  (n = t.sqbBridge),
                                  (a = t.serviceTypeName),
                                  -1 !==
                                    (i = v.default.findIndex(r, function (e) {
                                      return e.active;
                                    })))
                                ) {
                                  e.next = 3;
                                  break;
                                }
                                return e.abrupt('return');
                              case 3:
                                if (
                                  ((s = v.default.nth(r, i)),
                                  'scan' !== s.action)
                                ) {
                                  e.next = 8;
                                  break;
                                }
                                n.sls('INFO', {
                                  type: 'scanCode:start',
                                  data: {
                                    serviceTypeList: r,
                                    _selectedServiceTypeIndex: i,
                                  },
                                }),
                                  this.setData({ selectServiceTypeShow: !1 }),
                                  (this._isReload = !0),
                                  this.reportPrivacySceneOnce(
                                    'page-home-camera'
                                  ),
                                  n
                                    .scanCodeV2()
                                    .then(function (e) {
                                      return Be(
                                        c,
                                        null,
                                        o().mark(function t() {
                                          var r = this;
                                          return o().wrap(
                                            function (t) {
                                              for (;;)
                                                switch ((t.prev = t.next)) {
                                                  case 0:
                                                    if (
                                                      (n.sls('INFO', {
                                                        type: 'scanCode:success',
                                                        data: { qrcode: e },
                                                      }),
                                                      this.$loading(
                                                        this.t('加载中...')
                                                      ),
                                                      e)
                                                    ) {
                                                      t.next = 3;
                                                      break;
                                                    }
                                                    return (
                                                      this.setData({
                                                        selectServiceTypeShow:
                                                          !0,
                                                      }),
                                                      t.abrupt('return')
                                                    );
                                                  case 3:
                                                    if (!(0, m.isAlipay)()) {
                                                      t.next = 7;
                                                      break;
                                                    }
                                                    setTimeout(function () {
                                                      return Be(
                                                        r,
                                                        null,
                                                        o().mark(function t() {
                                                          return o().wrap(
                                                            function (t) {
                                                              for (;;)
                                                                switch (
                                                                  (t.prev =
                                                                    t.next)
                                                                ) {
                                                                  case 0:
                                                                    return (
                                                                      (t.next = 2),
                                                                      this.reload(
                                                                        e
                                                                      )
                                                                    );
                                                                  case 2:
                                                                  case 'end':
                                                                    return t.stop();
                                                                }
                                                            },
                                                            t,
                                                            this
                                                          );
                                                        })
                                                      );
                                                    }, 50),
                                                      (t.next = 9);
                                                    break;
                                                  case 7:
                                                    return (
                                                      (t.next = 9),
                                                      this.reload(e)
                                                    );
                                                  case 9:
                                                  case 'end':
                                                    return t.stop();
                                                }
                                            },
                                            t,
                                            this
                                          );
                                        })
                                      );
                                    })
                                    .catch(function (e) {
                                      n.sls('INFO', {
                                        type: 'scanCode:error',
                                        data: { err: e },
                                      }),
                                        c.$clearToast();
                                      var t = c.data.serviceTypes;
                                      v.default.assign(t, {
                                        selectServiceTypeShow: !0,
                                      }),
                                        n.updateServiceTypes(t),
                                        c.setData({
                                          selectServiceTypeShow: !0,
                                          serviceTypes: t,
                                        });
                                    })
                                    .finally(function () {
                                      n.sls('INFO', {
                                        type: 'scanCode:finally',
                                        data: { isReOrder: !1 },
                                      }),
                                        c.setData({ isReOrder: !1 }),
                                        setTimeout(function () {
                                          c._isReload = !1;
                                        }, 10);
                                    }),
                                  (e.next = 11);
                                break;
                              case 8:
                                return (
                                  this._render({
                                    _selectedServiceTypeIndex: i,
                                    serviceTypeName: v.default.get(
                                      r,
                                      ''.concat(i, '.serviceTypeName'),
                                      a
                                    ),
                                  }),
                                  (e.next = 11),
                                  this.onSubmitServiceType()
                                );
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
                onClickRedPacket: function () {
                  this.onClickFreeCouponTag();
                },
                goBack: function () {
                  this.call('navigateBack', { delta: 1 });
                },
                goHome: function () {
                  var e = this.data.sqbBridge,
                    t = (e.getStore() || {}).storeId;
                  wx.reLaunch({
                    url:
                      (0, T.XW)('page-marchant-home', e.isJJZ) +
                      '?storeId='.concat(t),
                    query: { storeId: t },
                  });
                },
                goSearch: function () {
                  var e = this.data,
                    t = e.isRetail,
                    r = e.isHaveMustGoods,
                    n = e.mustCategoryId,
                    a = e.isStoredPaySelected,
                    i = e.activity,
                    o = this.getQuery().campus_activity,
                    s = v.default.head(
                      v.default.get(i, 'groupBuyingActivities')
                    );
                  this.call('navigateTo', {
                    plugin: { name: 'scanPlugin', component: 'page-search' },
                    query: {
                      isStoredPaySelected: a,
                      mustCategoryId: r ? n : '',
                      isRetail: t,
                      campusActivity: o,
                      groupBuyingActivity: JSON.stringify(s),
                    },
                  });
                },
                goMyOrder: function () {
                  this.call('navigateTo', {
                    plugin: { name: 'scanPlugin', component: 'page-my-order' },
                  });
                },
                afterCartChanged: function () {
                  return Be(
                    this,
                    null,
                    o().mark(function e() {
                      return o().wrap(
                        function (e) {
                          for (;;)
                            switch ((e.prev = e.next)) {
                              case 0:
                                (0, g.isRoundMeal)(this)
                                  ? this.cartStore.refreshRoundMealData()
                                  : this.initLocalCart();
                              case 1:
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
                afterGoodsListChanged: function (e, t) {
                  return Be(
                    this,
                    null,
                    o().mark(function r() {
                      var n,
                        a = this;
                      return o().wrap(
                        function (r) {
                          for (;;)
                            switch ((r.prev = r.next)) {
                              case 0:
                                (n = this.data.categories),
                                  this.update(
                                    { pages: e, categories: n },
                                    function () {
                                      return Be(
                                        a,
                                        null,
                                        o().mark(function r() {
                                          var n = this;
                                          return o().wrap(
                                            function (r) {
                                              for (;;)
                                                switch ((r.prev = r.next)) {
                                                  case 0:
                                                    0,
                                                      t &&
                                                        this.homeStore
                                                          .updatePages(
                                                            e,
                                                            t,
                                                            0,
                                                            this
                                                          )
                                                          .then(function (e) {
                                                            var t = ne(e);
                                                            n.update({
                                                              simplePages: t,
                                                              pages: e,
                                                            });
                                                          })
                                                          .catch(function (
                                                            e
                                                          ) {});
                                                  case 2:
                                                  case 'end':
                                                    return r.stop();
                                                }
                                            },
                                            r,
                                            this
                                          );
                                        })
                                      );
                                    }
                                  );
                              case 2:
                              case 'end':
                                return r.stop();
                            }
                        },
                        r,
                        this
                      );
                    })
                  );
                },
                handleSettlement: function () {
                  return Be(this, arguments, function () {
                    var e = this,
                      t =
                        arguments.length > 0 && void 0 !== arguments[0]
                          ? arguments[0]
                          : {};
                    return o().mark(function r() {
                      var n,
                        a,
                        i,
                        s,
                        c,
                        u,
                        d,
                        l,
                        h,
                        f,
                        p,
                        g,
                        y,
                        m,
                        S,
                        T,
                        _,
                        b,
                        w;
                      return o().wrap(function (r) {
                        for (;;)
                          switch ((r.prev = r.next)) {
                            case 0:
                              if (
                                ((n = e.getTerminal() || {}),
                                (a = n.mealType),
                                (i = e.data),
                                (s = i.categories),
                                (c = i.cart),
                                (u = i.sqbBridge),
                                (d = t.discount),
                                (l = t.cart),
                                (h = void 0 === l ? c : l),
                                (f = t.categories),
                                (p = void 0 === f ? s : f),
                                (g = t.serviceTypeName),
                                (y =
                                  void 0 === g
                                    ? u.getServiceTypes('serviceTypeName')
                                    : g),
                                void 0 !== (m = t.configs))
                              ) {
                                r.next = 20;
                                break;
                              }
                              return (r.next = 17), u.getMcc();
                            case 17:
                              (r.t0 = r.sent), (r.next = 21);
                              break;
                            case 20:
                              r.t0 = m;
                            case 21:
                              (S = r.t0),
                                (T = t.serviceType),
                                (_ =
                                  void 0 === T
                                    ? u.getServiceTypes('serviceType')
                                    : T),
                                (b = u.getMiniProgramQuery()),
                                (w =
                                  'batchNoMustOrderGoods' ===
                                  v.default.get(b, 'fromPaySubmitOrder')),
                                F('handleSettlement', {
                                  cart: h,
                                  configs: S,
                                  categories: p,
                                  serviceType: _,
                                  serviceTypeName: y,
                                  mealType: a,
                                  batchNoMustOrderGoods: w,
                                }).then(function (t) {
                                  var r = t.isHaveMustGoods,
                                    n = t.isSelectedMustGoods,
                                    a = t.mustCategoryId;
                                  e.update({
                                    isHaveMustGoods: r,
                                    isSelectedMustGoods: n,
                                    mustCategoryId: a,
                                  }),
                                    w && !n && e.updateMustOrderGoodsStatus(a),
                                    F('calcMinDeliveryPrice', {
                                      cart: h,
                                      discount: d,
                                      configs: S,
                                      serviceTypeName: y,
                                    }).then(function (t) {
                                      var r = t.isHaveMinPrice,
                                        n = t.minDeliveryPrice,
                                        a = t.isLowerMinDeliveryPrice,
                                        i = t.minusPrice,
                                        o = t.actualPrice;
                                      e.update({
                                        minusPrice: i,
                                        isHaveMinPrice: r,
                                        minDeliveryPrice: n,
                                        isLowerMinDeliveryPrice: a,
                                        actualPrice: o,
                                      });
                                    });
                                });
                            case 27:
                            case 'end':
                              return r.stop();
                          }
                      }, r);
                    })();
                  });
                },
                updateMustOrderGoodsStatus: function (e) {
                  var t = this;
                  this.data.initializedMustCaPosition ||
                    setTimeout(function () {
                      t.onTapCategory(e),
                        t._render({
                          categoryScrollIntoView: 'menu-cid-' + e,
                          initializedMustCaPosition: !0,
                        });
                    }, 500),
                    setTimeout(function () {
                      t._render({
                        isCartShow: !1,
                        isHighLight: !0,
                        showMustTip: !0,
                      });
                    }, 500);
                },
                updateNoticeBarStatus: function (e) {
                  return Be(
                    this,
                    null,
                    o().mark(function t() {
                      var r,
                        n = this;
                      return o().wrap(
                        function (t) {
                          for (;;)
                            switch ((t.prev = t.next)) {
                              case 0:
                                this.checkBusinessException(function (e, t) {
                                  e || (t && n.setData(Ne({}, t)));
                                }),
                                  (r = this.data.noticeShowType),
                                  1 === e &&
                                    r &&
                                    this._render({ noticeShowType: 3 });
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
                toggleOrderMessage: function (e) {
                  var t = e.detail || !1;
                  this._render({ orderMessageShow: t });
                },
                isShowWxDialog: function (e) {
                  return Be(
                    this,
                    null,
                    o().mark(function t() {
                      return o().wrap(
                        function (t) {
                          for (;;)
                            switch ((t.prev = t.next)) {
                              case 0:
                                return t.abrupt(
                                  'return',
                                  this.activitySvc
                                    .fetchIsWxAct(e)
                                    .catch(function () {
                                      return !1;
                                    })
                                );
                              case 1:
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
                onGoodsListRendered: function () {
                  this._render({ isGoodsListRendered: !0 });
                },
                updateHeaderIconsVersion: v.default.debounce(function (e) {
                  var t = this.data.config;
                  v.default.assign(
                    t.btnServiceTypeTextStyle,
                    t.btnServiceTypeTextStyleNew
                  ),
                    (0, m.isAlipay)() &&
                      v.default.assign(
                        t.btnServiceTypeTextStyle,
                        t.btnServiceTypeTextStyleMy,
                        t.btnServiceTypeTextStyleMyNew
                      ),
                    this._render({
                      btnServiceTypeTextStyle: t.btnServiceTypeTextStyle,
                    }),
                    'v1' === e &&
                      this._render({ headerIconUrls: t.iconsHeaderV1 }),
                    'v2' === e &&
                      this._render({ headerIconUrls: t.iconsHeaderV2 }),
                    t &&
                      v.default.map(Ct, function (e, r) {
                        return v.default.map(e, function (n, a) {
                          return (
                            'icon' === a &&
                              (e[a] = v.default.get(
                                t,
                                St('icon_'.concat(r, '_url'))
                              )),
                            'pic' === a &&
                              ((e[a] = v.default.get(
                                t,
                                St('tag_'.concat(r, '_url'))
                              )),
                              (e.style = v.default.get(
                                t,
                                St(''.concat(r, '_tag_style'))
                              ))),
                            e
                          );
                        });
                      }),
                    this._render({
                      headerIconVersion: e,
                      SPECIAL_CATEGORIES: Ct,
                    }),
                    'mcDonald' ===
                      v.default.get(this.data.config, 'themeName') &&
                      ('v1' === e &&
                        (this._render({
                          headerIconUrls: this.data.config.iconsHeaderV1,
                          goBackColor: '#FFFFFF',
                          headerIconStyle: { width: '24px', height: '24px' },
                          headerMyOrderIconStyle: {
                            width: '120rpx',
                            height: '53rpx',
                          },
                        }),
                        K(t.bgNavigationColor || '#000000', t.backButtonColor)),
                      'v2' === e &&
                        (this._render({
                          headerIconUrls: this.data.config.iconsHeaderV2,
                          goBackColor: '#000000',
                          headerIconStyle: { width: '19px', height: '19px' },
                          headerMyOrderIconStyle: {
                            width: '120rpx',
                            height: '53rpx',
                          },
                        }),
                        K('#FFFFFF', '#000000')));
                }, 0),
                onMkssCouponTagHidden: function () {
                  this._render({ isMkssCouponTagShow: !1 });
                },
                onOptAddressList: function () {
                  var e = this.data.showAddressSheet;
                  this._render({ showAddressSheet: !e });
                },
                onPageContainerAfterLeave: function () {
                  this._render({ goodDetailShow: !1 });
                },
                onSwitchLoginSuccess: function () {
                  return Be(this, arguments, function () {
                    var e = this,
                      t =
                        arguments.length > 0 && void 0 !== arguments[0]
                          ? arguments[0]
                          : {};
                    return o().mark(function r() {
                      var n, a, i;
                      return o().wrap(function (r) {
                        for (;;)
                          switch ((r.prev = r.next)) {
                            case 0:
                              return (
                                (n = e.data.sqbBridge),
                                (a = yt('smart:home_query')),
                                (i = v.default.get(a, 'storeId')),
                                (0, m.ECHO)(
                                  '#GATHER - initByQrcodeOrStoreId from home - #onSwitchLoginSuccess'
                                ),
                                (r.next = 4),
                                n.initByQrcodeOrStoreId(
                                  Le(Ne(Ne({}, a), t), { force: !0 })
                                )
                              );
                            case 4:
                              n.getPayload(i).then(function (t) {
                                return Be(
                                  e,
                                  null,
                                  o().mark(function e() {
                                    var r;
                                    return o().wrap(
                                      function (e) {
                                        for (;;)
                                          switch ((e.prev = e.next)) {
                                            case 0:
                                              if (!v.default.isEmpty(t)) {
                                                e.next = 6;
                                                break;
                                              }
                                              return (
                                                (0, m.ECHO)(
                                                  '#GATHER - initByQrcodeOrStoreId from home - #onSwitchLoginSuccess - 2'
                                                ),
                                                (e.next = 4),
                                                n.initByQrcodeOrStoreId(a)
                                              );
                                            case 4:
                                              return (
                                                (r = e.sent),
                                                e.abrupt(
                                                  'return',
                                                  this.mainProcess(r)
                                                )
                                              );
                                            case 6:
                                              return e.abrupt(
                                                'return',
                                                this.mainProcess(t)
                                              );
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
                              });
                            case 5:
                            case 'end':
                              return r.stop();
                          }
                      }, r);
                    })();
                  });
                },
                onSwitchLoginFail: function (e) {
                  e.err;
                },
                onReLogin: function () {
                  return Be(this, arguments, function () {
                    var e = this,
                      t =
                        arguments.length > 0 && void 0 !== arguments[0]
                          ? arguments[0]
                          : {};
                    return o().mark(function r() {
                      var n, a, i, s;
                      return o().wrap(function (r) {
                        for (;;)
                          switch ((r.prev = r.next)) {
                            case 0:
                              (n = t.detail),
                                (a = e),
                                n.loginInfo &&
                                  ((i = yt('currentUser')),
                                  (s = e.data.sqbBridge),
                                  yt('LOGIN', null),
                                  yt('currentUser', null),
                                  yt('token', null),
                                  s
                                    .getUser(!1, !1, !0)
                                    .then(function () {
                                      return Be(
                                        e,
                                        null,
                                        o().mark(function e() {
                                          var t,
                                            r,
                                            n,
                                            c,
                                            u = this;
                                          return o().wrap(
                                            function (e) {
                                              for (;;)
                                                switch ((e.prev = e.next)) {
                                                  case 0:
                                                    return (
                                                      (t = yt('currentUser')),
                                                      (0, m.ECHO)('用户信息', {
                                                        prevUser: i,
                                                        currentUser: t,
                                                      }),
                                                      (r = {
                                                        store_id: v.default.get(
                                                          a,
                                                          'store.storeId'
                                                        ),
                                                        service_type:
                                                          v.default.get(
                                                            a,
                                                            'data.serviceType'
                                                          ),
                                                        former_user_id:
                                                          v.default.get(
                                                            i,
                                                            'userId'
                                                          ),
                                                      }),
                                                      (e.next = 5),
                                                      this.cartSvc
                                                        .migrateUserCart(r)
                                                        .catch(function (e) {
                                                          (0, m.ECHO)(
                                                            '购物车迁移错误',
                                                            { err: e }
                                                          ),
                                                            s.sls('INFO', {
                                                              type: 'merchant_sync_cart_err',
                                                              data: {
                                                                data: {
                                                                  prevUser: i,
                                                                  currentUser:
                                                                    t,
                                                                  err: e,
                                                                },
                                                              },
                                                            });
                                                        })
                                                        .then(function (e) {
                                                          (0, m.ECHO)(
                                                            '购物车迁移结果',
                                                            { resp: e }
                                                          ),
                                                            s.sls('INFO', {
                                                              type: 'merchant_sync_cart_success',
                                                              data: {
                                                                data: {
                                                                  prevUser: i,
                                                                  currentUser:
                                                                    t,
                                                                  resp: e,
                                                                },
                                                              },
                                                            });
                                                        })
                                                    );
                                                  case 5:
                                                    return (
                                                      (n =
                                                        yt('smart:home_query')),
                                                      (c = v.default.get(
                                                        n,
                                                        'storeId'
                                                      )),
                                                      (e.next = 8),
                                                      s.initByQrcodeOrStoreId(
                                                        Le(Ne({}, n), {
                                                          force: !0,
                                                        })
                                                      )
                                                    );
                                                  case 8:
                                                    s.getPayload(c).then(
                                                      function (e) {
                                                        return Be(
                                                          u,
                                                          null,
                                                          o().mark(
                                                            function t() {
                                                              var r;
                                                              return o().wrap(
                                                                function (t) {
                                                                  for (;;)
                                                                    switch (
                                                                      (t.prev =
                                                                        t.next)
                                                                    ) {
                                                                      case 0:
                                                                        if (
                                                                          !v.default.isEmpty(
                                                                            e
                                                                          )
                                                                        ) {
                                                                          t.next = 5;
                                                                          break;
                                                                        }
                                                                        return (
                                                                          (t.next = 3),
                                                                          s.initByQrcodeOrStoreId(
                                                                            n
                                                                          )
                                                                        );
                                                                      case 3:
                                                                        return (
                                                                          (r =
                                                                            t.sent),
                                                                          t.abrupt(
                                                                            'return',
                                                                            this.mainProcess(
                                                                              r
                                                                            )
                                                                          )
                                                                        );
                                                                      case 5:
                                                                        return t.abrupt(
                                                                          'return',
                                                                          this.mainProcess(
                                                                            e
                                                                          )
                                                                        );
                                                                      case 6:
                                                                      case 'end':
                                                                        return t.stop();
                                                                    }
                                                                },
                                                                t,
                                                                this
                                                              );
                                                            }
                                                          )
                                                        );
                                                      }
                                                    );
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
                                    })
                                    .catch(function (e) {}));
                            case 2:
                            case 'end':
                              return r.stop();
                          }
                      }, r);
                    })();
                  });
                },
                loadFloatAOP: function () {
                  var e = this,
                    t = setTimeout(function () {
                      e.data.aopDialogShowed
                        ? e._render({ activityDialogShowed: !0 })
                        : e._render({ aopDialogShow: !1 }),
                        clearTimeout(t);
                    }, 2e3),
                    r = this.data.sqbBridge;
                  this.adsenseSvc
                    .fetchAopContent({
                      field_code: (0, m.isWeixin)() ? Ye : Xe,
                      field_style: 'wechat_orderpage_popup',
                    })
                    .then(function (t) {
                      var n = t.records;
                      if (n && n.length) {
                        var a = n[0],
                          i = Ne(
                            Ne({ pic: '/emenu/campus_group_float.gif' }, a),
                            a.extra || {}
                          );
                        e._render({ floatingBubbleData: i }),
                          r.track('SmMpPageDisplay', {
                            sm_uiview_name: '点单页浮窗',
                          });
                      }
                    });
                },
                onFloatingBubbleClose: function (e) {
                  yt('floatingBubbleVisible', v.default.get(e, 'detail'));
                },
                onCustomerToMember: function () {
                  this.onSwitchLoginSuccess({
                    serviceType: this.data.serviceType,
                  });
                },
                onCouponGoodsCount: function (e) {
                  this.goodsCouponCount = v.default.get(e.detail, 'count');
                },
                onVisibleChange: function (e) {
                  var t = v.default.get(e.detail, 'visible', !1),
                    r = this.getCartData();
                  t && T.JJ.emit('onCartChange', r),
                    this._render({ goodsCouponDialogVisible: t });
                },
                onGoodsCouponDialogChecked: function (e) {
                  return Be(
                    this,
                    null,
                    o().mark(function t() {
                      var r,
                        n,
                        a,
                        i,
                        s,
                        c,
                        u,
                        d,
                        l,
                        h,
                        p,
                        y,
                        m = this;
                      return o().wrap(
                        function (t) {
                          for (;;)
                            switch ((t.prev = t.next)) {
                              case 0:
                                return (
                                  (r = v.default.get(e.detail, 'list')),
                                  (n = this.data),
                                  (a = n.serviceType),
                                  (i = n.serviceTypeName),
                                  (s = n.payway),
                                  (c = n.cart),
                                  (u = n.sqbBridge),
                                  (t.next = 9),
                                  u.getMiniProgramUser()
                                );
                              case 9:
                                (d = t.sent),
                                  (l = d.avatarUrl),
                                  (h = d.nickName),
                                  (p = v.default.map(r, function (e) {
                                    return { spu_id: e.spuId, sku_id: e.skuId };
                                  })),
                                  this.onVisibleChange({
                                    detail: { visible: !1 },
                                  }),
                                  v.default.isEmpty(p)
                                    ? this.bus.emit(T.NJ, c)
                                    : ((y = T.JJ.getMkCustomInfo()),
                                      this.cartSvc
                                        .addAndRedeemBySpuIds({
                                          payway: s,
                                          sub_payway: et,
                                          service_type: a,
                                          discount_strategy: i,
                                          table_id: v.default.get(
                                            this.getTerminal(),
                                            'tableId'
                                          ),
                                          meal_type: (0, g.isRoundMeal)(this)
                                            ? 'ROUND_MEAL'
                                            : 'SINGLE',
                                          user_icon: l,
                                          user_name: h,
                                          specific_items: p,
                                          mk_custom_info: y,
                                        })
                                        .then(function (e) {
                                          var t = v.default.get(e, 'cart'),
                                            r = v.default.get(
                                              e,
                                              'redeem_result'
                                            );
                                          (0, f.Hx)(r),
                                            m.bus.emit(T.NJ, t, r),
                                            m.$toast(
                                              m.t('购物车商品有变动，请确认')
                                            );
                                        })
                                        .catch(function () {
                                          m.$toast(m.t('商品暂不售卖')),
                                            T.JJ.setMkCustomInfo({
                                              specific_goods_card_list:
                                                v.default.reject(
                                                  v.default.get(
                                                    y,
                                                    'specific_goods_card_list',
                                                    []
                                                  ),
                                                  function (e) {
                                                    return v.default.includes(
                                                      v.default.map(
                                                        r,
                                                        function (e) {
                                                          return e.couponId;
                                                        }
                                                      ),
                                                      e
                                                    );
                                                  }
                                                ),
                                            }),
                                            m.bus.emit(T.NJ, c);
                                        }));
                              case 14:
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
                onGoodsCouponDialogVisibleChange: function (e) {
                  this._render({
                    goodsCouponDialogVisible: v.default.get(
                      e.detail,
                      'visible'
                    ),
                  });
                },
                onClickHeaderIcon: function (e) {
                  var t = e.currentTarget.dataset.type;
                  'collect' === t && this.toggleCollect(),
                    'search' === t && this.goSearch(),
                    'order' === t && this.goMyOrder(),
                    'coupon' === t && this.onClickRedPacket();
                },
                onMemberPoints: function (e) {
                  this.memberPoints = v.default.get(e.detail, 'memberPoints');
                },
                onAddressSheetClose: function () {
                  this._render({ showAddressSheet: !1 });
                },
                clearCachedData: function () {
                  var e = this.data,
                    t = e.serviceTypeName,
                    r = (e.sqbBridge.getStore() || {}).storeId;
                  r && yt('emenu:'.concat(r, '_').concat(t), null);
                },
                handleClearCartDialog: function () {
                  var e = this;
                  this.$alert({
                    message: this.t('确定清空全部商品?'),
                    title: this.t('提示'),
                    confirmButtonText: this.t('确定'),
                    cancelButtonText: this.t('取消'),
                    showCancelButton: !0,
                  })
                    .then(function () {
                      e.onClearCart();
                    })
                    .catch(function () {
                      return {};
                    });
                },
                onSaleDialogClose: function () {
                  this._render({ isSaleDialogShow: !1 });
                },
                onAopRequestShow: function (e) {
                  v.default.get(e, 'detail.result')
                    ? this._render({ aopDialogShowed: !0 })
                    : this._render({ aopDialogShow: !1 });
                },
                onAopClose: function () {
                  this._render({ aopDialogShow: !1, activityDialogShowed: !0 });
                },
              }),
            });
          },
          PEMj: function (e, t, r, n) {
            e.exports = require('tslib');
          },
        },
        function (e) {
          e.O(0, [482, 9426], function () {
            return (t = '9jtn'), e((e.s = t));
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
      'E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/index.js',
  }
);
require('E1QDEFPQUJWB/miniprogram_npm/@wosai/smart-mp-biz-home/pages/home/index.js');
