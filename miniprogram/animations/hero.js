/* 首页装饰动画：缓慢旋转的“线性空间” */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./engine.js'));
  else { root.LA_ANIMS = root.LA_ANIMS || {}; factory(root.LAEngine, root.LA_ANIMS); }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (E, registry) {
  'use strict';
  var C = E.C, TAU = E.TAU;
  var def = {
    title: '线性空间',
    subtitle: '旋转的基向量与网格',
    duration: 14,
    loop: true,
    world: [-3.2, 3.2, -2.8, 3.0],
    stages: [{ t: 0, label: '' }],
    draw: function (env, t) {
      var yaw = t * TAU;
      var R = 2.0;
      // 地面网格
      for (var i = -3; i <= 3; i++) {
        var a = E.iso([i, -3, 0], yaw), b = E.iso([i, 3, 0], yaw);
        var c = E.iso([-3, i, 0], yaw), d = E.iso([3, i, 0], yaw);
        E.line(env, a, b, { color: E.rgba(C.cyan, 0.10), width: 1 });
        E.line(env, c, d, { color: E.rgba(C.cyan, 0.10), width: 1 });
      }
      E.box3(env, [0, 0, 0], [[1.4, 0, 0], [0, 1.4, 0], [0, 0, 1.4]], {
        yaw: yaw, color: C.cyan, edge: C.cyan, edgeAlpha: 0.35, width: 1.1,
        arrowA: C.amber, arrowB: C.teal, arrowD: C.pink,
        labelA: 'e₁', labelB: 'e₂', labelD: 'e₃'
      });
      // 漂浮的点
      for (var k = 0; k < 7; k++) {
        var ang = t * TAU + k * 1.7;
        var rad = 2.4 + 0.25 * Math.sin(t * TAU * 2 + k);
        var p = E.iso([rad * Math.cos(ang), rad * Math.sin(ang), 0.4 + 0.45 * Math.sin(t * TAU + k * 2)], yaw);
        E.dot(env, p, { color: k % 2 ? C.amber : C.pink, r: 2.2, glow: true });
      }
      E.label(env, '线性代数 · 看得见', [0, -2.45], { color: C.dim, size: 12, alpha: 0.75 });
    }
  };
  if (registry) registry.hero = def;
  return { hero: def };
});
