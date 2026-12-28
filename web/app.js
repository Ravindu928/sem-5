(function () {
  "use strict";
  var KEY = "studyProgress", XP_LEVEL = 250;
  /* address of the progress API (api/ in this repo), without a slash at the end. Empty = no accounts, progress stays in this browser.
     Off for pages opened from disk, which the API refuses */
  var API = location.protocol === "file:" ? "" : "https://sem-5.go.altare.global";
  var SITE = window.SITE || { modules: [] };

  /* ---------- storage ---------- */
  function load() {
    try { var p = JSON.parse(localStorage.getItem(KEY)); if (p && p.done) { p.scores = p.scores || {}; p.xp = p.xp || 0; return p; } } catch (e) {}
    return { done: {}, xp: 0, scores: {} };
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} }
  var P = load();

  /* ---------- theme (before paint) ---------- */
  var HTML = document.documentElement, themeRun = 0;
  function storedTheme() { try { return localStorage.getItem("theme") === "light" ? "light" : "dark"; } catch (e) { return null; } }
  function getTheme() { return HTML.getAttribute("data-theme") === "light" ? "light" : "dark"; }
  function otherTheme() { return getTheme() === "dark" ? "light" : "dark"; }
  function labelTheme(b) { var t = "Switch to " + otherTheme() + " theme"; b.setAttribute("aria-label", t); b.title = t; }
  function showTheme(t) { HTML.setAttribute("data-theme", t); var b = document.querySelector(".theme"); if (b) labelTheme(b); }
  function setTheme(t) { showTheme(t); try { localStorage.setItem("theme", t); } catch (e) {} }
  function syncTheme() { var t = storedTheme(); if (t && t !== getTheme()) showTheme(t); }
  showTheme(storedTheme() || "dark");
  window.addEventListener("pageshow", syncTheme); /* page restored by Back / Forward */
  window.addEventListener("storage", syncTheme); /* changed in another tab */

  /* The dark theme is a circle centred on the button: going light it shrinks from the whole page into the button,
     going dark it grows from the button over the whole page. */
  function switchTheme(btn) {
    var next = otherTheme(), run = ++themeRun;
    function finish() { if (run === themeRun) HTML.removeAttribute("data-theme-anim"); }
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setTheme(next); finish(); return; }
    if (!document.startViewTransition) { /* older browsers: plain colour fade */
      HTML.setAttribute("data-theme-anim", "fade"); void HTML.offsetWidth; setTheme(next); setTimeout(finish, 450); return;
    }
    HTML.setAttribute("data-theme-anim", next === "light" ? "collapse" : "expand");
    var box = btn.getBoundingClientRect();
    var vt = document.startViewTransition(function () { setTheme(next); });
    var anim;
    vt.ready.then(function () { anim = revealTheme(next, box); }).catch(function () {});
    function done() { if (anim) anim.cancel(); finish(); } /* a filled animation would otherwise clip the next change */
    vt.finished.then(done, done);
  }
  function revealTheme(next, box) {
    function group(n) { return getComputedStyle(HTML, "::view-transition-group(" + n + ")"); }
    /* prefer the browser's snapshot coordinates: on phones they can differ from the viewport (address bar) */
    var page = group("root"), m = /^matrix\(([^)]+)\)/.exec(group("theme-toggle").transform || ""), at = m && m[1].split(",");
    var x = (at ? +at[4] : box.left) + box.width / 2, y = (at ? +at[5] : box.top) + box.height / 2;
    var w = parseFloat(page.width) || window.innerWidth, h = parseFloat(page.height) || window.innerHeight;
    var r = Math.ceil(Math.hypot(Math.max(x, w - x), Math.max(y, h - y)));
    var clip = ["circle(0px at " + x + "px " + y + "px)", "circle(" + r + "px at " + x + "px " + y + "px)"];
    if (next === "light") clip.reverse();
    return HTML.animate({ clipPath: clip }, { duration: 650, easing: "cubic-bezier(.65,0,.35,1)", fill: "both",
      pseudoElement: "::view-transition-" + (next === "light" ? "old" : "new") + "(root)" });
  }

  /* ---------- language: English is in the pages, Sinhala is in si/ and is looked up by the English text ---------- */
  var LANG = "en", SI = {};
  try { if (localStorage.getItem("lang") === "si") LANG = "si"; } catch (e) {}
  /* opened from disk, Firefox gives every page its own localStorage, so there the links carry the language as ?lang= */
  var ONDISK = location.protocol === "file:";
  if (ONDISK) {
    var asked = /[?&]lang=(si|en)\b/.exec(location.search);
    if (asked) { LANG = asked[1]; try { localStorage.setItem("lang", LANG); } catch (e) {} }
    ["mousedown", "click"].forEach(function (ev) {
      document.addEventListener(ev, function (e) {
        var a = e.target.closest && e.target.closest("a[href]");
        if (a && a.getAttribute("href").charAt(0) !== "#") a.href = withLang(a.href, LANG);
      }, true);
    });
  }
  function withLang(url, l) {
    var u = new URL(url, location.href);
    if (!ONDISK || u.protocol !== "file:" || !/\.html$/.test(u.pathname)) return url;
    u.searchParams.set("lang", l);
    return u.href;
  }
  function reloadIn(l) { if (ONDISK) location.replace(withLang(location.href.split("#")[0], l)); else location.reload(); }
  window.SI_ADD = function (o) { for (var x in o) SI[x] = o[x]; };
  if (LANG === "si") {
    HTML.setAttribute("lang", "si");
    /* written while the head is parsed, so the text is ready before the page is drawn */
    (function () {
      var base = document.currentScript.src.replace(/app\.js.*$/, ""), at = location.href.split(/[?#]/)[0];
      var dir = at.indexOf(base) === 0 ? at.slice(base.length).split("/").slice(0, -1) : [];
      var files = ["ui"]; if (dir.length === 2) files.push(dir.join("/"));
      files.forEach(function (n) { document.write('<script src="' + base + "si/" + n + '.js"><\/script>'); });
    })();
  }
  function syncLang() { var l; try { l = localStorage.getItem("lang") === "si" ? "si" : "en"; } catch (e) { return; } if (l !== LANG) reloadIn(l); }
  window.addEventListener("pageshow", function (e) { if (e.persisted) syncLang(); });
  function norm(h) {
    return h.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
  }
  /* page or quiz text: stays English when there is no translation */
  function TR(s) { return LANG === "si" && SI[norm(s)] || s; }
  /* interface text: {0}, {1} are filled in after translating */
  function T(s) { var a = arguments; return TR(s).replace(/\{(\d)\}/g, function (_, i) { return a[+i + 1]; }); }
  var BLOCKS = "p,h1,h2,h3,h4,li,td,th,div,figcaption,summary,ul,ol,table,figure,pre,svg";
  function translate(el) {
    if (el.matches("pre,svg,script,.math,figure[data-fig],#pages,#chapters")) return;
    if (!el.querySelector(BLOCKS)) { var t = TR(el.innerHTML); if (t !== el.innerHTML) el.innerHTML = t; return; }
    Array.prototype.forEach.call(el.childNodes, function (n) {
      if (n.nodeType === 1) translate(n);
      else if (n.nodeType === 3 && n.nodeValue.trim()) { var x = TR(n.nodeValue); if (x !== n.nodeValue) n.nodeValue = " " + x + " "; }
    });
  }
  function buildLang() {
    if (LANG !== "si") return;
    Array.prototype.forEach.call(document.querySelectorAll("article.reading, main.page"), translate);
  }
  function langBtn() {
    var b = document.createElement("button"); b.type = "button"; b.className = "lang-switch";
    b.innerHTML = '<span lang="si"' + (LANG === "si" ? ' class="on"' : "") + '>SI</span><span lang="en"' + (LANG === "en" ? ' class="on"' : "") + ">EN</span>";
    var t = LANG === "si" ? "Switch to English" : "Switch to Sinhala"; b.setAttribute("aria-label", t); b.title = t;
    b.addEventListener("click", function () { var l = LANG === "si" ? "en" : "si"; try { localStorage.setItem("lang", l); } catch (e) { if (!ONDISK) return; } reloadIn(l); });
    return b;
  }

  /* ---------- helpers ---------- */
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function fmt(s) { return esc(s).replace(/`([^`]+)`/g, function (_, c) { return "<code>" + (mathOn() ? fracs(scripts(c)) : c) + "</code>"; }); }

  /* ---------- maths (only on pages with data-math on <body>) ---------- */
  function mathOn() { return document.body.hasAttribute("data-math"); }
  /* z^-1, z^(-n), e^((σ + jω)T) become superscripts; z_(M-1), S_N become subscripts */
  function scripts(h) {
    function strip(x) { return (x.charAt(0) === "(" ? x.slice(1, -1) : x).replace(/-/g, "−"); }
    return h.replace(/\^(\((?:[^()]|\([^()]*\))*\)|-?[A-Za-z0-9θ]+)/g, function (_, x) { return "<sup>" + strip(x) + "</sup>"; })
      .replace(/_(\([^()]*\)|[A-Za-z0-9])/g, function (_, x) { return "<sub>" + strip(x) + "</sub>"; });
  }
  /* display equations: one line per row, {top//bottom} is a fraction, Σ[lower,upper] is a sum with limits */
  function mathLine(t) {
    var h = fracs(scripts(esc(t)).replace(/Σ\[([^,\]]*),([^\]]*)\]/g, '<span class="sum"><small>$2</small><b>Σ</b><small>$1</small></span>'));
    return "<div>" + (h || "&nbsp;") + "</div>";
  }
  /* {top//bottom} is a stacked fraction and {n¦x} is "n choose x", in display equations and inline code */
  function fracs(h) {
    var prev;
    do { prev = h; h = h.replace(/\{([^{}]*?)\/\/([^{}]*)\}/g, '<span class="frac"><span>$1</span><span>$2</span></span>').replace(/\{([^{}¦]*)¦([^{}]*)\}/g, '<span class="binom"><span>$1</span><span>$2</span></span>'); } while (h !== prev);
    return h;
  }
  function buildMath() {
    if (!mathOn()) return;
    Array.prototype.forEach.call(document.querySelectorAll("article.reading code"), function (c) {
      if (!c.closest("pre")) c.innerHTML = fracs(scripts(c.innerHTML));
    });
    Array.prototype.forEach.call(document.querySelectorAll(".math"), function (m) {
      m.innerHTML = m.textContent.replace(/^\n+|\s+$/g, "").split("\n").map(mathLine).join("");
    });
  }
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
    if (accountChanged()) { location.reload(); return; }
    var key = k(MOD, LES, PAGE);
    if (!P.done[key]) { P.done[key] = 1; P.xp += xp; }
    save(); queue(key); renderTop(); sync().catch(function () {});
  }

  /* ---------- account and sync ----------
     localStorage stays the working copy. Finished pages wait in studyPending until the API has saved them. */
  function getJson(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }
  function setJson(key, v) { try { if (v === null) localStorage.removeItem(key); else localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} }
  var AUTH = API ? getJson("studyAuth") : null, syncNote = "", syncing = null;
  function stamp() { return Date.now() + "-" + Math.random().toString(36).slice(2, 7); }
  function queue(key) { var q = getJson("studyPending") || {}; q[key] = stamp(); setJson("studyPending", q); }
  function call(path, body, token) {
    var headers = { "Content-Type": "application/json" }; if (token) headers.Authorization = "Bearer " + token;
    return fetch(API + path, { method: "POST", headers: headers, body: JSON.stringify(body || {}) }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (!r.ok) { var e = new Error(d.error || "The server returned an error."); e.status = r.status; throw e; }
        return d;
      });
    }, function () { throw new Error("Can't reach the server. Your progress is still saved in this browser."); });
  }
  function setAuth(a) { AUTH = a; setJson("studyAuth", a); }
  /* another tab signed in or out: this tab still holds the old account's progress, so start again from what is stored */
  function accountChanged() { var a = API ? getJson("studyAuth") : null; return (a && a.token) !== (AUTH && AUTH.token); }
  function syncAccount() { if (accountChanged()) location.reload(); }
  window.addEventListener("storage", syncAccount);
  window.addEventListener("pageshow", syncAccount); /* page restored by Back / Forward */
  function sync() {
    if (!AUTH) return Promise.resolve();
    if (syncing) return syncing.then(sync, sync); /* pages finished meanwhile go in the next round */
    var sent = getJson("studyPending") || {}, token = AUTH.token;
    var items = Object.keys(sent).filter(function (key) { return P.done[key]; }).map(function (key) {
      var s = P.scores[key]; return s ? { page: key, correct: s.correct, total: s.total } : { page: key };
    });
    function free() { syncing = null; }
    var run = call("/progress", { items: items }, token).then(function (d) {
      if (!AUTH || AUTH.token !== token || accountChanged()) return;
      var q = getJson("studyPending") || {};
      Object.keys(sent).forEach(function (key) { if (q[key] === sent[key]) delete q[key]; });
      setJson("studyPending", q); syncNote = "Progress saved to your account."; applyServer(d.items, q);
    }).catch(function (e) {
      if (AUTH && AUTH.token === token && !accountChanged()) {
        if (e.status === 401) { setAuth(null); renderTop(); }
        syncNote = e.message;
      }
      throw e;
    });
    syncing = run; run.then(free, free);
    run.catch(function () {}); /* callers that care handle it themselves */
    return run;
  }
  function applyServer(items, waiting) {
    var before = JSON.stringify(P), done = {}, xp = 0;
    items.forEach(function (it) {
      done[it.page] = 1;
      if (it.total !== null && !waiting[it.page]) P.scores[it.page] = { correct: it.correct, total: it.total };
    });
    Object.keys(P.done).forEach(function (key) { done[key] = 1; });
    P.done = done;
    SITE.modules.forEach(function (m) { m.lessons.forEach(function (l) { l.pages.forEach(function (p) { if (done[k(m.slug, l.slug, p.slug)]) xp += p.xp; }); }); });
    P.xp = Math.max(P.xp, xp);
    if (JSON.stringify(P) !== before) { save(); refresh(); }
  }
  function refresh() { renderTop(); buildHome(); buildModule(); buildLesson(); }
  function signedIn(a) {
    var owner = getJson("studyOwner");
    if (owner && owner !== a.username) { P = { done: {}, xp: 0, scores: {} }; setJson("studyPending", null); save(); } /* someone else's progress */
    setJson("studyOwner", a.username); setAuth(a);
    Object.keys(P.done).forEach(queue); refresh();
    return sync();
  }
  var leaving = null; /* token a sign-out was already sent for */
  /* waits for the server to end the session, because leaving the page earlier cancels the request */
  function endSession(token) {
    leaving = token;
    return new Promise(function (ok, fail) {
      setTimeout(function () { fail(new Error("The server took too long.")); }, 8000);
      call("/logout", {}, token).then(ok, fail);
    }).catch(function () { throw new Error("The server didn't confirm the sign-out, so you're still signed in. Try again."); });
  }
  function signOut() {
    var token = AUTH && AUTH.token;
    return sync().catch(function (e) {
      if (e.status !== 401) throw new Error("Your latest progress couldn't be saved, so you're still signed in. Try again when you're online.");
    }).then(function () {
      if (accountChanged()) return; /* another tab got there first */
      if (AUTH) return endSession(token).then(clearLocal);
      if (leaving === token) clearLocal(); /* an earlier try did reach the server */
      /* otherwise the session had already ended: keep what is in this browser */
    });
  }
  function clearLocal() {
    if (accountChanged()) return;
    P = { done: {}, xp: 0, scores: {} }; save();
    setJson("studyOwner", null); setJson("studyPending", null); setAuth(null); refresh(); /* studyAuth last: other tabs reload on it */
  }
  function accountBtn() {
    var b = document.createElement("button"); b.type = "button"; b.className = "nbtn account";
    var name = AUTH ? AUTH.username : T("Sign in");
    /* phones show only the icon */
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1-4 4-6 7.5-6s6.5 2 7.5 6"/></svg><span></span>';
    $("span", b).textContent = name; b.title = name; b.setAttribute("aria-label", name); b.setAttribute("aria-haspopup", "dialog");
    if (AUTH) b.className += " in";
    b.addEventListener("click", accountDialog);
    return b;
  }
  function accountDialog() {
    var d = document.createElement("dialog"), creating = false; d.className = "acct"; document.body.appendChild(d);
    d.addEventListener("close", function () { d.remove(); });
    function msg(t) { $(".acct-msg", d).textContent = T(t); }
    function render() {
      if (AUTH) {
        d.innerHTML = '<h2></h2><p class="acct-msg" role="status"></p><div class="acct-btns"><button type="button" class="btn" id="acct-out">' + T("Sign out") + '</button><button type="button" class="btn primary" id="acct-close">' + T("Close") + '</button></div>';
        $("h2", d).textContent = AUTH.username; msg(syncNote);
        $("#acct-out", d).addEventListener("click", function () {
          var b = this; b.disabled = true;
          signOut().then(function () { d.close(); location.reload(); }, function (e) { b.disabled = false; msg(e.message); });
        });
      } else {
        d.innerHTML = "<h2>" + T(creating ? "Create account" : "Sign in") + '</h2><p class="acct-sub">' + T("Keeps your progress the same on every device.") + '</p><form>' +
          '<label>' + T("Username") + '<input name="username" autocomplete="username" autocapitalize="none" spellcheck="false" required minlength="3" maxlength="30"></label>' +
          '<label>' + T("Password") + '<input name="password" type="password" autocomplete="' + (creating ? "new" : "current") + '-password" required minlength="8" maxlength="200"></label>' +
          (creating ? '<label>' + T("Invite code") + '<input name="code" autocomplete="off" required></label>' : "") +
          '<p class="acct-msg" role="alert"></p><div class="acct-btns"><button type="button" class="btn" id="acct-close">' + T("Cancel") + '</button><button class="btn primary">' + T(creating ? "Create account" : "Sign in") + "</button></div></form>" +
          '<button type="button" class="acct-swap">' + T(creating ? "I already have an account" : "Create an account") + "</button>";
        $(".acct-swap", d).addEventListener("click", function () { creating = !creating; render(); });
        $("form", d).addEventListener("submit", function (e) {
          e.preventDefault();
          var f = this, b = $(".btn.primary", f), body = { username: f.elements.username.value, password: f.elements.password.value };
          if (creating) body.code = f.elements.code.value;
          b.disabled = true; msg("");
          call(creating ? "/signup" : "/login", body).then(function (a) {
            return signedIn(a).catch(function () {}).then(function () { if (AUTH) d.close(); else render(); });
          }, function (err) { b.disabled = false; msg(err.message); });
        });
      }
      $("#acct-close", d).addEventListener("click", function () { d.close(); });
    }
    render(); d.showModal();
  }

  /* ---------- top bar ---------- */
  function levelHtml() {
    var lv = 1 + Math.floor(P.xp / XP_LEVEL), inLv = P.xp % XP_LEVEL;
    return '<div class="level-wrap"><span class="level" title="Level"><svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="13"/></svg><span>' + lv + '</span></span><span class="xpbar"><i style="width:' + (inLv / XP_LEVEL * 100) + '%"></i></span><span class="xptext">' + inLv + " / " + XP_LEVEL + " XP</span></div>";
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
    var b = document.createElement("button"); b.type = "button"; b.className = "theme";
    /* one SVG for both icons: CSS morphs it between sun (dark theme) and moon (light theme) */
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<mask id="theme-bite" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24"><rect width="24" height="24" fill="#fff"/><circle class="bite" cx="17" cy="7.5" r="7.5" fill="#000"/></mask>' +
      '<g class="icon"><g mask="url(#theme-bite)"><circle class="core" cx="12" cy="12" r="9"/></g>' +
      '<path class="rays" d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.45 1.45M17.65 17.65l1.45 1.45M4.9 19.1l1.45-1.45M17.65 6.35l1.45-1.45"/></g></svg>';
    labelTheme(b);
    b.addEventListener("click", function () { switchTheme(b); });
    return b;
  }

  /* account, language and theme stay together when the bar wraps */
  function toolBtns() {
    var g = document.createElement("div"); g.className = "tools";
    if (API) g.appendChild(accountBtn());
    g.appendChild(langBtn()); g.appendChild(themeBtn());
    return g;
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
      if (L && !PAGE) { var up = document.createElement("a"); up.className = "nbtn"; up.href = "../index.html"; up.textContent = T("Module"); bar.appendChild(up); }
      bar.appendChild(toolBtns()); return;
    }
    /* one SVG with a whole-pixel step: separate boxes land between pixels and get rounded into uneven shapes */
    var done = 0, STEP = 17, R = 12, dw0 = (L.pages.length - 1) * STEP + 2 * R + 1, dots = "";
    L.pages.forEach(function (p, i) {
      var d = isDone(M.slug, L.slug, p.slug); if (d) done++;
      dots += '<circle class="dot' + (i === IDX ? " cur" : d ? " done" : "") + '" cx="' + (R + 0.5 + i * STEP) + '" cy="' + (R + 0.5) + '" r="' + (i === IDX ? 6.5 : 4.5) + '"><title>L' + p.n + " " + esc(p.title) + "</title></circle>";
    });
    dots = '<svg class="dots" aria-hidden="true" width="' + dw0 + '" height="' + (2 * R + 1) + '"><path class="line" d="M' + R + " " + (R + 0.5) + "H" + (dw0 - R) + '"/>' + dots + "</svg>";
    var dw = document.createElement("div"); dw.style.display = "contents";
    dw.innerHTML = dots + '<span class="left-count">' + T("{0} left", L.pages.length - done) + "</span>";
    while (dw.firstChild) bar.appendChild(dw.firstChild);

    var sp2 = document.createElement("span"); sp2.className = "spacer"; bar.appendChild(sp2);
    var ddg = document.createElement("div"); ddg.className = "dd-group"; bar.appendChild(ddg);
    ddg.appendChild(dropdown('<span class="chip">Ch' + L.ch + '</span><span class="t">' + esc(L.title) + "</span>",
      M.lessons.map(function (l) {
        return { href: ROOT + M.slug + "/" + l.slug + "/index.html", cur: l === L, done: l.pages.length === lessonDone(M, l),
          html: '<span class="chip' + (l === L ? " solid" : "") + '">Ch' + l.ch + '</span><span class="grow">' + esc(l.title) + "</span>" };
      }), "Chapters"));
    ddg.appendChild(dropdown('<span class="lchip">L' + PG.n + '</span><span class="t">' + esc(PG.title) + "</span>",
      L.pages.map(function (p, i) {
        return { href: pageUrl(p), cur: i === IDX, done: isDone(M.slug, L.slug, p.slug),
          html: '<span class="lchip">L' + p.n + '</span><span class="grow">' + esc(p.title) + "</span>" + (p.type === "LAB" ? '<span class="tag">LAB</span>' : "") };
      }), "Sub-lessons"));
    var pv = document.createElement("a"), nx = document.createElement("a");
    pv.className = "nbtn prev"; pv.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span>' + T("Prev") + "</span>"; pv.setAttribute("aria-label", "Previous page");
    nx.className = "nbtn next"; nx.innerHTML = '<span>' + T("Next") + '</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>'; nx.setAttribute("aria-label", "Next page");
    if (IDX > 0) pv.href = pageUrl(L.pages[IDX - 1]); else { pv.className += " off"; pv.setAttribute("aria-disabled", "true"); pv.tabIndex = -1; };
    nx.href = nextUrl();
    var ng = document.createElement("div"); ng.className = "nav-group"; ng.appendChild(pv); ng.appendChild(nx);
    bar.appendChild(ng); bar.appendChild(toolBtns());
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
      nxt.innerHTML = "<small>" + T("Up next") + "</small><span>" + T("Next:") + " <b>L" + n.n + "</b> " + esc(n.title) + " →</span>";
    } else { nxt.href = "index.html"; nxt.innerHTML = "<small>" + T("Chapter finished") + "</small><span>" + T("Back to the lesson overview →") + "</span>"; }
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
      var h = '<div class="tabs"><span class="tab">⚡ Flash quiz</span><span class="info">' + T("{0} questions", total) + " · +" + PG.xp + ' XP</span></div><div class="qcard">' +
        '<div class="qhead"><span>' + T("Question {0} of {1}", cur + 1, total) + '</span><span class="qarrows"><button type="button" data-d="-1" aria-label="Previous question"' + (cur === 0 ? " disabled" : "") + '>‹</button><button type="button" data-d="1" aria-label="Next question"' + (cur === total - 1 ? " disabled" : "") + '>›</button></span></div><div class="seg">';
      Q.forEach(function (_, i) { h += '<i class="' + (ans[i] !== undefined ? "on " : "") + (i === cur ? "cur" : "") + '"></i>'; });
      h += '</div><p class="qtext">' + fmt(TR(q.q)) + "</p>";
      q.options.forEach(function (o, i) {
        var cls = "opt", mark = "";
        if (a !== undefined) { if (i === q.answer) { cls += " right"; mark = "✓"; } else if (i === a) { cls += " wrong"; mark = "✗"; } }
        h += '<button type="button" class="' + cls + '" data-i="' + i + '"' + (a !== undefined ? " disabled" : "") + '><span class="badge">' + LET[i] + "</span><span>" + fmt(TR(o)) + '</span><span class="mark">' + mark + "</span></button>";
      });
      if (a !== undefined) h += '<div class="why"><strong>' + T(a === q.answer ? "Correct." : "Not quite.") + " " + "</strong>" + fmt(TR(q.why)) + "</div>";
      h += "</div>";
      if (all) {
        var c = Q.filter(function (x, i) { return ans[i] === x.answer; }).length;
        h += '<div class="result"><div class="score">' + T("{0} / {1} correct", c, total) + " · +" + PG.xp + ' XP</div><div class="btns"><button type="button" class="btn" id="retry">' + T("Try again") + '</button><a class="btn primary" href="' + nextUrl() + '">' + T(IDX < L.pages.length - 1 ? "Next lesson →" : "Finish chapter →") + "</a></div></div>";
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
  /* "0.25", "1/4", "25%", "1,000", "$875", "1.6e-16" or "1.6 × 10^-16" as a number, NaN for anything else */
  function parseNum(s) {
    s = s.trim().replace(/[−–]/g, "-").replace(/^\$\s*/, "").replace(/\s*[×x*]\s*10\s*\^\s*\(?\s*([+-]?\d+)\s*\)?/i, "e$1");
    if (/^[+-]?[1-9]\d{0,2}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, "");
    var pct = /%$/.test(s), parts = s.replace(/\s*%$/, "").split("/").map(function (x) {
      x = x.trim(); return /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(x) ? Number(x) : NaN;
    });
    var v = parts.length === 1 ? parts[0] : parts.length === 2 && parts[1] !== 0 ? parts[0] / parts[1] : NaN;
    return pct ? v / 100 : v;
  }
  /* "ok", "no", "near", "bad" (not a number) or "" (empty). Whole numbers must match exactly, the rest allow rounding to 3 or more figures */
  function grade(a, s) {
    if (!s.trim()) return "";
    if (a.pick) return +s === a.a ? "ok" : "no";
    var x = parseNum(s), v = Math.abs(a.a); if (isNaN(x)) return "bad";
    var whole = a.a % 1 === 0, tol = a.tol || (whole ? 0 : v < 1 ? Math.min(v * 0.005, 0.0006) : v * 0.005), off = Math.abs(x - a.a);
    return off <= tol + v * 1e-9 ? "ok" : !whole && off <= v * 0.05 ? "near" : "no";
  }
  function answerForm(fields, i) {
    return '<form class="ans" data-i="' + i + '" novalidate>' + fields.map(function (a) {
      return '<label class="fld"><span>' + fmt(TR(a.q || "Answer")) + "</span>" + (a.pick
        ? '<select><option value="">' + T("Choose…") + "</option>" + a.pick.map(function (o, n) { return '<option value="' + n + '">' + esc(TR(o)) + "</option>"; }).join("") + "</select>"
        : '<input type="text" autocomplete="off" autocapitalize="none" spellcheck="false">') + '<i class="mark" aria-hidden="true"></i></label>';
    }).join("") + '<button class="btn">' + T("Check") + '</button><p class="ans-msg" role="status"></p></form>';
  }
  /* saved keeps what was typed and the last result, because the lab is redrawn when a hint or the solution opens */
  function wireAnswers(box, answers, saved) {
    Array.prototype.forEach.call(box.querySelectorAll(".ans"), function (f) {
      var i = +f.getAttribute("data-i"), fields = answers[i], st = saved[i] = saved[i] || { val: fields.map(function () { return ""; }), res: [], msg: "" };
      var inputs = f.querySelectorAll("input, select"), marks = f.querySelectorAll(".mark"), msg = $(".ans-msg", f);
      function paint() {
        Array.prototype.forEach.call(inputs, function (e, n) {
          var r = st.res[n], wrong = r === "no" || r === "near" || r === "bad";
          e.className = r === "ok" ? "ok" : wrong ? "no" : ""; marks[n].textContent = r === "ok" ? "✓" : wrong ? "✗" : "";
          if (wrong) e.setAttribute("aria-invalid", "true"); else e.removeAttribute("aria-invalid");
        });
        msg.textContent = st.msg && T(st.msg); msg.className = "ans-msg" + (st.msg === "Correct." ? " ok" : "");
      }
      Array.prototype.forEach.call(inputs, function (e, n) {
        e.value = st.val[n];
        e.addEventListener(e.tagName === "SELECT" ? "change" : "input", function () { st.val[n] = e.value; st.res[n] = ""; st.msg = ""; paint(); });
      });
      f.addEventListener("submit", function (ev) {
        ev.preventDefault();
        st.res = fields.map(function (a, n) { return grade(a, st.val[n]); });
        function has(r) { return st.res.indexOf(r) >= 0; }
        st.msg = has("bad") ? "Type a number, fraction or percentage, like 0.25, 1/4 or 25%." : has("no") ? "Not quite. Check the boxes marked ✗." :
          has("near") ? "Close. Check your method and keep more decimal places." : has("") ? "Fill in every box." : "Correct.";
        if (st.msg === "Correct.") $("#t" + i, box).checked = true;
        paint();
      });
      paint();
    });
  }
  function buildLab() {
    var box = $("#practice"), dataEl = $("#lab-data"); if (!box || !dataEl) return;
    var D = JSON.parse(dataEl.textContent), shown = 0, solState = 0, answers = D.answers || [], saved = [];
    function render() {
      var finished = isDone(MOD, LES, PAGE);
      var h = '<div class="tabs"><span class="tab">🧪 Lab</span><span class="info">' + T("{0} tasks", D.tasks.length) + " · +" + PG.xp + ' XP</span></div>';
      h += '<div class="lab-sec"><h3>' + T("Tasks") + '</h3><ul class="tasks">' + D.tasks.map(function (t, i) { return '<li><input type="checkbox" id="t' + i + '"><div class="task"><label for="t' + i + '">' + fmt(TR(t)) + "</label>" + (answers[i] ? answerForm(answers[i], i) : "") + "</div></li>"; }).join("") + "</ul></div>";
      h += '<div class="lab-sec"><h3>' + T("Hints") + "</h3>";
      for (var i = 0; i < shown; i++) h += '<div class="hint"><strong>' + T("Hint {0}.", i + 1) + "</strong> " + fmt(TR(D.hints[i])) + "</div>";
      h += shown < D.hints.length ? '<button type="button" class="btn" id="hint" style="margin-top:10px">' + T("Show hint ({0} of {1})", shown + 1, D.hints.length) + "</button>" : '<p class="sol-note" style="margin:10px 0 0">' + T("No more hints.") + "</p>";
      h += "</div>";
      h += '<div class="lab-sec"><h3>' + T("Solution") + "</h3>";
      if (solState === 0) h += '<button type="button" class="btn" id="sol">' + T("Show solution") + "</button>";
      else if (solState === 1) h += '<div class="confirm">' + T("Try the tasks and hints first. Show the full solution anyway?") + '<br><button type="button" class="btn" id="solyes">' + T("Yes, show it") + '</button><button type="button" class="btn" id="solno">' + T("Cancel") + '</button></div>';
      else h += '<div class="sol-wrap">' + (D.solution.math ? '<div class="math">' + (D.solution.math === true ? D.solution.code : D.solution.math).split("\n").map(mathLine).join("") + "</div>" : '<pre data-lang="text"><code>' + esc(D.solution.code) + "</code></pre>") + '<p class="sol-note">' + fmt(TR(D.solution.note)) + '</p><button type="button" class="btn" id="solhide">' + T("Hide solution") + '</button></div>';
      h += "</div>";
      h += '<div style="text-align:center"><button type="button" class="btn primary" id="done"' + (finished ? " disabled" : "") + ">" + T(finished ? "Lab done ✓" : "Mark lab done") + "</button></div>";
      var checks = Array.prototype.map.call(box.querySelectorAll(".tasks > li > input"), function (c) { return c.checked; });
      box.innerHTML = h;
      Array.prototype.forEach.call(box.querySelectorAll(".tasks > li > input"), function (c, i) { c.checked = !!checks[i]; });
      wireAnswers(box, answers, saved);
      var note = $(".sol-wrap .sol-note", box);
      if (note) (D.solution.figs || []).forEach(function (cfg) { var f = document.createElement("div"); f.className = "fig"; f.innerHTML = figSvg(cfg); note.parentNode.insertBefore(f, note); });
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
        h += '<div class="h-eyebrow">' + T(done.length ? "Up next" : "Start here") + "</div><h2>" + esc(next.p.title) + "</h2>" +
          '<p class="h-where">' + esc(next.m.name) + " · Ch" + next.l.ch + " " + esc(next.l.title) + "</p>" +
          '<ul class="h-facts"><li>L' + next.p.n + "</li><li>" + esc(next.p.type) + "</li><li>" + next.p.min + " min</li><li>+" + next.p.xp + " XP</li></ul>" +
          '<a class="btn primary h-go" href="' + homeUrl(next) + '">' + T(done.length ? "Continue" : "Start learning") + " →</a>";
      } else {
        h += '<div class="h-eyebrow">' + T("All caught up") + "</div><h2>" + T("Every page is done") + '</h2><p class="h-where">' + T("Open any page below to review it.") + "</p>";
      }
      var pc = pct(done.length, all.length);
      h += '</div><div class="h-ring" style="--p:' + pc + '" role="img" aria-label="' + pc + '% of all pages done"><span><b>' + pc + "%</b><small>" + T("complete") + "</small></span></div></div>";
      var labs = all.filter(function (x) { return x.p.type === "LAB"; });
      h += '<dl class="h-stats">' + [
        [T("Pages done"), done.length, "/ " + all.length],
        [T("XP earned"), P.xp, "/ " + sum(all, "xp")],
        [T("Labs done"), labs.filter(function (x) { return x.done; }).length, "/ " + labs.length],
        [T("Study time left"), sum(todo, "min"), "min"]
      ].map(function (s) { return "<div><dt>" + s[0] + "</dt><dd><b>" + s[1] + "</b> " + s[2] + "</dd></div>"; }).join("") + "</dl>";
      hero.innerHTML = h;
    }

    g.innerHTML = mods.map(function (m) {
      var ps = pagesOf(m), dn = ps.filter(function (x) { return x.done; }).length;
      var labs = ps.filter(function (x) { return x.p.type === "LAB"; }).length;
      return '<article class="mcard"><div class="h-mhead"><div><h3>' + esc(m.name) + '</h3><span class="sub">' + plural(m.lessons.length, "chapter") + " · " + plural(ps.length - labs, "lesson") + " · " + plural(labs, "lab") + " · " + sum(ps, "min") + " min</span></div>" +
        '<a class="btn" href="' + ROOT + m.slug + '/index.html">' + T("Module page →") + '</a></div>' +
        '<div class="h-prog">' + bar(dn, ps.length, m.name + " progress") + '<span class="sub">' + dn + " / " + ps.length + " pages</span></div>" +
        m.lessons.map(function (l) {
          var ld = lessonDone(m, l);
          return '<details class="h-ch"' + '><summary><span class="chip' + (ld === l.pages.length ? " solid" : "") + '">Ch' + l.ch + '</span><span class="h-chname">' + esc(l.title) + '</span><span class="sub">' + ld + " / " + l.pages.length + "</span></summary>" +
            '<ol class="h-pages">' + pagesOf({ slug: m.slug, lessons: [l] }).map(function (x) {
              var isNext = next && next.m === m && next.l === l && next.p === x.p;
              return '<li><a class="' + (x.done ? "done" : isNext ? "next" : "") + '" href="' + ROOT + m.slug + "/" + l.slug + "/" + x.p.slug + '.html"><span class="h-n">' + (x.done ? '<span aria-label="Done">✓</span>' : x.p.n) + '</span><span class="h-t"><span>' + esc(x.p.title) + "</span><small>" + x.p.min + " min · " + x.p.xp + " XP</small></span>" +
                (isNext ? '<span class="h-flag">' + T("Next") + "</span>" : "") + (x.p.type === "LAB" ? '<span class="tag">LAB</span>' : "") + "</a></li>";
            }).join("") + '</ol><a class="h-over" href="' + ROOT + m.slug + "/" + l.slug + '/index.html">' + T("Chapter overview →") + "</a></details>";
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

  /* ---------- figures: SVG plots and circuits, drawn from JSON inside figure[data-fig] ---------- */
  function seq(a, b) { var o = []; for (var i = a; i <= b; i++) o.push(i); return o; }
  function waveAt(w, x) { return (w.off || 0) + w.amp * (w.kind === "cos" ? Math.cos : Math.sin)(2 * Math.PI * x / w.per + (w.ph || 0)); }
  function svgOpen(w, h, alt) { return '<svg viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + esc(alt || "diagram").replace(/"/g, "&quot;") + '">'; }
  function sLine(x1, y1, x2, y2, cls) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="' + (cls || "ax") + '"/>'; }
  function sText(x, y, t, cls, anchor) { return '<text x="' + x + '" y="' + y + '" class="' + (cls || "lbl") + '" text-anchor="' + (anchor || "middle") + '">' + esc(t) + "</text>"; }
  function sDot(x, y, cls, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 3.5) + '" class="' + (cls || "pt") + '"/>'; }
  function sPath(d, cls) { return '<path d="' + d + '" class="' + cls + '"/>'; }
  function sHead(x1, y1, x2, y2, cls) {
    var a = Math.atan2(y2 - y1, x2 - x1), s = 8;
    return sPath("M" + x2 + " " + y2 + "L" + (x2 - s * Math.cos(a - .42)) + " " + (y2 - s * Math.sin(a - .42)) + "L" + (x2 - s * Math.cos(a + .42)) + " " + (y2 - s * Math.sin(a + .42)) + "Z", cls || "head");
  }
  function sArrow(x1, y1, x2, y2, cls, head) { return sLine(x1, y1, x2, y2, cls) + sHead(x1, y1, x2, y2, head); }
  function poly(pts) { return pts.map(function (p, i) { return (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(""); }
  function smoothPath(p) {
    var d = "M" + p[0][0] + " " + p[0][1];
    for (var i = 0; i < p.length - 1; i++) {
      var a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
      d += "C" + (b[0] + (c[0] - a[0]) / 6) + " " + (b[1] + (c[1] - a[1]) / 6) + " " + (c[0] - (e[0] - b[0]) / 6) + " " + (c[1] - (e[1] - b[1]) / 6) + " " + c[0] + " " + c[1];
    }
    return d;
  }
  function plotSvg(c) {
    var W = c.w || 560, H = c.h || 180, l = c.left || 36, r = 22, t = c.title || c.ylabel ? 28 : 14, b = c.xlabel ? 40 : 24;
    var x0 = c.x[0], x1 = c.x[1], y0 = c.y[0], y1 = c.y[1];
    function X(v) { return l + (v - x0) / (x1 - x0) * (W - l - r); }
    function Y(v) { return t + (y1 - v) / (y1 - y0) * (H - t - b); }
    function map(pts) { return pts.map(function (p) { return [X(p[0]), Y(p[1])]; }); }
    var base = Math.min(Math.max(0, y0), y1), ax = c.axis !== "left" && x0 < 0 && x1 > 0 ? X(0) : l;
    var s = svgOpen(W, H, c.alt) + sArrow(l, Y(base), W - 6, Y(base)) + sArrow(ax, H - b, ax, t - 8);
    (c.xt || []).forEach(function (v) { var a = Array.isArray(v) ? v : [v, String(v)]; s += sLine(X(a[0]), Y(base) - 3, X(a[0]), Y(base) + 3) + sText(X(a[0]), H - b + 15, a[1], "tick"); });
    (c.yt || []).forEach(function (v) { var a = Array.isArray(v) ? v : [v, String(v)]; s += sLine(ax - 3, Y(a[0]), ax + 3, Y(a[0])) + sText(ax - 7, Y(a[0]) + 4, a[1], "tick", "end"); });
    (c.areas || []).forEach(function (p) { s += sPath(poly(map(p)) + "Z", "area"); });
    (c.dash || []).forEach(function (d) { s += sLine(X(d[0]), Y(d[1]), X(d[2]), Y(d[3]), "dash"); });
    if (c.wave) { var wp = [], from = c.wave.from, to = c.wave.to; for (var i = 0; i <= 160; i++) { var v = from + (to - from) * i / 160; wp.push([v, waveAt(c.wave, v)]); } s += sPath(poly(map(wp)), c.wave.dashed ? "sig dashed" : "sig"); }
    if (c.humps) { var hu = c.humps; seq(hu.from, hu.to).forEach(function (n) { var hp = []; for (var j = 0; j <= 30; j++) { var u = -1 + j / 15; hp.push([n + u * hu.half, hu.h * Math.sqrt(Math.max(0, 1 - u * u))]); } s += sPath(poly(map(hp)), "sig") + sLine(X(n), Y(0), X(n), Y(hu.h), "dash"); }); }
    (c.lines || []).forEach(function (p) { s += sPath(poly(map(p)), "sig"); });
    (c.curves || []).forEach(function (p) { s += sPath(poly(map(p.pts)), p.cls); });
    (c.dlines || []).forEach(function (p) { s += sPath(poly(map(p)), "sig dashed"); });
    (c.smooth || []).forEach(function (p) { s += sPath(smoothPath(map(p)), "sig"); });
    /* frequency responses: |H| from the coefficients of z^0, z^-1, z^-2 ... on top (b) and bottom (a); db plots 20·log10 */
    (c.resp || []).forEach(function (h) {
      var rp = [], n = 4000; /* fine enough to reach the tip of a very sharp resonance */
      for (var i = 0; i <= n; i++) { var th = x0 + (x1 - x0) * i / n; if (th < -Math.PI - 1e-9 || th > Math.PI + 1e-9) continue; var v = (h.gain || 1) * respSize(h.b, th) / respSize(h.a, th); if (h.db) v = 20 * Math.log10(v); rp.push([th, Math.min(y1, Math.max(y0, v))]); }
      s += sPath(poly(map(rp)), "sig" + (h.cls ? " " + h.cls : ""));
    });
    /* dashed envelope ±r^n */
    if (c.env) [1, -1].forEach(function (sign) { var ep = []; for (var i = 0; i <= 80; i++) { var v = c.env.from + (c.env.to - c.env.from) * i / 80; ep.push([v, sign * Math.pow(c.env.r, v)]); } s += sPath(poly(map(ep)), "dash-line"); });
    /* cosines: amp·cos(2π fm x), times cos(2π fc x) when fc is set; abs and sign draw envelopes */
    (c.tones || []).forEach(function (o) {
      var tp = [], n = o.n || 1200;
      for (var i = 0; i <= n; i++) { var v = x0 + (x1 - x0) * i / n, y = (o.amp || 1) * Math.cos(2 * Math.PI * o.fm * v); if (o.fc) y *= Math.cos(2 * Math.PI * o.fc * v); tp.push([v, (o.abs ? Math.abs(y) : y) * (o.sign || 1)]); }
      s += sPath(poly(map(tp)), o.cls || "sig");
    });
    var stems = (c.stems || []).slice();
    if (c.damped) seq(c.damped.from, c.damped.to).forEach(function (n) { var d = c.damped; stems.push([n, Math.pow(d.r, n) * (d.th ? Math.sin(n * d.th) : 1)]); });
    if (c.stemwave) seq(c.stemwave.from, c.stemwave.to).forEach(function (n) { stems.push([n, waveAt(c.stemwave, n)]); });
    stems.forEach(function (p) { var hl = (c.hl || []).indexOf(p[0]) >= 0; s += sLine(X(p[0]), Y(base), X(p[0]), Y(p[1]), hl ? "stem hl" : "stem") + sDot(X(p[0]), Y(p[1]), hl ? "pt hl" : "pt", hl ? 5 : 3.5); });
    (c.arrows || []).forEach(function (p) { s += sArrow(X(p[0]), Y(0), X(p[0]), Y(p[1]), "stem hl", "head hl"); });
    (c.marks || []).forEach(function (p) { s += sDot(X(p[0]), Y(p[1])); });
    (c.dims || []).forEach(function (d) { var a = [X(d[0]), Y(d[1]), X(d[2]), Y(d[3])]; s += sLine(a[0], a[1], a[2], a[3], "dim") + sHead(a[0], a[1], a[2], a[3]) + sHead(a[2], a[3], a[0], a[1]); });
    if (c.bracket) { var k0 = X(c.bracket[0]), k1 = X(c.bracket[1]), ky = Y(c.bracket[2]); s += sPath("M" + k0 + " " + (ky + 6) + "V" + ky + "H" + k1 + "V" + (ky + 6), "brk") + sText((k0 + k1) / 2, ky - 5, c.bracket[3], "acc"); }
    if (c.ellipsis !== undefined) s += sText(l + 8, Y(c.ellipsis), "…", "lbl") + sText(W - r - 4, Y(c.ellipsis), "…", "lbl");
    (c.texts || []).forEach(function (a) { s += sText(X(a[0]), Y(a[1]), a[2], "lbl", a[3]); });
    if (c.ylabel) s += sText(ax + 8, t - 12, c.ylabel, "acc", "start");
    if (c.title) s += sText(W - r, 12, c.title, "lbl", "end");
    if (c.xlabel) s += sText((l + W - r) / 2, H - 5, c.xlabel, "lbl");
    return s + "</svg>";
  }
  function respSize(co, th) {
    var re = 0, im = 0;
    co.forEach(function (v, k) { re += v * Math.cos(k * th); im -= v * Math.sin(k * th); });
    return Math.sqrt(re * re + im * im);
  }
  /* complex plane with equal scales: unit circle, shading, × poles and ○ zeros. kind "s" is the s-plane. */
  function zplaneSvg(c) {
    var W = 300, H = 280, cx = 150, cy = 142, R = c.range || 1.45, u = 112 / R, sp = c.kind === "s";
    function X(v) { return cx + v * u; }
    function Y(v) { return cy - v * u; }
    function circle(r, cls) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * u) + '" class="' + cls + '"/>'; }
    function ring(r) { var p = r * u; return "M" + (cx - p) + " " + cy + "a" + p + " " + p + " 0 1 0 " + 2 * p + " 0a" + p + " " + p + " 0 1 0 " + -2 * p + " 0Z"; }
    var s = svgOpen(W, H, c.alt), sr = c.shadeR || 1;
    if (c.shade === "inside") s += circle(sr, "shade");
    if (c.shade === "outside") s += '<path fill-rule="evenodd" class="shade" d="M18 14H282V270H18Z' + ring(sr) + '"/>';
    if (c.shade === "left") s += '<rect x="18" y="20" width="' + (cx - 18) + '" height="244" class="shade"/>';
    s += sArrow(14, cy, 284, cy) + sArrow(cx, 270, cx, 14);
    s += sText(286, cy + 16, sp ? "σ" : "Re(z)", "lbl", "end") + sText(cx + 8, 18, sp ? "jω" : "Im(z)", "lbl", "start");
    if (!sp && c.unit !== false) s += circle(1, "ring") +sText(X(1) + 5, cy + 14, "1", "tick", "start") + sText(X(-1) - 5, cy + 14, "−1", "tick", "end");
    (c.circles || []).forEach(function (r) { s += circle(r, "ring dashed"); });
    (c.rays || []).forEach(function (p) { s += sLine(cx, cy, X(p[0]), Y(p[1]), "dash"); });
    (c.zeros || []).forEach(function (p) { s += circle0(X(p[0]), Y(p[1])); });
    (c.poles || []).forEach(function (p) { var x = X(p[0]), y = Y(p[1]); s += sPath("M" + (x - 6) + " " + (y - 6) + "l12 12m0 -12l-12 12", "pole"); });
    function circle0(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="6" class="zero"/>'; }
    if (c.arc) { var a = []; for (var i = 0; i <= 30; i++) { var t = .15 + i / 30 * 1.1; a.push([X(1.14 * Math.cos(t)), Y(1.14 * Math.sin(t))]); } s += sPath(poly(a), "brk") + sHead(a[29][0], a[29][1], a[30][0], a[30][1], "head hl"); }
    (c.dots || []).forEach(function (p) { s += sDot(X(p[0]), Y(p[1]), "pt hl"); });
    (c.texts || []).forEach(function (a) { s += sText(X(a[0]), Y(a[1]), a[2], "lbl", a[3]); });
    if (c.title) s += sText(8, 14, c.title, "acc", "start");
    return s + "</svg>";
  }
  /* block diagram from parts: wires (arrow at the end unless listed in plain), boxes, adders, gain triangles */
  function sfgSvg(c) {
    var s = svgOpen(c.w, c.h, c.alt);
    function path(p) { return poly(p); }
    (c.wires || []).forEach(function (p) { var n = p.length; s += sPath(path(p), "wire") + sHead(p[n - 2][0], p[n - 2][1], p[n - 1][0], p[n - 1][1]); });
    (c.plain || []).forEach(function (p) { s += sPath(path(p), "wire"); });
    (c.boxes || []).forEach(function (b) { s += '<rect x="' + (b[0] - b[2] / 2) + '" y="' + (b[1] - 17) + '" width="' + b[2] + '" height="34" rx="6" class="zblk"/>' + sText(b[0], b[1] + 5, b[3], "big"); });
    (c.adders || []).forEach(function (a) { s += '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="13" class="zblk"/>' + sText(a[0], a[1] + 5, "+", "big"); });
    /* gain triangle: [x, y, dir ("l", "r" or "u"), label] */
    (c.gains || []).forEach(function (g) {
      var x = g[0], y = g[1];
      var d = g[2] === "l" ? [[x + 10, y - 10], [x - 10, y], [x + 10, y + 10]] : g[2] === "u" ? [[x - 10, y + 10], [x, y - 10], [x + 10, y + 10]] : [[x - 10, y - 10], [x + 10, y], [x - 10, y + 10]];
      s += sPath(poly(d) + "Z", "zblk") + (g[2] === "u" ? sText(x + 16, y + 4, g[3], "acc", "start") : sText(x, y - 15, g[3], "acc"));
    });
    (c.dots || []).forEach(function (p) { s += sDot(p[0], p[1], "node"); });
    (c.texts || []).forEach(function (a) { s += sText(a[0], a[1], a[2], a[4] || "lbl", a[3]); });
    /* draw z⁻¹ as a raised −1: the superscript glyphs come out unevenly spaced in the fallback font */
    return s.replace(/⁻¹/g, '<tspan dy="-6" font-size="11">−1</tspan><tspan dy="6">&#8203;</tspan>') + "</svg>";
  }
  /* RC series loop: source on the left, resistor on top, capacitor on the right */
  function circuitSvg(c) {
    var s = svgOpen(360, 200, c.alt);
    s += sPath("M70 80V30H150L156 18L168 42L180 18L192 42L204 18L210 30H270V92M270 108V170H70V132", "wire");
    s += '<circle cx="70" cy="106" r="26" class="wire"/>' + sText(70, 102, "+", "lbl") + sText(70, 122, "−", "lbl");
    s += sLine(252, 92, 288, 92, "wire") + sLine(252, 108, 288, 108, "wire");
    s += sPath("M270 30H300M270 170H300", "wire") + sDot(303, 30, "node") + sDot(303, 170, "node");
    s += sText(180, 12, "R", "lbl") + sText(244, 104, "C", "lbl");
    s += sArrow(92, 30, 130, 30, "wire") + sText(112, 48, "i(t)", "acc");
    s += sPath("M130 126C150 72 220 74 230 106C236 126 212 138 188 146", "brk") + sHead(212, 136, 186, 147, "head hl") + sText(174, 118, "i(t)", "acc");
    s += sText(312, 62, "+", "lbl") + sText(314, 106, "vC(t)", "acc", "start") + sText(312, 150, "−", "lbl") + sArrow(303, 150, 303, 54, "dim");
    if (c.source) s += sText(36, 100, c.source, "acc", "end");
    if (c.io) s += sText(36, 120, "input", "lbl", "end") + sText(314, 124, "output", "lbl", "start");
    return s + "</svg>";
  }
  /* box with two inputs and two outputs */
  function blockSvg(c) {
    var s = svgOpen(360, 200, c.alt) + '<rect x="125" y="50" width="110" height="110" rx="12" class="wire"/>' + sText(180, 110, "System", "big");
    [75, 135].forEach(function (y) { s += sArrow(25, y, 125, y, "wire") + sArrow(235, y, 335, y, "wire"); });
    return s + sText(72, 110, "Input", "acc") + sText(288, 110, "Output", "acc") + "</svg>";
  }
  /* block diagrams: els = ["w"|"a", x1,y1,x2,y2,...] wire (a = arrowhead at end), ["add",x,y], ["mul",x,y,"r"|"l"|"d"],
     ["box",x,y,w,h,label,cls], ["dash",x,y,w,h], ["shade",x,y,w,h,cls], ["dot",x,y], ["t",x,y,text,cls,anchor] */
  function bdSvg(c) {
    var s = svgOpen(c.w, c.h, c.alt).replace("<svg ", '<svg style="max-width:' + Math.round(c.w * 1.1) + 'px;margin:0 auto" ');
    function rect(x, y, w, h, cls) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" class="' + cls + '"/>'; }
    c.els.forEach(function (e) {
      var t = e[0], x = e[1], y = e[2], i, d, n;
      if (t === "w" || t === "a") {
        d = "M" + x + " " + y; n = e.length;
        for (i = 3; i < n; i += 2) d += "L" + e[i] + " " + e[i + 1];
        s += sPath(d, "wire");
        if (t === "a") s += sHead(e[n - 4], e[n - 3], e[n - 2], e[n - 1], "head bd");
      } else if (t === "add") s += '<circle cx="' + x + '" cy="' + y + '" r="14" class="blk"/>' + sPath("M" + (x - 7) + " " + y + "H" + (x + 7) + "M" + x + " " + (y - 7) + "V" + (y + 7), "wire");
      else if (t === "mul") {
        d = e[3] === "l" ? [13, -13, -13, 0, 13, 13] : e[3] === "d" ? [-13, -13, 0, 13, 13, -13] : [-13, -13, 13, 0, -13, 13];
        s += sPath("M" + (x + d[0]) + " " + (y + d[1]) + "L" + (x + d[2]) + " " + (y + d[3]) + "L" + (x + d[4]) + " " + (y + d[5]) + "Z", "blk");
      } else if (t === "box") s += rect(x, y, e[3], e[4], "blk " + (e[6] || "")) + sText(x + e[3] / 2, y + e[4] / 2 + 5, e[5], "big");
      else if (t === "dash") s += rect(x, y, e[3], e[4], "dash none");
      else if (t === "shade") s += rect(x, y, e[3], e[4], "shade " + (e[5] || ""));
      else if (t === "dot") s += sDot(x, y, "node", 3);
      else if (t === "t") s += sText(x, y, e[3], e[4], e[5]);
    });
    return s + "</svg>";
  }
  function figSvg(c) { return subLabels(c.type === "envdet" ? envdetSvg(c) : c.type === "detector" ? detectorSvg(c) : c.type === "am" ? amSvg(c) : c.type === "circuit" ?circuitSvg(c) : c.type === "block" ? blockSvg(c) : c.type === "bd" ? bdSvg(c) : c.type === "zplane" ? zplaneSvg(c) : c.type === "sfg" ? sfgSvg(c) : plotSvg(c)); }
  /* f_{c} in a figure label becomes a subscript (not for use in alt text) */
  function subLabels(s) { return s.replace(/_\{([^}]*)\}/g, '<tspan dy="3" font-size="9">$1</tspan><tspan dy="-3">&#8203;</tspan>'); }
  /* plot slider kinds: each returns the label text and, optionally, a plot config */
  var SLIDERS = {
    /* step size of a B-bit converter over a ±10 V range */
    bits: function (c, v) {
      var dv = 20 / (Math.pow(2, v) - 1), pts = [];
      for (var i = 0; i <= 240; i++) { var x = i / 240, q = Math.round((9 * Math.sin(2 * Math.PI * x) + 10) / dv) * dv - 10; if (i) pts.push([x, pts[pts.length - 1][1]]); pts.push([x, q]); }
      c.wave = { kind: "sin", amp: 9, per: 1, from: 0, to: 1, dashed: true }; c.lines = [pts];
      return { cfg: c, text: "B = " + v + " · " + Math.pow(2, v) + " levels · ΔV = " + (dv >= 1 ? dv.toFixed(2) + " V" : (dv * 1000).toFixed(dv < 0.01 ? 2 : 0) + " mV") };
    },
    /* SQNR of a B-bit converter with a sine wave input */
    sqnr: function (c, v) { return { text: "B = " + v + " · " + Math.pow(2, v) + " levels · SQNR ≈ " + (6.02 * v + 1.76).toFixed(1) + " dB" }; },
    /* copies of a triangular spectrum (highest frequency c.fmax) every fs */
    fs: function (c, v) {
      var m = c.fmax, over = 2 * m > v;
      c.lines = [-3, -2, -1, 0, 1, 2, 3].map(function (n) { var mid = n * v; return clipLine([[mid - m, 0], [mid, 1], [mid + m, 0]], c.x[0], c.x[1]); }).filter(function (l) { return l.length > 1; });
      c.areas = [];
      if (over) [-3, -2, -1, 0, 1, 2].forEach(function (n) {
        var mid = (n + 0.5) * v, half = m - v / 2;
        if (mid - half >= c.x[0] && mid + half <= c.x[1]) c.areas.push([[mid - half, 0], [mid, 1 - v / (2 * m)], [mid + half, 0]]);
      });
      c.dash = [[-v / 2, 0, -v / 2, 1.15], [v / 2, 0, v / 2, 1.15]];
      return { cfg: c, text: "fs = " + v + " kHz · fs/2 = " + v / 2 + " kHz · " + (over ? "copies overlap: aliasing" : "no overlap") };
    },
    /* coherent detector output scaled by cos φ, φ in degrees */
    cosphi: function (c, v) {
      var a = Math.cos(v * Math.PI / 180); if (Math.abs(a) < 0.0005) a = 0;
      c.wave.amp = a;
      return { cfg: c, text: "φ = " + v + "° · cos φ = " + a.toFixed(3) + (a === 0 ? " · zero output" : a < 0 ? " · inverted" : "") };
    },
    /* samples of 10 sin(300πt + φ) at fs = 300 Hz */
    phase: function (c, v) {
      var ph = v * Math.PI, a = 10 * Math.sin(ph);
      c.wave.ph = c.stemwave.ph = ph;
      return { cfg: c, text: "φ = " + v.toFixed(2) + "π · x[n] = (-1)^n × " + (Math.abs(a) < 0.005 ? "0" : a.toFixed(2)) };
    }
  };
  /* keep the part of a polyline that lies between lo and hi */
  function clipLine(pts, lo, hi) {
    var out = [];
    for (var i = 0; i < pts.length - 1; i++) {
      var a = pts[i], b = pts[i + 1];
      if (b[0] <= lo || a[0] >= hi) continue;
      var p = a[0] < lo ? [lo, a[1] + (b[1] - a[1]) * (lo - a[0]) / (b[0] - a[0])] : a;
      var q = b[0] > hi ? [hi, a[1] + (b[1] - a[1]) * (hi - a[0]) / (b[0] - a[0])] : b;
      if (!out.length) out.push(p);
      out.push(q);
    }
    return out;
  }
  /* slider kinds that build their whole frame: each returns { text, html } */
  function stemPlot(c, stems, y, label, extra) {
    var cfg = { h: c.h || 170, x: c.x, y: y, xt: c.xt, yt: c.yt, stems: stems, ylabel: label, alt: c.alt || label };
    for (var key in extra || {}) cfg[key] = extra[key];
    return plotSvg(cfg);
  }
  var FRAMES = {
    /* a series of diagrams: slider.frames = [{ text, fig }] */
    stepper: function (c, v) { var f = c.slider.frames[v - 1]; return { text: f.text, html: figSvg(f.fig) }; },
    power:function (c, v) {
      var st = seq(0, 8).map(function (n) { return [n, Math.pow(v, n)]; }), top = Math.max(1, Math.pow(v, 8));
      return { text: "a = " + v.toFixed(2) + (v > 1 ? " · grows" : v < 1 ? " · decays" : " · stays at 1"), html: stemPlot(c, st, [0, top * 1.15], "h[n] = a^n u[n]", { yt: [1] }) };
    },
    stability: function (c, v) {
      var m = Math.abs(v), st = seq(0, 10).map(function (n) { return [n, Math.pow(m, n)]; });
      var part = st.reduce(function (t, p) { return t + p[1]; }, 0), top = Math.max(1, Math.pow(m, 10));
      return { text: "a = " + v.toFixed(2) + " · first 11 terms: " + part.toFixed(2) + (m < 1 ? " · S = " + (1 / (1 - m)).toFixed(2) + " · stable" : " · S unbounded · unstable"),
        html: stemPlot(c, st, [0, top * 1.15], "|a|^n", { yt: [1] }) };
    },
    impulses: function (c, v) {
      var T = c.slider.terms, on = {};
      T.slice(0, v).forEach(function (t) { on[t[0]] = t[1]; });
      var st = seq(Math.ceil(c.x[0]), Math.floor(c.x[1] - 1)).map(function (n) { return [n, on[n] || 0]; });
      var texts = T.slice(0, v).map(function (t) { return [t[0], t[1] + (t[1] < 0 ? -0.45 : 0.3), t[2]]; });
      return { text: v ? "p[n] = " + T.slice(0, v).map(function (t) { return t[3]; }).join(" + ") : "no impulses added yet",
        html: stemPlot(c, st, c.y, "p[n]", { texts: texts, h: c.h || 200 }) };
    },
    /* flip and shift: x fixed, flipped h slides one box per step */
    slide: function (c, v) {
      var x = c.slider.x, h = c.slider.h, cols = seq(1 - h.length, x.length + h.length - 2), terms = [], sum = 0;
      function at(a, i) { return i >= 0 && i < a.length ? a[i] : ""; }
      function row(name, f) {
        return "<tr><th>" + name + "</th>" + cols.map(function (i) { var on = at(x, i) !== "" && at(h, v - i) !== ""; return '<td class="' + (on ? "on" : "") + '">' + f(i) + "</td>"; }).join("") + "</tr>";
      }
      cols.forEach(function (i) { if (at(x, i) !== "" && at(h, v - i) !== "") { terms.push(at(x, i) + "·" + at(h, v - i)); sum += at(x, i) * at(h, v - i); } });
      return { text: "shift n = " + v, html: '<div class="scroll"><table class="slide"><tbody>' + row("i", function (i) { return i; }) + row("x[i]", function (i) { return at(x, i); }) +
        row("h[" + v + "-i]", function (i) { return at(h, v - i); }) + '</tbody></table></div><p class="slide-sum">y[' + v + "] = " + terms.join(" + ") + " = <b>" + sum + "</b></p>" };
    },
    /* the same idea as plots: h[n-i], the product, and y[n] built so far */
    graph: function (c, v) {
      var x = c.slider.x, h = c.slider.h, is = seq(c.x[0] + 1, c.x[1] - 1);
      function at(a, i) { return i >= 0 && i < a.length ? a[i] : 0; }
      function y(n) { return is.reduce(function (t, i) { return t + at(x, i) * at(h, n - i); }, 0); }
      var fold = is.map(function (i) { return [i, at(h, v - i)]; }), prod = is.map(function (i) { return [i, at(x, i) * at(h, v - i)]; });
      var out = is.map(function (n) { return [n, n <= v ? y(n) : 0]; });
      return { text: "n = " + v + " · y[" + v + "] = " + +y(v).toFixed(3), html: stemPlot(c, fold, [0, 1.3], "h[" + v + "-i]", { h: 130 }) +
        stemPlot(c, prod, [0, 1.3], "x[i] h[" + v + "-i]", { h: 130 }) + stemPlot(c, out, [0, 2.1], "y[n] so far", { h: 140, hl: [v], yt: [1, 2] }) };
    }
  };
  /* AM waveforms: s(x) = [1 + mu·m(x)]·cos(2π·fc·x) for x from 0 to 1.
     msg "cos" (per periods) or "wavy"; show "am" (default), "message" or "carrier" */
  var WAVY = [[0, .7], [.12, .66], [.28, .38], [.42, .26], [.56, -.15], [.66, -.75], [.74, -1], [.84, -.78], [.92, -.15], [1, .3]];
  function wavyAt(x) {
    var i = 0; while (i < WAVY.length - 2 && x > WAVY[i + 1][0]) i++;
    var a = WAVY[i], b = WAVY[i + 1], p = WAVY[i - 1] || a, n = WAVY[i + 2] || b, d = b[0] - a[0], u = (x - a[0]) / d, u2 = u * u, u3 = u2 * u;
    var m0 = (b[1] - p[1]) / (b[0] - p[0]) * d, m1 = (n[1] - a[1]) / (n[0] - a[0]) * d;
    return (2 * u3 - 3 * u2 + 1) * a[1] + (u3 - 2 * u2 + u) * m0 + (-2 * u3 + 3 * u2) * b[1] + (u3 - u2) * m1;
  }
  function amSvg(c) {
    var W = c.w || 560, H = c.h || 170, l = c.left || 40, r = 18, t = c.title || c.ylabel ? 24 : 10, b = c.xt ? 22 : 10;
    var show = c.show || "am", mu = show === "carrier" ? 0 : (c.mu || 0), fc = c.fc || 24, per = c.per || 2;
    var peak = c.peak || (show === "am" ? 1 + mu : 1) * 1.12, mid = t + (H - t - b) / 2, u = (H - t - b) / 2 / peak;
    function m(x) { return c.msg === "wavy" ? wavyAt(x) : Math.cos(2 * Math.PI * per * x); }
    function X(x) { return l + x * (W - l - r); }
    function Y(v) { return mid - v * u; }
    function curve(f, n, cls) { var p = []; for (var i = 0; i <= n; i++) p.push([X(i / n), Y(f(i / n))]); return sPath(poly(p), cls); }
    var s = svgOpen(W, H, c.alt) + sArrow(l, mid, W - 4, mid) + sArrow(l, H - b, l, t - 6);
    s += sText(W - 6, mid + 14, "t", "lbl", "end");
    if (show === "message") s += curve(m, 240, "sig");
    else {
      s += curve(function (x) { return (1 + mu * m(x)) * Math.cos(2 * Math.PI * fc * x); }, fc * 20, "sig am");
      if (show === "am" && c.env !== false) [1, -1].forEach(function (k) { s += curve(function (x) { return k * (1 + mu * m(x)); }, 240, "dash-line"); });
    }
    (c.levels || []).forEach(function (v) { s += sLine(l, Y(v[0]), X(v[2] || 0), Y(v[0]), "dash") + sText(l - 5, Y(v[0]) + 4, v[1], "tick", "end"); });
    (c.xt || []).forEach(function (v) { s += sLine(X(v[0]), mid - 3, X(v[0]), mid + 3) + sText(X(v[0]), H - 6, v[1], "tick"); });
    if (c.reversals) {
      var at = [], n = 600, prev = 1 + mu * m(0);
      for (var i = 1; i <= n; i++) { var v = 1 + mu * m(i / n); if (v * prev < 0) at.push(i / n); prev = v; }
      if (at.length) {
        var lx = X((at[0] + at[at.length - 1]) / 2), ly = Y(peak * .72);
        at.forEach(function (x) { s += sArrow(lx, ly + 5, X(x), mid - 3, "brk", "head hl"); });
        s += sText(lx, ly, "Phase reversals", "acc");
      }
    }
    if (c.ylabel) s += sText(l + 7, t - 10, c.ylabel, "acc", "start");
    if (c.title) s += sText(W - 6, 12, c.title, "lbl", "end");
    return s + "</svg>";
  }
  /* AM wave with a slider for the modulation factor */
  FRAMES.amwave = function (c, v) {
    var cfg = {}; for (var key in c) cfg[key] = c[key];
    cfg.mu = v;
    var what = v === 0 ? "no modulation" : v < 1 ? "below 100%" : v === 1 ? "100%: envelope touches zero" : "overmodulation";
    return { text: "µ = " + v.toFixed(1) + " · " + what, html: amSvg(cfg) };
  };
  /* stacked bar of carrier and side-frequency power, in units of Pc */
  FRAMES.ampower = function (c, v) {
    var side = v * v / 4, total = 1 + 2 * side, x = 10, u = 540 / 1.5;
    var s = svgOpen(560, 96, c.alt);
    function block(size, cls, name, value) {
      var w = size * u;
      if (w > 0) s += '<rect x="' + x + '" y="22" width="' + w + '" height="36" class="' + cls + '"/>';
      if (name) s += sText(x + w / 2, 14, name, "lbl") + sText(x + w / 2, 76, value, "tick");
      x += w;
    }
    block(1, "zblk", "Carrier Pc", "1.00 Pc");
    var from = x;
    block(side, "area"); block(side, "area");
    if (side > 0) {
      var mid = Math.min((from + x) / 2, 500);
      s += sText(mid, 14, "LSB + USB", "acc") + sText(mid, 76, side.toFixed(3) + " Pc each", "tick");
    }
    return { text: "µ = " + v.toFixed(1) + " · sidebands " + (2 * side).toFixed(3) + " Pc · total " + total.toFixed(3) + " Pc", html: s + "</svg>" };
  };

  /* envelope detector: output = input while it is above the decaying capacitor voltage, otherwise the decayed voltage.
     message 1 + depth·cos(2πx), carrier fc, time constant rc; show lists the curves: "am", "env", "out", "ideal" */
  function detectorRun(c) {
    var n = 2400, x1 = c.span || 2, d = c.depth === undefined ? 0.5 : c.depth, fall = Math.exp(-x1 / n / (c.rc || 0.1));
    var r = { am: [], env: [], out: [], over: 0 }, v = 0;
    for (var i = 0; i <= n; i++) {
      var x = x1 * i / n, e = 1 + d * Math.cos(2 * Math.PI * x), a = e * Math.cos(2 * Math.PI * (c.fc || 24) * x);
      v = Math.max(a, v * fall); r.over = Math.max(r.over, v - e);
      r.am.push([x, a]); r.env.push([x, e]); r.out.push([x, v]);
    }
    r.ideal = r.env;
    return r;
  }
  function envdetSvg(c) {
    var r = detectorRun(c), cfg = {}, show = c.show || ["am", "env", "out"], W = c.w || 560;
    var cls = { am: "sig car", env: "sig env", out: "sig out", ideal: "sig" };
    for (var key in c) cfg[key] = c[key];
    cfg.x = [0, c.span || 2]; cfg.curves = show.map(function (s) { return { pts: r[s], cls: cls[s] }; });
    var svg = plotSvg(cfg), x = W - 22, names = c.names || {}, leg = "";
    show.slice().reverse().forEach(function (s) {
      if (!names[s]) return;
      leg += sText(x, 12, names[s], "lbl", "end"); x -= names[s].length * 7.3 + 6;
      leg += sLine(x - 20, 8, x, 8, cls[s]); x -= 36;
    });
    return svg.replace("</svg>", leg + "</svg>");
  }
  FRAMES.envdet = function (c, v) {
    var cfg = {}; for (var key in c) cfg[key] = c[key];
    cfg.rc = v;
    var cycles = v * (c.fc || 24), what = detectorRun(cfg).over > 0.02 ? "too large: clipping" : cycles < 2 ? "too small: ripple" : "suitable compromise";
    return { text: "RL C = " + cycles.toFixed(1) + " carrier periods · " + what, html: envdetSvg(cfg) };
  };
  /* envelope detector circuit. mode "charge" / "discharge" lights up one loop; without it every part is labelled.
     parts: true adds buttons that highlight a part */
  var DET_PARTS = [["src", "AM input"], ["rs", "R_{s}"], ["d", "Diode"], ["c", "C"], ["rl", "R_{L}"]];
  function detectorSvg(c) {
    var m = c.mode, W = m ? 320 : 440, xs = m ? 40 : 100, xr = m ? 62 : 140, xd = m ? 158 : 222, xc = m ? 215 : 300, xl = m ? 275 : 375, T = 50, G = 170;
    var A = m === "discharge" ? " off" : m ? " hot" : "", B = m === "charge" ? " off" : m ? " hot" : "", C = m ? " hot" : "";
    function part(id, cls, body) { return '<g class="part' + cls + '" data-part="' + id + '">' + body + "</g>"; }
    function wire(d, cls) { return '<g class="part' + cls + '">' + sPath(d, "wire") + "</g>"; }
    function box(x, y, w, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" class="hit"/>'; }
    var s = svgOpen(W, 200, c.alt);
    s += wire("M" + xs + " 90V" + T + "H" + xr + "M" + (xr + 40) + " " + T + "H" + (xd - 12) + "M" + (xd + 12) + " " + T + "H" + xc + "M" + xs + " 130V" + G + "H" + xc, A);
    s += wire("M" + xc + " " + T + "H" + xl + "V80M" + xl + " 140V" + G + "H" + xc, B);
    s += part("src", A, box(xs - 24, 86, 48, 48) + '<circle cx="' + xs + '" cy="110" r="20" class="wire"/>' + sPath("M" + (xs - 11) + " 110q5.5 -14 11 0t11 0", "wire") + (m ? "" : sText(xs - 26, 114, "AM input", "lbl", "end")));
    s += part("rs", A, box(xr, T - 34, 40, 48) + sPath("M" + xr + " " + T + "l4 -9l8 18l8 -18l8 18l8 -18l4 9", "wire") + sText(xr + 20, T - 18, "R_{s}"));
    s += part("d", A, box(xd - 20, T - 34, 40, 50) + (m === "discharge" ?
      sPath("M" + (xd - 12) + " " + T + "L" + (xd + 9) + " " + (T - 14), "wire") + sDot(xd - 12, T, "node", 3) + sDot(xd + 12, T, "node", 3) + sText(xd, T + 22, "diode OFF") :
      sPath("M" + (xd - 12) + " " + (T - 12) + "V" + (T + 12) + "L" + (xd + 12) + " " + T + "Z", "wire solid") + sPath("M" + (xd + 12) + " " + (T - 13) + "V" + (T + 13), "wire") + sText(xd, T - 18, m ? "r_{f} (diode)" : "Diode")));
    s += part("c", C, box(xc - 22, 84, 44, 52) + sPath("M" + xc + " " + T + "V104M" + xc + " 114V" + G + "M" + (xc - 16) + " 104H" + (xc + 16) + "M" + (xc - 16) + " 114H" + (xc + 16), "wire") + sText(xc - 22, 113, "C", "lbl", "end"));
    s += part("rl", B, box(xl - 14, 78, 48, 64) + sPath("M" + xl + " 80l-9 5l18 10l-18 10l18 10l-18 10l18 10l-9 5", "wire") + sText(xl + 16, 114, "R_{L}", "lbl", "start"));
    s += sDot(xc, T, "node", 3) + sDot(xc, G, "node", 3);
    if (!m) s += sText(xl + 10, T - 14, "Output v_{C}(t)", "acc", "end") + sDot(xl, T, "pt hl", 4);
    if (m === "charge") s += sHead(xd + 34, T, xd + 46, T, "head hl") + sHead(xc, 70, xc, 84, "head hl") + sHead(xd, G, xd - 12, G, "head hl");
    if (m === "discharge") s += sHead(xc + 24, T, xc + 38, T, "head hl") + sHead(xl, 60, xl, 74, "head hl") + sHead(xc + 38, G, xc + 24, G, "head hl");
    if (c.title) s += sText(W / 2, 194, c.title, "acc");
    return s + "</svg>";
  }
  function partButtons(fig) {
    var row = document.createElement("div"), pinned = null; row.className = "parts";
    row.innerHTML = DET_PARTS.map(function (p) { return '<button type="button" class="btn" data-part="' + p[0] + '" aria-pressed="false">' + p[1].replace(/_\{(.*?)\}/, "<sub>$1</sub>") + "</button>"; }).join("");
    fig.appendChild(row);
    var all = Array.prototype.slice.call(fig.querySelectorAll("[data-part]"));
    function light(id) { all.forEach(function (e) { var on = e.getAttribute("data-part") === id; e.classList.toggle("on", on); if (e.tagName === "BUTTON") e.setAttribute("aria-pressed", String(on)); }); }
    all.forEach(function (e) {
      var id = e.getAttribute("data-part");
      e.addEventListener("mouseenter", function () { light(id); });
      e.addEventListener("mouseleave", function () { light(pinned); });
      e.addEventListener("click", function () { pinned = pinned === id ? null : id; light(pinned); });
    });
  }

  /* slider figures: shift a sequence by k, change the base of an exponential, or any FRAMES kind */
  function sliderFig(fig, c) {
    var sl = c.slider, id = "sl" + Math.random().toString(36).slice(2, 7);
    fig.innerHTML = '<div class="slider"><label for="' + id + '">' + esc(sl.label) + '</label><input type="range" id="' + id + '" min="' + sl.min + '" max="' + sl.max + '" step="' + sl.step + '" value="' + sl.value + '"><output for="' + id + '" aria-live="polite"></output></div><div></div>';
    var input = $("input", fig), out = $("output", fig), view = fig.lastChild;
    function draw() {
      var v = +input.value, cfg = JSON.parse(JSON.stringify(c)), text;
      if (SLIDERS[sl.kind]) { var res = SLIDERS[sl.kind](cfg, v); out.textContent = res.text; view.innerHTML = res.cfg ? plotSvg(res.cfg) : ""; return; }
      if (FRAMES[sl.kind]) { var f = FRAMES[sl.kind](c, v); out.textContent = f.text; view.innerHTML = f.html; return; }
      if (sl.kind === "shift") {
        var vals = {}; sl.base.forEach(function (p) { vals[p[0] + v] = p[1]; });
        cfg.stems = seq(c.x[0] + 1, c.x[1] - 1).map(function (n) { return [n, vals[n] || 0]; });
        cfg.hl = [v];
        cfg.ylabel = v === 0 ? "x[n]" : "x[n " + (v > 0 ? "- " + v : "+ " + -v) + "]";
        text = "k = " + v + (v > 0 ? " · delay by " + v : v < 0 ? " · advance by " + -v : " · no shift");
      } else {
        cfg.stems = seq(0, 10).map(function (n) { return [n, Math.pow(v, n)]; });
        var top = Math.max(1, Math.pow(v, 10)), nice = top > 1 ? Math.ceil(top) : 1;
        cfg.y = [0, nice * 1.15]; cfg.yt = [1]; if (nice > 1) cfg.yt.push(nice);
        text = "α = " + v.toFixed(2) + (v > 1 ? " · |α| > 1, grows" : v < 1 ? " · |α| < 1, decays" : "");
      }
      out.textContent = text; view.innerHTML = plotSvg(cfg);
    }
    input.addEventListener("input", draw); draw();
  }
  function buildFigures() {
    Array.prototype.forEach.call(document.querySelectorAll("figure[data-fig]"), function (fig) {
      var c; try { c = JSON.parse($("script", fig).textContent); } catch (e) { return; }
      if (c.slider) sliderFig(fig, c);
      else fig.innerHTML = figSvg(c);
      if (c.parts) partButtons(fig);
    });
  }

  /* ---------- keyboard ---------- */
  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var tag = (document.activeElement && document.activeElement.tagName) || "";
    if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
    if (!PG || $("dialog[open]")) return;
    if (e.key === "ArrowLeft" && IDX > 0) location.href = withLang(pageUrl(L.pages[IDX - 1]), LANG);
    else if (e.key === "ArrowRight") location.href = withLang(nextUrl(), LANG);
    else if (quizKeyHandler) quizKeyHandler(e);
  });

  document.addEventListener("DOMContentLoaded", function () {
    ctx(); buildLang(); renderTop(); buildHome(); buildModule(); buildLesson();
    if (PG) { buildReading(); buildMath(); buildFigures(); buildQuiz(); buildLab(); }
    sync().catch(function () {});
  });
})();
