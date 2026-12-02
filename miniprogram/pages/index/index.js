var app = getApp();
var store = require('../../utils/store.js');

Page({
  data: {
    meta: {},
    chapters: [],
    lastChapter: null,
    readCount: 0,
    total: 0
  },

  onShow: function () {
    var chapters = app.globalData.chapters;
    var total = 0;
    var read = 0;
    var readMap = store.getRead();
    var list = chapters.map(function (c) {
      var r = 0;
      c.concepts.forEach(function (p) {
        total++;
        if (readMap[p.id]) { r++; read++; }
      });
      return {
        id: c.id,
        no: c.no,
        title: c.title,
        en: c.en,
        glyph: c.glyph,
        color: c.color,
        soft: c.soft,
        subtitle: c.subtitle,
        count: c.concepts.length,
        animCount: c.concepts.filter(function (p) { return p.anim; }).length,
        readCount: r,
        progress: Math.round((r / c.concepts.length) * 100)
      };
    });

    var lastChapter = null;
    if (app.globalData.lastChapter) {
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === app.globalData.lastChapter) lastChapter = list[i];
      }
    }

    this.setData({
      meta: app.globalData.meta,
      chapters: list,
      lastChapter: lastChapter,
      readCount: read,
      total: total
    });
  },

  openChapter: function (e) {
    wx.navigateTo({ url: '/pages/chapter/chapter?id=' + e.currentTarget.dataset.id });
  },

  openSearch: function () {
    wx.navigateTo({ url: '/pages/search/search' });
  },

  onShareAppMessage: function () {
    return {
      title: '易于理解的线性代数 · 把矩阵看成动作',
      path: '/pages/index/index'
    };
  }
});
