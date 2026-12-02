var app = getApp();
var E = require('../../animations/engine.js');
var anims = require('../../animations/index.js');
var canvasUtil = require('../../utils/canvas.js');

function formatTime(sec) {
  sec = Math.max(0, Math.round(sec));
  var m = Math.floor(sec / 60);
  var s = sec % 60;
  return m + ':' + (s < 10 ? '0' : '') + s;
}

Page({
  data: {
    concept: null,
    chapter: null,
    section: null,
    def: null,
    stages: [],
    stageIndex: 0,
    stageLabel: '',
    progress: 0,
    playing: false,
    speed: 1,
    duration: 0,
    timeText: '0:00',
    speeds: [0.5, 1, 1.5, 2],
    ready: false,
    canvasError: false
  },

  onLoad: function (options) {
    this.conceptId = options && options.id;
    this.load();
  },

  onReady: function () {
    if (this.data.def) this.initCanvas();
  },

  onHide: function () {
    if (this.player) this.player.pause();
  },

  onUnload: function () {
    if (this.player) this.player.destroy();
    this.player = null;
  },

  load: function () {
    var chapters = app.globalData.chapters;
    var chapter = null;
    var concept = null;
    for (var i = 0; i < chapters.length; i++) {
      for (var j = 0; j < chapters[i].concepts.length; j++) {
        if (chapters[i].concepts[j].id === this.conceptId) {
          chapter = chapters[i];
          concept = chapters[i].concepts[j];
        }
      }
    }
    if (!concept || !concept.anim || !anims[concept.anim.key]) {
      wx.showToast({ title: '这个动画还没有准备好', icon: 'none' });
      return;
    }
    var def = anims[concept.anim.key];
    var section = null;
    for (var s = 0; s < chapter.sections.length; s++) {
      if (chapter.sections[s].id === concept.section) section = chapter.sections[s];
    }
    var stages = def.stages.map(function (st, idx) {
      return { t: st.t, label: st.label, index: idx, percent: Math.round(st.t * 100) };
    });
    app.setLastChapter(chapter.id);
    wx.setNavigationBarTitle({ title: '动画演示' });
    this.setData({
      concept: concept,
      chapter: chapter,
      section: section,
      def: def,
      stages: stages,
      stageIndex: 0,
      stageLabel: stages[0] ? stages[0].label : '',
      duration: def.duration,
      timeText: '0:00'
    });
  },

  initCanvas: function () {
    var that = this;
    this.setData({ canvasError: false });
    canvasUtil.setupCanvas(this, '#stage', function (res) {
      if (!res) {
        that.setData({ canvasError: true });
        return;
      }
      that.canvasInfo = res;
      var canvas = res.canvas;
      var player = E.createPlayer({
        canvas: canvas,
        ctx: res.ctx,
        width: res.width,
        height: res.height,
        duration: that.data.def.duration,
        world: that.data.def.world,
        loop: false,
        draw: that.data.def.draw,
        requestFrame: canvas.requestAnimationFrame ? function (fn) { return canvas.requestAnimationFrame(fn); } : null,
        cancelFrame: canvas.cancelAnimationFrame ? function (id) { return canvas.cancelAnimationFrame(id); } : null,
        onProgress: function (t, playing) {
          that.handleProgress(t, playing);
        }
      });
      that.player = player;
      that.setData({ ready: true });
      player.render();
      // 用户是点“动画演示”进来的，默认直接播放，降低第一次使用的门槛
      setTimeout(function () {
        if (that.player === player) player.play();
      }, 260);
    });
  },

  retryCanvas: function () {
    if (this.player) this.player.destroy();
    this.player = null;
    this.initCanvas();
  },

  handleProgress: function (t, playing) {
    var now = Date.now();
    var stageIndex = 0;
    var stages = this.data.stages;
    for (var i = 0; i < stages.length; i++) {
      if (t >= stages[i].t) stageIndex = i;
    }
    var stageChanged = stageIndex !== this.data.stageIndex;
    var playingChanged = playing !== this.data.playing;
    if (!this.lastUi || now - this.lastUi > 90 || stageChanged || playingChanged) {
      this.lastUi = now;
      this.setData({
        progress: Math.round(t * 1000) / 10,
        playing: playing,
        stageIndex: stageIndex,
        stageLabel: stages[stageIndex] ? stages[stageIndex].label : '',
        timeText: formatTime(t * this.data.duration)
      });
    }
  },

  toggle: function () {
    if (!this.player) return;
    this.player.toggle();
  },

  replay: function () {
    if (!this.player) return;
    this.player.replay();
  },

  onScrub: function (e) {
    if (!this.player) return;
    var v = e.detail.value / 100;
    this.player.seek(v);
    this.setData({ progress: e.detail.value });
  },

  onSeek: function (e) {
    if (!this.player) return;
    var v = e.detail.value / 100;
    this.player.seek(v);
    this.setData({ progress: e.detail.value });
  },

  setSpeed: function (e) {
    var speed = Number(e.currentTarget.dataset.speed);
    if (!this.player || !speed) return;
    this.player.setSpeed(speed);
    this.setData({ speed: speed });
  },

  jumpStage: function (e) {
    var idx = Number(e.currentTarget.dataset.index);
    var stage = this.data.stages[idx];
    if (!stage || !this.player) return;
    this.player.pause();
    this.player.seek(stage.t);
    this.setData({ progress: stage.percent, stageIndex: idx, stageLabel: stage.label });
  },

  backToConcept: function () {
    if (!this.data.concept) {
      wx.navigateBack();
      return;
    }
    var pages = getCurrentPages();
    var prev = pages.length > 1 ? pages[pages.length - 2] : null;
    if (prev && prev.route && prev.route.indexOf('pages/concept/concept') >= 0) {
      wx.navigateBack();
    } else {
      wx.redirectTo({ url: '/pages/concept/concept?id=' + this.data.concept.id });
    }
  },

  onShareAppMessage: function () {
    var c = this.data.concept;
    return {
      title: c ? (c.title + ' · 动画演示') : '线性代数动画演示',
      path: '/pages/animation/animation?id=' + (c ? c.id : '')
    };
  }
});
