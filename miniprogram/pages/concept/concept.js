var app = getApp();
var store = require('../../utils/store.js');
var anims = require('../../animations/index.js');

Page({
  data: {
    chapter: null,
    concept: null,
    section: null,
    index: 0,
    total: 0,
    prev: null,
    next: null,
    formulaText: '',
    related: [],
    animMeta: null,
    read: false
  },

  onLoad: function (options) {
    this.conceptId = options && options.id;
    this.load();
  },

  onShow: function () {
    if (this.data.concept) {
      this.setData({ read: store.isRead(this.data.concept.id) });
    }
  },

  load: function () {
    var chapters = app.globalData.chapters;
    var chapter = null;
    var concept = null;
    var cIndex = -1;

    for (var i = 0; i < chapters.length; i++) {
      for (var j = 0; j < chapters[i].concepts.length; j++) {
        if (chapters[i].concepts[j].id === this.conceptId) {
          chapter = chapters[i];
          concept = chapters[i].concepts[j];
          cIndex = j;
        }
      }
    }

    if (!concept) {
      wx.showToast({ title: '没有找到这个概念', icon: 'none' });
      return;
    }

    var section = null;
    for (var s = 0; s < chapter.sections.length; s++) {
      if (chapter.sections[s].id === concept.section) section = chapter.sections[s];
    }

    var prev = cIndex > 0 ? chapter.concepts[cIndex - 1] : null;
    var next = cIndex < chapter.concepts.length - 1 ? chapter.concepts[cIndex + 1] : null;

    var related = (concept.related || []).map(function (id) {
      for (var a = 0; a < chapters.length; a++) {
        for (var b = 0; b < chapters[a].concepts.length; b++) {
          if (chapters[a].concepts[b].id === id) {
            return { id: id, title: chapters[a].concepts[b].title, chapterId: chapters[a].id, chapterNo: chapters[a].no };
          }
        }
      }
      return null;
    }).filter(function (x) { return !!x; });

    var animMeta = null;
    if (concept.anim && concept.anim.key && anims[concept.anim.key]) {
      var def = anims[concept.anim.key];
      animMeta = {
        key: concept.anim.key,
        duration: def.duration,
        stageCount: def.stages.length
      };
    }

    store.markRead(concept.id);
    app.setLastChapter(chapter.id);
    wx.setNavigationBarTitle({ title: concept.title });

    this.setData({
      chapter: chapter,
      concept: concept,
      section: section,
      index: cIndex + 1,
      total: chapter.concepts.length,
      prev: prev,
      next: next,
      formulaText: concept.formula.lines.join('\n'),
      related: related,
      animMeta: animMeta,
      read: true
    });
  },

  openAnimation: function () {
    if (!this.data.concept || !this.data.animMeta) return;
    wx.navigateTo({ url: '/pages/animation/animation?id=' + this.data.concept.id });
  },

  openRelated: function (e) {
    var id = e.currentTarget.dataset.id;
    if (id === this.data.concept.id) return;
    wx.redirectTo({ url: '/pages/concept/concept?id=' + id });
  },

  goPrev: function () {
    if (this.data.prev) wx.redirectTo({ url: '/pages/concept/concept?id=' + this.data.prev.id });
  },

  goNext: function () {
    if (this.data.next) wx.redirectTo({ url: '/pages/concept/concept?id=' + this.data.next.id });
  },

  goBack: function () {
    var pages = getCurrentPages();
    if (pages.length > 1) wx.navigateBack();
    else wx.reLaunch({ url: '/pages/index/index' });
  },

  onShareAppMessage: function () {
    var c = this.data.concept;
    return {
      title: c ? (c.title + '｜易于理解的线性代数') : '易于理解的线性代数',
      path: '/pages/concept/concept?id=' + (c ? c.id : '')
    };
  }
});
