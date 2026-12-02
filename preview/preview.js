(function () {
  'use strict';

  var DATA = window.LA_DATA;
  var ANIMS = window.LA_ANIMS || {};
  var E = window.LAEngine;
  var chapters = DATA.chapters;

  var index = {};
  var flat = [];
  chapters.forEach(function (chapter) {
    chapter.concepts.forEach(function (concept) {
      var section = null;
      chapter.sections.forEach(function (s) { if (s.id === concept.section) section = s; });
      var item = {
        concept: concept,
        chapter: chapter,
        section: section,
        haystack: [
          concept.title, concept.kicker, concept.oneLine,
          (concept.keywords || []).join(' '),
          concept.intuition, concept.analogy.text, concept.geometry.text,
          concept.formula.lines.join(' '), concept.remember, concept.pitfall
        ].join(' ').toLowerCase()
      };
      index[concept.id] = item;
      flat.push(item);
    });
  });

  var sidebar = document.getElementById('sidebarNav');
  var searchInput = document.getElementById('searchInput');
  var content = document.getElementById('content');
  var chapterNav = document.getElementById('chapterNav');
  var mobilePicker = document.getElementById('mobilePicker');

  var currentId = '';
  var query = '';
  var player = null;
  var resizeTimer = null;
  var lastDef = null;
  var params = new URLSearchParams(location.search);
  var initialT = parseFloat(params.get('t'));
  var initialPaused = params.get('paused') === '1';
  var firstBind = true;

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function formatTime(sec) {
    sec = Math.max(0, Math.round(sec));
    return Math.floor(sec / 60) + ':' + pad(sec % 60);
  }

  function matches(item) {
    return !query || item.haystack.indexOf(query) >= 0;
  }

  function renderNav() {
    var html = '';
    var shown = 0;
    var pickerHtml = '';
    chapters.forEach(function (chapter) {
      var hits = chapter.concepts.filter(function (concept) {
        return matches(index[concept.id]);
      });
      if (!hits.length) return;
      shown += hits.length;
      html += '<div class="chapter-group">';
      html += '<button class="chapter-button' + (currentId && index[currentId].chapter.id === chapter.id ? ' active' : '') + '" data-chapter="' + chapter.id + '">';
      html += '<span class="chapter-no">' + chapter.no + '</span>';
      html += '<span class="chapter-name">' + esc(chapter.title) + '</span>';
      html += '<span class="chapter-count">' + hits.length + '</span>';
      html += '</button>';
      html += '<ul class="concept-nav">';
      hits.forEach(function (concept) {
        html += '<li><button class="concept-link' + (concept.id === currentId ? ' active' : '') + '" data-concept="' + concept.id + '">' + esc(concept.title) + '</button></li>';
      });
      html += '</ul></div>';
      chapter.concepts.forEach(function (concept) {
        pickerHtml += '<option value="' + concept.id + '"' + (concept.id === currentId ? ' selected' : '') + '>' +
          esc(chapter.no + ' · ' + chapter.title + ' / ' + concept.title) + '</option>';
      });
    });
    if (!shown) html = '<div class="nav-empty">没有匹配的概念，换个词试试。</div>';
    sidebar.innerHTML = html;
    if (mobilePicker) mobilePicker.innerHTML = pickerHtml;

    var active = sidebar.querySelector('.concept-link.active');
    if (active && active.scrollIntoView) {
      active.scrollIntoView({ block: 'nearest' });
    }
  }

  function relatedList(item) {
    return (item.concept.related || []).map(function (id) {
      return index[id] ? index[id] : null;
    }).filter(Boolean);
  }

  function animHtml(item) {
    var concept = item.concept;
    if (!concept.anim || !ANIMS[concept.anim.key]) return '';
    var def = ANIMS[concept.anim.key];
    var speeds = [0.5, 1, 1.5, 2].map(function (s) {
      return '<option value="' + s + '"' + (s === 1 ? ' selected' : '') + '>' + s + '×</option>';
    }).join('');
    return '' +
      '<div class="anim-card">' +
        '<div class="anim-stage-wrap">' +
          '<canvas id="stage"></canvas>' +
          '<div class="stage-top"><span class="stage-chip">' + esc(item.chapter.no) + ' · ' + esc(item.chapter.title) + '</span><span id="stageCount">1 / ' + def.stages.length + '</span></div>' +
          '<div class="stage-bottom"><span class="stage-caption" id="stageCaption">' + esc(def.stages[0].label) + '</span><span class="stage-time" id="stageTime">0:00 / ' + def.duration + 's</span></div>' +
        '</div>' +
        '<div class="anim-controls">' +
          '<button class="play" id="playBtn" title="播放/暂停">▶</button>' +
          '<button class="replay" id="replayBtn" title="重播">↺</button>' +
          '<span class="anim-clock" id="clock">0:00</span>' +
          '<input class="scrub" id="scrub" type="range" min="0" max="1000" value="0" aria-label="动画进度">' +
          '<select class="speed" id="speed" aria-label="播放速度">' + speeds + '</select>' +
        '</div>' +
        '<div class="anim-meta"><span class="anim-hint">' + esc(concept.anim.hint) + '</span><span>·</span><span>' + def.stages.length + ' 幕</span><span>·</span><span>可拖动进度</span></div>' +
      '</div>';
  }

  function renderConcept() {
    var item = index[currentId];
    if (!item) return;
    var concept = item.concept;
    var chapter = item.chapter;
    var section = item.section;
    var prev = chapter.concepts[chapter.concepts.indexOf(concept) - 1] || null;
    var next = chapter.concepts[chapter.concepts.indexOf(concept) + 1] || null;
    var related = relatedList(item);

    var html = '';
    html += '<article class="concept-head" style="--accent:' + chapter.color + '">';
    html += '<div class="crumb">' + esc(chapter.no) + ' · ' + esc(chapter.title) + '<span>/</span>' + esc(section.label) + ' ' + esc(section.title) + '</div>';
    html += '<div class="kicker">' + esc(concept.kicker) + '</div>';
    html += '<h1>' + esc(concept.title) + '</h1>';
    html += '<p class="one-line">' + esc(concept.oneLine) + '</p>';
    html += '<div class="keywords">';
    (concept.keywords || []).forEach(function (k) { html += '<span class="keyword">' + esc(k) + '</span>'; });
    html += '</div></article>';

    html += animHtml(item);

    html += '<div class="intuition"><div class="panel-label">一句话直觉</div><p class="intuition-text">' + esc(concept.intuition) + '</p></div>';

    html += '<div class="body-grid">';
    html += '<div class="panel"><div class="panel-label"><span class="panel-icon">☕</span>' + esc(concept.analogy.title) + '</div><div class="panel-text">' + esc(concept.analogy.text) + '</div></div>';
    html += '<div class="panel"><div class="panel-label"><span class="panel-icon">◇</span>' + esc(concept.geometry.title) + '</div><div class="panel-text">' + esc(concept.geometry.text) + '</div></div>';
    html += '</div>';

    html += '<div class="formula"><div class="formula-label"><span>' + esc(concept.formula.title) + '</span><span>MATH</span></div><pre>' + esc(concept.formula.lines.join('\n')) + '</pre><div class="formula-note">' + esc(concept.formula.note) + '</div></div>';

    html += '<div class="steps">';
    concept.steps.forEach(function (step, i) {
      html += '<div class="step"><div class="step-no">' + pad(i + 1) + '</div><div><div class="step-title">' + esc(step.title) + '</div><div class="step-text">' + esc(step.text) + '</div></div></div>';
    });
    html += '</div>';

    html += '<div class="pitfall"><div class="pitfall-mark">!</div><div><b>容易踩的坑</b><p>' + esc(concept.pitfall) + '</p></div></div>';
    html += '<div class="remember"><div class="remember-label">一句话记住</div><div class="remember-text">' + esc(concept.remember) + '</div></div>';

    if (related.length) {
      html += '<div style="margin-top:24px"><div class="panel-label">顺着看下去</div><div class="related">';
      related.forEach(function (r) {
        html += '<button data-related="' + r.concept.id + '"><span class="r-ch">' + esc(r.chapter.no) + '</span>' + esc(r.concept.title) + '</button>';
      });
      html += '</div></div>';
    }

    html += '<div class="pager">';
    html += '<button data-prev="' + (prev ? prev.id : '') + '"' + (prev ? '' : ' disabled') + '><small>‹ 上一个</small><strong>' + esc(prev ? prev.title : '已经是第一个') + '</strong></button>';
    html += '<button data-next="' + (next ? next.id : '') + '"' + (next ? '' : ' disabled') + '><small>下一个 ›</small><strong>' + esc(next ? next.title : '这一章读完了') + '</strong></button>';
    html += '</div>';

    html += '<div class="footnote">内容按同济大学数学科学学院《工程数学 线性代数》第七版（高等教育出版社，2023）章节划分整理。动画为示意，不替代证明。</div>';

    content.innerHTML = html;

    if (concept.anim && ANIMS[concept.anim.key]) {
      lastDef = ANIMS[concept.anim.key];
      requestAnimationFrame(function () { bindPlayer(lastDef); });
    } else {
      lastDef = null;
    }

    var playBtn = document.getElementById('playBtn');
    if (playBtn) playBtn.addEventListener('click', function () {
      if (!player) return;
      player.toggle();
      playBtn.textContent = player.state().playing ? '❚❚' : '▶';
    });
    var replayBtn = document.getElementById('replayBtn');
    if (replayBtn) replayBtn.addEventListener('click', function () {
      if (!player) return;
      player.replay();
      playBtn.textContent = '❚❚';
    });
    var scrub = document.getElementById('scrub');
    if (scrub) scrub.addEventListener('input', function () {
      if (!player) return;
      player.seek(Number(scrub.value) / 1000);
    });
    var speed = document.getElementById('speed');
    if (speed) speed.addEventListener('change', function () {
      if (player) player.setSpeed(Number(speed.value));
    });
  }

  function bindPlayer(def) {
    if (player) { player.destroy(); player = null; }
    var canvas = document.getElementById('stage');
    if (!canvas) return;
    var rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) {
      setTimeout(function () { bindPlayer(def); }, 80);
      return;
    }
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var stageCaption = document.getElementById('stageCaption');
    var stageCount = document.getElementById('stageCount');
    var stageTime = document.getElementById('stageTime');
    var clock = document.getElementById('clock');
    var scrub = document.getElementById('scrub');
    var playBtn = document.getElementById('playBtn');

    player = E.createPlayer({
      canvas: canvas,
      ctx: ctx,
      width: rect.width,
      height: rect.height,
      duration: def.duration,
      world: def.world,
      draw: def.draw,
      loop: false,
      onProgress: function (t, playing) {
        if (scrub) scrub.value = Math.round(t * 1000);
        if (clock) clock.textContent = formatTime(t * def.duration);
        if (stageTime) stageTime.textContent = formatTime(t * def.duration) + ' / ' + def.duration + 's';
        if (playBtn) playBtn.textContent = playing ? '❚❚' : '▶';
        var idx = 0;
        for (var i = 0; i < def.stages.length; i++) if (t >= def.stages[i].t) idx = i;
        if (stageCaption) stageCaption.textContent = def.stages[idx].label;
        if (stageCount) stageCount.textContent = (idx + 1) + ' / ' + def.stages.length;
      }
    });
    player.render();
    if (firstBind && !isNaN(initialT)) {
      player.seek(Math.max(0, Math.min(1, initialT)));
      firstBind = false;
      if (!initialPaused) player.play();
    } else {
      player.play();
    }
  }

  function select(id, pushHash) {
    if (!index[id]) return;
    currentId = id;
    if (pushHash) {
      try { history.replaceState(null, '', '#' + id); } catch (e) {}
    }
    renderNav();
    renderConcept();
    if (window.innerWidth <= 900) {
      var main = document.querySelector('.main');
      if (main) main.scrollIntoView({ block: 'start' });
    } else {
      window.scrollTo(0, 0);
    }
  }

  chapterNav.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-chapter]');
    if (!btn) return;
    var chapter = chapters.filter(function (c) { return c.id === btn.getAttribute('data-chapter'); })[0];
    if (chapter && chapter.concepts.length) select(chapter.concepts[0].id, true);
  });

  sidebar.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-concept]');
    if (!btn) return;
    select(btn.getAttribute('data-concept'), true);
  });

  content.addEventListener('click', function (e) {
    var related = e.target.closest('[data-related]');
    if (related) { select(related.getAttribute('data-related'), true); return; }
    var prev = e.target.closest('[data-prev]');
    if (prev && prev.getAttribute('data-prev')) { select(prev.getAttribute('data-prev'), true); return; }
    var next = e.target.closest('[data-next]');
    if (next && next.getAttribute('data-next')) { select(next.getAttribute('data-next'), true); }
  });

  searchInput.addEventListener('input', function () {
    query = searchInput.value.trim().toLowerCase();
    renderNav();
  });

  if (mobilePicker) {
    mobilePicker.addEventListener('change', function () {
      if (mobilePicker.value) select(mobilePicker.value, true);
    });
  }

  window.addEventListener('resize', function () {
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      if (lastDef) bindPlayer(lastDef);
    }, 180);
  });

  window.addEventListener('hashchange', function () {
    var id = decodeURIComponent(location.hash.replace(/^#/, ''));
    if (index[id] && id !== currentId) select(id, false);
  });

  var initial = decodeURIComponent(location.hash.replace(/^#/, ''));
  select(index[initial] ? initial : 'det2', false);
})();
