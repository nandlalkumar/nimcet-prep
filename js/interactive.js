/* ===========================================================
   NIMCET Prep 2027 — Interactive widget & SVG animation toolkit

   Three components used throughout the chapters:
     IX.widget(cfg)  — sliders/selects that recompute a diagram live
     IX.player(cfg)  — play / pause / scrub timeline for animations
     IX.drill(cfg)   — inline "how the exam asks it" mini mock-test

   render()/frame() must return a COMPLETE <svg viewBox="...">…</svg>
   string in `viz` — the toolkit does not wrap it for you.
   =========================================================== */
(function () {
    const App = window.NIMCET;
    const IX = {};

    function controlsHtml(controls) {
        return (controls || []).map(c => {
            if (c.type === 'select') {
                return `<div class="ctrl">
                    <label>${c.label}</label>
                    <select data-id="${c.id}">
                        ${c.options.map(o => `<option value="${o.value}" ${o.value == c.value ? 'selected' : ''}>${o.label}</option>`).join('')}
                    </select>
                </div>`;
            }
            if (c.type === 'toggle') {
                return `<div class="ctrl toggle">
                    <label><input type="checkbox" data-id="${c.id}" ${c.value ? 'checked' : ''}> ${c.label}</label>
                </div>`;
            }
            return `<div class="ctrl">
                <label>${c.label} <span class="val" data-val="${c.id}">${c.value}${c.unit || ''}</span></label>
                <input type="range" data-id="${c.id}" min="${c.min}" max="${c.max}" step="${c.step || 1}" value="${c.value}">
            </div>`;
        }).join('');
    }

    function readValues(root, controls) {
        const v = {};
        (controls || []).forEach(c => {
            const el = root.querySelector(`[data-id="${c.id}"]`);
            if (!el) { v[c.id] = c.value; return; }
            v[c.id] = c.type === 'select' ? el.value
                : c.type === 'toggle' ? el.checked
                : parseFloat(el.value);
        });
        return v;
    }

    function paintLabels(root, controls, values) {
        (controls || []).forEach(c => {
            if (c.type === 'select' || c.type === 'toggle') return;
            const b = root.querySelector(`[data-val="${c.id}"]`);
            if (b) b.textContent = `${c.fmt ? c.fmt(values[c.id]) : values[c.id]}${c.unit || ''}`;
        });
    }

    function paintOut(out, vizEl, readoutEl, capEl) {
        if (out.viz !== undefined) vizEl.innerHTML = out.viz;
        if (out.metrics && readoutEl) {
            readoutEl.innerHTML = out.metrics.map(m =>
                `<div class="metric"><div class="num">${m.num}</div><div class="lbl">${m.lbl}</div></div>`).join('');
        }
        if (capEl) capEl.innerHTML = out.caption || '';
    }

    /* Stop timers and observers once the widget leaves the DOM (route change). */
    function onDetach(root, fn) {
        const obs = new MutationObserver(() => {
            if (!document.body.contains(root)) { fn(); obs.disconnect(); }
        });
        obs.observe(document.body, { childList: true, subtree: true });
    }

    /**
     * Live widget.
     * cfg: { title, badge, wide, controls, render(values) -> {viz, metrics, caption} }
     */
    IX.widget = function (cfg) {
        const uid = 'w' + Math.random().toString(36).slice(2, 8);
        const html = `
        <div class="widget${cfg.wide ? ' wide' : ''}" id="${uid}">
            <div class="widget-head">
                <span class="badge">${cfg.badge || 'Try it live'}</span>
                <h4>${cfg.title}</h4>
            </div>
            <div class="widget-body">
                <div class="controls">
                    ${controlsHtml(cfg.controls)}
                    <div class="readout" data-readout></div>
                </div>
                <div class="viz" data-viz></div>
            </div>
            ${cfg.caption === false ? '' : '<div class="player-caption" data-caption></div>'}
        </div>`;
        setTimeout(() => wireWidget(uid, cfg), 0);
        return html;
    };

    function wireWidget(uid, cfg) {
        const root = document.getElementById(uid);
        if (!root) return;
        const vizEl = root.querySelector('[data-viz]');
        const readoutEl = root.querySelector('[data-readout]');
        const capEl = root.querySelector('[data-caption]');

        const update = () => {
            const values = readValues(root, cfg.controls);
            paintLabels(root, cfg.controls, values);
            paintOut(cfg.render(values) || {}, vizEl, readoutEl, capEl);
        };

        root.querySelectorAll('[data-id]').forEach(el => {
            el.addEventListener('input', update);
            el.addEventListener('change', update);
        });
        update();
    }

    /**
     * Animation player.
     * cfg: { title, badge, wide, controls, steps, fps, frame(t, values) -> {viz, metrics, caption, timeLabel} }
     */
    IX.player = function (cfg) {
        const uid = 'p' + Math.random().toString(36).slice(2, 8);
        const html = `
        <div class="widget player${cfg.wide ? ' wide' : ''}" id="${uid}">
            <div class="widget-head">
                <span class="badge">${cfg.badge || 'Animation'}</span>
                <h4>${cfg.title}</h4>
            </div>
            <div class="widget-body">
                <div class="controls">
                    <div class="player-bar">
                        <button class="btn primary" data-play type="button">▶ Play</button>
                        <button class="btn" data-reset type="button">⟲ Reset</button>
                    </div>
                    <div class="ctrl">
                        <label>Timeline <span class="val" data-time>0</span></label>
                        <input type="range" data-scrub min="0" max="${cfg.steps}" step="1" value="0">
                    </div>
                    ${controlsHtml(cfg.controls)}
                    <div class="readout" data-readout></div>
                </div>
                <div class="viz" data-viz></div>
            </div>
            <div class="player-caption" data-caption></div>
        </div>`;
        setTimeout(() => wirePlayer(uid, cfg), 0);
        return html;
    };

    function wirePlayer(uid, cfg) {
        const root = document.getElementById(uid);
        if (!root) return;
        const vizEl = root.querySelector('[data-viz]');
        const readoutEl = root.querySelector('[data-readout]');
        const capEl = root.querySelector('[data-caption]');
        const scrub = root.querySelector('[data-scrub]');
        const timeEl = root.querySelector('[data-time]');
        const playBtn = root.querySelector('[data-play]');
        let t = 0, timer = null;

        const draw = () => {
            const values = readValues(root, cfg.controls);
            paintLabels(root, cfg.controls, values);
            const out = cfg.frame(t, values) || {};
            paintOut(out, vizEl, readoutEl, capEl);
            scrub.value = t;
            timeEl.textContent = out.timeLabel || (t + ' / ' + cfg.steps);
        };

        const stop = () => {
            clearInterval(timer); timer = null;
            playBtn.textContent = '▶ Play';
            playBtn.classList.add('primary');
        };

        const play = () => {
            if (timer) return stop();
            if (t >= cfg.steps) t = 0;
            playBtn.textContent = '⏸ Pause';
            playBtn.classList.remove('primary');
            timer = setInterval(() => {
                t++;
                if (t >= cfg.steps) {
                    t = cfg.steps; draw();
                    if (cfg.loop) { t = 0; return; }
                    stop(); return;
                }
                draw();
            }, 1000 / (cfg.fps || 12));
        };

        playBtn.addEventListener('click', play);
        root.querySelector('[data-reset]').addEventListener('click', () => { stop(); t = 0; draw(); });
        scrub.addEventListener('input', () => { stop(); t = parseInt(scrub.value, 10); draw(); });
        root.querySelectorAll('[data-id]').forEach(el => {
            el.addEventListener('input', () => { stop(); t = 0; draw(); });
            el.addEventListener('change', () => { stop(); t = 0; draw(); });
        });
        onDetach(root, stop);
        draw();
    }

    /**
     * Inline exam-pattern drill: a few questions in the real NIMCET style,
     * placed next to the theory they test. Click an option to grade it.
     * cfg: { title, note, questions:[{q, a:[…], c, why, tag}] }
     */
    IX.drill = function (cfg) {
        const L = ['A', 'B', 'C', 'D', 'E'];
        const qs = cfg.questions || [];
        return `
        <div class="drill">
            <div class="drill-head">
                <span class="badge">🎯 Exam pattern</span>
                <h4>${cfg.title || 'How this is asked in NIMCET'}</h4>
            </div>
            ${cfg.note ? `<p class="drill-note">${cfg.note}</p>` : ''}
            <ol class="drill-list">
                ${qs.map(q => `
                    <li class="drill-q" data-correct="${q.c}">
                        ${q.tag ? `<span class="drill-tag">${q.tag}</span>` : ''}
                        <p class="qt">${q.q}</p>
                        <div class="opts">
                            ${q.a.map((o, i) => `<button class="opt" type="button" data-i="${i}">
                                <span class="ol">${L[i]}</span><span>${o}</span></button>`).join('')}
                        </div>
                        <div class="q-why" hidden><b>Solution:</b> ${q.why || ''}</div>
                    </li>`).join('')}
            </ol>
        </div>`;
    };

    document.addEventListener('click', (e) => {
        const opt = e.target.closest('.drill .opt');
        if (!opt) return;
        const q = opt.closest('.drill-q');
        const correct = parseInt(q.dataset.correct, 10);
        const right = parseInt(opt.dataset.i, 10) === correct;
        q.querySelectorAll('.opt').forEach(o => o.classList.remove('ok', 'bad', 'reveal'));
        opt.classList.add(right ? 'ok' : 'bad');
        q.querySelectorAll('.opt')[correct].classList.add('reveal');
        q.querySelector('.q-why').hidden = false;
    });

    /* ---- SVG helpers ---- */
    IX.svg = {
        scale: (v, min, max, a, b) => a + (b - a) * ((v - min) / (max - min || 1)),
        r: (n, d = 2) => { const f = Math.pow(10, d); return Math.round(n * f) / f; },
        /** Cartesian axes with ticks. Returns the grid + axis markup only. */
        axes(x0, y0, w, h, opts = {}) {
            const { xTicks = 8, yTicks = 6, xLabel = 'x', yLabel = 'y' } = opts;
            let g = '';
            for (let i = 0; i <= xTicks; i++) {
                const x = x0 + (w / xTicks) * i;
                g += `<line x1="${x}" y1="${y0 - h}" x2="${x}" y2="${y0 + h}" stroke="var(--border)" stroke-width="1"/>`;
            }
            for (let i = -yTicks; i <= yTicks; i++) {
                const y = y0 - (h / yTicks) * i;
                g += `<line x1="${x0}" y1="${y}" x2="${x0 + w}" y2="${y}" stroke="var(--border)" stroke-width="1"/>`;
            }
            g += `<line x1="${x0}" y1="${y0}" x2="${x0 + w}" y2="${y0}" stroke="var(--text-soft)" stroke-width="2"/>`;
            g += `<line x1="${x0 + w / 2}" y1="${y0 - h}" x2="${x0 + w / 2}" y2="${y0 + h}" stroke="var(--text-soft)" stroke-width="2"/>`;
            g += `<text x="${x0 + w - 4}" y="${y0 + 18}" font-size="13" fill="var(--text-soft)">${xLabel}</text>`;
            g += `<text x="${x0 + w / 2 + 8}" y="${y0 - h + 14}" font-size="13" fill="var(--text-soft)">${yLabel}</text>`;
            return g;
        },
        /** Polyline through f(x) sampled over [a,b], mapped into a pixel box. */
        curve(f, a, b, box, colour = 'var(--brand)', width = 2.5, dash = '') {
            const { x0, y0, w, h, xs, ys } = box;
            const pts = [];
            const N = 240;
            for (let i = 0; i <= N; i++) {
                const x = a + (b - a) * i / N;
                const y = f(x);
                if (!isFinite(y) || Math.abs(y) > ys * 40) { pts.push(null); continue; }
                pts.push([x0 + w / 2 + x * xs, y0 - y * ys]);
            }
            let d = '', pen = false;
            pts.forEach(p => {
                if (!p) { pen = false; return; }
                d += (pen ? ' L' : ' M') + IX.svg.r(p[0], 1) + ' ' + IX.svg.r(p[1], 1);
                pen = true;
            });
            return `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`;
        }
    };

    App.IX = IX;
})();
