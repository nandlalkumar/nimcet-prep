/* ===========================================================
   NIMCET Prep 2027 — Course: Mathematics
   50 of 120 questions. Chapters mirror the official syllabus
   units defined in syllabus.js.
   =========================================================== */
(function () {
    const App = window.NIMCET;
    const U = App.UI;
    const IX = App.IX;

    /* Chapter header showing what the chapter is worth. */
    const head = (unitId) => {
        const u = App.sectionById('math').units.find(x => x.id === unitId);
        return `<div class="wt-ribbon">
            <span>📊 Expect <b>~${u.q} questions</b> (~${App.unitMarks(u)} marks)</span>
            <span>Priority: <span class="prio ${u.priority}">${u.priority}</span></span>
            <span>Suggested study time: <b>~${u.hours} h</b></span>
        </div>`;
    };

    const r = IX.svg.r;
    const svg = (inner, w = 620, h = 320) =>
        `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

    /* Faint reference grid + axes for a plot centred at (cx, cy). */
    function grid(cx, cy, w, h, step) {
        let g = '';
        for (let x = cx % step; x < w; x += step)
            g += `<line x1="${r(x)}" y1="0" x2="${r(x)}" y2="${h}" stroke="var(--border)" stroke-width="1"/>`;
        for (let y = cy % step; y < h; y += step)
            g += `<line x1="0" y1="${r(y)}" x2="${w}" y2="${r(y)}" stroke="var(--border)" stroke-width="1"/>`;
        g += `<line x1="0" y1="${cy}" x2="${w}" y2="${cy}" stroke="var(--text-soft)" stroke-width="1.6"/>`;
        g += `<line x1="${cx}" y1="0" x2="${cx}" y2="${h}" stroke="var(--text-soft)" stroke-width="1.6"/>`;
        return g;
    }

    /* ============================================================
       Interactive builders — one per major idea in the chapter.
       ============================================================ */

    /* ---- Calculus: watching a limit form ---- */
    const LIMITS = {
        sinc: { label: 'sin x ⁄ x', tex: 'sin x / x', f: x => Math.sin(x) / x, lim: 1, limLabel: '1', dom: 3, ys: 120, note: 'The single most-used limit in the paper. It only equals 1 when x is in <b>radians</b> — in degrees the limit is π/180.' },
        onecos: { label: '(1 − cos x) ⁄ x²', tex: '(1 − cos x) / x²', f: x => (1 - Math.cos(x)) / (x * x), lim: 0.5, limLabel: '1/2', dom: 3, ys: 230, note: 'Substitute <b>1 − cos x = 2 sin²(x/2)</b> and it collapses into the sin x / x form.' },
        expm: { label: '(eˣ − 1) ⁄ x', tex: '(eˣ − 1) / x', f: x => (Math.exp(x) - 1) / x, lim: 1, limLabel: '1', dom: 1.7, ys: 58, note: 'Follows from the series eˣ = 1 + x + x²/2! + … — subtract 1, divide by x, and every term after the first vanishes.' },
        logp: { label: 'ln(1 + x) ⁄ x', tex: 'ln(1 + x) / x', f: x => Math.log(1 + x) / x, lim: 1, limLabel: '1', dom: 0.85, ys: 85, note: 'Defined only for x > −1, so the left branch of the curve runs out — a limit can exist even where the domain is one-sided in the wider picture.' }
    };

    const limitPlayer = () => IX.player({
        title: 'Watch an indeterminate limit form as x → 0',
        badge: '▶ Animation', wide: true, steps: 42, fps: 11,
        controls: [{
            id: 'fn', type: 'select', label: 'Function', value: 'sinc',
            options: Object.keys(LIMITS).map(k => ({ value: k, label: LIMITS[k].label }))
        }],
        frame(t, v) {
            const L = LIMITS[v.fn] || LIMITS.sinc;
            const W = 620, H = 320, cx = 310, cy = 250, half = 250;
            const xs = half / L.dom, ys = L.ys;
            const px = x => cx + x * xs, py = y => cy - y * ys;
            const xv = L.dom * 0.75 * Math.pow(0.855, t);

            let s = grid(cx, cy, W, H, 40);
            s += `<line x1="0" y1="${r(py(L.lim))}" x2="${W}" y2="${r(py(L.lim))}"
                        stroke="var(--ok)" stroke-width="1.6" stroke-dasharray="7 5"/>`;
            s += `<text x="8" y="${r(py(L.lim) - 8)}" font-size="12.5" fill="var(--ok)" font-weight="700">y = ${L.limLabel} (the limit)</text>`;
            s += IX.svg.curve(L.f, -L.dom, L.dom, { x0: cx - half, y0: cy, w: half * 2, h: H, xs, ys }, 'var(--brand)', 2.6);
            s += `<circle cx="${cx}" cy="${r(py(L.lim))}" r="5.5" fill="var(--bg-elev)" stroke="var(--ok)" stroke-width="2.4"/>`;

            [xv, -xv].forEach((x, i) => {
                const y = L.f(x);
                if (!isFinite(y)) return;
                s += `<line x1="${r(px(x))}" y1="${r(py(y))}" x2="${r(px(x))}" y2="${cy}" stroke="var(--warn)" stroke-width="1.4" stroke-dasharray="4 4"/>`;
                s += `<circle cx="${r(px(x))}" cy="${r(py(y))}" r="6" fill="var(--warn)" class="pulse-dot"/>`;
                s += `<text x="${r(px(x))}" y="${cy + 18}" font-size="12" fill="var(--warn)" text-anchor="middle">${i ? '−' : '+'}${r(xv, 3)}</text>`;
            });
            s += `<text x="${W - 10}" y="24" font-size="14" fill="var(--text)" text-anchor="end" font-weight="700">f(x) = ${L.tex}</text>`;

            const fp = L.f(xv), fm = L.f(-xv);
            return {
                viz: svg(s, W, H),
                timeLabel: 'x = ±' + r(xv, 4),
                metrics: [
                    { lbl: 'x', num: '±' + r(xv, 3) },
                    { lbl: 'f(+x)', num: r(fp, 4) },
                    { lbl: 'f(−x)', num: isFinite(fm) ? r(fm, 4) : '—' },
                    { lbl: 'Limit', num: L.limLabel }
                ],
                caption: `<b>What you are seeing:</b> the hollow circle marks x = 0, where the function is <b>undefined</b> (0/0).
                          The two orange points close in from the left and the right. Both f-values converge on the green line —
                          <b>that</b> common value is the limit. A limit exists only when the left and right approaches agree.
                          <br><br>${L.note}`
            };
        }
    });

    /* ---- Calculus: secant slope collapsing into the derivative ---- */
    const TFUNCS = {
        sq: { label: 'f(x) = x²', f: x => x * x, d: x => 2 * x, dLabel: 'f′(x) = 2x', dom: 2.6, lo: 0, hi: 6.8 },
        cube: { label: 'f(x) = x³ − 3x', f: x => x ** 3 - 3 * x, d: x => 3 * x * x - 3, dLabel: 'f′(x) = 3x² − 3', dom: 2.3, lo: -6.4, hi: 6.4 },
        sin: { label: 'f(x) = sin x', f: x => Math.sin(x), d: x => Math.cos(x), dLabel: 'f′(x) = cos x', dom: 3.2, lo: -1.15, hi: 1.15 }
    };

    const tangentPlayer = () => IX.player({
        title: 'From secant to tangent — where the derivative comes from',
        badge: '▶ Animation', wide: true, steps: 32, fps: 10,
        controls: [
            { id: 'fn', type: 'select', label: 'Curve', value: 'sq', options: Object.keys(TFUNCS).map(k => ({ value: k, label: TFUNCS[k].label })) },
            { id: 'a', label: 'Point a', min: -2, max: 2, step: 0.1, value: 1 }
        ],
        frame(t, v) {
            const F = TFUNCS[v.fn] || TFUNCS.sq;
            const W = 620, H = 320, cx = 310, half = 250, top = 34, bot = 288;
            const xs = half / F.dom, ys = (bot - top) / (F.hi - F.lo);
            const cy = bot + F.lo * ys;
            const px = x => cx + x * xs, py = y => cy - y * ys;
            const a = Math.max(-F.dom + 0.5, Math.min(F.dom - 0.9, v.a));
            const h = 1.7 * Math.pow(0.895, t);

            const fa = F.f(a), fh = F.f(a + h), m = (fh - fa) / h, mt = F.d(a);

            let s = grid(cx, cy, W, H, 40);
            s += IX.svg.curve(F.f, -F.dom, F.dom, { x0: cx - half, y0: cy, w: half * 2, h: H, xs, ys }, 'var(--brand)', 2.6);

            /* True tangent, drawn faintly so the secant can be seen converging onto it. */
            const tl = x => fa + mt * (x - a);
            s += `<line x1="${r(px(-F.dom))}" y1="${r(py(tl(-F.dom)))}" x2="${r(px(F.dom))}" y2="${r(py(tl(F.dom)))}"
                        stroke="var(--ok)" stroke-width="2" stroke-dasharray="8 5"/>`;
            /* Secant */
            const sl = x => fa + m * (x - a);
            s += `<line x1="${r(px(-F.dom))}" y1="${r(py(sl(-F.dom)))}" x2="${r(px(F.dom))}" y2="${r(py(sl(F.dom)))}"
                        stroke="var(--warn)" stroke-width="2.4"/>`;
            /* Rise / run triangle */
            s += `<path d="M${r(px(a))} ${r(py(fa))} L${r(px(a + h))} ${r(py(fa))} L${r(px(a + h))} ${r(py(fh))}"
                        fill="rgba(247,144,9,.16)" stroke="var(--warn)" stroke-width="1.3" stroke-dasharray="3 3"/>`;
            s += `<text x="${r(px(a + h / 2))}" y="${r(py(fa) + 16)}" font-size="12" fill="var(--warn)" text-anchor="middle">h = ${r(h, 3)}</text>`;
            s += `<circle cx="${r(px(a))}" cy="${r(py(fa))}" r="6" fill="var(--brand)"/>`;
            s += `<circle cx="${r(px(a + h))}" cy="${r(py(fh))}" r="6" fill="var(--warn)" class="pulse-dot"/>`;
            s += `<text x="${r(px(a))}" y="${r(py(fa) - 14)}" font-size="12.5" fill="var(--brand)" text-anchor="middle" font-weight="700">(a, f(a))</text>`;
            s += `<text x="${W - 10}" y="24" font-size="14" fill="var(--text)" text-anchor="end" font-weight="700">${F.label} &nbsp; · &nbsp; ${F.dLabel}</text>`;

            return {
                viz: svg(s, W, H),
                timeLabel: 'h = ' + r(h, 4),
                metrics: [
                    { lbl: 'h', num: r(h, 3) },
                    { lbl: 'Secant slope', num: r(m, 3) },
                    { lbl: 'f′(a) exact', num: r(mt, 3) },
                    { lbl: 'Error', num: r(Math.abs(m - mt), 3) }
                ],
                caption: `<b>The definition, made visible:</b> the orange line is a <b>secant</b> through two points a distance
                          h apart, and its slope is the average rate of change [f(a+h) − f(a)]/h. As h shrinks the second point
                          slides into the first and the secant rotates onto the green dashed <b>tangent</b>. The derivative
                          <b>is</b> that limiting slope: f′(a) = lim<sub>h→0</sub> [f(a+h) − f(a)]/h. Watch the error column fall to zero.`
            };
        }
    });

    /* ---- Calculus: Riemann sums filling the area ---- */
    const RFUNCS = {
        sq: { label: '∫₀² x² dx', f: x => x * x, a: 0, b: 2, exact: 8 / 3, exactLabel: '8/3 ≈ 2.667', top: 4 },
        sin: { label: '∫₀^π sin x dx', f: x => Math.sin(x), a: 0, b: Math.PI, exact: 2, exactLabel: '2', top: 1 },
        cube: { label: '∫₁² (1/x) dx', f: x => 1 / x, a: 1, b: 2, exact: Math.log(2), exactLabel: 'ln 2 ≈ 0.693', top: 1 }
    };

    const riemannPlayer = () => IX.player({
        title: 'Integration as accumulated area — Riemann rectangles',
        badge: '▶ Animation', wide: true, steps: 34, fps: 7,
        controls: [
            { id: 'fn', type: 'select', label: 'Integral', value: 'sq', options: Object.keys(RFUNCS).map(k => ({ value: k, label: RFUNCS[k].label })) },
            { id: 'mode', type: 'select', label: 'Rectangle height taken at', value: 'mid', options: [{ value: 'left', label: 'Left edge (under-counts)' }, { value: 'mid', label: 'Midpoint (most accurate)' }, { value: 'right', label: 'Right edge (over-counts)' }] }
        ],
        frame(t, v) {
            const F = RFUNCS[v.fn] || RFUNCS.sq;
            const W = 620, H = 320, x0 = 60, y0 = 262, plotW = 520, plotH = 210;
            const n = t + 1, dx = (F.b - F.a) / n;
            const px = x => x0 + (x - F.a) / (F.b - F.a) * plotW;
            const py = y => y0 - y / F.top * plotH;

            let sum = 0, bars = '';
            for (let i = 0; i < n; i++) {
                const l = F.a + i * dx;
                const sx = v.mode === 'left' ? l : v.mode === 'right' ? l + dx : l + dx / 2;
                const hgt = F.f(sx);
                sum += hgt * dx;
                bars += `<rect x="${r(px(l))}" y="${r(py(hgt))}" width="${r(plotW / n)}" height="${r(y0 - py(hgt))}"
                               fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="1"/>`;
            }

            let s = `<rect x="0" y="0" width="${W}" height="${H}" fill="none"/>`;
            for (let i = 0; i <= 4; i++) {
                const y = y0 - plotH / 4 * i;
                s += `<line x1="${x0}" y1="${r(y)}" x2="${x0 + plotW}" y2="${r(y)}" stroke="var(--border)" stroke-width="1"/>`;
            }
            s += bars;
            s += IX.svg.curve(x => F.f(F.a + (x + 1) / 2 * (F.b - F.a)), -1, 1,
                { x0, y0, w: plotW, h: H, xs: plotW / 2, ys: plotH / F.top }, 'var(--bad)', 3);
            s += `<line x1="${x0}" y1="${y0}" x2="${x0 + plotW}" y2="${y0}" stroke="var(--text-soft)" stroke-width="2"/>`;
            s += `<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - plotH - 10}" stroke="var(--text-soft)" stroke-width="2"/>`;
            s += `<text x="${x0}" y="${y0 + 20}" font-size="12.5" fill="var(--text-soft)" text-anchor="middle">a = ${r(F.a, 2)}</text>`;
            s += `<text x="${x0 + plotW}" y="${y0 + 20}" font-size="12.5" fill="var(--text-soft)" text-anchor="middle">b = ${r(F.b, 2)}</text>`;
            s += `<text x="${W - 10}" y="24" font-size="14" fill="var(--text)" text-anchor="end" font-weight="700">${F.label}</text>`;
            s += `<text x="${W - 10}" y="44" font-size="12.5" fill="var(--text-soft)" text-anchor="end">${n} rectangle${n > 1 ? 's' : ''} of width ${r(dx, 3)}</text>`;

            return {
                viz: svg(s, W, H),
                timeLabel: n + ' rectangles',
                metrics: [
                    { lbl: 'n', num: n },
                    { lbl: 'Riemann sum', num: r(sum, 4) },
                    { lbl: 'Exact', num: r(F.exact, 4) },
                    { lbl: 'Error', num: r(Math.abs(sum - F.exact), 4) }
                ],
                caption: `<b>Why an integral is an area:</b> slice the region under the curve into n rectangles of width
                          Δx and add up their areas. With one fat rectangle the estimate is poor; as n grows the staircase
                          hugs the curve and the sum converges on the true value ${F.exactLabel}. The definite integral
                          <b>is</b> that limit: ∫ₐᵇ f(x)dx = lim<sub>n→∞</sub> Σ f(xᵢ)Δx.
                          <br><br>Switch the height rule to see why left edges under-count a rising curve and right edges over-count it —
                          the midpoint rule splits the difference and converges fastest.`
            };
        }
    });

    /* ---- Algebra: discriminant controls everything ---- */
    const quadraticWidget = () => IX.widget({
        title: 'The discriminant decides the roots — move the sliders',
        badge: 'Try it live', wide: true,
        controls: [
            { id: 'a', label: 'a (coefficient of x²)', min: -3, max: 3, step: 0.5, value: 1 },
            { id: 'b', label: 'b (coefficient of x)', min: -8, max: 8, step: 0.5, value: -2 },
            { id: 'c', label: 'c (constant)', min: -9, max: 9, step: 0.5, value: -3 }
        ],
        render(v) {
            const a = v.a === 0 ? 0.5 : v.a, { b, c } = v;
            const D = b * b - 4 * a * c;
            const W = 620, H = 320, cx = 310, cy = 165, xs = 41, ys = 12.5;
            const px = x => cx + x * xs, py = y => cy - y * ys;

            let s = grid(cx, cy, W, H, 41);
            s += IX.svg.curve(x => a * x * x + b * x + c, -6.2, 6.2,
                { x0: cx - 254, y0: cy, w: 508, h: H, xs, ys }, 'var(--brand)', 3);

            const vx = -b / (2 * a), vy = a * vx * vx + b * vx + c;
            if (Math.abs(vx) < 6.5 && Math.abs(vy) < 13) {
                s += `<circle cx="${r(px(vx))}" cy="${r(py(vy))}" r="5" fill="var(--warn)"/>`;
                s += `<text x="${r(px(vx))}" y="${r(py(vy) + (a > 0 ? 20 : -12))}" font-size="12" fill="var(--warn)" text-anchor="middle">vertex</text>`;
            }

            let nature, colour;
            if (D > 0) {
                nature = 'Two distinct real roots'; colour = 'var(--ok)';
                [(-b + Math.sqrt(D)) / (2 * a), (-b - Math.sqrt(D)) / (2 * a)].forEach(x => {
                    if (Math.abs(x) > 6.4) return;
                    s += `<circle cx="${r(px(x))}" cy="${cy}" r="7" fill="var(--ok)" class="pulse-dot"/>`;
                    s += `<text x="${r(px(x))}" y="${cy + 24}" font-size="12" fill="var(--ok)" text-anchor="middle" font-weight="700">${r(x, 2)}</text>`;
                });
            } else if (D === 0) {
                nature = 'Equal roots (curve just touches)'; colour = 'var(--warn)';
                s += `<circle cx="${r(px(vx))}" cy="${cy}" r="8" fill="var(--warn)" class="pulse-dot"/>`;
            } else {
                nature = 'No real roots (complex pair)'; colour = 'var(--bad)';
            }
            s += `<text x="14" y="26" font-size="14" fill="var(--text)" font-weight="700">y = ${r(a, 1)}x² ${b < 0 ? '−' : '+'} ${Math.abs(r(b, 1))}x ${c < 0 ? '−' : '+'} ${Math.abs(r(c, 1))}</text>`;
            s += `<text x="14" y="46" font-size="13" fill="${colour}" font-weight="700">D = ${r(D, 2)} → ${nature}</text>`;

            return {
                viz: svg(s, W, H),
                metrics: [
                    { lbl: 'D = b²−4ac', num: r(D, 2) },
                    { lbl: 'Sum −b/a', num: r(-b / a, 3) },
                    { lbl: 'Product c/a', num: r(c / a, 3) },
                    { lbl: 'Opens', num: a > 0 ? 'Up' : 'Down' }
                ],
                caption: `<b>Read the graph, not the formula:</b> the roots are exactly where the parabola crosses the x-axis.
                          Push the curve up or down and watch D change sign at the moment the crossings disappear.
                          <b>D &gt; 0</b> two crossings · <b>D = 0</b> one touch · <b>D &lt; 0</b> no crossing, so the roots are a complex conjugate pair.
                          Notice that the sum and product readouts stay valid even when the roots are complex — that is why
                          symmetric-function questions never require you to find the roots themselves.`
            };
        }
    });

    /* ---- Coordinate geometry: one equation, every conic ---- */
    const conicWidget = () => IX.widget({
        title: 'One definition, four conics — sweep the eccentricity',
        badge: 'Try it live', wide: true,
        controls: [{ id: 'e', label: 'Eccentricity e', min: 0, max: 2.2, step: 0.05, value: 0.6 }],
        render(v) {
            const e = v.e, W = 620, H = 320, cx = 250, cy = 160, l = 74;
            let d = '', pen = false;
            for (let i = 0; i <= 720; i++) {
                const th = i / 720 * 2 * Math.PI;
                const den = 1 + e * Math.cos(th);
                if (den <= 0.06) { pen = false; continue; }
                const rr = l / den;
                if (rr > 520) { pen = false; continue; }
                const x = cx + rr * Math.cos(th), y = cy - rr * Math.sin(th);
                d += (pen ? ' L' : ' M') + r(x, 1) + ' ' + r(y, 1);
                pen = true;
            }
            const dx = cx - l / (e || 1e-6);
            let s = `<line x1="0" y1="${cy}" x2="${W}" y2="${cy}" stroke="var(--border)" stroke-width="1.5"/>`;
            s += `<path d="${d}" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="3"/>`;
            if (e > 0.03 && dx > -60) {
                s += `<line x1="${r(dx)}" y1="20" x2="${r(dx)}" y2="${H - 20}" stroke="var(--bad)" stroke-width="2" stroke-dasharray="7 5"/>`;
                s += `<text x="${r(dx - 8)}" y="34" font-size="12.5" fill="var(--bad)" text-anchor="end" font-weight="700">directrix</text>`;
            }
            s += `<circle cx="${cx}" cy="${cy}" r="6" fill="var(--bad)"/>`;
            s += `<text x="${cx + 10}" y="${cy - 10}" font-size="12.5" fill="var(--bad)" font-weight="700">focus</text>`;

            const type = e < 0.03 ? 'Circle' : e < 0.97 ? 'Ellipse' : e < 1.03 ? 'Parabola' : 'Hyperbola';
            const rule = e < 0.03 ? 'e = 0' : e < 0.97 ? 'e < 1' : e < 1.03 ? 'e = 1' : 'e > 1';
            s += `<text x="${W - 12}" y="30" font-size="17" fill="var(--brand)" text-anchor="end" font-weight="700">${type}</text>`;
            s += `<text x="${W - 12}" y="52" font-size="13" fill="var(--text-soft)" text-anchor="end">${rule}</text>`;
            s += `<text x="${W - 12}" y="${H - 16}" font-size="12.5" fill="var(--text-soft)" text-anchor="end">r = l / (1 + e cos θ)</text>`;

            return {
                viz: svg(s, W, H),
                metrics: [
                    { lbl: 'e', num: r(e, 2) },
                    { lbl: 'Conic', num: type },
                    { lbl: 'Condition', num: rule },
                    { lbl: 'Closed?', num: e < 1 ? 'Yes' : 'No' }
                ],
                caption: `<b>Every conic is the same rule with a different number.</b> Take the set of points whose distance
                          to the red <b>focus</b> is <i>e</i> times its distance to the red <b>directrix</b>. At e = 0 the directrix runs
                          off to infinity and you get a circle. Raise e and the circle stretches into an ellipse. At exactly
                          e = 1 the curve can no longer close — that is the parabola. Beyond 1 it splits into the two branches
                          of a hyperbola. This is why the eccentricity formula differs only in a sign:
                          ellipse √(1 − b²/a²) is below 1, hyperbola √(1 + b²/a²) is above it.`
            };
        }
    });

    /* ---- Trigonometry: the unit circle unrolled into a wave ---- */
    const unitCirclePlayer = () => IX.player({
        title: 'The unit circle unrolled — where sine and cosine come from',
        badge: '▶ Animation', wide: true, steps: 72, fps: 14, loop: true,
        controls: [{
            id: 'fn', type: 'select', label: 'Trace which function?', value: 'sin',
            options: [{ value: 'sin', label: 'sin θ (vertical leg)' }, { value: 'cos', label: 'cos θ (horizontal leg)' }]
        }],
        frame(t, v) {
            const W = 620, H = 320, ccx = 130, ccy = 160, R = 105;
            const deg = t * 5, th = deg * Math.PI / 180;
            const sin = Math.sin(th), cos = Math.cos(th), tan = Math.tan(th);
            const ptx = ccx + R * cos, pty = ccy - R * sin;

            let s = `<circle cx="${ccx}" cy="${ccy}" r="${R}" fill="none" stroke="var(--border)" stroke-width="2"/>`;
            s += `<line x1="${ccx - R - 16}" y1="${ccy}" x2="${ccx + R + 16}" y2="${ccy}" stroke="var(--text-soft)" stroke-width="1.4"/>`;
            s += `<line x1="${ccx}" y1="${ccy - R - 16}" x2="${ccx}" y2="${ccy + R + 16}" stroke="var(--text-soft)" stroke-width="1.4"/>`;
            /* Swept angle */
            const large = deg > 180 ? 1 : 0;
            s += `<path d="M${ccx} ${ccy} L${ccx + 34} ${ccy} A34 34 0 ${large} 0 ${r(ccx + 34 * cos)} ${r(ccy - 34 * sin)} Z"
                        fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="1"/>`;
            /* Legs */
            s += `<line x1="${r(ptx)}" y1="${r(pty)}" x2="${r(ptx)}" y2="${ccy}" stroke="var(--bad)" stroke-width="3"/>`;
            s += `<line x1="${ccx}" y1="${ccy}" x2="${r(ptx)}" y2="${ccy}" stroke="var(--ok)" stroke-width="3"/>`;
            s += `<line x1="${ccx}" y1="${ccy}" x2="${r(ptx)}" y2="${r(pty)}" stroke="var(--brand)" stroke-width="2.4"/>`;
            s += `<circle cx="${r(ptx)}" cy="${r(pty)}" r="6" fill="var(--brand)"/>`;
            s += `<text x="${ccx}" y="${ccy + R + 34}" font-size="13" fill="var(--text)" text-anchor="middle" font-weight="700">θ = ${deg}°</text>`;
            s += `<text x="${ccx - R - 10}" y="${ccy - R - 4}" font-size="11.5" fill="var(--ok)">green = cos θ</text>`;
            s += `<text x="${ccx - R - 10}" y="${ccy + R + 52}" font-size="11.5" fill="var(--bad)">red = sin θ</text>`;

            /* Unrolled wave */
            const gx = 300, gy = 160, gw = 300, amp = 105;
            s += `<line x1="${gx}" y1="${gy}" x2="${gx + gw}" y2="${gy}" stroke="var(--text-soft)" stroke-width="1.4"/>`;
            s += `<line x1="${gx}" y1="${gy - amp - 14}" x2="${gx}" y2="${gy + amp + 14}" stroke="var(--text-soft)" stroke-width="1.4"/>`;
            const fn = v.fn === 'cos' ? Math.cos : Math.sin;
            let wd = '';
            for (let i = 0; i <= t; i++) {
                const a2 = i * 5 * Math.PI / 180;
                wd += (i ? ' L' : 'M') + r(gx + (i / 72) * gw, 1) + ' ' + r(gy - fn(a2) * amp, 1);
            }
            if (wd) s += `<path d="${wd}" fill="none" stroke="${v.fn === 'cos' ? 'var(--ok)' : 'var(--bad)'}" stroke-width="3"/>`;
            const cy2 = gy - fn(th) * amp, cx2 = gx + (t / 72) * gw;
            s += `<line x1="${r(ptx)}" y1="${r(v.fn === 'cos' ? ccy : pty)}" x2="${r(cx2)}" y2="${r(cy2)}"
                        stroke="var(--text-soft)" stroke-width="1.2" stroke-dasharray="4 4"/>`;
            s += `<circle cx="${r(cx2)}" cy="${r(cy2)}" r="6" fill="${v.fn === 'cos' ? 'var(--ok)' : 'var(--bad)'}"/>`;
            [0, 90, 180, 270, 360].forEach(d2 => {
                s += `<text x="${r(gx + (d2 / 360) * gw)}" y="${gy + amp + 30}" font-size="11" fill="var(--text-soft)" text-anchor="middle">${d2}°</text>`;
            });

            return {
                viz: svg(s, W, H),
                timeLabel: deg + '°',
                metrics: [
                    { lbl: 'θ', num: deg + '°' },
                    { lbl: 'sin θ', num: r(sin, 3) },
                    { lbl: 'cos θ', num: r(cos, 3) },
                    { lbl: 'tan θ', num: Math.abs(cos) < 1e-9 ? '∞' : r(tan, 3) }
                ],
                caption: `<b>Sine and cosine are not mysterious — they are just the two legs of a right triangle inside a circle of radius 1.</b>
                          The red vertical leg <i>is</i> sin θ; the green horizontal leg <i>is</i> cos θ. Because the hypotenuse is 1,
                          Pythagoras gives <b>sin²θ + cos²θ = 1</b> for free. Play it and watch the wave on the right get drawn by the
                          height of the moving point — that is literally what a sine wave is.
                          <br><br>Watch the <b>signs by quadrant</b>: both positive in Q1, only sine positive in Q2, only tangent in Q3,
                          only cosine in Q4 — the "All-Silver-Tea-Cups" rule you will use in every general-solution question.`
            };
        }
    });

    /* ---- Probability: the two-dice distribution ---- */
    const diceWidget = () => IX.widget({
        title: 'Why 7 is the most likely total — the two-dice sample space',
        badge: 'Try it live', wide: true,
        controls: [{ id: 's', label: 'Highlight total', min: 2, max: 12, step: 1, value: 7 }],
        render(v) {
            const counts = {};
            for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) counts[i + j] = (counts[i + j] || 0) + 1;
            const W = 620, H = 320, bx = 55, by = 268, bw = 44;
            let s = '';
            for (let k = 2; k <= 12; k++) {
                const x = bx + (k - 2) * bw, hgt = counts[k] * 33;
                const on = k === v.s;
                s += `<rect x="${x}" y="${r(by - hgt)}" width="${bw - 8}" height="${hgt}" rx="4"
                            fill="${on ? 'var(--brand)' : 'var(--brand-soft)'}" stroke="var(--brand)" stroke-width="1.5"/>`;
                s += `<text x="${x + (bw - 8) / 2}" y="${by + 18}" font-size="12.5" fill="var(--text-soft)" text-anchor="middle">${k}</text>`;
                s += `<text x="${x + (bw - 8) / 2}" y="${r(by - hgt - 7)}" font-size="12" fill="${on ? 'var(--brand)' : 'var(--text-soft)'}" text-anchor="middle" font-weight="700">${counts[k]}</text>`;
            }
            s += `<line x1="${bx - 8}" y1="${by}" x2="${W - 20}" y2="${by}" stroke="var(--text-soft)" stroke-width="2"/>`;
            s += `<text x="14" y="26" font-size="14" fill="var(--text)" font-weight="700">Number of ways to make each total (36 equally likely outcomes)</text>`;
            const pairs = [];
            for (let i = 1; i <= 6; i++) { const j = v.s - i; if (j >= 1 && j <= 6) pairs.push(`(${i},${j})`); }
            s += `<text x="14" y="${by + 44}" font-size="12.5" fill="var(--brand)">Favourable for ${v.s}: ${pairs.join(' ')}</text>`;

            const g = (a, b) => b ? g(b, a % b) : a;
            const n = counts[v.s], d = g(n, 36);
            return {
                viz: svg(s, W, H),
                metrics: [
                    { lbl: 'Total', num: v.s },
                    { lbl: 'Favourable', num: n },
                    { lbl: 'Sample space', num: 36 },
                    { lbl: 'Probability', num: `${n / d}/${36 / d}` }
                ],
                caption: `<b>Probability questions are counting questions.</b> The denominator is always 36 here because each die is
                          independent: 6 × 6 outcomes. The numerator is just how many ordered pairs hit your target.
                          <b>(2,5) and (5,2) are different outcomes</b> — treating them as one is the classic error that turns 6/36 into 3/36.
                          Seven peaks because it has the most ways to be made, and the distribution is symmetric about it.`
            };
        }
    });

    /* ---- Vectors: dot and cross products, seen ---- */
    const vectorWidget = () => IX.widget({
        title: 'Dot product, cross product and projection — all at once',
        badge: 'Try it live', wide: true,
        controls: [
            { id: 'ma', label: '|a|', min: 1, max: 6, step: 0.5, value: 4 },
            { id: 'aa', label: 'Direction of a', min: 0, max: 350, step: 10, value: 20, unit: '°' },
            { id: 'mb', label: '|b|', min: 1, max: 6, step: 0.5, value: 3 },
            { id: 'ab', label: 'Direction of b', min: 0, max: 350, step: 10, value: 80, unit: '°' }
        ],
        render(v) {
            const W = 620, H = 320, cx = 310, cy = 160;
            const ra = v.aa * Math.PI / 180, rb = v.ab * Math.PI / 180;
            const ax = v.ma * Math.cos(ra), ay = v.ma * Math.sin(ra);
            const bx2 = v.mb * Math.cos(rb), by2 = v.mb * Math.sin(rb);
            const dot = ax * bx2 + ay * by2, cross = ax * by2 - ay * bx2;
            let ang = (v.ab - v.aa + 360) % 360; if (ang > 180) ang = 360 - ang;
            const proj = dot / v.mb;

            /* Scale so the whole parallelogram always fits the canvas. */
            const xsAll = [0, ax, bx2, ax + bx2].map(Math.abs);
            const ysAll = [0, ay, by2, ay + by2].map(Math.abs);
            const S = Math.min(38, 245 / Math.max(1, ...xsAll), 128 / Math.max(1, ...ysAll));

            const P = (x, y) => `${r(cx + x * S, 1)},${r(cy - y * S, 1)}`;
            let s = grid(cx, cy, W, H, 40);
            /* Parallelogram whose area is |a × b| */
            s += `<polygon points="${P(0, 0)} ${P(ax, ay)} ${P(ax + bx2, ay + by2)} ${P(bx2, by2)}"
                           fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="1" stroke-dasharray="4 3"/>`;
            const arrow = (x, y, col, lbl) =>
                `<line x1="${cx}" y1="${cy}" x2="${r(cx + x * S, 1)}" y2="${r(cy - y * S, 1)}" stroke="${col}" stroke-width="3.4" marker-end="url(#ah${col.replace(/[^a-z]/g, '')})"/>
                 <text x="${r(cx + x * S * 1.12, 1)}" y="${r(cy - y * S * 1.12, 1)}" font-size="14" fill="${col}" font-weight="700">${lbl}</text>`;
            s = `<defs>
                    <marker id="ahvarbrand" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="var(--brand)"/></marker>
                    <marker id="ahvarbad" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="var(--bad)"/></marker>
                 </defs>` + s;
            /* Projection of a onto b, drawn over the arrows so it stays visible. */
            const ub = [Math.cos(rb), Math.sin(rb)];
            s += arrow(ax, ay, 'var(--brand)', 'a');
            s += arrow(bx2, by2, 'var(--bad)', 'b');
            s += `<line x1="${cx}" y1="${cy}" x2="${r(cx + ub[0] * proj * S, 1)}" y2="${r(cy - ub[1] * proj * S, 1)}"
                        stroke="var(--ok)" stroke-width="9" opacity=".6" stroke-linecap="round"/>`;
            s += `<line x1="${r(cx + ax * S, 1)}" y1="${r(cy - ay * S, 1)}" x2="${r(cx + ub[0] * proj * S, 1)}" y2="${r(cy - ub[1] * proj * S, 1)}"
                        stroke="var(--ok)" stroke-width="1.6" stroke-dasharray="4 4"/>`;
            s += `<text x="14" y="24" font-size="13.5" fill="var(--text)" font-weight="700">Shaded area = |a × b| &nbsp;·&nbsp; Thick green = projection of a on b</text>`;
            s += `<text x="14" y="${H - 14}" font-size="12.5" fill="${Math.abs(dot) < 0.05 ? 'var(--ok)' : 'var(--text-soft)'}">
                    ${Math.abs(dot) < 0.05 ? '⟂ Perpendicular: a·b = 0' : Math.abs(cross) < 0.05 ? '∥ Parallel: a×b = 0' : 'θ = ' + ang + '°'}</text>`;

            return {
                viz: svg(s, W, H),
                metrics: [
                    { lbl: 'a · b', num: r(dot, 2) },
                    { lbl: '|a × b|', num: r(Math.abs(cross), 2) },
                    { lbl: 'Angle θ', num: ang + '°' },
                    { lbl: 'Proj a on b', num: r(proj, 2) }
                ],
                caption: `<b>Two products, two completely different meanings.</b> The <b>dot product</b> is a plain number measuring
                          overlap: set θ to 90° and it drops to zero (that is the perpendicularity test), and it goes negative past 90°.
                          The <b>cross product</b> measures the shaded parallelogram — set the vectors parallel and the area collapses to zero
                          (that is the parallelism test). Half that shaded area is the triangle area formula ½|a × b|.
                          <br><br>Slide the angle to 0° and 90° in turn and watch which quantity vanishes — that single observation
                          answers most vector MCQs without any arithmetic.`
            };
        }
    });

    /* ---- Sets: a live Venn diagram ---- */
    const vennWidget = () => IX.widget({
        title: 'Inclusion–exclusion on a live Venn diagram',
        badge: 'Try it live', wide: true,
        controls: [
            { id: 'u', label: 'Total surveyed n(U)', min: 20, max: 120, step: 5, value: 60 },
            { id: 'a', label: 'n(A) — play cricket', min: 0, max: 80, step: 1, value: 35 },
            { id: 'b', label: 'n(B) — play football', min: 0, max: 80, step: 1, value: 30 },
            { id: 'i', label: 'n(A ∩ B) — play both', min: 0, max: 60, step: 1, value: 15 }
        ],
        render(v) {
            const i = Math.min(v.i, v.a, v.b);
            const onlyA = v.a - i, onlyB = v.b - i, union = v.a + v.b - i, neither = v.u - union;
            const W = 620, H = 320, cy = 160, r1 = 96;
            const bad = neither < 0;

            let s = `<rect x="26" y="26" width="${W - 52}" height="${H - 52}" rx="12" fill="var(--bg)" stroke="var(--text-soft)" stroke-width="1.6"/>`;
            s += `<text x="40" y="48" font-size="12.5" fill="var(--text-soft)" font-weight="700">U = ${v.u}</text>`;
            s += `<circle cx="248" cy="${cy}" r="${r1}" fill="rgba(79,70,229,.22)" stroke="var(--brand)" stroke-width="2.4"/>`;
            s += `<circle cx="372" cy="${cy}" r="${r1}" fill="rgba(226,35,26,.18)" stroke="var(--bad)" stroke-width="2.4"/>`;
            s += `<text x="196" y="${cy + 6}" font-size="21" fill="var(--brand)" text-anchor="middle" font-weight="700">${onlyA}</text>`;
            s += `<text x="310" y="${cy + 6}" font-size="21" fill="var(--text)" text-anchor="middle" font-weight="700">${i}</text>`;
            s += `<text x="424" y="${cy + 6}" font-size="21" fill="var(--bad)" text-anchor="middle" font-weight="700">${onlyB}</text>`;
            s += `<text x="196" y="${cy + 28}" font-size="11.5" fill="var(--text-soft)" text-anchor="middle">A only</text>`;
            s += `<text x="310" y="${cy + 28}" font-size="11.5" fill="var(--text-soft)" text-anchor="middle">both</text>`;
            s += `<text x="424" y="${cy + 28}" font-size="11.5" fill="var(--text-soft)" text-anchor="middle">B only</text>`;
            s += `<text x="180" y="${cy - r1 - 12}" font-size="14" fill="var(--brand)" font-weight="700">A = ${v.a}</text>`;
            s += `<text x="404" y="${cy - r1 - 12}" font-size="14" fill="var(--bad)" font-weight="700">B = ${v.b}</text>`;
            s += `<text x="${W - 44}" y="${H - 44}" font-size="17" fill="${bad ? 'var(--bad)' : 'var(--ok)'}" text-anchor="end" font-weight="700">${bad ? 'impossible' : neither}</text>`;
            s += `<text x="${W - 44}" y="${H - 28}" font-size="11.5" fill="var(--text-soft)" text-anchor="end">neither</text>`;

            return {
                viz: svg(s, W, H),
                metrics: [
                    { lbl: 'n(A ∪ B)', num: union },
                    { lbl: 'A only', num: onlyA },
                    { lbl: 'B only', num: onlyB },
                    { lbl: 'Neither', num: bad ? '—' : neither }
                ],
                caption: `<b>Fill the diagram from the middle outwards, always.</b> Put n(A ∩ B) in the overlap first, then subtract
                          it to get the "only" regions — never write n(A) into the left circle, because n(A) <i>includes</i> the overlap.
                          That double-counting is exactly what n(A ∪ B) = n(A) + n(B) − n(A ∩ B) corrects for.
                          <br><br>Push "play both" above either total and the diagram reports <b>impossible</b> — a useful sanity check:
                          the overlap can never exceed the smaller set, and the union can never exceed the universe.`
            };
        }
    });

    U.register({
        id: 'math',
        sectionId: 'math',
        title: 'Mathematics',
        kicker: 'Section 1 · 50 questions · 600 marks',
        intro: `Half the NIMCET paper and the single biggest determinant of your rank. The syllabus is 10+2 level —
                nothing here is beyond a Class 12 textbook — but the exam tests it at 60 seconds per question.
                Each chapter below opens with what it is worth, so you always know the return on the hour you are about to spend.`,
        sections: [
            /* ---------------- 1. Calculus ---------------- */
            {
                id: 'calculus',
                title: '1. Calculus',
                keywords: 'limit continuity differentiation integration maxima minima tangent normal definite integral area',
                body: () => head('calculus') + `
                    <p>The largest single block in the Mathematics section. Roughly two thirds of calculus questions
                       are direct application of a standard limit, derivative or integral — the remaining third
                       are maxima/minima and area problems that take longer.</p>

                    ${U.explain(
                        `Differentiation asks "how fast is this changing right now?" and integration asks
                         "how much has accumulated in total?". They are opposites — integration undoes differentiation.`,
                        `If <span class="m">F′(x) = f(x)</span> then <span class="m">∫f(x)dx = F(x) + C</span>. The Fundamental Theorem of Calculus links
                         the two operations and gives <span class="m">∫ₐᵇ f(x)dx = F(b) − F(a)</span>.`)}

                    <h3>1.1 Limits</h3>
                    <p>A limit describes the value a function approaches, which need not be the value it takes.
                       Almost every NIMCET limit question reduces to one of the standard forms below.</p>

                    ${U.formula('Formal definition (one-sided limits)',
                        `lim<sub>x→a</sub> f(x) = L exists ⟺ lim<sub>x→a⁻</sub> f(x) = lim<sub>x→a⁺</sub> f(x) = L`,
                        ['The value f(a) is irrelevant — the function need not even be defined at a.',
                         'If the two one-sided limits differ, the limit does not exist. Modulus and greatest-integer functions are the usual culprits.'])}

                    ${limitPlayer()}

                    <h4>The seven indeterminate forms</h4>
                    <p>Only these forms need work. Anything else can be settled by direct substitution.</p>
                    ${U.table(['Form', 'Standard attack'], [
                        ['0/0', 'Factorise and cancel, rationalise, use a standard limit, or apply L\'Hôpital'],
                        ['∞/∞', 'Divide numerator and denominator by the highest power of x'],
                        ['∞ − ∞', 'Combine into a single fraction or rationalise, then re-classify'],
                        ['0 × ∞', 'Rewrite one factor as a reciprocal to convert into 0/0 or ∞/∞'],
                        ['1<sup>∞</sup>', 'Use lim (1 + f)<sup>g</sup> = e<sup>lim (f·g)</sup> when f→0, g→∞'],
                        ['0⁰ and ∞⁰', 'Take logarithms, evaluate, then exponentiate the result back']
                    ])}

                    ${U.formula('Standard limits worth memorising',
                        `lim<sub>x→0</sub> sin x / x = 1 &nbsp;·&nbsp; lim<sub>x→0</sub> tan x / x = 1<br>
                         lim<sub>x→0</sub> (eˣ − 1)/x = 1 &nbsp;·&nbsp; lim<sub>x→0</sub> ln(1+x)/x = 1<br>
                         lim<sub>x→a</sub> (xⁿ − aⁿ)/(x − a) = n·a<sup>n−1</sup> &nbsp;·&nbsp; lim<sub>x→∞</sub> (1 + 1/x)<sup>x</sup> = e`,
                        ['Angles must be in radians for the trigonometric limits to hold.',
                         'For 0/0 and ∞/∞ forms, L\'Hôpital\'s rule differentiates numerator and denominator separately.'])}

                    ${U.worked('Evaluate lim<sub>x→0</sub> (1 − cos x) / x²', [
                        'Direct substitution gives 0/0, so the form is indeterminate.',
                        'Use the identity <span class="m">1 − cos x = 2 sin²(x/2)</span>.',
                        'Expression becomes <span class="m">2 sin²(x/2) / x²</span>.',
                        'Rewrite as <span class="m">2 · [ sin(x/2) / (x/2) ]² · (1/4)</span> so the standard limit appears.',
                        'As x → 0 the bracket → 1, leaving <span class="m">2 × 1 × 1/4</span>.'
                    ], 'The limit is 1/2.')}

                    ${U.formula('The 1<sup>∞</sup> shortcut — worth its own line',
                        `If f(x) → 1 and g(x) → ∞, then lim [f(x)]<sup>g(x)</sup> = e<sup>lim g(x)·[f(x) − 1]</sup>`,
                        ['Turns a nasty exponential limit into a single product you can evaluate by inspection.',
                         'Example: lim<sub>x→∞</sub> (1 + 3/x)<sup>2x</sup> = e<sup>lim 2x·(3/x)</sup> = e⁶.'])}

                    ${U.callout('Sandwich (squeeze) theorem',
                        `If <span class="m">g(x) ≤ f(x) ≤ h(x)</span> near a, and <span class="m">g</span> and <span class="m">h</span> share the same limit L at a, then <span class="m">f</span> is forced to L as well.
                         The classic use is <span class="m">lim<sub>x→0</sub> x·sin(1/x) = 0</span>: the sine oscillates wildly but is trapped between
                         <span class="m">−|x|</span> and <span class="m">+|x|</span>, both of which go to 0.`, 'info')}

                    ${U.trap(`Applying L'Hôpital's rule to a form that is <b>not</b> indeterminate. Always substitute first —
                              if you get a finite number, that is the answer and differentiating will give you a wrong one.`)}

                    ${IX.drill({
                        title: 'Limits — the four shapes NIMCET actually uses',
                        note: 'Every limit question in recent papers has been one of these. Attempt each before revealing the solution.',
                        questions: [
                            { tag: 'Standard limit', q: 'lim<sub>x→0</sub> (sin 4x) / (tan 3x) equals:', a: ['4/3', '3/4', '1', '12'], c: 0, why: 'Write it as [(sin 4x)/(4x)] · [(3x)/(tan 3x)] · (4x)/(3x). The first two brackets → 1, leaving 4/3. Multiply and divide by whatever the standard limit needs — never apply L\'Hôpital here, it is slower.' },
                            { tag: '∞/∞ form', q: 'lim<sub>x→∞</sub> (3x² + 5x − 1) / (7x² − 2x) equals:', a: ['0', '3/7', '∞', '−1/2'], c: 1, why: 'Divide every term by x². The expression becomes (3 + 5/x − 1/x²)/(7 − 2/x), and every 1/x term dies. Answer 3/7 — the ratio of the leading coefficients. When the degrees are equal, that ratio is always the answer.' },
                            { tag: '1^∞ form', q: 'lim<sub>x→∞</sub> [ (x + 3) / (x − 1) ]<sup>x</sup> equals:', a: ['e²', 'e³', 'e⁴', '1'], c: 2, why: 'The base → 1 and the exponent → ∞, so use e^{lim g·(f−1)}. Here f − 1 = (x+3)/(x−1) − 1 = 4/(x−1), so g·(f−1) = 4x/(x−1) → 4. The limit is e⁴.' },
                            { tag: 'Existence', q: 'For f(x) = |x − 2| / (x − 2), the limit as x → 2:', a: ['Is 1', 'Is −1', 'Is 0', 'Does not exist'], c: 3, why: 'To the right of 2 the modulus opens as (x−2), giving +1. To the left it opens as −(x−2), giving −1. The one-sided limits are 1 and −1, they disagree, so the limit does not exist. Modulus-over-linear is the standard trap for this.' }
                        ]
                    })}

                    <h3>1.2 Continuity and differentiability</h3>
                    <p>A function is continuous at <span class="m">x = a</span> when the left limit, the right limit and the function value all agree.
                       Differentiability is the stronger condition.</p>

                    ${U.formula('Test for continuity at x = a',
                        `f is continuous at a ⟺ lim<sub>x→a⁻</sub> f(x) = lim<sub>x→a⁺</sub> f(x) = f(a)`,
                        ['All three quantities must exist and be equal — a common question gives a piecewise f and asks for the k that makes it continuous.'])}

                    <h4>Types of discontinuity</h4>
                    ${U.table(['Type', 'What happens', 'Example'], [
                        ['Removable', 'The limit exists but differs from f(a), or f(a) is undefined', '(x² − 4)/(x − 2) at x = 2'],
                        ['Jump', 'Both one-sided limits exist but are unequal', 'The greatest-integer function [x] at any integer'],
                        ['Infinite', 'One or both one-sided limits are infinite', '1/x at x = 0'],
                        ['Oscillatory', 'The function never settles as x → a', 'sin(1/x) at x = 0']
                    ])}

                    ${U.callout('The one-way relationship',
                        `Differentiable ⟹ continuous. Continuous <b>does not</b> imply differentiable.
                         <span class="m">f(x) = |x|</span> is the standard counter-example: continuous everywhere, but not differentiable at
                         <span class="m">x = 0</span> because the left derivative is −1 and the right derivative is +1.
                         Geometrically, a corner is continuous but has no single tangent.`, 'info')}

                    ${U.worked('Find k so that f(x) = (x² − 9)/(x − 3) for x ≠ 3, and f(3) = k, is continuous', [
                        'For <span class="m">x ≠ 3</span>, factorise: <span class="m">(x − 3)(x + 3)/(x − 3) = x + 3</span>.',
                        'So <span class="m">lim<sub>x→3</sub> f(x) = 3 + 3 = 6</span>.',
                        'Continuity requires <span class="m">f(3) = lim<sub>x→3</sub> f(x)</span>.'
                    ], 'k = 6 — this is a removable discontinuity being repaired.')}

                    <h3>1.3 Differentiation</h3>

                    ${tangentPlayer()}

                    ${U.formula('Standard derivatives — instant recall required',
                        `d/dx (xⁿ) = n x<sup>n−1</sup> &nbsp;·&nbsp; d/dx (eˣ) = eˣ &nbsp;·&nbsp; d/dx (aˣ) = aˣ ln a<br>
                         d/dx (ln x) = 1/x &nbsp;·&nbsp; d/dx (sin x) = cos x &nbsp;·&nbsp; d/dx (cos x) = −sin x<br>
                         d/dx (tan x) = sec²x &nbsp;·&nbsp; d/dx (cot x) = −cosec²x<br>
                         d/dx (sec x) = sec x tan x &nbsp;·&nbsp; d/dx (cosec x) = −cosec x cot x<br>
                         d/dx (sin⁻¹x) = 1/√(1 − x²) &nbsp;·&nbsp; d/dx (tan⁻¹x) = 1/(1 + x²)`,
                        ['Every "co-" function (cos, cot, cosec) picks up a minus sign. That single observation halves what you have to memorise.'])}

                    ${U.formula('Rules of differentiation',
                        `(uv)′ = u′v + uv′ &nbsp;·&nbsp; (u/v)′ = (u′v − uv′)/v²<br>
                         Chain rule: dy/dx = (dy/du)(du/dx)<br>
                         Parametric: dy/dx = (dy/dt) / (dx/dt)`,
                        ['Implicit differentiation: differentiate both sides with respect to x and treat y as a function of x.'])}

                    ${U.worked('Find the derivative of y = x<sup>sin x</sup>', [
                        'Powers with a variable in both base and exponent need logarithmic differentiation.',
                        'Take logs: <span class="m">ln y = sin x · ln x</span>.',
                        'Differentiate both sides: <span class="m">(1/y)(dy/dx) = cos x · ln x + sin x · (1/x)</span>.',
                        'Multiply through by y and substitute back.'
                    ], 'dy/dx = x<sup>sin x</sup> [ cos x · ln x + (sin x)/x ]')}

                    ${U.tip(`Recognise the three "power" shapes and apply the right tool:
                             <b>constant<sup>variable</sup></b> (like 2ˣ) → aˣ ln a;
                             <b>variable<sup>constant</sup></b> (like x²) → the power rule;
                             <b>variable<sup>variable</sup></b> (like xˣ) → take logs first. Mixing these up is the most common
                             differentiation error in the paper.`)}

                    <h3>1.4 Tangents, normals, maxima and minima</h3>
                    ${U.formula('Tangent and normal at a point (x₁, y₁)',
                        `Slope of tangent m = (dy/dx) at (x₁, y₁)<br>
                         Tangent: y − y₁ = m (x − x₁) &nbsp;·&nbsp; Normal: y − y₁ = (−1/m)(x − x₁)`,
                        ['A horizontal tangent has dy/dx = 0; a vertical tangent has dy/dx undefined.'])}

                    ${U.formula('Second-derivative test',
                        `f′(x) = 0 locates the stationary points<br>
                         f″(x) &lt; 0 → local maximum &nbsp;·&nbsp; f″(x) &gt; 0 → local minimum &nbsp;·&nbsp; f″(x) = 0 → inconclusive`,
                        ['For a closed interval, also evaluate f at both endpoints — the absolute extremum may sit there.'])}

                    ${U.worked('A wire of length 40 cm is bent into a rectangle. Find the maximum area.', [
                        'Let the sides be x and y, so the perimeter gives <span class="m">2(x + y) = 40 ⇒ y = 20 − x</span>.',
                        'Area <span class="m">A = x(20 − x) = 20x − x²</span>.',
                        'Differentiate: <span class="m">dA/dx = 20 − 2x</span>. Set to zero ⇒ <span class="m">x = 10</span>.',
                        'Check: <span class="m">d²A/dx² = −2 &lt; 0</span>, so this is a maximum.',
                        'Then <span class="m">y = 10</span> — the rectangle is a square.'
                    ], 'Maximum area = 100 cm².')}

                    ${U.tip(`Optimisation answers in NIMCET are almost always at a symmetric point — the square, the cube,
                             the equal split. If your algebra produces an ugly asymmetric answer, re-check it before committing.`)}

                    <h4>Increasing, decreasing and concavity</h4>
                    ${U.formula('Reading a curve from its derivatives',
                        `f′(x) &gt; 0 on an interval → f is increasing there<br>
                         f′(x) &lt; 0 on an interval → f is decreasing there<br>
                         f″(x) &gt; 0 → concave up (holds water) &nbsp;·&nbsp; f″(x) &lt; 0 → concave down<br>
                         f″ changes sign → point of inflection`,
                        ['A stationary point with f″ = 0 need not be an inflection — check that f″ actually changes sign.'])}

                    <h4>Rolle\'s theorem and the Mean Value Theorem</h4>
                    ${U.formula('The two mean value results',
                        `<b>Rolle:</b> if f is continuous on [a,b], differentiable on (a,b) and f(a) = f(b),<br>
                         then there is some c in (a,b) with f′(c) = 0.<br><br>
                         <b>Lagrange (MVT):</b> drop the condition f(a) = f(b) and you get<br>
                         f′(c) = [ f(b) − f(a) ] / (b − a) for some c in (a,b).`,
                        ['Rolle is the special case of MVT where the chord is horizontal.',
                         'In plain terms MVT says: somewhere in the interval, the instantaneous rate equals the average rate.',
                         'Questions usually just ask you to find c — set the derivative equal to the chord slope and solve.'])}

                    ${U.trap(`Applying Rolle\'s theorem without checking the hypotheses. For <span class="m">f(x) = |x|</span> on <span class="m">[−1, 1]</span> we do have
                              <span class="m">f(−1) = f(1)</span>, but f is not differentiable at 0, so Rolle does not apply — and indeed <span class="m">f′</span> is never zero.
                              NIMCET asks this as "for which function is Rolle\'s theorem <i>not</i> applicable?".`)}

                    ${IX.drill({
                        title: 'Differentiation and its applications — as asked in the paper',
                        note: 'Three of these appear in almost every sitting: a straight derivative, a maxima/minima word problem, and one theorem-condition question.',
                        questions: [
                            { tag: 'Chain rule', q: 'If y = sin(3x² + 1), then dy/dx equals:', a: ['cos(3x² + 1)', '6x cos(3x² + 1)', '6x sin(3x² + 1)', '−6x cos(3x² + 1)'], c: 1, why: 'Differentiate the outer sine to get cos(3x² + 1), then multiply by the derivative of the inside, which is 6x. Forgetting the inner derivative is the single most common slip — option A is placed there deliberately.' },
                            { tag: 'Maxima', q: 'The maximum value of f(x) = 2x³ − 15x² + 36x + 1 on the reals occurs at:', a: ['x = 2', 'x = 3', 'x = 5', 'No maximum'], c: 0, why: 'f′(x) = 6x² − 30x + 36 = 6(x − 2)(x − 3), so stationary points are x = 2 and x = 3. f″(x) = 12x − 30; f″(2) = −6 < 0 → local maximum at x = 2, and f″(3) = +6 > 0 → local minimum at x = 3. (Note it is a <i>local</i> maximum; a cubic has no global maximum.)' },
                            { tag: 'Tangent', q: 'The slope of the normal to y = x³ − 2x at the point (1, −1) is:', a: ['1', '−1', '1/1', '−1/1'], c: 1, why: 'dy/dx = 3x² − 2, which is 1 at x = 1. The normal slope is −1/m = −1. Two options are written to look different but equal the same number — read all four before answering.' },
                            { tag: 'Theorem', q: 'Rolle\'s theorem is NOT applicable to which function on [−1, 1]?', a: ['f(x) = x²', 'f(x) = x⁴ − 1', 'f(x) = |x|', 'f(x) = cos x'], c: 2, why: '|x| satisfies f(−1) = f(1) = 1 and is continuous, but it is not differentiable at x = 0, so a hypothesis fails. The other three are polynomials or cosine — smooth everywhere and symmetric, so Rolle applies.' }
                        ]
                    })}

                    <h3>1.5 Integration</h3>

                    ${U.formula('Standard integrals — the working set',
                        `∫xⁿ dx = x<sup>n+1</sup>/(n+1) + C &nbsp;(n ≠ −1) &nbsp;·&nbsp; ∫(1/x) dx = ln|x| + C<br>
                         ∫eˣ dx = eˣ + C &nbsp;·&nbsp; ∫aˣ dx = aˣ/ln a + C<br>
                         ∫sin x dx = −cos x + C &nbsp;·&nbsp; ∫cos x dx = sin x + C<br>
                         ∫sec²x dx = tan x + C &nbsp;·&nbsp; ∫cosec²x dx = −cot x + C<br>
                         ∫dx/(1 + x²) = tan⁻¹x + C &nbsp;·&nbsp; ∫dx/√(1 − x²) = sin⁻¹x + C<br>
                         ∫dx/(x² − a²) = (1/2a) ln|(x−a)/(x+a)| + C`,
                        ['The n ≠ −1 exclusion matters: ∫x⁻¹dx is a logarithm, not x⁰/0.',
                         'Keep the modulus in ln|x| — dropping it is marked wrong when the limits are negative.'])}

                    <h4>Substitution and partial fractions</h4>
                    ${U.formula('The two workhorse techniques',
                        `<b>Substitution:</b> if the integrand contains f(g(x))·g′(x), put u = g(x) so du = g′(x)dx.<br>
                         <b>Partial fractions:</b> P(x)/[(x−a)(x−b)] = A/(x−a) + B/(x−b), then integrate term by term.`,
                        ['Cover-up rule: to find A, delete (x−a) from the denominator and substitute x = a into what remains.',
                         'A repeated factor (x−a)² needs both A/(x−a) and B/(x−a)².',
                         'For a definite integral, change the limits when you change the variable — or convert back before substituting.'])}

                    ${U.formula('Integration by parts — ILATE order',
                        `∫ u·v dx = u ∫v dx − ∫ [ u′ ∫v dx ] dx`,
                        ['Choose u by ILATE: Inverse trig, Logarithmic, Algebraic, Trigonometric, Exponential.',
                         'Whichever comes first in ILATE becomes u (the part you differentiate).'])}

                    ${U.formula('Definite integral properties that save time',
                        `∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx<br>
                         ∫₋ₐᵃ f(x) dx = 2∫₀ᵃ f(x) dx if f is even, and 0 if f is odd`,
                        ['Spotting an odd function over a symmetric interval turns a hard integral into an instant zero.'])}

                    ${U.worked('Evaluate ∫₋₂² x³ cos x dx', [
                        'Test the parity: <span class="m">x³</span> is odd and <span class="m">cos x</span> is even, so the product is odd.',
                        'The interval <span class="m">[−2, 2]</span> is symmetric about the origin.',
                        'For an odd function over a symmetric interval the integral vanishes.'
                    ], 'The integral is 0 — no computation needed.')}

                    <h3>1.6 Area under a curve</h3>
                    <p>The definite integral was <i>defined</i> as an accumulated area. The animation below builds that
                       definition from scratch — drag the timeline and watch the estimate converge.</p>

                    ${riemannPlayer()}

                    ${U.formula('Area formulas you will actually use',
                        `Area between a curve and the x-axis = ∫ₐᵇ |f(x)| dx<br>
                         Area between two curves = ∫ₐᵇ [ f<sub>upper</sub>(x) − f<sub>lower</sub>(x) ] dx<br>
                         Area with respect to the y-axis = ∫<sub>c</sub><sup>d</sup> g(y) dy`,
                        ['Where the curve dips below the axis the integral goes negative — split at the crossing points and add absolute values.',
                         'Find the intersection points first; they are the limits of integration.'])}

                    ${U.worked('Find the area enclosed between y = x² and y = x', [
                        'Intersections: <span class="m">x² = x ⇒ x(x − 1) = 0 ⇒ x = 0, 1</span>. These are the limits.',
                        'Between 0 and 1 the line <span class="m">y = x</span> lies <b>above</b> the parabola <span class="m">y = x²</span> (test x = ½: 0.5 &gt; 0.25).',
                        'Area <span class="m">= ∫₀¹ (x − x²) dx = [x²/2 − x³/3]₀¹</span>.',
                        'Evaluate: <span class="m">1/2 − 1/3</span>.'
                    ], 'Area = 1/6 square units')}

                    ${U.trap(`Subtracting in the wrong order and reporting a negative area. Always test a sample point inside the
                              interval to see which curve is on top before you subtract.`)}

                    ${IX.drill({
                        title: 'Integration — the recurring question types',
                        note: 'The property-based questions (parity, king\'s rule) are free marks. The area question is the one to time-manage.',
                        questions: [
                            { tag: 'Parity shortcut', q: 'The value of ∫₋π^π sin³x cos²x dx is:', a: ['0', '2', 'π', '−π'], c: 0, why: 'sin³x is odd and cos²x is even, so the product is odd. An odd function integrated over an interval symmetric about the origin gives 0. Spotting parity turns a two-minute integral into a two-second one — check it before doing any work.' },
                            { tag: 'By parts', q: '∫ x eˣ dx equals:', a: ['x eˣ + C', 'eˣ(x − 1) + C', 'eˣ(x + 1) + C', 'x²eˣ/2 + C'], c: 1, why: 'By ILATE, Algebraic beats Exponential, so u = x and dv = eˣdx. Then ∫xeˣdx = xeˣ − ∫eˣdx = xeˣ − eˣ + C = eˣ(x − 1) + C. Differentiate your answer to check: eˣ(x−1) + eˣ = x eˣ. ✓' },
                            { tag: "King's rule", q: 'The value of ∫₀^{π/2} sin x / (sin x + cos x) dx is:', a: ['π/2', 'π/4', '1', 'π'], c: 1, why: 'Call the integral I. Apply ∫₀ᵃf(x)dx = ∫₀ᵃf(a−x)dx with a = π/2: this swaps sin and cos, giving a second integral J with cos on top. Then I + J = ∫₀^{π/2} 1 dx = π/2, and by symmetry I = J, so I = π/4. This exact question shape recurs constantly.' },
                            { tag: 'Area', q: 'The area bounded by the parabola y² = 4x and the line y = 2x is:', a: ['1/3', '2/3', '1', '4/3'], c: 0, why: 'Solve simultaneously: (2x)² = 4x ⇒ 4x² − 4x = 0 ⇒ x = 0, 1. Integrating in x with the parabola y = 2√x on top of y = 2x: ∫₀¹(2√x − 2x)dx = [4x^{3/2}/3 − x²]₀¹ = 4/3 − 1 = 1/3.' }
                        ]
                    })}

                    ${U.exam(`Expect roughly 3 limit/derivative questions, 3–4 integration questions and 2–3 on maxima,
                              tangents or area. The area questions are the most time-expensive in the whole paper —
                              if one appears and you cannot see the setup within 20 seconds, flag it and move on.`)}
            `},

            /* ---------------- 2. Algebra ---------------- */
            {
                id: 'algebra',
                title: '2. Algebra',
                keywords: 'quadratic equation roots progression AP GP HP logarithm indices matrix determinant',
                body: () => head('algebra') + `
                    <p>The broadest chapter in the syllabus, but also the most mechanical. Quadratics, progressions
                       and determinants between them account for the majority of algebra questions asked.</p>

                    <h3>2.1 Quadratic equations</h3>
                    ${U.formula('Roots and their relationships',
                        `For ax² + bx + c = 0 (a ≠ 0):<br>
                         x = [ −b ± √D ] / 2a, where D = b² − 4ac<br>
                         α + β = −b/a &nbsp;·&nbsp; αβ = c/a`,
                        ['D > 0 → two distinct real roots', 'D = 0 → equal real roots', 'D < 0 → complex conjugate pair',
                         'If a, b, c are rational and D is a perfect square, the roots are rational.'])}

                    ${quadraticWidget()}

                    ${U.worked('If α and β are roots of x² − 5x + 6 = 0, find α² + β²', [
                        'From the coefficients: <span class="m">α + β = 5</span> and <span class="m">αβ = 6</span>.',
                        'Use the identity <span class="m">α² + β² = (α + β)² − 2αβ</span>.',
                        'Substitute: <span class="m">25 − 12</span>.'
                    ], 'α² + β² = 13 — obtained without ever finding the roots themselves.')}

                    ${U.tip(`Never solve for the roots when the question only asks for a symmetric function of them
                             (sum, product, sum of squares, sum of reciprocals). Build it from α+β and αβ instead —
                             it is three times faster and avoids surd arithmetic.`)}

                    ${U.formula('Building a quadratic from its roots',
                        `x² − (sum of roots)x + (product of roots) = 0`,
                        ['Asked as: "find the equation whose roots are 2α and 2β" — new sum = 2(α+β), new product = 4αβ.',
                         'For reciprocal roots 1/α and 1/β: new sum = (α+β)/αβ, new product = 1/αβ — equivalently, reverse the coefficients.'])}

                    <h3>2.2 Complex numbers</h3>
                    ${U.explain(
                        `When a quadratic has no real roots, the graph simply misses the x-axis — the roots still exist,
                         they just live on a second axis at right angles to the usual one. That extra axis is the imaginary axis.`,
                        `<span class="m">i = √(−1)</span>, and any complex number is <span class="m">z = a + ib</span> with a, b real. It is plotted as the point
                         (a, b) in the Argand plane, so <span class="m">|z| = √(a² + b²)</span> is its distance from the origin.`)}

                    ${U.formula('Complex number essentials',
                        `i² = −1, i³ = −i, i⁴ = 1 — the powers cycle with period 4<br>
                         z = a + ib ⇒ conjugate z̄ = a − ib &nbsp;·&nbsp; z·z̄ = a² + b² = |z|²<br>
                         Modulus |z| = √(a²+b²) &nbsp;·&nbsp; Argument θ = tan⁻¹(b/a)<br>
                         Polar form: z = r(cos θ + i sin θ) &nbsp;·&nbsp; De Moivre: zⁿ = rⁿ(cos nθ + i sin nθ)`,
                        ['To find iⁿ, divide n by 4 and use only the remainder: i¹⁰⁰ = i⁰ = 1, i¹⁰² = i² = −1.',
                         '|z₁z₂| = |z₁||z₂| and arg(z₁z₂) = arg z₁ + arg z₂ — multiplying scales and rotates.',
                         'Cube roots of unity: 1, ω, ω² with 1 + ω + ω² = 0 and ω³ = 1. These two facts settle most ω questions instantly.'])}

                    ${U.worked('Simplify (1 + i)⁸', [
                        'First square it: <span class="m">(1 + i)² = 1 + 2i + i² = 1 + 2i − 1 = 2i</span>.',
                        'So <span class="m">(1 + i)⁸ = [(1 + i)²]⁴ = (2i)⁴</span>.',
                        '<span class="m">(2i)⁴ = 2⁴ · i⁴ = 16 × 1</span>.'
                    ], '(1 + i)⁸ = 16 — squaring first avoids an eight-term binomial expansion.')}

                    <h3>2.3 Binomial theorem</h3>
                    ${U.formula('Expansion and the general term',
                        `(x + y)ⁿ = Σ<sub>r=0</sub><sup>n</sup> ⁿCᵣ x<sup>n−r</sup> y<sup>r</sup><br>
                         General term: T<sub>r+1</sub> = ⁿCᵣ x<sup>n−r</sup> y<sup>r</sup>`,
                        ['The expansion has n + 1 terms and the coefficients are symmetric.',
                         'Middle term: for even n it is the (n/2 + 1)th; for odd n there are two middle terms.',
                         'Sum of all binomial coefficients = 2ⁿ, obtained by putting x = y = 1.'])}

                    ${U.tip(`For "find the coefficient of x⁷" questions, write the general term, collect the power of x as a single
                             expression in r, set it equal to 7 and solve for r. If r comes out fractional or negative, that term does
                             not exist and the coefficient is 0 — which is often the intended answer.`)}

                    <h3>2.4 Progressions</h3>
                    ${U.formula('Arithmetic and geometric progressions',
                        `AP: aₙ = a + (n−1)d &nbsp;·&nbsp; Sₙ = n/2 [2a + (n−1)d] = n/2 (a + l)<br>
                         GP: aₙ = a·r<sup>n−1</sup> &nbsp;·&nbsp; Sₙ = a(rⁿ − 1)/(r − 1) &nbsp;·&nbsp; S<sub>∞</sub> = a/(1 − r) for |r| &lt; 1`,
                        ['HP: the reciprocals of an HP form an AP — always convert and work in AP.',
                         'AM ≥ GM ≥ HM for positive numbers, with equality only when all terms are equal.'])}

                    ${U.worked('The 5th term of an AP is 11 and the 9th is 23. Find the sum of the first 20 terms.', [
                        '<span class="m">a + 4d = 11</span> and <span class="m">a + 8d = 23</span>.',
                        'Subtracting: <span class="m">4d = 12 ⇒ d = 3</span>, so <span class="m">a = 11 − 12 = −1</span>.',
                        '<span class="m">S₂₀ = 20/2 [2(−1) + 19(3)] = 10 [−2 + 57]</span>.'
                    ], 'S₂₀ = 550')}

                    ${U.formula('Standard series sums',
                        `Σn = n(n+1)/2 &nbsp;·&nbsp; Σn² = n(n+1)(2n+1)/6 &nbsp;·&nbsp; Σn³ = [n(n+1)/2]²`,
                        ['Note that Σn³ is the square of Σn — a result that shows up as a question in its own right.'])}

                    ${U.callout('Means, and the inequality that links them',
                        `For two positive numbers a and b: <span class="m">AM = (a+b)/2</span>, <span class="m">GM = √(ab)</span>, <span class="m">HM = 2ab/(a+b)</span>.<br>
                         They satisfy <b>AM ≥ GM ≥ HM</b>, with equality only when a = b, and <b>GM² = AM × HM</b>.
                         Questions that ask for the minimum of <span class="m">x + 1/x</span> are AM–GM in disguise: the minimum is 2, at x = 1.`, 'info')}

                    <h3>2.5 Logarithms, indices and surds</h3>
                    ${U.formula('Laws of indices',
                        `a<sup>m</sup>·a<sup>n</sup> = a<sup>m+n</sup> &nbsp;·&nbsp; a<sup>m</sup>/a<sup>n</sup> = a<sup>m−n</sup> &nbsp;·&nbsp; (a<sup>m</sup>)<sup>n</sup> = a<sup>mn</sup><br>
                         a<sup>0</sup> = 1 (a ≠ 0) &nbsp;·&nbsp; a<sup>−n</sup> = 1/a<sup>n</sup> &nbsp;·&nbsp; a<sup>1/n</sup> = ⁿ√a`,
                        ['If a<sup>x</sup> = a<sup>y</sup> with a ≠ 0, ±1, then x = y — this is how most index equations are cracked.'])}

                    ${U.formula('Surds — rationalising the denominator',
                        `1/(√a + √b) = (√a − √b)/(a − b) &nbsp;·&nbsp; 1/(a + √b) = (a − √b)/(a² − b)<br>
                         √(a ± 2√b) = √x ± √y where x + y = a and xy = b`,
                        ['Multiply by the conjugate — the surd disappears because (p + q)(p − q) = p² − q².',
                         'The second identity is the “double square root” trick: √(7 + 4√3) = √(7 + 2√12) = √4 + √3 = 2 + √3.'])}

                    ${U.worked('Simplify 1/(√5 − √3) + 1/(√5 + √3)', [
                        'Rationalise each: <span class="m">(√5 + √3)/2 + (√5 − √3)/2</span>, since <span class="m">5 − 3 = 2</span>.',
                        'The √3 terms cancel: <span class="m">2√5/2</span>.'
                    ], '√5')}

                    ${U.formula('Logarithm laws',
                        `log(mn) = log m + log n &nbsp;·&nbsp; log(m/n) = log m − log n<br>
                         log(mⁿ) = n log m &nbsp;·&nbsp; log<sub>b</sub>a = log<sub>c</sub>a / log<sub>c</sub>b`,
                        ['The argument of a logarithm must be strictly positive — this restriction is itself a common question.'])}

                    ${U.trap(`<span class="m">log(m + n)</span> is <b>not</b> <span class="m">log m + log n</span>. The addition law applies to a product inside the log,
                              never to a sum. Options in NIMCET frequently include exactly this mistake.`)}

                    <h3>2.6 Matrices and determinants</h3>
                    ${U.formula('Key determinant and inverse results',
                        `|AB| = |A||B| &nbsp;·&nbsp; |Aᵀ| = |A| &nbsp;·&nbsp; |kA| = kⁿ|A| for an n×n matrix<br>
                         A⁻¹ = adj(A)/|A|, defined only when |A| ≠ 0 &nbsp;·&nbsp; |adj A| = |A|<sup>n−1</sup>`,
                        ['A matrix with |A| = 0 is singular and has no inverse.',
                         '(AB)⁻¹ = B⁻¹A⁻¹ and (AB)ᵀ = BᵀAᵀ — the order reverses.'])}

                    ${U.worked('If A is a 3×3 matrix with |A| = 4, find |2A| and |adj A|', [
                        'For <span class="m">|kA| = kⁿ|A|</span> with n = 3 and k = 2: <span class="m">|2A| = 2³ × 4 = 32</span>.',
                        'For <span class="m">|adj A| = |A|<sup>n−1</sup></span>: <span class="m">|adj A| = 4² = 16</span>.'
                    ], '|2A| = 32 and |adj A| = 16')}

                    ${U.trap(`<span class="m">|2A| = 2|A|</span> is wrong. The scalar multiplies <b>every one of the n rows</b>, so the determinant
                              scales by <span class="m">kⁿ</span>, not by k. This is one of the most reliably exploited errors in the paper.`)}

                    ${U.formula('Special matrices worth recognising on sight',
                        `Symmetric: Aᵀ = A &nbsp;·&nbsp; Skew-symmetric: Aᵀ = −A (every diagonal entry must be 0)<br>
                         Orthogonal: AᵀA = I &nbsp;·&nbsp; Idempotent: A² = A &nbsp;·&nbsp; Nilpotent: Aᵏ = O for some k<br>
                         Involutory: A² = I &nbsp;·&nbsp; Singular: |A| = 0`,
                        ['The determinant of an odd-order skew-symmetric matrix is always 0 — a favourite one-line question.',
                         'Any square matrix splits uniquely as (symmetric part) + (skew part): A = ½(A + Aᵀ) + ½(A − Aᵀ).'])}

                    ${U.callout('Solving linear systems with determinants',
                        `For AX = B with |A| ≠ 0 there is exactly one solution, given by Cramer's rule
                         <span class="m">xᵢ = |Aᵢ| / |A|</span> where <span class="m">Aᵢ</span> is A with its i-th column replaced by B.<br>
                         If <span class="m">|A| = 0</span> the system is either inconsistent (no solution) or dependent (infinitely many) —
                         NIMCET usually only asks you to classify which, not to solve it.`, 'info')}

                    ${U.formula('Rank of a matrix',
                        `rank(A) = the order of the largest non-zero minor of A<br>
                         Equivalently: the number of non-zero rows after reduction to echelon form`,
                        ['For an n×n matrix, rank = n ⇔ |A| ≠ 0 ⇔ A is non-singular ⇔ A⁻¹ exists.',
                         'rank(A) ≤ min(number of rows, number of columns) — so a 3×4 matrix can have rank at most 3.',
                         'The rank of a non-zero matrix is at least 1; only the null matrix has rank 0.'])}

                    ${U.worked('Find the rank of the 3×3 matrix with rows (1, 2, 3), (2, 4, 6), (1, 1, 1)', [
                        'Row 2 is exactly <span class="m">2 ×</span> row 1, so the rows are dependent and <span class="m">|A| = 0</span>. Rank is therefore less than 3.',
                        'Take the 2×2 minor from rows 1 and 3, columns 1 and 2: <span class="m">(1)(1) − (2)(1) = −1 ≠ 0</span>.',
                        'A non-zero minor of order 2 exists, so the rank is exactly 2.'
                    ], 'rank(A) = 2')}

                    ${U.tip(`Before computing anything, scan for a row that is a multiple of another or a sum of two others.
                             If you find one, the determinant is zero immediately and you have halved the work.`)}

                    ${IX.drill({
                        title: 'Algebra — the question shapes that repeat every year',
                        note: 'Roots, progressions and determinant properties supply the bulk of the algebra marks. None of these should take over a minute.',
                        questions: [
                            { tag: 'Roots', q: 'If one root of x² − 5x + k = 0 is twice the other, then k equals:', a: ['25/9', '50/9', '10/3', '6'], c: 1, why: 'Let the roots be α and 2α. Sum: 3α = 5 ⇒ α = 5/3. Product: 2α² = k ⇒ k = 2(25/9) = 50/9. Whenever roots are given in a ratio, name them with one variable and use the sum and product — never the quadratic formula.' },
                            { tag: 'Complex', q: 'The value of i⁹⁷ + i⁹⁸ + i⁹⁹ + i¹⁰⁰ is:', a: ['0', '1', 'i', '−1'], c: 0, why: 'Powers of i cycle with period 4, and any four consecutive powers are i, −1, −i, 1 in some order — which always sum to 0. (97 mod 4 = 1, so the four terms are i + (−1) + (−i) + 1 = 0.)' },
                            { tag: 'Progression', q: 'If the AM of two numbers is 10 and their GM is 8, the numbers are:', a: ['4 and 16', '2 and 32', '6 and 14', '8 and 12'], c: 0, why: 'a + b = 20 and ab = 64. These are the sum and product of the roots of x² − 20x + 64 = 0, which factorises as (x − 4)(x − 16). So the numbers are 4 and 16. Check AM ≥ GM: 10 ≥ 8. ✓' },
                            { tag: 'Determinant', q: 'If A is a 3×3 matrix with |A| = 2, then |adj(adj A)| equals:', a: ['4', '8', '16', '2'], c: 2, why: 'For an n×n matrix, |adj A| = |A|ⁿ⁻¹ = 2² = 4. Applying the rule again to that matrix: |adj(adj A)| = |adj A|ⁿ⁻¹ = 4² = 16. The general result is |A|^{(n−1)²}, which for n = 3 is |A|⁴ = 16.' },
                            { tag: 'Binomial', q: 'The coefficient of x⁵ in the expansion of (x + 2)⁸ is:', a: ['448', '56', '1792', '224'], c: 0, why: 'Tᵣ₊₁ = ⁸Cᵣ x^{8−r} 2^r. For x⁵ we need 8 − r = 5, so r = 3. The coefficient is ⁸C₃ · 2³ = 56 × 8 = 448. Option B is ⁸C₃ alone — forgetting the 2³ is the standard trap.' }
                        ]
                    })}

                    ${U.exam(`Determinant property questions (rather than full 3×3 expansions) are the norm — they take
                              15 seconds if you know the properties and two minutes if you do not. Learn the properties, not the arithmetic.`)}
            `},

            /* ---------------- 3. Coordinate Geometry ---------------- */
            {
                id: 'coordinate',
                title: '3. Coordinate Geometry',
                keywords: 'distance section formula straight line slope circle parabola ellipse hyperbola conic',
                body: () => head('coordinate') + `
                    <p>The best effort-to-marks ratio in the Mathematics section. Almost every question is a direct
                       substitution into a standard formula, so accuracy here is purely a function of recall.</p>

                    <h3>3.1 Points and straight lines</h3>
                    ${U.formula('Core point formulas',
                        `Distance = √[(x₂−x₁)² + (y₂−y₁)²]<br>
                         Internal section in ratio m:n = ( (mx₂+nx₁)/(m+n), (my₂+ny₁)/(m+n) )<br>
                         Centroid = ( (x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3 )<br>
                         Incentre = ( (ax₁+bx₂+cx₃)/(a+b+c), (ay₁+by₂+cy₃)/(a+b+c) )<br>
                         Area of triangle = ½ |x₁(y₂−y₃) + x₂(y₃−y₁) + x₃(y₁−y₂)|`,
                        ['Three points are collinear exactly when that area evaluates to zero.',
                         'For the incentre, a, b, c are the side lengths OPPOSITE to vertices 1, 2, 3 respectively — the centroid weights all three vertices equally, the incentre weights them by opposite side length.'])}

                    ${U.formula('Straight line essentials',
                        `Slope m = (y₂−y₁)/(x₂−x₁) = tan θ<br>
                         Angle between two lines: tan θ = |(m₁ − m₂)/(1 + m₁m₂)|<br>
                         Parallel ⇔ m₁ = m₂ &nbsp;·&nbsp; Perpendicular ⇔ m₁m₂ = −1<br>
                         Distance from (x₁,y₁) to ax + by + c = 0 : |ax₁ + by₁ + c| / √(a² + b²)`,
                        ['A vertical line has undefined slope — handle it separately rather than with the tan θ formula.'])}

                    ${U.worked('Find the distance of the point (3, −4) from the line 4x + 3y − 10 = 0', [
                        'Apply <span class="m">|ax₁ + by₁ + c| / √(a² + b²)</span>.',
                        'Numerator: <span class="m">|4(3) + 3(−4) − 10| = |12 − 12 − 10| = 10</span>.',
                        'Denominator: <span class="m">√(16 + 9) = 5</span>.'
                    ], 'Distance = 10/5 = 2 units')}

                    <h3>3.2 Pair of straight lines</h3>
                    <p>A single second-degree equation can represent <b>two</b> straight lines at once. NIMCET asks this
                       most often as “find the angle between the lines represented by…”.</p>
                    ${U.formula('Homogeneous pair through the origin',
                        `ax² + 2hxy + by² = 0 represents two lines through the origin<br>
                         Angle between them: tan θ = |2√(h² − ab) / (a + b)|<br>
                         Perpendicular ⇔ a + b = 0 &nbsp;·&nbsp; Coincident ⇔ h² = ab`,
                        ['h² > ab gives two distinct real lines; h² = ab gives one repeated line; h² < ab gives no real lines.',
                         'Note that h is HALF the coefficient of xy — in 3x² + 8xy + 2y² = 0, h = 4, not 8.'])}
                    ${U.formula('General second-degree equation',
                        `ax² + 2hxy + by² + 2gx + 2fy + c = 0 represents a pair of lines only when<br>
                         Δ = abc + 2fgh − af² − bg² − ch² = 0`,
                        ['Δ is the determinant of the symmetric matrix with rows (a, h, g), (h, b, f), (g, f, c).',
                         'If Δ ≠ 0 the equation is a genuine conic, not a line pair — this condition is the whole question in some years.'])}

                    ${U.worked('Find the angle between the lines represented by x² − 7xy + 12y² = 0', [
                        'Read off <span class="m">a = 1, b = 12</span>, and <span class="m">2h = −7</span> so <span class="m">h = −3.5</span>.',
                        '<span class="m">h² − ab = 12.25 − 12 = 0.25</span>, so <span class="m">√(h² − ab) = 0.5</span>.',
                        '<span class="m">tan θ = |2(0.5) / (1 + 12)| = 1/13</span>.',
                        'Sanity check by factorising: <span class="m">x² − 7xy + 12y² = (x − 3y)(x − 4y)</span>, giving slopes 1/3 and 1/4, and <span class="m">|(1/3 − 1/4)/(1 + 1/12)| = 1/13</span>. ✔'
                    ], 'θ = tan⁻¹(1/13)')}

                    ${U.tip(`If the pair factorises easily, factorise it — you then have two ordinary lines and every
                             straight-line formula you already know applies. Use the tan θ formula only when it does not factorise cleanly.`)}

                    <h3>3.3 Circles</h3>
                    ${U.formula('Circle in both forms',
                        `Standard: (x − h)² + (y − k)² = r²<br>
                         General: x² + y² + 2gx + 2fy + c = 0<br>
                         Centre = (−g, −f) &nbsp;·&nbsp; Radius = √(g² + f² − c)`,
                        ['For a genuine circle you need g² + f² − c > 0; if it equals 0 the "circle" is a single point.',
                         'In the general form the coefficients of x² and y² must be equal and there must be no xy term.'])}

                    ${U.trap(`Reading the centre of <span class="m">x² + y² + 2gx + 2fy + c = 0</span> as <span class="m">(g, f)</span>. The signs flip: it is <span class="m">(−g, −f)</span>.
                              And note that <span class="m">2g</span> is the coefficient of x, so if the equation shows <span class="m">6x</span> then <span class="m">g = 3</span>, not 6.`)}

                    <h3>3.4 Conic sections</h3>

                    ${conicWidget()}

                    ${U.table(['Conic', 'Standard form', 'Eccentricity', 'Key features'], [
                        ['Parabola', 'y² = 4ax', 'e = 1', 'Focus (a, 0), directrix x = −a, latus rectum 4a'],
                        ['Ellipse', 'x²/a² + y²/b² = 1', 'e = √(1 − b²/a²), e &lt; 1', 'Foci (±ae, 0), latus rectum 2b²/a'],
                        ['Hyperbola', 'x²/a² − y²/b² = 1', 'e = √(1 + b²/a²), e &gt; 1', 'Asymptotes y = ±(b/a)x'],
                        ['Circle', 'x² + y² = r²', 'e = 0', 'A special case of the ellipse with a = b']
                    ])}

                    ${U.worked('Find the eccentricity of the ellipse 9x² + 25y² = 225', [
                        'Divide throughout by 225 to reach standard form: <span class="m">x²/25 + y²/9 = 1</span>.',
                        'So <span class="m">a² = 25</span> and <span class="m">b² = 9</span>.',
                        '<span class="m">e = √(1 − b²/a²) = √(1 − 9/25) = √(16/25)</span>.'
                    ], 'e = 4/5')}

                    ${U.tip(`Memorise the sign difference: the ellipse uses <b>1 − b²/a²</b> and the hyperbola uses <b>1 + b²/a²</b>.
                             Sanity-check every answer against e &lt; 1 for an ellipse and e &gt; 1 for a hyperbola —
                             it catches the error instantly.`)}

                    ${U.formula('Tangent conditions worth memorising',
                        `Line y = mx + c touches the circle x² + y² = a² ⟺ c² = a²(1 + m²)<br>
                         … touches the parabola y² = 4ax ⟺ c = a/m<br>
                         … touches the ellipse x²/a² + y²/b² = 1 ⟺ c² = a²m² + b²<br>
                         … touches the hyperbola x²/a² − y²/b² = 1 ⟺ c² = a²m² − b²`,
                        ['These come from setting the discriminant of the substituted equation to zero — but memorising them saves 90 seconds each.'])}

                    ${IX.drill({
                        title: 'Coordinate geometry — the standard eight',
                        note: 'This chapter is pure formula recall. If any of these takes you more than a minute, the formula is not yet automatic.',
                        questions: [
                            { tag: 'Straight line', q: 'The equation of the line passing through (2, 3) and perpendicular to 3x + 4y = 7 is:', a: ['4x − 3y + 1 = 0', '4x − 3y − 1 = 0', '3x + 4y = 18', '4x + 3y = 17'], c: 0, why: 'The given line has slope −3/4, so the perpendicular slope is 4/3. Using y − 3 = (4/3)(x − 2): 3y − 9 = 4x − 8, i.e. 4x − 3y + 1 = 0. Substituting (2,3) into each option is an even faster route.' },
                            { tag: 'Circle', q: 'The radius of the circle x² + y² − 4x + 6y − 12 = 0 is:', a: ['5', '4', '√12', '25'], c: 0, why: '2g = −4 ⇒ g = −2; 2f = 6 ⇒ f = 3; c = −12. Radius = √(g² + f² − c) = √(4 + 9 + 12) = √25 = 5. Note the double sign flip on c — subtracting a negative.' },
                            { tag: 'Parabola', q: 'The length of the latus rectum of y² = 12x is:', a: ['3', '6', '12', '24'], c: 2, why: 'Comparing with y² = 4ax gives 4a = 12, so a = 3. The latus rectum has length 4a = 12 — which is simply the coefficient of x. Option A is the value of a, placed there for anyone who over-thinks it.' },
                            { tag: 'Ellipse', q: 'The foci of the ellipse x²/25 + y²/16 = 1 are at:', a: ['(±3, 0)', '(0, ±3)', '(±5, 0)', '(±4, 0)'], c: 0, why: 'a² = 25, b² = 16, so e = √(1 − 16/25) = 3/5. Foci are at (±ae, 0) = (±5 · 3/5, 0) = (±3, 0). Since a² > b² the major axis is horizontal, so the foci sit on the x-axis.' }
                        ]
                    })}

                    ${U.exam(`Coordinate geometry is where you make up time lost elsewhere. Target under 60 seconds per
                              question here. If a conic question needs more than two steps of algebra, you have probably
                              missed the standard-form shortcut.`)}
            `},

            /* ---------------- 4. Probability & Statistics ---------------- */
            {
                id: 'probstat',
                title: '4. Probability & Statistics',
                keywords: 'probability conditional bayes independent mean median mode variance standard deviation dispersion',
                body: () => head('probstat') + `
                    <p>Study this alongside Set Theory and Permutations &amp; Combinations — most probability
                       questions are really counting questions wearing a different hat.</p>

                    ${U.explain(
                        `Probability is just "how many ways can it happen" divided by "how many ways can anything happen".
                         The hard part is almost never the division — it is the counting.`,
                        `For a finite sample space S with equally likely outcomes, <span class="m">P(A) = n(A)/n(S)</span>.
                         The axioms require <span class="m">0 ≤ P(A) ≤ 1</span>, <span class="m">P(S) = 1</span>, and additivity over disjoint events.`)}

                    <h3>4.1 Rules of probability</h3>

                    ${diceWidget()}

                    ${U.formula('Addition, multiplication and conditioning',
                        `P(A ∪ B) = P(A) + P(B) − P(A ∩ B)<br>
                         P(A′) = 1 − P(A)<br>
                         P(A|B) = P(A ∩ B) / P(B), for P(B) &gt; 0<br>
                         Independent events: P(A ∩ B) = P(A)·P(B)`,
                        ['Mutually exclusive means P(A ∩ B) = 0 — they cannot both occur.',
                         'Independent means one happening does not change the odds of the other.'])}

                    ${U.trap(`Mutually exclusive and independent are <b>opposite</b> ideas, not synonyms. If two events with
                              non-zero probability are mutually exclusive, they are necessarily <i>dependent</i> —
                              knowing A occurred tells you B definitely did not.`)}

                    ${U.worked('A bag has 5 red and 3 blue balls. Two are drawn without replacement. P(both red)?', [
                        'First draw: <span class="m">P(red) = 5/8</span>.',
                        'Without replacement the bag now holds 4 red out of 7: <span class="m">P(red | red) = 4/7</span>.',
                        'Multiply along the branch: <span class="m">(5/8)(4/7) = 20/56</span>.'
                    ], 'P(both red) = 5/14')}

                    ${U.formula('Bayes\' theorem',
                        `P(A|B) = P(B|A)·P(A) / P(B)`,
                        ['Used when you know the effect and want the probability of a cause.',
                         'P(B) is usually expanded as P(B|A)P(A) + P(B|A′)P(A′).'])}

                    ${U.formula('Binomial distribution — repeated independent trials',
                        `P(exactly r successes in n trials) = ⁿCᵣ pʳ q<sup>n−r</sup>, where q = 1 − p<br>
                         Mean = np &nbsp;·&nbsp; Variance = npq &nbsp;·&nbsp; SD = √(npq)`,
                        ['Applies only when the trials are independent and p is constant — coin tosses, dice throws, defective items with replacement.',
                         'Because q < 1, the variance is always smaller than the mean for a binomial — a quick sanity check.'])}

                    ${U.worked('A fair coin is tossed 6 times. Find P(exactly 4 heads).', [
                        'This is binomial with <span class="m">n = 6</span>, <span class="m">p = 1/2</span>, <span class="m">r = 4</span>.',
                        '<span class="m">P = ⁶C₄ (1/2)⁴ (1/2)² = 15 × (1/2)⁶</span>.',
                        'Compute: <span class="m">15/64</span>.'
                    ], 'P(exactly 4 heads) = 15/64')}

                    <h3>4.2 Central tendency and dispersion</h3>
                    ${U.formula('Statistics formulas',
                        `Mean x̄ = Σx/n &nbsp;(grouped: Σfx / Σf)<br>
                         Variance σ² = Σ(x − x̄)²/n = (Σx²/n) − x̄²<br>
                         Standard deviation σ = √(variance)<br>
                         Empirical relation: Mode = 3·Median − 2·Mean`,
                        ['Median is the middle value once data is sorted — for an even count, the mean of the two middle values.',
                         'Standard deviation carries the same units as the data; variance does not.'])}

                    ${U.worked('Find the standard deviation of 2, 4, 4, 4, 5, 5, 7, 9', [
                        'Mean <span class="m">= 40/8 = 5</span>.',
                        'Deviations: <span class="m">−3, −1, −1, −1, 0, 0, 2, 4</span>.',
                        'Squared deviations: <span class="m">9, 1, 1, 1, 0, 0, 4, 16 → sum = 32</span>.',
                        'Variance <span class="m">= 32/8 = 4</span>.'
                    ], 'σ = 2')}

                    ${U.tip(`Adding a constant to every value leaves the standard deviation unchanged; multiplying every
                             value by k multiplies σ by |k| and the variance by k². Questions testing exactly this are common
                             and need no computation at all.`)}

                    <h3>4.3 Frequency distributions</h3>
                    <p>When data arrives grouped into class intervals, every formula gains a frequency weight but the
                       logic is unchanged. Work with the class <b>mid-points</b> throughout.</p>
                    ${U.table(['Term', 'Meaning'], [
                        ['Class interval', 'A range such as 10–20'],
                        ['Class mark (mid-point)', '(lower limit + upper limit) / 2 — this is the x used in every formula'],
                        ['Class width h', 'upper limit − lower limit'],
                        ['Frequency f', 'How many observations fall in that class'],
                        ['Cumulative frequency', 'Running total of f, used to locate the median class']
                    ])}
                    ${U.formula('Grouped-data formulas',
                        `Mean x̄ = Σfx / Σf &nbsp;&nbsp;(x = class mark)<br>
                         Median = l + [ (N/2 − cf) / f ] × h<br>
                         Mode = l + [ (f₁ − f₀) / (2f₁ − f₀ − f₂) ] × h<br>
                         Variance σ² = (Σfx² / Σf) − x̄²`,
                        ['For the median, l is the lower limit of the median class, N = Σf, cf is the cumulative frequency BEFORE that class, f is its own frequency and h its width.',
                         'For the mode, f₁ is the modal class frequency with f₀ and f₂ the classes immediately before and after.'])}

                    ${U.worked('Find the mean of the distribution: 0–10 (f = 5), 10–20 (f = 8), 20–30 (f = 12), 30–40 (f = 5)', [
                        'Class marks: <span class="m">5, 15, 25, 35</span>.',
                        '<span class="m">Σfx = 5(5) + 8(15) + 12(25) + 5(35) = 25 + 120 + 300 + 175 = 620</span>.',
                        '<span class="m">Σf = 30</span>.'
                    ], 'Mean = 620/30 = 20.67')}

                    ${U.trap(`Using the class <b>limits</b> instead of the class <b>mark</b> in Σfx. Every grouped-data formula
                              treats each class as though all its observations sit at the mid-point — that assumption is the
                              whole basis of the method.`)}

                    ${IX.drill({
                        title: 'Probability & statistics — what actually gets asked',
                        note: 'Conditional probability and the "at least one" complement between them account for most of the probability marks.',
                        questions: [
                            { tag: 'Complement', q: 'Three coins are tossed. The probability of getting at least one head is:', a: ['1/8', '3/8', '7/8', '1/2'], c: 2, why: 'Counting "at least one" directly needs three cases. Instead take the complement: P(no heads) = P(TTT) = 1/8, so P(at least one head) = 1 − 1/8 = 7/8. Always reach for the complement when you see "at least".' },
                            { tag: 'Conditional', q: 'A card is drawn from a standard pack. Given that it is a face card, the probability that it is a king is:', a: ['1/13', '1/3', '4/52', '3/13'], c: 1, why: 'Conditioning shrinks the sample space to the 12 face cards (J, Q, K in four suits). Of these, 4 are kings, so P = 4/12 = 1/3. Option A is the unconditional probability — the trap for anyone who ignores the given information.' },
                            { tag: 'Independence', q: 'If P(A) = 0.5, P(B) = 0.4 and A, B are independent, then P(A ∪ B) is:', a: ['0.9', '0.7', '0.2', '0.6'], c: 1, why: 'Independence gives P(A ∩ B) = 0.5 × 0.4 = 0.2. Then P(A ∪ B) = 0.5 + 0.4 − 0.2 = 0.7. Option A forgets to subtract the overlap — which would only be right if the events were mutually exclusive, and independent events with non-zero probability never are.' },
                            { tag: 'Statistics', q: 'The mean of 10 observations is 20. If each observation is multiplied by 3 and then 5 is added, the new mean is:', a: ['60', '65', '25', '20'], c: 1, why: 'A linear transformation y = 3x + 5 acts on the mean the same way: new mean = 3(20) + 5 = 65. The standard deviation, by contrast, would become 3σ — the +5 shifts but does not spread.' }
                        ]
                    })}

                    ${U.exam(`Typically 4 probability and 3 statistics questions. The statistics ones are usually direct
                              formula application and should take under a minute — treat them as guaranteed marks.`)}
            `},

            /* ---------------- 5. Trigonometry ---------------- */
            {
                id: 'trigonometry',
                title: '5. Trigonometry',
                keywords: 'identity compound angle multiple angle equation general solution sine rule cosine rule heights distances',
                body: () => head('trigonometry') + `
                    <p>Identity manipulation, general solutions of equations, and properties of triangles.
                       Heights and distances appears in most years as a single applied question.</p>

                    <h3>5.1 Identities</h3>

                    ${unitCirclePlayer()}

                    ${U.formula('The three Pythagorean identities',
                        `sin²θ + cos²θ = 1 &nbsp;·&nbsp; 1 + tan²θ = sec²θ &nbsp;·&nbsp; 1 + cot²θ = cosec²θ`,
                        ['Every trigonometric simplification in NIMCET starts by converting to sines and cosines or by applying one of these.'])}

                    ${U.formula('Compound and multiple angles',
                        `sin(A ± B) = sinA cosB ± cosA sinB<br>
                         cos(A ± B) = cosA cosB ∓ sinA sinB<br>
                         sin 2θ = 2 sinθ cosθ &nbsp;·&nbsp; cos 2θ = 2cos²θ − 1 = 1 − 2sin²θ<br>
                         tan 2θ = 2 tanθ / (1 − tan²θ)`,
                        ['Note the sign flip in cos(A + B): the plus on the left becomes a minus on the right.'])}

                    ${U.table(['θ', '0°', '30°', '45°', '60°', '90°'], [
                        ['sin θ', '0', '1/2', '1/√2', '√3/2', '1'],
                        ['cos θ', '1', '√3/2', '1/√2', '1/2', '0'],
                        ['tan θ', '0', '1/√3', '1', '√3', '∞']
                    ])}

                    ${U.tip(`Learn the sine row as √0/2, √1/2, √2/2, √3/2, √4/2 — the numerators are just √0 to √4 in order.
                             The cosine row is the same numbers backwards. You then never have to memorise the table again.`)}

                    ${U.formula('Transformations and sum-to-product',
                        `sin C + sin D = 2 sin[(C+D)/2] cos[(C−D)/2]<br>
                         cos C + cos D = 2 cos[(C+D)/2] cos[(C−D)/2]<br>
                         cos C − cos D = −2 sin[(C+D)/2] sin[(C−D)/2]<br>
                         2 sinA cosB = sin(A+B) + sin(A−B)`,
                        ['Used whenever a question adds two trigonometric terms and the options are in product form (or the reverse).'])}

                    ${U.formula('Maximum and minimum of a sin θ + b cos θ',
                        `−√(a² + b²) ≤ a sin θ + b cos θ ≤ +√(a² + b²)`,
                        ['So 3 sinθ + 4 cosθ ranges over [−5, 5]. This one line answers an entire question type.'])}

                    <h3>5.2 General solutions</h3>
                    ${U.formula('General solutions of trigonometric equations',
                        `sin θ = sin α ⇒ θ = nπ + (−1)ⁿ α<br>
                         cos θ = cos α ⇒ θ = 2nπ ± α<br>
                         tan θ = tan α ⇒ θ = nπ + α`,
                        ['n is any integer. The three patterns are different — mixing them up is the most common error here.'])}

                    ${U.trap(`Cancelling a trigonometric factor from both sides of an equation. Going from
                              <span class="m">sin θ · cos θ = sin θ</span> to <span class="m">cos θ = 1</span> silently discards every solution where <span class="m">sin θ = 0</span>.
                              Factorise instead of dividing.`)}

                    <h3>5.3 Properties of triangles</h3>
                    ${U.formula('Sine rule, cosine rule and area',
                        `a/sinA = b/sinB = c/sinC = 2R<br>
                         cos A = (b² + c² − a²) / (2bc)<br>
                         Area Δ = ½ ab sinC = √[s(s−a)(s−b)(s−c)], where s = (a+b+c)/2<br>
                         In-radius r = Δ/s &nbsp;·&nbsp; Circum-radius R = abc/(4Δ)`,
                        ['Use the sine rule when you have an angle–opposite-side pair; the cosine rule when you have three sides or two sides and the included angle.'])}

                    ${U.worked('In a triangle, a = 7, b = 8, c = 9. Find cos A.', [
                        'Apply the cosine rule <span class="m">cos A = (b² + c² − a²)/(2bc)</span>.',
                        'Numerator: <span class="m">64 + 81 − 49 = 96</span>.',
                        'Denominator: <span class="m">2 × 8 × 9 = 144</span>.'
                    ], 'cos A = 96/144 = 2/3')}

                    <h3>5.4 Heights and distances</h3>
                    ${U.callout('Setting these up',
                        `The <b>angle of elevation</b> is measured upward from the horizontal at the observer; the
                         <b>angle of depression</b> is measured downward, and it equals the angle of elevation from the other end
                         (alternate angles). Draw the right triangle, label the known side, and pick the ratio that connects
                         what you know to what you want — usually tan, because the horizontal distance and the height are the two legs.`, 'info')}

                    ${U.worked('A tower subtends 60° at a point 20 m from its foot. Find its height.', [
                        'The height h is opposite the angle and 20 m is adjacent, so use tangent.',
                        '<span class="m">tan 60° = h / 20</span>.',
                        '<span class="m">h = 20 tan 60° = 20√3</span>.'
                    ], 'Height ≈ 34.6 m')}

                    <h3>5.5 Inverse trigonometric functions</h3>
                    <p>Named explicitly in the syllabus. Everything here follows from one idea: an inverse function
                       must return a <b>single</b> value, so each one is confined to a principal-value range.</p>
                    ${U.table(['Function', 'Domain', 'Principal value range'], [
                        ['sin⁻¹x', '[−1, 1]', '[−π/2, π/2]'],
                        ['cos⁻¹x', '[−1, 1]', '[0, π]'],
                        ['tan⁻¹x', 'All real x', '(−π/2, π/2)'],
                        ['cot⁻¹x', 'All real x', '(0, π)'],
                        ['sec⁻¹x', '|x| ≥ 1', '[0, π] excluding π/2'],
                        ['cosec⁻¹x', '|x| ≥ 1', '[−π/2, π/2] excluding 0']
                    ])}

                    ${U.formula('The identities that get asked',
                        `sin⁻¹x + cos⁻¹x = π/2 &nbsp;·&nbsp; tan⁻¹x + cot⁻¹x = π/2 &nbsp;·&nbsp; sec⁻¹x + cosec⁻¹x = π/2<br>
                         tan⁻¹x + tan⁻¹y = tan⁻¹[ (x + y) / (1 − xy) ], valid when xy &lt; 1<br>
                         2 tan⁻¹x = sin⁻¹[ 2x/(1 + x²) ] = cos⁻¹[ (1 − x²)/(1 + x²) ]<br>
                         sin⁻¹(−x) = −sin⁻¹x &nbsp;·&nbsp; cos⁻¹(−x) = π − cos⁻¹x`,
                        ['Note the asymmetry in the last line: sine is odd so the minus comes straight out, but cosine is not — you must subtract from π.',
                         'When xy > 1 the addition formula needs a correction of ±π, because the raw answer falls outside the principal range.'])}

                    ${U.worked('Evaluate cos⁻¹(−1/2) + sin⁻¹(1/2)', [
                        '<span class="m">cos⁻¹(−1/2) = π − cos⁻¹(1/2) = π − π/3 = 2π/3</span>.',
                        '<span class="m">sin⁻¹(1/2) = π/6</span>.',
                        'Add: <span class="m">2π/3 + π/6 = 4π/6 + π/6 = 5π/6</span>.'
                    ], '5π/6')}

                    ${U.trap(`<span class="m">sin⁻¹(sin θ) = θ</span> only when θ already lies in [−π/2, π/2].
                              For example <span class="m">sin⁻¹(sin 5π/6) = π/6</span>, not 5π/6, because the answer must be dragged back
                              into the principal range. NIMCET asks this exact question regularly.`)}

                    ${IX.drill({
                        title: 'Trigonometry — the six recurring formats',
                        note: 'Two identity questions, two on general solutions, one triangle and one heights-and-distances is the usual spread.',
                        questions: [
                            { tag: 'Identity', q: 'The value of sin² 15° + sin² 75° is:', a: ['1', '1/2', '2', '√3/2'], c: 0, why: 'Since 75° = 90° − 15°, sin 75° = cos 15°. The expression becomes sin² 15° + cos² 15° = 1. Spot complementary angles first — they collapse the problem instantly.' },
                            { tag: 'General solution', q: 'The general solution of 2 cos²θ = 1 is:', a: ['θ = nπ ± π/4', 'θ = 2nπ ± π/4', 'θ = nπ + π/4', 'θ = nπ/2'], c: 0, why: '2cos²θ = 1 ⇒ cos2θ = 0 ⇒ 2θ = (2n+1)π/2 ⇒ θ = (2n+1)π/4. Equivalently cosθ = ±1/√2, and because both signs are allowed the solutions are θ = nπ ± π/4. Option B drops the negative-cosine branch.' },
                            { tag: 'Range', q: 'The maximum value of 5 sinθ + 12 cosθ is:', a: ['17', '13', '12', '√17'], c: 1, why: 'The range of a sinθ + b cosθ is ±√(a² + b²) = ±√(25 + 144) = ±13. Option A is a + b, which is what you would get only if both terms could peak simultaneously — they cannot.' },
                            { tag: 'Heights', q: 'The angle of elevation of the top of a tower from a point on the ground is 30°. On walking 40 m towards the tower it becomes 60°. The height of the tower is:', a: ['20√3 m', '40√3 m', '20 m', '40 m'], c: 0, why: 'Let the height be h and the nearer distance be d. From the near point tan60° = h/d ⇒ d = h/√3. From the far point tan30° = h/(d + 40) ⇒ d + 40 = h√3. Subtracting: h√3 − h/√3 = 40 ⇒ h(2/√3) = 40 ⇒ h = 20√3 ≈ 34.6 m.' }
                        ]
                    })}

                    ${U.exam(`Around 6 questions: typically 2 on identities/simplification, 2 on general solutions,
                              1 on triangle properties and 1 on heights and distances. The 30°–45°–60° values must be instant recall.`)}
            `},

            /* ---------------- 6. Vectors ---------------- */
            {
                id: 'vectors',
                title: '6. Vectors',
                keywords: 'position vector dot product cross product scalar triple product coplanar projection work moment',
                body: () => head('vectors') + `
                    <p>Small, self-contained and highly mechanical — about five questions that follow a handful of
                       formulas with almost no variation. Excellent return for a short study block.</p>

                    ${U.explain(
                        `The dot product answers "how much do these two arrows point the same way?" and gives a plain number.
                         The cross product answers "what area do they sweep out, and which way is perpendicular to both?"
                         and gives a new arrow.`,
                        `<span class="m">a·b = |a||b|cos θ</span> is a scalar; <span class="m">a×b = |a||b|sin θ n̂</span> is a vector normal to the plane of a and b,
                         with direction fixed by the right-hand rule.`)}

                    ${vectorWidget()}

                    ${U.formula('Dot and cross products',
                        `a · b = a₁b₁ + a₂b₂ + a₃b₃ = |a||b| cos θ<br>
                         |a × b| = |a||b| sin θ &nbsp;·&nbsp; a × b = −(b × a)<br>
                         Perpendicular ⇔ a · b = 0 &nbsp;·&nbsp; Parallel ⇔ a × b = 0`,
                        ['Projection of a on b = (a·b)/|b|',
                         'Area of a triangle with adjacent sides a and b = ½|a × b|',
                         'Area of a parallelogram with adjacent sides a and b = |a × b|'])}

                    ${U.formula('Scalar triple product',
                        `[a b c] = a · (b × c)`,
                        ['Its absolute value is the volume of the parallelepiped formed by a, b and c.',
                         'Three vectors are coplanar exactly when [a b c] = 0.',
                         'Cyclic rotation leaves it unchanged: [a b c] = [b c a] = [c a b].'])}

                    ${U.worked('Find the angle between a = î + ĵ + k̂ and b = î − ĵ + k̂', [
                        'Dot product: <span class="m">(1)(1) + (1)(−1) + (1)(1) = 1</span>.',
                        'Magnitudes: <span class="m">|a| = |b| = √3</span>.',
                        '<span class="m">cos θ = 1 / (√3 · √3) = 1/3</span>.'
                    ], 'θ = cos⁻¹(1/3)')}

                    ${U.trap(`The cross product is not commutative — <span class="m">a × b = −(b × a)</span>. Reversing the order flips the sign,
                              which changes the answer on any question asking for a specific normal direction or moment.`)}

                    ${U.formula('Applications that appear as "applied" questions',
                        `Work done by a force F through displacement d = F · d &nbsp;(a scalar)<br>
                         Moment of a force F about a point, position vector r = r × F &nbsp;(a vector)<br>
                         Unit vector along a = a / |a| &nbsp;·&nbsp; Direction cosines: l² + m² + n² = 1`,
                        ['Work uses the dot product because only the component of force along the motion counts.',
                         'Moment uses the cross product because only the perpendicular component turns the object.'])}

                    ${IX.drill({
                        title: 'Vectors — the five questions, essentially unchanged each year',
                        note: 'This chapter is the most predictable in the paper. One question from each of these five ideas is the norm.',
                        questions: [
                            { tag: 'Perpendicularity', q: 'If a = 2î + λĵ + k̂ and b = î − 2ĵ + 3k̂ are perpendicular, then λ equals:', a: ['5/2', '−5/2', '2', '−2'], c: 0, why: 'Perpendicular ⇒ a·b = 0 ⇒ (2)(1) + (λ)(−2) + (1)(3) = 0 ⇒ 2 − 2λ + 3 = 0 ⇒ λ = 5/2. Set the dot product to zero and solve — never attempt this with the cross product.' },
                            { tag: 'Area', q: 'The area of the triangle with adjacent sides a = î + ĵ and b = ĵ + k̂ is:', a: ['√3', '√3/2', '3/2', '1'], c: 1, why: 'a × b = î(1·1 − 0·1) − ĵ(1·1 − 0·0) + k̂(1·1 − 1·0) = î − ĵ + k̂, so |a × b| = √3. Triangle area = ½|a × b| = √3/2. Option A is the parallelogram area — forgetting the ½ is the standard error.' },
                            { tag: 'Coplanarity', q: 'The vectors î + ĵ, ĵ + k̂ and k̂ + î are:', a: ['Coplanar', 'Not coplanar', 'Mutually perpendicular', 'Parallel'], c: 1, why: 'The scalar triple product is the determinant of rows (1,1,0), (0,1,1), (1,0,1), which evaluates to 1(1) − 1(−1) + 0 = 2 ≠ 0. A non-zero triple product means a non-zero volume, so the vectors are not coplanar.' },
                            { tag: 'Projection', q: 'The projection of a = î + 2ĵ + 2k̂ on b = 2î + ĵ + 2k̂ is:', a: ['8/3', '8/9', '3', '2/3'], c: 0, why: 'Projection of a on b = (a·b)/|b|. Here a·b = 2 + 2 + 4 = 8 and |b| = √(4+1+4) = 3, so the projection is 8/3. Dividing by |b|² instead of |b| gives 8/9 — option B is placed there for exactly that slip.' }
                        ]
                    })}

                    ${U.exam(`Reliably about 5 questions, usually one each on: dot product / angle, cross product / area,
                              scalar triple product / coplanarity, projection, and one applied mechanics question
                              (work done or moment of a force).`)}
            `},

            /* ---------------- 7. Set Theory & Counting ---------------- */
            {
                id: 'settheory',
                title: '7. Set Theory & Counting',
                keywords: 'set union intersection cardinality venn inclusion exclusion permutation combination circular',
                body: () => head('settheory') + `
                    <p>This chapter pays twice: the counting techniques here are the foundation of every probability
                       question in Chapter 4, and the Venn diagram method is the same one used for syllogisms in the
                       Reasoning section.</p>

                    <h3>7.1 Sets and cardinality</h3>

                    ${vennWidget()}

                    ${U.formula('Inclusion–exclusion principle',
                        `n(A ∪ B) = n(A) + n(B) − n(A ∩ B)<br>
                         n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A∩B) − n(B∩C) − n(C∩A) + n(A∩B∩C)`,
                        ['A set with n elements has 2ⁿ subsets and 2ⁿ − 1 proper subsets.',
                         'The empty set is a subset of every set.'])}

                    ${U.worked('In a class of 60, 35 play cricket, 30 play football and 15 play both. How many play neither?', [
                        'Students playing at least one sport: <span class="m">n(C ∪ F) = 35 + 30 − 15 = 50</span>.',
                        'Neither: <span class="m">60 − 50</span>.'
                    ], '10 students play neither sport.')}

                    <h3>7.2 Permutations and combinations</h3>
                    ${U.formula('Counting formulas',
                        `ⁿPᵣ = n! / (n − r)! &nbsp;— order matters<br>
                         ⁿCᵣ = n! / [ r!(n − r)! ] &nbsp;— order does not matter<br>
                         ⁿCᵣ = ⁿC₍ₙ₋ᵣ₎ &nbsp;·&nbsp; ⁿCᵣ + ⁿC₍ᵣ₋₁₎ = ⁿ⁺¹Cᵣ`,
                        ['Circular arrangements of n distinct objects = (n − 1)!',
                         'If clockwise and anticlockwise are considered the same (e.g. a necklace), divide by 2.',
                         'Arrangements of n items where p, q, r are alike = n! / (p! q! r!)'])}

                    ${U.callout('The one question to ask first',
                        `<b>Does the order matter?</b> Selecting a captain and a vice-captain is a permutation —
                         swapping the two people gives a different outcome. Selecting a two-person committee is a
                         combination — swapping them changes nothing. Getting this wrong is the single largest source
                         of lost marks in this chapter.`, 'info')}

                    ${U.worked('How many words can be formed from the letters of MISSISSIPPI?', [
                        'There are 11 letters in total.',
                        'Repeats: <span class="m">I appears 4 times, S appears 4 times, P appears 2 times, M appears once</span>.',
                        'Apply <span class="m">n! / (p! q! r!)</span> : <span class="m">11! / (4! · 4! · 2!)</span>.',
                        'Compute: <span class="m">39916800 / (24 × 24 × 2) = 39916800 / 1152</span>.'
                    ], '34,650 distinct arrangements')}

                    ${U.tip(`For "at least one" questions, always count the complement instead. The number of ways to get
                             at least one head in 10 tosses is <span class="m">2¹⁰ − 1</span>, not a ten-term sum. This shortcut appears
                             every year in some form.`)}

                    ${U.formula('Set algebra worth knowing',
                        `De Morgan: (A ∪ B)′ = A′ ∩ B′ &nbsp;·&nbsp; (A ∩ B)′ = A′ ∪ B′<br>
                         Distributive: A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)<br>
                         A − B = A ∩ B′ &nbsp;·&nbsp; n(A × B) = n(A) × n(B)`,
                        ['De Morgan’s laws are the bridge between set questions and the Boolean algebra chapter in Computer Awareness — the same law, different notation.'])}

                    ${IX.drill({
                        title: 'Sets and counting — the exam’s favourite traps',
                        note: 'Counting questions punish speed. Read whether order matters and whether repetition is allowed before writing anything.',
                        questions: [
                            { tag: 'Venn', q: 'In a group of 100 people, 65 like tea, 40 like coffee and 10 like neither. How many like both?', a: ['5', '15', '25', '35'], c: 1, why: 'Those liking at least one = 100 − 10 = 90. Then n(T ∪ C) = n(T) + n(C) − n(T ∩ C) gives 90 = 65 + 40 − x, so x = 15. Work out the union from the "neither" figure first — that is always the entry point.' },
                            { tag: 'Order matters?', q: 'From 8 people, the number of ways to choose a president and a secretary is:', a: ['28', '56', '64', '16'], c: 1, why: 'The two roles are distinct, so order matters: ⁸P₂ = 8 × 7 = 56. Option A is ⁸C₂ = 28, which would be right only for an unlabelled two-person committee. Ask "would swapping them change anything?" — here it would.' },
                            { tag: 'Arrangement', q: 'The number of ways 5 boys and 3 girls can sit in a row so that no two girls are together is:', a: ['14400', '2880', '720', '43200'], c: 0, why: 'Seat the 5 boys first: 5! = 120 ways. This creates 6 gaps (including the ends). Choose 3 gaps for the girls and arrange them: ⁶P₃ = 120. Total = 120 × 120 = 14400. The gap method is the standard tool for every "no two together" question.' },
                            { tag: 'Circular', q: 'The number of ways 6 people can sit around a circular table is:', a: ['720', '120', '360', '60'], c: 1, why: 'Circular arrangements of n distinct objects = (n − 1)! = 5! = 120, because rotating everyone by one seat is the same arrangement. Option A is 6!, the answer for a straight row — the trap for anyone who skims the word "circular".' }
                        ]
                    })}

                    ${U.exam(`About 5 questions split between set cardinality (Venn-based) and permutations/combinations.
                              The Venn questions with three sets are the most error-prone — draw the diagram and fill it
                              from the innermost region outwards, never from the outside in.`)}
            `}
        ],

        quiz: [
            { q: 'If α and β are the roots of x² − 7x + 12 = 0, the value of α² + β² is:', a: ['25', '24', '49', '13'], c: 0, why: 'α + β = 7 and αβ = 12. Then α² + β² = (α+β)² − 2αβ = 49 − 24 = 25.' },
            { q: 'The value of lim<sub>x→0</sub> (sin 5x)/(3x) is:', a: ['5/3', '3/5', '1', '0'], c: 0, why: 'Write it as (5/3)·(sin 5x)/(5x). As x→0 the second factor → 1, leaving 5/3.' },
            { q: 'If A is a 3×3 matrix with |A| = 5, then |3A| equals:', a: ['15', '45', '135', '5'], c: 2, why: '|kA| = kⁿ|A| for an n×n matrix. Here 3³ × 5 = 27 × 5 = 135.' },
            { q: 'The centre of the circle x² + y² − 6x + 4y − 12 = 0 is:', a: ['(6, −4)', '(−3, 2)', '(3, −2)', '(−6, 4)'], c: 2, why: 'With 2g = −6 and 2f = 4 we get g = −3, f = 2. Centre = (−g, −f) = (3, −2).' },
            { q: 'The eccentricity of the ellipse x²/16 + y²/9 = 1 is:', a: ['√7/4', '3/4', '4/3', '√7/3'], c: 0, why: 'e = √(1 − b²/a²) = √(1 − 9/16) = √(7/16) = √7/4.' },
            { q: 'The number of ways to arrange the letters of the word LEVEL is:', a: ['120', '60', '30', '20'], c: 2, why: '5 letters with L twice and E twice: 5!/(2!·2!) = 120/4 = 30.' },
            { q: 'If a·b = 0 for non-zero vectors a and b, then a and b are:', a: ['Parallel', 'Perpendicular', 'Equal', 'Coplanar only'], c: 1, why: 'a·b = |a||b|cos θ. With both magnitudes non-zero, the dot product vanishes only when cos θ = 0, i.e. θ = 90°.' },
            { q: 'In a class of 40 students, 25 like tea and 20 like coffee, while 10 like both. How many like neither?', a: ['5', '10', '15', '0'], c: 0, why: 'n(T ∪ C) = 25 + 20 − 10 = 35. Neither = 40 − 35 = 5.' },
            { q: 'The value of ∫₋₁¹ x⁵ dx is:', a: ['1/3', '2/3', '0', '1/6'], c: 2, why: 'x⁵ is an odd function and the interval is symmetric about the origin, so the integral is 0.' },
            { q: 'The 10th term of the AP 3, 7, 11, 15, … is:', a: ['39', '43', '35', '40'], c: 0, why: 'a = 3, d = 4. a₁₀ = 3 + 9(4) = 39.' },
            { q: 'If sin θ = 3/5 and θ is acute, then tan θ equals:', a: ['4/5', '3/4', '4/3', '5/3'], c: 1, why: 'cos θ = √(1 − 9/25) = 4/5, so tan θ = (3/5)/(4/5) = 3/4.' },
            { q: 'The standard deviation of the numbers 4, 4, 4, 4 is:', a: ['4', '2', '1', '0'], c: 3, why: 'All values equal the mean, so every deviation is zero and the standard deviation is 0.' },
            { q: 'The sum of the infinite GP 1 + 1/2 + 1/4 + 1/8 + … is:', a: ['1', '3/2', '2', 'Infinite'], c: 2, why: 'S∞ = a/(1 − r) = 1/(1 − 1/2) = 2, valid because |r| < 1.' },
            { q: 'The slope of a line perpendicular to the line 2x + 3y = 6 is:', a: ['−2/3', '3/2', '2/3', '−3/2'], c: 1, why: 'The given line has slope −2/3. For perpendicularity m₁m₂ = −1, so m₂ = 3/2.' },
            { q: 'Two dice are thrown. The probability that the sum is 7 is:', a: ['1/6', '1/9', '5/36', '7/36'], c: 0, why: 'Six favourable outcomes out of 36: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) → 6/36 = 1/6.' },
            { q: 'If f(x) = x³ − 3x, the point x = 1 is a:', a: ['Local maximum', 'Local minimum', 'Point of inflection', 'Neither'], c: 1, why: 'f′(x) = 3x² − 3 = 0 gives x = ±1. f″(x) = 6x, and f″(1) = 6 > 0, so x = 1 is a local minimum.' },
            { q: 'The number of subsets of a set containing 5 elements is:', a: ['25', '10', '32', '31'], c: 2, why: 'A set with n elements has 2ⁿ subsets: 2⁵ = 32 (including the empty set and the set itself).' },
            { q: 'The value of log₂ 32 is:', a: ['4', '5', '6', '16'], c: 1, why: '2⁵ = 32, so log₂32 = 5.' },
            { q: 'If the vectors a = 2î + 3ĵ and b = 4î + 6ĵ, then they are:', a: ['Perpendicular', 'Parallel', 'Neither', 'Unit vectors'], c: 1, why: 'b = 2a, so the vectors are scalar multiples of one another and therefore parallel (their cross product is zero).' },
            { q: 'The area of the triangle with vertices (0,0), (4,0) and (0,3) is:', a: ['6', '12', '7', '10'], c: 0, why: 'It is a right triangle with legs 4 and 3, so the area is ½ × 4 × 3 = 6 square units.' }
        ]
    });
})();
