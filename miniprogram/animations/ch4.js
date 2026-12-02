/* 第四章 向量组的线性相关性 · 动画 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./engine.js'));
  else { root.LA_ANIMS = root.LA_ANIMS || {}; factory(root.LAEngine, root.LA_ANIMS); }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (E, registry) {
  'use strict';
  var C = E.C;
  var api = {};
  function reg(key, def) { api[key] = def; if (registry) registry[key] = def; return def; }
  function tag(env, text, x, y, color) {
    E.badge(env, text, [x, y], { color: color || C.text, bg: 'rgba(11,17,32,0.86)', stroke: 'rgba(148,163,184,0.25)', size: 11.5 });
  }

  /* 1. 线性组合：配方 */
  reg('linearCombo', {
    title: '线性组合：用几根“原料”配出一个新向量',
    subtitle: 'c₁v₁ + c₂v₂ 就是先把 v₁ 拉长 c₁ 倍，再把 v₂ 拉长 c₂ 倍，首尾相接。',
    duration: 10,
    world: [-1, 4.6, -1, 4.4],
    stages: [
      { t: 0, label: '先只用 v₁：沿 v₁ 方向走 c₁ 步' },
      { t: 0.34, label: '再加入 v₂：从 v₁ 的终点接上 c₂v₂' },
      { t: 0.68, label: '终点就是 c₁v₁ + c₂v₂' }
    ],
    draw: function (env, t) {
      E.grid(env, { step: 1 });
      E.axes(env, { ticks: false });
      var v1 = [2, 0.8], v2 = [0.5, 2.0];
      var q = E.scene(t, 3);
      var c1 = q.i === 0 ? E.smooth(q.local) * 1.2 : 1.2;
      var c2 = q.i === 1 ? E.smooth(q.local) * 0.9 : q.i === 2 ? 0.9 : 0;
      var p1 = [v1[0] * c1, v1[1] * c1];
      var p2 = [p1[0] + v2[0] * c2, p1[1] + v2[1] * c2];
      // 原向量幽灵
      E.arrow(env, [0, 0], v1, { color: C.dim, width: 1.5, dash: [4, 4], alpha: 0.45 });
      E.arrow(env, [0, 0], v2, { color: C.dim, width: 1.5, dash: [4, 4], alpha: 0.45 });
      E.arrow(env, [0, 0], p1, { color: C.cyan, width: 3.2, label: 'c₁v₁' });
      if (c2 > 0.02) {
        E.arrow(env, p1, p2, { color: C.violet, width: 3.2, label: 'c₂v₂' });
        E.line(env, [0, 0], p2, { color: C.dim, width: 1.2, dash: [4, 4], alpha: 0.5 });
      }
      if (q.i === 2) {
        E.arrow(env, [0, 0], p2, { color: C.amber, width: 3.6, label: 'c₁v₁ + c₂v₂', labelBg: 'rgba(11,17,32,0.8)' });
      }
      E.dot(env, p2, { color: C.amber, r: 4.5, glow: true });
      E.label(env, 'v₁', [v1[0] * 0.62, v1[1] * 0.62 - 0.35], { color: C.dim, size: 11 });
      E.label(env, 'v₂', [v2[0] * 0.7 + 0.1, v2[1] * 0.7], { color: C.dim, size: 11 });
      tag(env, 'c₁ = ' + E.fmt(c1, 2) + '，c₂ = ' + E.fmt(c2, 2), 3.5, 3.7, C.text);
      if (q.i === 2) tag(env, '所有 c₁v₁ + c₂v₂ 的集合 = span{v₁, v₂}', 0.2, -2.6, C.amber);
    }
  });

  /* 2. 张成空间：一根线，还是一整张平面 */
  reg('span', {
    title: '张成空间：这些向量能到达哪里',
    subtitle: '一个向量只能张成一条直线；两个不共线的向量能张成整个平面；一旦共线，平面又塌回直线。',
    duration: 10,
    world: [-1, 5, -1, 4],
    stages: [
      { t: 0, label: '只有 v₁：只能沿这一条直线走' },
      { t: 0.34, label: '加入不共线的 v₂：整个平面都能到达' },
      { t: 0.7, label: 'v₂ 倒向 v₁：张成空间塌回一条线' }
    ],
    draw: function (env, t) {
      E.grid(env, { step: 1 });
      E.axes(env, { ticks: false });
      var v1 = [2, 0.7];
      var ind = [0.4, 2.0], dep = [2.4, 0.84];
      var q = E.scene(t, 3);
      var v2 = q.i < 2 ? ind : E.lerp2(ind, dep, E.smooth(q.local));
      if (q.i >= 1) {
        var big = 5.5;
        var d1 = [v1[0] * big, v1[1] * big], d2 = [v2[0] * big, v2[1] * big];
        E.poly(env, [[-d1[0] - d2[0], -d1[1] - d2[1]], [d1[0] - d2[0], d1[1] - d2[1]],
          [d1[0] + d2[0], d1[1] + d2[1]], [-d1[0] + d2[0], -d1[1] + d2[1]]],
          { fill: C.cyan, fillAlpha: 0.07, stroke: E.rgba(C.cyan, 0.25), width: 1 });
      }
      // v1 直线
      E.line(env, [-4.5 * v1[0], -4.5 * v1[1]], [4.5 * v1[0], 4.5 * v1[1]], { color: E.rgba(C.amber, 0.38), width: 1.5, dash: [4, 5] });
      E.arrow(env, [0, 0], v1, { color: C.amber, width: 3.2, label: 'v₁' });
      E.arrow(env, [0, 0], v2, { color: q.i === 2 ? C.red : C.cyan, width: 3.2, label: 'v₂' });
      E.label(env, q.i === 0 ? 'span{v₁} = 一条直线' : q.i === 1 ? 'span{v₁, v₂} = 整个平面' : '又共线了：span 变回直线',
        [0.2, -2.5], { color: q.i === 2 ? C.red : q.i === 1 ? C.cyan : C.amber, size: 13, bold: true, bg: 'rgba(11,17,32,0.82)' });
      if (q.i === 1) {
        for (var i = -3; i <= 3; i++) {
          E.line(env, [i * v1[0] - 4 * v2[0], i * v1[1] - 4 * v2[1]], [i * v1[0] + 4 * v2[0], i * v1[1] + 4 * v2[1]], { color: E.rgba(C.cyan, 0.10), width: 1 });
          E.line(env, [i * v2[0] - 4 * v1[0], i * v2[1] - 4 * v1[1]], [i * v2[0] + 4 * v1[0], i * v2[1] + 4 * v1[1]], { color: E.rgba(C.cyan, 0.10), width: 1 });
        }
      }
    }
  });

  /* 3. 线性相关：有一根是“多余的” */
  reg('dependence', {
    title: '线性相关：有一根向量是多余的',
    subtitle: '如果某个向量能由其余向量线性表示，这组向量就线性相关；几何上，它们张成的空间维度不够。',
    duration: 10,
    world: [-1, 4.2, -1, 4],
    stages: [
      { t: 0, label: 'v₁、v₂ 两个独立方向' },
      { t: 0.36, label: '用平行四边形作出 v₃ = v₁ + v₂' },
      { t: 0.7, label: 'v₃ − v₁ − v₂ = 0：存在不全为零的系数' }
    ],
    draw: function (env, t) {
      E.grid(env, { step: 1 });
      E.axes(env, { ticks: false });
      var v1 = [2, 0.4], v2 = [0.4, 2.0], v3 = [2.4, 2.4];
      var q = E.scene(t, 3);
      var m = q.i === 0 ? 0 : q.i === 1 ? E.smooth(q.local) : 1;
      E.arrow(env, [0, 0], v1, { color: C.amber, width: 3, label: 'v₁' });
      E.arrow(env, [0, 0], v2, { color: C.cyan, width: 3, label: 'v₂' });
      if (q.i >= 1) {
        E.line(env, v1, [v1[0] + (v3[0] - v1[0]) * m, v1[1] + (v3[1] - v1[1]) * m], { color: C.violet, width: 2, dash: [5, 4] });
        E.line(env, v2, [v2[0] + (v3[0] - v2[0]) * m, v2[1] + (v3[1] - v2[1]) * m], { color: C.violet, width: 2, dash: [5, 4] });
        E.poly(env, [[0, 0], v1, [v1[0] + (v3[0] - v1[0]) * m, v1[1] + (v3[1] - v1[1]) * m], [v2[0] + (v3[0] - v2[0]) * m, v2[1] + (v3[1] - v2[1]) * m]], { fill: C.violet, fillAlpha: 0.08, stroke: 'none' });
        E.arrow(env, [0, 0], [v3[0] * m, v3[1] * m], { color: C.violet, width: 3.4, label: 'v₃' });
      }
      if (q.i === 2) {
        E.label(env, 'v₃ − v₁ − v₂ = 0', [0.2, -2.35], { color: C.violet, size: 15, bold: true, bg: 'rgba(11,17,32,0.82)' });
        tag(env, '系数 (1, −1, −1) 不全为零 ⇒ 线性相关', 0.2, -3.0, C.violet);
      } else {
        tag(env, 'v₃ 落在 v₁、v₂ 张成的平面里', 3.0, 3.65, C.text);
      }
    }
  });

  /* 4. 向量组的秩：极大无关组 */
  reg('vectorRank', {
    title: '向量组的秩：最多能挑出几个“独立方向”',
    subtitle: '四个向量挤在二维平面里，最多只能挑出两个线性无关的——秩就是 2，其余都是“配角”。',
    duration: 10,
    world: [-1, 4.6, -1, 4],
    stages: [
      { t: 0, label: '四个向量，看起来很多' },
      { t: 0.36, label: 'v₁、v₂ 线性无关，可以作为极大无关组' },
      { t: 0.7, label: 'v₃、v₄ 都能由它们表示，所以 rank = 2' }
    ],
    draw: function (env, t) {
      E.grid(env, { step: 1 });
      E.axes(env, { ticks: false });
      var v1 = [2, 0.5], v2 = [0.5, 2], v3 = [2.5, 2.5], v4 = [3, 0.75];
      var q = E.scene(t, 3);
      var fade = q.i === 2 ? (1 - 0.65 * E.smooth(q.local)) : 1;
      E.arrow(env, [0, 0], v4, { color: C.pink, width: 2.4, alpha: q.i === 2 ? fade : 0.8, label: 'v₄' });
      E.arrow(env, [0, 0], v3, { color: C.violet, width: 2.4, alpha: q.i === 2 ? fade : 0.8, label: 'v₃' });
      E.arrow(env, [0, 0], v1, { color: C.amber, width: 3.4, label: 'v₁' });
      E.arrow(env, [0, 0], v2, { color: C.cyan, width: 3.4, label: 'v₂' });
      if (q.i >= 1) {
        E.poly(env, [[0, 0], v1, [v1[0] + v2[0], v1[1] + v2[1]], v2], { fill: C.amber, fillAlpha: 0.10, stroke: E.rgba(C.amber, 0.4), width: 1.2 });
        E.label(env, '极大无关组', [1.3, 1.3], { color: C.amber, size: 11.5, bold: true, bg: 'rgba(11,17,32,0.7)' });
      }
      if (q.i === 2) {
        E.label(env, 'rank = 2', [0.2, -2.4], { color: C.amber, size: 18, bold: true, bg: 'rgba(11,17,32,0.82)' });
        tag(env, 'v₃ = v₁ + v₂，v₄ = 1.5 v₁', 0.2, -3.05, C.dim);
      }
    }
  });

  /* 5. 基与坐标：换一套尺子 */
  reg('basis', {
    title: '基与坐标：同一张地图，换一套格子',
    subtitle: '选定一组基，就像给平面换了一套坐标格；同一个点，在不同基下的“门牌号”不同。',
    duration: 9,
    world: [-1, 4.6, -1, 4],
    stages: [
      { t: 0, label: 'b₁、b₂ 是一组新基，它们不要求垂直' },
      { t: 0.4, label: '沿 b₁ 走 2 格、沿 b₂ 走 1 格，到达 P' },
      { t: 0.72, label: '同一个 P：B 坐标 (2, 1)，标准坐标 (3.4, 1.9)' }
    ],
    draw: function (env, t) {
      E.grid(env, { step: 1, color: 'rgba(148,163,184,0.08)' });
      E.axes(env, { ticks: false });
      var b1 = [1.5, 0.3], b2 = [0.4, 1.3];
      var q = E.scene(t, 3);
      // 基网格
      for (var k = -3; k <= 4; k++) {
        E.line(env, [k * b1[0] - 5 * b2[0], k * b1[1] - 5 * b2[1]], [k * b1[0] + 5 * b2[0], k * b1[1] + 5 * b2[1]], { color: E.rgba(C.cyan, 0.13), width: 1 });
        E.line(env, [k * b2[0] - 5 * b1[0], k * b2[1] - 5 * b1[1]], [k * b2[0] + 5 * b1[0], k * b2[1] + 5 * b1[1]], { color: E.rgba(C.cyan, 0.13), width: 1 });
      }
      E.arrow(env, [0, 0], b1, { color: C.amber, width: 3, label: 'b₁' });
      E.arrow(env, [0, 0], b2, { color: C.teal, width: 3, label: 'b₂' });
      var p = [2 * b1[0] + b2[0], 2 * b1[1] + b2[1]];
      if (q.i >= 1) {
        var m = q.i === 1 ? E.smooth(q.local) : 1;
        E.arrow(env, [0, 0], [2 * b1[0] * m, 2 * b1[1] * m], { color: C.amber, width: 2.2, alpha: 0.7 });
        E.arrow(env, [2 * b1[0] * m, 2 * b1[1] * m], [2 * b1[0] * m + b2[0] * m, 2 * b1[1] * m + b2[1] * m], { color: C.teal, width: 2.2, alpha: 0.7 });
        E.dot(env, p, { color: C.pink, r: 5.5, glow: true });
        E.label(env, 'P', [p[0] + 0.3, p[1] + 0.35], { color: C.pink, size: 13, bold: true });
      }
      if (q.i === 2) {
        tag(env, 'B 坐标：(2, 1)    标准坐标：(' + E.fmt(p[0], 1) + ', ' + E.fmt(p[1], 1) + ')', 0.2, -2.55, C.pink);
        E.label(env, 'P = 2b₁ + 1b₂', [0.2, -3.1], { color: C.text, size: 13, bold: true });
      }
    }
  });

  /* 6. 零空间：被压成零的向量 */
  reg('nullspace', {
    title: '零空间：被矩阵压成零的那些向量',
    subtitle: 'A 把一条过原点的直线整个压到原点；这条直线就是零空间（核）。它的维数 = 3 − rank。',
    duration: 10,
    world: [-4, 4, -3.5, 3.5],
    stages: [
      { t: 0, label: '先看输入平面：一条特殊的直线 x + 2y = 0' },
      { t: 0.38, label: 'A 把整个平面压成一条线' },
      { t: 0.7, label: '那条特殊直线上的向量，全部落到原点' }
    ],
    draw: function (env, t) {
      E.grid(env, { step: 1, color: 'rgba(148,163,184,0.08)' });
      E.axes(env, { ticks: false });
      var A = [[1, 2], [2, 4]];
      var m = E.easeInOut(E.clamp((t - 0.12) / 0.6, 0, 1));
      var M = [[E.lerp(1, A[0][0], m), E.lerp(0, A[0][1], m)], [E.lerp(0, A[1][0], m), E.lerp(1, A[1][1], m)]];
      E.gridTransform(env, M, { range: 4, color: E.rgba(C.cyan, 0.24), width: 1 });
      // 核直线
      E.lineEq(env, 1, 2, 0, { color: C.teal, width: 2.8 });
      E.label(env, 'x + 2y = 0', [2.9, -1.55], { color: C.teal, size: 11.5, bg: 'rgba(11,17,32,0.72)' });
      // 核上的点被压到原点
      for (var s = -1.3; s <= 1.3; s += 0.5) {
        var p = [2 * s, -s];
        var q = E.applyMatrix([M[0][0], M[0][1], M[1][0], M[1][1]], p);
        E.dot(env, p, { color: E.rgba(C.teal, 0.55), r: 3 });
        if (m > 0.15) {
          E.line(env, p, q, { color: E.rgba(C.pink, 0.4), width: 1, dash: [3, 4] });
          E.dot(env, q, { color: C.pink, r: 3.5 });
        }
      }
      E.arrow(env, [0, 0], [2, -1], { color: C.teal, width: 3, label: '核方向' });
      E.matrix(env, [['1', '2'], ['2', '4']], [-2.9, 2.85], { title: 'A（det = 0）', cellW: 0.58, cellH: 0.46, size: 11.5 });
      if (t > 0.65) {
        tag(env, 'Ax = 0 的解空间 = 零空间 null(A)', 0.2, -2.6, C.teal);
        E.label(env, '压扁的方向 = 0 空间，维数 1', [0.2, -3.15], { color: C.dim, size: 11 });
      }
    }
  });

  return api;
});
