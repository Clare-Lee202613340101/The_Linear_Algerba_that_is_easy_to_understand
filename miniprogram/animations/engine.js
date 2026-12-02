/* 易于理解的线性代数 · Canvas 动画引擎
 * 纯函数绘制：每一帧只依赖归一化时间 t ∈ [0,1]，因此天然支持暂停、拖动、变速。
 * 同时兼容微信小程序 Canvas 2D 与浏览器 Canvas。
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.LAEngine = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var TAU = Math.PI * 2;

  var C = {
    bg0: '#0B1120',
    bg1: '#121E35',
    grid: 'rgba(148, 163, 184, 0.13)',
    gridStrong: 'rgba(148, 163, 184, 0.24)',
    axis: '#64748B',
    text: '#E2E8F0',
    dim: '#94A3B8',
    white: '#F8FAFC',
    amber: '#FBBF24',
    orange: '#FB923C',
    red: '#F87171',
    teal: '#2DD4BF',
    cyan: '#38BDF8',
    blue: '#60A5FA',
    violet: '#A78BFA',
    pink: '#F472B6',
    green: '#34D399',
    lime: '#A3E635'
  };

  var FONT = '"PingFang SC", "Microsoft YaHei", "Noto Sans SC", "Segoe UI", sans-serif';
  var MATH_FONT = '"Cambria Math", "Times New Roman", "STSong", "SimSun", serif';

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function lerp2(a, b, t) { return [lerp(a[0], b[0], t), lerp(a[1], b[1], t)]; }
  function smooth(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
  function easeOut(t) { t = clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); }
  function easeInOut(t) { t = clamp(t, 0, 1); return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function fmt(v, d) {
    d = d == null ? 2 : d;
    var s = Number(v).toFixed(d);
    s = s.replace(/\.?0+$/, '');
    return s === '-0' ? '0' : s;
  }
  function scene(t, n) {
    t = clamp(t, 0, 1);
    var i = Math.min(n - 1, Math.floor(t * n));
    return { i: i, local: (t * n) - i, n: n };
  }
  function mixHex(a, b, t) {
    function p(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
    var A = p(a), B = p(b);
    return 'rgb(' + Math.round(lerp(A[0], B[0], t)) + ',' + Math.round(lerp(A[1], B[1], t)) + ',' + Math.round(lerp(A[2], B[2], t)) + ')';
  }
  function rgba(hex, alpha) {
    if (hex.charAt(0) !== '#') return hex;
    var r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
  }
  function applyMatrix(m, p) { return [m[0] * p[0] + m[1] * p[1], m[2] * p[0] + m[3] * p[1]]; }

  function makeEnv(ctx, w, h, opts) {
    opts = opts || {};
    var world = opts.world || [-4, 4, -4, 4];
    var pad = opts.pad == null ? 0.35 : opts.pad;
    var spanX = world[1] - world[0];
    var spanY = world[3] - world[2];
    var s = Math.min(w / (spanX + pad * 2), h / (spanY + pad * 2));
    var cx = w / 2 - ((world[0] + world[1]) / 2) * s;
    var cy = h / 2 + ((world[2] + world[3]) / 2) * s;
    function X(x) { return cx + x * s; }
    function Y(y) { return cy - y * s; }
    function invX(px) { return (px - cx) / s; }
    function invY(py) { return (cy - py) / s; }
    return {
      ctx: ctx, w: w, h: h, s: s, cx: cx, cy: cy, world: world,
      X: X, Y: Y, invX: invX, invY: invY
    };
  }

  function setDash(ctx, dash) {
    if (ctx.setLineDash) ctx.setLineDash(dash || []);
  }

  function line(env, p1, p2, o) {
    o = o || {};
    var ctx = env.ctx;
    ctx.save();
    ctx.strokeStyle = o.color || C.axis;
    ctx.lineWidth = o.width || 1.5;
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    setDash(ctx, o.dash);
    ctx.beginPath();
    ctx.moveTo(env.X(p1[0]), env.Y(p1[1]));
    ctx.lineTo(env.X(p2[0]), env.Y(p2[1]));
    ctx.stroke();
    ctx.restore();
  }

  function arrow(env, from, to, o) {
    o = o || {};
    var ctx = env.ctx;
    var x1 = env.X(from[0]), y1 = env.Y(from[1]);
    var x2 = env.X(to[0]), y2 = env.Y(to[1]);
    var dx = x2 - x1, dy = y2 - y1;
    var len = Math.sqrt(dx * dx + dy * dy);
    if (len < 0.5) return;
    var ang = Math.atan2(dy, dx);
    var head = o.head == null ? clamp(env.s * 0.24, 7, 14) : o.head;
    ctx.save();
    ctx.strokeStyle = o.color || C.amber;
    ctx.fillStyle = o.color || C.amber;
    ctx.lineWidth = o.width || 2.4;
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    ctx.lineCap = 'round';
    setDash(ctx, o.dash);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    setDash(ctx, null);
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(ang - 0.44), y2 - head * Math.sin(ang - 0.44));
    ctx.lineTo(x2 - head * Math.cos(ang + 0.44), y2 - head * Math.sin(ang + 0.44));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    if (o.label) {
      var mx = o.labelAt == null ? 0.58 : o.labelAt;
      label(env, o.label, [lerp(from[0], to[0], mx) + (o.labelDx || 0), lerp(from[1], to[1], mx) + (o.labelDy || 0)], {
        color: o.color || C.amber, size: o.labelSize || 13, bold: true,
        bg: o.labelBg || 'rgba(11,17,32,0.72)', align: o.labelAlign || 'center'
      });
    }
  }

  function label(env, text, p, o) {
    o = o || {};
    var ctx = env.ctx;
    var size = o.size || 13;
    ctx.save();
    ctx.font = (o.bold ? '700 ' : '') + size + 'px ' + (o.math ? MATH_FONT : FONT);
    ctx.textAlign = o.align || 'center';
    ctx.textBaseline = o.baseline || 'middle';
    var x = env.X(p[0]), y = env.Y(p[1]);
    if (o.bg) {
      var m = ctx.measureText(String(text));
      var pw = m.width + (o.padx == null ? 10 : o.padx * 2);
      var ph = size + (o.pady == null ? 8 : o.pady * 2);
      var bx = o.align === 'left' ? x - 3 : o.align === 'right' ? x - pw + 3 : x - pw / 2;
      var by = y - ph / 2;
      roundRect(ctx, bx, by, pw, ph, 6);
      ctx.fillStyle = o.bg;
      ctx.fill();
    }
    ctx.fillStyle = o.color || C.text;
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    ctx.fillText(String(text), x, y);
    ctx.restore();
  }

  function roundRect(ctx, x, y, w, h, r) {
    r = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function badge(env, text, p, o) {
    o = o || {};
    var ctx = env.ctx;
    var size = o.size || 12;
    ctx.save();
    ctx.font = (o.bold === false ? '' : '700 ') + size + 'px ' + (o.math ? MATH_FONT : FONT);
    var m = ctx.measureText(String(text));
    var pw = m.width + 16, ph = size + 12;
    var x = env.X(p[0]) - pw / 2, y = env.Y(p[1]) - ph / 2;
    roundRect(ctx, x, y, pw, ph, 7);
    ctx.fillStyle = o.bg || 'rgba(15,23,42,0.85)';
    ctx.fill();
    if (o.stroke) { ctx.strokeStyle = o.stroke; ctx.lineWidth = 1; ctx.stroke(); }
    ctx.fillStyle = o.color || C.text;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(text), env.X(p[0]), env.Y(p[1]) + 0.5);
    ctx.restore();
  }

  function dot(env, p, o) {
    o = o || {};
    var ctx = env.ctx;
    var x = env.X(p[0]), y = env.Y(p[1]);
    var r = o.r == null ? 4.5 : o.r;
    ctx.save();
    if (o.glow) {
      ctx.beginPath();
      ctx.arc(x, y, r * 3.2, 0, TAU);
      ctx.fillStyle = rgba(o.color || C.amber, 0.12);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    if (o.fill !== false) {
      ctx.fillStyle = o.color || C.amber;
      ctx.fill();
    }
    if (o.stroke) {
      ctx.strokeStyle = o.stroke;
      ctx.lineWidth = o.strokeW || 2;
      ctx.stroke();
    }
    ctx.restore();
  }

  function poly(env, pts, o) {
    o = o || {};
    var ctx = env.ctx;
    if (!pts.length) return;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(env.X(pts[0][0]), env.Y(pts[0][1]));
    for (var i = 1; i < pts.length; i++) ctx.lineTo(env.X(pts[i][0]), env.Y(pts[i][1]));
    if (o.close !== false) ctx.closePath();
    if (o.fill) {
      ctx.globalAlpha = o.fillAlpha == null ? 0.22 : o.fillAlpha;
      ctx.fillStyle = o.fill;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    if (o.stroke) {
      ctx.strokeStyle = o.stroke;
      ctx.lineWidth = o.width || 2;
      ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
      setDash(ctx, o.dash);
      ctx.stroke();
    }
    ctx.restore();
  }

  function grid(env, o) {
    o = o || {};
    var ctx = env.ctx;
    var step = o.step || 1;
    var color = o.color || C.grid;
    var world = env.world;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = o.width || 1;
    setDash(ctx, o.dash);
    ctx.beginPath();
    for (var x = Math.ceil(world[0] / step) * step; x <= world[1]; x += step) {
      ctx.moveTo(env.X(x), env.Y(world[2]));
      ctx.lineTo(env.X(x), env.Y(world[3]));
    }
    for (var y = Math.ceil(world[2] / step) * step; y <= world[3]; y += step) {
      ctx.moveTo(env.X(world[0]), env.Y(y));
      ctx.lineTo(env.X(world[1]), env.Y(y));
    }
    ctx.stroke();
    ctx.restore();
  }

  function axes(env, o) {
    o = o || {};
    var ctx = env.ctx;
    var xAxis = o.xAxis !== false;
    var yAxis = o.yAxis !== false;
    ctx.save();
    ctx.strokeStyle = o.color || C.axis;
    ctx.lineWidth = o.width || 1.25;
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    if (xAxis) {
      ctx.beginPath();
      ctx.moveTo(env.X(env.world[0]), env.Y(0));
      ctx.lineTo(env.X(env.world[1]), env.Y(0));
      ctx.stroke();
    }
    if (yAxis) {
      ctx.beginPath();
      ctx.moveTo(env.X(0), env.Y(env.world[2]));
      ctx.lineTo(env.X(0), env.Y(env.world[3]));
      ctx.stroke();
    }
    ctx.restore();
    if (o.labels !== false) {
      label(env, o.xLabel || 'x', [env.world[1] - 0.3, 0.28], { color: C.dim, size: 12, align: 'right' });
      label(env, o.yLabel || 'y', [0.25, env.world[3] - 0.28], { color: C.dim, size: 12, align: 'left' });
    }
    if (o.ticks) {
      for (var x = Math.ceil(env.world[0]); x <= env.world[1]; x++) {
        if (x === 0) continue;
        var px = env.X(x), py = env.Y(0);
        ctx.save(); ctx.strokeStyle = C.axis; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(px, py - 3); ctx.lineTo(px, py + 3); ctx.stroke(); ctx.restore();
      }
      for (var y = Math.ceil(env.world[2]); y <= env.world[3]; y++) {
        if (y === 0) continue;
        var px2 = env.X(0), py2 = env.Y(y);
        ctx.save(); ctx.strokeStyle = C.axis; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(px2 - 3, py2); ctx.lineTo(px2 + 3, py2); ctx.stroke(); ctx.restore();
      }
    }
  }

  // 画 ax + by = c 在可视世界矩形内的线段
  function lineEq(env, a, b, c, o) {
    o = o || {};
    var w = env.world;
    var pts = [];
    function add(x, y) {
      if (x < w[0] - 1e-6 || x > w[1] + 1e-6 || y < w[2] - 1e-6 || y > w[3] + 1e-6) return;
      for (var i = 0; i < pts.length; i++) {
        if (Math.abs(pts[i][0] - x) < 1e-5 && Math.abs(pts[i][1] - y) < 1e-5) return;
      }
      pts.push([x, y]);
    }
    if (Math.abs(b) > 1e-9) {
      add(w[0], (c - a * w[0]) / b);
      add(w[1], (c - a * w[1]) / b);
    }
    if (Math.abs(a) > 1e-9) {
      add((c - b * w[2]) / a, w[2]);
      add((c - b * w[3]) / a, w[3]);
    }
    if (pts.length >= 2) line(env, pts[0], pts[1], o);
  }

  // 把整数网格用矩阵 M 变换后画出来，用来直观展示“矩阵如何扭曲空间”
  function gridTransform(env, M, o) {
    o = o || {};
    var ctx = env.ctx;
    var range = o.range == null ? 6 : o.range;
    var step = o.step || 1;
    ctx.save();
    ctx.strokeStyle = o.color || 'rgba(56,189,248,0.30)';
    ctx.lineWidth = o.width || 1;
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    setDash(ctx, o.dash);
    ctx.beginPath();
    for (var k = -range; k <= range; k += step) {
      var p1 = applyMatrix(M, [k, -range]);
      var p2 = applyMatrix(M, [k, range]);
      ctx.moveTo(env.X(p1[0]), env.Y(p1[1]));
      ctx.lineTo(env.X(p2[0]), env.Y(p2[1]));
      var p3 = applyMatrix(M, [-range, k]);
      var p4 = applyMatrix(M, [range, k]);
      ctx.moveTo(env.X(p3[0]), env.Y(p3[1]));
      ctx.lineTo(env.X(p4[0]), env.Y(p4[1]));
    }
    ctx.stroke();
    ctx.restore();
  }

  function matrix(env, rows, p, o) {
    o = o || {};
    var ctx = env.ctx;
    var m = rows.length, n = rows[0].length;
    var cw = o.cellW == null ? 0.78 : o.cellW;
    var ch = o.cellH == null ? 0.62 : o.cellH;
    var totalW = n * cw, totalH = m * ch;
    var left = p[0] - totalW / 2, top = p[1] + totalH / 2;
    var fs = o.size || Math.round(clamp(env.s * 0.36, 12, 20));
    var bracket = o.bracket || C.dim;
    var textColor = o.color || C.text;
    ctx.save();
    ctx.font = (o.bold === false ? '' : '600 ') + fs + 'px ' + (o.math === false ? FONT : MATH_FONT);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    // 矩阵底衬：避免网格线、坐标轴从数字中间穿过
    if (o.bg !== false) {
      roundRect(ctx, env.X(left) - 8, env.Y(top) - 8, totalW * env.s + 16, totalH * env.s + 16, 8);
      ctx.fillStyle = o.bg || 'rgba(11, 17, 32, 0.94)';
      ctx.fill();
      ctx.strokeStyle = o.border || 'rgba(148, 163, 184, 0.16)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    // highlight cells
    if (o.highlight) {
      var hs = o.highlight;
      var arr = hs.length ? hs : [hs];
      arr.forEach(function (h) {
        if (!h) return;
        var hx = left + h.c * cw, hy = top - (h.r + 1) * ch;
        roundRect(ctx, env.X(hx) + 2, env.Y(top - h.r * ch) + 2, cw * env.s - 4, ch * env.s - 4, 5);
        ctx.fillStyle = h.color || rgba(C.amber, 0.22);
        ctx.fill();
        if (h.stroke) { ctx.strokeStyle = h.stroke; ctx.lineWidth = 1.2; ctx.stroke(); }
      });
    }
    // cell texts
    for (var r = 0; r < m; r++) {
      for (var c = 0; c < n; c++) {
        var cx = left + (c + 0.5) * cw;
        var cy = top - (r + 0.5) * ch;
        var val = rows[r][c];
        ctx.fillStyle = (o.dimRows && o.dimRows.indexOf(r) >= 0) ? C.dim : textColor;
        ctx.globalAlpha = (o.dimCols && o.dimCols.indexOf(c) >= 0) ? 0.35 : 1;
        ctx.fillText(String(val), env.X(cx), env.Y(cy) + 1);
      }
    }
    ctx.globalAlpha = 1;
    // brackets
    var bx = left, byTop = top, byBot = top - totalH;
    var tick = Math.min(0.16, cw * 0.22);
    ctx.strokeStyle = bracket;
    ctx.lineWidth = o.bracketWidth || 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(env.X(bx + tick), env.Y(byTop));
    ctx.lineTo(env.X(bx), env.Y(byTop));
    ctx.lineTo(env.X(bx), env.Y(byBot));
    ctx.lineTo(env.X(bx + tick), env.Y(byBot));
    ctx.moveTo(env.X(bx + totalW - tick), env.Y(byTop));
    ctx.lineTo(env.X(bx + totalW), env.Y(byTop));
    ctx.lineTo(env.X(bx + totalW), env.Y(byBot));
    ctx.lineTo(env.X(bx + totalW - tick), env.Y(byBot));
    ctx.stroke();
    if (o.title) {
      label(env, o.title, [p[0], byTop + 0.42], { color: o.titleColor || C.dim, size: o.titleSize || 11, bold: true });
    }
    ctx.restore();
  }

  function arc(env, radius, a0, a1, o) {
    o = o || {};
    var ctx = env.ctx;
    ctx.save();
    ctx.strokeStyle = o.color || C.amber;
    ctx.lineWidth = o.width || 1.8;
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    setDash(ctx, o.dash);
    ctx.beginPath();
    ctx.arc(env.X(0), env.Y(0), radius * env.s, -a1, -a0, a1 > a0);
    ctx.stroke();
    ctx.restore();
  }

  function circle(env, center, r, o) {
    o = o || {};
    var ctx = env.ctx;
    ctx.save();
    ctx.beginPath();
    ctx.arc(env.X(center[0]), env.Y(center[1]), r * env.s, 0, TAU);
    if (o.fill) { ctx.globalAlpha = o.fillAlpha == null ? 0.18 : o.fillAlpha; ctx.fillStyle = o.fill; ctx.fill(); ctx.globalAlpha = 1; }
    if (o.stroke) { ctx.strokeStyle = o.stroke; ctx.lineWidth = o.width || 1.5; setDash(ctx, o.dash); ctx.stroke(); }
    ctx.restore();
  }

  // 简易等轴测投影：x/y 水平，z 向上
  function iso(p, yaw) {
    yaw = yaw || 0;
    var ca = Math.cos(yaw), sa = Math.sin(yaw);
    var x = p[0] * ca - p[1] * sa;
    var y = p[0] * sa + p[1] * ca;
    return [x * 0.92, -p[2] * 0.88 + y * 0.52];
  }

  function box3(env, origin, vecs, o) {
    o = o || {};
    var yaw = o.yaw || 0;
    var O = iso(origin, yaw);
    var A = iso([origin[0] + vecs[0][0], origin[1] + vecs[0][1], origin[2] + vecs[0][2]], yaw);
    var B = iso([origin[0] + vecs[1][0], origin[1] + vecs[1][1], origin[2] + vecs[1][2]], yaw);
    var D = iso([origin[0] + vecs[2][0], origin[1] + vecs[2][1], origin[2] + vecs[2][2]], yaw);
    var AB = iso([A[0] + B[0] - O[0], A[1] + B[1] - O[1], 0], 0);
    // use screen-space sums instead of re-projecting world sums
    var ABp = [A[0] + B[0] - O[0], A[1] + B[1] - O[1]];
    var ADp = [A[0] + D[0] - O[0], A[1] + D[1] - O[1]];
    var BDp = [B[0] + D[0] - O[0], B[1] + D[1] - O[1]];
    var ABD = [A[0] + B[0] + D[0] - 2 * O[0], A[1] + B[1] + D[1] - 2 * O[1]];
    var faces = [
      { pts: [O, A, ABp, B], alpha: 0.10, color: o.color || C.cyan },
      { pts: [O, A, ADp, D], alpha: 0.14, color: o.color || C.cyan },
      { pts: [O, B, BDp, D], alpha: 0.08, color: o.color || C.cyan },
      { pts: [A, ABp, ABD, ADp], alpha: 0.16, color: o.color || C.cyan },
      { pts: [B, ABp, ABD, BDp], alpha: 0.12, color: o.color || C.cyan },
      { pts: [D, ADp, ABD, BDp], alpha: 0.20, color: o.color || C.cyan }
    ];
    var ctx = env.ctx;
    ctx.save();
    faces.forEach(function (f) {
      ctx.beginPath();
      ctx.moveTo(env.X(f.pts[0][0]), env.Y(f.pts[0][1]));
      for (var i = 1; i < f.pts.length; i++) ctx.lineTo(env.X(f.pts[i][0]), env.Y(f.pts[i][1]));
      ctx.closePath();
      ctx.fillStyle = f.color;
      ctx.globalAlpha = f.alpha;
      ctx.fill();
      ctx.globalAlpha = 1;
    });
    // edges
    [[O, A], [O, B], [O, D], [A, ABp], [A, ADp], [B, ABp], [B, BDp], [D, ADp], [D, BDp], [ABp, ABD], [ADp, ABD], [BDp, ABD]].forEach(function (e) {
      line(env, e[0], e[1], { color: o.edge || C.cyan, width: o.width || 1.5, alpha: o.edgeAlpha == null ? 0.75 : o.edgeAlpha });
    });
    // basis arrows
    if (o.arrows !== false) {
      arrow(env, O, A, { color: o.arrowA || C.amber, width: 2.8, label: o.labelA || 'a', labelBg: 'rgba(11,17,32,0.7)' });
      arrow(env, O, B, { color: o.arrowB || C.teal, width: 2.8, label: o.labelB || 'b', labelBg: 'rgba(11,17,32,0.7)' });
      arrow(env, O, D, { color: o.arrowD || C.pink, width: 2.8, label: o.labelD || 'c', labelBg: 'rgba(11,17,32,0.7)' });
    }
    ctx.restore();
  }

  function createPlayer(cfg) {
    var canvas = cfg.canvas;
    var ctx = cfg.ctx;
    var w = cfg.width;
    var h = cfg.height;
    var duration = cfg.duration || 10;
    var loop = !!cfg.loop;
    var draw = cfg.draw;
    var world = cfg.world;
    var requestFrame = cfg.requestFrame || (typeof requestAnimationFrame === 'function' ? requestAnimationFrame : function (fn) { return setTimeout(function () { fn(Date.now()); }, 16); });
    var cancelFrame = cfg.cancelFrame || (typeof cancelAnimationFrame === 'function' ? cancelAnimationFrame : clearTimeout);
    var onProgress = cfg.onProgress;
    var t = 0, playing = false, speed = 1, raf = null, last = 0, destroyed = false;

    function render() {
      if (destroyed) return;
      ctx.save();
      ctx.clearRect(0, 0, w, h);
      var g = ctx.createLinearGradient(0, 0, w * 0.4, h);
      g.addColorStop(0, C.bg0);
      g.addColorStop(1, C.bg1);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      // 轻微的径向光晕
      var rg = ctx.createRadialGradient(w * 0.5, h * 0.42, 0, w * 0.5, h * 0.42, Math.max(w, h) * 0.7);
      rg.addColorStop(0, 'rgba(56,189,248,0.06)');
      rg.addColorStop(1, 'rgba(56,189,248,0)');
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, w, h);
      var env = makeEnv(ctx, w, h, { world: world });
      try {
        draw(env, t);
      } catch (e) {
        // 防止某一帧异常导致整个页面白屏
        if (typeof console !== 'undefined') console.error('animation error', e);
      }
      ctx.restore();
      if (onProgress) onProgress(t, playing);
    }

    function frame(now) {
      if (!playing || destroyed) return;
      now = now || Date.now();
      if (!last) last = now;
      var dt = (now - last) / 1000;
      last = now;
      if (dt > 0.08) dt = 0.08;
      t += (dt / duration) * speed;
      if (t >= 1) {
        if (loop) t = 0;
        else { t = 1; playing = false; }
      }
      render();
      if (playing) raf = requestFrame(frame);
      else raf = null;
    }

    function play() {
      if (destroyed) return;
      if (t >= 1 && !loop) t = 0;
      if (playing) return;
      playing = true;
      last = 0;
      raf = requestFrame(frame);
      render();
    }

    function pause() {
      playing = false;
      if (raf && cancelFrame) cancelFrame(raf);
      raf = null;
      render();
    }

    function toggle() {
      if (playing) pause(); else play();
    }

    function seek(v) {
      t = clamp(v, 0, 1);
      render();
    }

    function setSpeed(v) {
      speed = v;
    }

    function replay() {
      t = 0;
      playing = false;
      if (raf && cancelFrame) cancelFrame(raf);
      raf = null;
      play();
    }

    function destroy() {
      destroyed = true;
      playing = false;
      if (raf && cancelFrame) cancelFrame(raf);
      raf = null;
    }

    render();
    return {
      play: play, pause: pause, toggle: toggle, seek: seek, replay: replay,
      setSpeed: setSpeed, render: render, destroy: destroy,
      state: function () { return { t: t, playing: playing, speed: speed }; },
      duration: duration
    };
  }

  return {
    TAU: TAU, C: C, FONT: FONT, MATH_FONT: MATH_FONT,
    clamp: clamp, lerp: lerp, lerp2: lerp2, smooth: smooth, easeOut: easeOut, easeInOut: easeInOut,
    fmt: fmt, scene: scene, mixHex: mixHex, rgba: rgba, applyMatrix: applyMatrix,
    makeEnv: makeEnv, line: line, arrow: arrow, label: label, badge: badge, dot: dot,
    poly: poly, grid: grid, axes: axes, lineEq: lineEq, gridTransform: gridTransform,
    matrix: matrix, arc: arc, circle: circle,
    roundRect: roundRect, iso: iso, box3: box3, createPlayer: createPlayer
  };
});
