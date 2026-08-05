/* ===========================================================
   NIMCET Prep 2027 — Core SPA framework
   Pure client-side: no build step, no server. Works from
   file:// as well as any static host. State -> localStorage.

   Copyright (c) 2026 Nandlal Kumar. All rights reserved.
   https://github.com/nandlalkumar
   =========================================================== */
window.NIMCET = window.NIMCET || {};
const App = window.NIMCET;

/* ---- Exam configuration ----------------------------------
   NIMCET 2027 dates are not notified yet (as of Aug 2026).
   These are planning estimates based on the usual calendar and
   are clearly labelled as such throughout the UI. Update them
   the moment the official brochure is released.
----------------------------------------------------------- */
App.exam = {
    year: 2027,
    // Estimated exam date used for the countdown and planner.
    targetDate: '2027-05-30',
    estimated: true,
    totalQuestions: 120,
    durationMin: 120,
    markCorrect: 12,
    markWrong: -3,
    get totalMarks() { return this.totalQuestions * this.markCorrect; }
};

App.routes = {};
App.registerRoute = (name, handler) => { App.routes[name] = handler; };
App.el = (id) => document.getElementById(id);
App.view = () => App.el('view');

/* ---- Utilities ---- */
App.esc = (s) => (s ?? '').toString()
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

App.pad = (n) => String(n).padStart(2, '0');

App.fmtClock = (totalSec) => {
    const s = Math.max(0, Math.floor(totalSec));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    return h > 0 ? `${h}:${App.pad(m)}:${App.pad(sec)}` : `${App.pad(m)}:${App.pad(sec)}`;
};

App.fmtDate = (d) => {
    const dt = (d instanceof Date) ? d : new Date(d);
    return isNaN(dt) ? '' : dt.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
};

App.daysUntil = (iso) => {
    const target = new Date(iso + 'T00:00:00');
    const today = new Date(); today.setHours(0, 0, 0, 0);
    return Math.round((target - today) / 86400000);
};

App.addDays = (date, n) => { const d = new Date(date); d.setDate(d.getDate() + n); return d; };

App.toast = (msg) => {
    let t = App.el('toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(App._toastT);
    App._toastT = setTimeout(() => t.classList.remove('show'), 2600);
};

App.loading = (msg) => {
    App.view().innerHTML = `<div class="loading"><div class="spinner"></div><p>${msg || 'Loading…'}</p></div>`;
};

/* ---- Persistent store -------------------------------------
   One JSON blob under a single key keeps import/export trivial.
----------------------------------------------------------- */
const STORE_KEY = 'nimcet2027';
const DEFAULT_STATE = { topics: {}, attempts: [], settings: {}, notes: {} };

App.state = (function load() {
    try {
        const raw = localStorage.getItem(STORE_KEY);
        return raw ? Object.assign({}, DEFAULT_STATE, JSON.parse(raw)) : Object.assign({}, DEFAULT_STATE);
    } catch {
        return Object.assign({}, DEFAULT_STATE);
    }
})();

App.save = () => {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(App.state)); }
    catch { App.toast('Could not save progress — storage may be full or blocked.'); }
};

App.resetProgress = () => {
    App.state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    App.save();
};

/* Topic completion helpers, keyed by "sectionId.unitId.topicIndex". */
App.isDone = (key) => !!App.state.topics[key];
App.setDone = (key, done) => {
    if (done) App.state.topics[key] = Date.now();
    else delete App.state.topics[key];
    App.save();
};

/* ---- Theme ---- */
App.applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    App.state.settings.theme = theme;
    App.save();
    const btn = App.el('themeToggle');
    if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
};
App.toggleTheme = () => {
    App.applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
};

/* ---- Router ---- */
App.parseHash = () => {
    const raw = (location.hash || '#/dashboard').replace(/^#\/?/, '');
    return { parts: raw.split('/').filter(Boolean), full: raw };
};

App.setActiveNav = (routeKey) => {
    document.querySelectorAll('.nav-item').forEach(a => {
        a.classList.toggle('active', a.getAttribute('data-route') === routeKey);
    });
};

App.router = function () {
    const { parts, full } = App.parseHash();
    const head = parts[0] || 'dashboard';

    // "course/<id>" and "course/<id>#anchor" share one handler.
    if (head === 'course' && parts[1]) {
        const id = parts[1].split('#')[0];
        if (App._currentCourse !== id) window.scrollTo(0, 0);
        App.setActiveNav(`course/${id}`);
        const h = App.routes['course'];
        if (h) return h(parts[1], parts.slice(2));
    }
    if (head === 'mock' && parts[1]) {
        App.setActiveNav('mocks');
        const h = App.routes['mock'];
        if (h) return h(parts[1], parts.slice(2));
    }

    App._currentCourse = null;
    window.scrollTo(0, 0);
    App.setActiveNav(head);
    const handler = App.routes[head];
    if (handler) return handler(parts.slice(1));

    App.view().innerHTML = `<div class="empty"><div class="big">🧭</div><h2>Page not found</h2>
        <p>No route for "${App.esc(full)}".</p><p><a class="btn" href="#/dashboard">← Dashboard</a></p></div>`;
};

/* ---- Sidebar exam countdown ---- */
App.startCountdown = () => {
    const tick = () => {
        const n = App.daysUntil(App.exam.targetDate);
        const box = App.el('countdown');
        if (box) {
            box.innerHTML = n > 0
                ? `<span class="countdown-num">${n}</span>&nbsp;days to NIMCET ${App.exam.year}*`
                : `NIMCET ${App.exam.year} — all the best!`;
        }
        const c = App.el('clock');
        if (c) c.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };
    tick();
    setInterval(tick, 30000);
};

/* ---- Global search over the registered content index ---- */
App.searchIndex = App.searchIndex || [];

App.initSearch = () => {
    const input = App.el('globalSearch');
    if (!input) return;
    const wrap = input.parentElement;
    let pop = null;

    const close = () => { if (pop) { pop.remove(); pop = null; } };

    input.addEventListener('input', () => {
        const q = input.value.trim().toLowerCase();
        close();
        if (q.length < 2) return;
        const hits = App.searchIndex.filter(e =>
            (e.title + ' ' + (e.keywords || '') + ' ' + (e.course || '')).toLowerCase().includes(q)
        ).slice(0, 12);
        pop = document.createElement('div');
        pop.className = 'search-pop';
        pop.innerHTML = hits.length
            ? hits.map(h => `<a href="${h.hash}"><div class="sr-t">${App.esc(h.title)}</div><div class="sr-c">${App.esc(h.course || '')}</div></a>`).join('')
            : `<div class="sr-none">No match for “${App.esc(q)}”.</div>`;
        wrap.appendChild(pop);
    });

    document.addEventListener('click', (e) => { if (!wrap.contains(e.target)) close(); });
    input.addEventListener('keydown', (e) => { if (e.key === 'Escape') { input.value = ''; close(); } });
    window.addEventListener('hashchange', () => { input.value = ''; close(); });
};

/* ---- Boot ---- */
window.addEventListener('DOMContentLoaded', () => {
    App.applyTheme(App.state.settings.theme || 'light');
    App.el('themeToggle')?.addEventListener('click', App.toggleTheme);
    App.el('hamburger')?.addEventListener('click', () => App.el('sidebar').classList.toggle('open'));
    document.querySelectorAll('.nav-item').forEach(a =>
        a.addEventListener('click', () => App.el('sidebar').classList.remove('open')));

    App.startCountdown();
    App.initSearch();
    const yr = App.el('copyYear');
    if (yr) yr.textContent = new Date().getFullYear();
    window.addEventListener('hashchange', App.router);
    if (!location.hash) location.hash = '#/dashboard';
    App.router();
});
