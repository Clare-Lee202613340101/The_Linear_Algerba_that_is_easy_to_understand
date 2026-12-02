/* 第五章 相似矩阵及二次型 · 动画 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./engine.js'));
  else { root.LA_ANIMS = root.LA_ANIMS || {}; factory(root.LAEngine, root.LA_ANIMS); }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (E, registry) {
  'use strict';
  var C = E.C, TAU = E.TAU;
  var api = {};
  function reg(key, def) { api[key] = def; if (registry) registry[key] = def; return def; }
  function tag(env, text, x, y, color) {
    E.badge(env, text, [x, y], { color: color || C.text, bg: 'rgba(11,17,32,0.86)', stroke: 'rgba(148,163,184,0.25)', size: 11.5 });
  }
  function matLerp(A, B, t) {
    return [[E.lerp(A[0][0], B[0][0], t), E.lerp(A[0][1], B[0][1], t)],
      [E.lerp(A[1][0], B[1][0], t), E.lerp(A[1][1], B[1][1], t)]];
  }

  /* 1. 内积：投影的长度 */
  reg('dot', {
    title: '内积：一个向量在另一个方向上“有多长”',
    subtitle: 'a·b = |a||b|cosθ，也等于 a 的长度乘上 b 在 a 上的投影长度。',
    duration: 9,
    world: [-0.5, 4, -0.5, 3.5],
    stages: [
      { t: 0, label: '两个向量 a、b，夹角 θ' },
      { t: 0.38, label: '把 b 投影到 a 的方向上' },
      { t: 0.7, label: 'a·b = 3×1 + 1×2 = 5' }
    ],
    draw: function (env, t) {
      E.grid(env, { step: 1 });
      E.axes(env, { ticks: false });
      var a = [3, 1], b = [1, 2];
      var q = E.scene(t, 3);
      var proj = [1.5, 0.5];
      E.arrow(env, [0, 0], a, { color: C.amber, width: 3.2, label: 'a = (3, 1)' });
      E.arrow(env, [0, 0], b, { color: C.cyan, width: 3.2, label: 'b = (1, 2)' });
      E.arc(env, 0.85, Math.atan2(b[1], b[0]), Math.atan2(a[1], a[0]), { color: C.dim, width: 1.5 });
      E.label(env, 'θ', [1.12 * Math.cos(0.7), 1.12 * Math.sin(0.7)], { color: C.dim, size: 12, bold: true });
      if (q.i >= 1) {
        E.line(env, b, proj, { color: C.violet, width: 1.6, dash: [4, 4] });
        E.arrow(env, [0, 0], proj, { color: C.violet, width: 3, label: '投影' });
        // 直角标记
        var u = [a[0] / 3.162, a[1] / 3.162];
        var n = [-u[1], u[0]];
        var s = 0.18;
        E.line(env, [proj[0] + u[0] * s, proj[1] + u[1] * s], [proj[0] + (u[0] + n[0]) * s, proj[1] + (u[1] + n[1]) * s], { color: C.violet, width: 1 });
        E.line(env, [proj[0] + n[0] * s, proj[1] + n[1] * s], [proj[0] + (u[0] + n[0]) * s, proj[1] + (u[1] + n[1]) * s], { color: C.violet, width: 1 });
      }
      if (q.i === 2) {
        tag(env, 'a·b = |a||b|cosθ = 5', 1.5, -1.65, C.amber);
        E.label(env, '|a| = √10，|b| = √5，cosθ = 5/√50 = 0.707', [1.5, -2.25], { color: C.dim, size: 11 });
        E.label(env, 'θ = 45°', [2.6, 2.55], { color: C.text, size: 12, bold: true, bg: 'rgba(11,17,32,0.7)' });
      }
    }
  });

  /* 2. 特征向量：方向不变的向量 */
  reg('eigen', {
    title: '特征向量：矩阵只把它拉长，不改变方向',
    subtitle: '大多数向量被 A 扭转方向；偏偏有两条特殊方向，只被拉长或缩短——它们就是特征向量。',
    duration: 10,
    world: [-3.4, 3.4, -3, 3.4],
    stages: [
      { t: 0, label: '先看矩阵如何扭曲整个网格' },
      { t: 0.34, label: '方向 (1, 1)：A 只把它拉长 2 倍' },
      { t: 0.68, label: '方向 (1, −1)：A 对它完全不动，特征值 1' }
    ],
    draw: function (env, t) {
      E.grid(env, { step: 1, color: 'rgba(148,163,184,0.08)' });
      E.axes(env, { ticks: false });
      var A = [[1.6, 0.6], [0.4, 1.4]];
      var q = E.scene(t, 3);
      E.gridTransform(env, A, { range: 4, color: E.rgba(C.cyan, 0.20), width: 1 });
      // 两条特征方向
      E.line(env, [-3 * 1, -3 * 1], [3 * 1, 3 * 1], { color: E.rgba(C.amber, q.i === 1 ? 0.9 : 0.35), width: q.i === 1 ? 2.2 : 1.2, dash: [5, 4] });
      E.line(env, [-3 * 1, 3 * 1], [3 * 1, -3 * 1], { color: E.rgba(C.violet, q.i === 2 ? 0.9 : 0.35), width: q.i === 2 ? 2.2 : 1.2, dash: [5, 4] });
      if (q.i === 1) {
        var m = E.smooth(q.local);
        var v = [1, 1], Av = [2 * (0.4 + 0.6 * m), 2 * (0.4 + 0.6 * m)];
        E.arrow(env, [0, 0], v, { color: C.text, width: 2.8, label: 'v' });
        E.arrow(env, [0, 0], Av, { color: C.amber, width: 3.4, label: 'Av = 2v' });
        E.label(env, 'λ = 2', [2.3, 2.2], { color: C.amber, size: 13, bold: true, bg: 'rgba(11,17,32,0.75)' });
      } else if (q.i === 2) {
        E.arrow(env, [0, 0], [1, -1], { color: C.text, width: 2.8, label: 'v' });
        E.arrow(env, [0, 0], [1, -1], { color: C.violet, width: 3.4, label: 'Av = v' });
        E.label(env, 'λ = 1', [1.7, -1.35], { color: C.violet, size: 13, bold: true, bg: 'rgba(11,17,32,0.75)' });
      }
      E.matrix(env, [['1.6', '0.6'], ['0.4', '1.4']], [-2.85, 2.8], { title: 'A', cellW: 0.56, cellH: 0.44, size: 11.5 });
      tag(env, q.i === 0 ? '网格被剪切、拉伸' : q.i === 1 ? '特征方向 1：拉长 2 倍' : '特征方向 2：保持不动', 0.2, -2.7, q.i === 0 ? C.text : q.i === 1 ? C.amber : C.violet);
    }
  });

  /* 3. 对角化：换到特征基，矩阵变干净 */
  reg('diagonalize', {
    title: '对角化：换一套基，把矩阵变成对角矩阵',
    subtitle: '在特征向量组成的基下，A 只沿两个基方向分别伸缩 λ₁、λ₂，矩阵就成了对角矩阵 Λ。',
    duration: 10,
    world: [-3.4, 3.4, -3, 3.4],
    stages: [
      { t: 0, label: '标准基下，A 的网格被剪切得很复杂' },
      { t: 0.36, label: '换到特征基：网格方向正好是两条特征方向' },
      { t: 0.7, label: '在这个基下，A 只是把两个轴分别乘 2 和 1' }
    ],
    draw: function (env, t) {
      E.grid(env, { step: 1, color: 'rgba(148,163,184,0.07)' });
      E.axes(env, { ticks: false });
      var q = E.scene(t, 3);
      var A = [[1.6, 0.6], [0.4, 1.4]];
      if (q.i === 0) {
        E.gridTransform(env, A, { range: 4, color: E.rgba(C.cyan, 0.30), width: 1.2 });
        E.label(env, '标准基下：又是剪切又是拉伸', [0, -2.65], { color: C.dim, size: 12, bg: 'rgba(11,17,32,0.7)' });
      } else {
        // 特征基网格
        var e1 = [1, 1], e2 = [1, -1];
        for (var k = -3; k <= 3; k++) {
          E.line(env, [k * e1[0] - 4 * e2[0], k * e1[1] - 4 * e2[1]], [k * e1[0] + 4 * e2[0], k * e1[1] + 4 * e2[1]], { color: E.rgba(C.amber, 0.16), width: 1 });
          E.line(env, [k * e2[0] - 4 * e1[0], k * e2[1] - 4 * e1[1]], [k * e2[0] + 4 * e1[0], k * e2[1] + 4 * e1[1]], { color: E.rgba(C.violet, 0.16), width: 1 });
        }
        E.arrow(env, [0, 0], e1, { color: C.amber, width: 3, label: 'p₁', labelAt: 0.28, labelDy: 0.12 });
        E.arrow(env, [0, 0], e2, { color: C.violet, width: 3, label: 'p₂', labelAt: 0.28, labelDy: -0.12 });
        var m = q.i === 1 ? E.smooth(q.local) : 1;
        E.arrow(env, [0, 0], [2 * e1[0] * m, 2 * e1[1] * m], { color: C.amber, width: 2.2, alpha: 0.65, label: '2p₁', labelAt: 0.86 });
        E.arrow(env, [0, 0], [1 * e2[0] * m, 1 * e2[1] * m], { color: C.violet, width: 2.2, alpha: 0.65, label: '1·p₂', labelAt: 0.8 });
      }
      E.matrix(env, [['2', '0'], ['0', '1']], [-2.25, 2.45], { title: 'Λ', cellW: 0.54, cellH: 0.44, size: 12, bracket: C.amber });
      if (q.i === 2) {
        tag(env, 'A = P Λ P⁻¹', 0.2, -2.65, C.green);
        E.label(env, 'P 的列 = 特征向量；Λ 的对角线 = 特征值', [0.2, -3.2], { color: C.dim, size: 10.5 });
      }
    }
  });

  /* 4. 二次型：椭圆还是双曲线 */
  reg('quadratic', {
    title: '二次型：把“弯曲的等高线”画出来',
    subtitle: 'xᵀAx = 1 的等高线，由 A 的特征值决定：两个正特征值给椭圆，一正一负给双曲线。',
    duration: 10,
    world: [-2.2, 2.2, -2, 2],
    stages: [
      { t: 0, label: '先从单位圆 xᵀx = 1 开始' },
      { t: 0.36, label: '加入交叉项 2xy：圆被拉斜成椭圆' },
      { t: 0.7, label: '椭圆的两条主轴，就是 A 的特征向量' }
    ],
    draw: function (env, t) {
      E.grid(env, { step: 0.5, color: 'rgba(148,163,184,0.08)' });
      E.axes(env, { ticks: false });
      var A = [[2, 1], [1, 2]];
      var m = E.easeInOut(E.clamp((t - 0.10) / 0.52, 0, 1));
      var M = matLerp([[1, 0], [0, 1]], A, m);
      // 等高线
      var pts = [];
      for (var i = 0; i <= 180; i++) {
        var th = i / 180 * TAU;
        var u = [Math.cos(th), Math.sin(th)];
        var qv = M[0][0] * u[0] * u[0] + (M[0][1] + M[1][0]) * u[0] * u[1] + M[1][1] * u[1] * u[1];
        if (qv <= 1e-6) continue;
        var r = 1 / Math.sqrt(qv);
        pts.push([r * u[0], r * u[1]]);
      }
      E.poly(env, pts, { fill: C.amber, fillAlpha: 0.12, stroke: C.amber, width: 2.4 });
      // 单位圆幽灵
      E.circle(env, [0, 0], 1, { stroke: C.dim, width: 1, dash: [4, 4] });
      E.label(env, 'xᵀx = 1', [0.85, 0.85], { color: C.dim, size: 10.5 });
      if (t > 0.6) {
        var l1 = 1 / Math.sqrt(1), l2 = 1 / Math.sqrt(3);
        E.arrow(env, [0, 0], [l1 / 1.414, -l1 / 1.414], { color: C.cyan, width: 2.4, label: 'λ=1' });
        E.arrow(env, [0, 0], [l2 / 1.414, l2 / 1.414], { color: C.violet, width: 2.4, label: 'λ=3' });
        tag(env, 'xᵀAx = 1：椭圆（两个正特征值）', 0.2, -1.8, C.amber);
        E.label(env, '主轴方向 = 特征向量，半轴长度 = 1/√λ', [0.2, -2.35], { color: C.dim, size: 10.5 });
      }
    }
  });

  /* 5. 配方法：把交叉项装进完全平方 */
  reg('completeSquare', {
    title: '配方法：把交叉项“装”进完全平方',
    subtitle: 'x² + 2xy + 2y² = (x + y)² + y²。交叉项不是敌人，它只是完全平方展开后多出来的那一块。',
    duration: 9,
    world: [-3.8, 2.4, -3.4, 3.2],
    stages: [
      { t: 0, label: 'x²、2xy、2y² 分别是三块面积' },
      { t: 0.34, label: '把 x² + 2xy + y² 拼成 (x + y)²' },
      { t: 0.7, label: '还剩一个 y²：所以原式 = (x + y)² + y²' }
    ],
    draw: function (env, t) {
      var q = E.scene(t, 3);
      var x = 1.7, y = 0.9, s = x + y;
      // 大正方形
      var ox = -2.6, oy = -0.6;
      var colors = [C.amber, C.cyan, C.teal, C.violet];
      // x^2
      E.poly(env, [[ox, oy], [ox + x, oy], [ox + x, oy + x], [ox, oy + x]], { fill: C.amber, fillAlpha: 0.22, stroke: C.amber, width: 1.6 });
      E.label(env, 'x²', [ox + x / 2, oy + x / 2], { color: C.amber, size: 14, bold: true });
      // xy top
      E.poly(env, [[ox, oy + x], [ox + x, oy + x], [ox + x, oy + s], [ox, oy + s]], { fill: C.cyan, fillAlpha: 0.18, stroke: C.cyan, width: 1.4 });
      E.label(env, 'xy', [ox + x / 2, oy + x + y / 2], { color: C.cyan, size: 12, bold: true });
      // xy right
      E.poly(env, [[ox + x, oy], [ox + s, oy], [ox + s, oy + x], [ox + x, oy + x]], { fill: C.cyan, fillAlpha: 0.18, stroke: C.cyan, width: 1.4 });
      E.label(env, 'xy', [ox + x + y / 2, oy + x / 2], { color: C.cyan, size: 12, bold: true });
      // y^2
      E.poly(env, [[ox + x, oy + x], [ox + s, oy + x], [ox + s, oy + s], [ox + x, oy + s]], { fill: C.violet, fillAlpha: 0.22, stroke: C.violet, width: 1.4 });
      E.label(env, 'y²', [ox + x + y / 2, oy + x + y / 2], { color: C.violet, size: 12, bold: true });
      // 额外 y²
      E.poly(env, [[ox + s + 0.35, oy], [ox + s + 0.35 + y, oy], [ox + s + 0.35 + y, oy + y], [ox + s + 0.35, oy + y]], { fill: C.violet, fillAlpha: 0.22, stroke: C.violet, width: 1.4 });
      E.label(env, 'y²', [ox + s + 0.35 + y / 2, oy + y / 2], { color: C.violet, size: 12, bold: true });
      // 括号标注
      if (q.i >= 1) {
        E.line(env, [ox, oy + s + 0.18], [ox + s, oy + s + 0.18], { color: C.amber, width: 2 });
        E.line(env, [ox, oy + s + 0.10], [ox, oy + s + 0.26], { color: C.amber, width: 2 });
        E.line(env, [ox + s, oy + s + 0.10], [ox + s, oy + s + 0.26], { color: C.amber, width: 2 });
        E.label(env, '(x + y)²', [ox + s / 2, oy + s + 0.5], { color: C.amber, size: 14, bold: true });
        E.label(env, '还剩一个 y²', [ox + s + 0.35 + y / 2, oy - 0.38], { color: C.violet, size: 11 });
      }
      if (q.i === 2) {
        tag(env, 'x² + 2xy + 2y² = (x + y)² + y²', 0.2, -2.35, C.text);
        E.label(env, '令 u = x + y，v = y，二次型就只剩平方项', [0.2, -2.95], { color: C.green, size: 11.5 });
      }
      E.label(env, 'x', [ox + x / 2, oy - 0.35], { color: C.dim, size: 11 });
      E.label(env, 'y', [ox + x + y / 2, oy - 0.35], { color: C.dim, size: 11 });
    }
  });

  /* 6. 正定：碗还是马鞍 */
  reg('positiveDefinite', {
    title: '正定：函数图像是一个“碗”',
    subtitle: 'xᵀAx 在所有非零方向上都大于 0，图像就是开口向上的碗；一旦有方向向下，就变成马鞍。',
    duration: 10,
    world: [-3.4, 3.4, -3, 3.2],
    stages: [
      { t: 0, label: '正定：任何方向都向上，像一只碗' },
      { t: 0.4, label: '让 y² 的系数从 +1 变到 −1' },
      { t: 0.72, label: '不定：有的方向向上、有的向下，像马鞍' }
    ],
    draw: function (env, t) {
      var c = 1 - 2 * E.easeInOut(E.clamp((t - 0.25) / 0.5, 0, 1));
      var yaw = 0.5;
      E.grid(env, { step: 1, color: 'rgba(148,163,184,0.06)' });
      // 坐标轴
      var O = E.iso([0, 0, 0], yaw);
      var ax = E.iso([2.6, 0, 0], yaw), ay = E.iso([0, 2.6, 0], yaw), az = E.iso([0, 0, 2.2], yaw);
      E.line(env, O, ax, { color: C.dim, width: 1, alpha: 0.5 });
      E.line(env, O, ay, { color: C.dim, width: 1, alpha: 0.5 });
      E.line(env, O, az, { color: C.dim, width: 1, alpha: 0.5 });
      E.label(env, 'x', ax, { color: C.dim, size: 10 });
      E.label(env, 'y', ay, { color: C.dim, size: 10 });
      E.label(env, 'z', az, { color: C.dim, size: 10 });
      var N = 9, R = 1.55, zs = 0.55;
      function pt(i, j) {
        var x = -R + (2 * R) * i / (N - 1);
        var y = -R + (2 * R) * j / (N - 1);
        var z = x * x + c * y * y;
        return { p: E.iso([x, y, z * zs], yaw), z: z };
      }
      // y 方向线
      for (var i = 0; i < N; i++) {
        for (var j = 0; j < N - 1; j++) {
          var a = pt(i, j), b = pt(i, j + 1);
          E.line(env, a.p, b.p, { color: (a.z + b.z) / 2 >= 0 ? E.rgba(C.amber, 0.55) : E.rgba(C.cyan, 0.55), width: 1 });
        }
      }
      // x 方向线
      for (var j2 = 0; j2 < N; j2++) {
        for (var i2 = 0; i2 < N - 1; i2++) {
          var a2 = pt(i2, j2), b2 = pt(i2 + 1, j2);
          E.line(env, a2.p, b2.p, { color: (a2.z + b2.z) / 2 >= 0 ? E.rgba(C.amber, 0.55) : E.rgba(C.cyan, 0.55), width: 1 });
        }
      }
      if (t < 0.4) {
        tag(env, 'xᵀAx > 0（所有非零 x）⇒ 正定', 0.2, -2.65, C.amber);
        E.label(env, '碗底在原点，四周都向上', [0.2, -3.2], { color: C.dim, size: 11 });
      } else if (t > 0.6) {
        tag(env, '有正有负 ⇒ 不定（马鞍面）', 0.2, -2.65, C.cyan);
        E.label(env, '一个方向向上，另一个方向向下', [0.2, -3.2], { color: C.dim, size: 11 });
      }
    }
  });

  return api;
});
