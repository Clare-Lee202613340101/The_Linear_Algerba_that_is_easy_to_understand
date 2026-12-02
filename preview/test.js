/* Node 冒烟测试：不需要浏览器，用 Mock Canvas 2D 跑完所有动画帧。 */
const path = require('path');
const engine = require('../miniprogram/animations/engine.js');
const anims = require('../miniprogram/animations/index.js');
const data = require('../miniprogram/data/chapters.js');

function MockCtx() {}
const noop = function () {};
[
  'save', 'restore', 'clearRect', 'fillRect', 'strokeRect', 'beginPath', 'closePath',
  'moveTo', 'lineTo', 'arc', 'arcTo', 'rect', 'ellipse', 'quadraticCurveTo',
  'bezierCurveTo', 'stroke', 'fill', 'clip', 'translate', 'rotate', 'scale',
  'setLineDash', 'fillText', 'strokeText'
].forEach((m) => { MockCtx.prototype[m] = noop; });
MockCtx.prototype.measureText = function (t) { return { width: String(t).length * 7 }; };
MockCtx.prototype.createLinearGradient = function () { return { addColorStop: noop }; };
MockCtx.prototype.createRadialGradient = function () { return { addColorStop: noop }; };
MockCtx.prototype.createPattern = function () { return null; };

const ctx = new MockCtx();
let ok = 0;
const failures = [];

Object.keys(anims).forEach((key) => {
  const def = anims[key];
  try {
    if (!def.world) throw new Error('missing world');
    if (!def.duration || def.duration <= 0) throw new Error('bad duration');
    if (!Array.isArray(def.stages) || !def.stages.length) throw new Error('missing stages');
    let prev = -1;
    def.stages.forEach((s) => {
      if (typeof s.t !== 'number' || s.t < 0 || s.t > 1) throw new Error('bad stage t: ' + JSON.stringify(s));
      if (s.t < prev) throw new Error('stages not sorted: ' + JSON.stringify(s));
      prev = s.t;
    });
    for (let i = 0; i <= 40; i++) {
      const env = engine.makeEnv(ctx, 360, 300, { world: def.world });
      def.draw(env, i / 40);
    }
    ok++;
    console.log('OK   ' + key + '  ' + def.duration + 's  ' + def.stages.length + ' stages');
  } catch (e) {
    failures.push(key);
    console.log('FAIL ' + key + ': ' + e.message);
    console.log((e.stack || '').split('\n').slice(0, 4).join('\n'));
  }
});

let concepts = 0;
let animated = 0;
const missing = [];
data.chapters.forEach((c) => {
  c.concepts.forEach((p) => {
    concepts++;
    if (p.anim && p.anim.key) {
      animated++;
      if (!anims[p.anim.key]) missing.push(c.id + '/' + p.id + ' -> ' + p.anim.key);
    }
  });
});

console.log('\nANIMS registry=' + Object.keys(anims).length + ' passed=' + ok + ' failed=' + failures.length);
console.log('DATA chapters=' + data.chapters.length + ' concepts=' + concepts + ' animated=' + animated);
if (missing.length) console.log('MISSING: ' + missing.join(', '));
if (!missing.length && Object.keys(anims).length === 33 && concepts === 36 && animated === 32 && !failures.length) {
  console.log('ALL CHECKS PASSED');
} else {
  console.log('CHECKS FAILED');
  process.exitCode = 1;
}
