/* 第三章 矩阵的初等变换与线性方程组 · 动画 */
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
  function mat(env, rows, x, y, opts) {
    var o = { cellW: 0.58, cellH: 0.48, size: 12 };
    for (var k in opts) o[k] = opts[k];
    E.matrix(env, rows, [x, y], o);
  }

  /* 1. 初等行变换：方程在变，交点不变 */
  reg('rowOps', {
    title: '初等行变换：把方程变简单，但不改变解',
    subtitle: '交换两行、某行乘非零数、把一行的倍数加到另一行——三种操作都不改变方程组的解集。',
    duration: 11,
    world: [-4.5, 4.5, -3.6, 4.2],
    stages: [
      { t: 0, label: '两条直线交于 (1, 2)' },
      { t: 0.35, label: 'R₂ ← R₂ − 2R₁：第二条线变成 y = 2，交点没动' },
      { t: 0.7, label: '再回代得到 x = 1；解还是 (1, 2)' }
    ],
    draw: function (env, t) {
      E.grid(env, { step: 1 });
      E.axes(env, { ticks: true });
      var q = E.scene(t, 3);
      E.lineEq(env, 1, 1, 3, { color: C.cyan, width: 2.2 });
      if (q.i === 0) {
        E.lineEq(env, 2, -1, 0, { color: C.violet, width: 2.2 });
      } else {
        E.lineEq(env, 2, -1, 0, { color: C.violet, width: 1.2, dash: [5, 5], alpha: 0.35 });
        E.lineEq(env, 0, 1, 2, { color: C.teal, width: 2.2 });
        E.label(env, 'y = 2', [3.9, 2.25], { color: C.teal, size: 12, bold: true, bg: 'rgba(11,17,32,0.72)' });
      }
      E.dot(env, [1, 2], { color: C.amber, r: 6, glow: true });
      E.label(env, '(1, 2)', [1.45, 2.35], { color: C.amber, size: 12.5, bold: true, bg: 'rgba(11,17,32,0.8)' });
      if (q.i === 2) {
        E.lineEq(env, 1, 0, 1, { color: C.amber, width: 2, dash: [6, 4] });
        E.label(env, 'x = 1', [1.12, 3.6], { color: C.amber, size: 12, bold: true, bg: 'rgba(11,17,32,0.7)' });
      }
      var rows = q.i === 0
        ? [['1', '1', '3'], ['2', '−1', '0']]
        : q.i === 1
          ? [['1', '1', '3'], ['0', '−3', '−6']]
          : [['1', '0', '1'], ['0', '1', '2']];
      mat(env, rows, -2.75, 3.35, {
        title: '增广矩阵', cellW: 0.52, cellH: 0.42, size: 11.5,
        highlight: [{ r: 1, c: 0, color: E.rgba(C.teal, 0.16) }, { r: 1, c: 1, color: E.rgba(C.teal, 0.16) }, { r: 1, c: 2, color: E.rgba(C.teal, 0.16) }]
      });
      var op = q.i === 0 ? 'R₂ ← R₂ − 2R₁' : q.i === 1 ? 'R₂ ← R₂ ÷ (−3)' : 'R₁ ← R₁ − R₂';
      tag(env, op, 0.4, -2.55, q.i === 0 ? C.text : C.teal);
      E.label(env, '三种操作：交换两行 · 某行乘非零数 · 一行加上另一行的倍数', [0.4, -3.15], { color: C.dim, size: 10.5 });
    }
  });

  /* 2. 高斯消元：把矩阵变成阶梯形 */
  reg('gauss', {
    title: '高斯消元：一步一步变成阶梯形',
    subtitle: '用初等行变换把增广矩阵化成上三角，再从最后一个未知数往回代。',
    duration: 13,
    world: [-4.2, 4.2, -3.6, 3.6],
    stages: [
      { t: 0, label: '原方程组：三个方程、三个未知数' },
      { t: 0.25, label: '用第一行消去下面两行的 x' },
      { t: 0.5, label: '再用第二行消去第三行的 y，得到阶梯形' },
      { t: 0.75, label: '回代：z = 1 → y = 1 → x = 1' }
    ],
    draw: function (env, t) {
      E.grid(env, { step: 1, color: 'rgba(148,163,184,0.07)' });
      var q = E.scene(t, 4);
      var mats = [
        [['1', '1', '1', '3'], ['2', '−1', '1', '2'], ['1', '−2', '3', '2']],
        [['1', '1', '1', '3'], ['0', '−3', '−1', '−4'], ['1', '−2', '3', '2']],
        [['1', '1', '1', '3'], ['0', '−3', '−1', '−4'], ['0', '−3', '2', '−1']],
        [['1', '1', '1', '3'], ['0', '−3', '−1', '−4'], ['0', '0', '3', '3']]
      ];
      var pivots = [[0, 0], [1, 1], [2, 2]];
      var hl = pivots.map(function (p) { return { r: p[0], c: p[1], color: E.rgba(C.amber, 0.18), stroke: C.amber }; });
      mat(env, mats[q.i], 0, 1.45, { title: '增广矩阵 (A | b)', cellW: 0.95, cellH: 0.72, size: 17, highlight: hl });
      var ops = ['从第一列开始，找主元', 'R₂ ← R₂ − 2R₁', 'R₃ ← R₃ − R₁', 'R₃ ← R₃ − R₂'];
      tag(env, ops[q.i], 0, -0.6, q.i === 0 ? C.text : C.teal);
      if (q.i === 3) {
        E.label(env, '阶梯形：主元下方全是 0', [0, -1.2], { color: C.amber, size: 12, bold: true });
        E.label(env, '回代：z = 1', [2.55, 0.4], { color: C.cyan, size: 12, bold: true, bg: 'rgba(11,17,32,0.72)' });
        E.label(env, 'y = 1', [2.55, -0.15], { color: C.cyan, size: 12, bold: true, bg: 'rgba(11,17,32,0.72)' });
        E.label(env, 'x = 1', [2.55, -0.7], { color: C.cyan, size: 12, bold: true, bg: 'rgba(11,17,32,0.72)' });
        E.label(env, '解：(1, 1, 1)', [0, -2.3], { color: C.green, size: 15, bold: true, bg: 'rgba(11,17,32,0.8)' });
      }
      E.label(env, '目标：主元下方全变 0，把矩阵“码”成阶梯', [0, -3.1], { color: C.dim, size: 11 });
    }
  });

  /* 3. 秩：真正独立的方向有几个 */
  reg('rank', {
    title: '秩：这组向量真正张开几维空间',
    subtitle: '三个向量看起来很多，但如果第三个是前两个的线性组合，它们只张开一个平面——秩就是 2。',
    duration: 10,
    world: [-3.8, 3.8, -3.2, 3.2],
    stages: [
      { t: 0, label: 'c₁、c₂ 两个方向，张开一个平面' },
      { t: 0.36, label: '加入 c₃ = c₁ + c₂，它落在平面里' },
      { t: 0.68, label: '没有带来新方向：rank = 2' }
    ],
    draw: function (env, t) {
      var yaw = 0.45;
      E.grid(env, { step: 1, color: 'rgba(148,163,184,0.07)' });
      var c1 = [1.9, 0.25, 0.35], c2 = [0.35, 1.7, 0.45], c3 = [2.25, 1.95, 0.8];
      var O = E.iso([0, 0, 0], yaw);
      // 平面
      var pts = [
        E.iso([-c1[0] - c2[0], -c1[1] - c2[1], -c1[2] - c2[2]], yaw),
        E.iso([2 * c1[0] - c2[0], 2 * c1[1] - c2[1], 2 * c1[2] - c2[2]], yaw),
        E.iso([2 * c1[0] + 2 * c2[0], 2 * c1[1] + 2 * c2[1], 2 * c1[2] + 2 * c2[2]], yaw),
        E.iso([-c1[0] + 2 * c2[0], -c1[1] + 2 * c2[1], -c1[2] + 2 * c2[2]], yaw)
      ];
      E.poly(env, pts, { fill: C.cyan, fillAlpha: 0.10, stroke: E.rgba(C.cyan, 0.55), width: 1.4 });
      E.label(env, 'span{c₁, c₂}', E.iso([1.4, 1.3, 0.3], yaw), { color: C.cyan, size: 11.5, bg: 'rgba(11,17,32,0.6)' });
      E.arrow(env, O, E.iso(c1, yaw), { color: C.amber, width: 3, label: 'c₁' });
      E.arrow(env, O, E.iso(c2, yaw), { color: C.teal, width: 3, label: 'c₂' });
      if (t > 0.3) {
        E.arrow(env, O, E.iso(c3, yaw), { color: C.pink, width: 3, label: 'c₃' });
      }
      // 组合示意
      if (t > 0.55) {
        var mid = E.iso(c1, yaw);
        var tip = E.iso(c3, yaw);
        E.line(env, mid, tip, { color: C.pink, width: 1.5, dash: [4, 4], alpha: 0.7 });
        E.label(env, 'c₃ = c₁ + c₂', [0.4, -2.3], { color: C.pink, size: 12, bold: true, bg: 'rgba(11,17,32,0.75)' });
        tag(env, 'rank = 2：只张开一个平面', 0.2, -2.95, C.cyan);
      }
      E.label(env, '秩 = 极大线性无关组里向量的个数', [-1.7, 3.0], { color: C.dim, size: 11 });
    }
  });

  /* 4. 方程组解的情况：三条直线的关系 */
  reg('consistency', {
    title: '方程组什么时候有解？',
    subtitle: '唯一解：两条线相交；无解：两条线平行；无穷多解：两条线重合。',
    duration: 11,
    world: [-1.2, 5.2, -1.4, 4.6],
    stages: [
      { t: 0, label: '相交：唯一解 (2, 1)' },
      { t: 0.34, label: '平行：没有交点，方程组无解' },
      { t: 0.68, label: '重合：整条直线上的点都是解，无穷多解' }
    ],
    draw: function (env, t) {
      E.grid(env, { step: 1 });
      E.axes(env, { ticks: true });
      var q = E.scene(t, 3);
      if (q.i === 0) {
        E.lineEq(env, 1, 1, 3, { color: C.cyan, width: 2.2 });
        E.lineEq(env, 1, -1, 1, { color: C.violet, width: 2.2 });
        E.dot(env, [2, 1], { color: C.amber, r: 6, glow: true });
        E.label(env, '(2, 1)', [2.55, 1.3], { color: C.amber, size: 13, bold: true, bg: 'rgba(11,17,32,0.8)' });
        tag(env, '唯一解：两条线交于一点', 0.2, -2.9, C.green);
      } else if (q.i === 1) {
        E.lineEq(env, 1, 1, 3, { color: C.cyan, width: 2.2 });
        E.lineEq(env, 1, 1, 1, { color: C.violet, width: 2.2, dash: [7, 5] });
        E.label(env, 'x + y = 3', [3.3, 3.1], { color: C.cyan, size: 11, bg: 'rgba(11,17,32,0.7)' });
        E.label(env, 'x + y = 1', [3.3, -1.2], { color: C.violet, size: 11, bg: 'rgba(11,17,32,0.7)' });
        E.label(env, '平行，永不相交', [1.3, 1.2], { color: C.red, size: 13, bold: true, bg: 'rgba(11,17,32,0.75)' });
        tag(env, '无解：方程组自相矛盾', 0.2, -2.9, C.red);
      } else {
        E.lineEq(env, 1, 1, 3, { color: C.cyan, width: 2.2 });
        E.lineEq(env, 2, 2, 6, { color: C.violet, width: 2.2, dash: [8, 6] });
        E.label(env, 'x + y = 3', [3.3, 3.1], { color: C.cyan, size: 11, bg: 'rgba(11,17,32,0.7)' });
        E.label(env, '2x + 2y = 6（同一条线）', [1.4, 0.2], { color: C.violet, size: 11, bg: 'rgba(11,17,32,0.7)' });
        for (var s = -1.4; s <= 1.8; s += 0.65) {
          E.dot(env, [s, 3 - s], { color: C.amber, r: 3.5 });
        }
        tag(env, '无穷多解：整条直线都是解', 0.2, -2.9, C.amber);
      }
    }
  });

  /* 5. 齐次方程组：永远有零解 */
  reg('homogeneous', {
    title: '齐次方程组 Ax = 0：零解之外还有没有？',
    subtitle: 'Ax = 0 永远有零解。若还有非零解，说明 A 的列向量线性相关，解集是一条过原点的直线（或平面）。',
    duration: 9,
    world: [-4, 4, -3.5, 3.5],
    stages: [
      { t: 0, label: 'x = 0 永远是解：原点' },
      { t: 0.4, label: '但这个矩阵把一条直线压成了 0' },
      { t: 0.7, label: '整条直线都是解：基础解系 (2, −1)' }
    ],
    draw: function (env, t) {
      E.grid(env, { step: 1 });
      E.axes(env, { ticks: true });
      var q = E.scene(t, 3);
      E.lineEq(env, 1, 2, 0, { color: C.teal, width: 2.4 });
      E.label(env, 'x + 2y = 0', [2.85, -1.55], { color: C.teal, size: 11.5, bg: 'rgba(11,17,32,0.72)' });
      E.dot(env, [0, 0], { color: C.amber, r: 6, glow: true });
      E.label(env, '零解 (0, 0)', [0.85, 0.35], { color: C.amber, size: 12, bold: true, bg: 'rgba(11,17,32,0.8)' });
      if (q.i >= 1) {
        var d = [2, -1];
        E.arrow(env, [0, 0], d, { color: C.cyan, width: 3, label: 'd = (2, −1)' });
        E.arrow(env, [0, 0], [-2, 1], { color: C.cyan, width: 2, alpha: 0.5 });
      }
      if (q.i === 2) {
        for (var s = -1.2; s <= 1.2; s += 0.4) {
          E.dot(env, [2 * s, -s], { color: C.cyan, r: 3, alpha: 0.7 });
        }
        tag(env, '解集：{ c·(2, −1) | c ∈ ℝ }', 0.4, -2.65, C.cyan);
        E.label(env, 'det A = 0，列向量线性相关', [0.4, -3.2], { color: C.dim, size: 11 });
      }
      E.matrix(env, [['1', '2'], ['2', '4']], [-2.9, 2.85], { title: 'A', cellW: 0.6, cellH: 0.48, size: 12, highlight: [{ r: 0, c: 0, color: E.rgba(C.cyan, 0.14) }, { r: 0, c: 1, color: E.rgba(C.cyan, 0.14) }] });
    }
  });

  /* 6. 解的结构：特解 + 齐次通解 */
  reg('solutionStructure', {
    title: '解的结构：一个特解，加上零空间的全部方向',
    subtitle: '非齐次方程组的通解 = 一个特解 p + 齐次方程组的通解 c·n。几何上，就是把一条过原点的直线平移到 p。',
    duration: 10,
    world: [-1.2, 5.2, -1.4, 4.6],
    stages: [
      { t: 0, label: '先找到一个特解 p = (1, 2)' },
      { t: 0.36, label: '齐次方程给出方向 n = (1, −1)' },
      { t: 0.68, label: 'p + c·n 扫出整条解线 x + y = 3' }
    ],
    draw: function (env, t) {
      E.grid(env, { step: 1 });
      E.axes(env, { ticks: true });
      var q = E.scene(t, 3);
      E.lineEq(env, 1, 1, 3, { color: C.teal, width: 2.4 });
      E.label(env, 'x + y = 3', [4.1, -0.8], { color: C.teal, size: 11.5, bg: 'rgba(11,17,32,0.72)' });
      E.dot(env, [1, 2], { color: C.amber, r: 6, glow: true });
      E.label(env, 'p = (1, 2)', [1.55, 2.4], { color: C.amber, size: 12.5, bold: true, bg: 'rgba(11,17,32,0.8)' });
      if (q.i >= 1) {
        E.arrow(env, [1, 2], [2, 1], { color: C.cyan, width: 2.8, label: 'n = (1, −1)' });
        E.lineEq(env, 1, 1, 3, { color: E.rgba(C.cyan, 0.55), width: 6, alpha: 0.4 });
      }
      if (q.i === 2) {
        var c = -1.1 + 2.2 * ((t - 0.68) / 0.32);
        var p = [1 + c, 2 - c];
        E.dot(env, p, { color: C.pink, r: 4.5, glow: true });
        E.label(env, 'p + c·n', [p[0] + 0.5, p[1] + 0.45], { color: C.pink, size: 11.5, bold: true, bg: 'rgba(11,17,32,0.7)' });
        tag(env, '通解 = 特解 + 齐次通解', 0.2, -2.65, C.pink);
        E.label(env, '解集是一条不过原点的直线', [0.2, -3.2], { color: C.dim, size: 11 });
      }
    }
  });

  return api;
});
