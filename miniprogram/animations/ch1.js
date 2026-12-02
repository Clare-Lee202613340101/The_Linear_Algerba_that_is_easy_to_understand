/* 第一章 行列式 · 动画 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./engine.js'));
  else { root.LA_ANIMS = root.LA_ANIMS || {}; factory(root.LAEngine, root.LA_ANIMS); }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (E, registry) {
  'use strict';
  var C = E.C, TAU = E.TAU;
  var api = {};
  function reg(key, def) { api[key] = def; if (registry) registry[key] = def; return def; }

  function tag(env, text, x, y, color) {
    E.badge(env, text, [x, y], { color: color || C.text, bg: 'rgba(11,17,32,0.84)', stroke: 'rgba(148,163,184,0.25)', size: 11.5 });
  }

  /* 1. 二阶行列式 = 面积 */
  reg('det2', {
    title: '二阶行列式：面积的身份证',
    subtitle: '矩阵把单位正方形拉成平行四边形，行列式就是它的面积（带方向）。',
    duration: 9,
    world: [-1.2, 4.4, -1.6, 4.2],
    stages: [
      { t: 0, label: '先看单位正方形：面积是 1' },
      { t: 0.32, label: '矩阵的两列，就是基向量被送去的两个新位置' },
      { t: 0.68, label: '平行四边形面积 = |ad − bc| = 3' }
    ],
    draw: function (env, t) {
      var A = [[2, 1.2], [0.5, 1.8]];
      var c1 = [2, 0.5], c2 = [1.2, 1.8];
      E.grid(env, { step: 1 });
      E.axes(env, { ticks: false });
      // 单位正方形
      E.poly(env, [[0, 0], [1, 0], [1, 1], [0, 1]], { fill: C.dim, fillAlpha: 0.10, stroke: C.dim, width: 1.2, dash: [4, 4] });
      E.label(env, '单位正方形', [0.5, 0.5], { color: C.dim, size: 11 });
      var m = E.easeInOut(E.clamp((t - 0.20) / 0.48, 0, 1));
      var p1 = E.lerp2([1, 0], c1, m);
      var p2 = E.lerp2([1, 1], [c1[0] + c2[0], c1[1] + c2[1]], m);
      var p3 = E.lerp2([0, 1], c2, m);
      E.poly(env, [[0, 0], p1, p2, p3], { fill: C.amber, fillAlpha: 0.15, stroke: C.amber, width: 2.2 });
      E.arrow(env, [0, 0], p1, { color: C.cyan, width: 3, label: m < 0.2 ? 'e₁' : '列1', labelBg: 'rgba(11,17,32,0.75)' });
      E.arrow(env, [0, 0], p3, { color: C.violet, width: 3, label: m < 0.2 ? 'e₂' : '列2', labelBg: 'rgba(11,17,32,0.75)' });
      E.dot(env, [0, 0], { color: C.text, r: 3 });
      // 矩阵
      E.matrix(env, [['2', '1.2'], ['0.5', '1.8']], [0.05, 3.25], {
        title: 'A', cellW: 0.72, cellH: 0.55, size: 14,
        highlight: [{ r: 0, c: 0, color: E.rgba(C.cyan, 0.18) }, { r: 1, c: 0, color: E.rgba(C.cyan, 0.18) },
          { r: 0, c: 1, color: E.rgba(C.violet, 0.18) }, { r: 1, c: 1, color: E.rgba(C.violet, 0.18) }]
      });
      if (t > 0.62) {
        tag(env, '面积 = |2×1.8 − 1.2×0.5| = 3', 2.35, -0.35, C.amber);
        E.label(env, 'det A = 3 > 0', [3.75, 3.3], { color: C.amber, size: 12, bold: true, bg: 'rgba(11,17,32,0.7)' });
      }
    }
  });

  /* 2. 三阶行列式 = 体积 */
  reg('det3', {
    title: '三阶行列式：平行六面体的体积',
    subtitle: '三个列向量张开一个平行六面体；行列式就是它的有向体积。',
    duration: 10,
    world: [-3.6, 3.8, -3.1, 3.6],
    stages: [
      { t: 0, label: '先看单位立方体：体积是 1' },
      { t: 0.3, label: '矩阵的三个列向量，是三组新棱' },
      { t: 0.66, label: '平行六面体体积 = |det A| = 3.51' }
    ],
    draw: function (env, t) {
      var yaw = 0.42 + 0.12 * Math.sin(t * TAU * 0.4);
      E.grid(env, { step: 1, color: 'rgba(148,163,184,0.10)' });
      // 3D 坐标轴
      var O = E.iso([0, 0, 0], yaw);
      var ax = E.iso([3.1, 0, 0], yaw), ay = E.iso([0, 3.1, 0], yaw), az = E.iso([0, 0, 2.6], yaw);
      E.line(env, O, ax, { color: C.dim, width: 1.1, alpha: 0.7 });
      E.line(env, O, ay, { color: C.dim, width: 1.1, alpha: 0.7 });
      E.line(env, O, az, { color: C.dim, width: 1.1, alpha: 0.7 });
      E.label(env, 'x', ax, { color: C.dim, size: 11, align: 'left' });
      E.label(env, 'y', ay, { color: C.dim, size: 11, align: 'left' });
      E.label(env, 'z', az, { color: C.dim, size: 11 });
      // 单位立方体幽灵
      E.box3(env, [0, 0, 0], [[1, 0, 0], [0, 1, 0], [0, 0, 1]], { yaw: yaw, color: C.dim, edgeAlpha: 0.25, arrows: false });
      var m = E.easeOut(E.clamp((t - 0.10) / 0.55, 0, 1));
      var a = [2.25 * m, 0, 0], b = [0.62 * m, 1.88 * m, 0], c = [0.38 * m, 0.75 * m, 1.62 * m];
      E.box3(env, [0, 0, 0], [a, b, c], {
        yaw: yaw, color: C.cyan, edge: C.cyan, edgeAlpha: 0.8, width: 1.4,
        arrowA: C.amber, arrowB: C.teal, arrowD: C.pink, labelA: 'a', labelB: 'b', labelD: 'c'
      });
      if (t > 0.55) {
        tag(env, 'V = |det A| = 3.51', 1.8, -2.55, C.cyan);
        E.label(env, 'det A = 3.51 > 0', [-2.2, 2.85], { color: C.cyan, size: 12, bold: true, bg: 'rgba(11,17,32,0.72)' });
      }
      E.label(env, '行列式也是“体积伸缩因子”', [-1.7, -2.9], { color: C.dim, size: 11.5 });
    }
  });

  /* 3. n 阶行列式：按第一行展开 */
  reg('detN', {
    title: 'n 阶行列式：拆成小行列式',
    subtitle: '沿第一行展开：每个元素乘上它的余子式，再按“+ − +”的符号交替相加。',
    duration: 12,
    world: [-4.2, 4.2, -3.6, 3.6],
    stages: [
      { t: 0, label: '盯住 a₁₁：划掉第 1 行第 1 列，剩下 M₁₁' },
      { t: 0.34, label: 'a₁₂ 的余子式 M₁₂，符号变成负' },
      { t: 0.68, label: 'a₁₃ = 0，这一项直接消失；总和 8' }
    ],
    draw: function (env, t) {
      E.grid(env, { step: 1, color: 'rgba(148,163,184,0.08)' });
      var M = [[2, 1, 0], [1, 3, 1], [0, 1, 2]];
      var q = E.scene(t, 3);
      var minors = [
        { r: 0, c: 0, mat: [['3', '1'], ['1', '2']], det: 5, sign: '+', term: '2 × 5 = 10', color: C.amber },
        { r: 0, c: 1, mat: [['1', '1'], ['0', '2']], det: 2, sign: '−', term: '− 1 × 2 = −2', color: C.violet },
        { r: 0, c: 2, mat: [['1', '3'], ['0', '1']], det: 1, sign: '+', term: '+ 0 × 1 = 0', color: C.dim }
      ];
      var cur = minors[q.i];
      var hl = [{ r: q.i, c: 0 }, { r: q.i, c: 1 }, { r: q.i, c: 2 }].map(function (h) {
        return { r: h.r, c: h.c, color: E.rgba(cur.color, 0.16) };
      });
      E.matrix(env, M, [0.1, 2.25], { title: 'A', cellW: 0.92, cellH: 0.66, size: 16, highlight: hl });
      // 划掉的行列（A 的左上角是 -1.28, 3.24，单元格 0.92 × 0.66）
      E.line(env, [-1.38, 2.91], [1.34, 2.91], { color: E.rgba(cur.color, 0.65), width: 2, dash: [5, 4] });
      var colX = -0.82 + q.i * 0.92;
      E.line(env, [colX, 3.3], [colX, 1.18], { color: E.rgba(cur.color, 0.65), width: 2, dash: [5, 4] });
      // 余子式
      E.matrix(env, cur.mat, [-2.15, -0.85], { title: 'M₁' + (q.i + 1), cellW: 0.72, cellH: 0.56, size: 14, bracket: cur.color });
      E.label(env, '符号 ' + cur.sign, [-0.35, -0.55], { color: cur.color, size: 15, bold: true });
      E.label(env, cur.term, [-0.35, -1.05], { color: C.text, size: 13 });
      E.label(env, '余子式：划掉一行一列后剩下的行列式', [1.25, -1.55], { color: C.dim, size: 10.5 });
      // 展开式
      tag(env, 'det A = + a₁₁M₁₁ − a₁₂M₁₂ + a₁₃M₁₃', 0.1, -2.45, C.text);
      if (t > 0.9) E.label(env, '= 10 − 2 + 0 = 8', [0.1, -3.05], { color: C.green, size: 16, bold: true });
    }
  });

  /* 4. 行列式的性质：行变换如何影响面积 */
  reg('detProps', {
    title: '行列式的性质：什么变了，什么没变',
    subtitle: '把一行加上另一行的倍数，是“剪切”——底和高都不变，面积不变；交换两行，只改变方向。',
    duration: 11,
    world: [-1.2, 5.4, -1.4, 4.6],
    stages: [
      { t: 0, label: '原来的平行四边形，det = 2.72' },
      { t: 0.34, label: 'r₂ ← r₂ + k r₁：沿底边剪切，面积不变' },
      { t: 0.7, label: '交换两行：面积仍是 2.72，但方向反了，det = −2.72' }
    ],
    draw: function (env, t) {
      E.grid(env, { step: 1 });
      E.axes(env, { ticks: false });
      var r1 = [2, 0.8], r2 = [0.6, 1.6];
      var q = E.scene(t, 3);
      var k = q.i === 1 ? E.smooth(q.local) * 1.0 : q.i === 2 ? 1.0 : 0;
      var rr2 = [r2[0] + k * r1[0], r2[1] + k * r1[1]];
      if (q.i === 2) { var tmp = r1; r1 = [r2[0] + r1[0], r2[1] + r1[1]]; r2 = tmp; }
      // 原图幽灵
      E.poly(env, [[0, 0], [2, 0.8], [2.6, 2.4], [0.6, 1.6]], { stroke: C.dim, width: 1, dash: [4, 4], alpha: 0.45, close: true });
      E.poly(env, [[0, 0], r1, [r1[0] + rr2[0], r1[1] + rr2[1]], rr2], {
        fill: q.i === 2 ? C.red : C.teal, fillAlpha: 0.15, stroke: q.i === 2 ? C.red : C.teal, width: 2.2
      });
      E.arrow(env, [0, 0], r1, { color: C.amber, width: 2.8, label: 'r₁' });
      E.arrow(env, [0, 0], rr2, { color: q.i === 2 ? C.red : C.violet, width: 2.8, label: 'r₂' });
      var det = r1[0] * rr2[1] - r1[1] * rr2[0];
      tag(env, 'det = ' + E.fmt(det, 2), 3.9, 3.85, det < 0 ? C.red : C.teal);
      if (q.i === 1) {
        E.label(env, '底边 r₁ 不变', [1.1, 1.55], { color: C.dim, size: 11, bg: 'rgba(11,17,32,0.65)' });
        E.label(env, '高不变', [3.2, 2.3], { color: C.dim, size: 11, bg: 'rgba(11,17,32,0.65)' });
      }
      if (q.i === 2) {
        E.arc(env, 1.0, 0.38, 1.21, { color: C.red, width: 2, alpha: 0.9 });
        E.label(env, '方向翻转', [1.55, 1.35], { color: C.red, size: 11.5, bold: true });
      }
      E.label(env, '倍加：面积不变  ·  交换：面积不变、符号相反  ·  某行乘 k：面积乘 k', [0.9, -0.55], { color: C.dim, size: 10.5 });
    }
  });

  /* 5. 余子式与代数余子式 */
  reg('cofactor', {
    title: '余子式与代数余子式：符号棋盘',
    subtitle: '余子式是“划掉一行一列”剩下的小行列式；代数余子式再乘上 (−1)^(i+j) 的符号。',
    duration: 9,
    world: [-4.2, 4.2, -2.8, 3.6],
    stages: [
      { t: 0, label: '划掉第 1 行第 1 列：M₁₁ = 5，符号 +' },
      { t: 0.5, label: '划掉第 1 行第 2 列：M₁₂ = 2，符号 −，所以 C₁₂ = −2' }
    ],
    draw: function (env, t) {
      E.grid(env, { step: 1, color: 'rgba(148,163,184,0.08)' });
      var q = E.scene(t, 2);
      var r = 0, c = q.i;
      var M = [[2, 1, 0], [1, 3, 1], [0, 1, 2]];
      var minors = [
        { mat: [['3', '1'], ['1', '2']], det: 5, sign: '+', val: '+5' },
        { mat: [['1', '1'], ['0', '2']], det: 2, sign: '−', val: '−2' }
      ];
      var cur = minors[q.i];
      E.matrix(env, M, [0.2, 2.15], {
        title: 'A', cellW: 0.95, cellH: 0.7, size: 17,
        highlight: [{ r: r, c: c, color: E.rgba(C.amber, 0.2), stroke: C.amber }]
      });
      // 划掉
      var rowY = 2.85 - r * 0.7;
      E.line(env, [-1.08, rowY], [1.48, rowY], { color: C.red, width: 2, dash: [5, 4] });
      var colX = -0.75 + c * 0.95;
      E.line(env, [colX, 2.85], [colX, 1.45], { color: C.red, width: 2, dash: [5, 4] });
      // 符号棋盘
      E.label(env, '符号棋盘', [-2.7, 2.75], { color: C.dim, size: 11 });
      var signs = [['+', '−', '+'], ['−', '+', '−'], ['+', '−', '+']];
      for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) {
        var x = -2.85 + j * 0.48, y = 2.25 - i * 0.48;
        E.badge(env, signs[i][j], [x, y], {
          color: (i === r && j === c) ? C.bg0 : C.dim, bg: (i === r && j === c) ? C.amber : 'rgba(30,41,59,0.75)',
          size: 12, bold: true
        });
      }
      E.matrix(env, cur.mat, [-2.35, -0.55], { title: 'M₁' + (c + 1) + ' = ' + cur.det, cellW: 0.7, cellH: 0.55, size: 13, bracket: C.amber });
      E.label(env, 'C₁' + (c + 1) + ' = (' + cur.sign + ') × ' + cur.det + ' = ' + cur.val, [0.9, -0.45], { color: C.amber, size: 15, bold: true });
      E.label(env, '代数余子式 = 符号 × 余子式', [0.9, -1.1], { color: C.dim, size: 11 });
      E.label(env, '(−1)^(i+j)：像棋盘一样正负交替', [0.2, -2.1], { color: C.text, size: 12, bg: 'rgba(11,17,32,0.7)' });
    }
  });

  /* 6. 行列式为 0：空间被压扁 */
  reg('collapse', {
    title: '行列式为 0：空间被压扁了',
    subtitle: '当两个列向量共线，平行四边形被压成一条线，面积变成 0——信息丢失，矩阵不可逆。',
    duration: 10,
    world: [-1.2, 4.6, -1.5, 4.2],
    stages: [
      { t: 0, label: '两个列向量张成一块有面积的平行四边形' },
      { t: 0.35, label: '让第二个列向量慢慢转向第一个' },
      { t: 0.72, label: '共线了：面积 → 0，det A = 0' }
    ],
    draw: function (env, t) {
      E.grid(env, { step: 1 });
      E.axes(env, { ticks: false });
      var v1 = [2, 0.7];
      var start = [0.5, 2.3], end = [1.5 * v1[0], 1.5 * v1[1]];
      var m = E.easeInOut(E.clamp((t - 0.25) / 0.55, 0, 1));
      var v2 = E.lerp2(start, end, m);
      var det = v1[0] * v2[1] - v1[1] * v2[0];
      E.poly(env, [[0, 0], v1, [v1[0] + v2[0], v1[1] + v2[1]], v2], {
        fill: det < 0.15 ? C.red : C.teal, fillAlpha: det < 0.15 ? 0.2 : 0.14,
        stroke: det < 0.15 ? C.red : C.teal, width: 2.2
      });
      E.arrow(env, [0, 0], v1, { color: C.amber, width: 3, label: '列1' });
      E.arrow(env, [0, 0], v2, { color: det < 0.15 ? C.red : C.violet, width: 3, label: '列2' });
      E.line(env, [0, 0], [3.6, 1.26], { color: C.dim, width: 1, dash: [4, 5], alpha: 0.40 });
      tag(env, 'det = ' + E.fmt(det, 2), 3.6, 3.55, det < 0.15 ? C.red : C.teal);
      if (t > 0.68) {
        E.label(env, '压成一条线：面积 = 0', [1.8, -0.55], { color: C.red, size: 13, bold: true, bg: 'rgba(11,17,32,0.8)' });
        E.label(env, '列向量线性相关 ⇒ 不可逆', [1.8, -1.15], { color: C.dim, size: 11.5 });
      }
    }
  });

  return api;
});
