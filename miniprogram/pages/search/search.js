var app = getApp();

Page({
  data: {
    query: '',
    results: [],
    searched: false,
    hot: ['矩阵', '行列式', '秩', '特征值', '正交', '二次型', '线性方程组', '基']
  },

  onLoad: function (options) {
    this.buildIndex();
    if (options && options.q) {
      this.setData({ query: options.q });
      this.search(options.q);
    }
  },

  buildIndex: function () {
    var chapters = app.globalData.chapters;
    var index = [];
    chapters.forEach(function (c) {
      c.sections.forEach(function (s) {
        c.concepts.filter(function (p) { return p.section === s.id; }).forEach(function (p) {
          index.push({
            id: p.id,
            title: p.title,
            oneLine: p.oneLine,
            chapterId: c.id,
            chapterNo: c.no,
            chapterTitle: c.title,
            color: c.color,
            soft: c.soft,
            sectionLabel: s.label + ' ' + s.title,
            keywords: p.keywords || [],
            text: [
              p.title, p.kicker, p.oneLine, (p.keywords || []).join(' '),
              p.intuition, p.analogy.text, p.geometry.text,
              p.formula.lines.join(' '), p.remember, p.pitfall
            ].join(' ').toLowerCase()
          });
        });
      });
    });
    this.searchIndex = index;
  },

  onInput: function (e) {
    var value = e.detail.value;
    this.setData({ query: value });
    if (this.timer) clearTimeout(this.timer);
    var that = this;
    this.timer = setTimeout(function () { that.search(value); }, 120);
  },

  onSubmit: function (e) {
    this.search(e.detail.value);
  },

  tapHot: function (e) {
    var word = e.currentTarget.dataset.word;
    this.setData({ query: word });
    this.search(word);
  },

  clear: function () {
    this.setData({ query: '', results: [], searched: false });
  },

  search: function (raw) {
    var q = (raw || '').trim().toLowerCase();
    if (!q) {
      this.setData({ results: [], searched: false });
      return;
    }
    var scored = [];
    this.searchIndex.forEach(function (item) {
      var score = 0;
      var title = item.title.toLowerCase();
      if (title.indexOf(q) >= 0) score += 120;
      for (var i = 0; i < item.keywords.length; i++) {
        if (String(item.keywords[i]).toLowerCase().indexOf(q) >= 0) { score += 60; break; }
      }
      if (item.oneLine.toLowerCase().indexOf(q) >= 0) score += 30;
      if (item.text.indexOf(q) >= 0) score += 8;
      if (score > 0) scored.push({ item: item, score: score });
    });
    scored.sort(function (a, b) { return b.score - a.score; });
    var results = scored.slice(0, 30).map(function (x) { return x.item; });
    this.setData({ results: results, searched: true });
  },

  openConcept: function (e) {
    wx.navigateTo({ url: '/pages/concept/concept?id=' + e.currentTarget.dataset.id });
  },

  onShareAppMessage: function () {
    return {
      title: '搜索线性代数概念｜易于理解的线性代数',
      path: '/pages/search/search'
    };
  }
});
