/* 第二章 矩阵及其运算 · 动画 */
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
  function matMul(A, B) {
    return [[A[0][0] * B[0][0] + A[0][1] * B[1][0], A[0][0] * B[0][1] + A[0][1] * B[1][1]],
      [A[1][0] * B[0][0] + A[1][1] * B[1][0], A[1][0] * B[0][1] + A[1][1] * B[1][1]]];
  }
  function matLerp(A, B, t) {
    return [[E.lerp(A[0][0], B[0][0], t), E.lerp(A[0][1], B[0][1], t)],
      [E.lerp(A[1][0], B[1][0], t), E.lerp(A[1][1], B[1][1], t)]];
  }
  function house() {
    return [[-1, -1], [1, -1], [1, 0.6], [0, 1.4], [-1, 0.6]];
  }
  function xf(M, p) { return E.applyMatrix([M[0][0], M[0][1], M[1][0], M[1][1]], p); }

  /* 1. 矩阵就是空间变换 */
  reg('matrixTransform', {
    title: '矩阵：给空间做一次变换',
    subtitle: '把矩阵的列看作新的基向量：整个平面被拉伸、旋转、剪切，网格线仍然保持平行。',
    duration: 9,
    world: [-4.2, 4.2, -3.4, 3.4],
    stages: [
      { t: 0, label: '原来的整数网格，e₁、e₂ 是标准基' },
      { t: 0.35, label: '矩阵的两列，告诉我们 e₁、e₂ 被送到哪里' },
      { t: 0.7, label: '所有网格一起动：平行线仍然平行，原点不动' }
    ],
    draw: function (env, t) {
      var A = [[1.2, -0.6], [0.5, 1.4]];
      E.grid(env, { step: 1, color: 'rgba(148,163,184,0.09)' });
      E.axes(env, { ticks: false });
      var m = E.easeInOut(E.clamp((t - 0.12) / 0.55, 0, 1));
      var M = matLerp([[1, 0], [0, 1]], A, m);
      E.gridTransform(env, M, { range: 5, color: E.rgba(C.cyan, 0.30), width: 1 });
      // 原网格幽灵
      E.gridTransform(env, [[1, 0], [0, 1]], { range: 5, color: 'rgba(148,163,184,0.10)', width: 1, dash: [3, 4] });
      var e1 = xf(M, [1, 0]), e2 = xf(M, [0, 1]);
      var sq = [xf(M, [0, 0]), e1, xf(M, [1, 1]), e2];
      E.poly(env, sq, { fill: C.amber, fillAlpha: 0.16, stroke: C.amber, width: 2 });
      E.arrow(env, [0, 0], e1, { color: C.cyan, width: 3, label: 'Ae₁', labelBg: 'rgba(11,17,32,0.72)' });
      E.arrow(env, [0, 0], e2, { color: C.violet, width: 3, label: 'Ae₂', labelBg: 'rgba(11,17,32,0.72)' });
      E.dot(env, [0, 0], { color: C.text, r: 3 });
      E.matrix(env, [['1.2', '−0.6'], ['0.5', '1.4']], [-3.15, 3.05], {
        title: 'A', cellW: 0.62, cellH: 0.5, size: 13,
        highlight: [{ r: 0, c: 0, color: E.rgba(C.cyan, 0.16) }, { r: 1, c: 0, color: E.rgba(C.cyan, 0.16) },
          { r: 0, c: 1, color: E.rgba(C.violet, 0.16) }, { r: 1, c: 1, color: E.rgba(C.violet, 0.16) }]
      });
      tag(env, 'det A = ' + E.fmt(1.2 * 1.4 - (-0.6) * 0.5, 2) + '  ≠ 0', 2.95, -2.55, C.teal);
      E.label(env, '矩阵 = 把“标准网格”换成“新网格”', [0.4, -3.05], { color: C.dim, size: 11 });
    }
  });

  /* 2. 矩阵乘法 = 复合变换 */
  reg('matrixMultiply', {
    title: '矩阵乘法：先 B 后 A',
    subtitle: 'AB 不是“A 乘 B 的数字游戏”，而是“先做 B 变换，再做 A 变换”。顺序不能换。',
    duration: 11,
    world: [-4.2, 4.2, -3.4, 3.6],
    stages: [
      { t: 0, label: '原来的小房子，放在标准网格上' },
      { t: 0.34, label: '先作用 B：横向拉长、纵向压扁' },
      { t: 0.68, label: '再作用 A：整体旋转 30°；合起来就是 AB' }
    ],
    draw: function (env, t) {
      var A = [[0.866, -0.5], [0.5, 0.866]];
      var B = [[1.6, 0], [0, 0.7]];
      var AB = matMul(A, B);
      var q = E.scene(t, 3);
      var m1 = q.i === 0 ? 0 : q.i === 1 ? E.smooth(q.local) : 1;
      var m2 = q.i === 2 ? E.smooth(q.local) : 0;
      var M = q.i <= 1 ? matLerp([[1, 0], [0, 1]], B, m1) : matLerp(B, AB, m2);
      E.grid(env, { step: 1, color: 'rgba(148,163,184,0.08)' });
      E.axes(env, { ticks: false });
      E.gridTransform(env, M, { range: 5, color: E.rgba(C.teal, 0.28), width: 1 });
      var pts = house().map(function (p) { return xf(M, p); });
      E.poly(env, pts, { fill: C.amber, fillAlpha: 0.18, stroke: C.amber, width: 2.2 });
      E.label(env, '小房子', [xf(M, [0, 0])[0], xf(M, [0, 0])[1]], { color: C.bg0, size: 10, bold: true });
      // 三个小矩阵
      E.matrix(env, [['1.6', '0'], ['0', '0.7']], [-2.65, 3.0], { title: 'B', cellW: 0.58, cellH: 0.46, size: 12, bracket: C.teal });
      E.label(env, '×', [-1.35, 3.0], { color: C.dim, size: 14 });
      E.matrix(env, [['0.87', '−0.5'], ['0.5', '0.87']], [-0.35, 3.0], { title: 'A', cellW: 0.58, cellH: 0.46, size: 12, bracket: C.violet });
      E.label(env, '=', [0.95, 3.0], { color: C.dim, size: 14 });
      E.matrix(env, [['1.39', '−0.35'], ['0.8', '0.61']], [2.25, 3.0], { title: 'AB', cellW: 0.58, cellH: 0.46, size: 12, bracket: C.amber });
      tag(env, q.i === 0 ? '恒等变换' : q.i === 1 ? '已经做了 B' : 'AB = A(Bx)：先 B 后 A', 0.1, -2.8, q.i === 2 ? C.amber : C.text);
    }
  });

  /* 3. 逆矩阵 = 撤销键 */
  reg('inverse', {
    title: '逆矩阵：把变换撤销掉',
    subtitle: 'A 把空间变过去，A⁻¹ 再把它变回来；只有 det A ≠ 0（空间没有被压扁）时才存在。',
    duration: 10,
    world: [-3.6, 3.6, -3.2, 3.9],
    stages: [
      { t: 0, label: '原来的小房子和网格' },
      { t: 0.3, label: 'A 把房子拉斜、压扁一点' },
      { t: 0.62, label: 'A⁻¹ 再作用：一切回到原样，A⁻¹A = I' }
    ],
    draw: function (env, t) {
      var A = [[1.3, 0.6], [0.2, 1.2]];
      var inv = [[1.2 / 1.44, -0.6 / 1.44], [-0.2 / 1.44, 1.3 / 1.44]];
      E.grid(env, { step: 1, color: 'rgba(148,163,184,0.08)' });
      E.axes(env, { ticks: false });
      var m = t < 0.3 ? E.easeOut(t / 0.3) : t < 0.62 ? 1 : 1 - E.easeInOut((t - 0.62) / 0.3);
      var M = matLerp([[1, 0], [0, 1]], A, m);
      E.gridTransform(env, M, { range: 4, color: E.rgba(C.cyan, 0.25), width: 1 });
      var pts = house().map(function (p) { return xf(M, p); });
      E.poly(env, pts, { fill: C.amber, fillAlpha: 0.17, stroke: C.amber, width: 2.2 });
      E.arrow(env, [0, 0], xf(M, [1, 0]), { color: C.cyan, width: 2.6 });
      E.arrow(env, [0, 0], xf(M, [0, 1]), { color: C.violet, width: 2.6 });
      E.matrix(env, [['1.3', '0.6'], ['0.2', '1.2']], [-2.35, 2.7], { title: 'A', cellW: 0.58, cellH: 0.46, size: 12 });
      E.matrix(env, [['0.83', '−0.42'], ['−0.14', '0.9']], [-0.85, 2.7], { title: 'A⁻¹', cellW: 0.58, cellH: 0.46, size: 12, bracket: C.teal });
      E.badge(env, 'A⁻¹A = I', [2.2, 2.7], { color: C.green, size: 12 });
      tag(env, t < 0.62 ? '正在施加 A' : '正在施加 A⁻¹：撤销', 0.1, -2.6, t < 0.62 ? C.amber : C.teal);
      E.label(env, 'det A = 1.44 ≠ 0，所以逆矩阵存在', [0.1, -3.15], { color: C.dim, size: 11 });
    }
  });

  /* 4. 克拉默法则：交点的坐标 */
  reg('cramer', {
    title: '克拉默法则：用行列式直接写出解',
    subtitle: '两条直线的交点坐标，可以写成两个行列式的比值：x = D₁/D，y = D₂/D。',
    duration: 10,
    world: [-3.5, 5.2, -1.4, 4.6],
    stages: [
      { t: 0, label: '两个方程就是两条直线，交点是唯一解 (1, 2)' },
      { t: 0.42, label: '把常数列换进对应列，得到 D₁、D₂' },
      { t: 0.74, label: 'x = 5/5 = 1，y = 10/5 = 2' }
    ],
    draw: function (env, t) {
      E.grid(env, { step: 1 });
      E.axes(env, { ticks: true });
      E.lineEq(env, 2, 1, 4, { color: C.cyan, width: 2.2 });
      E.lineEq(env, 1, 3, 7, { color: C.violet, width: 2.2 });
      E.label(env, '2x + y = 4', [3.6, 2.9], { color: C.cyan, size: 11, bg: 'rgba(11,17,32,0.7)' });
      E.label(env, 'x + 3y = 7', [4.2, 0.7], { color: C.violet, size: 11, bg: 'rgba(11,17,32,0.7)' });
      E.dot(env, [1, 2], { color: C.amber, r: 6, glow: true });
      E.label(env, '(1, 2)', [1.45, 2.35], { color: C.amber, size: 13, bold: true, bg: 'rgba(11,17,32,0.8)' });
      if (t > 0.36) {
        var a = 0.55;
        E.matrix(env, [['2', '1'], ['1', '3']], [-2.6, -0.5], { title: 'D = 5', cellW: 0.52, cellH: 0.42, size: 11.5, bracket: C.text });
        E.matrix(env, [['4', '1'], ['7', '3']], [-0.55, -0.5], { title: 'D₁ = 5', cellW: 0.52, cellH: 0.42, size: 11.5, bracket: C.cyan });
        E.matrix(env, [['2', '4'], ['1', '7']], [1.5, -0.5], { title: 'D₂ = 10', cellW: 0.52, cellH: 0.42, size: 11.5, bracket: C.violet });
        E.label(env, 'x = D₁/D = 1', [3.55, -0.3], { color: C.cyan, size: 12, bold: true });
        E.label(env, 'y = D₂/D = 2', [3.55, -0.85], { color: C.violet, size: 12, bold: true });
      }
      if (t > 0.72) tag(env, 'D ≠ 0 ⇔ 两条直线不平行 ⇔ 唯一解', 0.2, -2.55, C.amber);
    }
  });

  return api;
});
