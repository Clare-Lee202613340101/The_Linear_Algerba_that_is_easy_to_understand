var data = require('./data/chapters.js');

App({
  globalData: {
    meta: data.meta,
    chapters: data.chapters
  },
  onLaunch: function () {
    // 记录最近一次阅读的章节，首页可以做“继续阅读”
    try {
      this.globalData.lastChapter = wx.getStorageSync('la_last_chapter') || '';
    } catch (e) {}
  },
  setLastChapter: function (id) {
    this.globalData.lastChapter = id;
    try { wx.setStorageSync('la_last_chapter', id); } catch (e) {}
  }
});
