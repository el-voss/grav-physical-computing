/*
 * MINTorials Theme – Interaktion
 * - Seitenleiste ein-/ausblenden (Desktop: eingeklappt merken, Mobil: Overlay)
 * - Menübaum: jeder Gliederungspunkt frei auf-/zuklappbar, Zustand wird gemerkt
 * - Besuchte Seiten markieren, Verlauf löschen
 * - Hell-/Dunkelmodus
 * - Vollbild für Aufgaben/Projekte, Kopierbutton für Code, Lightbox für Bilder
 * Ohne Abhängigkeiten (kein jQuery nötig).
 */
(function () {
  'use strict';

  var root = document.documentElement;
  var body = document.body;
  var MOBILE = window.matchMedia('(max-width: 1100px)');
  var KEY_SIDEBAR = 'mt-sidebar';
  var KEY_NAV = 'mt-nav';
  var KEY_VISITED = 'mt-visited';
  var KEY_THEME = 'mt-theme';

  var store = {
    get: function (key, fallback) {
      try {
        var v = localStorage.getItem(key);
        return v === null ? fallback : JSON.parse(v);
      } catch (e) { return fallback; }
    },
    set: function (key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
    },
    raw: function (key, value) {
      try {
        if (value === undefined) { return localStorage.getItem(key); }
        if (value === null) { localStorage.removeItem(key); } else { localStorage.setItem(key, value); }
      } catch (e) {}
      return null;
    }
  };

  // Beim ersten Rendern keine Animation der Seitenleiste
  root.classList.add('no-transition');
  window.requestAnimationFrame(function () {
    window.requestAnimationFrame(function () { root.classList.remove('no-transition'); });
  });

  /* ------------------------------------------------------------------
   * Seitenleiste
   * ------------------------------------------------------------------ */
  var sidebar = document.getElementById('sidebar');
  var mainToggle = document.getElementById('sidebar-toggle');

  function sidebarVisible() {
    return MOBILE.matches ? root.classList.contains('sidebar-open') : !root.classList.contains('sidebar-collapsed');
  }

  function syncSidebarAria() {
    if (mainToggle) { mainToggle.setAttribute('aria-expanded', sidebarVisible() ? 'true' : 'false'); }
    if (sidebar) {
      if (MOBILE.matches && !sidebarVisible()) { sidebar.setAttribute('inert', ''); }
      else { sidebar.removeAttribute('inert'); }
    }
  }

  function toggleSidebar(force) {
    if (MOBILE.matches) {
      var open = typeof force === 'boolean' ? force : !root.classList.contains('sidebar-open');
      root.classList.toggle('sidebar-open', open);
      if (open) {
        var search = sidebar && sidebar.querySelector('.nav-item.is-active .nav-link, .nav-link');
        if (search) { search.focus({ preventScroll: true }); }
      }
    } else {
      var collapsed = typeof force === 'boolean' ? !force : !root.classList.contains('sidebar-collapsed');
      root.classList.toggle('sidebar-collapsed', collapsed);
      store.raw(KEY_SIDEBAR, collapsed ? 'collapsed' : 'open');
    }
    syncSidebarAria();
  }

  document.querySelectorAll('[data-sidebar-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () { toggleSidebar(); });
  });
  document.querySelectorAll('[data-sidebar-close]').forEach(function (el) {
    el.addEventListener('click', function () { toggleSidebar(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && MOBILE.matches && root.classList.contains('sidebar-open')) {
      toggleSidebar(false);
      if (mainToggle) { mainToggle.focus(); }
    }
  });
  var onMediaChange = function () {
    root.classList.remove('sidebar-open');
    syncSidebarAria();
  };
  if (MOBILE.addEventListener) { MOBILE.addEventListener('change', onMediaChange); }
  else if (MOBILE.addListener) { MOBILE.addListener(onMediaChange); }
  syncSidebarAria();

  /* ------------------------------------------------------------------
   * Menübaum
   * ------------------------------------------------------------------ */
  var remember = body.getAttribute('data-remember-nav') !== 'false';
  var navState = remember ? store.get(KEY_NAV, {}) : {};
  var navItems = Array.prototype.slice.call(document.querySelectorAll('.nav-item.has-children'));

  function setOpen(item, open, persist) {
    item.classList.toggle('is-open', open);
    var btn = item.querySelector(':scope > .nav-row > .nav-toggle');
    if (btn) { btn.setAttribute('aria-expanded', open ? 'true' : 'false'); }
    if (persist && remember) {
      navState[item.getAttribute('data-nav-id')] = open ? 1 : 0;
    }
  }

  function saveNav() { if (remember) { store.set(KEY_NAV, navState); } }

  // Gespeicherten Zustand anwenden; der Pfad zur aktuellen Seite bleibt immer geöffnet
  navItems.forEach(function (item) {
    var id = item.getAttribute('data-nav-id');
    var inTrail = item.classList.contains('is-parent') || item.classList.contains('is-active');
    if (inTrail) { setOpen(item, true, false); return; }
    if (Object.prototype.hasOwnProperty.call(navState, id)) { setOpen(item, navState[id] === 1, false); }
  });

  document.querySelectorAll('.nav-toggle').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var item = btn.closest('.nav-item');
      setOpen(item, !item.classList.contains('is-open'), true);
      saveNav();
    });
  });

  var expandAll = document.querySelector('[data-nav-expand-all]');
  var collapseAll = document.querySelector('[data-nav-collapse-all]');
  if (expandAll) {
    expandAll.addEventListener('click', function () {
      navItems.forEach(function (item) { setOpen(item, true, true); });
      saveNav();
    });
  }
  if (collapseAll) {
    collapseAll.addEventListener('click', function () {
      navItems.forEach(function (item) { setOpen(item, false, true); });
      saveNav();
    });
  }

  // Aktuelle Seite im Menü sichtbar machen
  var active = document.querySelector('.nav-item.is-active > .nav-row');
  var scroller = document.querySelector('.sidebar-scroll');
  if (active && scroller) {
    var a = active.getBoundingClientRect();
    var s = scroller.getBoundingClientRect();
    if (a.top < s.top || a.bottom > s.bottom) {
      scroller.scrollTop += a.top - s.top - s.height / 3;
    }
  }

  /* ------------------------------------------------------------------
   * Besuchte Seiten
   * ------------------------------------------------------------------ */
  if (body.getAttribute('data-show-visited') !== 'false') {
    var visited = store.get(KEY_VISITED, []);
    var url = body.getAttribute('data-url');
    if (url && visited.indexOf(url) === -1) {
      visited.push(url);
      store.set(KEY_VISITED, visited);
    }
    document.querySelectorAll('[data-nav-id]').forEach(function (li) {
      if (visited.indexOf(li.getAttribute('data-nav-id')) !== -1) { li.classList.add('visited'); }
    });
  }

  var clearHistory = document.querySelector('[data-clear-history]');
  if (clearHistory) {
    clearHistory.addEventListener('click', function () {
      store.raw(KEY_VISITED, null);
      store.raw(KEY_NAV, null);
      try { sessionStorage.clear(); } catch (e) {}
      window.location.reload();
    });
  }

  /* ------------------------------------------------------------------
   * Hell-/Dunkelmodus
   * ------------------------------------------------------------------ */
  function currentTheme() {
    var t = root.getAttribute('data-theme');
    if (t === 'light' || t === 'dark') { return t; }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      store.raw(KEY_THEME, next);
    });
  });

  /* ------------------------------------------------------------------
   * Aufgaben/Projekte im Vollbild
   * ------------------------------------------------------------------ */
  function addFullscreen(selector, cls) {
    document.querySelectorAll(selector + ' > h4').forEach(function (h4) {
      var box = h4.parentElement;
      if (box.querySelector(':scope > .' + cls.replace('-fullscreen', '-actions'))) { return; }
      var wrap = document.createElement('div');
      wrap.className = cls.replace('-fullscreen', '-actions');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.title = 'Erweitern';
      btn.setAttribute('aria-label', 'Erweitern');
      btn.setAttribute('aria-pressed', 'false');
      btn.innerHTML = '<i class="fa fa-expand" aria-hidden="true"></i>';
      wrap.appendChild(btn);
      h4.insertAdjacentElement('afterend', wrap);

      btn.addEventListener('click', function () {
        var on = !box.classList.contains(cls);
        box.classList.toggle(cls, on);
        root.classList.toggle('has-fullscreen', !!document.querySelector('.aufgabe-fullscreen, .projekt-fullscreen'));
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        btn.title = on ? 'Verkleinern' : 'Erweitern';
        btn.setAttribute('aria-label', btn.title);
        btn.innerHTML = '<i class="fa ' + (on ? 'fa-compress' : 'fa-expand') + '" aria-hidden="true"></i>';
        if (on) { box.scrollTop = 0; } else { box.scrollIntoView({ block: 'start' }); }
      });
    });
  }
  addFullscreen('.aufgabe', 'aufgabe-fullscreen');
  addFullscreen('.projekt', 'projekt-fullscreen');

  // Ankerlinks (Anchors-Plugin bzw. Page-TOC) neben die Vollbild-Schaltfläche setzen
  function moveTaskAnchors() {
    document.querySelectorAll('.aufgabe-actions, .projekt-actions').forEach(function (wrap) {
      var h4 = wrap.previousElementSibling;
      if (!h4 || h4.tagName !== 'H4') { return; }
      // Anchors-Plugin (per JS) bevorzugen, sonst Page-TOC-Anker (serverseitig); nie beide anzeigen
      var js = h4.querySelector(':scope > .anchorjs-link');
      var toc = h4.querySelector(':scope > .toc-anchor');
      var anchor = js || toc;
      if (js && toc) { toc.remove(); }
      if (anchor) { wrap.insertBefore(anchor, wrap.firstChild); }
    });
  }
  // Hinweis: Dieses Skript läuft (defer) noch vor DOMContentLoaded, also bevor die Anker existieren.
  if (document.readyState === 'complete') {
    moveTaskAnchors();
  } else {
    document.addEventListener('DOMContentLoaded', moveTaskAnchors);
    window.addEventListener('load', moveTaskAnchors);
  }
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') { return; }
    var fs = document.querySelector('.aufgabe-fullscreen, .projekt-fullscreen');
    if (fs) {
      var btn = fs.querySelector('.aufgabe-actions button, .projekt-actions button');
      if (btn) { btn.click(); }
    }
  });

  /* ------------------------------------------------------------------
   * Zusammenfassungen: Überschrift nicht doppelt anzeigen
   * <summary>Zusammenfassung: X</summary> + Hinweisbox mit "#### X"
   * ------------------------------------------------------------------ */
  function norm(t) { return (t || '').replace(/\s+/g, ' ').trim().toLowerCase(); }
  document.querySelectorAll('details.details').forEach(function (det) {
    var summary = det.querySelector(':scope > summary');
    var notice = det.querySelector(':scope > .details__content > .notices:first-child');
    if (!summary || !notice) { return; }
    var heading = notice.firstElementChild;
    if (!heading || !/^H[1-6]$/.test(heading.tagName)) { return; }
    var h = norm(heading.textContent);
    var s = norm(summary.textContent);
    if (h && (s === h || s.slice(-h.length) === h)) { heading.classList.add('is-duplicate-heading'); }
  });

  /* ------------------------------------------------------------------
   * Code kopieren
   * ------------------------------------------------------------------ */
  if (navigator.clipboard) {
    document.querySelectorAll('.content pre > code').forEach(function (code) {
      var pre = code.parentElement;
      if (pre.querySelector('.copy-code')) { return; }
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'copy-code';
      btn.textContent = 'Kopieren';
      btn.addEventListener('click', function () {
        navigator.clipboard.writeText(code.innerText.replace(/^\$\s/gm, '')).then(function () {
          btn.textContent = 'Kopiert!';
          btn.classList.add('is-copied');
          setTimeout(function () {
            btn.textContent = 'Kopieren';
            btn.classList.remove('is-copied');
          }, 1800);
        });
      });
      pre.appendChild(btn);
    });
  }

  /* ------------------------------------------------------------------
   * Lightbox für Bilder mit ?lightbox
   * ------------------------------------------------------------------ */
  var lastFocus = null;
  function closeLightbox() {
    var lb = document.querySelector('.mt-lightbox');
    if (lb) { lb.remove(); }
    root.classList.toggle('has-fullscreen', !!document.querySelector('.aufgabe-fullscreen, .projekt-fullscreen'));
    if (lastFocus) { lastFocus.focus(); }
  }
  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('a[rel="lightbox"]');
    if (!link || e.ctrlKey || e.metaKey || e.shiftKey) { return; }
    e.preventDefault();
    e.stopPropagation();
    lastFocus = link;
    var lb = document.createElement('div');
    lb.className = 'mt-lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    var img = document.createElement('img');
    img.src = link.getAttribute('href');
    var inner = link.querySelector('img');
    img.alt = inner ? inner.alt : '';
    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'icon-btn mt-lightbox-close';
    close.setAttribute('aria-label', 'Schließen');
    close.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
    lb.appendChild(img);
    lb.appendChild(close);
    lb.addEventListener('click', closeLightbox);
    body.appendChild(lb);
    root.classList.add('has-fullscreen');
    close.focus();
  }, true);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.querySelector('.mt-lightbox')) { closeLightbox(); }
  });
})();
