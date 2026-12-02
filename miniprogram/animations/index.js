/* 动画注册表：小程序用 require 汇总；浏览器由各 ch*.js 直接挂到 LA_ANIMS */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else { root.LA_ANIMS = root.LA_ANIMS || {}; }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  var all = {};
  ['./ch1.js', './ch2.js', './ch3.js', './ch4.js', './ch5.js', './ch6.js', './hero.js'].forEach(function (f) {
    var mod = require(f);
    for (var k in mod) if (Object.prototype.hasOwnProperty.call(mod, k)) all[k] = mod[k];
  });
  return all;
});
