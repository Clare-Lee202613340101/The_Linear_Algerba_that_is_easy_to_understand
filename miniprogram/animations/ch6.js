/* 第六章 线性空间与线性变换 · 动画 */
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
  function matLerp(A, B, t) {
    return [[E.lerp(A[0][0], B[0][0], t), E.lerp(A[0][1], B[0][1], t)],
      [E.lerp(A[1][0], B[1][0], t), E.lerp(A[1][1], B[1][1], t)]];
  }
  function xf(M, p) { return E.applyMatrix([M[0][0], M[0][1], M[1][0], M[1][1]], p); }

  /* 1. 坐标：系数才是“门牌号” */
  reg('coordinates', {
    title: '坐标：一组系数，而不是一个位置',
    subtitle: '选定基 b₁、b₂ 后，向量 P = 2b₁ + 1b₂ 的坐标就是 (2, 1)；坐标是“配方比例”，不是绝对位置。',
    duration: 9,
    world: [-1, 4.6, -1, 4.4],
    stages: [
      { t: 0, label: 'b₁、b₂ 是一组基，先画出它们的网格' },
      { t: 0.38, label: 'P = 2b₁ + 1b₂：沿 b₁ 走 2 格，再沿 b₂ 走 1 格' },
      { t: 0.7, label: '在基 B 下，P 的坐标是 (2, 1)ᵀ' }
    ],
    draw: function (env, t) {
      E.grid(env, { step: 1, color: 'rgba(148,163,184,0.08)' });
      E.axes(env, { ticks: false });
      var b1 = [1.6, 0.3], b2 = [0.3, 1.4];
      var q = E.scene(t, 3);
      for (var k = -3; k <= 4; k++) {
        E.line(env, [k * b1[0] - 5 * b2[0], k * b1[1] - 5 * b2[1]], [k * b1[0] + 5 * b2[0], k * b1[1] + 5 * b2[1]], { color: E.rgba(C.cyan, 0.12), width: 1 });
        E.line(env, [k * b2[0] - 5 * b1[0], k * b2[1] - 5 * b1[1]], [k * b2[0] + 5 * b1[0], k * b2[1] + 5 * b1[1]], { color: E.rgba(C.cyan, 0.12), width: 1 });
      }
      E.arrow(env, [0, 0], b1, { color: C.amber, width: 3, label: 'b₁' });
      E.arrow(env, [0, 0], b2, { color: C.teal, width: 3, label: 'b₂' });
      var p = [2 * b1[0] + b2[0], 2 * b1[1] + b2[1]];
      var m = q.i === 0 ? 0 : q.i === 1 ? E.smooth(q.local) : 1;
      if (q.i >= 1) {
        E.arrow(env, [0, 0], [2 * b1[0] * m, 2 * b1[1] * m], { color: C.amber, width: 2.4, alpha: 0.75, label: '2b₁' });
        E.arrow(env, [2 * b1[0] * m, 2 * b1[1] * m], [2 * b1[0] * m + b2[0] * m, 2 * b1[1] * m + b2[1] * m], { color: C.teal, width: 2.4, alpha: 0.75, label: '1b₂' });
        E.dot(env, p, { color: C.pink, r: 5.5, glow: true });
        E.label(env, 'P', [p[0] + 0.3, p[1] + 0.35], { color: C.pink, size: 13, bold: true });
      }
      if (q.i === 2) {
        E.matrix(env, [['2'], ['1']], [3.45, 2.35], { title: '[P]_B', cellW: 0.5, cellH: 0.46, size: 12, bracket: C.pink });
        tag(env, 'P = 2b₁ + 1b₂', 0.2, -2.5, C.pink);
        E.label(env, '标准坐标是 (' + E.fmt(p[0], 1) + ', ' + E.fmt(p[1], 1) + ')，B 坐标是 (2, 1)', [0.2, -3.05], { color: C.dim, size: 10.5 });
      }
    }
  });

  /* 2. 基变换：同一向量，两套坐标 */
  reg('basisChange', {
    title: '基变换：同一个向量，换一套坐标',
    subtitle: '从基 B 换到基 C，只需乘一个过渡矩阵 P；向量本身没有变，变的只是“怎么读它的坐标”。',
    duration: 10,
    world: [-1, 4.6, -1, 4.2],
    stages: [
      { t: 0, label: '标准基 E 下，v = (2, 2)' },
      { t: 0.36, label: '换到基 C：c₁ = (1.5, 0.5)，c₂ = (0.5, 1.5)' },
      { t: 0.7, label: '同一个 v，在 C 下的坐标是 (1, 1)' }
    ],
    draw: function (env, t) {
      E.grid(env, { step: 1, color: 'rgba(148,163,184,0.08)' });
      E.axes(env, { ticks: false });
      var q = E.scene(t, 3);
      var c1 = [1.5, 0.5], c2 = [0.5, 1.5];
      var v = [2, 2];
      if (q.i === 0) {
        E.arrow(env, [0, 0], [1, 0], { color: C.dim, width: 2, label: 'e₁' });
        E.arrow(env, [0, 0], [0, 1], { color: C.dim, width: 2, label: 'e₂' });
        E.arrow(env, [0, 0], v, { color: C.pink, width: 3.4, label: 'v' });
        E.dot(env, v, { color: C.pink, r: 5, glow: true });
        tag(env, '标准坐标：[v]_E = (2, 2)ᵀ', 0.2, -2.55, C.pink);
      } else {
        for (var k = -2; k <= 4; k++) {
          E.line(env, [k * c1[0] - 4 * c2[0], k * c1[1] - 4 * c2[1]], [k * c1[0] + 4 * c2[0], k * c1[1] + 4 * c2[1]], { color: E.rgba(C.teal, 0.18), width: 1 });
          E.line(env, [k * c2[0] - 4 * c1[0], k * c2[1] - 4 * c1[1]], [k * c2[0] + 4 * c1[0], k * c2[1] + 4 * c1[1]], { color: E.rgba(C.teal, 0.18), width: 1 });
        }
        E.arrow(env, [0, 0], c1, { color: C.amber, width: 3, label: 'c₁' });
        E.arrow(env, [0, 0], c2, { color: C.cyan, width: 3, label: 'c₂' });
        var m = q.i === 1 ? E.smooth(q.local) : 1;
        E.arrow(env, [0, 0], [c1[0] * m, c1[1] * m], { color: C.amber, width: 2.2, alpha: 0.7 });
        E.arrow(env, [c1[0] * m, c1[1] * m], [c1[0] * m + c2[0] * m, c1[1] * m + c2[1] * m], { color: C.cyan, width: 2.2, alpha: 0.7 });
        E.arrow(env, [0, 0], v, { color: C.pink, width: 3.4, label: 'v' });
        E.dot(env, v, { color: C.pink, r: 5, glow: true });
      }
      if (q.i === 2) {
        E.matrix(env, [['1.5', '0.5'], ['0.5', '1.5']], [2.9, 2.65], { title: 'P', cellW: 0.5, cellH: 0.42, size: 11.5, bracket: C.teal });
        E.label(env, 'P·(1, 1)ᵀ = (2, 2)ᵀ', [2.9, -0.35], { color: C.teal, size: 11.5, bold: true, bg: 'rgba(11,17,32,0.72)' });
        tag(env, '换基：v = P [v]_C', 0.2, -2.5, C.teal);
        E.label(env, '同一条粉色箭头，两套“门牌号”', [0.2, -3.05], { color: C.dim, size: 10.5 });
      }
    }
  });

  /* 3. 线性变换：保持加法与数乘 */
  reg('linearTransform', {
    title: '线性变换：直线还是直线，原点不动',
    subtitle: '线性变换保持加法与数乘：原点固定、直线映射成直线、中点映射成中点、平行线仍平行。',
    duration: 9,
    world: [-4, 4, -3.2, 3.4],
    stages: [
      { t: 0, label: '原图：房子和一条红色线段' },
      { t: 0.4, label: '施加 A：房子被拉斜，但直线仍然是直线' },
      { t: 0.7, label: '原点不动，中点仍是中点，网格仍平行' }
    ],
    draw: function (env, t) {
      E.grid(env, { step: 1, color: 'rgba(148,163,184,0.08)' });
      E.axes(env, { ticks: false });
      var A = [[1.2, -0.5], [0.4, 1.1]];
      var m = E.easeInOut(E.clamp((t - 0.12) / 0.55, 0, 1));
      var M = matLerp([[1, 0], [0, 1]], A, m);
      E.gridTransform(env, M, { range: 4, color: E.rgba(C.cyan, 0.22), width: 1 });
      var house = [[-1.8, -1], [0.2, -1], [0.2, 0.4], [-0.8, 1.2], [-1.8, 0.4]];
      var pts = house.map(function (p) { return xf(M, p); });
      E.poly(env, pts, { fill: C.amber, fillAlpha: 0.15, stroke: C.amber, width: 2 });
      // 红色线段
      var p = [-2.2, -0.6], q = [1.2, 1.4];
      E.line(env, xf(M, p), xf(M, q), { color: C.red, width: 3 });
      E.dot(env, xf(M, p), { color: C.red, r: 4 });
      E.dot(env, xf(M, q), { color: C.red, r: 4 });
      E.dot(env, xf(M, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]), { color: C.pink, r: 4.5, glow: true });
      E.dot(env, [0, 0], { color: C.text, r: 4 });
      E.label(env, 'O 不动', [0.35, -0.35], { color: C.text, size: 10.5 });
      if (t > 0.62) {
        tag(env, '直线 → 直线，中点 → 中点', 0.2, -2.55, C.red);
        E.label(env, '原点固定 · 保持加法与数乘 · 平行线仍平行', [0.2, -3.1], { color: C.dim, size: 10.5 });
      }
    }
  });

  /* 4. 线性变换的矩阵表示 */
  reg('matrixRepresentation', {
    title: '矩阵表示：列就是基向量的“去往”',
    subtitle: '想知道 A 对任意向量做什么，只需看它把 e₁、e₂ 送到哪里；矩阵的两列，就是 Ae₁、Ae₂。',
    duration: 10,
    world: [-1, 4.8, -1, 4.2],
    stages: [
      { t: 0, label: '标准基 e₁、e₂' },
      { t: 0.34, label: 'A 把 e₁、e₂ 送到两列 a₁、a₂' },
      { t: 0.68, label: 'x = 1.5e₁ + 1e₂ ⇒ Ax = 1.5a₁ + 1a₂' }
    ],
    draw: function (env, t) {
      E.grid(env, { step: 1, color: 'rgba(148,163,184,0.08)' });
      E.axes(env, { ticks: false });
      var q = E.scene(t, 3);
      var A = [[1.4, 0.7], [0.3, 1.2]];
      var a1 = [1.4, 0.3], a2 = [0.7, 1.2];
      E.arrow(env, [0, 0], [1, 0], { color: C.dim, width: 2, label: 'e₁' });
      E.arrow(env, [0, 0], [0, 1], { color: C.dim, width: 2, label: 'e₂' });
      if (q.i >= 1) {
        E.arrow(env, [0, 0], a1, { color: C.amber, width: 3, label: 'a₁ = Ae₁' });
        E.arrow(env, [0, 0], a2, { color: C.teal, width: 3, label: 'a₂ = Ae₂' });
      }
      if (q.i === 2) {
        var x = [1.5, 1];
        var Ax = [x[0] * a1[0] + x[1] * a2[0], x[0] * a1[1] + x[1] * a2[1]];
        E.arrow(env, [0, 0], x, { color: C.dim, width: 2.2, label: 'x', dash: [5, 4] });
        E.arrow(env, [0, 0], [a1[0] * x[0], a1[1] * x[0]], { color: C.amber, width: 2.6, label: '1.5a₁' });
        E.arrow(env, [a1[0] * x[0], a1[1] * x[0]], Ax, { color: C.teal, width: 2.6, label: '1a₂' });
        E.arrow(env, [0, 0], Ax, { color: C.pink, width: 3.6, label: 'Ax' });
        E.dot(env, Ax, { color: C.pink, r: 5, glow: true });
      }
      E.matrix(env, [['1.4', '0.7'], ['0.3', '1.2']], [3.75, 3.2], {
        title: 'A', cellW: 0.56, cellH: 0.44, size: 11.5,
        highlight: [{ r: 0, c: 0, color: E.rgba(C.amber, 0.16) }, { r: 1, c: 0, color: E.rgba(C.amber, 0.16) },
          { r: 0, c: 1, color: E.rgba(C.teal, 0.16) }, { r: 1, c: 1, color: E.rgba(C.teal, 0.16) }]
      });
      tag(env, q.i === 0 ? '先记住基向量' : q.i === 1 ? '矩阵的列 = 基向量的像' : 'Ax = x₁a₁ + x₂a₂', 2.45, -0.55, q.i === 2 ? C.pink : C.text);
    }
  });

  return api;
});
