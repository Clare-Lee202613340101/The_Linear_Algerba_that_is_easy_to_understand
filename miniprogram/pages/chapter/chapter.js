var app = getApp();
var store = require('../../utils/store.js');

function pad(n) {
  return n < 10 ? '0' + n : '' + n;
}

Page({
  data: {
    chapter: null,
    sections: [],
    readCount: 0,
    total: 0,
    percent: 0
  },

  onLoad: function (options) {
    this.chapterId = (options && options.id) || 'ch1';
    this.load();
  },

  onShow: function () {
    if (this.chapterId) this.load();
  },

  load: function () {
    var chapters = app.globalData.chapters;
    var chapter = null;
    for (var i = 0; i < chapters.length; i++) {
      if (chapters[i].id === this.chapterId) chapter = chapters[i];
    }
    if (!chapter) {
      wx.showToast({ title: '没有找到这一章', icon: 'none' });
      return;
    }

    var readCount = 0;
    var cursor = 0;
    var readMap = store.getRead();
    var sections = chapter.sections.map(function (s) {
      var concepts = chapter.concepts.filter(function (p) { return p.section === s.id; }).map(function (p) {
        cursor++;
        var isRead = !!readMap[p.id];
        if (isRead) readCount++;
        return {
          id: p.id,
          no: pad(cursor),
          title: p.title,
          oneLine: p.oneLine,
          anim: p.anim || null,
          read: isRead
        };
      });
      return {
        id: s.id,
        label: s.label,
        title: s.title,
        summary: s.summary,
        concepts: concepts
      };
    });

    var total = chapter.concepts.length;
    var percent = Math.round((readCount / total) * 100);
    app.setLastChapter(chapter.id);
    wx.setNavigationBarTitle({ title: chapter.title });

    this.setData({
      chapter: chapter,
      sections: sections,
      readCount: readCount,
      total: total,
      percent: percent
    });
  },

  openConcept: function (e) {
    wx.navigateTo({ url: '/pages/concept/concept?id=' + e.currentTarget.dataset.id });
  },

  openFirst: function () {
    var chapter = this.data.chapter;
    if (!chapter || !chapter.concepts.length) return;
    wx.navigateTo({ url: '/pages/concept/concept?id=' + chapter.concepts[0].id });
  },

  onShareAppMessage: function () {
    var c = this.data.chapter;
    return {
      title: c ? ('第 ' + c.no + ' 章 · ' + c.title + '｜易于理解的线性代数') : '易于理解的线性代数',
      path: '/pages/chapter/chapter?id=' + (c ? c.id : 'ch1')
    };
  }
});
