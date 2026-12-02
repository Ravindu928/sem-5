(function () {
  "use strict";
  var KEY = "studyProgress", XP_LEVEL = 250;
  var SITE = window.SITE || { modules: [] };

  /* ---------- storage ---------- */
  function load() {
    try { var p = JSON.parse(localStorage.getItem(KEY)); if (p && p.done) { p.scores = p.scores || {}; p.xp = p.xp || 0; return p; } } catch (e) {}
    return { done: {}, xp: 0, scores: {} };
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} }
  var P = load();

  /* ---------- theme (before paint) ---------- */
  function getTheme() { try { return localStorage.getItem("theme") || "dark"; } catch (e) { return "dark"; } }
  function setTheme(t) { document.documentElement.setAttribute("data-theme", t); try { localStorage.setItem("theme", t); } catch (e) {} }
  document.documentElement.setAttribute("data-theme", getTheme());

  /* ---------- helpers ---------- */
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function fmt(s) { return esc(s).replace(/`([^`]+)`/g, "<code>$1</code>"); }
  function $(s, r) { return (r || document).querySelector(s); }
  function k(m, l, p) { return m + "/" + l + "/" + p; }
  function isDone(m, l, p) { return !!P.done[k(m, l, p)]; }
  function findMod(slug) { return SITE.modules.filter(function (m) { return m.slug === slug; })[0]; }
  function findLesson(m, slug) { return m && m.lessons.filter(function (l) { return l.slug === slug; })[0]; }
  function lessonDone(m, l) { return l.pages.filter(function (p) { return isDone(m.slug, l.slug, p.slug); }).length; }
  var B, ROOT, MOD, LES, PAGE, M, L, PG, IDX;
  function ctx() {
    B = document.body; ROOT = B.getAttribute("data-root") || "";
    MOD = B.getAttribute("data-module"); LES = B.getAttribute("data-lesson"); PAGE = B.getAttribute("data-page");
    M = MOD && findMod(MOD); L = M && LES && findLesson(M, LES);
    IDX = -1;
    if (L && PAGE) { L.pages.forEach(function (p, i) { if (p.slug === PAGE) IDX = i; }); PG = L.pages[IDX]; }
  }
  function pageUrl(p) { return ROOT + M.slug + "/" + L.slug + "/" + p.slug + ".html"; }

  function award(xp) {
    var key = k(MOD, LES, PAGE);
    if (!P.done[key]) { P.done[key] = 1; P.xp += xp; }
    save(); renderTop();
  }

  /* ---------- top bar ---------- */
  function levelHtml() {
    var lv = 1 + Math.floor(P.xp / XP_LEVEL), inLv = P.xp % XP_LEVEL;
    return '<div class="level-wrap"><span class="level" title="Level">' + lv + '</span><span class="xpbar"><i style="width:' + (inLv / XP_LEVEL * 100) + '%"></i></span><span class="xptext">' + inLv + " / " + XP_LEVEL + " XP</span></div>";
  }

  function dropdown(btnHtml, items, label) {
    var d = document.createElement("div"); d.className = "dd";
    var id = "dd" + Math.random().toString(36).slice(2, 7);
    d.innerHTML = '<button type="button" class="dd-btn" aria-haspopup="true" aria-expanded="false" aria-controls="' + id + '" aria-label="' + label + '">' + btnHtml + "</button>" +
      '<ul class="dd-menu" id="' + id + '" hidden>' + items.map(function (it) {
        return "<li><a href=\"" + it.href + "\"" + (it.cur ? ' class="current" aria-current="page"' : "") + ">" + it.html + (it.done ? '<span class="tick">✓</span>' : "") + "</a></li>";
      }).join("") + "</ul>";
    var btn = $("button", d), menu = $("ul", d);
    function close() { menu.hidden = true; btn.setAttribute("aria-expanded", "false"); }
    function open() { closeAll(); menu.hidden = false; btn.setAttribute("aria-expanded", "true"); var c = $("a.current", menu) || $("a", menu); if (c) { c.focus(); c.scrollIntoView({ block: "nearest" }); } }
    btn.addEventListener("click", function (e) { e.stopPropagation(); menu.hidden ? open() : close(); });
    btn.addEventListener("keydown", function (e) { if (e.key === "ArrowDown") { e.preventDefault(); open(); } });
    menu.addEventListener("keydown", function (e) {
      var links = Array.prototype.slice.call(menu.querySelectorAll("a")), i = links.indexOf(document.activeElement);
      if (e.key === "ArrowDown") { e.preventDefault(); links[Math.min(i + 1, links.length - 1)].focus(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); links[Math.max(i - 1, 0)].focus(); }
      else if (e.key === "Escape") { close(); btn.focus(); }
    });
    d._close = close;
    return d;
  }
  function closeAll() { Array.prototype.forEach.call(document.querySelectorAll(".dd"), function (d) { d._close && d._close(); }); }
  document.addEventListener("click", closeAll);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeAll(); });

  function themeBtn() {
    var b = document.createElement("button"); b.type = "button"; b.className = "theme"; b.setAttribute("aria-label", "Toggle theme");
    function lab() { b.textContent = getTheme() === "dark" ? "☀" : "☾"; }
    lab(); b.addEventListener("click", function () { setTheme(getTheme() === "dark" ? "light" : "dark"); lab(); });
    return b;
  }

  function renderTop() {
    var bar = $("#topbar"); if (!bar) return;
    bar.innerHTML = "";
    var isHome = !MOD;
    var title = isHome ? "sem 5" : (L && !PAGE ? L.title : (M && !LES ? M.name : ""));
    if (!isHome) {
      var back = document.createElement("a"); back.className = "back"; back.href = ROOT + "index.html"; back.textContent = "← sem 5"; bar.appendChild(back);
    }
    var lv = document.createElement("div"); lv.innerHTML = levelHtml(); bar.appendChild(lv.firstChild);
    if (!PG) {
      if (title) { var t = document.createElement("span"); t.className = "bar-title"; t.textContent = title; bar.appendChild(t); }
      var sp = document.createElement("span"); sp.className = "spacer"; bar.appendChild(sp);
      if (L && !PAGE) { var up = document.createElement("a"); up.className = "nbtn"; up.href = "../index.html"; up.textContent = "Module"; bar.appendChild(up); }
      bar.appendChild(themeBtn()); return;
    }
    var done = 0, dots = '<div class="dots" aria-hidden="true">';
    L.pages.forEach(function (p, i) {
      var d = isDone(M.slug, L.slug, p.slug); if (d) done++;
      if (i) dots += '<span class="line"></span>';
      dots += '<span class="dot' + (i === IDX ? " cur" : d ? " done" : "") + '" title="L' + p.n + " " + esc(p.title) + '"></span>';
    });
    var dw = document.createElement("div"); dw.style.display = "contents";
    dw.innerHTML = dots + '</div><span class="left-count">' + (L.pages.length - done) + " left</span>";
    while (dw.firstChild) bar.appendChild(dw.firstChild);

    var sp2 = document.createElement("span"); sp2.className = "spacer"; bar.appendChild(sp2);
    bar.appendChild(dropdown('<span class="chip">Ch' + L.ch + '</span><span class="t">' + esc(L.title) + "</span>",
      M.lessons.map(function (l) {
        return { href: ROOT + M.slug + "/" + l.slug + "/index.html", cur: l === L, done: l.pages.length === lessonDone(M, l),
          html: '<span class="chip' + (l === L ? " solid" : "") + '">Ch' + l.ch + '</span><span class="grow">' + esc(l.title) + "</span>" };
      }), "Chapters"));
    bar.appendChild(dropdown('<span class="lchip">L' + PG.n + '</span><span class="t">' + esc(PG.title) + "</span>",
      L.pages.map(function (p, i) {
        return { href: pageUrl(p), cur: i === IDX, done: isDone(M.slug, L.slug, p.slug),
          html: '<span class="lchip">L' + p.n + '</span><span class="grow">' + esc(p.title) + "</span>" + (p.type === "LAB" ? '<span class="tag">LAB</span>' : "") };
      }), "Sub-lessons"));
    var pv = document.createElement("a"), nx = document.createElement("a");
    pv.className = "nbtn prev"; pv.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>Prev</span>'; pv.setAttribute("aria-label", "Previous page");
    nx.className = "nbtn next"; nx.innerHTML = '<span>Next</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>'; nx.setAttribute("aria-label", "Next page");
    if (IDX > 0) pv.href = pageUrl(L.pages[IDX - 1]); else { pv.className += " off"; pv.setAttribute("aria-disabled", "true"); pv.tabIndex = -1; };
    nx.href = nextUrl();
    bar.appendChild(pv); bar.appendChild(nx); bar.appendChild(themeBtn());
  }
  function nextUrl() { return IDX < L.pages.length - 1 ? pageUrl(L.pages[IDX + 1]) : "index.html"; }

  /* ---------- lesson page chrome ---------- */
  function buildReading() {
    var art = $("article.reading"); if (!art || !PG) return;
    var head = document.createElement("div");
    head.innerHTML = '<div class="meta">' + PG.type + " · ⏱ " + PG.min + " MIN · ✦ " + PG.xp + ' XP</div><h1><span class="num">' + PG.n + ".</span> " + esc(PG.title) + '</h1><div class="underline"></div>';
    art.insertBefore(head, art.firstChild);
    var nxt = document.createElement("a"); nxt.className = "next-card";
    if (IDX < L.pages.length - 1) {
      var n = L.pages[IDX + 1]; nxt.href = pageUrl(n);
      nxt.innerHTML = "<small>Up next</small><span>Next: <b>L" + n.n + "</b> " + esc(n.title) + " →</span>";
    } else { nxt.href = "index.html"; nxt.innerHTML = "<small>Chapter finished</small><span>Back to the lesson overview →</span>"; }
    art.appendChild(nxt);
    Array.prototype.forEach.call(art.querySelectorAll("pre"), function (pre) {
      var w = document.createElement("div"); w.className = "code";
      w.innerHTML = '<div class="code-top"><span class="lang">' + esc(pre.getAttribute("data-lang") || "text") + '</span><button type="button" class="copy">⧉ copy</button></div>';
      pre.parentNode.insertBefore(w, pre); w.appendChild(pre);
      var cb = $(".copy", w);
      cb.addEventListener("click", function () {
        var txt = pre.textContent;
        function ok() { cb.textContent = "copied"; setTimeout(function () { cb.textContent = "⧉ copy"; }, 1500); }
        try { navigator.clipboard.writeText(txt).then(ok, fallback); } catch (e) { fallback(); }
        function fallback() { try { var ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta); ok(); } catch (e) {} }
      });
    });
  }

  /* ---------- quiz ---------- */
  var quizKeyHandler = null;
  function buildQuiz() {
    var box = $("#practice"), dataEl = $("#quiz-data"); if (!box || !dataEl) return;
    var Q = JSON.parse(dataEl.textContent), cur = 0, ans = [], LET = "ABCD";
    function render() {
      var q = Q[cur], a = ans[cur], total = Q.length, all = ans.filter(function (x) { return x !== undefined; }).length === total;
      var h = '<div class="tabs"><span class="tab">⚡ Flash quiz</span><span class="info">' + total + " questions · +" + PG.xp + ' XP</span></div><div class="qcard">' +
        '<div class="qhead"><span>Question ' + (cur + 1) + " of " + total + '</span><span class="qarrows"><button type="button" data-d="-1" aria-label="Previous question"' + (cur === 0 ? " disabled" : "") + '>‹</button><button type="button" data-d="1" aria-label="Next question"' + (cur === total - 1 ? " disabled" : "") + '>›</button></span></div><div class="seg">';
      Q.forEach(function (_, i) { h += '<i class="' + (ans[i] !== undefined ? "on " : "") + (i === cur ? "cur" : "") + '"></i>'; });
      h += '</div><p class="qtext">' + fmt(q.q) + "</p>";
      q.options.forEach(function (o, i) {
        var cls = "opt", mark = "";
        if (a !== undefined) { if (i === q.answer) { cls += " right"; mark = "✓"; } else if (i === a) { cls += " wrong"; mark = "✗"; } }
        h += '<button type="button" class="' + cls + '" data-i="' + i + '"' + (a !== undefined ? " disabled" : "") + '><span class="badge">' + LET[i] + "</span><span>" + fmt(o) + '</span><span class="mark">' + mark + "</span></button>";
      });
      if (a !== undefined) h += '<div class="why"><strong>' + (a === q.answer ? "Correct. " : "Not quite. ") + "</strong>" + fmt(q.why) + "</div>";
      h += "</div>";
      if (all) {
        var c = Q.filter(function (x, i) { return ans[i] === x.answer; }).length;
        h += '<div class="result"><div class="score">' + c + " / " + total + " correct · +" + PG.xp + ' XP</div><div class="btns"><button type="button" class="btn" id="retry">Try again</button><a class="btn primary" href="' + nextUrl() + '">' + (IDX < L.pages.length - 1 ? "Next lesson →" : "Finish chapter →") + "</a></div></div>";
      }
      box.innerHTML = h;
      Array.prototype.forEach.call(box.querySelectorAll(".opt"), function (b) { b.addEventListener("click", function () { choose(+b.getAttribute("data-i")); }); });
      Array.prototype.forEach.call(box.querySelectorAll(".qarrows button"), function (b) { b.addEventListener("click", function () { cur += +b.getAttribute("data-d"); render(); }); });
      var r = $("#retry", box); if (r) r.addEventListener("click", function () { ans = []; cur = 0; render(); });
    }
    function choose(i) {
      if (ans[cur] !== undefined) return;
      ans[cur] = i; render();
      if (ans.filter(function (x) { return x !== undefined; }).length === Q.length) {
        var c = Q.filter(function (x, j) { return ans[j] === x.answer; }).length;
        P.scores[k(MOD, LES, PAGE)] = { correct: c, total: Q.length };
        award(PG.xp);
      }
    }
    quizKeyHandler = function (e) {
      var i = "1234".indexOf(e.key); if (i < 0) i = "abcd".indexOf(e.key.toLowerCase());
      if (i >= 0 && i < Q[cur].options.length) choose(i);
    };
    render();
  }

  /* ---------- lab ---------- */
  function buildLab() {
    var box = $("#practice"), dataEl = $("#lab-data"); if (!box || !dataEl) return;
    var D = JSON.parse(dataEl.textContent), shown = 0, solState = 0;
    function render() {
      var finished = isDone(MOD, LES, PAGE);
      var h = '<div class="tabs"><span class="tab">🧪 Lab</span><span class="info">' + D.tasks.length + " tasks · +" + PG.xp + ' XP</span></div>';
      h += '<div class="lab-sec"><h3>Tasks</h3><ul class="tasks">' + D.tasks.map(function (t, i) { return '<li><input type="checkbox" id="t' + i + '"><span><label for="t' + i + '">' + fmt(t) + "</label></span></li>"; }).join("") + "</ul></div>";
      h += '<div class="lab-sec"><h3>Hints</h3>';
      for (var i = 0; i < shown; i++) h += '<div class="hint"><strong>Hint ' + (i + 1) + ".</strong> " + fmt(D.hints[i]) + "</div>";
      h += shown < D.hints.length ? '<button type="button" class="btn" id="hint" style="margin-top:10px">Show hint (' + (shown + 1) + " of " + D.hints.length + ")</button>" : '<p class="sol-note" style="margin:10px 0 0">No more hints.</p>';
      h += "</div>";
      h += '<div class="lab-sec"><h3>Solution</h3>';
      if (solState === 0) h += '<button type="button" class="btn" id="sol">Show solution</button>';
      else if (solState === 1) h += '<div class="confirm">Try the tasks and hints first. Show the full solution anyway?<br><button type="button" class="btn" id="solyes">Yes, show it</button><button type="button" class="btn" id="solno">Cancel</button></div>';
      else h += '<div class="sol-wrap"><pre data-lang="text"><code>' + esc(D.solution.code) + '</code></pre><p class="sol-note">' + fmt(D.solution.note) + '</p><button type="button" class="btn" id="solhide">Hide solution</button></div>';
      h += "</div>";
      h += '<div style="text-align:center"><button type="button" class="btn primary" id="done"' + (finished ? " disabled" : "") + ">" + (finished ? "Lab done ✓" : "Mark lab done") + "</button></div>";
      var checks = Array.prototype.map.call(box.querySelectorAll(".tasks input"), function (c) { return c.checked; });
      box.innerHTML = h;
      Array.prototype.forEach.call(box.querySelectorAll(".tasks input"), function (c, i) { c.checked = !!checks[i]; });
      var pre = $("pre", box);
      if (pre) {
        var w = document.createElement("div"); w.className = "code";
        w.innerHTML = '<div class="code-top"><span class="lang">text</span><button type="button" class="copy">⧉ copy</button></div>';
        pre.parentNode.insertBefore(w, pre); w.appendChild(pre);
        var cb = $(".copy", w); cb.addEventListener("click", function () { try { navigator.clipboard.writeText(pre.textContent); } catch (e) {} cb.textContent = "copied"; setTimeout(function () { cb.textContent = "⧉ copy"; }, 1500); });
      }
      function on(id, fn) { var e = $("#" + id, box); if (e) e.addEventListener("click", fn); }
      on("hint", function () { shown++; render(); });
      on("sol", function () { solState = 1; render(); });
      on("solyes", function () { solState = 2; render(); });
      on("solno", function () { solState = 0; render(); });
      on("solhide", function () { solState = 0; render(); });
      on("done", function () { award(PG.xp); render(); });
    }
    render();
  }

  /* ---------- index views ---------- */
  function pagesOf(m) {
    var out = [];
    m.lessons.forEach(function (l) { l.pages.forEach(function (p) { out.push({ m: m, l: l, p: p, done: isDone(m.slug, l.slug, p.slug) }); }); });
    return out;
  }
  function homeUrl(x) { return ROOT + x.m.slug + "/" + x.l.slug + "/" + x.p.slug + ".html"; }
  function sum(list, f) { return list.reduce(function (t, x) { return t + x.p[f]; }, 0); }
  function plural(n, w) { return n + " " + w + (n === 1 ? "" : "s"); }
  function pct(a, b) { return b ? Math.floor(a / b * 100) : 0; }
  function bar(a, b, label) { return '<div class="pbar" role="progressbar" aria-label="' + esc(label) + '" aria-valuemin="0" aria-valuemax="' + b + '" aria-valuenow="' + a + '"><i style="width:' + (b ? a / b * 100 : 0) + '%"></i></div>'; }
  function buildHome() {
    var g = $("#cards"); if (!g) return;
    var mods = SITE.modules.slice().sort(function (a, b) { return a.name.localeCompare(b.name); });
    var all = []; mods.forEach(function (m) { all = all.concat(pagesOf(m)); });
    var done = all.filter(function (x) { return x.done; }), todo = all.filter(function (x) { return !x.done; });
    /* up next: stay in the module of the most recently finished page, if it still has pages left */
    var keys = Object.keys(P.done), last = keys.length ? keys[keys.length - 1].split("/")[0] : "";
    var next = todo.filter(function (x) { return x.m.slug === last; })[0] || todo[0];

    var hero = $("#home-hero");
    if (hero && all.length) {
      var h = '<div class="h-next"><div class="h-main">';
      if (next) {
        h += '<div class="h-eyebrow">' + (done.length ? "Up next" : "Start here") + "</div><h2>" + esc(next.p.title) + "</h2>" +
          '<p class="h-where">' + esc(next.m.name) + " · Ch" + next.l.ch + " " + esc(next.l.title) + "</p>" +
          '<ul class="h-facts"><li>L' + next.p.n + "</li><li>" + esc(next.p.type) + "</li><li>" + next.p.min + " min</li><li>+" + next.p.xp + " XP</li></ul>" +
          '<a class="btn primary h-go" href="' + homeUrl(next) + '">' + (done.length ? "Continue" : "Start learning") + " →</a>";
      } else {
        h += '<div class="h-eyebrow">All caught up</div><h2>Every page is done</h2><p class="h-where">Open any page below to review it.</p>';
      }
      var pc = pct(done.length, all.length);
      h += '</div><div class="h-ring" style="--p:' + pc + '" role="img" aria-label="' + pc + '% of all pages done"><span><b>' + pc + "%</b><small>complete</small></span></div></div>";
      var labs = all.filter(function (x) { return x.p.type === "LAB"; });
      h += '<dl class="h-stats">' + [
        ["Pages done", done.length, "of " + all.length],
        ["XP earned", P.xp, "of " + sum(all, "xp")],
        ["Labs done", labs.filter(function (x) { return x.done; }).length, "of " + labs.length],
        ["Study time left", sum(todo, "min"), "min"]
      ].map(function (s) { return "<div><dt>" + s[0] + "</dt><dd><b>" + s[1] + "</b> " + s[2] + "</dd></div>"; }).join("") + "</dl>";
      hero.innerHTML = h;
    }

    g.innerHTML = mods.map(function (m) {
      var ps = pagesOf(m), dn = ps.filter(function (x) { return x.done; }).length;
      var labs = ps.filter(function (x) { return x.p.type === "LAB"; }).length;
      return '<article class="mcard"><div class="h-mhead"><div><h3>' + esc(m.name) + '</h3><span class="sub">' + plural(m.lessons.length, "chapter") + " · " + plural(ps.length - labs, "lesson") + " · " + plural(labs, "lab") + " · " + sum(ps, "min") + " min</span></div>" +
        '<a class="btn" href="' + ROOT + m.slug + '/index.html">Module page →</a></div>' +
        '<div class="h-prog">' + bar(dn, ps.length, m.name + " progress") + '<span class="sub">' + dn + " / " + ps.length + " pages</span></div>" +
        m.lessons.map(function (l) {
          var ld = lessonDone(m, l), open = next && next.l === l;
          return '<details class="h-ch"' + (open ? " open" : "") + '><summary><span class="chip' + (ld === l.pages.length ? " solid" : "") + '">Ch' + l.ch + '</span><span class="h-chname">' + esc(l.title) + '</span><span class="sub">' + ld + " / " + l.pages.length + "</span></summary>" +
            '<ol class="h-pages">' + pagesOf({ slug: m.slug, lessons: [l] }).map(function (x) {
              var isNext = next && next.m === m && next.l === l && next.p === x.p;
              return '<li><a class="' + (x.done ? "done" : isNext ? "next" : "") + '" href="' + ROOT + m.slug + "/" + l.slug + "/" + x.p.slug + '.html"><span class="h-n">' + (x.done ? '<span aria-label="Done">✓</span>' : x.p.n) + '</span><span class="h-t"><span>' + esc(x.p.title) + "</span><small>" + x.p.min + " min · " + x.p.xp + " XP</small></span>" +
                (isNext ? '<span class="h-flag">Next</span>' : "") + (x.p.type === "LAB" ? '<span class="tag">LAB</span>' : "") + "</a></li>";
            }).join("") + '</ol><a class="h-over" href="' + ROOT + m.slug + "/" + l.slug + '/index.html">Chapter overview →</a></details>';
        }).join("") + "</article>";
    }).join("");
  }
  function buildModule() {
    var ul = $("#chapters"); if (!ul || !M) return;
    ul.innerHTML = M.lessons.map(function (l) {
      var d = lessonDone(M, l);
      return '<li><a href="' + l.slug + '/index.html"><span class="chip' + (d === l.pages.length ? " solid" : "") + '">Ch' + l.ch + '</span><span class="grow">' + esc(l.title) + '</span><span class="sub">' + d + " / " + l.pages.length + "</span>" + (d === l.pages.length ? '<span class="tick">✓</span>' : "") + "</a></li>";
    }).join("");
  }
  function buildLesson() {
    var ul = $("#pages"); if (!ul || !L) return;
    ul.innerHTML = L.pages.map(function (p) {
      return '<li><a href="' + p.slug + '.html"><span class="lchip">L' + p.n + '</span><span class="grow">' + esc(p.title) + '</span><span class="sub">' + p.min + " min · " + p.xp + " XP</span>" + (p.type === "LAB" ? '<span class="tag">LAB</span>' : "") + (isDone(M.slug, L.slug, p.slug) ? '<span class="tick">✓</span>' : "") + "</a></li>";
    }).join("");
  }

  /* ---------- keyboard ---------- */
  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var tag = (document.activeElement && document.activeElement.tagName) || "";
    if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
    if (!PG) return;
    if (e.key === "ArrowLeft" && IDX > 0) location.href = pageUrl(L.pages[IDX - 1]);
    else if (e.key === "ArrowRight") location.href = nextUrl();
    else if (quizKeyHandler) quizKeyHandler(e);
  });

  document.addEventListener("DOMContentLoaded", function () {
    ctx(); renderTop(); buildHome(); buildModule(); buildLesson();
    if (PG) { buildReading(); buildQuiz(); buildLab(); }
  });
})();
